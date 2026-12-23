export const PHYSICS_PAPER1_BANK_VERSION = 4;
export const PHYSICS_PAPER1_DURATION_MINUTES = 75;
export const PHYSICS_PAPER1_MARKS = 60;
export const PHYSICS_PAPER1_ACTIVE_KEY_PREFIX = "spark-physics-paper1-active-v1";
export const PHYSICS_PAPER1_RESULTS_KEY_PREFIX = "spark-physics-paper1-results-v1";

const paperLoaders = [
  () => import("./data/spark-phy-p01-practice-1.json"),
  () => import("./data/spark-phy-p01-practice-2.json"),
  () => import("./data/spark-phy-p01-practice-3.json"),
  () => import("./data/spark-phy-p01-practice-4.json"),
  () => import("./data/spark-phy-p01-practice-5.json"),
  () => import("./data/spark-phy-p01-practice-6.json"),
  () => import("./data/spark-phy-p01-practice-7.json"),
  () => import("./data/spark-phy-p01-practice-8.json"),
  () => import("./data/spark-phy-p01-practice-9.json"),
  () => import("./data/spark-phy-p01-practice-10.json"),
  () => import("./data/spark-phy-p01-practice-11.json"),
  () => import("./data/spark-phy-p01-practice-12.json"),
  () => import("./data/spark-phy-p01-practice-13.json"),
  () => import("./data/spark-phy-p01-practice-14.json"),
  () => import("./data/spark-phy-p01-practice-15.json"),
];

export const PHYSICS_PAPER1_OPTIONS = Object.freeze(paperLoaders.map((_, index) => ({
  bank_id: `spark-phy-p01-practice-${index + 1}`,
  number: index + 1,
})));
const optionsById = new Map(PHYSICS_PAPER1_OPTIONS.map(option => [option.bank_id, option]));

export function physicsPaper1PaperNumber(paperOrId) {
  const bankId = typeof paperOrId === "string" ? paperOrId : paperOrId?.bank_id;
  const match = String(bankId || "").match(/practice-(\d+)$/i);
  return match ? Number(match[1]) : null;
}

export function physicsPaper1PaperLetter(paperOrNumber) {
  const number = typeof paperOrNumber === "number" ? paperOrNumber : physicsPaper1PaperNumber(paperOrNumber);
  return Number.isInteger(number) && number >= 1 && number <= 26 ? String.fromCharCode(64 + number) : "";
}

export function physicsPaper1PaperName(paperOrNumber) {
  const letter = physicsPaper1PaperLetter(paperOrNumber);
  return letter ? `Practice Paper ${letter}` : "Practice Paper";
}

export async function loadPhysicsPaper1Paper(paperId) {
  const option = optionsById.get(paperId);
  if (!option) return null;
  const { default: paper } = await paperLoaders[option.number - 1]();
  return paper?.bank_id === paperId && paper.items?.length === PHYSICS_PAPER1_MARKS ? paper : null;
}

export function gradePhysicsPaper1(paper, answers = {}) {
  const items = (paper?.items || []).map(item => {
    const selected = String(answers[item.item_id] || "").trim().toUpperCase();
    const correct = selected === item.answer;
    return { item, selected, correct, answered: Boolean(selected) };
  });
  const score = items.filter(row => row.correct).length;
  const answeredCount = items.filter(row => row.answered).length;
  const of = items.length;
  const sections = ["A", "B", "C", "D", "E"].map(section => {
    const rows = items.filter(row => row.item.section === section);
    const earned = rows.filter(row => row.correct).length;
    return { section, sectionName: rows[0]?.item?.section_name || section, earned, of: rows.length, percent: rows.length ? Math.round(earned / rows.length * 100) : 0 };
  });
  return { score, of, percent: of ? Math.round(score / of * 100) : 0, answeredCount, unansweredCount: Math.max(0, of - answeredCount), items, sections };
}

function userStorageKey(prefix, userId) {
  return `${prefix}:${String(userId || "guest")}`;
}

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function readPhysicsPaper1Active(userId) {
  const saved = readJson(userStorageKey(PHYSICS_PAPER1_ACTIVE_KEY_PREFIX, userId), null);
  if (!optionsById.has(saved?.paperId) || !["instructions", "exam", "review"].includes(saved.phase)) return null;
  const { paperId, phase } = saved;
  if (phase === "instructions") return { paperId, phase, currentIndex: 0, answers: {}, flags: {} };
  if (phase === "exam" && (!Number.isFinite(saved.endsAt) || saved.endsAt <= 0 || saved.resultId)) return null;

  const currentIndex = Number.isInteger(saved.currentIndex) && saved.currentIndex >= 0 && saved.currentIndex < PHYSICS_PAPER1_MARKS
    ? saved.currentIndex : 0;
  const answers = {};
  const flags = {};
  for (let n = 1; n <= PHYSICS_PAPER1_MARKS; n++) {
    const id = `${paperId}-${String(n).padStart(3, "0")}`;
    const answer = saved.answers?.[id];
    if (["A", "B", "C", "D"].includes(answer)) answers[id] = answer;
    if (saved.flags?.[id] === true) flags[id] = true;
  }
  return { ...saved, currentIndex, answers, flags };
}

export function savePhysicsPaper1Active(userId, value) {
  if (typeof window === "undefined" || !window.localStorage) return;
  const key = userStorageKey(PHYSICS_PAPER1_ACTIVE_KEY_PREFIX, userId);
  if (value == null) window.localStorage.removeItem(key);
  else window.localStorage.setItem(key, JSON.stringify(value));
}

export function readPhysicsPaper1Results(userId) {
  const rows = readJson(userStorageKey(PHYSICS_PAPER1_RESULTS_KEY_PREFIX, userId), []);
  return Array.isArray(rows) ? rows.filter(row => row?.id && Number.isFinite(row.score) && Number.isFinite(row.percent)) : [];
}

export function savePhysicsPaper1Result(userId, result) {
  if (typeof window === "undefined" || !window.localStorage || !result) return [];
  const key = userStorageKey(PHYSICS_PAPER1_RESULTS_KEY_PREFIX, userId);
  const previous = readPhysicsPaper1Results(userId).filter(row => row?.id !== result.id);
  const next = [result, ...previous].slice(0, 20);
  window.localStorage.setItem(key, JSON.stringify(next));
  return next;
}
