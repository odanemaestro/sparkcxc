-- Record the 2006 MJ Paper 1 after its transcription and source figure crops are complete.
do $$
begin
  update public.spark_subjects
     set stats = jsonb_set(stats, '{digitizedHistoricalPapers}', '11'::jsonb, true),
         updated_at = now()
   where id = 'biology'
     and enabled = false
     and status = 'draft'
     and stats ->> 'digitizedHistoricalPapers' = '10';

  if not found then
    raise exception 'Biology draft was not in the expected state for the 2006 paper count update';
  end if;
end;
$$;
