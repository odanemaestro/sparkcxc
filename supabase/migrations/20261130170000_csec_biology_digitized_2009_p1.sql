-- Record the 2009 May/June Paper 1 after transcription and source-figure audits.
do $$
begin
  update public.spark_subjects
     set stats = jsonb_set(stats, '{digitizedHistoricalPapers}', '14'::jsonb, true),
         updated_at = now()
   where id = 'biology'
     and enabled = false
     and status = 'draft'
     and stats ->> 'digitizedHistoricalPapers' = '13';

  if not found then
    raise exception 'Biology draft was not in the expected state for the 2009 paper count update';
  end if;
end;
$$;
