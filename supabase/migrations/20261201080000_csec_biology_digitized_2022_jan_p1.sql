-- Record the digitized and figure-cropped January 2022 Paper 1.
do $$
begin
  update public.spark_subjects set stats=jsonb_set(stats,'{digitizedHistoricalPapers}','29'::jsonb,true),updated_at=now()
   where id='biology' and enabled=false and status='draft' and stats->>'digitizedHistoricalPapers'='28';
  if not found then raise exception 'Biology draft was not in the expected state for the January 2022 paper count update'; end if;
end;
$$;
