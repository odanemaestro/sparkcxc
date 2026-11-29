import fs from "node:fs";
import path from "node:path";
import { HSB_2028_SYLLABUS, HSB_EXAM_FORMATS, HSB_TOPICS, hsbLocalStructure } from "./hsbCourse";
import figures from "./hsbArchiveFigures.json";
import coverage from "../../../tools/hsb/current-syllabus-coverage.json";
import practicalCoverage from "../../../tools/hsb/practical-coverage.json";

test("HSB teaching has a complete study path and retrieval practice in every lesson", () => {
  const structure = hsbLocalStructure();
  expect(new Set(HSB_TOPICS.map(topic => topic.id)).size).toBe(HSB_TOPICS.length);
  expect(structure.sections.every(section => section.topics.length > 0)).toBe(true);
  for (const topic of HSB_TOPICS) {
    const lesson = topic.metadata.lesson;
    expect(topic.title).not.toMatch(/^\d+\./);
    expect(lesson.introduction.length).toBeGreaterThan(60);
    expect(lesson.sections.length).toBeGreaterThan(1);
    expect(lesson.objectives.length).toBeGreaterThan(0);
    expect(lesson.workedExample.prompt).toBeTruthy();
    expect(lesson.workedExample.answer).toBeTruthy();
    expect(lesson.checks.every(check => check.prompt && check.answer)).toBe(true);
    expect(lesson.flashcards.length).toBeGreaterThan(0);
  }
});

test("HSB preserves the historical choice rules and the current and 2028 examination formats", () => {
  expect(HSB_EXAM_FORMATS.historicalBeforeMay2011.paper2).toMatchObject({
    availableQuestions: 14, requiredQuestions: 12, marks: 140,
  });
  expect(HSB_EXAM_FORMATS.current.paper2.sections).toEqual([4, 2]);
  expect(HSB_EXAM_FORMATS.from2028.paper2.sections).toEqual([2, 2, 2]);
  expect(HSB_EXAM_FORMATS.current.paper1).toMatchObject({ minutes: 75, questions: 60 });
  expect(HSB_2028_SYLLABUS).toBe("https://www.cxc.org/syllabus-downloads/");
  expect(HSB_TOPICS.every(topic => topic.metadata.syllabus.amendedSourceUrl === HSB_2028_SYLLABUS)).toBe(true);
});

test("CXC practical objectives have step-by-step lessons with safety and evidence limits", () => {
  const getText = id => JSON.stringify(HSB_TOPICS.find(topic => topic.id === `hsb-${id}`).metadata.lesson).toLowerCase();
  const cells = getText("observing-cells-and-tissues");
  const breathing = getText("breathing-model-and-exercise-investigation");
  const reflex = getText("reflex-and-reaction-time-investigation");
  const fieldwork = getText("field-study-and-variation-data");
  const chromosomeModels = getText("modelling-dna-chromosomes-and-cell-division");
  expect(HSB_TOPICS.find(topic => topic.id === "hsb-observing-cells-and-tissues").metadata.syllabus.objectiveCodes).toEqual(["A2", "A5"]);
  expect(HSB_TOPICS.find(topic => topic.id === "hsb-breathing-model-and-exercise-investigation").metadata.syllabus.objectiveCodes).toEqual(["B2.3", "B2.4"]);
  expect(HSB_TOPICS.find(topic => topic.id === "hsb-reflex-and-reaction-time-investigation").metadata.syllabus.objectiveCodes).toEqual(["B6.5"]);
  expect(HSB_TOPICS.find(topic => topic.id === "hsb-field-study-and-variation-data").metadata.syllabus.objectiveCodes).toEqual(["A12", "C8"]);
  expect(HSB_TOPICS.find(topic => topic.id === "hsb-modelling-dna-chromosomes-and-cell-division").metadata.syllabus.objectiveCodes).toEqual(["C1", "C2", "C4"]);
  for (const detail of ["teacher-prepared slide", "do not handle a damaged slide", "do not label a structure unless the image supports"]) expect(cells).toContain(detail);
  for (const detail of ["choose a seated observation role", "not a health test", "keep the counting method", "does not establish a universal recovery time"]) expect(breathing).toContain(detail);
  for (const detail of ["student's agreement", "never strike hard", "do not publish names or rank students", "does not isolate a single nerve"]) expect(reflex).toContain(detail);
  for (const detail of ["do not enter water", "students may decline", "do not collect diagnoses", "sample describes the places and times actually observed"]) expect(fieldwork).toContain(detail);
  for (const detail of ["two identical sister chromatids", "homologous chromosomes", "four haploid products", "not to scale"]) expect(chromosomeModels).toContain(detail);
});

test("historical figure crops preserve their source coordinates and local image files", () => {
  for (const sitting of Object.values(figures)) {
    for (const figure of Object.values(sitting)) {
      expect(figure.sourcePage).toBeGreaterThan(0);
      expect(figure.crop).toHaveLength(4);
      expect(figure.crop.every(value => value >= 0 && value <= 1)).toBe(true);
      expect(figure.crop[2]).toBeGreaterThan(figure.crop[0]);
      expect(figure.crop[3]).toBeGreaterThan(figure.crop[1]);
      expect(figure.width).toBeGreaterThan(0);
      expect(figure.height).toBeGreaterThan(0);
      expect(fs.statSync(path.resolve("public", figure.src)).size).toBeGreaterThan(100);
    }
  }
  expect(figures["2026-mj-p2"].skeleton.alt).not.toMatch(/humerus|pelvic girdle/);
});

