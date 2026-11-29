// SPARK's internal source-specific key for January 2024 Paper 2. It is not an
// official CXC scheme and does not authorize publication of written scores.
const rows = [
  ["q1-p1", ["Names a valid eye condition other than myopia or hyperopia.", "Describes the relevant change or disease process accurately.", "Links the development of that process to the named condition."]],
  ["q1-p2", ["States an appropriate treatment matched to the named eye condition."]],
  ["q1-p3", ["Selects the figure in which the rays focus on the retina."]],
  ["q1-p4", ["Identifies accommodation as the focusing process."]],
  ["q1-p5", ["Describes the ciliary muscle change for the viewing distance shown.", "Describes the corresponding change in suspensory ligaments.", "Describes the resulting change in lens thickness/curvature and focusing power."]],
  ["q1-p6", ["Identifies males as having the higher plotted deaths in the age/disease comparisons.", "Suggests one plausible biological, behavioural or access-related reason as a hypothesis; the graph alone does not prove the cause."]],
  ["q1-p7", ["States one accurate trend across age groups or disease categories.", "States a distinct second trend supported by the graph."]],
  ["q1-p8", ["States one recognized risk factor common to diabetes and hypertension, excluding age and sex.", "States a distinct second risk factor."]],
  ["q2-p1", ["Defines passive transport as movement down a concentration/electrochemical gradient.", "States that it does not require cellular energy input."]],
  ["q2-p2", ["Names one valid active-transport process in the human body.", "Names a distinct second process."]],
  ["q2-p3", ["Defines plasma as the liquid component of blood containing dissolved substances/cells.", "Distinguishes serum as fluid after clotting, with most clotting factors removed or used."]],
  ["q2-p4", ["Explains that high blood-solute concentration lowers blood water potential and draws water from tissue toward capillaries by osmosis.", "Connects the direction of water movement to the scenario while recognizing that capillary pressure and body regulation also affect movement."]],
  ["q2-p5", ["Identifies hypertension as the likely intended condition; accept another medically defensible condition when supported by the scenario and a coherent explanation."]],
  ["q2-p6", ["Explains how increased circulating fluid volume can raise blood pressure.", "Links raised pressure to greater workload/risk for the heart or another valid consequence."]],
  ["q2-p7", ["Explains one role of platelets in reducing bleeding at the wound.", "Explains one role of phagocytes/white cells in engulfing pathogens.", "Explains one role of lymphocytes/antibodies in a targeted immune response.", "Links the coordinated blood response to lowering infection risk without claiming infection is impossible."]],
  ["q3-p1", ["Defines photosynthesis as using light energy to make glucose/organic food from carbon dioxide and water.", "States that oxygen is released or gives another essential feature of the process."]],
  ["q3-p2", ["Writes carbon dioxide and water as reactants.", "Writes glucose and oxygen as products, with a chemically correct balanced equation or equivalent accepted form."]],
  ["q3-p3", ["Identifies the chloroplast as the site of photosynthesis in plant cells."]],
  ["q3-p4", ["Names chlorophyll as the light-absorbing pigment."]],
  ["q3-p5", ["Outlines one distinct way plant loss can harm humans, such as reducing food/materials or livelihoods.", "Explains a plausible link between that plant loss and the human effect.", "Outlines a second distinct human effect.", "Explains the second link."]],
  ["q3-p6", ["Names one human activity that adds carbon dioxide or reduces its uptake.", "Explains the relevant combustion/release or reduced-uptake mechanism."]],
  ["q3-p7", ["States one plausible effect of global warming.", "States a distinct second effect.", "States a distinct third effect."]],
  ["q4-p1", ["Defines a pollutant as a substance or form of energy that causes harmful environmental change.", "Includes its introduction or presence in an amount/form that produces harm."]],
  ["q4-p2", ["Names one agricultural pollutant.", "Names one industrial pollutant."]],
  ["q4-p3", ["States one harmful effect of air pollution.", "States a distinct second harmful effect."]],
  ["q4-p4", ["Explains one way sea pollution harms a regional industry or economic activity.", "Connects the harm to jobs, income, food supply or another economic outcome.", "Explains a distinct second economic effect.", "Connects the second effect to a plausible regional economic outcome."]],
  ["q4-p5", ["Recommends one feasible government action to protect the Caribbean Sea.", "Recommends a distinct second action.", "Recommends a distinct third action."]],
  ["q4-p6", ["Explains how air pollutants can form acid deposition or otherwise reach the waterway.", "Links water chemistry change/toxicity to harm to aquatic organisms."]],
  ["q5-p1", ["States that mitosis produces cells with 46 chromosomes.", "States that meiosis produces gametes with 23 chromosomes."]],
  ["q5-p2", ["Describes chromosomes aligned at the equator during metaphase.", "Describes separation/movement of sister chromatids or another diagnostic metaphase feature.", "Describes chromosomes at opposite poles during telophase.", "Describes formation of new nuclei or chromosome decondensation during telophase."]],
  ["q5-p3", ["Explains that seed-grown offspring inherit a new combination of alleles and may not be identical.", "Names a suitable vegetative propagation method such as cutting, grafting or air-layering.", "Explains that vegetative propagation produces a clone/genetically similar plant.", "Links the method to the goal of reproducing the parent mango variety."]],
  ["q5-p4", ["Explains that Kylie’s orchard likely contains genetic variation and some trees may have resistance alleles.", "Links resistance variation to survival when disease attacks.", "Explains that Karene’s orchard may be genetically uniform/clonal.", "Links shared susceptibility to rapid disease spread and orchard loss.", "Recognizes that environment or management can also affect disease outcomes."]],
  ["q6-p1", ["Defines pandemic as an epidemic spread across multiple countries/continents.", "Defines endemic as a disease consistently present at an expected level in a population/area."]],
  ["q6-p2", ["Defines immunity as the ability to resist or control infection through immune defenses."]],
  ["q6-p3", ["Defines immunization as the process by which protection against disease is produced/acquired, commonly through vaccination."]],
  ["q6-p4", ["Identifies vaccine-induced immunity as artificially acquired active immunity.", "Explains that vaccine antigen stimulates an immune response and antibody/cellular defenses.", "Explains immune memory or later faster protection; does not claim immediate or absolute protection."]],
  ["q6-p5", ["Names one relevant non-communicable disease associated with increased severe-COVID risk.", "Names a distinct second condition."]],
  ["q6-p6", ["Discusses one modern habit and its mechanism of harm to physical or social well-being.", "Explains a plausible resulting physical or social consequence.", "Discusses a distinct second modern habit and mechanism.", "Explains a plausible second consequence.", "Develops the first discussion with a further valid link or outcome.", "Develops the second discussion with a further valid link or outcome."]],
];

