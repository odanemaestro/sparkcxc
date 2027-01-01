-- The browser never calls these RPCs. The Edge function supplies validated
-- user, session and assurance claims separately from the untrusted payload.
set local lock_timeout = '4s';
create schema spark_recovery;
revoke all on schema spark_recovery from public, anon, authenticated;

create table spark_recovery.events (
  id uuid primary key default gen_random_uuid(),
  subject uuid not null references auth.users(id) on delete cascade,
  occurred_at timestamptz not null default clock_timestamp(),
  event text not null,
  reviewer uuid,
  review_note text,
  recipient text,
  delivery_key uuid,
  attempts integer not null default 0,
  retry_at timestamptz default now(),
  sent_at timestamptz,
  delivery_error text
);
create index recovery_history on spark_recovery.events(subject, occurred_at desc);
create index recovery_delivery on spark_recovery.events(retry_at) where recipient is not null;
create table spark_recovery.codes (
  subject uuid not null references auth.users(id) on delete cascade,
  digest text not null check (digest ~ '^[a-f0-9]{64}$'),
  primary key(subject, digest)
);
create table spark_recovery.requests (
  id uuid primary key default gen_random_uuid(),
  subject uuid unique not null references auth.users(id) on delete cascade,
  requested_at timestamptz not null default now()
);
create table spark_recovery.messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  topic text not null,
  message text not null,
  source_hash text not null,
  closed_by uuid,
  closed_at timestamptz
);
create index inbox_by_date on spark_recovery.messages(created_at desc);
alter table spark_recovery.events enable row level security;
alter table spark_recovery.codes enable row level security;
alter table spark_recovery.requests enable row level security;
alter table spark_recovery.messages enable row level security;
revoke all on all tables in schema spark_recovery from public, anon, authenticated;

create function spark_recovery.record_event(
  person uuid, activity text, reviewer uuid default null, note text default null
) returns void language sql security definer set search_path = '' as $$
  insert into spark_recovery.events(subject,event,reviewer,review_note,recipient)
    select id, activity, reviewer, note,
      case when activity <> 'Recovery code rejected' and email_confirmed_at is not null then email end
    from auth.users where id=person;
$$;

-- Capture changes through Auth itself, including changes outside the SPA.
create function spark_recovery.factor_changed()
returns trigger language plpgsql security definer set search_path = '' as $$
declare person uuid;
begin
  if tg_op <> 'DELETE' and new.status='verified' and
     (tg_op='INSERT' or old.status <> 'verified') then
    person := new.user_id;
    perform spark_recovery.record_event(person,'Authenticator added');
  elsif tg_op <> 'INSERT' and old.status='verified' and
        (tg_op='DELETE' or new.status <> 'verified') then
    person := old.user_id;
    delete from spark_recovery.codes where subject=person;
    perform spark_recovery.record_event(person,'Authenticator removed');
  else
    return null;
  end if;
  delete from spark_recovery.requests where subject=person;
  return null;
end $$;
create trigger spark_track_factor after insert or update of status or delete on auth.mfa_factors
  for each row execute function spark_recovery.factor_changed();

-- A signed access token may outlive the session that issued it. After a reset
-- only a real, still active session can access the application.
create or replace function spark_access_private.factor_ok()
returns boolean language sql stable security definer set search_path = ''
as $$
  select case
    when auth.uid() is null then false
    when exists (select 1 from spark_recovery.events where subject=auth.uid()
      and event in ('Recovered with backup code','Recovery approved'))
      and not exists (select 1 from auth.sessions where user_id=auth.uid()
        and id::text=auth.jwt()->>'session_id') then false
    when auth.jwt() ->> 'aal' = 'aal2' then true
    else not exists (select 1 from auth.mfa_factors where user_id=auth.uid() and status='verified')
  end
$$;

