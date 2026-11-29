// SPARK's internal source-specific marking key for May/June 2024 Paper 2.
// It is not a CXC-issued scheme and does not authorize score publication.
const rows = [
  ["q1-p1", ["Names iodine solution as the test reagent for starch.", "States that a positive test turns blue-black; clarify that this is a starch–iodine colour complex, not a conventional precipitate."]],
  ["q1-p2", ["Names one starchy food other than sweet potato or cassava.", "Names a distinct second suitable food."]],
  ["q1-p3", ["Selects chicken as a source of protein for growth and repair.", "Selects lentil peas as the second protein-rich food."]],
  ["q1-p4", ["Provides a clear, relevant title for the grouped bar graph.", "Labels both axes and distinguishes Country X from Country Y in a key/legend.", "Uses an even, suitable scale and plots values at the correct heights for the data table.", "Shows the eight bars clearly grouped/labeled; accept the table's stated counts and flag the source graph-caption denominator discrepancy."]],
  ["q1-p5", ["Identifies Country X as higher for marasmus and kwashiorkor (65 vs 55 and 70 vs 45 in the table's units)."]],
  ["q1-p6", ["Identifies Country Y as lower overall using the table totals (155 vs 190, in hundreds)."]],
  ["q1-p7", [
    { rule: "The table does not establish one unique micronutrient deficiency for each country. Award both marks to every candidate; do not infer a unique nutrient-country pairing from these aggregate disease counts.", voided: true },
    { rule: "The two-mark source item is underdetermined; the second mark is credited to all candidates as part of the same voided item.", voided: true },
  ]],
  ["q1-p8", ["Names one valid non-communicable disease associated with overeating, such as obesity or type 2 diabetes."]],
  ["q2-p1", ["Identifies sensitivity as detecting/responding to a stimulus.", "Identifies excretion as removing metabolic wastes.", "Identifies respiration as releasing energy from food.", "Identifies egestion as removing undigested material."]],
  ["q2-p2", ["Selects letter C for muscle tissue responsible for movement.", "Selects letter A for epithelial tissue responsible for surface protection."]],
  ["q2-p3", ["Names mitochondria as the organelle likely involved in the examination scenario."]],
  ["q2-p4", ["Names aerobic respiration as the energy-releasing process."]],
  ["q2-p5", ["Writes glucose + oxygen as reactants.", "Writes carbon dioxide + water + energy as products."]],
  ["q2-p6", ["Identifies iron-deficiency anaemia as a likely examination answer, or a defensible mineral-deficiency disease.", "Explains reduced haemoglobin/oxygen-carrying capacity; fatigue alone is not a clinical diagnosis."]],
  ["q2-p7", ["Names one organ that belongs to two systems.", "Names the first correct system and its relevant function.", "Names the second correct system and its relevant function."]],
  ["q3-p1", ["States that health includes complete physical well-being.", "States that it includes mental and social well-being, not merely absence of disease/infirmity."]],
  ["q3-p2", ["Identifies cervical cancer as one non-communicable disease in the list.", "Identifies hypertension as the second non-communicable disease."]],
  ["q3-p3", ["Identifies one observable sign, such as fever or rash.", "Identifies one experienced/reported symptom, such as headache, muscle aches or chills."]],
  ["q3-p4", ["Explains one distinct social or economic effect of the pandemic in Caribbean societies.", "Develops its effect on people, services or livelihoods.", "Explains a distinct second effect.", "Develops its social/economic consequence."]],
  ["q3-p5", ["Explains one evidence-based HIV risk-reduction method.", "Links it to a specific transmission route or exposure.", "Explains a distinct second prevention method.", "Links it to reducing exposure without stigma or misinformation."]],
  ["q3-p6", ["States that HIV is a virus."]],
  ["q4-p1", ["Identifies A as the aorta.", "Identifies B as the left atrium in the diagram's orientation."]],
  ["q4-p2", ["Explains that the mitral/bicuspid valve prevents backflow from the left ventricle.", "Identifies the left atrium as the direction from which blood would otherwise flow back."]],
  ["q4-p3", ["Locates the natural pacemaker/sinoatrial node in the right atrium."]],
  ["q4-p4", ["Explains that the pacemaker initiates electrical impulses that set/coordinate the heartbeat."]],
  ["q4-p5", ["Names one valid coronary-heart-disease risk factor.", "Explains a plausible biological pathway from that factor to coronary vessel disease.", "Links narrowed/damaged coronary vessels to reduced oxygen supply to myocardium.", "Develops the consequence for heart function or CHD risk."]],
  ["q4-p6", ["Explains that myocardial injury or impaired pumping can increase cardiac workload/remodelling.", "Qualifies that CHD does not inevitably cause ventricular thickening and distinguishes this from pressure-overload hypertrophy."]],
  ["q4-p7", ["Recommends one feasible government action to reduce CHD risk/incidence.", "Recommends a distinct second action.", "Recommends a distinct third action."]],
  ["q5-p1", ["States one valid source of water pollution.", "States a distinct second source."]],
  ["q5-p2", ["Identifies eutrophication/nutrient enrichment as the process causing the algal bloom."]],
  ["q5-p3", ["Explains that excess nutrients stimulate algal growth and/or block light.", "Explains death/decay of aquatic plants or algae.", "Links microbial decomposition/respiration to dissolved-oxygen depletion and fish death."]],
  ["q5-p4", ["Explains one plausible urban source of carbon monoxide, such as heavy road traffic or fuel combustion.", "Explains a distinct contributing source/mechanism for the city-rural difference.", "Uses the given comparison without claiming it proves a specific source.", "Completes a second reason tied to greater urban combustion or congestion."]],
  ["q5-p5", ["Gives a plausible explanation grounded in the printed rural comparison/source context.", "Explains how rural sources or the relative mixture of pollutants can account for the lower CO percentage; do not invent an unstated denominator or measured source."]],
  ["q5-p6", ["Recommends one practical measure to reduce city pollution.", "Recommends a distinct second measure.", "Recommends a distinct third measure."]],
  ["q6-p1", ["Names carbon dioxide as an excretory product of the lungs."]],
  ["q6-p2", ["Names water, mineral salts or a small amount of urea in sweat as an excretory product of skin."]],
  ["q6-p3", ["Names urea, excess water or mineral ions as a kidney excretory product."]],
  ["q6-p4", ["Identifies the renal artery as the vessel carrying blood to the kidney."]],
  ["q6-p5", ["Identifies the glomerulus/Bowman's capsule as the ultrafiltration site.", "Identifies nephron tubules, especially the proximal convoluted tubule, as the main reabsorption site."]],
  ["q6-p6", ["Interprets Manuel's red Benedict's result as reducing sugar present, without diagnosing diabetes.", "Interprets Manuel's negative Biuret result as no detectable protein in this test.", "States a cautious possible risk for Manuel, such as need for clinical assessment for diabetes.", "Interprets Sonya's blue Benedict's result as no reducing sugar detected.", "Interprets the pinkish Biuret result as a possible protein response, not a diagnosis.", "States a cautious possible kidney-health concern for Sonya and recommends clinical assessment rather than diagnosing from one test."]],
  ["q6-p7", ["Explains a rapid sympathetic response such as vasoconstriction after blood loss.", "Explains increased heart rate/cardiac output to support blood pressure.", "Mentions fluid-retaining hormonal responses or another valid compensation and recognizes severe haemorrhage as an emergency."]],
];

