// SPARK's source-specific marking key for January 2022 Paper 2. It is not an
// official CXC scheme and does not authorize final score publication.
const rows = [
  ["q1-p1", ["States one similarity: both treatments use microorganisms to break down organic sewage matter.", "States a distinct similarity such as aeration/oxygen or reduction of organic load."]],
  ["q1-p2", ["Names one improper domestic-waste disposal method.", "Names a distinct second method."]],
  ["q1-p3", ["States one negative effect of improper waste disposal.", "States a distinct second effect."]],
  ["q1-p4", ["States that all listed materials are discarded solid waste/trash."]],
  ["q1-p5", ["Identifies one biodegradable item from the table.", "Identifies a distinct second biodegradable item."]],
  ["q1-p6", ["Identifies one non-biodegradable or highly persistent item from the table.", "Identifies a distinct second item."]],
  ["q1-p7", ["States that landfill service life cannot be calculated from degradation time alone; capacity, loading and management are not provided."]],
  ["q1-p8", ["Suggests one feasible way to reduce waste sent to landfill.", "Suggests a distinct second strategy.", "Suggests a distinct third strategy."]],
  ["q2-p1", ["States that a human sperm cell has 23 chromosomes."]],
  ["q2-p2", ["States that a typical human pancreatic body cell has 46 chromosomes."]],
  ["q2-p3", ["Orders the mitosis figures IV, I, III, II (prophase, metaphase, anaphase, telophase).", "Uses the printed roman numerals in the correct complete sequence."]],
  ["q2-p4", ["States one correct contrast between mitosis and meiosis.", "Explains the contrast using chromosome number, division count or daughter-cell outcomes."]],
  ["q2-p5", ["Explains how an enlarged cancerous prostate can compress the urethra or disrupt seminal-fluid/ejaculatory function.", "Links the anatomical change to reduced sperm delivery or sexual function.", "Recognizes that fertility effects vary and are not inevitable for every patient.", "Completes a valid causal link to reduced chance of conception."]],
  ["q2-p6", ["Explains that blocked tubes prevent sperm and ovum from meeting and/or prevent the fertilized ovum from reaching the uterus.", "Links the blockage to reduced conception/pregnancy likelihood.", "Describes the normal site/path of fertilisation as relevant."]],
  ["q2-p7", ["Names one plausible cause of female infertility.", "Names a distinct second cause."]],
  ["q3-p1", ["Identifies Tooth A as a molar.", "States that molars crush/grind food."]],
  ["q3-p2", ["Identifies Tooth B as a canine.", "States that canines tear/puncture food."]],
  ["q3-p3", ["Completes the equation with sugars/fermentable carbohydrate from food."]],
  ["q3-p4", ["Completes the equation with tooth decay/demineralisation/cavity formation."]],
  ["q3-p5", ["Identifies Tooth Y as the more likely painful tooth from the figure.", "States that its decay extends deeper toward/into the pulp.", "Gives a second figure-based reason, such as pulp/root involvement or larger lesion."]],
  ["q3-p6", ["Identifies Marie as more likely to develop cavities.", "Explains the link between frequent sugary snacks, bacterial acid production and enamel damage."]],
  ["q3-p7", ["Explains one cavity-prevention practice, such as twice-daily fluoride brushing or limiting frequent sugary snacks.", "Explains a distinct second practice, such as interdental cleaning or dental checks.", "Links the practices to reduced plaque/acid exposure.", "Adds a valid preventive detail."]],
  ["q4-p1", ["Names one material reactant other than solar energy.", "Names one product of photosynthesis."]],
  ["q4-p2", ["Names chlorophyll as the light-trapping pigment.", "Identifies the chloroplast as the organelle where photosynthesis occurs."]],
  ["q4-p3", ["States one relevant transport process, such as water/mineral uptake, carbon-dioxide diffusion or phloem transport.", "States a distinct second process."]],
  ["q4-p4", ["Predicts that green Leaf B will test positive for starch.", "Predicts that the green regions in Leaf C will also test positive, assuming suitable exposure/controls."]],
  ["q4-p5", ["Explains that chlorophyll in green leaf regions absorbs light for photosynthesis.", "Links photosynthesis to glucose production and its conversion to starch."]],
  ["q4-p6", ["Explains one distinct way the described land clearing/burning changes carbon storage or atmospheric carbon.", "Explains a second distinct activity-to-carbon-cycle link.", "Explains a third link, such as reduced tree uptake, fuel combustion or carbon stored in lumber."]],
  ["q4-p7", ["Explains that nitrogen-fixing bacteria convert atmospheric nitrogen into plant-usable compounds.", "Links available nitrogen to amino acids/proteins, nucleic acids or crop growth."]],
  ["q5-p1", ["Defines antibody as a specific immune protein made by B/plasma cells.", "Explains that it binds a matching antigen and helps neutralize/mark it."]],
  ["q5-p2", ["Defines antigen as a molecule/feature recognized by the immune system.", "Explains that it can trigger a specific immune response."]],
  ["q5-p3", ["Names one valid method of controlling microorganism growth.", "Names a distinct second method."]],
  ["q5-p4", ["Identifies the mosquito egg/larval stage in accessible standing water as easiest to control.", "Explains that the stage is concentrated/immobile and can be targeted by safely removing or covering breeding water.", "Explains why this prevents development into dispersing adults."]],
  ["q5-p5", ["Explains that vector control reduces transmission of multiple pathogens carried by flies/mosquitoes.", "Links this to reduced exposure or breeding, while recognizing pathogens can also have other reservoirs/routes.", "Gives a second valid reason for community-wide vector control."]],
  ["q5-p6", ["Recommends one practical post-rain action that removes/blocks breeding sites.", "Recommends a distinct second action.", "Recommends a distinct third action."]],
  ["q6-p1", ["States one correct artery/vein structural or directional difference.", "Explains a relevant consequence, such as valves in many veins or thicker elastic arterial walls."]],
  ["q6-p2", ["Explains that the right heart pumps deoxygenated blood to the lungs.", "Explains that blood returns oxygenated to the left side.", "Explains that the left heart pumps blood to the body.", "Explains how valves maintain one-way flow or the two circuits form a double pump."]],
  ["q6-p3", ["Explains how excess energy from frequent energy-dense food can promote weight gain/obesity.", "Links obesity to increased cardiovascular risk.", "Explains one plausible saturated-fat/sodium pathway to heart disease or hypertension.", "Explains a second distinct nutritional mechanism.", "Recognizes that the country comparison does not prove CFC alone caused disease.", "Provides a coherent chain from excess intake to an obesity/heart-disease outcome."]],
  ["q6-p4", ["Recommends one government action that can reduce heart-disease risk.", "Recommends a distinct second action.", "Recommends a distinct third action and links actions to risk reduction."]],
];

