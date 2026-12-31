-- Preserve SPARK's PostgREST signatures. Bind the SQL entry points to the
-- private implementations at definition time so clients need no schema USAGE.
-- The list is explicit: future privileged functions must be reviewed separately.
set local lock_timeout = '3s';
set local search_path = pg_catalog, public, pg_temp;

create schema if not exists spark_rpc_private;
revoke all on schema spark_rpc_private from public, anon, authenticated, service_role;

do $permissions$
declare
  helper_names constant text[] := array[
    '_is_authorized_admin_tutor_status_change',
    'handle_new_user',
    'prevent_self_tutor_status_change',
    'provision_student_family_code',
    'refresh_tutor_rating_from_reviews',
    'rls_auto_enable',
    'spark_booking_notifications',
    'spark_capture_csec_question_attempt',
    'spark_create_notification',
    'spark_exam_notifications',
    'spark_family_notifications',
    'spark_guard_generic_subject_publish',
    'spark_lesson_milestone_notifications',
    'spark_notify_linked_parents',
    'spark_record_learning_milestone_for_student',
    'spark_reward_lifetime_points',
    'spark_reward_weekly_scores',
    'spark_send_push_on_notification',
    'spark_skill_milestone_notifications',
    'spark_tutor_application_notifications'
  ];
  rpc_names constant text[] := array[
    'admin_get_pending_tutor_payouts',
    'admin_get_study_circle_reports',
    'admin_mark_tutor_earnings_paid',
    'admin_resolve_study_circle_report',
    'admin_set_tutor_status',
    'cancel_booking_as_student',
    'is_admin',
    'request_parent_link',
    'respond_parent_link',
    'respond_to_booking',
    'set_my_avatar_path',
    'spark_admin_learning_strategy_dashboard_v3',
    'spark_admin_list_dedicated_admins',
    'spark_admin_list_subject_catalog',
    'spark_admin_make_dedicated_admin',
    'spark_admin_question_quality_signals_v2',
    'spark_admin_revoke_dedicated_admin',
    'spark_admin_set_learning_strategy_v3',
    'spark_admin_sync_subject_catalog',
    'spark_admin_upsert_subject',
    'spark_begin_google_oauth_attempt',
    'spark_can_view_study_circle_avatar',
    'spark_complete_google_pending_account',
    'spark_create_study_circle_post',
    'spark_create_study_circle_post_v10',
    'spark_create_study_circle_reply',
    'spark_create_study_circle_reply_v10',
    'spark_current_user_is_admin',
    'spark_current_user_is_dedicated_admin',
    'spark_disable_push_for_account',
    'spark_dismiss_learning_recommendation',
    'spark_email_registered',
    'spark_enqueue_marking',
    'spark_exam_attempt_clock',
    'spark_get_learning_recommendation_history',
    'spark_get_learning_strategy_assignment',
    'spark_get_rewards_dashboard',
    'spark_get_study_circle_home',
    'spark_get_study_circle_home_v10',
    'spark_get_study_circle_members_v10',
    'spark_get_study_circle_members_with_avatars',
    'spark_get_study_circle_posts',
    'spark_get_study_circle_posts_v10',
    'spark_get_subject_learning_structure',
    'spark_google_pending_account_status',
    'spark_learning_strategy_performance_signal_v3',
    'spark_leave_study_circle',
    'spark_leave_study_circle_v10',
    'spark_match_study_circle',
    'spark_match_study_circle_v10',
    'spark_observe_recommendation_outcome',
    'spark_parent_study_circle_status',
    'spark_parent_study_circle_status_v10',
    'spark_recommendation_effectiveness_signal_v2',
    'spark_record_answer_observation',
    'spark_record_flashcard_review',
    'spark_record_learner_evidence',
    'spark_record_learning_recommendation',
    'spark_record_mathematics_lesson_completion',
    'spark_record_student_milestone',
    'spark_record_subject_progress',
    'spark_register_push_subscription',
    'spark_report_study_circle_post',
    'spark_report_study_circle_post_v10',
    'spark_resolve_google_oauth_attempt',
    'spark_respond_goal_suggestion',
    'spark_set_reward_preferences',
    'spark_set_study_circle_preference',
    'spark_set_study_circle_preference_v10',
    'spark_set_subject_enrollment',
    'spark_start_exam_attempt',
    'spark_submit_exam_attempt',
    'spark_suggest_goal',
    'spark_sync_subject_progress',
    'spark_unregister_push_subscription',
    'spark_v2_exam_result',
    'spark_v2_paper_released',
    'spark_withdraw_goal_suggestion',
    'submit_tutor_application',
    'submit_tutor_review',
    'sync_tutor_completed_sessions'
  ];
  -- The two admin predicates also run in policies on public catalogue/tutor reads.
  guest_names constant text[] := array[
    'is_admin', 'spark_current_user_is_admin',
    'spark_begin_google_oauth_attempt', 'spark_email_registered'
  ];
  f record;
  signature text;
  private_signature text;
  args text;
  implementation text;
  allowed text;
  paths text;
