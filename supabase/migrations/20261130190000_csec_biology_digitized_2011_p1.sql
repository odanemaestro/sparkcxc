-- Record the transcribed and figure-cropped 2011 May/June Paper 1.
do $$
begin
  update public.spark_subjects
     set stats = jsonb_set(stats, '{digitizedHistoricalPapers}', '16'::jsonb, true),
         updated_at = now()
   where id = 'biology'
     and enabled = false
     and status = 'draft'
     and stats ->> 'digitizedHistoricalPapers' = '15';

  if not found then
    raise exception 'Biology draft was not in the expected state for the 2011 paper count update';
  end if;
end;
$$;
