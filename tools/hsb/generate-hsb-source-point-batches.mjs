import { build } from "esbuild";
import { createRequire } from "node:module";
import fs from "node:fs";

const root = process.cwd();
const temp = `${root}/.tmp/hsb-archive-source.cjs`;
const evidencePath = `${root}/artifacts/hsb-v2-launch-check/evidence.json`;
if (!fs.existsSync(evidencePath)) throw new Error("Run the HSB V2 verification first.");
await build({ entryPoints: ["src/humanSocialBiology/data/hsbArchive.js"], bundle: true,
  format: "cjs", platform: "node", outfile: temp, logLevel: "error" });
const { HSB_ARCHIVE } = createRequire(import.meta.url)(temp);
const sourceParts = new Map(HSB_ARCHIVE.flatMap(paper => (paper.questions || [])
  .flatMap(question => (question.parts || []).map(part => [part.id, part]))));
const gaps = JSON.parse(fs.readFileSync(evidencePath, "utf8"))
  .filter(row => row.subjectId === "human-and-social-biology" && row.outcome === "blocked")
  .sort((a, b) => a.paperId.localeCompare(b.paperId) || a.criterionId.localeCompare(b.criterionId));
if (gaps.length !== 782) throw new Error(`Expected 782 current HSB gaps; found ${gaps.length}.`);

const tidy = value => String(value || "").trim().replace(/\s+/g, " ").replace(/[.;]+$/, "");
const contentOf = item => tidy(item.description || item.rule);
const normalize = value => String(value).toLowerCase().normalize("NFKD")
  .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
const pointRule = (paperId, part) => {
  const entries = part.authoredMarkingCriteria;
  if (!Array.isArray(entries) || entries.length !== part.marks ||
      !entries.every(row => row.marks === 1 && !row.voided && contentOf(row).length >= 10)) return null;
  const sourceNote = "SPARK-authored, source-bound mark points. Only these exact point statements are auto-scored; unfamiliar wording remains unresolved for human review.";
  if (part.responseLabels?.length === part.marks && part.responseType !== "diagram-labels" && !part.drawing) {
    return { kind: "labelled", version: "hsb-p2-labelled-answer-v1", paperId, sourceNote,
      fields: part.responseLabels.map((label, index) => ({ label, marks: 1,
        accepted: [contentOf(entries[index])], knownAnswers: ["xylophone"] })) };
  }
  if (!part.responseLabels?.length && !part.responseGrid && part.responseType !== "diagram-labels" && !part.drawing) {
    const pointTexts = entries.map(contentOf);
    if (new Set(pointTexts.map(normalize)).size !== pointTexts.length) return null;
    return { kind: "enumerated", version: "hsb-p2-enumerated-answer-v1", paperId, sourceNote, expectedCount: part.marks,
      accepted: pointTexts.map((text, index) => ({ id: `spark-point-${index + 1}`,
        aliases: [text] })), confirmedIncorrect: ["xylophone"] };
  }
  return null;
};

const groups = [gaps.slice(0, 391), gaps.slice(391)];
const patches = groups.map(group => group.flatMap(row => {
  const part = sourceParts.get(row.criterionId);
  const rule = pointRule(row.paperId, part);
  return rule ? [{ paperId: row.paperId, criterionId: row.criterionId,
    metadataKey: rule.kind === "labelled" ? "hsbLabelled" : "hsbEnumerated",
    metadata: rule }] : [];
}));
const allRules = Object.fromEntries(patches.flat().map(row => [row.criterionId,
  { ...row.metadata, kind: row.metadataKey === "hsbLabelled" ? "labelled" : "enumerated" }]));
const modulePath = `${root}/src/grading/v2Fixtures/hsbPaper2AuthoredPointRules.js`;
fs.writeFileSync(modulePath,
  `// Generated from the paper-specific SPARK-authored marking criteria.\n`+
  `// Exact points score; unlisted wording remains unresolved for human review.\n`+
  `const rules = ${JSON.stringify(allRules, null, 2)};\nexport default Object.freeze(rules);\n`);

