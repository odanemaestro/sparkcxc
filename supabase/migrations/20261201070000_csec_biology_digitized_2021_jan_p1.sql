-- Record the digitized and figure-cropped January 2021 Paper 1.
do $$
begin
  update public.spark_subjects set stats=jsonb_set(stats,'{digitizedHistoricalPapers}','28'::jsonb,true),updated_at=now()
   where id='biology' and enabled=false and status='draft' and stats->>'digitizedHistoricalPapers'='27';
  if not found then raise exception 'Biology draft was not in the expected state for the January 2021 paper count update'; end if;
end;
$$;
