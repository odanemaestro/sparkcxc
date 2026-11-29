#!/usr/bin/env node

// Generate a guarded patch migration for source-checked enumerated HSB rules.
const fs = require("node:fs");
const path = require("node:path");
const esbuild = require("esbuild");
const originalJsLoader = require.extensions[".js"];
require.extensions[".js"] = (module, filename) => {
  if (filename.includes(`${path.sep}node_modules${path.sep}`)) return originalJsLoader(module, filename);
  const source = fs.readFileSync(filename, "utf8");
  module._compile(esbuild.transformSync(source, { loader: "js", format: "cjs", target: "node22" }).code, filename);
};

const repoRoot = path.resolve(__dirname, "../..");
const { HSB_ARCHIVE } = require(path.join(repoRoot, "src/humanSocialBiology/data/hsbArchive.js"));
const { HSB_P2_ENUMERATED_RULES, HSB_P2_ENUMERATED_RULE_VERSION } = require(path.join(repoRoot, "src/grading/v2Fixtures/hsbPaper2ExactAnswers.js"));
const args = process.argv.slice(2);
const writeIndex = args.indexOf("--write");
const destination = writeIndex >= 0 ? path.resolve(args[writeIndex + 1] || "") : null;
if (writeIndex >= 0) args.splice(writeIndex, 2);
if (args.length === 0) throw new Error("Pass one or more enumerated HSB criterion IDs.");
if (writeIndex >= 0 && !destination) throw new Error("Pass the destination SQL filename after --write.");

const quote = value => `'${String(value).replace(/'/g, "''")}'`;
const patches = args.map(id => {
  const rule = HSB_P2_ENUMERATED_RULES[id];
  if (!rule) throw new Error(`No enumerated HSB rule exists for ${id}`);
  const paper = HSB_ARCHIVE.find(item => item.id === rule.paperId);
  const part = paper?.questions.flatMap(question => question.parts).find(item => item.id === id);
  if (!part || part.marks !== rule.expectedCount || !part.guidance?.trim() || !rule.accepted.length ||
      rule.accepted.some(item => !item.id || !item.aliases.length)) {
    throw new Error(`Source item/mark coverage does not match ${id}`);
  }
  const marking = { hsbEnumerated: {
    version: HSB_P2_ENUMERATED_RULE_VERSION,
    paperId: rule.paperId,
    expectedCount: rule.expectedCount,
    accepted: rule.accepted,
    confirmedIncorrect: rule.confirmedIncorrect,
    note: rule.sourceNote,
  } };
  return { paperId: rule.paperId, partId: id, marking };
});
if (new Set(patches.map(item => item.partId)).size !== patches.length) throw new Error("Duplicate criterion ID in patch list");

const valueRows = patches.map(item => `      (${quote(item.paperId)}, ${quote(item.partId)}, ${quote(JSON.stringify(item.marking))}::jsonb)`);
const sql = [
  "-- Add source-reviewed enumerated rules to inactive HSB draft rubrics.",
  "-- Unrecognized answers remain provisional for human review.",
  "begin;",
  "do $$",
  "declare updated_rows integer; missing_rules text;",
  "begin",
  "  with patches(paper_id, part_id, marking) as (",
  "    values",
  valueRows.join(",\n"),
  "  ), patch_counts as (select paper_id, count(*) as patch_count from patches group by paper_id), candidates as (",
  "    select rubric.subject_id, rubric.rubric_version, rubric.paper_id,",
  "      rubric.source_sha256, rubric.expected_total_marks, patch_counts.patch_count,",
  "      count(patch.part_id) as target_count,",
  "      jsonb_agg(case when patch.part_id is not null",
  "        then item.part || jsonb_build_object('sourceMarking', patch.marking)",
  "        else item.part end order by item.ordinality) as criteria",
  "    from spark_grading_private.rubrics_v2 as rubric",
  "    join patch_counts on patch_counts.paper_id = rubric.paper_id",
  "    cross join lateral jsonb_array_elements(rubric.criteria) with ordinality as item(part, ordinality)",
  "    left join patches as patch on patch.paper_id = rubric.paper_id and patch.part_id = item.part->>'id'",
  "    where rubric.subject_id = 'human-and-social-biology'",
  "      and rubric.rubric_version = 'hsb-p2-source-draft-v1'",
  "      and rubric.active = false and rubric.verification_status = 'draft'",
  "    group by rubric.subject_id, rubric.rubric_version, rubric.paper_id,",
  "      rubric.source_sha256, rubric.expected_total_marks, patch_counts.patch_count",
  "  )",
  "  update spark_grading_private.rubrics_v2 as rubric",
  "  set criteria = candidate.criteria,",
  "      source_sha256 = encode(pg_catalog.sha256(convert_to(candidate.criteria::text, 'UTF8')), 'hex'),",
  "      expected_total_marks = candidate.expected_total_marks",
  "  from candidates as candidate",
  "  where rubric.subject_id = candidate.subject_id",
  "    and rubric.rubric_version = candidate.rubric_version and rubric.paper_id = candidate.paper_id",
  "    and candidate.target_count = candidate.patch_count and rubric.source_sha256 is not distinct from candidate.source_sha256",
  "    and not exists (select 1 from jsonb_array_elements(rubric.criteria) as item(part) join patches as patch",
  "      on patch.paper_id = rubric.paper_id and patch.part_id = item.part->>'id' where item.part ? 'sourceMarking');",
  "  get diagnostics updated_rows = row_count;",
  "  with patches(paper_id, part_id, marking) as (",
  "    values",
  valueRows.join(",\n"),
  "  ) select string_agg(patch.part_id, ', ' order by patch.part_id) into missing_rules",
  "    from patches as patch where not exists (",
  "      select 1 from spark_grading_private.rubrics_v2 as rubric",
  "      cross join lateral jsonb_array_elements(rubric.criteria) as item(part)",
  "      where rubric.subject_id = 'human-and-social-biology'",
  "        and rubric.rubric_version = 'hsb-p2-source-draft-v1' and rubric.paper_id = patch.paper_id",
  "        and rubric.active = false and rubric.verification_status = 'draft'",
  "        and rubric.source_sha256 = encode(pg_catalog.sha256(convert_to(rubric.criteria::text, 'UTF8')), 'hex')",
  "        and item.part->>'id' = patch.part_id",
  "        and item.part->'sourceMarking'->'hsbEnumerated' = patch.marking->'hsbEnumerated'",
  "    );",
  `  if updated_rows > ${patches.length} or missing_rules is not null then`,
  "    raise exception 'HSB enumerated draft rule patch failed: rows updated %, missing %', updated_rows, missing_rules;",
  "  end if;",
  "end $$;",
  "commit;",
  "",
].join("\n");

if (destination) {
  fs.writeFileSync(destination, sql);
  process.stderr.write(`Wrote ${patches.length} guarded enumerated-rule patches to ${destination}\n`);
} else process.stdout.write(sql);
