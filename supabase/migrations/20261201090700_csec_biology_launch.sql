-- Publish CSEC Biology only after the supplied Paper 1, Paper 2 and Paper 032
-- archive and the seeded course outline have passed the local archive audit.
begin;
do $$
declare
  v_sections integer;
  v_topics integer;
  v_subject public.spark_subjects%rowtype;
begin
  select count(*) filter (where enabled) into v_sections
  from public.spark_subject_sections where subject_id = 'biology';
  if v_sections <> 3 then
    raise exception 'Biology launch requires 3 enabled course sections; found %', v_sections;
  end if;

  select count(*) filter (where enabled) into v_topics
  from public.spark_subject_topics where subject_id = 'biology';
  if v_topics <> 22 then
    raise exception 'Biology launch requires 22 enabled topics; found %', v_topics;
  end if;

  select * into v_subject from public.spark_subjects where id = 'biology' for update;
  if not found then raise exception 'Biology course row is missing'; end if;
  if v_subject.stats->>'suppliedHistoricalPapers' <> '70' then
    raise exception 'Biology launch requires all 70 supplied Paper 1, 2 and 032 scans to be inventoried';
  end if;
  if v_subject.stats->>'paper1PracticeItems' <> '60' or v_subject.stats->>'paper2PracticeSets' <> '1'
     or v_subject.stats->>'paper032PracticeSets' <> '1' then
    raise exception 'Biology launch requires all three practice formats to be present';
  end if;

  update public.spark_subjects
  set enabled = true,
      status = 'live',
      stats = jsonb_set(coalesce(stats, '{}'::jsonb), '{digitizedHistoricalPapers}', '70'::jsonb, true),
      learning_config = jsonb_set(
        jsonb_set(coalesce(learning_config, '{}'::jsonb), '{releaseStage}', '"live"'::jsonb, true),
        '{activationGates}', '[]'::jsonb, true
      ),
      updated_at = now()
  where id = 'biology';
end $$;
commit;
