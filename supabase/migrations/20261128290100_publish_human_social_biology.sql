-- Enable HSB only after its catalog, archive and V2 Paper 2 release gates pass.
begin;
do $$
declare
  v_sections integer;
  v_topics integer;
  v_rubrics integer;
  v_active_rubrics integer;
  v_draft_rubrics integer;
  v_criteria_verified integer;
  v_papers_verified integer;
begin
  select count(*) filter (where enabled) into v_sections
  from public.spark_subject_sections
  where subject_id='human-and-social-biology';
  if v_sections <> 12 then raise exception 'HSB publish requires 12 enabled sections'; end if;

  select count(*) filter (where enabled) into v_topics
  from public.spark_subject_topics
  where subject_id='human-and-social-biology';
  if v_topics <> 87 then raise exception 'HSB publish requires 87 enabled topics'; end if;

  select count(*), count(*) filter (where active and verification_status='verified'),
    count(*) filter (where verification_status='draft')
    into v_rubrics, v_active_rubrics, v_draft_rubrics
  from spark_grading_private.rubrics_v2
  where subject_id='human-and-social-biology' and rubric_version='hsb-p2-source-draft-v1';
  if v_rubrics <> 34 or v_active_rubrics <> 34 or v_draft_rubrics <> 0 then
    raise exception 'HSB publish requires 34 verified and active Paper 2 V2 rubrics';
  end if;

  select count(*) into v_criteria_verified
  from spark_grading_private.criterion_verifications_v2 c
  join spark_grading_private.rubrics_v2 r using (subject_id,rubric_version,paper_id)
  where c.subject_id='human-and-social-biology' and c.rubric_version='hsb-p2-source-draft-v1'
    and c.outcome='verified' and c.criterion_sha256=(
      select encode(pg_catalog.sha256(convert_to(item.c::text,'UTF8')),'hex')
      from jsonb_array_elements(r.criteria) item(c) where item.c->>'id'=c.criterion_id
    );
  if v_criteria_verified <> 1526 then raise exception 'HSB publish requires 1,526 current verified criterion records'; end if;

  select count(*) into v_papers_verified
  from spark_grading_private.paper_verifications_v2 p
  join spark_grading_private.rubrics_v2 r using (subject_id,rubric_version,paper_id)
  where p.subject_id='human-and-social-biology' and p.rubric_version='hsb-p2-source-draft-v1'
    and p.outcome='verified' and p.source_sha256=r.source_sha256;
  if v_papers_verified <> 34 then raise exception 'HSB publish requires 34 verified paper records'; end if;

  update public.spark_subjects
  set enabled=true,status='live',
      learning_config=jsonb_set(jsonb_set(coalesce(learning_config,'{}'::jsonb),'{releaseStage}','"live"'::jsonb,true),'{activationGates}','[]'::jsonb,true),
      updated_at=now()
  where id='human-and-social-biology';
  if not found then raise exception 'HSB catalog row was not found'; end if;
end $$;
commit;
