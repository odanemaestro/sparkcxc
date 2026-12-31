-- Run after harden_spark_rpc_access as the migration owner. All data rolls back.
begin;
set local lock_timeout = '3s';

do $permissions$
begin
  if exists (
    select 1 from pg_proc p where p.pronamespace = 'public'::regnamespace and p.prosecdef
    and (has_function_privilege('anon', p.oid, 'execute')
      or has_function_privilege('authenticated', p.oid, 'execute'))
  ) then raise exception 'Client-executable public definer function'; end if;
  if has_schema_privilege('anon','spark_rpc_private','usage')
    or has_schema_privilege('authenticated','spark_rpc_private','usage') then
    raise exception 'Direct client access to implementation schema';
  end if;
  if exists (select 1 from pg_proc p
    where p.pronamespace = 'spark_rpc_private'::regnamespace and
      (not p.prosecdef or not exists (
        select 1 from unnest(p.proconfig) v where v like 'search_path=%'
      ) or not exists (
        select 1 from pg_proc api where api.pronamespace = 'public'::regnamespace
          and api.proname = p.proname and not api.prosecdef and api.prosqlbody is not null
          and api.proargtypes=p.proargtypes and api.prorettype=p.prorettype
          and api.proretset=p.proretset and api.proargnames is not distinct from p.proargnames
          and api.pronargdefaults=p.pronargdefaults
      ))
  ) then raise exception 'Unpinned implementation or mismatched public signature'; end if;
  if exists (select 1 from pg_policy p where p.polname='spark_backend_only' and
      (p.polpermissive or has_table_privilege('anon',p.polrelid,'select')
        or has_table_privilege('authenticated',p.polrelid,'select'))) then
    raise exception 'Private table permissions changed';
  end if;
end
$permissions$;

set local role anon;
set local request.jwt.claims='{"role":"anon"}';
do $guest$
begin
  if public.is_admin() or public.spark_current_user_is_admin()
     or not exists (select 1 from public.spark_get_subject_catalog())
     or exists (select 1 from public.spark_get_subject_catalog() where not enabled or status <> 'live')
     or public.spark_begin_google_oauth_attempt('login',null) is null
  then raise exception 'Public access check failed'; end if;
  if has_function_privilege('public.spark_admin_list_subject_catalog()', 'execute') then
    raise exception 'Unexpected anonymous admin access';
  end if;
end
$guest$;
reset role;

do $setup$
declare
  student uuid := gen_random_uuid();
begin
  insert into auth.users(id,aud,role,created_at,updated_at,raw_user_meta_data,raw_app_meta_data)
  values (student,'authenticated','authenticated',now(),now(),
    '{"name":"SPARK permission check","role":"student"}','{"qa_run":"spark-rpc-permissions"}');
  perform set_config('request.jwt.claims',json_build_object('role','authenticated','sub',student)::text,true);
end
$setup$;
set local role authenticated;
do $student$
declare
  blocked boolean := false;
  attempt uuid;
begin
  begin
    perform public.spark_admin_list_subject_catalog();
  exception when insufficient_privilege then blocked := true;
    when raise_exception then
      if sqlerrm <> 'Admin access required' then raise; end if;
      blocked := true;
  end;
  if not blocked or public.spark_current_user_is_admin() then
    raise exception 'Student admin boundary failed';
  end if;
  if (public.spark_set_subject_enrollment('mathematics',true)).status is distinct from 'active'
  then raise exception 'Enrollment failed'; end if;
  if public.spark_get_study_circle_home_v10('mathematics') is null
    or public.spark_get_study_circle_home() is null
    or public.spark_get_rewards_dashboard(auth.uid()) is null
    or public.spark_get_subject_learning_structure('mathematics') is null
    or (public.spark_record_flashcard_review('qa-permission-card','got_it',1,2,2.5,now()+interval '2 days')).repetitions is distinct from 1
    or (public.spark_set_reward_preferences(false)).leaderboard_visible is distinct from false
  then raise exception 'Student RPC failed'; end if;
  perform public.spark_set_subject_enrollment('office-administration',true);
  if (public.spark_record_subject_progress('office-administration','qa:permissions','lesson',
      p_title=>'QA test', p_silent=>true)).completed is distinct from true then
    raise exception 'Progress write failed';
  end if;
  select attempt_id into strict attempt from public.spark_start_exam_attempt(
    'office-administration','02','timed',7200,p_metadata=>'{"paper_id":"OA-ORIGINAL-02-01","paper":"02"}'::jsonb);
  perform public.spark_submit_exam_attempt(attempt,'{}'::jsonb,'qa',null,90,'{}'::jsonb);
  if public.spark_v2_exam_result(attempt)->>'status' is distinct from 'queued' then
    raise exception 'Grading submission failed';
  end if;
end
$student$;
reset role;
set local role service_role;
set local request.jwt.claims='{"role":"service_role"}';
select count(*) as visible_courses from public.spark_get_subject_catalog();
rollback;