begin
  -- The catalogue query is already restricted to enabled, live courses.
  if to_regprocedure('public.spark_get_subject_catalog()') is not null then
    alter function public.spark_get_subject_catalog() security invoker;
    revoke execute on function public.spark_get_subject_catalog() from public;
    grant execute on function public.spark_get_subject_catalog() to anon, authenticated, service_role;
  end if;

  for f in
    select p.*, pg_get_function_identity_arguments(p.oid) identity_args,
           pg_get_function_arguments(p.oid) declaration,
           pg_get_function_result(p.oid) result_type
    from pg_proc p
    where p.pronamespace='public'::regnamespace and p.prokind='f'
      and (p.proname = any(helper_names || rpc_names)
        or p.proname in ('spark_study_circle_subject_name','spark_learning_outcome_scope_match_v3'))
    order by p.proname
  loop
    signature := format('public.%I(%s)', f.proname, f.identity_args);
    if f.proname in ('spark_study_circle_subject_name','spark_learning_outcome_scope_match_v3') then
      execute format('alter function %s set search_path = pg_catalog, pg_temp', signature);
      continue;
    end if;
    if not f.prosecdef then continue; end if;

    if f.proname = any(helper_names) then
      -- Triggers and server-only operations do not require a client grant.
      execute format('revoke execute on function %s from public, anon, authenticated',signature);
      continue;
    end if;
    if not has_function_privilege('authenticated', f.oid, 'execute')
      or not has_function_privilege('service_role', f.oid, 'execute')
      or (f.proname = any(guest_names) and not has_function_privilege('anon', f.oid, 'execute'))
      or f.provariadic <> 0 or f.proisstrict or f.provolatile not in ('s','v')
      or f.proowner <> 'postgres'::regrole then
      raise exception 'Review function before changing its permissions: %', signature;
    end if;
    private_signature := format('spark_rpc_private.%I(%s)',f.proname,f.identity_args);
    if to_regprocedure(format('spark_rpc_private.%I(%s)',f.proname,oidvectortypes(f.proargtypes))) is not null then
      raise exception 'Private implementation already exists for %', signature;
    end if;

    -- Preserve original implementation settings and the public OID used by RLS.
    implementation := regexp_replace(pg_get_functiondef(f.oid),
      '^CREATE OR REPLACE FUNCTION public\.', 'CREATE FUNCTION spark_rpc_private.');
    if implementation not like 'CREATE FUNCTION spark_rpc_private.%' then
      raise exception 'Unexpected definition for %', signature;
    end if;
    execute implementation;
    select split_part(setting,'=',2) into paths
      from unnest(f.proconfig) setting where setting like 'search_path=%';
    if paths is null or paths not in ('public','public, auth','pg_catalog','""','public, extensions, net, vault') then
      raise exception 'Review search path for %', signature;
    end if;
    if paths not in ('""','pg_catalog') then
      execute format('alter function %s set search_path = pg_catalog, %s, pg_temp',private_signature,paths);
    end if;
    allowed := case when f.proname = any(guest_names) then 'anon, authenticated, service_role'
                    else 'authenticated, service_role' end;
    execute format('revoke execute on function %s from public, anon, authenticated, service_role', private_signature);
    execute format('grant execute on function %s to %s',private_signature,allowed);

    select coalesce(string_agg('$'||i, ', ' order by i),'') into args
      from generate_series(1, f.pronargs) i;
    execute format(
      'create or replace function public.%I(%s) returns %s
         language sql %s security invoker set search_path = pg_catalog, pg_temp
         begin atomic select %sspark_rpc_private.%I(%s); end',
      f.proname, f.declaration, f.result_type,
      case when f.provolatile='s' then 'stable' else 'volatile' end,
      case when f.proretset then '* from ' else '' end, f.proname, args);
    execute format('revoke execute on function %s from public, anon, authenticated, service_role',signature);
    execute format('grant execute on function %s to %s',signature,allowed);
  end loop;
end
$permissions$;

-- These tables were already default-deny under RLS. Keep direct client access
-- closed even if a permissive policy is added later. Server workflows use the
-- table owner or the existing service role, never a client-table grant.
do $tables$
declare
  target text;
  rel regclass;
begin
  foreach target in array array[
    'public.spark_google_oauth_attempts',
    'public.spark_google_pending_accounts',
    'public.spark_learning_strategies',
    'public.spark_marking_config',
    'public.spark_pob_historical_archive_banks',
    'public.spark_progress_report_email_log',
    'public.spark_question_validation_state',
    'public.study_circle_members',
    'public.study_circle_posts',
    'public.study_circle_preferences',
    'public.study_circle_reports',
    'public.study_circles',
    'spark_grading_private.criterion_verifications_v2',
    'spark_grading_private.marking_jobs_v2',
    'spark_grading_private.oa_published_results_v2',
    'spark_grading_private.paper_verifications_v2',
    'spark_grading_private.poa_method_sources_v2',
    'spark_grading_private.poa_published_results_v2',
    'spark_grading_private.rubric_criterion_reviews_v2',
    'spark_grading_private.rubric_retirements_v2',
    'spark_grading_private.rubrics_v2',
    'spark_grading_private.v2_calibration_batch_items',
    'spark_grading_private.v2_criterion_evidence_gaps'
  ] loop
    rel := to_regclass(target);
    if rel is null then continue; end if;
    if not (select relrowsecurity from pg_class where oid=rel)
      or exists (select 1 from pg_policy where polrelid=rel and polname <> 'spark_backend_only') then
      raise exception 'Review the policies for % before restricting access', target;
    end if;
    execute format('revoke all privileges on table %s from public, anon, authenticated', rel);
    if not exists (select 1 from pg_policy where polrelid=rel and polname='spark_backend_only') then
      execute format('create policy spark_backend_only on %s as restrictive for all
        to anon, authenticated using (false) with check (false)', rel);
    end if;
  end loop;
end
$tables$;
notify pgrst, 'reload schema';
