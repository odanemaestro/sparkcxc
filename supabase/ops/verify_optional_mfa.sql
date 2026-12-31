-- Transaction-only synthetic identity. No real account, messages or persistent changes.
begin;
insert into auth.users(id,aud,role,created_at,updated_at,raw_user_meta_data,raw_app_meta_data) values ('cc083068-65fd-49ec-a4b8-b179fd59ad36','authenticated','authenticated',now(),now(),'{"name":"SPARK grading QA","role":"student"}','{"qa_run":"spark-worker-d1ed10eb-smoke"}');
set local role anon;
select spark_access_private.require_mfa();
reset role;
set local role service_role;
select spark_access_private.require_mfa();
reset role;
set local role authenticated;
set local request.jwt.claims = '{"role":"authenticated","sub":"cc083068-65fd-49ec-a4b8-b179fd59ad36","aal":"aal1"}';
select spark_access_private.require_mfa();
reset role;
insert into auth.mfa_factors(id,user_id,factor_type,status,created_at,updated_at)
values(gen_random_uuid(),'cc083068-65fd-49ec-a4b8-b179fd59ad36','totp','verified',now(),now());
set local role authenticated;
do $$
begin
  if spark_access_private.factor_ok() then raise exception 'Missing second factor allowed'; end if;
  begin
    perform spark_access_private.require_mfa();
    raise exception 'Missing second factor allowed through REST';
  exception when insufficient_privilege then
    if sqlerrm <> 'Verify your authenticator code to continue.' then raise; end if;
  end;
end $$;
set local request.jwt.claims = '{"role":"authenticated","sub":"cc083068-65fd-49ec-a4b8-b179fd59ad36","aal":"aal2"}';
select spark_access_private.require_mfa();
select 'passed' as access_checks;
rollback;
