import { build } from "esbuild";
import { createRequire } from "node:module";
import fs from "node:fs";

const root = process.cwd();
const temp = `${root}/.tmp/hsb-archive-source.cjs`;
const evidencePath = `${root}/artifacts/hsb-v2-batch-check/evidence.json`;
if (!fs.existsSync(evidencePath)) throw new Error("Run the latest HSB V2 verification first.");
await build({ entryPoints: ["src/humanSocialBiology/data/hsbArchive.js"], bundle: true,
  format: "cjs", platform: "node", outfile: temp, logLevel: "error" });
const { HSB_ARCHIVE } = createRequire(import.meta.url)(temp);
const sourceParts = new Map(HSB_ARCHIVE.flatMap(paper => (paper.questions || [])
  .flatMap(question => (question.parts || []).map(part => [part.id, part]))));
const gaps = new Map(JSON.parse(fs.readFileSync(evidencePath, "utf8"))
  .filter(row => row.subjectId === "human-and-social-biology" && row.outcome === "blocked")
  .map(row => [row.criterionId, row]));
const mappings = JSON.parse(fs.readFileSync(`${root}/tools/hsb/source-label-point-mappings.json`, "utf8"));
const existingPath = `${root}/src/grading/v2Fixtures/hsbPaper2AuthoredPointRules.js`;
const existingSource = fs.readFileSync(existingPath, "utf8");
const existingMatch = existingSource.match(/const rules = ([\s\S]*);\nexport default Object\.freeze\(rules\);/);
if (!existingMatch) throw new Error("Could not read the generated point-rule registry.");
const rules = JSON.parse(existingMatch[1]);
const patches = [];
const tidy = value => String(value || "").trim().replace(/\s+/g, " ").replace(/[.;]+$/, "");

for (const [criterionId, fieldIndexes] of Object.entries(mappings)) {
  const gap = gaps.get(criterionId);
  const part = sourceParts.get(criterionId);
  if (!gap || !part) throw new Error(`Mapping is not an unresolved archive criterion: ${criterionId}`);
  if (rules[criterionId]) throw new Error(`Source-point rule already exists: ${criterionId}`);
  if (part.authoredMarkingCriteria?.length !== part.marks || fieldIndexes.length !== part.responseLabels?.length ||
      fieldIndexes.flat().length !== part.marks || new Set(fieldIndexes.flat()).size !== part.marks ||
      !fieldIndexes.flat().every(index => Number.isInteger(index) && index >= 0 && index < part.authoredMarkingCriteria.length)) {
    throw new Error(`Field mapping does not allocate every mark exactly once: ${criterionId}`);
  }
  const criteria = part.authoredMarkingCriteria;
  if (!criteria.every(row => row.marks === 1 && !row.voided && tidy(row.description || row.rule).length >= 10)) {
    throw new Error(`Only independently authored one-mark source points may be mapped: ${criterionId}`);
  }
  const sourceNote = "SPARK-authored exact mark points mapped to the paper's response fields. Unlisted paraphrases remain unresolved for human review.";
  const metadata = { version: "hsb-p2-labelled-answer-v1", paperId: gap.paperId, sourceNote,
    fields: fieldIndexes.map((indexes, fieldIndex) => ({
      label: part.responseLabels[fieldIndex], marks: indexes.length,
      points: indexes.map((pointIndex, ordinal) => ({ id: `field-${fieldIndex + 1}-point-${ordinal + 1}`,
        marks: 1, aliases: [tidy(criteria[pointIndex].description || criteria[pointIndex].rule)] })),
      knownAnswers: ["xylophone"],
    })) };
  rules[criterionId] = { ...metadata, kind: "labelled" };
  patches.push({ paper_id: gap.paperId, criterion_id: criterionId, metadata_key: "hsbLabelled", metadata });
}

fs.writeFileSync(existingPath,
  `// Generated from the paper-specific SPARK-authored marking criteria.\n`+
  `// Exact points score; unlisted wording remains unresolved for human review.\n`+
  `const rules = ${JSON.stringify(rules, null, 2)};\nexport default Object.freeze(rules);\n`);