test("HSB lesson text has readable scientific symbols and no question-bank authoring jargon", () => {
  for (const topic of HSB_TOPICS) {
    const text = JSON.stringify(topic.metadata.lesson);
    expect(text).not.toMatch(/Â|Ã|â|\uFFFD/);
    expect(text).not.toMatch(/\b(?:banked|question-bank|CSEC bank|bank example|bank values)\b/i);
  }
  const photosynthesis = HSB_TOPICS.find(topic => topic.id === "hsb-photosynthesis-energy");
  expect(JSON.stringify(photosynthesis.metadata.lesson)).toContain("6CO₂");
});

test("HSB teaches the syllabus cell examples with a working labelled diagram activity", () => {
  const topic = HSB_TOPICS.find(item => item.id === "hsb-living-organisms-and-specialised-cells");
  const activity = topic.metadata.lesson.interactiveDiagrams.find(item => item.id === "hsb-specialised-cells-overview");
  expect(activity.template).toBe("specialised-cells");
  expect(activity.labels.map(label => label.id)).toEqual([
    "epithelial-cell", "sperm-cell", "egg-cell", "neurone", "muscle-cell", "connective-cell",
  ]);
  expect(activity.targets).toHaveLength(activity.labels.length);
  expect(new Set(activity.targets.map(target => target.labelId)).size).toBe(activity.labels.length);
});

test("HSB digestive-system and villus diagrams cover the syllabus labels", () => {
  const digestion = HSB_TOPICS.find(item => item.id === "hsb-human-digestion").metadata.lesson;
  const digestiveSystem = digestion.interactiveDiagrams.find(item => item.template === "human-digestive-system");
  expect(digestiveSystem.labels.map(label => label.id)).toEqual(expect.arrayContaining([
    "pharynx", "oesophagus", "stomach", "liver", "gall-bladder", "pancreas", "duodenum",
    "small-intestine", "large-intestine", "rectum", "anus",
  ]));
  expect(digestiveSystem.targets.map(target => target.labelId).sort()).toEqual(digestiveSystem.labels.map(label => label.id).sort());

  const villusTopic = HSB_TOPICS.find(item => item.id === "hsb-villi-absorption-and-assimilation");
  const villus = villusTopic.metadata.lesson.interactiveDiagrams.find(item => item.template === "intestinal-villus");
  expect(villus.labels.map(label => label.id)).toEqual(expect.arrayContaining([
    "villus-epithelium", "villus-capillary", "villus-lacteal", "villus-wall", "villus-lumen",
  ]));
  expect(villus.targets.map(target => target.labelId).sort()).toEqual(villus.labels.map(label => label.id).sort());
});

test("HSB respiratory lessons cover breathing factors, vital capacity and airway structures", () => {
  const breathing = HSB_TOPICS.find(item => item.id === "hsb-breathing-mechanism").metadata.lesson;
  const text = JSON.stringify(breathing).toLowerCase();
  for (const detail of ["vital capacity", "altitude", "anxiety", "opioids", "pollution", "body mass", "air moves into the lungs"]) {
    expect(text).toContain(detail);
  }
  const diagram = breathing.interactiveDiagrams.find(item => item.template === "human-respiratory-system");
  expect(diagram.labels.map(label => label.id)).toEqual(expect.arrayContaining([
    "nasal-cavity", "pharynx", "larynx", "trachea", "bronchi", "bronchioles", "alveoli", "lungs", "ribs", "diaphragm",
  ]));
  expect(diagram.targets.map(target => target.labelId).sort()).toEqual(diagram.labels.map(label => label.id).sort());
});

test("HSB environmental-cycle notes include Caribbean land, food and health links", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-carbon-water-cycles-and-human-impact").metadata.lesson;
  expect(lesson.sources.some(source => source.url === "https://www.ipcc.ch/report/ar6/wg2/chapter/chapter-15/")).toBe(true);
  expect(JSON.stringify(lesson).toLowerCase()).toContain("food security");
  expect(JSON.stringify(lesson).toLowerCase()).toContain("land security");
});

test("HSB respiration lessons explain energy yield, fermentation and the ATP-ADP cycle", () => {
  const respiration = HSB_TOPICS.find(item => item.id === "hsb-respiration-energy").metadata.lesson;
  const anaerobic = HSB_TOPICS.find(item => item.id === "hsb-aerobic-anaerobic").metadata.lesson;
  expect(JSON.stringify(respiration)).toContain("ATP (adenosine triphosphate)");
  expect(JSON.stringify(respiration)).toContain("inorganic phosphate");
  expect(JSON.stringify(respiration)).toContain("ADP and phosphate");
  expect(JSON.stringify(anaerobic)).toContain("glucose → ethanol + carbon dioxide + energy");
  expect(JSON.stringify(anaerobic)).toContain("glucose → lactic acid + energy");
  expect(anaerobic.sections.map(section => section.title)).toContain("Bread-making and brewing");
});

test("HSB smoking notes include hookah risks and cautious cardiovascular data interpretation", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-smoking-gaseous-exchange").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  expect(text).toContain("hookah and waterpipe smoking");
  expect(text).toContain("water cools the smoke but does not make it safe");
  expect(text).toContain("blood pressure");
  expect(text).toContain("relative risk is not the same as an absolute probability");
  expect(lesson.sources.some(source => source.url === "https://www.cdc.gov/tobacco/other-tobacco-products/hookahs.html")).toBe(true);
});

