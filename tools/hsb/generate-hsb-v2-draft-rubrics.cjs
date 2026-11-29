#!/usr/bin/env node

// Regenerate the local-only inactive V2 rubric registry migration from the
// digitized HSB archive and its narrowly source-checked answer rules. All
// remaining criteria intentionally have no scoring rule and must abstain.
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
const { HSB_P2_EXACT_RULES, HSB_P2_EXACT_RULE_VERSION, HSB_P2_ENUMERATED_RULES, HSB_P2_ENUMERATED_RULE_VERSION, HSB_P2_LABELLED_RULES, HSB_P2_LABELLED_RULE_VERSION, HSB_P2_CREDIT_ALL_RULES, HSB_P2_CREDIT_ALL_RULE_VERSION } = require(path.join(repoRoot, "src/grading/v2Fixtures/hsbPaper2ExactAnswers.js"));
const papers = HSB_ARCHIVE.filter(paper => paper.paper === 2);
const exactRuleIds = new Set(Object.keys(HSB_P2_EXACT_RULES));
const observedRuleIds = new Set();
const enumeratedRuleIds = new Set(Object.keys(HSB_P2_ENUMERATED_RULES));
const observedEnumeratedRuleIds = new Set();
const labelledRuleIds = new Set(Object.keys(HSB_P2_LABELLED_RULES));
const observedLabelledRuleIds = new Set();
const creditAllRuleIds = new Set(Object.keys(HSB_P2_CREDIT_ALL_RULES));
const observedCreditAllRuleIds = new Set();

const quoteSqlText = value => `'${String(value).replace(/'/g, "''")}'`;
const quoteJson = value => `${quoteSqlText(JSON.stringify(value))}::jsonb`;
const values = papers.map(paper => {
  const seenIds = new Set();
  const criteria = paper.questions.flatMap(question => question.parts.map(part => {
    if (!part.id || seenIds.has(part.id) || !Number.isInteger(part.marks) || part.marks < 1) {
      throw new Error(`Invalid or duplicate source part in ${paper.id}: ${part.id}`);
    }
    seenIds.add(part.id);
    const criterion = {
      id: part.id,
      sourcePartId: part.id,
      maxMarks: part.marks,
      kind: "written",
      acceptedPhrases: [],
      sourceFormat: "human-social-biology",
    };
    const rule = HSB_P2_EXACT_RULES[part.id];
    const enumeratedRule = HSB_P2_ENUMERATED_RULES[part.id];
    const labelledRule = HSB_P2_LABELLED_RULES[part.id];
    const creditAllRule = HSB_P2_CREDIT_ALL_RULES[part.id];
    if ([rule, enumeratedRule, labelledRule, creditAllRule].filter(Boolean).length > 1) throw new Error(`HSB source part has overlapping answer rules: ${part.id}`);
    if (rule) {
      if (rule.paperId !== paper.id || !part.guidance?.trim() || part.marks !== 1) {
        throw new Error(`Exact rule does not match reviewed one-mark source guidance: ${part.id}`);
      }
      observedRuleIds.add(part.id);
      criterion.sourceMarking = { hsbExact: {
        version: HSB_P2_EXACT_RULE_VERSION,
        accepted: rule.accepted,
        confirmedIncorrect: rule.confirmedIncorrect,
        note: rule.sourceNote,
      } };
    }
    if (enumeratedRule) {
      if (enumeratedRule.paperId !== paper.id || !part.guidance?.trim() ||
          part.marks !== enumeratedRule.expectedCount || enumeratedRule.accepted.length < enumeratedRule.expectedCount) {
        throw new Error(`Enumerated rule does not match reviewed source part: ${part.id}`);
      }
      observedEnumeratedRuleIds.add(part.id);
      criterion.sourceMarking = { hsbEnumerated: {
        version: HSB_P2_ENUMERATED_RULE_VERSION,
        paperId: enumeratedRule.paperId,
        expectedCount: enumeratedRule.expectedCount,
        accepted: enumeratedRule.accepted,
        confirmedIncorrect: enumeratedRule.confirmedIncorrect,
        note: enumeratedRule.sourceNote,
      } };
    }
    if (labelledRule) {
      if (labelledRule.paperId !== paper.id || !part.guidance?.trim() ||
          part.marks !== labelledRule.fields.length || labelledRule.fields.some(field =>
            !field.label || !Array.isArray(field.accepted) || field.accepted.length === 0 || !Array.isArray(field.knownAnswers))) {
        throw new Error(`Labelled rule does not match reviewed source fields: ${part.id}`);
      }
      observedLabelledRuleIds.add(part.id);
      criterion.sourceMarking = { hsbLabelled: {
        version: HSB_P2_LABELLED_RULE_VERSION,
        paperId: labelledRule.paperId,
        fields: labelledRule.fields,
        note: labelledRule.sourceNote,
      } };
    }
    if (creditAllRule) {
      if (creditAllRule.paperId !== paper.id || !part.guidance?.trim() || part.marks !== creditAllRule.marks) {
        throw new Error(`Credit-all rule does not match the authored source scheme: ${part.id}`);
      }
      observedCreditAllRuleIds.add(part.id);
      criterion.sourceMarking = { hsbCreditAll: {
        version: HSB_P2_CREDIT_ALL_RULE_VERSION,
        marks: creditAllRule.marks,
        note: creditAllRule.sourceNote,
      } };
    }
    return criterion;
  }));

  const row = [
    quoteSqlText("human-and-social-biology"),
    quoteSqlText("hsb-p2-source-draft-v1"),
    quoteSqlText(paper.id),
    quoteJson(criteria),
    "false",
    quoteSqlText("draft"),
  ];
  return `  (${row.join(", ")})`;
});

