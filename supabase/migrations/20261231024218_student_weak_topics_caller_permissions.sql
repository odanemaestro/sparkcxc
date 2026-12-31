-- This legacy view is absent from environments with only the SPARK course schema.
-- Preserve the calculation and apply quiz_attempts' existing per-student RLS policy.
do $migration$
begin
  if to_regclass('public.student_weak_topics') is null then
    return;
  end if;

  alter view public.student_weak_topics set (security_invoker = true);
  revoke all privileges on public.student_weak_topics from public, anon, authenticated;
  grant select on public.student_weak_topics to authenticated;
end
$migration$;
