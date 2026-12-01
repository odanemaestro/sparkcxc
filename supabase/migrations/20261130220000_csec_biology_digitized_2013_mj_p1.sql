-- Record the transcribed and figure-cropped May/June 2013 Paper 1.
do $$
begin
  update public.spark_subjects
     set stats = jsonb_set(stats, '{digitizedHistoricalPapers}', '19'::jsonb, true),
         updated_at = now()
   where id = 'biology'
     and enabled = false
     and status = 'draft'
     and stats ->> 'digitizedHistoricalPapers' = '18';

  if not found then
    raise exception 'Biology draft was not in the expected state for the May/June 2013 paper count update';
  end if;
end;
$$;
