-- Add one source-checked single-mark rule to an inactive HSB draft rubric.
-- The paper remains draft and no score publication or rubric activation occurs.
begin;
do $$
declare updated_rows integer;
begin
  with candidate as (
    select rubric.subject_id, rubric.rubric_version, rubric.paper_id,
      rubric.source_sha256, rubric.expected_total_marks,
      count(*) filter (where part->>'id' = 'hsb-2007-mj-p2-q7-p3') as target_count,
      jsonb_agg(
        case when part->>'id' = 'hsb-2007-mj-p2-q7-p3' then
          part || jsonb_build_object('sourceMarking', jsonb_build_object('hsbExact', jsonb_build_object(
            'version', 'hsb-p2-exact-short-answer-v1',
            'accepted', jsonb_build_array('poor coordination', 'sleep disturbance', 'nausea', 'anxiety', 'sweating', 'impaired judgement', 'impaired judgment'),
            'confirmedIncorrect', jsonb_build_array('forgetting where he left his keys', 'shaky hands', 'tremor'),
            'note', 'The source asks for one additional alcohol-related symptom, excluding Mr Garcia''s forgetfulness and shaky hands already described. These checked examples earn the single mark; unlisted clinical wording remains for review.'
          )))
        else part end
        order by ordinality
      ) as criteria
    from spark_grading_private.rubrics_v2 as rubric
    cross join lateral jsonb_array_elements(rubric.criteria) with ordinality as source(part, ordinality)
    where rubric.subject_id = 'human-and-social-biology'
      and rubric.rubric_version = 'hsb-p2-source-draft-v1'
      and rubric.paper_id = 'hsb-2007-mj-p2'
      and rubric.active = false
      and rubric.verification_status = 'draft'
    group by rubric.subject_id, rubric.rubric_version, rubric.paper_id,
      rubric.source_sha256, rubric.expected_total_marks
  )
  update spark_grading_private.rubrics_v2 as rubric
  set criteria = candidate.criteria,
      source_sha256 = encode(pg_catalog.sha256(convert_to(candidate.criteria::text, 'UTF8')), 'hex'),
      expected_total_marks = candidate.expected_total_marks
  from candidate
  where rubric.subject_id = candidate.subject_id
    and rubric.rubric_version = candidate.rubric_version
    and rubric.paper_id = candidate.paper_id
    and candidate.target_count = 1
    and rubric.source_sha256 is not distinct from candidate.source_sha256
    and not exists (
      select 1 from jsonb_array_elements(rubric.criteria) as source(part)
      where part->>'id' = 'hsb-2007-mj-p2-q7-p3'
        and part ? 'sourceMarking'
    );
  get diagnostics updated_rows = row_count;
  if updated_rows > 1 or not exists (
    select 1 from spark_grading_private.rubrics_v2 as rubric
    cross join lateral jsonb_array_elements(rubric.criteria) as source(part)
    where rubric.subject_id = 'human-and-social-biology'
      and rubric.rubric_version = 'hsb-p2-source-draft-v1'
      and rubric.paper_id = 'hsb-2007-mj-p2'
      and rubric.active = false
      and rubric.verification_status = 'draft'
      and rubric.source_sha256 = encode(pg_catalog.sha256(convert_to(rubric.criteria::text, 'UTF8')), 'hex')
      and source.part->>'id' = 'hsb-2007-mj-p2-q7-p3'
      and source.part->'sourceMarking'->'hsbExact'->>'version' = 'hsb-p2-exact-short-answer-v1'
      and source.part->'sourceMarking'->'hsbExact'->'accepted' = jsonb_build_array('poor coordination', 'sleep disturbance', 'nausea', 'anxiety', 'sweating', 'impaired judgement', 'impaired judgment')
  ) then
    raise exception 'The inactive HSB draft rubric does not contain the expected checked 2007 symptom rule';
  end if;
end $$;
commit;