export const HSB_2022_JAN_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "073e029569df1ebfd854688f74db8f09ec0ce039fbd388ea857554b5df605ba3";

export function createHsb2022JanP2AuthoredScheme(paper) {
  return Object.freeze({
    id: "HSB-P2-2022-JAN-SPARK-AUTHORED",
    paperId: paper.id,
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    sourceSha256,
    scorePublicationApproved: false,
    questions: Object.freeze(paper.questions.map((question, qi) => Object.freeze({
      number: qi + 1,
      parts: Object.freeze(question.parts.map((part, pi) => {
        const criteria = HSB_2022_JAN_P2_MARKING_CRITERIA[`q${qi + 1}-p${pi + 1}`] || [];
        return Object.freeze({
          id: part.id,
          marks: part.marks,
          modelAnswer: part.guidance,
          criteria: Object.freeze(criteria.map(item => Object.freeze({ marks: 1, rule: item, authoredBySpark: true, sourceSchemeVerified: false }))),
        });
      })),
    }))),
  });
}

export function verifyHsb2022JanP2AuthoredScheme(paper, scheme = createHsb2022JanP2AuthoredScheme(paper)) {
  const issues = [];
  const parts = scheme.questions?.flatMap(question => question.parts || []) || [];
  const sourceParts = paper?.questions.flatMap(question => question.parts) || [];
  if (!paper || paper.id !== "hsb-2022-jan-p2" || scheme.paperId !== paper.id || scheme.sourceSha256 !== sourceSha256) issues.push("Source identity mismatch.");
  if (parts.length !== 39 || sourceParts.length !== 39 || scheme.questions?.length !== 6) issues.push("Expected all six questions and 39 source parts.");
  for (const part of parts) {
    const source = sourceParts.find(candidate => candidate.id === part.id);
    if (!source || part.marks !== source.marks || part.criteria.length !== part.marks || part.criteria.reduce((sum, criterion) => sum + criterion.marks, 0) !== part.marks) issues.push(`Invalid or incomplete criteria for ${part.id}.`);
    if (!part.modelAnswer?.trim() || part.criteria.some(criterion => !criterion.rule || criterion.authoredBySpark !== true || criterion.sourceSchemeVerified !== false)) issues.push(`Incomplete or misattributed key for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || scheme.suppliedCxcExaminerScheme !== false || scheme.scorePublicationApproved !== false) issues.push("Incorrect paper total or unsafe scoring approval.");
  return { valid: issues.length === 0, issues, questionCount: scheme.questions?.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
