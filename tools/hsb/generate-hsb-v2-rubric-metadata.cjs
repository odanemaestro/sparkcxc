#!/usr/bin/env node

// Correct the source digests and total offered marks on the initial HSB V2
// draft rows. This stays strictly limited to inactive, unverified draft rows.
const fs = require("node:fs");
const path = require("node:path");
const esbuild = require("esbuild");
const originalJsLoader = require.extensions[".js"];

require.extensions[".js"] = (module, filename) => {
  if (filename.includes(`${path.sep}node_modules${path.sep}`)) return originalJsLoader(module, filename);
  const source = fs.readFileSync(filename, "utf8");
  const transformed = esbuild.transformSync(source, { loader: "js", format: "cjs", target: "node22" });
  module._compile(transformed.code, filename);
};

const repoRoot = path.resolve(__dirname, "../..");
const { HSB_ARCHIVE } = require(path.join(repoRoot, "src/humanSocialBiology/data/hsbArchive.js"));
const papers = HSB_ARCHIVE.filter(paper => paper.paper === 2);
if (papers.length !== 34) throw new Error(`Expected 34 historical Paper 2 papers; found ${papers.length}`);

const quote = value => `'${String(value).replace(/'/g, "''")}'`;
const values = papers.map(paper => {
  const expectedTotalMarks = paper.questions.flatMap(question => question.parts)
    .reduce((total, part) => total + part.marks, 0);
  return `    (${quote(paper.id)}, ${expectedTotalMarks})`;
});

const sql = [
  "-- Bind each inactive HSB V2 draft rubric to its criteria digest and offered-mark total.",
  "-- This migration cannot activate a rubric or publish a score.",
  "begin;",
  "do $$",
  "declare updated_rows integer;",
  "begin",
  "  update spark_grading_private.rubrics_v2 as rubric",
  "  set source_sha256 = encode(pg_catalog.sha256(convert_to(rubric.criteria::text,'UTF8')),'hex'),",
  "      expected_total_marks = source.expected_total_marks",
  "  from (values",
  values.join(",\n"),
  "  ) as source(paper_id, expected_total_marks)",
  "  where rubric.subject_id = 'human-and-social-biology'",
  "    and rubric.rubric_version = 'hsb-p2-source-draft-v1'",
  "    and rubric.paper_id = source.paper_id",
  "    and rubric.active = false",
  "    and rubric.verification_status = 'draft';",
  "  get diagnostics updated_rows = row_count;",
  "  if updated_rows <> 34 then",
  "    raise exception 'Expected to update 34 inactive HSB draft rubrics; updated %', updated_rows;",
  "  end if;",
  "end $$;",
  "commit;",
  "",
].join("\n");

if (process.argv[2] === "--write") {
  const destination = path.resolve(process.argv[3] || "");
  if (!process.argv[3]) throw new Error("Pass the output SQL filename after --write");
  fs.writeFileSync(destination, sql);
  process.stderr.write(`Wrote source metadata for ${papers.length} inactive HSB draft rubrics to ${destination}\n`);
} else {
  process.stdout.write(sql);
}