export const HSB_2024_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "bff4d2cce42e4c9c022a0600c98a54f854d335ecfcf2d291bf6008f28abac383";

export function createHsb2024MjP2AuthoredScheme(paper) {
  return Object.freeze({
    id: "HSB-P2-2024-MJ-SPARK-AUTHORED",
    paperId: paper.id,
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    sourceSha256,
    scorePublicationApproved: false,
    questions: Object.freeze(paper.questions.map((question, qi) => Object.freeze({
      number: qi + 1,
      parts: Object.freeze(question.parts.map((part, pi) => {
        const criteria = HSB_2024_MJ_P2_MARKING_CRITERIA[`q${qi + 1}-p${pi + 1}`] || [];
        return Object.freeze({
          id: part.id,
          marks: part.marks,
          modelAnswer: part.guidance,
          criteria: Object.freeze(criteria.map(item => Object.freeze({
            marks: 1,
            rule: typeof item === "string" ? item : item.rule,
            voided: typeof item === "string" ? false : item.voided,
            authoredBySpark: true,
            sourceSchemeVerified: false,
          }))),
        });
      })),
    }))),
  });
}

export function verifyHsb2024MjP2AuthoredScheme(paper, scheme = createHsb2024MjP2AuthoredScheme(paper)) {
  const issues = [];
  const parts = scheme.questions?.flatMap(question => question.parts || []) || [];
  const sourceParts = paper?.questions.flatMap(question => question.parts) || [];
  if (!paper || paper.id !== "hsb-2024-mj-p2" || scheme.paperId !== paper.id || scheme.sourceSha256 !== sourceSha256) issues.push("Source identity mismatch.");
  if (parts.length !== 41 || sourceParts.length !== 41 || scheme.questions?.length !== 6) issues.push("Expected all six questions and 41 source parts.");
  for (const part of parts) {
    const source = sourceParts.find(candidate => candidate.id === part.id);
    if (!source || part.marks !== source.marks || part.criteria.length !== part.marks || part.criteria.reduce((sum, criterion) => sum + criterion.marks, 0) !== part.marks) issues.push(`Invalid or incomplete criteria for ${part.id}.`);
    if (!part.modelAnswer?.trim() || part.criteria.some(criterion => !criterion.rule || criterion.authoredBySpark !== true || criterion.sourceSchemeVerified !== false)) issues.push(`Incomplete or misattributed key for ${part.id}.`);
  }
  const voided = parts.filter(part => part.criteria.some(criterion => criterion.voided));
  if (voided.map(part => part.id).join(",") !== "hsb-2024-mj-p2-q1-p7") issues.push("The ambiguous micronutrient item must be voided consistently.");
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || scheme.suppliedCxcExaminerScheme !== false || scheme.scorePublicationApproved !== false) issues.push("Incorrect paper total or unsafe scoring approval.");
  return { valid: issues.length === 0, issues, questionCount: scheme.questions?.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0), voidedPartIds: voided.map(part => part.id) };
}
