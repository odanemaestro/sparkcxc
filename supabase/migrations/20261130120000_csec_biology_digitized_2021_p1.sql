-- Update the internal historical-paper count after the 2021 MJ Paper 1
-- transcription, answer guidance and source figure crops pass the local audit.
do $$
begin
  update public.spark_subjects
     set stats = jsonb_set(stats, '{digitizedHistoricalPapers}', '6'::jsonb, true),
         updated_at = now()
   where id = 'biology'
     and enabled = false
     and status = 'draft'
     and stats ->> 'digitizedHistoricalPapers' = '5';

  if not found then
    raise exception 'Biology draft was not in the expected state for the 2021 paper count update';
  end if;
end;
$$;