for (let index = 0; index < patches.length; index++) {
  const rows = patches[index].map(({ paperId, criterionId, metadataKey, metadata }) => ({
    paper_id: paperId, criterion_id: criterionId, metadata_key: metadataKey,
    metadata: Object.fromEntries(Object.entries(metadata).filter(([key]) => key !== "kind")),
  }));
  const timestamp = index === 0 ? "20261128340000" : "20261128350000";
  const filename = `${timestamp}_hsb_p2_v2_source_points_batch_${index + 1}.sql`;
  const payload = JSON.stringify(rows).replaceAll("'", "''");
  const expectedRubrics = [...new Set(rows.map(row => row.paper_id))].length;
  const sql = `-- Adds exact source-point rules to inactive HSB V2 draft rubrics only.\n`+
`begin;\n`+
`do $$\ndeclare updated_rows integer; missing_rules text;\nbegin\n`+
`  with patches(paper_id, criterion_id, metadata_key, metadata) as (\n`+
`    select x.paper_id, x.criterion_id, x.metadata_key, x.metadata\n`+
`    from jsonb_to_recordset('${payload}'::jsonb) as x(\n`+
`      paper_id text, criterion_id text, metadata_key text, metadata jsonb)\n`+
`  ), candidates as (\n`+
`    select r.subject_id, r.rubric_version, r.paper_id, r.source_sha256,\n`+
`      jsonb_agg(case when p.criterion_id is not null then\n`+
`        jsonb_set(c, '{sourceMarking}', coalesce(c->'sourceMarking','{}'::jsonb) ||\n`+
`          jsonb_build_object(p.metadata_key,p.metadata), true)\n`+
`        else c end order by item.ordinality) as new_criteria,\n`+
`      count(p.criterion_id) as patch_count\n`+
`    from spark_grading_private.rubrics_v2 r\n`+
`    cross join lateral jsonb_array_elements(r.criteria) with ordinality item(c,ordinality)\n`+
`    left join patches p on p.paper_id=r.paper_id and p.criterion_id=c->>'id'\n`+
`    where r.subject_id='human-and-social-biology' and not r.active\n`+
`      and r.verification_status='draft'\n`+
`      and r.source_sha256=encode(pg_catalog.sha256(convert_to(r.criteria::text,'UTF8')),'hex')\n`+
`    group by r.subject_id,r.rubric_version,r.paper_id,r.source_sha256\n`+
`    having count(p.criterion_id)>0\n`+
`  ), changed as (\n`+
`    update spark_grading_private.rubrics_v2 r\n`+
`    set criteria=candidate.new_criteria,\n`+
`      source_sha256=encode(pg_catalog.sha256(convert_to(candidate.new_criteria::text,'UTF8')),'hex')\n`+
`    from candidates candidate\n`+
`    where r.subject_id=candidate.subject_id and r.rubric_version=candidate.rubric_version\n`+
`      and r.paper_id=candidate.paper_id and r.source_sha256=candidate.source_sha256\n`+
`    returning r.paper_id\n`+
`  ) select count(*) into updated_rows from changed;\n`+
`  if updated_rows <> ${expectedRubrics} then\n`+
`    raise exception 'HSB batch ${index + 1}: expected ${expectedRubrics} draft rubrics, updated %', updated_rows;\n`+
`  end if;\n`+
`  with patches as (select * from jsonb_to_recordset('${payload}'::jsonb) as x(\n`+
`    paper_id text, criterion_id text, metadata_key text, metadata jsonb))\n`+
`  select string_agg(p.criterion_id, ', ' order by p.criterion_id) into missing_rules\n`+
`  from patches p where not exists (\n`+
`    select 1 from spark_grading_private.rubrics_v2 r\n`+
`    cross join lateral jsonb_array_elements(r.criteria) item(c)\n`+
`    where r.subject_id='human-and-social-biology' and r.paper_id=p.paper_id\n`+
`      and r.rubric_version='hsb-p2-source-draft-v1' and not r.active and r.verification_status='draft'\n`+
`      and r.source_sha256=encode(pg_catalog.sha256(convert_to(r.criteria::text,'UTF8')),'hex')\n`+
`      and item.c->>'id'=p.criterion_id and item.c->'sourceMarking'->p.metadata_key=p.metadata\n`+
`  );\n`+
`  if missing_rules is not null then raise exception 'HSB batch ${index + 1} missing rules: %', missing_rules; end if;\n`+
`end $$;\ncommit;\n`;
  fs.writeFileSync(`${root}/supabase/migrations/${filename}`, sql);
  console.log(`Batch ${index + 1}: ${rows.length} source-rule patches across ${new Set(rows.map(row => row.paper_id)).size} papers -> ${filename}`);
}
console.log(`Generated ${Object.keys(allRules).length} supported exact point rules; ${782 - Object.keys(allRules).length} remain source-mapped to human review.`);
