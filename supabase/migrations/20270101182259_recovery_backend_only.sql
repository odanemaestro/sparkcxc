-- Keep the same backend-only boundary as other private SPARK data.
-- A future permissive policy cannot implicitly open these tables to clients.
create policy spark_backend_only on spark_recovery.events as restrictive
  for all to anon, authenticated using (false) with check (false);
create policy spark_backend_only on spark_recovery.requests as restrictive
  for all to anon, authenticated using (false) with check (false);
create policy spark_backend_only on spark_recovery.messages as restrictive
  for all to anon, authenticated using (false) with check (false);
create policy spark_backend_only on spark_recovery.codes as restrictive
  for all to anon, authenticated using (false) with check (false);
