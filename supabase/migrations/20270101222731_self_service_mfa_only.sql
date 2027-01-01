-- Self-service only. The support inbox is independent of account security.
-- Retire the temporary assisted-review API, including its private delegate.
set local lock_timeout='4s';
lock table spark_recovery.requests in access exclusive mode;
do $guard$
begin
  if exists(select 1 from spark_recovery.requests) then
    raise exception 'Review outstanding requests before retiring assisted recovery';
  end if;
end $guard$;
drop trigger prepare_review on spark_recovery.requests;
drop function spark_recovery.prepare_request();
drop function spark_recovery.progress(spark_recovery.requests);
drop function spark_recovery.guardians(uuid,timestamptz);
drop function spark_recovery.spark_account_security(text,uuid,uuid,text,jsonb);
alter table spark_recovery.requests
  drop column address, drop column family, drop column confirmed_by,
  drop column disputed, drop column mail_hash, drop column mail_until,
  drop column failures, drop column verified_at;

create or replace function public.spark_account_security(
  operation text, actor uuid, sid uuid, assurance text, payload jsonb
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  person uuid := actor;
  fresh boolean;
  elevated boolean;
  reply text := lower(btrim(payload->>'email'));
  failure constant jsonb := '{"error":"denied"}';
  limited constant jsonb := '{"error":"limit"}';
begin
  if operation='contact' then
    if coalesce(length(btrim(payload->>'name')),0) not between 1 and 100
      or coalesce(length(reply),0) not between 3 and 254
      or reply !~ '^[^[:space:]@<>]+@[^[:space:]@<>]+[.][^[:space:]@<>]+$'
      or coalesce(length(btrim(payload->>'message')),0) not between 1 and 4000
      or length(payload->>'topic') > 100 or payload->>'source' is null then
      return '{"error":"invalid"}';
    end if;
    perform pg_advisory_xact_lock(hashtext('spark_contact'));
    if (select count(*) from spark_recovery.messages where created_at>now()-interval '1 hour'
         and email=reply)>=4 or
       (select count(*) from spark_recovery.messages where created_at>now()-interval '1 hour'
         and source_hash=payload->>'source')>=20 then return limited; end if;
    insert into spark_recovery.messages(name,email,topic,message,source_hash)
      values (btrim(payload->>'name'),reply,coalesce(nullif(btrim(payload->>'topic'),''),'General enquiry'),
        btrim(payload->>'message'),payload->>'source');
    return '{"saved":true}';
  end if;

  if actor is null or sid is null then return failure; end if;
  perform pg_advisory_xact_lock(hashtext(actor::text));
  select s.aal='aal2' and assurance='aal2',
    exists (select 1 from auth.mfa_amr_claims m where m.session_id=s.id
      and m.authentication_method='totp' and greatest(m.updated_at,m.created_at)>now()-interval '5 minutes')
    into elevated, fresh
    from auth.sessions s join auth.users u on u.id=s.user_id
    where s.id=sid and s.user_id=actor and u.email_confirmed_at is not null
      and (s.not_after is null or s.not_after>now()) and (u.banned_until is null or u.banned_until<now());
  if not found then return failure; end if;

  if operation in ('inbox','resolve') then
    if not exists (select 1 from public.profiles where id=actor and is_admin and account_type='admin')
      then return failure; end if;
    if elevated is not true then return '{"error":"admin_mfa"}'; end if;
    if operation='inbox' then
      return jsonb_build_object(
        'messages',coalesce((select jsonb_agg(m) from (
          select id,created_at,name,email,topic,message from spark_recovery.messages
          where closed_at is null order by created_at limit 50) m),'[]'::jsonb),
        'history','[]'::jsonb,'requests','[]'::jsonb);
    end if;
    if operation='resolve' then
      update spark_recovery.messages set closed_at=now(),closed_by=actor
        where id=(payload->>'id')::uuid and closed_at is null;
      if not found then return '{"error":"stale"}'; end if;
      return '{"saved":true}';
    end if;
  elsif operation='history' then
    if elevated is not true and exists(select 1 from auth.mfa_factors where user_id=actor and status='verified')
      then return failure; end if;
    return jsonb_build_object('count',(select count(*) from spark_recovery.codes where subject=actor),
      'history',coalesce((select jsonb_agg(h) from (select event,occurred_at from spark_recovery.events
        where subject=actor order by occurred_at desc limit 20) h),'[]'::jsonb));
  elsif operation='issue' then
    if elevated is not true or fresh is not true then return '{"error":"recent"}'; end if;
    if not exists (select 1 from auth.mfa_factors where user_id=actor and status='verified' and factor_type='totp')
      or jsonb_array_length(payload->'hashes') is distinct from 10 then return failure; end if;
    if (select count(*) from spark_recovery.events where subject=actor and event='Recovery codes generated'
        and occurred_at>now()-interval '15 minutes')>=3 then return limited; end if;
    delete from spark_recovery.codes where subject=actor;
    insert into spark_recovery.codes(subject,digest) select actor,value from jsonb_array_elements_text(payload->'hashes');
    perform spark_recovery.record_event(actor,'Recovery codes generated');
    return '{"saved":true}';
  elsif operation='recover' then
    if assurance is distinct from 'aal1' or not exists(select 1 from auth.sessions
      where id=sid and aal='aal1' and created_at>now()-interval '15 minutes')
      then return '{"error":"recent"}'; end if;
    if not exists(select 1 from auth.mfa_factors where user_id=actor and status='verified' and factor_type='totp')
      then return failure; end if;
    if (select count(*) from spark_recovery.events where subject=actor and event='Recovery code rejected'
      and occurred_at>now()-interval '15 minutes')>=5 then return limited; end if;
    delete from spark_recovery.codes where subject=actor and digest=payload->>'hash';
    if not found then
      perform spark_recovery.record_event(actor,'Recovery code rejected');
      return '{"error":"code"}';
    end if;
  else return failure;
  end if;

  -- Only a consumed recovery code reaches this point. Revoke
  -- every existing session and the old set atomically with the lost factors.
  if exists(select 1 from auth.mfa_factors where user_id=person and status='verified'
            and factor_type<>'totp') then raise exception 'Unsupported factor'; end if;
  delete from auth.sessions where user_id=person;
  delete from auth.mfa_factors where user_id=person and factor_type='totp';
  if not found then raise exception 'Factor changed'; end if;
  perform spark_recovery.record_event(person,'Recovered with backup code');
  return '{"saved":true}';
end $$;
revoke all on function public.spark_account_security(text,uuid,uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.spark_account_security(text,uuid,uuid,text,jsonb) to service_role;

notify pgrst,'reload schema';
