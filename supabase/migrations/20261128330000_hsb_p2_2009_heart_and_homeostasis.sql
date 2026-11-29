-- Add source-reviewed labelled rules to inactive HSB draft rubrics.
-- Unrecognized answers remain provisional for human review.
begin;
do $$
declare updated_rows integer; missing_rules text;
begin
  with patches(paper_id, part_id, marking) as (
    values
      ('hsb-2009-jan-p2', 'hsb-2009-jan-p2-q4-p2', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2009-jan-p2","fields":[{"label":"Condition","accepted":["angina","coronary heart disease","coronary artery disease","myocardial infarction","heart attack"],"knownAnswers":["asthma","stroke","heart failure"]},{"label":"Symptom","accepted":["chest pain","chest pressure","pain radiating to the arm or jaw","shortness of breath","breathlessness"],"knownAnswers":["leg fracture","skin rash"]}],"note":"Blocked coronary blood supply may cause coronary heart disease, angina or myocardial infarction, with symptoms such as chest pain or breathlessness. Symptoms vary and require clinical assessment."}}'::jsonb),
      ('hsb-2009-jan-p2', 'hsb-2009-jan-p2-q7-p1', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2009-jan-p2","fields":[{"label":"Homeostasis definition","marks":2,"accepted":["regulation of the internal environment within suitable limits despite external change","maintenance of a stable internal environment within narrow limits","keeping internal body conditions relatively constant"],"knownAnswers":["the process of removing undigested food","the release of energy from food"]},{"label":"Example","accepted":["blood glucose regulation by insulin and glucagon","regulation of body temperature by sweating and shivering","temperature regulation","blood glucose control"],"knownAnswers":["digestion of food","growth of a bone"]}],"note":"Homeostasis regulates internal conditions within suitable limits; blood-glucose and body-temperature regulation are examples. The definition earns two marks and the example one."}}'::jsonb),
      ('hsb-2009-jan-p2', 'hsb-2009-jan-p2-q7-p3', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2009-jan-p2","fields":[{"label":"Hormone","accepted":["insulin"],"knownAnswers":["glucagon","adrenaline"]},{"label":"Explanation","marks":3,"accepted":["insulin promotes glucose uptake by cells and conversion of glucose to glycogen for storage in the liver and muscles, lowering blood glucose","insulin causes cells to take up glucose and the liver stores excess glucose as glycogen"],"knownAnswers":["glucagon converts glycogen to glucose and raises blood glucose","insulin raises blood glucose"]}],"note":"Insulin lowers blood glucose by promoting cellular glucose uptake and glycogen storage. The graph is a teaching example, not an individual''s diagnostic test; unfamiliar physiological explanations remain for review."}}'::jsonb)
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
      ('hsb-2009-jan-p2', 'hsb-2009-jan-p2-q4-p2', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2009-jan-p2","fields":[{"label":"Condition","accepted":["angina","coronary heart disease","coronary artery disease","myocardial infarction","heart attack"],"knownAnswers":["asthma","stroke","heart failure"]},{"label":"Symptom","accepted":["chest pain","chest pressure","pain radiating to the arm or jaw","shortness of breath","breathlessness"],"knownAnswers":["leg fracture","skin rash"]}],"note":"Blocked coronary blood supply may cause coronary heart disease, angina or myocardial infarction, with symptoms such as chest pain or breathlessness. Symptoms vary and require clinical assessment."}}'::jsonb),
      ('hsb-2009-jan-p2', 'hsb-2009-jan-p2-q7-p1', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2009-jan-p2","fields":[{"label":"Homeostasis definition","marks":2,"accepted":["regulation of the internal environment within suitable limits despite external change","maintenance of a stable internal environment within narrow limits","keeping internal body conditions relatively constant"],"knownAnswers":["the process of removing undigested food","the release of energy from food"]},{"label":"Example","accepted":["blood glucose regulation by insulin and glucagon","regulation of body temperature by sweating and shivering","temperature regulation","blood glucose control"],"knownAnswers":["digestion of food","growth of a bone"]}],"note":"Homeostasis regulates internal conditions within suitable limits; blood-glucose and body-temperature regulation are examples. The definition earns two marks and the example one."}}'::jsonb),
      ('hsb-2009-jan-p2', 'hsb-2009-jan-p2-q7-p3', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2009-jan-p2","fields":[{"label":"Hormone","accepted":["insulin"],"knownAnswers":["glucagon","adrenaline"]},{"label":"Explanation","marks":3,"accepted":["insulin promotes glucose uptake by cells and conversion of glucose to glycogen for storage in the liver and muscles, lowering blood glucose","insulin causes cells to take up glucose and the liver stores excess glucose as glycogen"],"knownAnswers":["glucagon converts glycogen to glucose and raises blood glucose","insulin raises blood glucose"]}],"note":"Insulin lowers blood glucose by promoting cellular glucose uptake and glycogen storage. The graph is a teaching example, not an individual''s diagnostic test; unfamiliar physiological explanations remain for review."}}'::jsonb)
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
