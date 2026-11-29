-- Registers six narrow HSB short-answer rules on inactive draft rubrics only.
begin;
do $$
declare updated_rows integer; missing_rules text;
begin
  with patches(paper_id,criterion_id,metadata_key,metadata) as (
    select x.paper_id,x.criterion_id,x.metadata_key,x.metadata
    from jsonb_to_recordset($rules$
      [
        {"paper_id":"hsb-2007-mj-p2","criterion_id":"hsb-2007-mj-p2-q4-p1","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2007-mj-p2","expectedCount":2,"accepted":[{"id":"gas-exchange-diffusion","aliases":["oxygen and carbon dioxide diffuse between air and blood","diffusion of gases between alveoli and blood"]},{"id":"gas-exchange-directions","aliases":["oxygen diffuses into blood and carbon dioxide diffuses into alveoli","oxygen enters blood while carbon dioxide leaves blood"]}],"confirmedIncorrect":["xylophone"],"note":"The answer must describe diffusion between respiratory air and blood and the opposite directions of oxygen and carbon-dioxide movement. Other scientifically valid wording remains for human review."}},
        {"paper_id":"hsb-2009-jan-p2","criterion_id":"hsb-2009-jan-p2-q10-p1","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2009-jan-p2","expectedCount":2,"accepted":[{"id":"sewage-water","aliases":["water","wastewater"]},{"id":"sewage-excreta","aliases":["human excreta","urine and faeces","urine and feces","faeces and urine","feces and urine"]}],"confirmedIncorrect":["xylophone"],"note":"The two main constituents in the source paper's school-level answer are water and human excreta. Unlisted descriptions remain for human review."}},
        {"paper_id":"hsb-2009-mj-p2","criterion_id":"hsb-2009-mj-p2-q1-p4","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2009-mj-p2","expectedCount":2,"accepted":[{"id":"denitrification","aliases":["denitrification","denitrifying bacteria carry out denitrification"]},{"id":"nitrate-to-nitrogen","aliases":["denitrifying bacteria convert nitrates to nitrogen gas","soil nitrates are converted into nitrogen gas"]}],"confirmedIncorrect":["xylophone"],"note":"Denitrifying bacteria convert soil nitrates to nitrogen gas, returning nitrogen to the atmosphere. Score the named process and its correctly stated transformation once each."}},
        {"paper_id":"hsb-2009-mj-p2","criterion_id":"hsb-2009-mj-p2-q5-p3","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2009-mj-p2","expectedCount":2,"accepted":[{"id":"pathogen-definition","aliases":["a pathogen causes disease","a disease-causing organism is a pathogen"]},{"id":"vector-definition","aliases":["a vector carries and transmits a pathogen between hosts","a vector transmits pathogens from one host to another"]}],"confirmedIncorrect":["xylophone"],"note":"The distinction is between a disease-causing agent and a living carrier that transmits it. Descriptions confusing viruses with vectors remain incorrect; other wording stays provisional."}},
        {"paper_id":"hsb-2011-jan-p2","criterion_id":"hsb-2011-jan-p2-q9-p4","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2011-jan-p2","expectedCount":2,"accepted":[{"id":"chlorination-pathogens","aliases":["chlorine kills or inactivates pathogens","chlorination disinfects water by killing disease-causing microorganisms"]},{"id":"chlorination-residual","aliases":["a chlorine residual continues to protect the water","residual chlorine helps prevent recontamination"]}],"confirmedIncorrect":["xylophone"],"note":"Chlorination disinfects treated water by inactivating pathogens; a controlled residual can protect it from recontamination. Other explanations remain for human review."}},
        {"paper_id":"hsb-2010-mj-p2","criterion_id":"hsb-2010-mj-p2-q6-p5","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2010-mj-p2","expectedCount":2,"accepted":[{"id":"stomach-acid","aliases":["the stomach is acidic","hydrochloric acid lowers the stomach pH"]},{"id":"amylase-denatured","aliases":["the acidic conditions denature salivary amylase","low pH changes the enzyme's shape so it cannot function"]}],"confirmedIncorrect":["xylophone"],"note":"The source expects stomach acidity to inactivate salivary amylase. Accepted explanations state both the acidic condition and its effect on enzyme activity; other accurate wording remains provisional."}}
      ]
    $rules$::jsonb) as x(paper_id text,criterion_id text,metadata_key text,metadata jsonb)
  ), eligible as (
    select r.paper_id, item.ordinality, item.c as criterion, p.metadata_key, p.metadata
    from patches p
    join spark_grading_private.rubrics_v2 r on r.subject_id='human-and-social-biology'
      and r.paper_id=p.paper_id and r.rubric_version='hsb-p2-source-draft-v1'
      and not r.active and r.verification_status='draft'
      and r.source_sha256=encode(pg_catalog.sha256(convert_to(r.criteria::text,'UTF8')),'hex')
    cross join lateral jsonb_array_elements(r.criteria) with ordinality item(c,ordinality)
    where item.c->>'id'=p.criterion_id
      and (item.c->'sourceMarking'->p.metadata_key) is null
      and (item.c->>'maxMarks')::integer=(p.metadata->>'expectedCount')::integer
  )
  select count(*) into updated_rows from eligible;
  if updated_rows <> 6 then raise exception 'HSB batch 11 expected 6 eligible criteria, found %',updated_rows; end if;

  with patches(paper_id,criterion_id,metadata_key,metadata) as (
    select x.paper_id,x.criterion_id,x.metadata_key,x.metadata
    from jsonb_to_recordset($rules$
      [
        {"paper_id":"hsb-2007-mj-p2","criterion_id":"hsb-2007-mj-p2-q4-p1","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2007-mj-p2","expectedCount":2,"accepted":[{"id":"gas-exchange-diffusion","aliases":["oxygen and carbon dioxide diffuse between air and blood","diffusion of gases between alveoli and blood"]},{"id":"gas-exchange-directions","aliases":["oxygen diffuses into blood and carbon dioxide diffuses into alveoli","oxygen enters blood while carbon dioxide leaves blood"]}],"confirmedIncorrect":["xylophone"],"note":"The answer must describe diffusion between respiratory air and blood and the opposite directions of oxygen and carbon-dioxide movement. Other scientifically valid wording remains for human review."}},
        {"paper_id":"hsb-2009-jan-p2","criterion_id":"hsb-2009-jan-p2-q10-p1","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2009-jan-p2","expectedCount":2,"accepted":[{"id":"sewage-water","aliases":["water","wastewater"]},{"id":"sewage-excreta","aliases":["human excreta","urine and faeces","urine and feces","faeces and urine","feces and urine"]}],"confirmedIncorrect":["xylophone"],"note":"The two main constituents in the source paper's school-level answer are water and human excreta. Unlisted descriptions remain for human review."}},
        {"paper_id":"hsb-2009-mj-p2","criterion_id":"hsb-2009-mj-p2-q1-p4","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2009-mj-p2","expectedCount":2,"accepted":[{"id":"denitrification","aliases":["denitrification","denitrifying bacteria carry out denitrification"]},{"id":"nitrate-to-nitrogen","aliases":["denitrifying bacteria convert nitrates to nitrogen gas","soil nitrates are converted into nitrogen gas"]}],"confirmedIncorrect":["xylophone"],"note":"Denitrifying bacteria convert soil nitrates to nitrogen gas, returning nitrogen to the atmosphere. Score the named process and its correctly stated transformation once each."}},
        {"paper_id":"hsb-2009-mj-p2","criterion_id":"hsb-2009-mj-p2-q5-p3","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2009-mj-p2","expectedCount":2,"accepted":[{"id":"pathogen-definition","aliases":["a pathogen causes disease","a disease-causing organism is a pathogen"]},{"id":"vector-definition","aliases":["a vector carries and transmits a pathogen between hosts","a vector transmits pathogens from one host to another"]}],"confirmedIncorrect":["xylophone"],"note":"The distinction is between a disease-causing agent and a living carrier that transmits it. Descriptions confusing viruses with vectors remain incorrect; other wording stays provisional."}},
        {"paper_id":"hsb-2011-jan-p2","criterion_id":"hsb-2011-jan-p2-q9-p4","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2011-jan-p2","expectedCount":2,"accepted":[{"id":"chlorination-pathogens","aliases":["chlorine kills or inactivates pathogens","chlorination disinfects water by killing disease-causing microorganisms"]},{"id":"chlorination-residual","aliases":["a chlorine residual continues to protect the water","residual chlorine helps prevent recontamination"]}],"confirmedIncorrect":["xylophone"],"note":"Chlorination disinfects treated water by inactivating pathogens; a controlled residual can protect it from recontamination. Other explanations remain for human review."}},
        {"paper_id":"hsb-2010-mj-p2","criterion_id":"hsb-2010-mj-p2-q6-p5","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2010-mj-p2","expectedCount":2,"accepted":[{"id":"stomach-acid","aliases":["the stomach is acidic","hydrochloric acid lowers the stomach pH"]},{"id":"amylase-denatured","aliases":["the acidic conditions denature salivary amylase","low pH changes the enzyme's shape so it cannot function"]}],"confirmedIncorrect":["xylophone"],"note":"The source expects stomach acidity to inactivate salivary amylase. Accepted explanations state both the acidic condition and its effect on enzyme activity; other accurate wording remains provisional."}}
      ]
    $rules$::jsonb) as x(paper_id text,criterion_id text,metadata_key text,metadata jsonb)
  )
  , candidates as (
    select r.paper_id,r.source_sha256,
      jsonb_agg(case when p.criterion_id is not null then
        jsonb_set(item.c,'{sourceMarking}',jsonb_set(coalesce(item.c->'sourceMarking','{}'::jsonb),array[p.metadata_key],p.metadata,true),true)
        else item.c end order by item.ordinality) as new_criteria
    from spark_grading_private.rubrics_v2 r
    cross join lateral jsonb_array_elements(r.criteria) with ordinality item(c,ordinality)
    left join patches p on p.paper_id=r.paper_id and p.criterion_id=item.c->>'id'
    where r.subject_id='human-and-social-biology' and r.rubric_version='hsb-p2-source-draft-v1'
      and not r.active and r.verification_status='draft'
      and r.source_sha256=encode(pg_catalog.sha256(convert_to(r.criteria::text,'UTF8')),'hex')
      and exists (select 1 from patches target where target.paper_id=r.paper_id)
    group by r.paper_id,r.source_sha256
  )
  update spark_grading_private.rubrics_v2 r
  set criteria=c.new_criteria,
      source_sha256=encode(pg_catalog.sha256(convert_to(c.new_criteria::text,'UTF8')),'hex')
  from candidates c
  where r.subject_id='human-and-social-biology' and r.paper_id=c.paper_id
    and r.rubric_version='hsb-p2-source-draft-v1' and not r.active and r.verification_status='draft'
    and r.source_sha256=c.source_sha256;
  get diagnostics updated_rows = row_count;
  if updated_rows <> 5 then raise exception 'HSB batch 11 expected to update 5 draft rubrics, updated %',updated_rows; end if;
end $$;
commit;