test("HSB has a labelled, cautious respiratory graph-construction example", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-effects-exercise").metadata.lesson;
  const section = lesson.sections.find(item => item.title === "Graphing breathing-rate recovery");
  expect(section.paragraphs.join(" ")).toContain("illustrative practice dataset");
  expect(section.paragraphs.join(" ")).toContain("breaths per minute on the vertical axis");
  expect(section.paragraphs.join(" ")).toContain("does not prove that all people recover at the same rate");
});

test("HSB personal-hygiene notes cover D16 respectfully and safely", () => {
  const topic = HSB_TOPICS.find(item => item.id === "hsb-personal-hygiene");
  const lesson = topic.metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of [
    "social interaction more comfortable", "not a reason to ridicule or exclude", "ringworm", "circumcision",
    "not required for cleanliness", "never be forced back", "moves easily",
  ]) expect(text).toContain(detail);
  expect(lesson.sources.some(source => source.url === "https://www.nhs.uk/conditions/phimosis/")).toBe(true);
  expect(lesson.sources.some(source => source.url === "https://www.cdc.gov/ringworm/aboutemergingringworm/index.html")).toBe(true);
  const toothCare = HSB_TOPICS.find(item => item.id === "hsb-teeth-structure-function").metadata.lesson;
  expect(JSON.stringify(toothCare).toLowerCase()).toContain("dental caries");
});

test("HSB distinguishes heat preservation, sterilisation, disinfection and antisepsis", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-food-preservation").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of [
    "pasteurisation is not sterilisation", "ultra-high-temperature", "steam under pressure",
    "does not reliably destroy every bacterial spore", "disinfectant is intended for non-living",
    "antiseptic is a product formulated for use on living tissue", "never mix chlorine bleach",
  ]) expect(text).toContain(detail);
  expect(lesson.sources.some(source => source.url === "https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/introduction-methods-definition-of-terms.html")).toBe(true);
});

test("HSB explains antimicrobial medicine limits and antitoxins", () => {
  const microbes = HSB_TOPICS.find(item => item.id === "hsb-selected-microbes").metadata.lesson;
  const immunity = HSB_TOPICS.find(item => item.id === "hsb-immunisation").metadata.lesson;
  const microbeText = JSON.stringify(microbes).toLowerCase();
  const immunityText = JSON.stringify(immunity).toLowerCase();
  for (const detail of ["clotrimazole", "antifungal medicines", "antibiotic-resistant bacteria", "do not share antibiotics"]) {
    expect(microbeText).toContain(detail);
  }
  for (const detail of ["antigen", "antibody", "antitoxin", "neutralises a specific toxin", "artificial passive immunity"]) {
    expect(immunityText).toContain(detail);
  }
  expect(microbes.sources.some(source => source.url === "https://www.cdc.gov/antibiotic-use/about/")).toBe(true);
  expect(immunity.sources.some(source => source.url === "https://portugues.cdc.gov/vaccines/hcp/imz-best-practices/appendix-1-glossary.html")).toBe(true);
});

test("HSB distinguishes immunity, immunisation, vaccines and vaccination", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-immunisation").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["immunity is the ability to resist", "a vaccine is a preparation", "vaccination is giving that vaccine", "active or passive"]) {
    expect(text).toContain(detail);
  }
});

test("HSB drug-use notes cover syllabus examples and distinguish sample from prevalence", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-drug-use").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const term of [
    "methamphetamine", "ecstasy (mdma)", "medicinal cannabis", "sedatives", "painkillers",
    "dangerously slow breathing", "24 people sought help", "62.5%", "cannot be used to estimate how common drug misuse is",
    "individual", "family members", "communities",
  ]) expect(text).toContain(term);
  expect(lesson.sources.some(source => source.url === "https://www.cdc.gov/overdose-prevention/prevention/preventing-opioid-use-disorder.html")).toBe(true);
});

test("HSB disease-data objectives link display choice with cautious population comparisons", () => {
  const data = HSB_TOPICS.find(item => item.id === "hsb-tables-graphs-and-data-interpretation").metadata.lesson;
  const disease = HSB_TOPICS.find(item => item.id === "hsb-health-and-disease").metadata.lesson;
  const dataText = JSON.stringify(data).toLowerCase();
  const diseaseText = JSON.stringify(disease).toLowerCase();
  for (const detail of ["bar chart", "histogram", "line graph", "pie chart", "scatter plots", "units", "sample size"]) {
    expect(dataText).toContain(detail);
  }
  for (const detail of ["incidence", "prevalence", "rate per 1,000", "raw counts", "lost working days", "increased healthcare spending"]) {
    expect(diseaseText).toContain(detail);
  }
});

test("HSB environmental lessons define pollution and cover sources, effects and controls", () => {
  const water = HSB_TOPICS.find(item => item.id === "hsb-water-pollution").metadata.lesson;
  const air = HSB_TOPICS.find(item => item.id === "hsb-air-pollution").metadata.lesson;
  const waterText = JSON.stringify(water).toLowerCase();
  const airText = JSON.stringify(air).toLowerCase();
  for (const detail of ["pollution is an undesirable change", "a pollutant is a substance", "domestic pollutants", "heavy metals", "agricultural pollutants", "thermal pollution", "fishing, reef tourism", "treat sewage", "industrial wastewater"]) {
    expect(waterText).toContain(detail);
  }
  for (const detail of ["combustion", "renewable energy", "noise by controlling it at the source", "land pollution is reduced", "recycling"]) {
    expect(airText).toContain(detail);
  }
  expect(water.sources.some(source => source.url.includes("epa.gov"))).toBe(true);
  expect(air.sources.some(source => source.url.includes("who.int"))).toBe(true);
});

