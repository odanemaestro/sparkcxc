-- Record the 2007 and 2008 May/June Paper 1 digitizations after local
-- transcription, answer guidance, and source-image audits pass.
do $$
begin
  update public.spark_subjects
     set stats = jsonb_set(stats, '{digitizedHistoricalPapers}', '13'::jsonb, true),
         updated_at = now()
   where id = 'biology'
     and enabled = false
     and status = 'draft'
     and stats ->> 'digitizedHistoricalPapers' = '11';

  if not found then
    raise exception 'Biology draft was not in the expected state for the 2007 and 2008 paper count update';
  end if;
end;
$$;
