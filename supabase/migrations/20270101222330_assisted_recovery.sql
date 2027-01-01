-- Extend the original reset transaction without leaving its old entry point exposed.
set local lock_timeout='4s';
alter function public.spark_account_security(text,uuid,uuid,text,jsonb) set schema spark_recovery;
revoke all on function spark_recovery.spark_account_security(text,uuid,uuid,text,jsonb)
  from public,anon,authenticated,service_role;

alter table spark_recovery.requests
  add column address text,
  add column family uuid[] not null default '{}',
  add column confirmed_by uuid,
  add column disputed boolean not null default false,
  add column mail_hash text,
  add column mail_until timestamptz,
  add column failures integer not null default 0,
  add column verified_at timestamptz;

-- Freeze eligible links at request creation and recheck them on every decision.
create function spark_recovery.guardians(person uuid, since_at timestamptz)
returns table(link uuid, guardian uuid)
language sql stable set search_path='' as $$
  select l.id, l.parent_id from public.parent_student_links l
  join public.profiles p on p.id=l.parent_id and p.role='parent'
  join auth.users u on u.id=p.id and u.email_confirmed_at<=since_at
  where l.student_id=person and l.status='approved' and l.approved_at<=since_at
    and u.deleted_at is null and (u.banned_until is null or u.banned_until<now())
$$;

update spark_recovery.requests q set address=u.email,
  family=array(select link from spark_recovery.guardians(q.subject,q.requested_at))
from auth.users u where u.id=q.subject;

create function spark_recovery.prepare_request()
returns trigger language plpgsql security definer set search_path='' as $$
declare g record;
begin
  select email into new.address from auth.users where id=new.subject and email_confirmed_at is not null;
  new.family:='{}';
  new.confirmed_by:=null;
  new.disputed:=false;
  new.mail_hash:=null;
  new.mail_until:=null;
  new.verified_at:=null;
  new.failures:=0;
  for g in select * from spark_recovery.guardians(new.subject,new.requested_at) loop
    new.family:=array_append(new.family,g.link);
    perform spark_recovery.record_event(g.guardian,'Guardian confirmation requested');
  end loop;
  return new;
end $$;
create trigger prepare_review before insert or update of id on spark_recovery.requests
  for each row execute function spark_recovery.prepare_request();

create function spark_recovery.progress(q spark_recovery.requests)
returns jsonb language sql stable set search_path='' as $$
  select jsonb_build_object(
    'id',q.id,'expires',q.requested_at+interval '48 hours',
    'emailVerified',q.verified_at is not null,
    'codeExpires',case when q.mail_hash is not null then q.mail_until end,
    'guardian',case when cardinality(q.family)=0 then 'unlinked'
      when q.disputed then 'disputed'
      when exists(select 1 from spark_recovery.guardians(q.subject,q.requested_at)
                  where link=q.confirmed_by and link=any(q.family)) then 'confirmed'
      when not exists(select 1 from spark_recovery.guardians(q.subject,q.requested_at)
                  where link=any(q.family)) then 'unavailable'
      else 'pending' end)
$$;

