-- Synthetic users, sessions, factors and delivery records only. Always roll back.
begin;
set local lock_timeout='3s';
do $check$
declare
  student uuid:=gen_random_uuid();
  staff uuid:=gen_random_uuid();
  login uuid:=gen_random_uuid();
  admin_login uuid:=gen_random_uuid();
  ticket uuid;
  data jsonb;
  i int;
begin
  if has_function_privilege('anon','public.spark_account_security(text,uuid,uuid,text,jsonb)','execute')
    or has_function_privilege('authenticated','public.spark_security_mail(uuid,uuid,text)','execute')
    or has_schema_privilege('authenticated','spark_recovery','usage') then raise exception 'Grant mismatch'; end if;
  insert into auth.users(id,email,email_confirmed_at,raw_user_meta_data,raw_app_meta_data,created_at,updated_at)
    select id,id::text||'@example.invalid',now(),'{"role":"student"}','{}',now(),now()
    from unnest(array[student,staff]) as id;
  update public.profiles set account_type='admin',is_admin=true where id=staff;
  insert into auth.sessions(id,user_id,aal,created_at,updated_at) values
    (login,student,'aal1',now(),now()),(admin_login,staff,'aal2',now(),now());
  insert into auth.mfa_factors(id,user_id,factor_type,status,created_at,updated_at)
    values(gen_random_uuid(),student,'totp','verified',now(),now()),
      (gen_random_uuid(),staff,'totp','verified',now(),now());
  if public.spark_account_security('inbox',student,login,'aal2','{}')->>'error' is distinct from 'denied'
    or public.spark_account_security('inbox',staff,admin_login,'aal1','{}')->>'error' is distinct from 'admin_mfa'
    or public.spark_account_security('issue',student,login,'aal1','{}')->>'error' is distinct from 'recent'
    or public.spark_account_security('history',student,login,'aal1','{}')->>'error' is distinct from 'denied'
    then raise exception 'Account isolation'; end if;
  if public.spark_account_security('request',student,login,'aal1','{}')->>'error' is distinct from 'denied'
    or exists(select 1 from spark_recovery.requests where subject=student)
    then raise exception 'Manual ticket created'; end if;
  insert into auth.mfa_amr_claims(id,session_id,authentication_method,created_at,updated_at)
    values(gen_random_uuid(),admin_login,'totp',now(),now());
  data:=jsonb_build_object('id',gen_random_uuid(),'verified',true,'note','QA test note');
  if public.spark_account_security('approve',staff,admin_login,'aal2',data)->>'error' is distinct from 'denied'
    or public.spark_account_security('deny',staff,admin_login,'aal2',data)->>'error' is distinct from 'denied'
    then raise exception 'Staff can reset MFA'; end if;
  if public.spark_account_security('inbox',staff,admin_login,'aal2','{}')->'requests' is distinct from '[]'::jsonb
    or public.spark_account_security('inbox',staff,admin_login,'aal2','{}')->'history' is distinct from '[]'::jsonb
    then raise exception 'Support data isolation'; end if;
  insert into spark_recovery.codes(subject,digest) values(student,repeat('a',64)),(student,repeat('b',64));
  for i in 1..6 loop
    data:=public.spark_account_security('recover',student,login,'aal1','{"hash":"bad"}');
    if data->>'error' is distinct from (case when i=6 then 'limit' else 'code' end)
      then raise exception 'Code limit'; end if;
  end loop;
  data:=jsonb_build_object('hash',repeat('a',64));
  if public.spark_account_security('recover',student,login,'aal1',data)->>'error' is distinct from 'limit'
    then raise exception 'Account cooldown missing'; end if;
  update spark_recovery.events set occurred_at=now()-interval '16 minutes' where subject=student and event='Recovery code rejected';
  if public.spark_account_security('recover',student,login,'aal1',data)->>'saved' is distinct from 'true'
    then raise exception 'Recovery failed'; end if;
  if exists(select 1 from auth.mfa_factors where user_id=student)
    or exists(select 1 from auth.sessions where user_id=student)
    or exists(select 1 from spark_recovery.codes where subject=student)
    or not exists(select 1 from spark_recovery.events where subject=student and event='Recovered with backup code')
    then raise exception 'Recovery did not revoke sessions or retire codes'; end if;
  if public.spark_account_security('recover',student,login,'aal1',data)->>'error' is distinct from 'denied'
    then raise exception 'Reused session'; end if;
  perform set_config('request.jwt.claims',jsonb_build_object('sub',student,'aal','aal1','session_id',login)::text,true);
  if spark_access_private.factor_ok() then raise exception 'Old session accepted'; end if;
  for i in 1..5 loop
    data:=public.spark_account_security('contact',null,null,null,
      jsonb_build_object('name','QA','email',student::text||'@example.invalid','message','Test ticket','source',student));
    if (i=5 and data->>'error' is distinct from 'limit') or (i<5 and data->>'saved' is distinct from 'true')
      then raise exception 'Contact limit'; end if;
  end loop;
  select id into ticket from spark_recovery.messages where source_hash=student::text limit 1;
  if public.spark_account_security('resolve',staff,admin_login,'aal2',jsonb_build_object('id',ticket))->>'saved' is distinct from 'true'
    then raise exception 'Resolve ticket'; end if;
end $check$;
select 'passed' as recovery_checks;
rollback;
