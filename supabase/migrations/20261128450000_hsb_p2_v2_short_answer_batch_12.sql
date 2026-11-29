-- Registers nine bounded HSB short-answer rules on inactive draft rubrics only.
begin;
do $$
declare
  updated_rows integer;
  eligible_rules integer;
  patches jsonb := $rules$
  [
    {"paper_id":"hsb-2007-mj-p2","criterion_id":"hsb-2007-mj-p2-q5-p2","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2007-mj-p2","expectedCount":2,"accepted":[{"id":"fat-vitamin-micelles","aliases":["fat soluble vitamins are carried in micelles with bile salts to the intestinal lining","bile salts help form micelles that carry fat soluble vitamins to the intestine"]},{"id":"fat-vitamin-lymph","aliases":["they enter intestinal cells and travel in chylomicrons through the lacteals to the blood","they pass into lymph in the lacteals before entering the bloodstream"]}],"confirmedIncorrect":["xylophone"],"note":"The two checked steps are micelle-assisted uptake at the small intestine and transport via chylomicrons through lacteals/lymph into blood. Other accurate phrasing stays provisional."}},
    {"paper_id":"hsb-2007-mj-p2","criterion_id":"hsb-2007-mj-p2-q5-p3","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2007-mj-p2","expectedCount":2,"accepted":[{"id":"vitamin-c-quick-heating","aliases":["plunging vegetables into boiling water quickly inactivates enzymes","rapid heating inactivates enzymes that break down vitamin c"]},{"id":"vitamin-c-less-leaching","aliases":["short cooking in little water reduces vitamin c leaching into the water","less time in water means less vitamin c dissolves into the cooking water"]}],"confirmedIncorrect":["xylophone"],"note":"The answer links brief blanching with enzyme inactivation and reduced loss of water-soluble vitamin C into cooking water. Unlisted scientifically sound detail remains provisional."}},
    {"paper_id":"hsb-2007-mj-p2","criterion_id":"hsb-2007-mj-p2-q12-p4","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2007-mj-p2","expectedCount":2,"accepted":[{"id":"hyperopia-short-eye","aliases":["the eyeball is too short from front to back","a short eyeball causes the image to focus behind the retina"]},{"id":"hyperopia-low-optical-power","aliases":["the lens has insufficient converging power","the lens cannot become sufficiently convex to focus near objects on the retina"]}],"confirmedIncorrect":["xylophone"],"note":"Long-sightedness can result from a short eyeball or insufficient optical power, placing near focus behind the retina. Other accepted physiology remains for human review."}},
    {"paper_id":"hsb-2009-jan-p2","criterion_id":"hsb-2009-jan-p2-q14-p2","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2009-jan-p2","expectedCount":2,"accepted":[{"id":"dump-organic-decay","aliases":["organic waste decomposes and produces foul smelling gases","rotting organic waste releases odorous gases"]},{"id":"dump-anaerobic-gas","aliases":["decomposition without oxygen can produce hydrogen sulfide and other foul smelling gases","anaerobic decay produces gases such as hydrogen sulfide that smell bad"]}],"confirmedIncorrect":["xylophone"],"note":"The smell comes from decomposing organic waste and odorous gases formed during decay, especially in low-oxygen conditions. Other source-supported explanations remain provisional."}},
    {"paper_id":"hsb-2009-jan-p2","criterion_id":"hsb-2009-jan-p2-q14-p5","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2009-jan-p2","expectedCount":2,"accepted":[{"id":"landfill-lining-leachate","aliases":["a landfill is lined and collects leachate to reduce groundwater contamination","landfills use a liner and leachate control to protect soil and groundwater"]},{"id":"landfill-cover-management","aliases":["waste is compacted and covered under managed conditions","a managed landfill covers waste and controls pests and gases"]}],"confirmedIncorrect":["xylophone"],"note":"A managed landfill uses engineered containment and controlled covering/operations that an open dump lacks. It reduces environmental risk but does not remove it."}},
    {"paper_id":"hsb-2009-mj-p2","criterion_id":"hsb-2009-mj-p2-q4-p4","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2009-mj-p2","expectedCount":2,"accepted":[{"id":"pill-inhibits-ovulation","aliases":["hormones in the pill suppress ovulation","the pill prevents release of an egg by inhibiting ovulation"]},{"id":"pill-other-effects","aliases":["it thickens cervical mucus and may alter the uterine lining","hormones also thicken cervical mucus and change the endometrium"]}],"confirmedIncorrect":["xylophone"],"note":"The primary mechanism is suppression of ovulation, with cervical mucus and endometrial effects also contributing. This describes a general mechanism, not an individual guarantee."}},
    {"paper_id":"hsb-2009-mj-p2","criterion_id":"hsb-2009-mj-p2-q6-p3","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2009-mj-p2","expectedCount":2,"accepted":[{"id":"smoking-carbon-monoxide","aliases":["carbon monoxide reduces the oxygen carried in the mother's blood to the fetus","carbon monoxide binds haemoglobin and lowers oxygen supply to the fetus"]},{"id":"smoking-placental-flow","aliases":["nicotine narrows blood vessels and reduces blood flow through the placenta","nicotine constricts uterine and placental vessels and limits fetal oxygen and nutrients"]}],"confirmedIncorrect":["xylophone"],"note":"The mechanisms are reduced oxygen carriage from carbon monoxide and reduced placental blood flow from nicotine; they raise low-birth-weight risk but do not establish an individual cause."}},
    {"paper_id":"hsb-2009-mj-p2","criterion_id":"hsb-2009-mj-p2-q9-p5","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2009-mj-p2","expectedCount":2,"accepted":[{"id":"cholera-fecal-oral","aliases":["people ingest floodwater or food contaminated with faeces","faecal contamination enters drinking water or food and is swallowed"]},{"id":"cholera-vibrio","aliases":["the contamination contains vibrio cholerae bacteria","vibrio cholerae causes the infection after contaminated water is ingested"]}],"confirmedIncorrect":["xylophone"],"note":"Cholera spreads mainly through ingestion of food or water contaminated by faeces containing Vibrio cholerae. Ordinary person-to-person contact is not the transmission route."}},
    {"paper_id":"hsb-2011-jan-p2","criterion_id":"hsb-2011-jan-p2-q8-p7","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2011-jan-p2","expectedCount":2,"accepted":[{"id":"hiv-sexual","aliases":["hiv can spread through unprotected sexual contact","sexual transmission through infected bodily fluids"]},{"id":"hiv-blood-parent-child","aliases":["hiv can spread through shared needles or infected blood","hiv can pass from parent to child during pregnancy birth or breastfeeding"]}],"confirmedIncorrect":["xylophone"],"note":"Credit two different established HIV transmission routes, including sexual, blood exposure/shared injecting equipment or perinatal transmission. Casual contact is not transmission."}}
  ]$rules$::jsonb;
