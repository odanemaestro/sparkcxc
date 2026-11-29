-- Add source-reviewed labelled rules to inactive HSB draft rubrics.
-- Unrecognized answers remain provisional for human review.
begin;
do $$
declare updated_rows integer; missing_rules text;
begin
  with patches(paper_id, part_id, marking) as (
    values
      ('hsb-2024-mj-p2', 'hsb-2024-mj-p2-q2-p6', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2024-mj-p2","fields":[{"label":"Likely deficiency disease","accepted":["iron-deficiency anaemia","iron deficiency anaemia","iron-deficiency anemia","iron deficiency anemia"],"knownAnswers":["rickets","scurvy","goitre","iodine-deficiency disease"]},{"label":"Effect in the body","accepted":["low iron limits haemoglobin production and reduces oxygen-carrying capacity","reduced haemoglobin means the blood carries less oxygen","iron deficiency reduces haemoglobin and oxygen transport"],"knownAnswers":["iron increases blood glucose","iron deficiency increases oxygen-carrying capacity"]}],"note":"The vignette points to iron-deficiency anaemia, which can reduce haemoglobin and oxygen transport. Fatigue alone is not enough to diagnose anaemia."}}'::jsonb),
      ('hsb-2024-mj-p2', 'hsb-2024-mj-p2-q2-p7', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2024-mj-p2","fields":[{"label":"Organ","accepted":["pancreas"],"knownAnswers":["liver","kidney","heart"]},{"label":"First system","accepted":["digestive system","digestive"],"knownAnswers":["endocrine system","nervous system","circulatory system"]},{"label":"Second system","accepted":["endocrine system","endocrine"],"knownAnswers":["digestive system","nervous system","circulatory system"]}],"note":"The pancreas is part of both the digestive system and endocrine system. The fields require the named organ and both system names; other valid organs/systems not listed remain for human review."}}'::jsonb),
      ('hsb-2023-mj-p2', 'hsb-2023-mj-p2-q3-p5', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2023-mj-p2","fields":[{"label":"Vitamin","accepted":["vitamin k"],"knownAnswers":["vitamin c","vitamin d","vitamin a"]},{"label":"Role in clotting","accepted":["needed to make or activate several clotting factors","supports synthesis of blood-clotting factors","helps activate clotting factors"],"knownAnswers":["dissolves blood clots","prevents clotting"]},{"label":"Effect","accepted":["supports normal blood clotting and helps limit blood loss","helps blood clot to reduce bleeding","supports clot formation"],"knownAnswers":["increases bleeding","stops the heart from pumping"]}],"note":"Vitamin K supports normal production/activation of clotting factors and helps limit blood loss. It does not seal a wound by itself."}}'::jsonb)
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
      ('hsb-2024-mj-p2', 'hsb-2024-mj-p2-q2-p6', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2024-mj-p2","fields":[{"label":"Likely deficiency disease","accepted":["iron-deficiency anaemia","iron deficiency anaemia","iron-deficiency anemia","iron deficiency anemia"],"knownAnswers":["rickets","scurvy","goitre","iodine-deficiency disease"]},{"label":"Effect in the body","accepted":["low iron limits haemoglobin production and reduces oxygen-carrying capacity","reduced haemoglobin means the blood carries less oxygen","iron deficiency reduces haemoglobin and oxygen transport"],"knownAnswers":["iron increases blood glucose","iron deficiency increases oxygen-carrying capacity"]}],"note":"The vignette points to iron-deficiency anaemia, which can reduce haemoglobin and oxygen transport. Fatigue alone is not enough to diagnose anaemia."}}'::jsonb),
      ('hsb-2024-mj-p2', 'hsb-2024-mj-p2-q2-p7', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2024-mj-p2","fields":[{"label":"Organ","accepted":["pancreas"],"knownAnswers":["liver","kidney","heart"]},{"label":"First system","accepted":["digestive system","digestive"],"knownAnswers":["endocrine system","nervous system","circulatory system"]},{"label":"Second system","accepted":["endocrine system","endocrine"],"knownAnswers":["digestive system","nervous system","circulatory system"]}],"note":"The pancreas is part of both the digestive system and endocrine system. The fields require the named organ and both system names; other valid organs/systems not listed remain for human review."}}'::jsonb),
      ('hsb-2023-mj-p2', 'hsb-2023-mj-p2-q3-p5', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2023-mj-p2","fields":[{"label":"Vitamin","accepted":["vitamin k"],"knownAnswers":["vitamin c","vitamin d","vitamin a"]},{"label":"Role in clotting","accepted":["needed to make or activate several clotting factors","supports synthesis of blood-clotting factors","helps activate clotting factors"],"knownAnswers":["dissolves blood clots","prevents clotting"]},{"label":"Effect","accepted":["supports normal blood clotting and helps limit blood loss","helps blood clot to reduce bleeding","supports clot formation"],"knownAnswers":["increases bleeding","stops the heart from pumping"]}],"note":"Vitamin K supports normal production/activation of clotting factors and helps limit blood loss. It does not seal a wound by itself."}}'::jsonb)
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
  if updated_rows > 3 or missing_rules is not null then
    raise exception 'HSB labelled draft rule patch failed: rows updated %, missing %', updated_rows, missing_rules;
  end if;
end $$;
commit;
