import adaptedLessons from "./hsbAdaptedLessons.json";
import { HSB_ADDITIONAL_LESSONS } from "./hsbAdditionalLessons";
import { HSB_HEALTH_LESSONS } from "./hsbHealthLessons";
import { HSB_REPRODUCTIVE_HEALTH_LESSONS } from "./hsbReproductiveHealthLessons";
import { HSB_DISEASE_LESSONS } from "./hsbDiseaseLessons";
import { HSB_PRACTICAL_LESSONS } from "./hsbPracticalLessons";

export const HSB_ID = "human-and-social-biology";
export const HSB_SYLLABUS = "https://www.cxc.org/wp-content/uploads/2018/11/CSEC-HUMAN-AND-SOCIAL-BIOLOGY-SYLLABUS-Updated-July-2025.pdf";
export const HSB_2028_SYLLABUS = "https://www.cxc.org/syllabus-downloads/";

export const HSB_UNITS = [
  ["cells-and-ecology", "Cells, Organisms and Ecology", "A"],
  ["nutrition", "Nutrition and Digestion", "B1"],
  ["respiration", "Breathing and Respiration", "B2"],
  ["circulation", "Blood and Circulation", "B3"],
  ["movement", "The Skeleton and Movement", "B4"],
  ["homeostasis", "Excretion and Homeostasis", "B5"],
  ["coordination", "Coordination and the Senses", "B6"],
  ["reproduction", "Human Reproduction", "B7"],
  ["heredity", "Heredity and Variation", "C"],
  ["health", "Health, Disease and Immunity", "D"],
  ["environment", "Health and the Environment", "E"],
  ["investigations", "Research, Data Skills and SBA", "SBA"],
];

export const HSB_EXAM_FORMATS = Object.freeze({
  historicalBeforeMay2011: {
    paper1: { minutes: 75, questions: 60, marks: 60 },
    paper2: { minutes: 120, availableQuestions: 14, requiredQuestions: 12, marks: 140,
      instructions: "Answer all ten questions in Section A and any two of the four questions in Section B." },
  },
  current: {
    firstSitting: "May/June 2022", lastSitting: "January 2028", syllabusUrl: HSB_SYLLABUS,
    paper1: { minutes: 75, questions: 60, marks: 60 },
    paper2: { minutes: 120, questions: 6, marks: 90, sections: [4, 2] },
    sba: { marks: 40, weighting: 20 },
    paper032: { minutes: 75, marks: 40, weighting: 20 },
    instructions: "Paper 1 has 60 multiple-choice questions. Paper 2 has four structured questions and two structured essay questions. All six are compulsory. School candidates complete the SBA where eligible. Private candidates use Paper 032, and first-time January candidates must take Paper 032.",
  },
  from2028: {
    firstSitting: "May/June 2028", syllabusUrl: HSB_2028_SYLLABUS,
    paper1: { minutes: 75, questions: 60, marks: 60, questionsPerModule: 20 },
    paper2: { minutes: 120, questions: 6, marks: 90, sections: [2, 2, 2] },
    paper032: { minutes: 75, weighting: 20 },
    modular: [
      { modules: 1, paper1Minutes: 25, paper1Questions: 20, paper2Minutes: 40, paper2Questions: 2 },
      { modules: 2, paper1Minutes: 50, paper1Questions: 40, paper2Minutes: 80, paper2Questions: 4 },
    ],
    instructions: "The regular examination covers three modules. Paper 1 has 20 questions per module, and Paper 2 has two compulsory questions per module. All candidates take the alternate Paper 032 at their first sitting. One-module and two-module sittings have shorter papers.",
  },
});

function additionalTopic(row) {
  const id = `hsb-${row.slug}`;
  return {
    id,
    unit: row.unit,
    title: row.title,
    syllabusObjectiveCodes: row.syllabusObjectiveCodes || [],
    lesson: {
      introduction: row.introduction,
      objectives: row.objectives,
      sections: row.sections,
      workedExample: { prompt: row.example[0], answer: row.example[1] },
      checks: row.checks.map(([prompt, answer]) => ({ prompt, answer })),
      flashcards: row.checks.map(([front, back], index) => ({ id: `${id}-card-${index + 1}`, front, back })),
      ...(row.sources ? { sources: row.sources } : {}),
      ...(row.interactiveModels ? { interactiveModels: row.interactiveModels } : {}),
      ...(row.interactiveDiagrams ? { interactiveDiagrams: row.interactiveDiagrams } : {}),
    },
  };
}