begin
  with rules as (
    select * from jsonb_to_recordset(patches) as x(paper_id text,criterion_id text,metadata_key text,metadata jsonb)
  ), eligible as (
    select count(*) as count
    from rules p
    join spark_grading_private.rubrics_v2 r on r.subject_id='human-and-social-biology'
      and r.paper_id=p.paper_id and r.rubric_version='hsb-p2-source-draft-v1'
      and not r.active and r.verification_status='draft'
      and r.source_sha256=encode(pg_catalog.sha256(convert_to(r.criteria::text,'UTF8')),'hex')
    cross join lateral jsonb_array_elements(r.criteria) item(c)
    where item.c->>'id'=p.criterion_id
      and (item.c->'sourceMarking'->p.metadata_key) is null
      and (item.c->>'maxMarks')::integer=(p.metadata->>'expectedCount')::integer
  )
  select count into eligible_rules from eligible;
  if eligible_rules <> 9 then raise exception 'HSB batch 12 expected 9 eligible criteria, found %',eligible_rules; end if;

  with rules as (
    select * from jsonb_to_recordset(patches) as x(paper_id text,criterion_id text,metadata_key text,metadata jsonb)
  ), candidates as (
    select r.paper_id,r.source_sha256,
      jsonb_agg(case when p.criterion_id is not null then
        jsonb_set(item.c,'{sourceMarking}',jsonb_set(coalesce(item.c->'sourceMarking','{}'::jsonb),array[p.metadata_key],p.metadata,true),true)
        else item.c end order by item.ordinality) as new_criteria
    from spark_grading_private.rubrics_v2 r
    cross join lateral jsonb_array_elements(r.criteria) with ordinality item(c,ordinality)
    left join rules p on p.paper_id=r.paper_id and p.criterion_id=item.c->>'id'
    where r.subject_id='human-and-social-biology' and r.rubric_version='hsb-p2-source-draft-v1'
      and not r.active and r.verification_status='draft'
      and r.source_sha256=encode(pg_catalog.sha256(convert_to(r.criteria::text,'UTF8')),'hex')
      and exists (select 1 from rules target where target.paper_id=r.paper_id)
    group by r.paper_id,r.source_sha256
  )
  update spark_grading_private.rubrics_v2 r
  set criteria=c.new_criteria,source_sha256=encode(pg_catalog.sha256(convert_to(c.new_criteria::text,'UTF8')),'hex')
  from candidates c
  where r.subject_id='human-and-social-biology' and r.paper_id=c.paper_id
    and r.rubric_version='hsb-p2-source-draft-v1' and not r.active and r.verification_status='draft'
    and r.source_sha256=c.source_sha256;
  get diagnostics updated_rows = row_count;
  if updated_rows <> 4 then raise exception 'HSB batch 12 expected to update 4 draft rubrics, updated %',updated_rows; end if;
end $$;
commit;