create function public.spark_account_security(
  operation text, actor uuid, sid uuid, assurance text, payload jsonb
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  person uuid := actor;
  request_id uuid;
  fresh boolean;
  elevated boolean;
  note text := btrim(payload->>'note');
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

  if operation in ('inbox','resolve','approve','deny') then
    if not exists (select 1 from public.profiles where id=actor and is_admin and account_type='admin')
      then return failure; end if;
    if elevated is not true then return '{"error":"admin_mfa"}'; end if;
    if operation='inbox' then
      return jsonb_build_object(
        'requests',coalesce((select jsonb_agg(r) from (
          select q.id,u.email,q.requested_at from spark_recovery.requests q
          join auth.users u on q.subject=u.id where q.requested_at>now()-interval '48 hours'
          order by q.requested_at limit 50) r),'[]'::jsonb),
        'messages',coalesce((select jsonb_agg(m) from (
          select id,created_at,name,email,topic,message from spark_recovery.messages
          where closed_at is null order by created_at limit 50) m),'[]'::jsonb),
        'history',coalesce((select jsonb_agg(h) from (
          select e.occurred_at,e.event,u.email,e.reviewer,e.review_note,e.delivery_error
          from spark_recovery.events e join auth.users u on e.subject=u.id
          order by e.occurred_at desc limit 50) h),'[]'::jsonb));
    end if;
    if operation='resolve' then
      update spark_recovery.messages set closed_at=now(),closed_by=actor
        where id=(payload->>'id')::uuid and closed_at is null;
      if not found then return '{"error":"stale"}'; end if;
      return '{"saved":true}';
    end if;
    if fresh is not true then return '{"error":"recent"}'; end if;
    if coalesce(length(note),0) not between 8 and 250
      or (operation='approve' and (payload->>'verified') is distinct from 'true')
      then return '{"error":"invalid"}'; end if;
    request_id := (payload->>'id')::uuid;
    select subject into person from spark_recovery.requests where id=request_id;
    if person is null or person=actor then return '{"error":"stale"}'; end if;
    perform pg_advisory_xact_lock(hashtext(person::text));
    delete from spark_recovery.requests where id=request_id and subject=person
      and requested_at > now()-interval '48 hours';
    if not found then return '{"error":"stale"}'; end if;
    if operation='deny' then
      perform spark_recovery.record_event(person,'Recovery declined',actor,note);
      return '{"saved":true}';
    end if;
    if exists(select 1 from public.profiles where id=person and (is_admin or account_type='admin'))
      then return failure; end if;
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
  elsif operation in ('request','recover') then
    if assurance is distinct from 'aal1' or not exists(select 1 from auth.sessions
      where id=sid and aal='aal1' and created_at>now()-interval '15 minutes')
      then return '{"error":"recent"}'; end if;
    if not exists(select 1 from auth.mfa_factors where user_id=actor and status='verified' and factor_type='totp')
      then return failure; end if;
    if operation='request' then
      if exists(select 1 from public.profiles where id=actor and (is_admin or account_type='admin'))
        then return '{"error":"admin_recovery"}'; end if;
      if exists(select 1 from spark_recovery.requests where subject=actor and requested_at>now()-interval '48 hours')
        then return '{"saved":true}'; end if;
      if exists(select 1 from spark_recovery.events where subject=actor and event='Recovery requested'
        and occurred_at>now()-interval '1 hour') then return limited; end if;
      insert into spark_recovery.requests(subject) values(actor)
        on conflict(subject) do update set id=gen_random_uuid(),requested_at=now();
      perform spark_recovery.record_event(actor,'Recovery requested');
      return '{"saved":true}';
    end if;
    if (select count(*) from spark_recovery.events where subject=actor and event='Recovery code rejected'
      and occurred_at>now()-interval '15 minutes')>=5 then return limited; end if;
    delete from spark_recovery.codes where subject=actor and digest=payload->>'hash';
    if not found then
      perform spark_recovery.record_event(actor,'Recovery code rejected');
      return '{"error":"code"}';
    end if;
  else return failure;
  end if;

  -- Only a consumed code or an approved request reaches this point. Revoke
  -- every existing session and the old set atomically with the lost factors.
  if exists(select 1 from auth.mfa_factors where user_id=person and status='verified'
            and factor_type<>'totp') then raise exception 'Unsupported factor'; end if;
  delete from auth.sessions where user_id=person;
  delete from auth.mfa_factors where user_id=person and factor_type='totp';
  if not found then raise exception 'Factor changed'; end if;
  if operation='approve' then
    perform spark_recovery.record_event(person,'Recovery approved',actor,note);
  else
    perform spark_recovery.record_event(person,'Recovered with backup code');
  end if;
  return '{"saved":true}';
end $$;
revoke all on function public.spark_account_security(text,uuid,uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.spark_account_security(text,uuid,uuid,text,jsonb) to service_role;

-- Use a short-lived, single-message capability. No service key in pg_net,
-- user-facing responses or cron job text. Transport errors never block Auth.
create function spark_recovery.dispatch()
returns void language plpgsql security definer set search_path = '' as $$
declare
  endpoint text;
  job record;
begin
  delete from spark_recovery.requests where requested_at < now()-interval '48 hours';
  delete from spark_recovery.messages where closed_at < now()-interval '90 days';
  if not exists(select 1 from spark_recovery.events where recipient is not null and retry_at<=now()) then return; end if;
  select rtrim(decrypted_secret,'/') into endpoint from vault.decrypted_secrets where name='spark_project_url';
  if endpoint is null or endpoint !~ '^https://[a-z0-9]+[.]supabase[.]co$' then raise exception 'Set project URL in Vault'; end if;
  for job in
    update spark_recovery.events set delivery_key=gen_random_uuid(),attempts=attempts+1,
      retry_at=now()+make_interval(mins=>least(120,2^attempts)::integer)
    where id in (select id from spark_recovery.events where recipient is not null and retry_at<=now()
      and attempts<16 order by retry_at limit 4 for update skip locked)
    returning id,delivery_key
  loop
    perform net.http_post(url=>endpoint||'/functions/v1/account-security',
      headers=>'{"Content-Type":"application/json"}'::jsonb,
      body=>jsonb_build_object('action','deliver','id',job.id,'key',job.delivery_key),timeout_milliseconds=>15000);
  end loop;
  update spark_recovery.events set recipient=null,delivery_key=null,delivery_error='Delivery expired'
    where attempts>=16 and retry_at<=now() and recipient is not null;
end $$;
create function public.spark_security_mail(item uuid, proof uuid, outcome text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare job spark_recovery.events;
begin
  select * into job from spark_recovery.events where id=item and delivery_key=proof
    and recipient is not null and retry_at>now() for update;
  if not found then return '{}'::jsonb; end if;
  if outcome='read' then
    return jsonb_build_object('recipient',job.recipient,'event',job.event,'time',job.occurred_at);
  end if;
  update spark_recovery.events set delivery_key=null,
    recipient=case when outcome='sent' then null else recipient end,
    sent_at=case when outcome='sent' then now() end,
    delivery_error=case when outcome<>'sent' then left(outcome,50) end where id=item;
  return '{"saved":true}';
end $$;
revoke all on function public.spark_security_mail(uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.spark_security_mail(uuid,uuid,text) to service_role;
revoke all on all functions in schema spark_recovery from public,anon,authenticated;
select cron.schedule('spark-security-notices','* * * * *','select spark_recovery.dispatch()');
notify pgrst,'reload schema';
