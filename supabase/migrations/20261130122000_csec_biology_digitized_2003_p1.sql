-- Record the 2003 MJ Paper 1 after its transcription and figure crops are complete.
do $$
begin
  update public.spark_subjects
     set stats = jsonb_set(stats, '{digitizedHistoricalPapers}', '8'::jsonb, true),
         updated_at = now()
   where id = 'biology'
     and enabled = false
     and status = 'draft'
     and stats ->> 'digitizedHistoricalPapers' = '7';

  if not found then
    raise exception 'Biology draft was not in the expected state for the 2003 paper count update';
  end if;
end;
$$;