test("HSB water-cycle lesson covers the syllabus processes and starts at its labelled diagram", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-carbon-water-cycles-and-human-impact").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const process of ["evaporation", "condenses", "precipitation", "runoff", "transpiration", "respiration", "limestone", "aquifers"]) {
    expect(text).toContain(process);
  }
  expect(lesson.interactiveModels).toContainEqual(expect.objectContaining({ type: "water-uses", initialView: "cycle" }));
});

test("HSB water-treatment lessons cover household, treatment-plant and agar-test objectives safely", () => {
  const purification = HSB_TOPICS.find(item => item.id === "hsb-water-purification").metadata.lesson;
  const testing = HSB_TOPICS.find(item => item.id === "hsb-water-treatment-and-bacterial-testing").metadata.lesson;
  const text = `${JSON.stringify(purification)} ${JSON.stringify(testing)}`.toLowerCase();
  for (const detail of ["screening to remove large debris", "sedimentation", "filtration", "chlorination", "purification tablets", "bleach", "agar", "plate base is labelled", "without opening the plates", "not identify every organism"]) {
    expect(text).toContain(detail);
  }
});

test("HSB sewage and refuse notes cover sanitation systems, landfill operations and Caribbean decisions", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-sewage-waste-and-environmental-health").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of [
    "pit latrine", "high water table", "septic tank", "scum", "sludge", "drainfield",
    "activated-sludge system", "biological filter", "landfill", "liner", "leachate", "daily cover",
    "limited land", "community input", "100 kg", "40%", "not all households",
  ]) expect(text).toContain(detail);
  expect(lesson.sources.some(source => source.url === "https://www.epa.gov/septic/how-septic-systems-work")).toBe(true);
  expect(lesson.sources.some(source => source.url === "https://swmcol.co.tt/Landfills/Guanapo-Landfill")).toBe(true);
});

test("HSB solid-waste lessons cover ecological effects, recycling and human security", () => {
  const waste = HSB_TOPICS.find(item => item.id === "hsb-sewage-waste-and-environmental-health").metadata.lesson;
  const plastics = HSB_TOPICS.find(item => item.id === "hsb-plastics").metadata.lesson;
  const climate = HSB_TOPICS.find(item => item.id === "hsb-carbon-water-cycles-and-human-impact").metadata.lesson;
  const text = `${JSON.stringify(waste)} ${JSON.stringify(plastics)} ${JSON.stringify(climate)}`.toLowerCase();
  for (const detail of ["recycling centre", "sorted by material type", "biodegradable", "non-biodegradable", "block drains", "harm marine organisms", "food security", "land security", "health"]) {
    expect(text).toContain(detail);
  }
});

test("HSB represents environmental-health practice data with a stated limit", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-tables-graphs-and-data-interpretation").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["fictional practice data", "ten drains", "36 bags", "22 bags", "38.9%", "bar chart", "cannot show that the clean-up caused"])
    expect(text).toContain(detail);
});

test("HSB CPR notes include the barrier device and keep physical training distinct", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-adult-cpr-and-emergency-response").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  expect(text).toContain("disposable face shield");
  expect(text).toContain("one-way valve");
  expect(text).toContain("training manikin with a qualified instructor");
});

test("HSB circulation lessons distinguish plasma and serum and teach both pacemakers", () => {
  const transport = HSB_TOPICS.find(item => item.id === "hsb-transport-structures-functions").metadata.lesson;
  const text = JSON.stringify(transport).toLowerCase();
  expect(text).toContain("plasma and serum are different");
  expect(text).toContain("fibrinogen");
  expect(text).toContain("artificial pacemaker");
  expect(text).toContain("sinoatrial node");
  const heart = transport.interactiveDiagrams.find(item => item.template === "human-heart");
  expect(heart.labels.map(label => label.id)).toContain("sinoatrial-node");
  expect(heart.targets.map(target => target.labelId)).toEqual(expect.arrayContaining(heart.labels.map(label => label.id)));
  expect(heart.targets).toHaveLength(heart.labels.length);
});

test("HSB cardiovascular study uses careful Caribbean child-health trend interpretation", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-blood-pressure-and-cardiovascular-health").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  expect(text).toContain("8.9%");
  expect(text).toContain("under 20");
  expect(text).toContain("uncertainty interval");
  expect(text).toContain("not the percentage of children with hypertension");
  expect(text).toContain("448.85 in 1990 and 496.98 in 2021");
  expect(text).toContain("2.97 and 3.26 dalys per 100,000 people");
  expect(text).not.toContain("448.85 per 100,000");
  expect(text).toContain("trinidad and tobago");
  expect(text).toContain("51.5%");
  expect(text).toContain("modest");
  expect(text).toContain("coronary thrombosis");
  expect(text).toContain("atherosclerosis");
  expect(text).toContain("obesity can increase cardiovascular risk");
  expect(text).toContain("build a graph from a caribbean adolescent study");
  expect(text).toContain("normotensive 91.1%; prehypertensive 5.6%; hypertensive 3.3%");
  expect(lesson.sources.some(source => source.url.includes("2574254X.2020.1847632"))).toBe(true);
});

