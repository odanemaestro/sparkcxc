-- Include the digitized January 2020 structured Paper 2 in the disabled archive.
do $$
begin
  update public.spark_subjects
     set stats = jsonb_set(
           coalesce(stats, '{}'::jsonb),
           '{digitizedHistoricalPapers}',
           to_jsonb(greatest(coalesce(nullif(stats ->> 'digitizedHistoricalPapers', '')::integer, 0), 40)),
           true
         ),
         updated_at = now()
   where id = 'biology'
     and enabled = false
     and status = 'draft';

  if not found then
    raise exception 'Biology course must remain a disabled draft while its archive count is updated';
  end if;
end;
$$;
