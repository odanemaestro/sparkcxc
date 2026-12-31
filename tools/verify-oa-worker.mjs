/**
 * Run from the repository root after the V2 worker has been built:
 *   node tools/verify-oa-worker.mjs
 * Uses the existing worker bytes and disposable, in-memory registries only.
 * Each run has a fresh directory and never replaces previous evidence.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";
import { BUNDLE_SHA256 } from "../supabase/functions/_shared/server-marker-v2-checksum.mjs";
import { loadRubrics, openRegistry, sha256 } from "./v2-registry.mjs";
import { runOfficeReleaseIntegration } from "./test-oa-release-integration.mjs";

const subject = "office-administration";
const marker = path.resolve("supabase/functions/_shared/server-marker-v2.mjs");
const expected = ["OA-ORIGINAL-02-01", "OA-ORIGINAL-02-02", "OA-ORIGINAL-02-03"];
const read = file => fs.readFileSync(file, "utf8");
function verifyBundle() {
  const digest = sha256(fs.readFileSync(marker));
  assert.equal(digest, BUNDLE_SHA256, "Worker and imported checksum disagree");
  assert.equal(digest, read("supabase/functions/_shared/server-marker-v2.sha256").trim(),
    "Worker and checksum file disagree");
}

// Keep the same fixture provenance as tools/v2-verify-all.mjs.
function fixtureDigest() {
  const files = [
    ...fs.readdirSync("src/grading/v2Fixtures").sort().map(name => "src/grading/v2Fixtures/" + name),
    ...fs.readdirSync("src/principlesOfAccounts/calibration").filter(name => name.endsWith(".js"))
      .sort().map(name => "src/principlesOfAccounts/calibration/" + name),
    "src/officeAdministration/data/oaPaper2.js", "src/officeAdministration/oaMarkingV2.js",
  ];
  return sha256(files.map(read).join("\n"));
}

async function verificationRunner(dir) {
  const outfile = path.join(dir, "oa-verifier.mjs");
  const consumers = new Set();
  try {
    // Only compile the fixture runner. Both verifiers must call the same
    // external module as the queue worker, not a separate source build.
    await build({
      entryPoints: ["src/grading/v2VerificationRun.js"], outfile, bundle: true,
      format: "esm", platform: "neutral", target: "es2022", loader: { ".js": "jsx" },
      plugins: [{
        name: "use-installed-marker",
        setup(builder) {
          builder.onResolve({ filter: /\/serverPaper2V2SubjectEngine(?:\.js)?$/ }, args => {
            consumers.add(path.basename(args.importer));
            return { path: pathToFileURL(marker).href, external: true };
          });
        },
      }],
    });
    for (const file of ["v2CriterionVerifier.js", "v2PaperVerification.js"]) {
      assert(consumers.has(file), file + " did not use the built worker");
    }
    return await import(pathToFileURL(outfile).href);
  } finally {
    fs.rmSync(outfile, { force: true });
  }
}

async function verify() {
  verifyBundle();
  fs.mkdirSync(".audit-output", { recursive: true });
  const outputArg = process.argv.indexOf("--out");
  const dir = outputArg === -1 ? fs.mkdtempSync(path.join(".audit-output", "oa-worker-")) : process.argv[outputArg+1];
  if (outputArg !== -1) fs.mkdirSync(dir);
  console.log("Local OA worker evidence directory", dir);
  const write = (file, data) => fs.writeFileSync(path.join(dir, file), JSON.stringify(data, null, 1));
  const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
  const provenance = {
    bundleSha256: BUNDLE_SHA256, fixtureSha256: fixtureDigest(),
    gitCommit: git("rev-parse", "HEAD"),
    workingTreeDirty: Boolean(git("status", "--porcelain", "src", "supabase", "tools")),
    ranAt: new Date().toISOString(),
  };
  const { runV2Verification, runV2PaperVerification } = await verificationRunner(dir);
  const db = await openRegistry();
  let rubrics;
  try {
    rubrics = (await loadRubrics(db)).filter(row => row.subject_id === subject);
  } finally {
    await db.close();
  }
  assert.deepEqual(rubrics.map(row => row.paper_id).sort(), expected);
  const digestRecords = rows => {
    for (const row of rows) row.evidenceSha256 = sha256(JSON.stringify({ ...row, evidenceSha256: undefined }));
    return rows;
  };
  const records = digestRecords(runV2Verification(rubrics, provenance));
  const papers = digestRecords(runV2PaperVerification(rubrics, records, provenance));
  assert.equal(records.length, 54);
  assert.deepEqual(papers.map(row => row.paperId).sort(), expected);
  for (const record of [...records, ...papers]) {
    assert.equal(record.outcome, "verified", record.paperId + "/" + (record.criterionId || "paper") + " failed");
  }
  for (const paper of papers) {
    assert.equal(paper.criteria, 18);
    assert(paper.scenarios.every(test => test.passed));
    for (const [name, score] of [["full-marks", 90], ["zero-marks", 0]]) {
      const test = paper.scenarios.find(row => row.name === name);
      assert.equal(test?.confirmedMarks, score, paper.paperId + "/" + name);
      assert.equal(test.canPublish, true);
    }
  }
  verifyBundle();
  assert.equal(fixtureDigest(), provenance.fixtureSha256, "Fixtures changed during verification");
  write("evidence.json", records);
  write("papers.json", papers);
  // The integration harness runs the actual register, release, claim and
  // completion guards using the new evidence in a second disposable registry.
  const rehearsal = await runOfficeReleaseIntegration(dir);
  assert.equal(rehearsal.passed, true);
  verifyBundle();
  const summary = {
    kind: "local-office-administration-worker", provenance, criteria: records.length,
    cases: records.reduce((count, row) => count + row.cases.length, 0),
    papers: papers.map(p => ({ id: p.paperId, scenarios: p.scenarios.length, outcome: p.outcome })),
    rehearsal,
  };
  write("summary.json", summary);
  console.log(JSON.stringify({ dir, ...summary, rehearsal: rehearsal.passed }, null, 2));
}

verify().catch(error => {
  console.error(error.message);
  if (error.where) console.error(error.where);
  process.exitCode = 1;
});
