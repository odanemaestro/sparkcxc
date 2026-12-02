-- Update the internal historical-paper count after the 2005 MJ Paper 1
-- transcription and source figure crops pass the local structure/assets audit.
do $$
begin
  update public.spark_subjects
     set stats = jsonb_set(stats, '{digitizedHistoricalPapers}', '10'::jsonb, true),
         updated_at = now()
   where id = 'biology'
     and enabled = false
     and status = 'draft'
     and stats ->> 'digitizedHistoricalPapers' = '9';

  if not found then
    raise exception 'Biology draft was not in the expected state for the 2005 paper count update';
  end if;
end;
$$;
