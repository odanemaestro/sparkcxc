import paper1 from "./data/spark-phy-p01-practice-1.json";
import paper2 from "./data/spark-phy-p01-practice-2.json";
import paper3 from "./data/spark-phy-p01-practice-3.json";
import paper4 from "./data/spark-phy-p01-practice-4.json";
import paper5 from "./data/spark-phy-p01-practice-5.json";
import paper6 from "./data/spark-phy-p01-practice-6.json";
import paper7 from "./data/spark-phy-p01-practice-7.json";
import paper8 from "./data/spark-phy-p01-practice-8.json";
import paper9 from "./data/spark-phy-p01-practice-9.json";
import paper10 from "./data/spark-phy-p01-practice-10.json";
import paper11 from "./data/spark-phy-p01-practice-11.json";
import paper12 from "./data/spark-phy-p01-practice-12.json";
import paper13 from "./data/spark-phy-p01-practice-13.json";
import paper14 from "./data/spark-phy-p01-practice-14.json";
import paper15 from "./data/spark-phy-p01-practice-15.json";

import { PHYSICS_PAPER1_DURATION_MINUTES, PHYSICS_PAPER1_MARKS } from "./physicsPaper1Runtime";

// The full bank remains available to content validators. The simulator imports only the runtime.
export {
  PHYSICS_PAPER1_BANK_VERSION, PHYSICS_PAPER1_MARKS, PHYSICS_PAPER1_DURATION_MINUTES,
  PHYSICS_PAPER1_ACTIVE_KEY_PREFIX, PHYSICS_PAPER1_RESULTS_KEY_PREFIX,
  physicsPaper1PaperNumber, physicsPaper1PaperLetter, physicsPaper1PaperName, gradePhysicsPaper1,
  readPhysicsPaper1Active, savePhysicsPaper1Active, readPhysicsPaper1Results, savePhysicsPaper1Result,
} from "./physicsPaper1Runtime";

export const PHYSICS_PAPER1_PAPERS = Object.freeze([paper1, paper2, paper3, paper4, paper5, paper6, paper7, paper8, paper9, paper10, paper11, paper12, paper13, paper14, paper15]);

export function getPhysicsPaper1Paper(paperId) {
  return PHYSICS_PAPER1_PAPERS.find(paper => paper.bank_id === paperId) || null;
}

export function physicsPaper1AnswerKey(paper) {
  return Object.fromEntries((paper?.items || []).map(item => [item.item_id, item.answer]));
}

export function validatePhysicsPaper1Paper(paper) {
  const errors = [];
  if (!paper || typeof paper !== "object") return ["Paper is missing."];
  if (paper.subject !== "Physics") errors.push("Subject must be Physics.");
  if (paper.duration_minutes !== PHYSICS_PAPER1_DURATION_MINUTES) errors.push("Duration must be 75 minutes.");
  if (paper.item_count !== PHYSICS_PAPER1_MARKS) errors.push("Paper must contain 60 items.");
  if ((paper.items || []).length !== PHYSICS_PAPER1_MARKS) errors.push("Paper must contain 60 items.");

  const expectedSpread = { A: 17, B: 8, C: 9, D: 19, E: 7 };
  const spread = {};
  const ids = new Set();
  let kc = 0;
  let uk = 0;
  let figureCount = 0;
  for (const [index, item] of (paper.items || []).entries()) {
    if (item.position !== index + 1) errors.push(`Item position ${item.position} is out of sequence.`);
    if (!item.item_id || ids.has(item.item_id)) errors.push(`Duplicate or missing item id at position ${item.position}.`);
    ids.add(item.item_id);
    spread[item.section] = (spread[item.section] || 0) + 1;
    if (item.profile === "KC") kc += 1;
    if (item.profile === "UK") uk += 1;
    const options = item.options || [];
    if (options.length !== 4 || options.map(option => option.key).join("") !== "ABCD") errors.push(`Item ${item.position} must have A to D options.`);
    const correct = options.filter(option => option.is_correct);
    if (correct.length !== 1 || correct[0]?.key !== item.answer) errors.push(`Item ${item.position} answer key does not match its marked option.`);
    if (paper.answer_key?.[String(item.position)] !== item.answer) errors.push(`Item ${item.position} does not match the paper answer key.`);
    if (!item.solution?.steps?.length || item.solution.answer_line !== correct[0]?.text) errors.push(`Item ${item.position} has an incomplete solution.`);
    for (const option of options.filter(option => !option.is_correct)) if (!option.misconception?.label) errors.push(`Item ${item.position}${option.key} is missing misconception feedback.`);
    if (item.stimulus?.svg) {
      figureCount += 1;
      if (/\bid\s*=\s*["']/i.test(item.stimulus.svg)) errors.push(`Item ${item.position} figure contains an SVG id.`);
      if (/marker-(start|mid|end)\s*=/i.test(item.stimulus.svg)) errors.push(`Item ${item.position} figure contains an SVG marker.`);
      if (!/currentColor/.test(item.stimulus.svg)) errors.push(`Item ${item.position} figure does not inherit currentColor.`);
      if (!item.stimulus.alt) errors.push(`Item ${item.position} figure is missing alt text.`);
    }
  }
  for (const [section, expected] of Object.entries(expectedSpread)) if ((spread[section] || 0) !== expected) errors.push(`Section ${section} has ${spread[section] || 0} items, expected ${expected}.`);
  if (kc !== 50 || uk !== 10) errors.push(`Profile split is KC ${kc}, UK ${uk}, expected KC 50, UK 10.`);
  if (figureCount < 8) errors.push(`Paper has ${figureCount} diagram items, expected at least 8.`);
  return errors;
}

export function validatePhysicsPaper1Bank(papers = PHYSICS_PAPER1_PAPERS) {
  const errors = papers.flatMap(paper => validatePhysicsPaper1Paper(paper).map(error => `${paper.bank_id}: ${error}`));
  const stems = new Map();
  for (const paper of papers) for (const item of paper.items || []) {
    const key = String(item.stem || "").trim().toLowerCase().replace(/\s+/g, " ");
    stems.set(key, [...(stems.get(key) || []), `${paper.bank_id}#${item.position}`]);
  }
  for (const [stem, refs] of stems) if (stem && refs.length > 1) errors.push(`Repeated stem across papers: ${refs.join(", ")}.`);
  return errors;
}