if (papers.length !== 34) throw new Error(`Expected all 34 historical Paper 2 sittings, found ${papers.length}`);
if (observedRuleIds.size !== exactRuleIds.size || [...exactRuleIds].some(id => !observedRuleIds.has(id))) {
  throw new Error("One or more exact-answer rules are not attached to an archived source part");
}
if (observedEnumeratedRuleIds.size !== enumeratedRuleIds.size || [...enumeratedRuleIds].some(id => !observedEnumeratedRuleIds.has(id))) {
  throw new Error("One or more enumerated-answer rules are not attached to an archived source part");
}
if (observedLabelledRuleIds.size !== labelledRuleIds.size || [...labelledRuleIds].some(id => !observedLabelledRuleIds.has(id))) {
  throw new Error("One or more labelled-answer rules are not attached to an archived source part");
}
if (observedCreditAllRuleIds.size !== creditAllRuleIds.size || [...creditAllRuleIds].some(id => !observedCreditAllRuleIds.has(id))) {
  throw new Error("One or more credit-all rules are not attached to an archived source part");
}

const sql = [
  "-- Full source-part coverage for the HSB Paper 2 archive; draft only.",
  `-- ${observedRuleIds.size} one-mark criteria have exact rules, ${observedEnumeratedRuleIds.size} criteria have enumerated rules, ${observedLabelledRuleIds.size} have positional labelled rules, and ${observedCreditAllRuleIds.size} authored voided items credit all candidates. All other answers`,
  "-- must abstain for review. Do not activate any row or publish scores.",
  "begin;",
  "insert into spark_grading_private.rubrics_v2",
  "  (subject_id, rubric_version, paper_id, criteria, active, verification_status)",
  "values",
  values.join(",\n"),
  "on conflict (subject_id, rubric_version, paper_id) do nothing;",
  "commit;",
  "",
].join("\n");

if (process.argv[2] === "--write") {
  const destination = path.resolve(process.argv[3] || "");
  if (!process.argv[3]) throw new Error("Pass the CLI-created migration filename after --write");
  fs.writeFileSync(destination, sql);
  process.stderr.write(`Wrote ${papers.length} inactive draft rubrics, ${observedRuleIds.size} exact rules, ${observedEnumeratedRuleIds.size} enumerated rules, ${observedLabelledRuleIds.size} positional rules, and ${observedCreditAllRuleIds.size} credit-all rules to ${destination}\n`);
} else {
  process.stdout.write(sql);
}