test("HSB blood-group notes cover ABO antigens, cross-matching and Rh pregnancy precautions", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-blood-groups").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["antigen a", "anti-a", "antigen b", "anti-b", "agglutination", "cross-match", "rhesus incompatibility", "anti-d immunoglobulin", "sensitised"]) {
    expect(text).toContain(detail);
  }
  expect(lesson.sources.some(source => source.url === "https://www.nhs.uk/tests-and-treatments/blood-groups/")).toBe(true);
});

test("HSB clotting lesson follows the syllabus pathway and explains haemophilia", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-clotting-tissue-fluid-and-lymph").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["platelet plug", "thromboplastin", "calcium ions", "prothrombin", "thrombin", "fibrinogen", "fibrin", "vitamin k", "haemophilia a", "factor viii", "factor ix"]) {
    expect(text).toContain(detail);
  }
  expect(text).toContain("simplified pathway");
  expect(lesson.sources.some(source => source.url === "https://medlineplus.gov/lab-tests/coagulation-factor-tests/")).toBe(true);
});

test("HSB lymph notes distinguish tissue fluid from lymph and provide a labelled route", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-clotting-tissue-fluid-and-lymph").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["arterial end", "plasma proteins", "tissue fluid", "it is called lymph", "armpits", "groin", "lymph nodes", "filter lymph", "subclavian veins"]) {
    expect(text).toContain(detail);
  }
  const diagram = lesson.interactiveDiagrams.find(item => item.template === "lymphatic-system");
  expect(diagram.labels.map(label => label.id)).toContain("lymph-node");
  expect(diagram.targets.map(target => target.labelId).sort()).toEqual(diagram.labels.map(label => label.id).sort());
  expect(lesson.sources.some(source => source.url.endsWith("21-1-anatomy-of-the-lymphatic-and-immune-systems"))).toBe(true);
});

test("HSB skeletal-system notes and diagrams meet the current bone and movement objectives", () => {
  const skeleton = HSB_TOPICS.find(item => item.id === "hsb-human-skeleton").metadata.lesson;
  const skeletonText = JSON.stringify(skeleton).toLowerCase();
  expect(skeletonText).toContain("red bone marrow produces blood cells");
  expect(skeletonText).toContain("rib cage assists breathing");

  const bone = HSB_TOPICS.find(item => item.id === "hsb-long-bones-joints-and-muscle-types").metadata.lesson;
  const boneText = JSON.stringify(bone).toLowerCase();
  for (const detail of ["medullary cavity", "compact bone", "spongy bone", "red marrow", "yellow marrow", "periosteum", "articular cartilage", "firm but flexible matrix", "poorly fitting footwear", "osteoporosis", "locomotion", "origin", "insertion", "muscle tone"]) {
    expect(boneText).toContain(detail);
  }
  const diagram = bone.interactiveDiagrams.find(item => item.template === "long-bone");
  expect(diagram.labels.map(label => label.id)).toEqual(expect.arrayContaining([
    "articular-cartilage", "spongy-bone", "compact-bone", "medullary-cavity", "periosteum", "red-marrow",
  ]));
  expect(diagram.targets.map(target => target.labelId).sort()).toEqual(diagram.labels.map(label => label.id).sort());

  const movement = HSB_TOPICS.find(item => item.id === "hsb-skeletal-muscle-movement").metadata.lesson;
  expect(JSON.stringify(movement).toLowerCase()).toContain("origin and insertion");
  expect(JSON.stringify(movement).toLowerCase()).toContain("the triceps originates on the scapula and humerus");
});

test("HSB homeostasis notes explain carbon-dioxide regulation through negative feedback", () => {
  const homeostasis = HSB_TOPICS.find(item => item.id === "hsb-kidneys-water-balance-and-feedback").metadata.lesson;
  const lessonText = JSON.stringify(homeostasis).toLowerCase();
  expect(lessonText).toContain("carbon dioxide");
  expect(lessonText).toContain("chemoreceptors");
  expect(lessonText).toContain("medulla oblongata");
  expect(lessonText).toContain("negative feedback");
  expect(homeostasis.checks.some(({ prompt }) => prompt.toLowerCase().includes("carbon dioxide"))).toBe(true);
});

test("HSB nervous-system notes cover divisions, synapses, reflexes and voluntary movement", () => {
  const nervous = HSB_TOPICS.find(item => item.id === "hsb-nervous-system").metadata.lesson;
  const lessonText = JSON.stringify(nervous).toLowerCase();
  for (const detail of ["peripheral nervous system", "cranial nerves", "spinal nerves", "autonomic nervous system", "a neurone is one nerve cell", "bundle of many axons", "irritability", "conductivity", "synapse", "chemical transmitter", "knee-jerk", "pupil reflex", "voluntary movement"]) {
    expect(lessonText).toContain(detail);
  }
});

