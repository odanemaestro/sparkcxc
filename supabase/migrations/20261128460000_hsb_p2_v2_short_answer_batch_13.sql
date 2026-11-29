-- Registers nine source-limited HSB physiology answers on inactive drafts only.
begin;
do $$
declare
  updated_rows integer;
  eligible_rules integer;
  patches jsonb := $rules$
  [
    {"paper_id":"hsb-2008-jan-p2","criterion_id":"hsb-2008-jan-p2-q8-p4","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2008-jan-p2","expectedCount":2,"accepted":[{"id":"oxygen-diffusion-gradient","aliases":["oxygen diffuses down its concentration gradient from the alveoli into the blood","oxygen moves from higher concentration in alveolar air to lower concentration in blood by diffusion"]},{"id":"oxygen-thin-surface","aliases":["oxygen crosses the thin moist alveolar and capillary walls","oxygen diffuses across the thin walls of the alveolus and capillary"]}],"confirmedIncorrect":["xylophone"],"note":"Oxygen enters blood by diffusion down its concentration gradient across the thin moist alveolar-capillary surface. Other scientifically accurate explanations remain provisional."}},
    {"paper_id":"hsb-2008-jan-p2","criterion_id":"hsb-2008-jan-p2-q9-p4","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2008-jan-p2","expectedCount":2,"accepted":[{"id":"carbon-monoxide-haemoglobin","aliases":["carbon monoxide binds strongly to haemoglobin forming carboxyhaemoglobin","carbon monoxide occupies haemoglobin and prevents it carrying oxygen"]},{"id":"carbon-monoxide-hypoxia","aliases":["less oxygen reaches body tissues causing oxygen deprivation","reduced oxygen transport can cause hypoxia and impair cell respiration"]}],"confirmedIncorrect":["xylophone"],"note":"Carbon monoxide binds haemoglobin and reduces oxygen delivery to tissues. Unlisted accurate effects remain for human review."}},
    {"paper_id":"hsb-2008-jan-p2","criterion_id":"hsb-2008-jan-p2-q10-p3","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2008-jan-p2","expectedCount":2,"accepted":[{"id":"hiv-art","aliases":["take prescribed antiretroviral therapy consistently","use antiretroviral treatment under medical care"]},{"id":"hiv-ongoing-care","aliases":["attend regular health care and get prompt treatment for infections","seek regular medical monitoring and treatment of opportunistic infections"]}],"confirmedIncorrect":["xylophone"],"note":"Accept treatment/management measures such as clinician-prescribed antiretroviral therapy and continuing medical care. Advice must remain respectful and current; unlisted valid options go to human review."}},
    {"paper_id":"hsb-2008-mj-p2","criterion_id":"hsb-2008-mj-p2-q4-p2","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2008-mj-p2","expectedCount":2,"accepted":[{"id":"lymph-from-tissue-fluid","aliases":["some blood plasma filters out of capillaries and forms tissue fluid","fluid leaves blood capillaries into the spaces between cells"]},{"id":"lymph-enters-vessels","aliases":["excess tissue fluid enters lymph capillaries and is called lymph","tissue fluid drains into lymph vessels and becomes lymph"]}],"confirmedIncorrect":["xylophone"],"note":"Lymph originates as fluid filtered from blood capillaries into tissues; excess tissue fluid enters lymph capillaries. Other valid phrasing remains provisional."}},
    {"paper_id":"hsb-2008-mj-p2","criterion_id":"hsb-2008-mj-p2-q4-p7","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2008-mj-p2","expectedCount":2,"accepted":[{"id":"tricuspid-backflow","aliases":["a weak tricuspid valve allows blood to flow back into the right atrium","the valve leaks and permits regurgitation into the atrium"]},{"id":"tricuspid-reduced-output","aliases":["less blood is pumped to the lungs and oxygen delivery to tissues falls","reduced forward blood flow lowers oxygen supply and causes fatigue"]}],"confirmedIncorrect":["xylophone"],"note":"A leaking tricuspid valve can cause backflow and reduce effective forward output to the lungs, contributing to fatigue. Unlisted clinically accurate explanations remain for human review."}},
    {"paper_id":"hsb-2009-jan-p2","criterion_id":"hsb-2009-jan-p2-q3-p3","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2009-jan-p2","expectedCount":2,"accepted":[{"id":"transmitter-released","aliases":["the presynaptic neurone releases neurotransmitter into the synaptic cleft","neurotransmitter is released from the end of the first neurone"]},{"id":"transmitter-receptor","aliases":["it diffuses across the cleft and binds receptors on the next cell","the neurotransmitter crosses the gap and attaches to receptors on the postsynaptic membrane"]}],"confirmedIncorrect":["xylophone"],"note":"The two checked steps are release from the presynaptic ending and diffusion/binding at receptors on the next cell. Other accurate accounts remain provisional."}},
    {"paper_id":"hsb-2009-jan-p2","criterion_id":"hsb-2009-jan-p2-q5-p4","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2009-jan-p2","expectedCount":2,"accepted":[{"id":"anaerobic-demand","aliases":["during intense exercise oxygen delivery may not meet the immediate energy demand","working muscles need atp faster than oxygen can be supplied for aerobic respiration"]},{"id":"anaerobic-glycolysis","aliases":["anaerobic glycolysis contributes atp without requiring oxygen","muscle cells also release energy from glucose anaerobically when oxygen is limited"]}],"confirmedIncorrect":["xylophone"],"note":"High exercise demand can outpace oxygen delivery so anaerobic glycolysis contributes ATP. Aerobic and anaerobic respiration can overlap; statements that one only starts after the other stops remain provisional."}},
    {"paper_id":"hsb-2009-mj-p2","criterion_id":"hsb-2009-mj-p2-q6-p6","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2009-mj-p2","expectedCount":2,"accepted":[{"id":"fetal-alcohol-growth","aliases":["prenatal alcohol exposure can restrict fetal growth and cause low birth weight","alcohol can impair fetal growth"]},{"id":"fetal-alcohol-brain","aliases":["alcohol can damage brain development and cause fetal alcohol spectrum disorders","prenatal alcohol can affect the baby's brain and nervous system"]}],"confirmedIncorrect":["xylophone"],"note":"Accept effects on fetal growth and brain development. Risk varies and the mark scheme does not diagnose an individual pregnancy; unfamiliar accurate effects remain for human review."}},
    {"paper_id":"hsb-2010-mj-p2","criterion_id":"hsb-2010-mj-p2-q5-p6","metadata_key":"hsbEnumerated","metadata":{"version":"hsb-p2-enumerated-answer-v1","paperId":"hsb-2010-mj-p2","expectedCount":2,"accepted":[{"id":"atp-hydrolysis","aliases":["hydrolysis of atp to adp and phosphate makes usable energy available for cell processes","atp loses a phosphate group and releases usable energy for cellular work"]},{"id":"atp-regeneration","aliases":["energy from respiration adds phosphate to adp to regenerate atp","adp is rephosphorylated using energy from respiration to form atp again"]}],"confirmedIncorrect":["xylophone"],"note":"ATP transfers energy through hydrolysis to ADP and phosphate; respiration supplies energy to regenerate ATP from ADP. This avoids claiming that bond breaking alone releases energy."}}
  ]$rules$::jsonb;
