-- Add a source-checked sequence rule for the four blank water-treatment rows.
-- The supplied grit-settling value is checked but carries zero marks.
begin;
do $$
declare updated_rows integer;
begin
  with candidate as (
    select rubric.subject_id, rubric.rubric_version, rubric.paper_id,
      rubric.source_sha256, rubric.expected_total_marks,
      count(*) filter (where part->>'id' = 'hsb-2021-mj-p2-q4-p1') as target_count,
      jsonb_agg(
        case when part->>'id' = 'hsb-2021-mj-p2-q4-p1' then
          part || jsonb_build_object('sourceMarking', jsonb_build_object('hsbLabelled', jsonb_build_object(
            'version', 'hsb-p2-labelled-answer-v1',
            'paperId', 'hsb-2021-mj-p2',
            'fields', jsonb_build_array(
              jsonb_build_object('label', 'Order: air is mixed into tanks', 'accepted', jsonb_build_array('3', 'three'), 'knownAnswers', jsonb_build_array('1', 'one', '2', 'two', '4', 'four', '5', 'five')),
              jsonb_build_object('label', 'Order: disposal of effluent', 'accepted', jsonb_build_array('5', 'five'), 'knownAnswers', jsonb_build_array('1', 'one', '2', 'two', '3', 'three', '4', 'four')),
              jsonb_build_object('label', 'Order: removal of non-biodegradable material', 'accepted', jsonb_build_array('1', 'one'), 'knownAnswers', jsonb_build_array('2', 'two', '3', 'three', '4', 'four', '5', 'five')),
              jsonb_build_object('label', 'Order: microorganisms break down organic material', 'accepted', jsonb_build_array('4', 'four'), 'knownAnswers', jsonb_build_array('1', 'one', '2', 'two', '3', 'three', '5', 'five')),
              jsonb_build_object('label', 'Supplied order: grit and sand settle', 'marks', 0, 'accepted', jsonb_build_array('2', 'two'), 'knownAnswers', jsonb_build_array('1', 'one', '3', 'three', '4', 'four', '5', 'five'))
            ),
            'note', 'The source lists sewage-treatment stages in order: screening (1), grit removal (2, already supplied), aeration (3), microbial treatment (4), and effluent disposal (5). The source''s dam-water heading conflicts with its listed sewage stages; this rule follows the printed table sequence and awards no mark for the supplied cell.'
          )))
        else part end
        order by ordinality
      ) as criteria
    from spark_grading_private.rubrics_v2 as rubric
    cross join lateral jsonb_array_elements(rubric.criteria) with ordinality as source(part, ordinality)
    where rubric.subject_id = 'human-and-social-biology'
      and rubric.rubric_version = 'hsb-p2-source-draft-v1'
      and rubric.paper_id = 'hsb-2021-mj-p2'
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
      select 1 from jsonb_array_elements(rubric.criteria) as item(part)
      where part->>'id' = 'hsb-2021-mj-p2-q4-p1'
        and part ? 'sourceMarking'
    );
  get diagnostics updated_rows = row_count;
  if updated_rows > 1 or not exists (
    select 1 from spark_grading_private.rubrics_v2 as rubric
    cross join lateral jsonb_array_elements(rubric.criteria) as item(part)
    where rubric.subject_id = 'human-and-social-biology'
      and rubric.rubric_version = 'hsb-p2-source-draft-v1'
      and rubric.paper_id = 'hsb-2021-mj-p2'
      and rubric.active = false
      and rubric.verification_status = 'draft'
      and rubric.source_sha256 = encode(pg_catalog.sha256(convert_to(rubric.criteria::text, 'UTF8')), 'hex')
      and item.part->>'id' = 'hsb-2021-mj-p2-q4-p1'
      and item.part->'sourceMarking'->'hsbLabelled'->>'version' = 'hsb-p2-labelled-answer-v1'
      and jsonb_array_length(item.part->'sourceMarking'->'hsbLabelled'->'fields') = 5
      and item.part->'sourceMarking'->'hsbLabelled'->'fields'->4->>'marks' = '0'
  ) then
    raise exception 'The inactive HSB draft rubric does not contain the expected checked water-steps table rule';
  end if;
end $$;
commit;