test("HSB eye and endocrine lessons cover required structures, corrections and hormones", () => {
  const eye = HSB_TOPICS.find(item => item.id === "hsb-mammalian-eye").metadata.lesson;
  const eyeText = JSON.stringify(eye).toLowerCase();
  for (const detail of ["accommodation", "real, inverted and smaller", "ciliary muscles", "suspensory ligaments"]) {
    expect(eyeText).toContain(detail);
  }
  const eyeDiagram = eye.interactiveDiagrams.find(item => item.template === "mammalian-eye");
  expect(eyeDiagram.labels.map(label => label.text.toLowerCase())).toEqual(expect.arrayContaining([
    "cornea", "iris", "lens", "retina", "choroid", "sclera", "optic nerve", "fovea",
  ]));

  const sight = JSON.stringify(HSB_TOPICS.find(item => item.id === "hsb-sight-defects").metadata.lesson).toLowerCase();
  for (const detail of ["myopia", "hypermetropia", "concave", "convex", "astigmatism", "cataract", "glaucoma"]) {
    expect(sight).toContain(detail);
  }
  const endocrine = JSON.stringify(HSB_TOPICS.find(item => item.id === "hsb-endocrine-system").metadata.lesson).toLowerCase();
  for (const hormone of ["adh", "growth hormone", "follicle-stimulating hormone", "luteinising hormone", "thyroxine", "insulin", "glucagon", "adrenaline", "oestrogen", "progesterone", "testosterone"]) {
    expect(endocrine).toContain(hormone);
  }
});

test("HSB reproduction lessons cover gamete structure and menstrual-cycle hormones", () => {
  const organs = JSON.stringify(HSB_TOPICS.find(item => item.id === "hsb-human-reproductive-organs").metadata.lesson).toLowerCase();
  for (const detail of ["haploid nucleus", "acrosome", "midpiece", "mitochondria", "flagellum", "food-rich cytoplasm", "protective outer coverings"]) {
    expect(organs).toContain(detail);
  }
  const comparison = JSON.stringify(HSB_TOPICS.find(item => item.id === "hsb-meiosis-gametes-and-sex-inheritance").metadata.lesson).toLowerCase();
  expect(comparison).toContain("sexual and asexual reproduction");
  expect(comparison).toContain("fusion of gametes");
  const cycle = JSON.stringify(HSB_TOPICS.find(item => item.id === "hsb-menstrual-cycle").metadata.lesson).toLowerCase();
  for (const hormone of ["fsh", "lh", "oestrogen", "progesterone"]) expect(cycle).toContain(hormone);

  const pregnancy = JSON.stringify(HSB_TOPICS.find(item => item.id === "hsb-stages-pregnancy").metadata.lesson).toLowerCase();
  for (const detail of ["placenta", "umbilical cord", "amnion", "amniotic fluid", "do not mix directly", "first stage", "second stage", "third stage"]) {
    expect(pregnancy).toContain(detail);
  }
  const birthControl = JSON.stringify(HSB_TOPICS.find(item => item.id === "hsb-birth-control-methods").metadata.lesson).toLowerCase();
  for (const detail of ["barrier methods", "hormonal methods", "fertility-awareness", "surgical methods", "condoms also reduce the transmission", "do not protect against sexually transmitted infections"]) {
    expect(birthControl).toContain(detail);
  }
  const decisions = JSON.stringify(HSB_TOPICS.find(item => item.id === "hsb-family-planning-and-pregnancy-decisions").metadata.lesson).toLowerCase();
  for (const detail of ["miscarriage", "induced abortion", "ethical view", "legal rule", "voluntary", "family planning"]) {
    expect(decisions).toContain(detail);
  }
  const dataSkills = JSON.stringify(HSB_TOPICS.find(item => item.id === "hsb-tables-graphs-and-data-interpretation").metadata.lesson).toLowerCase();
  for (const detail of ["bar chart", "histogram", "line graph", "pie chart", "scatter plots", "units", "sample size"]) {
    expect(dataSkills).toContain(detail);
  }
});

test("HSB heredity lessons provide accurate interactive mitosis and meiosis sequences", () => {
  const mitosis = HSB_TOPICS.find(item => item.id === "hsb-dna-genes-chromosomes-and-mitosis").metadata.lesson;
  const mitosisText = JSON.stringify(mitosis).toLowerCase();
  for (const detail of ["chromosome", "gene", "allele", "sister chromatids", "growth", "repair", "asexual reproduction"]) {
    expect(mitosisText).toContain(detail);
  }
  const mitosisDiagram = mitosis.interactiveDiagrams.find(item => item.template === "mitosis-sequence");
  expect(mitosisDiagram.labels).toHaveLength(4);
  expect(mitosisDiagram.targets.map(target => target.labelId).sort()).toEqual(mitosisDiagram.labels.map(label => label.id).sort());

  const meiosis = HSB_TOPICS.find(item => item.id === "hsb-meiosis-gametes-and-sex-inheritance").metadata.lesson;
  const meiosisText = JSON.stringify(meiosis).toLowerCase();
  for (const detail of ["homologous chromosomes", "sister chromatids", "haploid", "variation", "halves the chromosome number", "fertilisation joins two haploid sets"]) expect(meiosisText).toContain(detail);
  const meiosisDiagram = meiosis.interactiveDiagrams.find(item => item.template === "meiosis-sequence");
  expect(meiosisDiagram.labels).toHaveLength(4);
  expect(meiosisDiagram.targets.map(target => target.labelId).sort()).toEqual(meiosisDiagram.labels.map(label => label.id).sort());

  const variation = JSON.stringify(HSB_TOPICS.find(item => item.id === "hsb-variation-natural-selection-and-genetic-engineering").metadata.lesson).toLowerCase();
  for (const detail of ["genetic variation", "conditions change", "antibiotic resistance", "population"]) expect(variation).toContain(detail);
});

