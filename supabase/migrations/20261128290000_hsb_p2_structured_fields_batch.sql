-- Add source-reviewed labelled rules to inactive HSB draft rubrics.
-- Unrecognized answers remain provisional for human review.
begin;
do $$
declare updated_rows integer; missing_rules text;
begin
  with patches(paper_id, part_id, marking) as (
    values
      ('hsb-2024-mj-p2', 'hsb-2024-mj-p2-q1-p1', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2024-mj-p2","fields":[{"label":"Test for starch","accepted":["iodine test","test with iodine solution","iodine solution"],"knownAnswers":["benedict''s test","biuret test","ethanol emulsion test"]},{"label":"Positive colour","accepted":["blue-black","blue black"],"knownAnswers":["brick red","purple","milky white"]}],"note":"Iodine solution gives a blue-black starch–iodine complex. The paper calls it a precipitate, but it is a colour change rather than a precipitate."}}'::jsonb),
      ('hsb-2023-mj-p2', 'hsb-2023-mj-p2-q6-p1', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2023-mj-p2","fields":[{"label":"Impulse-generating structure","accepted":["sinoatrial node","sino-atrial node","sa node","s-a node"],"knownAnswers":["atrioventricular node","av node"]},{"label":"Heart chamber","accepted":["right atrium","right auricle"],"knownAnswers":["left atrium","left auricle","right ventricle","left ventricle"]}],"note":"The sinoatrial (SA) node, in the wall of the right atrium, generates the heart''s normal rhythm."}}'::jsonb),
      ('hsb-2009-jan-p2', 'hsb-2009-jan-p2-q12-p2', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2009-jan-p2","fields":[{"label":"Shoulder joint","accepted":["ball-and-socket","ball and socket","ball-and-socket joint"],"knownAnswers":["hinge","pivot","gliding"]},{"label":"Knee joint","accepted":["hinge","hinge joint"],"knownAnswers":["ball-and-socket","ball and socket","pivot","gliding"]}],"note":"The shoulder is a ball-and-socket joint; the knee is a hinge joint. The two positions are marked separately."}}'::jsonb),
      ('hsb-2009-mj-p2', 'hsb-2009-mj-p2-q4-p3', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2009-mj-p2","fields":[{"label":"First blank","accepted":["genetic"],"knownAnswers":["medical","natural","abuse","rape"]},{"label":"Second blank","accepted":["medical"],"knownAnswers":["natural","genetic","abuse","rape"]},{"label":"Third blank","accepted":["rape"],"knownAnswers":["natural","genetic","medical","abuse"]}],"note":"The source word-list answers are genetic, medical and rape in order. This is a historical fill-in item, not current legal or clinical guidance; miscarriage is pregnancy loss and is distinct from an induced abortion."}}'::jsonb),
      ('hsb-2010-mj-p2', 'hsb-2010-mj-p2-q3-p1', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2010-mj-p2","fields":[{"label":"Function","accepted":["reduces friction at joints","cushions the ends of bones","cushions joints","supports flexible structures","supports the nose","supports the ear","supports the trachea"],"knownAnswers":["nose","ear","trachea"]},{"label":"Location","accepted":["joints","ends of bones at joints","nose","ear","trachea","between vertebrae"],"knownAnswers":["reduces friction","cushions joints","supports flexible structures"]}],"note":"Accept one valid cartilage function and one anatomical location in their corresponding fields; other scientifically plausible wording remains for human review."}}'::jsonb),
      ('hsb-2010-mj-p2', 'hsb-2010-mj-p2-q14-p2', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2010-mj-p2","fields":[{"label":"Function of roughage","accepted":["adds bulk to faeces","adds bulk to stool","helps peristalsis","helps movement through the gut","helps prevent constipation"],"knownAnswers":["provides energy","is absorbed as glucose","builds muscle"]},{"label":"High-fibre food","accepted":["beans","peas","vegetables","whole grains","wholegrain bread","fruit with edible skin","guava","oats"],"knownAnswers":["meat","fish","eggs","sugar"]}],"note":"Dietary fibre adds bulk and supports movement through the gut. Accept the listed high-fibre food examples; unfamiliar examples remain for review."}}'::jsonb),
      ('hsb-2009-mj-p2', 'hsb-2009-mj-p2-q8-p2', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2009-mj-p2","fields":[{"label":"Biodegradable","accepted":["food scraps","food waste","leaves","paper","untreated wood","apple core"],"knownAnswers":["glass","plastic","metal","aluminium can"]},{"label":"Non-biodegradable","accepted":["glass","plastic","plastic bottle","metal","aluminium can","tin can"],"knownAnswers":["food scraps","leaves","paper","untreated wood"]}],"note":"Credit one biodegradable material and one non-biodegradable material in their respective fields. Unlisted examples remain for human review."}}'::jsonb)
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
      ('hsb-2024-mj-p2', 'hsb-2024-mj-p2-q1-p1', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2024-mj-p2","fields":[{"label":"Test for starch","accepted":["iodine test","test with iodine solution","iodine solution"],"knownAnswers":["benedict''s test","biuret test","ethanol emulsion test"]},{"label":"Positive colour","accepted":["blue-black","blue black"],"knownAnswers":["brick red","purple","milky white"]}],"note":"Iodine solution gives a blue-black starch–iodine complex. The paper calls it a precipitate, but it is a colour change rather than a precipitate."}}'::jsonb),
      ('hsb-2023-mj-p2', 'hsb-2023-mj-p2-q6-p1', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2023-mj-p2","fields":[{"label":"Impulse-generating structure","accepted":["sinoatrial node","sino-atrial node","sa node","s-a node"],"knownAnswers":["atrioventricular node","av node"]},{"label":"Heart chamber","accepted":["right atrium","right auricle"],"knownAnswers":["left atrium","left auricle","right ventricle","left ventricle"]}],"note":"The sinoatrial (SA) node, in the wall of the right atrium, generates the heart''s normal rhythm."}}'::jsonb),
      ('hsb-2009-jan-p2', 'hsb-2009-jan-p2-q12-p2', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2009-jan-p2","fields":[{"label":"Shoulder joint","accepted":["ball-and-socket","ball and socket","ball-and-socket joint"],"knownAnswers":["hinge","pivot","gliding"]},{"label":"Knee joint","accepted":["hinge","hinge joint"],"knownAnswers":["ball-and-socket","ball and socket","pivot","gliding"]}],"note":"The shoulder is a ball-and-socket joint; the knee is a hinge joint. The two positions are marked separately."}}'::jsonb),
      ('hsb-2009-mj-p2', 'hsb-2009-mj-p2-q4-p3', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2009-mj-p2","fields":[{"label":"First blank","accepted":["genetic"],"knownAnswers":["medical","natural","abuse","rape"]},{"label":"Second blank","accepted":["medical"],"knownAnswers":["natural","genetic","abuse","rape"]},{"label":"Third blank","accepted":["rape"],"knownAnswers":["natural","genetic","medical","abuse"]}],"note":"The source word-list answers are genetic, medical and rape in order. This is a historical fill-in item, not current legal or clinical guidance; miscarriage is pregnancy loss and is distinct from an induced abortion."}}'::jsonb),
      ('hsb-2010-mj-p2', 'hsb-2010-mj-p2-q3-p1', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2010-mj-p2","fields":[{"label":"Function","accepted":["reduces friction at joints","cushions the ends of bones","cushions joints","supports flexible structures","supports the nose","supports the ear","supports the trachea"],"knownAnswers":["nose","ear","trachea"]},{"label":"Location","accepted":["joints","ends of bones at joints","nose","ear","trachea","between vertebrae"],"knownAnswers":["reduces friction","cushions joints","supports flexible structures"]}],"note":"Accept one valid cartilage function and one anatomical location in their corresponding fields; other scientifically plausible wording remains for human review."}}'::jsonb),
      ('hsb-2010-mj-p2', 'hsb-2010-mj-p2-q14-p2', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2010-mj-p2","fields":[{"label":"Function of roughage","accepted":["adds bulk to faeces","adds bulk to stool","helps peristalsis","helps movement through the gut","helps prevent constipation"],"knownAnswers":["provides energy","is absorbed as glucose","builds muscle"]},{"label":"High-fibre food","accepted":["beans","peas","vegetables","whole grains","wholegrain bread","fruit with edible skin","guava","oats"],"knownAnswers":["meat","fish","eggs","sugar"]}],"note":"Dietary fibre adds bulk and supports movement through the gut. Accept the listed high-fibre food examples; unfamiliar examples remain for review."}}'::jsonb),
      ('hsb-2009-mj-p2', 'hsb-2009-mj-p2-q8-p2', '{"hsbLabelled":{"version":"hsb-p2-labelled-answer-v1","paperId":"hsb-2009-mj-p2","fields":[{"label":"Biodegradable","accepted":["food scraps","food waste","leaves","paper","untreated wood","apple core"],"knownAnswers":["glass","plastic","metal","aluminium can"]},{"label":"Non-biodegradable","accepted":["glass","plastic","plastic bottle","metal","aluminium can","tin can"],"knownAnswers":["food scraps","leaves","paper","untreated wood"]}],"note":"Credit one biodegradable material and one non-biodegradable material in their respective fields. Unlisted examples remain for human review."}}'::jsonb)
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
  if updated_rows > 7 or missing_rules is not null then
    raise exception 'HSB labelled draft rule patch failed: rows updated %, missing %', updated_rows, missing_rules;
  end if;
end $$;
commit;
