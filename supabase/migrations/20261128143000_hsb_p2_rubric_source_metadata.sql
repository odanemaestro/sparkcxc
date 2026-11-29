-- Bind each inactive HSB V2 draft rubric to its criteria digest and offered-mark total.
-- This migration cannot activate a rubric or publish a score.
begin;
do $$
declare updated_rows integer;
begin
  update spark_grading_private.rubrics_v2 as rubric
  set source_sha256 = encode(pg_catalog.sha256(convert_to(rubric.criteria::text,'UTF8')),'hex'),
      expected_total_marks = source.expected_total_marks
  from (values
    ('hsb-2026-mj-p2', 90),
    ('hsb-2025-jan-p2', 90),
    ('hsb-2024-mj-p2', 90),
    ('hsb-2024-jan-p2', 90),
    ('hsb-2023-mj-p2', 90),
    ('hsb-2023-jan-p2', 90),
    ('hsb-2022-mj-p2', 90),
    ('hsb-2022-jan-p2', 90),
    ('hsb-2021-mj-p2', 90),
    ('hsb-2021-jan-p2', 90),
    ('hsb-2020-mj-p2', 90),
    ('hsb-2020-jan-p2', 90),
    ('hsb-2019-mj-p2', 90),
    ('hsb-2019-jan-p2', 90),
    ('hsb-2018-mj-p2', 90),
    ('hsb-2018-jan-p2', 90),
    ('hsb-2017-mj-p2', 90),
    ('hsb-2016-mj-p2', 90),
    ('hsb-2015-mj-p2', 90),
    ('hsb-2014-mj-p2', 90),
    ('hsb-2014-jan-p2', 90),
    ('hsb-2013-mj-p2', 90),
    ('hsb-2012-mj-p2', 90),
    ('hsb-2011-mj-p2', 90),
    ('hsb-2011-jan-p2', 180),
    ('hsb-2005-mj-p2', 180),
    ('hsb-2006-mj-p2', 180),
    ('hsb-2007-mj-p2', 180),
    ('hsb-2007-jan-p2', 180),
    ('hsb-2008-jan-p2', 180),
    ('hsb-2008-mj-p2', 180),
    ('hsb-2009-jan-p2', 180),
    ('hsb-2009-mj-p2', 180),
    ('hsb-2010-mj-p2', 180)
  ) as source(paper_id, expected_total_marks)
  where rubric.subject_id = 'human-and-social-biology'
    and rubric.rubric_version = 'hsb-p2-source-draft-v1'
    and rubric.paper_id = source.paper_id
    and rubric.active = false
    and rubric.verification_status = 'draft';
  get diagnostics updated_rows = row_count;
  if updated_rows <> 34 then
    raise exception 'Expected to update 34 inactive HSB draft rubrics; updated %', updated_rows;
  end if;
end $$;
commit;
