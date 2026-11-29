const fs = require("node:fs");
const path = require("node:path");

const batchNumber = Number(process.argv[2]);
const timestamp = process.argv[3];
if (!Number.isInteger(batchNumber) || batchNumber < 14 || batchNumber > 17 || !/^20261128\d{6}$/.test(timestamp || "")) {
  throw new Error("Usage: node tools/hsb/generate-v2-batch-migration.cjs <14-17> <20261128HHMMSS>");
}

const root = path.resolve(__dirname, "../..");
const rulesPath = path.join(root, "src/grading/v2Fixtures", `hsbPaper2Batch${batchNumber}Rules.cjs`);
const rules = require(rulesPath);
const ids = Object.keys(rules);
if (!ids.length) throw new Error(`Batch ${batchNumber} has no rules`);
const patches = ids.map(criterionId => {
  const rule = rules[criterionId];
  if (!rule.paperId || !Number.isInteger(rule.expectedCount) || !rule.accepted?.length || !rule.confirmedIncorrect?.length) {
    throw new Error(`Incomplete source rule: ${criterionId}`);
  }
  return {
    paper_id: rule.paperId,
    criterion_id: criterionId,
    metadata_key: "hsbEnumerated",
    metadata: {
      version: "hsb-p2-enumerated-answer-v1",
      paperId: rule.paperId,
      expectedCount: rule.expectedCount,
      accepted: rule.accepted,
      confirmedIncorrect: rule.confirmedIncorrect,
      note: rule.sourceNote,
    },
  };
});
const paperCount = new Set(patches.map(row => row.paper_id)).size;
const payload = JSON.stringify(patches, null, 2);
const sql = `-- Registers ${ids.length} source-bounded HSB criteria on inactive draft rubrics only.
begin;
do $$
declare
  updated_rows integer;
  eligible_rules integer;
  patches jsonb := $rules$
${payload}
$rules$::jsonb;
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
  if eligible_rules <> ${ids.length} then raise exception 'HSB batch ${batchNumber} expected ${ids.length} eligible criteria, found %',eligible_rules; end if;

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
  if updated_rows <> ${paperCount} then raise exception 'HSB batch ${batchNumber} expected to update ${paperCount} draft rubrics, updated %',updated_rows; end if;
end $$;
commit;
`;
const target = path.join(root, "supabase/migrations", `${timestamp}_hsb_p2_v2_source_rules_batch_${batchNumber}.sql`);
fs.writeFileSync(target, sql, "utf8");
console.log(JSON.stringify({ target, criteria: ids.length, papers: paperCount }));
