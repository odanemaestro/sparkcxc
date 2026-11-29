-- Add a source-checked rule for the four ordered fields in a May 2021 HSB table.
-- The rubric remains inactive/draft and cannot publish scores.
begin;
do $$
declare updated_rows integer;
begin
  with candidate as (
    select rubric.subject_id, rubric.rubric_version, rubric.paper_id,
      rubric.source_sha256, rubric.expected_total_marks,
      count(*) filter (where part->>'id' = 'hsb-2021-mj-p2-q1-p1') as target_count,
      jsonb_agg(
        case when part->>'id' = 'hsb-2021-mj-p2-q1-p1' then
          part || jsonb_build_object('sourceMarking', jsonb_build_object('hsbLabelled', jsonb_build_object(
            'version', 'hsb-p2-labelled-answer-v1',
            'paperId', 'hsb-2021-mj-p2',
            'fields', jsonb_build_array(
              jsonb_build_object('label', 'Order: baby expelled head first', 'accepted', jsonb_build_array('3', 'three'), 'knownAnswers', jsonb_build_array('1', 'one', '2', 'two', '4', 'four')),
              jsonb_build_object('label', 'Order: release of oxytocin', 'accepted', jsonb_build_array('1', 'one'), 'knownAnswers', jsonb_build_array('2', 'two', '3', 'three', '4', 'four')),
              jsonb_build_object('label', 'Order: contractions move the baby through cervix and vagina', 'accepted', jsonb_build_array('2', 'two'), 'knownAnswers', jsonb_build_array('1', 'one', '3', 'three', '4', 'four')),
              jsonb_build_object('label', 'Order: placenta expelled', 'accepted', jsonb_build_array('4', 'four'), 'knownAnswers', jsonb_build_array('1', 'one', '2', 'two', '3', 'three'))
            ),
            'note', 'The source table orders the birth sequence as oxytocin release (1), contractions and passage through the birth canal (2), baby expelled (3), and placenta expelled (4). Each row is checked in its own field.'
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
      where part->>'id' = 'hsb-2021-mj-p2-q1-p1'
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
      and item.part->>'id' = 'hsb-2021-mj-p2-q1-p1'
      and item.part->'sourceMarking'->'hsbLabelled'->>'version' = 'hsb-p2-labelled-answer-v1'
      and jsonb_array_length(item.part->'sourceMarking'->'hsbLabelled'->'fields') = 4
  ) then
    raise exception 'The inactive HSB draft rubric does not contain the expected checked birth-order table rule';
  end if;
end $$;
commit;