export const HSB_2024_JAN_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "0b5893fda1d73579aa296037375bffe796738315e71013a78c6c0722a4fb4e09";

export function createHsb2024JanP2AuthoredScheme(paper) {
  return Object.freeze({
    id: "HSB-P2-2024-JAN-SPARK-AUTHORED",
    paperId: paper.id,
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    sourceSha256,
    scorePublicationApproved: false,
    questions: Object.freeze(paper.questions.map((question, qi) => Object.freeze({
      number: qi + 1,
      parts: Object.freeze(question.parts.map((part, pi) => {
        const criteria = HSB_2024_JAN_P2_MARKING_CRITERIA[`q${qi + 1}-p${pi + 1}`] || [];
        return Object.freeze({
          id: part.id,
          marks: part.marks,
          modelAnswer: part.guidance,
          criteria: Object.freeze(criteria.map(rule => Object.freeze({ marks: 1, rule, authoredBySpark: true, sourceSchemeVerified: false }))),
        });
      })),
    }))),
  });
}

export function verifyHsb2024JanP2AuthoredScheme(paper, scheme = createHsb2024JanP2AuthoredScheme(paper)) {
  const issues = [];
  const parts = scheme.questions?.flatMap(question => question.parts || []) || [];
  const sourceParts = paper?.questions.flatMap(question => question.parts) || [];
  if (!paper || paper.id !== "hsb-2024-jan-p2" || scheme.paperId !== paper.id || !scheme.sourceSha256) issues.push("Source identity is incomplete or mismatched.");
  if (parts.length !== 38 || sourceParts.length !== 38 || scheme.questions?.length !== 6) issues.push("Expected all six questions and 38 source parts.");
  for (const part of parts) {
    const source = sourceParts.find(candidate => candidate.id === part.id);
    if (!source || part.marks !== source.marks || part.criteria.length !== part.marks || part.criteria.reduce((sum, criterion) => sum + criterion.marks, 0) !== part.marks) issues.push(`Invalid or incomplete criteria for ${part.id}.`);
    if (!part.modelAnswer?.trim() || part.criteria.some(criterion => !criterion.rule || criterion.authoredBySpark !== true || criterion.sourceSchemeVerified !== false)) issues.push(`Incomplete or misattributed key for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || scheme.suppliedCxcExaminerScheme !== false || scheme.scorePublicationApproved !== false) issues.push("Incorrect paper total or unsafe scoring approval.");
  return { valid: issues.length === 0, issues, questionCount: scheme.questions?.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
