-- Record the transcribed and figure-cropped 2012 May/June Paper 1.
do $$
begin
  update public.spark_subjects
     set stats = jsonb_set(stats, '{digitizedHistoricalPapers}', '17'::jsonb, true),
         updated_at = now()
   where id = 'biology'
     and enabled = false
     and status = 'draft'
     and stats ->> 'digitizedHistoricalPapers' = '16';

  if not found then
    raise exception 'Biology draft was not in the expected state for the 2012 paper count update';
  end if;
end;
$$;