begin
  with rules as (select * from jsonb_to_recordset(patches) as x(paper_id text,criterion_id text,metadata_key text,metadata jsonb)),
  eligible as (
    select count(*) as count from rules p
    join spark_grading_private.rubrics_v2 r on r.subject_id='human-and-social-biology' and r.paper_id=p.paper_id
      and r.rubric_version='hsb-p2-source-draft-v1' and not r.active and r.verification_status='draft'
      and r.source_sha256=encode(pg_catalog.sha256(convert_to(r.criteria::text,'UTF8')),'hex')
    cross join lateral jsonb_array_elements(r.criteria) item(c)
    where item.c->>'id'=p.criterion_id and item.c->'sourceMarking'->p.metadata_key is null
      and (item.c->>'maxMarks')::integer=(p.metadata->>'expectedCount')::integer
  ) select count into eligible_rules from eligible;
  if eligible_rules <> 9 then raise exception 'HSB batch 13 expected 9 eligible criteria, found %',eligible_rules; end if;

  with rules as (select * from jsonb_to_recordset(patches) as x(paper_id text,criterion_id text,metadata_key text,metadata jsonb)),
  candidates as (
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
  from candidates c where r.subject_id='human-and-social-biology' and r.paper_id=c.paper_id
    and r.rubric_version='hsb-p2-source-draft-v1' and not r.active and r.verification_status='draft'
    and r.source_sha256=c.source_sha256;
  get diagnostics updated_rows = row_count;
  if updated_rows <> 5 then raise exception 'HSB batch 13 expected to update 5 draft rubrics, updated %',updated_rows; end if;
end $$;
commit;
