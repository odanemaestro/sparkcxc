-- Immutable successors for the two revised four-mix items and the three
-- Office Administration papers that require evidence tied to the worker build.
-- No existing source, approval, score or active routing is changed here.
begin;

do $prepare$
declare
  item record;
  base spark_grading_private.rubrics_v2%rowtype;
  revised jsonb;
  digest text;
  definition text;
  needle text;
  replacement text;
begin
  -- Keep both generations eligible for the same strict OA identity checks.
  -- Preserve the exact source, approval and worker checks in both functions.
  for item in select * from (values
    ('spark_grading_private.guard_rubric_activation_v2()'::regprocedure,
     'new.rubric_version=', 'new.rubric_version in '),
    ('public.spark_v2_complete_subject_job(uuid,uuid,jsonb,text)'::regprocedure,
     'v_rubric.rubric_version<>','v_rubric.rubric_version not in ')
  ) as f(target, old_prefix, new_prefix)
  loop
    definition := pg_get_functiondef(item.target);
    needle := item.old_prefix || quote_literal('oa-source-rubric-v2-2026-10-26');
    replacement := item.new_prefix || '(''oa-source-rubric-v2-2026-10-26'', ''oa-worker-v2-2026-12-30'')';
    if strpos(definition, replacement) = 0 then
      if length(definition)-length(replace(definition,needle,'')) <> length(needle) then
        raise exception 'Unexpected Office Administration version guard in %',item.target;
      end if;
      execute replace(definition,needle,replacement);
    end if;
  end loop;

  for item in select * from (values
    ('food-nutrition-and-health', 'practice-01', 'source-scheme-draft-v2', 'fnh-four-mix-v2-2026-12-30',
     '9e4d59d7a87e5551be184be5339d86307434dde4d84a43ce102d18c729405758', 96),
    ('food-nutrition-and-health', 'practice-02', 'source-scheme-draft-v2', 'fnh-four-mix-v2-2026-12-30',
     '4623f092323aa3a29401361893332007cdf3cfc83ab7dee6da6b36509728e6e4', 96),
    ('office-administration', 'OA-ORIGINAL-02-01', 'oa-source-rubric-v2-2026-10-26', 'oa-worker-v2-2026-12-30',
     '4397dcb869826ba55d300dac5bd09f792745c2d40b080e7c8a5f545602e98334', 90),
    ('office-administration', 'OA-ORIGINAL-02-02', 'oa-source-rubric-v2-2026-10-26', 'oa-worker-v2-2026-12-30',
     'bb6d274039997c5778ac80aaa3346e83e97abc858387f947c16eed3870020bce', 90),
    ('office-administration', 'OA-ORIGINAL-02-03', 'oa-source-rubric-v2-2026-10-26', 'oa-worker-v2-2026-12-30',
     '0a2e2bcf70bf4d8cc83b5c0063f844a3272eedc0bcd7380a968bc4d2bb0c3193', 90)
  ) as candidates(subject, paper, previous_version, next_version, expected_source, marks)
  loop
    select * into strict base from spark_grading_private.rubrics_v2
     where subject_id=item.subject and paper_id=item.paper and rubric_version=item.previous_version;
    if base.source_sha256 is distinct from item.expected_source
       or encode(sha256(convert_to(base.criteria::text,'UTF8')),'hex') <> item.expected_source
       or base.expected_total_marks is distinct from item.marks then
      raise exception 'Unrecognised source for %',item.paper;
    end if;
    revised := base.criteria;
    if item.subject='food-nutrition-and-health' then
      select jsonb_agg(
        case c->>'id'
          when 'FNH-SPARK-P2-ORIGINAL-01-Q3::a' then
            jsonb_set(c,'{sourceMarking}',(c->'sourceMarking') || jsonb_build_object(
              'modelPoints',jsonb_build_array(
                'A four-mix includes a staple, a legume, a vegetable and a food from animals.',
                'Combining the four foundation groups provides different nutrients.'),
              'explanation','Look for the four foundation groups and an explanation of why they are combined.'))
          when 'FNH-SPARK-P2-ORIGINAL-02-Q3::a' then
            jsonb_set(c,'{sourceMarking,modelPoints,1}',
              to_jsonb('A four-mix contains a staple, a legume, a vegetable and a food from animals.'::text),false)
          else c end order by ord
      ) into revised from jsonb_array_elements(base.criteria) with ordinality entries(c, ord);
      if revised = base.criteria then raise exception 'Missing Q3(a) on %',item.paper; end if;
    end if;
    digest := encode(sha256(convert_to(revised::text,'UTF8')),'hex');
    insert into spark_grading_private.rubrics_v2
      (subject_id,paper_id,rubric_version,criteria,source_sha256,expected_total_marks,active,verification_status)
    values (item.subject,item.paper,item.next_version,revised,digest,item.marks,false,'draft')
    on conflict (subject_id,rubric_version,paper_id) do nothing;
    if not exists (
      select 1 from spark_grading_private.rubrics_v2
       where subject_id=item.subject and paper_id=item.paper and rubric_version=item.next_version
         and criteria=revised and source_sha256=digest and expected_total_marks=item.marks
    ) then raise exception 'Conflicting successor for %',item.paper; end if;
  end loop;
end
$prepare$;
commit;
