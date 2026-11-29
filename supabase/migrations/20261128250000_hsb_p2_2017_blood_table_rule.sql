-- Add source-reviewed labelled rules to inactive HSB draft rubrics.
-- Unrecognized answers remain provisional for human review.
begin;
do $$
declare updated_rows integer; missing_rules text;
begin
  with patches(paper_id, part_id, marking) as (
    values
      ('hsb-2017-mj-p2', 'hsb-2017-mj-p2-q2-p3', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2017-mj-p2","fields":[{"label":"A: missing blood-cell name","accepted":["red blood cell","red blood cells","erythrocyte","erythrocytes"],"knownAnswers":["white blood cell","leukocyte","platelet","thrombocyte"]},{"label":"B: white blood-cell function","accepted":["defends against pathogens","defend against pathogens","protects the body from infection","produces antibodies","engulfs pathogens"],"knownAnswers":["transports oxygen","clots blood","carries carbon dioxide"]},{"label":"C: platelet shape","accepted":["small cell fragments without a nucleus","cell fragments without a nucleus","small fragments without a nucleus","fragments of cells without a nucleus"],"knownAnswers":["biconcave disc","large cell with a nucleus","transports oxygen"]}],"note":"The table describes A as a red blood cell, B as a white blood cell with a defence role, and C as platelets—small cell fragments without a nucleus that aid clotting."}}'::jsonb)
  ), patch_counts as (select paper_id, count(*) as patch_count from patches group by paper_id), candidates as (
    select rubric.subject_id, rubric.rubric_version, rubric.paper_id,
      rubric.source_sha256, rubric.expected_total_marks, patch_counts.patch_count,
      count(patch.part_id) as target_count,
      jsonb_agg(case when patch.part_id is not null
        then item.part || jsonb_build_object('sourceMarking', patch.marking)
        else item.part end order by item.ordinality) as criteria
    from spark_grading_private.rubrics_v2 as rubric
    join patch_counts on patch_counts.paper_id = rubric.paper_id
    cross join lateral jsonb_array_elements(rubric.criteria) with ordinality as item(part, ordinality)
    left join patches as patch on patch.paper_id = rubric.paper_id and patch.part_id = item.part->>'id'
    where rubric.subject_id = 'human-and-social-biology'
      and rubric.rubric_version = 'hsb-p2-source-draft-v1'
      and rubric.active = false and rubric.verification_status = 'draft'
    group by rubric.subject_id, rubric.rubric_version, rubric.paper_id,
      rubric.source_sha256, rubric.expected_total_marks, patch_counts.patch_count
  )
  update spark_grading_private.rubrics_v2 as rubric
  set criteria = candidate.criteria,
      source_sha256 = encode(pg_catalog.sha256(convert_to(candidate.criteria::text, 'UTF8')), 'hex'),
      expected_total_marks = candidate.expected_total_marks
  from candidates as candidate
  where rubric.subject_id = candidate.subject_id
    and rubric.rubric_version = candidate.rubric_version and rubric.paper_id = candidate.paper_id
    and candidate.target_count = candidate.patch_count and rubric.source_sha256 is not distinct from candidate.source_sha256
    and not exists (select 1 from jsonb_array_elements(rubric.criteria) as item(part) join patches as patch
      on patch.paper_id = rubric.paper_id and patch.part_id = item.part->>'id' where item.part ? 'sourceMarking');
  get diagnostics updated_rows = row_count;
  with patches(paper_id, part_id, marking) as (
    values
      ('hsb-2017-mj-p2', 'hsb-2017-mj-p2-q2-p3', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2017-mj-p2","fields":[{"label":"A: missing blood-cell name","accepted":["red blood cell","red blood cells","erythrocyte","erythrocytes"],"knownAnswers":["white blood cell","leukocyte","platelet","thrombocyte"]},{"label":"B: white blood-cell function","accepted":["defends against pathogens","defend against pathogens","protects the body from infection","produces antibodies","engulfs pathogens"],"knownAnswers":["transports oxygen","clots blood","carries carbon dioxide"]},{"label":"C: platelet shape","accepted":["small cell fragments without a nucleus","cell fragments without a nucleus","small fragments without a nucleus","fragments of cells without a nucleus"],"knownAnswers":["biconcave disc","large cell with a nucleus","transports oxygen"]}],"note":"The table describes A as a red blood cell, B as a white blood cell with a defence role, and C as platelets—small cell fragments without a nucleus that aid clotting."}}'::jsonb)
  ) select string_agg(patch.part_id, ', ' order by patch.part_id) into missing_rules
    from patches as patch where not exists (
      select 1 from spark_grading_private.rubrics_v2 as rubric
      cross join lateral jsonb_array_elements(rubric.criteria) as item(part)
      where rubric.subject_id = 'human-and-social-biology'
        and rubric.rubric_version = 'hsb-p2-source-draft-v1' and rubric.paper_id = patch.paper_id
        and rubric.active = false and rubric.verification_status = 'draft'
        and rubric.source_sha256 = encode(pg_catalog.sha256(convert_to(rubric.criteria::text, 'UTF8')), 'hex')
        and item.part->>'id' = patch.part_id
        and item.part->'sourceMarking'->'hsbLabelled' = patch.marking->'hsbLabelled'
    );
  if updated_rows > 1 or missing_rules is not null then
    raise exception 'HSB labelled draft rule patch failed: rows updated %, missing %', updated_rows, missing_rules;
  end if;
end $$;
commit;