test("HSB monohybrid lesson covers the syllabus traits and X-linked inheritance", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-monohybrid-inheritance-and-punnett-squares").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["dna", "rna", "chromosome", "allele", "dominant", "recessive", "homozygous", "heterozygous", "genotype", "phenotype", "albinism", "tongue rolling", "sickle-cell", "sex-linked", "haemophilia", "colour-vision", "x-linked recessive"]) {
    expect(text).toContain(detail);
  }
  expect(text).toContain("one half");
  expect(lesson.sources.some(source => source.url.includes("medlineplus.gov/genetics"))).toBe(true);
});

test("HSB explains the usual human sex-chromosome cross with appropriate limits", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-meiosis-gametes-and-sex-inheritance").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["xx", "xy", "eggs carrying x", "sperm carrying x or y", "approximately equal probability", "sex development", "variations exist"]) {
    expect(text).toContain(detail);
  }
});

test("HSB variation lesson balances genetic-engineering examples and evaluation", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-variation-natural-selection-and-genetic-engineering").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["recombinant dna", "bacteria or yeast", "human insulin", "collected and purified", "engineered crops", "biodiversity", "specific product", "community"]) {
    expect(text).toContain(detail);
  }
  expect(lesson.sources.some(source => source.url === "https://www.genome.gov/genetics-glossary/Recombinant-DNA-Technology")).toBe(true);
});

test("HSB teaches students to represent heredity and variation data", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-tables-graphs-and-data-interpretation").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["tongue rolling", "frequency table", "bar chart", "finger lengths", "histogram", "describes that class only"]) {
    expect(text).toContain(detail);
  }
});

test("HSB health lesson defines health and covers syllabus disease classes and evidence", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-health-and-disease").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["physical, mental and social well-being", "communicable disease", "chronic conditions", "degenerative", "nutritional-deficiency", "inherited disorders", "observable or measurable", "experienced and reported"]) {
    expect(text).toContain(detail);
  }
  expect(lesson.sources.some(source => source.url === "https://www.who.int/about/governance/constitution/")).toBe(true);
});

test("HSB respiratory lesson distinguishes asthma, influenza and bronchitis", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-respiratory-diseases-and-airway-health").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["inflammation", "airway muscle", "mucus", "influenza viruses", "vaccination", "acute bronchitis", "most acute cases are viral", "antibiotics", "prevention"]) {
    expect(text).toContain(detail);
  }
  expect(lesson.sources.some(source => source.url.includes("who.int/news-room/fact-sheets/detail/asthma"))).toBe(true);
});

test("HSB gastrointestinal lesson traces cholera transmission and dehydration control", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-gastrointestinal-infections-and-rehydration").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["faecal–oral", "vibrio cholerae", "watery diarrhoea", "dehydration", "oral rehydration solution", "electrolytes", "safe drinking-water", "sewage disposal", "does not identify one particular pathogen"]) {
    expect(text).toContain(detail);
  }
});

test("HSB STI lesson covers the syllabus infections without stigma or unsupported diagnosis", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-sexually-transmitted-infections").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["gonorrhoea", "syphilis", "genital herpes", "bacteria cause", "viruses cause", "symptomless", "testing matters", "antibiotics do not cure viral infections", "non-judgmental language", "stigma"]) {
    expect(text).toContain(detail);
  }
  expect(lesson.sources.some(source => source.url.includes("who.int/news-room/fact-sheets/detail/sexually-transmitted-infections"))).toBe(true);
});

test("HSB HIV lesson covers transmission, immune effects, prevention and treatment", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-hiv-aids-and-immune-defence").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["cd4 t lymphocytes", "opportunistic infection", "sexual exposure", "contaminated injection equipment", "not transmitted by hugging", "antiretroviral therapy", "viral replication", "side effects", "resistance", "discrimination"]) {
    expect(text).toContain(detail);
  }
});

test("HSB distinguishes STI pregnancy effects and transmission routes to the baby", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-sexually-transmitted-infections").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["cross the placenta", "congenital syphilis", "during birth", "newborn", "antenatal testing", "infection-specific care", "not describe every sti as crossing the placenta"]) {
    expect(text).toContain(detail);
  }
  expect(lesson.sources.some(source => source.url === "https://www.cdc.gov/sti/about/about-stis-and-pregnancy.html")).toBe(true);
});

test("HSB chronic-disease lessons cover diabetes types, obesity, hypertension and heart disease", () => {
  const ncd = HSB_TOPICS.find(item => item.id === "hsb-non-communicable-disease").metadata.lesson;
  const cardiovascular = HSB_TOPICS.find(item => item.id === "hsb-blood-pressure-and-cardiovascular-health").metadata.lesson;
  const nutrition = HSB_TOPICS.find(item => item.id === "hsb-nutrients-and-deficiency-diseases").metadata.lesson;
  const text = `${JSON.stringify(ncd)} ${JSON.stringify(cardiovascular)} ${JSON.stringify(nutrition)}`.toLowerCase();
  for (const detail of ["type 1 diabetes", "type 2 diabetes", "insulin", "obesity", "secondary hypertension", "identifiable underlying condition", "coronary thrombosis", "heart attack", "diet", "physical activity"]) {
    expect(text).toContain(detail);
  }
  expect(ncd.sources.some(source => source.url.includes("who.int/news-room/fact-sheets/detail/diabetes"))).toBe(true);
});

