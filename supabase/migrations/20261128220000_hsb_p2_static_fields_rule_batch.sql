-- Add three source-checked HSB tables/labelled fields to inactive draft rubrics.
-- Unrecognized field answers remain unresolved for human review.
begin;
do $$
declare updated_rows integer;
begin
  with patches(paper_id, part_id, marking) as (
    values
      ('hsb-2024-mj-p2', 'hsb-2024-mj-p2-q2-p1', jsonb_build_object('hsbLabelled', jsonb_build_object(
        'version', 'hsb-p2-labelled-answer-v1', 'paperId', 'hsb-2024-mj-p2',
        'fields', jsonb_build_array(
          jsonb_build_object('label','Response to a stimulus','accepted',jsonb_build_array('sensitivity','irritability','responsiveness'),'knownAnswers',jsonb_build_array('excretion','respiration','egestion')),
          jsonb_build_object('label','Removal of metabolic waste','accepted',jsonb_build_array('excretion'),'knownAnswers',jsonb_build_array('egestion','respiration','sensitivity')),
          jsonb_build_object('label','Release of energy from food','accepted',jsonb_build_array('respiration'),'knownAnswers',jsonb_build_array('excretion','egestion','sensitivity')),
          jsonb_build_object('label','Removal of undigested waste','accepted',jsonb_build_array('egestion','egest'),'knownAnswers',jsonb_build_array('excretion','respiration','sensitivity'))
        ),
        'note','The four definitions correspond to sensitivity, excretion, respiration and egestion. The final field is egestion of undigested food, distinct from excretion of metabolic waste.'
      ))),
      ('hsb-2009-jan-p2', 'hsb-2009-jan-p2-q8-p1', jsonb_build_object('hsbLabelled', jsonb_build_object(
        'version', 'hsb-p2-labelled-answer-v1', 'paperId', 'hsb-2009-jan-p2',
        'fields', jsonb_build_array(
          jsonb_build_object('label','First blank: gene molecule','accepted',jsonb_build_array('dna','deoxyribonucleic acid'),'knownAnswers',jsonb_build_array('rna','chromosome','ribosome','cytoplasm','nucleus')),
          jsonb_build_object('label','Second blank: structure DNA is arranged on','accepted',jsonb_build_array('chromosome','chromosomes'),'knownAnswers',jsonb_build_array('rna','ribosome','cytoplasm','nucleus')),
          jsonb_build_object('label','Third blank: location','accepted',jsonb_build_array('nucleus'),'knownAnswers',jsonb_build_array('cytoplasm','ribosome','chromosome','rna'))
        ),
        'note','The source provides a word list. The intended sequence is DNA, chromosome, nucleus; a gene is a segment of DNA on a chromosome in the nucleus.'
      ))),
      ('hsb-2009-mj-p2', 'hsb-2009-mj-p2-q5-p4', jsonb_build_object('hsbLabelled', jsonb_build_object(
        'version', 'hsb-p2-labelled-answer-v1', 'paperId', 'hsb-2009-mj-p2',
        'fields', jsonb_build_array(
          jsonb_build_object('label','Dengue pathogen','accepted',jsonb_build_array('dengue virus'),'knownAnswers',jsonb_build_array('bacterium','fungus','parasite','dengue mosquito')),
          jsonb_build_object('label','Dengue vector','accepted',jsonb_build_array('aedes mosquito','female aedes mosquito','aedes aegypti mosquito','infected female aedes mosquito'),'knownAnswers',jsonb_build_array('housefly','rat','dengue virus','bacterium'))
        ),
        'note','Dengue is caused by dengue virus and transmitted by an infected female Aedes mosquito. Unfamiliar alternatives remain for human review rather than being rejected automatically.'
      )))
  ),
  candidates as (
    select rubric.subject_id, rubric.rubric_version, rubric.paper_id,
      rubric.source_sha256, rubric.expected_total_marks, patch.part_id, patch.marking,
      count(*) filter (where item.part->>'id' = patch.part_id) as target_count,
      jsonb_agg(case when item.part->>'id' = patch.part_id
        then item.part || jsonb_build_object('sourceMarking', patch.marking)
        else item.part end order by item.ordinality) as criteria
    from spark_grading_private.rubrics_v2 as rubric
    join patches as patch on patch.paper_id = rubric.paper_id
    cross join lateral jsonb_array_elements(rubric.criteria) with ordinality as item(part, ordinality)
    where rubric.subject_id = 'human-and-social-biology'
      and rubric.rubric_version = 'hsb-p2-source-draft-v1'
      and rubric.active = false
      and rubric.verification_status = 'draft'
    group by rubric.subject_id, rubric.rubric_version, rubric.paper_id,
      rubric.source_sha256, rubric.expected_total_marks, patch.part_id, patch.marking
  )
  update spark_grading_private.rubrics_v2 as rubric
  set criteria = candidate.criteria,
      source_sha256 = encode(pg_catalog.sha256(convert_to(candidate.criteria::text, 'UTF8')), 'hex'),
      expected_total_marks = candidate.expected_total_marks
  from candidates as candidate
  where rubric.subject_id = candidate.subject_id
    and rubric.rubric_version = candidate.rubric_version
    and rubric.paper_id = candidate.paper_id
    and candidate.target_count = 1
    and rubric.source_sha256 is not distinct from candidate.source_sha256
    and not exists (
      select 1 from jsonb_array_elements(rubric.criteria) as item(part)
      where item.part->>'id' = candidate.part_id and item.part ? 'sourceMarking'
    );
  get diagnostics updated_rows = row_count;
  if updated_rows > 3 or not exists (
    select 1 from spark_grading_private.rubrics_v2 as rubric
    join (values
      ('hsb-2024-mj-p2','hsb-2024-mj-p2-q2-p1',4),
      ('hsb-2009-jan-p2','hsb-2009-jan-p2-q8-p1',3),
      ('hsb-2009-mj-p2','hsb-2009-mj-p2-q5-p4',2)
    ) as expected(paper_id, part_id, field_count) on expected.paper_id = rubric.paper_id
    cross join lateral jsonb_array_elements(rubric.criteria) as item(part)
    where rubric.subject_id = 'human-and-social-biology'
      and rubric.rubric_version = 'hsb-p2-source-draft-v1'
      and rubric.active = false
      and rubric.verification_status = 'draft'
      and rubric.source_sha256 = encode(pg_catalog.sha256(convert_to(rubric.criteria::text, 'UTF8')), 'hex')
      and item.part->>'id' = expected.part_id
      and item.part->'sourceMarking'->'hsbLabelled'->>'version' = 'hsb-p2-labelled-answer-v1'
      and jsonb_array_length(item.part->'sourceMarking'->'hsbLabelled'->'fields') = expected.field_count
    group by rubric.subject_id
    having count(*) = 3
  ) then
    raise exception 'Expected all three checked labelled HSB rules in inactive draft rubrics';
  end if;
end $$;
commit;