const lessons = [...adaptedLessons, ...HSB_ADDITIONAL_LESSONS.map(additionalTopic), ...HSB_HEALTH_LESSONS.map(additionalTopic), ...HSB_REPRODUCTIVE_HEALTH_LESSONS.map(additionalTopic), ...HSB_DISEASE_LESSONS.map(additionalTopic), ...HSB_PRACTICAL_LESSONS.map(additionalTopic)];
const unitOrder = new Map(HSB_UNITS.map(([id], index) => [id, index]));
// Teach the prerequisites before the applications, regardless of which source
// collection supplies a lesson. IDs stay unchanged so saved lesson links survive.
const teachingSequence = [
  "living-organisms-and-specialised-cells", "animal-and-plant-cells", "observing-cells-and-tissues", "selected-microbes",
  "diffusion-osmosis-active-transport", "investigating-osmosis-and-diffusion",
  "photosynthesis-energy", "testing-light-and-chlorophyll", "energy-environment",
  "nutrients-and-deficiency-diseases", "food-energy-nutrition", "teeth-structure-function",
  "human-digestion", "food-tests-and-enzyme-investigations", "villi-absorption-and-assimilation",
  "breathing-mechanism", "breathing-model-and-exercise-investigation", "gaseous-exchange", "respiration-energy", "aerobic-anaerobic",
  "smoking-gaseous-exchange", "adult-cpr-and-emergency-response",
  "need-for-transport-systems", "transport-structures-functions", "clotting-tissue-fluid-and-lymph",
  "blood-groups", "blood-pressure-and-cardiovascular-health",
  "human-skeleton", "long-bones-joints-and-muscle-types", "skeletal-muscle-movement",
  "excretion-egestion", "human-excretion-mechanisms", "kidneys-water-balance-and-feedback", "body-temperature",
  "nervous-system", "reflex-and-reaction-time-investigation", "sense-organs-functions", "mammalian-eye", "sight-defects", "mammalian-ear", "endocrine-system",
  "growth-patterns-males-females", "human-reproductive-organs", "menstrual-cycle",
  "stages-pregnancy", "prenatal-postnatal-care", "birth-control-methods",
  "family-planning-and-pregnancy-decisions", "sexually-transmitted-infections",
  "cancers-of-reproductive-organs", "human-population-control",
  "dna-genes-chromosomes-and-mitosis", "meiosis-gametes-and-sex-inheritance", "modelling-dna-chromosomes-and-cell-division",
  "chromosome-errors-and-trisomy", "monohybrid-inheritance-and-punnett-squares",
  "variation-natural-selection-and-genetic-engineering",
  "health-and-disease", "communicable-disease", "hiv-aids-and-immune-defence",
  "mosquito-borne-disease-profiles", "respiratory-diseases-and-airway-health",
  "gastrointestinal-infections-and-rehydration", "pests-vectors", "pest-control", "immunisation",
  "non-communicable-disease", "lung-and-colorectal-cancers", "effects-exercise", "drug-use",
  "personal-hygiene", "food-microorganisms", "food-contamination", "food-preservation",
  "carbon-water-cycles-and-human-impact", "water-pollution", "water-purification",
  "water-treatment-and-bacterial-testing", "sewage-waste-and-environmental-health",
  "air-pollution", "community-hygiene", "plastics",
  "planning-a-health-investigation", "field-study-and-variation-data", "tables-graphs-and-data-interpretation", "research-report-and-paper-032",
];
const lessonOrder = new Map(teachingSequence.map((slug, index) => [`hsb-${slug}`, index]));
lessons.sort((a, b) => unitOrder.get(a.unit) - unitOrder.get(b.unit) ||
  (lessonOrder.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (lessonOrder.get(b.id) ?? Number.MAX_SAFE_INTEGER));

export const HSB_TOPICS = lessons.map((row, index) => ({
  id: row.id,
  title: row.title,
  subjectId: HSB_ID,
  sectionId: `hsb-${row.unit}`,
  description: row.lesson.introduction,
  sortOrder: index,
  metadata: {
    syllabus: {
      section: row.currentSyllabusSection || HSB_UNITS.find(([id]) => id === row.unit)?.[2],
      sourceUrl: HSB_SYLLABUS,
      amendedSourceUrl: HSB_2028_SYLLABUS,
      objectives: row.lesson.objectives || [],
      objectiveCodes: row.syllabusObjectiveCodes || [],
    },
    lesson: row.lesson,
    ...(row.adaptedFrom ? { adaptedFrom: row.adaptedFrom } : {}),
  },
}));

export function hsbLocalStructure() {
  const sections = HSB_UNITS.map(([slug, title], sortOrder) => ({
    id: `hsb-${slug}`,
    title,
    subjectId: HSB_ID,
    sortOrder,
    topics: HSB_TOPICS.filter(topic => topic.sectionId === `hsb-${slug}`),
  }));
  return {
    sections, topics: HSB_TOPICS, activities: [], unassignedTopics: [],
    sectionCount: sections.length, topicCount: HSB_TOPICS.length,
  };
}