const payload = JSON.stringify(patches).replaceAll("'", "''");
const expectedRubrics = [...new Set(patches.map(row => row.paper_id))].length;
const sql = `-- Adds exact, field-bound HSB marking points to inactive draft rubrics only.\n`+
`begin;\ndo $$\ndeclare updated_rows integer; missing_rules text;\nbegin\n`+
`  with patches(paper_id,criterion_id,metadata_key,metadata) as (\n`+
`    select x.paper_id,x.criterion_id,x.metadata_key,x.metadata from jsonb_to_recordset('${payload}'::jsonb) as x(\n`+
`      paper_id text,criterion_id text,metadata_key text,metadata jsonb)\n`+
`  ), candidates as (\n`+
`    select r.subject_id,r.rubric_version,r.paper_id,r.source_sha256,\n`+
`      jsonb_agg(case when p.criterion_id is not null then jsonb_set(c,'{sourceMarking}',\n`+
`        coalesce(c->'sourceMarking','{}'::jsonb)||jsonb_build_object(p.metadata_key,p.metadata),true)\n`+
`        else c end order by item.ordinality) as new_criteria,count(p.criterion_id) as patch_count\n`+
`    from spark_grading_private.rubrics_v2 r\n`+
`    cross join lateral jsonb_array_elements(r.criteria) with ordinality item(c,ordinality)\n`+
`    left join patches p on p.paper_id=r.paper_id and p.criterion_id=c->>'id'\n`+
`    where r.subject_id='human-and-social-biology' and not r.active and r.verification_status='draft'\n`+
`      and r.source_sha256=encode(pg_catalog.sha256(convert_to(r.criteria::text,'UTF8')),'hex')\n`+
`    group by r.subject_id,r.rubric_version,r.paper_id,r.source_sha256 having count(p.criterion_id)>0\n`+
`  ), changed as (\n`+
`    update spark_grading_private.rubrics_v2 r set criteria=c.new_criteria,\n`+
`      source_sha256=encode(pg_catalog.sha256(convert_to(c.new_criteria::text,'UTF8')),'hex')\n`+
`    from candidates c where r.subject_id=c.subject_id and r.rubric_version=c.rubric_version\n`+
`      and r.paper_id=c.paper_id and r.source_sha256=c.source_sha256 returning r.paper_id\n`+
`  ) select count(*) into updated_rows from changed;\n`+
`  if updated_rows <> ${expectedRubrics} then raise exception 'HSB labelled-point batch: expected ${expectedRubrics} draft rubrics, updated %',updated_rows; end if;\n`+
`  with patches as (select * from jsonb_to_recordset('${payload}'::jsonb) as x(\n`+
`    paper_id text,criterion_id text,metadata_key text,metadata jsonb))\n`+
`  select string_agg(p.criterion_id,', ' order by p.criterion_id) into missing_rules from patches p\n`+
`  where not exists (select 1 from spark_grading_private.rubrics_v2 r\n`+
`    cross join lateral jsonb_array_elements(r.criteria) item(c)\n`+
`    where r.subject_id='human-and-social-biology' and r.paper_id=p.paper_id\n`+
`      and r.rubric_version='hsb-p2-source-draft-v1' and not r.active and r.verification_status='draft'\n`+
`      and r.source_sha256=encode(pg_catalog.sha256(convert_to(r.criteria::text,'UTF8')),'hex')\n`+
`      and item.c->>'id'=p.criterion_id and item.c->'sourceMarking'->p.metadata_key=p.metadata);\n`+
`  if missing_rules is not null then raise exception 'HSB labelled-point metadata missing: %',missing_rules; end if;\n`+
`end $$;\ncommit;\n`;
fs.writeFileSync(`${root}/supabase/migrations/20261128360000_hsb_p2_v2_labelled_points_batch_3.sql`, sql);
console.log(`Batch 3: ${patches.length} field-bound source-point rules across ${expectedRubrics} papers.`);