create function public.spark_account_security(operation text,actor uuid,sid uuid,assurance text,payload jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  q spark_recovery.requests;
  result jsonb;
  admin_session boolean;
  parent_session boolean;
  fresh boolean;
  rel uuid;
  ticket uuid;
  who uuid;
  label text;
  failure constant jsonb:='{"error":"denied"}';
  stale constant jsonb:='{"error":"stale"}';
begin
  if operation in ('contact','history','issue','request','recover','resolve','deny') then
    return spark_recovery.spark_account_security(operation,actor,sid,assurance,payload);
  end if;
  if operation='inbox' then
    result:=spark_recovery.spark_account_security(operation,actor,sid,assurance,payload);
    if result ? 'error' then return result; end if;
    -- Only dedicated MFA-verified staff get this context. No marks, contact
    -- details of relatives, answers, verification codes or tokens.
    return jsonb_set(result,'{requests}',coalesce((
      select jsonb_agg(r.item || spark_recovery.progress(a) || jsonb_build_object(
        'name',p.name,'joined',u.created_at,'role',p.role,
        'subjects',array(select s.name from public.spark_student_subject_enrollments e
          join public.spark_subjects s on s.id=e.subject_id where e.student_id=a.subject and e.status='active'
          order by s.name limit 20),
        'activity',coalesce((select jsonb_agg(t) from (
          select s.name as subject, x.submitted_at from public.exam_attempts x
          join public.spark_subjects s on s.id=x.subject_id where x.user_id=a.subject
          and x.submitted_at is not null order by x.submitted_at desc limit 3) t),'[]'::jsonb))
          order by a.requested_at)
      from jsonb_array_elements(result->'requests') r(item)
      join spark_recovery.requests a on a.id=(r.item->>'id')::uuid
      join auth.users u on u.id=a.subject join public.profiles p on p.id=a.subject
    ),'[]'::jsonb));
  end if;

  if actor is null or sid is null or operation not in ('sendVerification','verifyEmail','recoveryStatus',
     'guardianInbox','guardianConfirm','guardianDecline','approve') then return failure; end if;
  select p.is_admin and p.account_type='admin' and s.aal='aal2' and assurance='aal2',
    p.role='parent' and ((s.aal='aal2' and assurance='aal2') or not exists(
      select 1 from auth.mfa_factors f where f.user_id=actor and f.status='verified')),
    exists(select 1 from auth.mfa_amr_claims m where m.session_id=s.id and m.authentication_method='totp'
      and greatest(m.updated_at,m.created_at)>now()-interval '5 minutes')
    into admin_session,parent_session,fresh
    from auth.sessions s join auth.users u on u.id=s.user_id join public.profiles p on p.id=u.id
    where s.id=sid and s.user_id=actor and s.aal::text=assurance and u.email_confirmed_at is not null
      and (s.not_after is null or s.not_after>now()) and (u.banned_until is null or u.banned_until<now());
  if not found then return failure; end if;

  if operation='guardianInbox' then
    if parent_session is not true then return failure; end if;
    return jsonb_build_object('saved',true,'requests',coalesce((
      select jsonb_agg(jsonb_build_object('id',a.id,'name',p.name,'requested_at',a.requested_at))
      from spark_recovery.requests a join public.profiles p on p.id=a.subject
      join lateral spark_recovery.guardians(a.subject,a.requested_at) g on g.link=any(a.family)
      where g.guardian=actor and a.requested_at>now()-interval '48 hours'
      and not a.disputed and a.confirmed_by is null),'[]'::jsonb));
  end if;
  if operation='recoveryStatus' then
    if assurance<>'aal1' then return failure; end if;
    select * into q from spark_recovery.requests where subject=actor and requested_at>now()-interval '48 hours';
    if found then return jsonb_build_object('saved',true,'request',spark_recovery.progress(q)); end if;
    select event into label from spark_recovery.events where subject=actor and
      event in ('Recovery requested','Recovery declined','Recovery approved','Authenticator added','Authenticator removed')
      order by occurred_at desc limit 1;
    return jsonb_build_object('saved',true,'state',case label when 'Recovery declined' then 'declined'
      when 'Recovery requested' then 'expired' else 'none' end);
  end if;

  ticket:=(payload->>'id')::uuid;
  select subject into who from spark_recovery.requests where id=ticket;
  if who is null then return stale; end if;
  if operation='approve' then
    if admin_session is not true or actor=who then return failure; end if;
    if not fresh then return '{"error":"recent"}'; end if;
    if payload->>'verified' is distinct from 'true' or coalesce(length(btrim(payload->>'note')),0) not between 8 and 250
      then return '{"error":"invalid"}'; end if;
    perform pg_advisory_xact_lock(hashtext(actor::text));
  end if;
  perform pg_advisory_xact_lock(hashtext(who::text));
  select * into q from spark_recovery.requests where id=ticket and subject=who
    and requested_at>now()-interval '48 hours' for update;
  if not found then return stale; end if;
  if not exists(select 1 from auth.users where id=who and email=q.address and email_confirmed_at is not null)
    then return stale; end if;

  if operation in ('guardianConfirm','guardianDecline') then
    if parent_session is not true or actor=who then return failure; end if;
    select link into rel from spark_recovery.guardians(who,q.requested_at) where guardian=actor and link=any(q.family);
    if rel is null then return failure; end if;
    if q.confirmed_by is not null or q.disputed then return stale; end if;
    update spark_recovery.requests set disputed=operation='guardianDecline',
      confirmed_by=case when operation='guardianConfirm' then rel end where id=ticket;
    perform spark_recovery.record_event(who,case when operation='guardianConfirm'
      then 'Guardian confirmed recovery' else 'Guardian disputed recovery' end,actor);
    return '{"saved":true}';
  end if;

  if operation='sendVerification' then
    if not (coalesce(admin_session,false) or (actor=who and assurance='aal1')) then return failure; end if;
    if q.verified_at is not null or q.disputed then return stale; end if;
    if coalesce(payload->>'hash','') !~ '^[a-f0-9]{64}$' then return '{"error":"invalid"}'; end if;
    if payload->>'failed'='true' then
      update spark_recovery.requests set mail_hash=null,mail_until=null where id=ticket and mail_hash=payload->>'hash';
      insert into spark_recovery.events(subject,event,delivery_error) values(who,'Verification email failed','Delivery failed');
      return '{"saved":true}';
    end if;
    if exists(select 1 from spark_recovery.events where subject=who and event='Verification email requested'
       and occurred_at>now()-interval '60 seconds') or
       (select count(*) from spark_recovery.events where subject=who and event='Verification email requested'
        and occurred_at>now()-interval '1 hour')>=3 then return '{"error":"limit"}'; end if;
    update spark_recovery.requests set mail_hash=payload->>'hash',
      mail_until=least(now()+interval '10 minutes',q.requested_at+interval '48 hours'),failures=0 where id=ticket;
    insert into spark_recovery.events(subject,event,reviewer) values(who,'Verification email requested',actor);
    -- Private response consumed exclusively by the Edge function.
    return jsonb_build_object('recipient',q.address);
  end if;

  if operation='verifyEmail' then
    if actor<>who or assurance<>'aal1' then return failure; end if;
    if q.verified_at is not null or q.disputed then return stale; end if;
    if q.mail_hash is null or q.mail_until<=now() or q.failures>=5 then return '{"error":"expired"}'; end if;
    if q.mail_hash is distinct from (payload->>'hash') then
      update spark_recovery.requests set failures=failures+1,
        mail_hash=case when failures<4 then mail_hash end where id=ticket;
      if q.failures>=4 then return '{"error":"expired"}'; end if;
      return '{"error":"incorrect"}';
    end if;
    update spark_recovery.requests set mail_hash=null,mail_until=null,verified_at=now() where id=ticket;
    perform spark_recovery.record_event(who,'Recovery email verified');
    return '{"saved":true}';
  end if;

  if operation='approve' then
    if payload->>'reviewed' is distinct from 'true' or payload->>'matched' is distinct from 'true'
       or q.verified_at is null or (spark_recovery.progress(q)->>'guardian') not in ('confirmed','unlinked')
       then return '{"error":"incomplete"}'; end if;
    -- Record the evidence in the same transaction as the existing MFA reset.
    result:=spark_recovery.spark_account_security(operation,actor,sid,assurance,payload);
    if result->>'saved'='true' then
      insert into spark_recovery.events(subject,event,reviewer)
        values(who,case when q.confirmed_by is null then 'Identity checklist and email verified'
        else 'Identity checklist, email and guardian verified' end,actor);
    end if;
    return result;
  end if;
  return failure;
end $$;

revoke all on all functions in schema spark_recovery from public,anon,authenticated,service_role;
revoke all on function public.spark_account_security(text,uuid,uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.spark_account_security(text,uuid,uuid,text,jsonb) to service_role;
notify pgrst,'reload schema';
