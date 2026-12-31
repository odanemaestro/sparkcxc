-- A verified authenticator makes a second factor mandatory for that user.
-- Keep the helper out of exposed schemas. No user ID or role comes from input.
create schema if not exists spark_access_private;
revoke all on schema spark_access_private from public;
grant usage on schema spark_access_private to anon, authenticated, service_role;

create or replace function spark_access_private.factor_ok()
returns boolean language sql stable security definer set search_path = ''
as $$
  select case
    when auth.uid() is null then false
    when auth.jwt() ->> 'aal' = 'aal2' then true
    else not exists (
      select 1 from auth.mfa_factors
      where user_id = auth.uid() and status = 'verified'
    )
  end
$$;
revoke all on function spark_access_private.factor_ok() from public, anon;
grant execute on function spark_access_private.factor_ok() to authenticated, service_role;

-- Covers REST, including privileged RPCs that do not rely on table RLS.
create or replace function spark_access_private.require_mfa()
returns void language plpgsql stable security invoker set search_path = ''
as $$
begin
  if current_user = 'authenticated' then
    if not spark_access_private.factor_ok() then
      raise insufficient_privilege using message = 'Verify your authenticator code to continue.';
    end if;
  end if;
end
$$;
revoke all on function spark_access_private.require_mfa() from public;
grant execute on function spark_access_private.require_mfa() to anon, authenticated, service_role;

do $$
declare target regclass;
begin
  if exists (
    select 1 from pg_db_role_setting, unnest(setconfig) setting
    where setting like 'pgrst.db_pre_request=%'
    and setting <> 'pgrst.db_pre_request=spark_access_private.require_mfa'
  ) then raise exception 'Review existing pre-request hook before installing MFA'; end if;

  -- Storage and Realtime do not call the PostgREST hook.
  for target in
    select 'storage.objects'::regclass
    union
    select format('%I.%I',schemaname,tablename)::regclass
    from pg_publication_tables where pubname='supabase_realtime' and schemaname='public'
  loop
    execute format('create policy spark_require_verified_factor on %s as restrictive for all to authenticated using ((select spark_access_private.factor_ok())) with check ((select spark_access_private.factor_ok()))',target);
  end loop;
end
$$;
alter role authenticator set pgrst.db_pre_request = 'spark_access_private.require_mfa';
notify pgrst, 'reload config';