test("HSB cancer lessons distinguish risk, symptoms, screening, diagnosis and care", () => {
  const reproductive = HSB_TOPICS.find(item => item.id === "hsb-cancers-of-reproductive-organs").metadata.lesson;
  const other = HSB_TOPICS.find(item => item.id === "hsb-lung-and-colorectal-cancers").metadata.lesson;
  const text = `${JSON.stringify(reproductive)} ${JSON.stringify(other)}`.toLowerCase();
  for (const detail of ["cervix", "breast cancer", "ovarian cancer", "uterine cancer", "prostate cancer", "lung cancer", "colorectal cancers", "screening", "diagnostic assessment", "risk factor increases the chance", "tobacco smoking", "persistent infection with high-risk hpv"]) {
    expect(text).toContain(detail);
  }
  expect(reproductive.sources.some(source => source.url.includes("cancer.gov"))).toBe(true);
  expect(other.sources.some(source => source.url.includes("cancer.gov"))).toBe(true);
});

test("HSB explains disease patterns and compares population impacts fairly", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-health-and-disease").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["endemic", "epidemic", "pandemic", "normally expected", "raw counts", "rate per 1,000", "incidence", "prevalence", "tourism", "income may fall"]) {
    expect(text).toContain(detail);
  }
  expect(lesson.sources.some(source => source.url.includes("cdc.gov/training-publichealth101"))).toBe(true);
});

test("HSB vector lesson compares mosquito and housefly stages with a working study model", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-pests-vectors").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["complete metamorphosis", "egg → larva → pupa → adult", "mosquito larvae and pupae develop in water", "housefly eggs", "maggot feeds", "nonfeeding pupa", "animal waste", "mechanically", "uncovered food"]) {
    expect(text).toContain(detail);
  }
  expect(lesson.interactiveModels.some(model => model.type === "pest-control" && model.id === "hsb-pest-life-cycles")).toBe(true);
  expect(lesson.sources.some(source => source.url.includes("cdc_7671_DS1.pdf"))).toBe(true);
});

test("HSB mosquito-borne profiles distinguish malaria and dengue and cover control", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-mosquito-borne-disease-profiles").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["four major virus types", "aedes mosquitoes", "plasmodium parasites", "female anopheles", "severe dengue", "bleeding risk", "zika", "pregnancy", "chikungunya", "joint pain", "empty and scrub", "day-biting aedes"]) {
    expect(text).toContain(detail);
  }
  expect(lesson.sources.some(source => source.url.includes("who.int/news-room/fact-sheets/detail/malaria"))).toBe(true);
});

test("HSB vector control lesson targets mosquito stages and limits environmental harm", () => {
  const lesson = HSB_TOPICS.find(item => item.id === "hsb-pest-control").metadata.lesson;
  const text = JSON.stringify(lesson).toLowerCase();
  for (const detail of ["source reduction", "emptying containers", "covering stored water", "larvicide", "window screens", "resistance", "non-target organisms", "should not be interpreted as advice", "sanitation"]){
    expect(text).toContain(detail);
  }
});

test("HSB nutrition notes teach BMI limits and link to checked health data", () => {
  const topic = HSB_TOPICS.find(item => item.id === "hsb-nutrition-status-bmi-and-data");
  const lesson = topic.metadata.lesson;
  expect(lesson.objectives).toContain("Calculate and interpret adult BMI and explain the limits of BMI and waist measurements");
  expect(lesson.workedExample.answer).toContain("70 ÷ (1.75 × 1.75)");
  expect(lesson.sources.some(source => source.url === "https://data.who.int/countries/308")).toBe(true);
  expect(lesson.sections.map(section => section.title)).toContain("Read nutrition tables, charts and trends");
});

test("the current syllabus review plan accounts for every objective and links to real lessons", () => {
  const range = (prefix, count) => Array.from({ length: count }, (_, index) => `${prefix}${index + 1}`);
  const expected = [
    ...range("A", 13),
    ...[27, 12, 14, 12, 10, 15, 11].flatMap((count, index) => range(`B${index + 1}.`, count)),
    ...range("C", 13), ...range("D", 24), ...range("E", 22),
  ];
  const mapped = coverage.groups.flatMap(group => group.objectiveCodes);
  expect(mapped).toHaveLength(173);
  expect(new Set(mapped).size).toBe(173);
  expect([...mapped].sort()).toEqual(expected.sort());
  const topics = new Set(HSB_TOPICS.map(topic => topic.id));
  for (const group of coverage.groups) {
    expect(group.lessonIds.length).toBeGreaterThan(0);
    expect(group.lessonIds.every(id => topics.has(id))).toBe(true);
  }
});

test("every CXC Appendix II practical activity has a reviewed lesson and explicit classroom caveat", () => {
  expect(practicalCoverage.reviewState).toBe("course-content-reviewed; classroom-execution-pending");
  expect(practicalCoverage.activities).toHaveLength(14);
  for (const activity of practicalCoverage.activities) {
    expect(activity.reviewState).toBe("content-reviewed");
    expect(activity.safetyOrScope.length).toBeGreaterThan(20);
    expect(HSB_TOPICS.some(topic => topic.id === activity.lessonId)).toBe(true);
  }
});
