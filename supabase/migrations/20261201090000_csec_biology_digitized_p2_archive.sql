-- Keep the draft archive counter aligned with the newly integrated 2021–2022
-- structured Paper 2 modules. This is safe to replay after manual draft QA.
do $$
begin
  update public.spark_subjects
     set stats = jsonb_set(
           coalesce(stats, '{}'::jsonb),
           '{digitizedHistoricalPapers}',
           to_jsonb(greatest(coalesce(nullif(stats ->> 'digitizedHistoricalPapers', '')::integer, 0), 38)),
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
