// SPARK's internal source-specific key for January 2025 Paper 2. This is not
// an official CXC scheme and must not by itself authorize score publication.
const rows = [
  ["q1-p1", [
    "States that a balanced diet provides the nutrients and energy required by the body.",
    "States that amounts/proportions are appropriate to a person's needs, usually with variety across food groups.",
  ]],
  ["q1-p2", ["Identifies dietary fibre (roughage) as the indigestible component."]],
  ["q1-p3", [
    "Gives one accurate similarity, such as both being serious eating disorders or both involving harmful eating behaviours.",
    "Gives an accurate feature of anorexia, such as severe restriction and commonly very low body weight.",
    "Gives a contrasting feature of bulimia, such as binge eating followed by compensatory behaviour.",
  ]],
  ["q1-p4", ["Selects the healthier option using a reasonable comparison of the nutrition-label data; accept A with a relevant nutrient comparison or another choice justified on a comparable serving basis."]],
  ["q1-p5", [
    "Gives one accurate comparison of calories or nutrients from the two labels.",
    "Gives a distinct accurate comparison.",
    "Gives a distinct accurate comparison.",
    "Gives a distinct accurate comparison.",
  ]],
  ["q1-p6", ["Names one suitable Caribbean food group for a labourer's needs.", "Names a distinct second suitable food group."]],
  ["q1-p7", ["Gives a valid reason matched to the first recommended group.", "Gives a valid reason matched to the second recommended group."]],
  ["q2-p1", [
    "Defines excretion as removal of metabolic waste produced by the body.",
    "Defines elimination/egestion as removal of undigested food from the digestive tract.",
  ]],
  ["q2-p2", [
    "Names the lungs and one excretory product, such as carbon dioxide or water vapour.",
    "Correctly matches the lung product to the named organ.",
    "Names the skin and one excretory product, such as water, mineral salts or a small amount of urea.",
    "Correctly matches the skin product to the named organ.",
  ]],
  ["q2-p3", [
    "Places the proximal convoluted tubule first after Bowman's capsule.",
    "Places the loop of Henle after the proximal convoluted tubule.",
    "Places the distal convoluted tubule followed by the collecting duct, in that order.",
  ]],
  ["q2-p4", [
    "Explains that glucose molecules are small enough to pass through the glomerular filter into the filtrate.",
    "Identifies selective reabsorption, mainly in the proximal convoluted tubule.",
    "Explains that reabsorption returns glucose from filtrate to blood.",
    "Links complete reabsorption in a healthy person to glucose normally being absent from urine.",
  ]],
  ["q2-p5", [
    "Explains that most protein molecules are too large to pass through the glomerular filtration barrier.",
    "Links retention in the blood to protein being absent from normal filtrate and urine.",
  ]],
  ["q3-p1", ["States one mechanism of genetic variation.", "States a distinct second mechanism."]],
  ["q3-p2", [
    "Completes the first blank with ‘favourable’.",
    "Completes the second blank with ‘natural selection’.",
    "Completes the third blank with ‘generation’.",
    "Completes the fourth blank with ‘adapt’.",
  ]],
  ["q3-p3", ["Identifies one observable continuous characteristic, such as height.", "Identifies a distinct observable continuous characteristic, such as skin shade, without treating the photograph as a precise measurement."]],
  ["q3-p4", [
    { rule: "The photograph does not support a unique, reliable discontinuous biological trait. Award the mark to every candidate; do not infer identity or biology from appearance.", voided: true },
  ]],
  ["q3-p5", [
    "Indicates that antibiotics should not be used for influenza.",
    "Explains that influenza is caused by a virus and antibiotics target bacteria.",
    "Indicates that antibiotics should be used for syphilis when appropriately prescribed.",
    "Explains that syphilis is bacterial and is treated with prescribed antibiotics.",
  ]],
  ["q3-p6", [
    "Explains that antibiotic misuse selects for or spreads resistant bacteria.",
    "Explains a consequence such as infections becoming harder to treat, or another distinct harm such as avoidable adverse effects.",
  ]],
  ["q4-p1", ["Names photosynthesis."]],
  ["q4-p2", ["Explains that photosynthesis stores light energy as chemical energy in glucose, or gives an equivalent accurate function."]],
  ["q4-p3", ["Identifies chloroplasts as the organelles where photosynthesis occurs."]],
  ["q4-p4", ["Identifies chlorophyll as the light-absorbing pigment."]],
  ["q4-p5", ["Names glucose as one product.", "Names oxygen as the other product."]],
  ["q4-p6", [
    "Explains one survival role of glucose, such as supplying chemical energy or carbon compounds to organisms.",
    "Develops the glucose link to respiration, growth or food-chain support.",
    "Explains one survival role of oxygen in aerobic respiration.",
    "Develops the oxygen link to energy release in organisms that respire aerobically.",
  ]],
  ["q4-p7", [
    "Selects variety A as likely to produce the greater yield, or provides an equivalent evidence-based comparison.",
    "Identifies that A has more green, non-variegated leaf tissue.",
    "Links greater chlorophyll-containing leaf area to potentially greater photosynthesis.",
    "Links increased carbohydrate production to tuber growth, with other conditions comparable.",
  ]],
  ["q4-p8", ["Names the iodine test for starch."]],
  ["q5-p1", ["Defines a vector as an organism that carries a pathogen.", "Explains that it transmits the pathogen between hosts."]],
  ["q5-p2", ["Names one mosquito-borne disease found in the Caribbean, such as dengue, chikungunya, Zika, malaria or yellow fever."]],
  ["q5-p3", ["Describes transmission by an infected mosquito transferring the disease-causing pathogen to a host while feeding (or another accurate disease-specific route).", "Identifies the mosquito as the vector and does not misidentify it as the pathogen."]],
  ["q5-p4", ["States a valid sign or symptom of the named disease."]],
  ["q5-p5", [
    "States that both mosquito and housefly undergo complete metamorphosis.",
    "Names the shared sequence egg, larva, pupa and adult.",
    "Describes mosquito larval/pupal development in water.",
    "Describes housefly larval development in decaying organic material or pupation in drier material.",
    "Gives one further accurate similarity or difference in the cycles.",
  ]],
  ["q5-p6", ["Recommends one practical measure that reduces mosquito or housefly breeding/transmission.", "Recommends a distinct second measure.", "Recommends a distinct third measure.", "Recommends a distinct fourth measure."]],
  ["q6-p1", [
    "Names one Figure 7 process and pairs it with its correct letter.",
    "Names a distinct process and pairs it with its correct letter.",
    "Names a third distinct process and pairs it with its correct letter.",
  ]],
  ["q6-p2", ["Names one suitable household water-purification method.", "Names a distinct second method.", "Names a distinct third method; filtration alone is not described as reliably killing pathogens."]],
  ["q6-p3", ["Identifies a plausible land use for Location X from the pollutant pattern.", "Identifies a plausible land use for Location Y from its pollutant pattern."]],
  ["q6-p4", ["Explains one social or economic effect of the pollutants entering waterways.", "Links that effect to a plausible consequence.", "Explains a distinct second effect.", "Links the second effect to a plausible consequence."]],
  ["q6-p5", ["Recommends one practical strategy matched to a pollutant/source.", "Recommends a distinct second strategy.", "Recommends a distinct third strategy."]],
];

export const HSB_2025_JAN_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));

export function createHsb2025JanP2AuthoredScheme(paper) {
  return Object.freeze({
    id: "HSB-P2-2025-JAN-SPARK-AUTHORED",
    paperId: paper.id,
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    sourceSha256: "bf37d7daed36860e55d845f463ef520acfadad9171a8a245ad31e58c78014bfb",
    scorePublicationApproved: false,
    questions: Object.freeze(paper.questions.map((question, qi) => Object.freeze({
      number: qi + 1,
      parts: Object.freeze(question.parts.map((part, pi) => {
        const criteria = HSB_2025_JAN_P2_MARKING_CRITERIA[`q${qi + 1}-p${pi + 1}`] || [];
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

export function verifyHsb2025JanP2AuthoredScheme(paper, scheme = createHsb2025JanP2AuthoredScheme(paper)) {
  const issues = [];
  const parts = scheme.questions?.flatMap(question => question.parts || []) || [];
  const sourceParts = paper?.questions.flatMap(question => question.parts) || [];
  if (!paper || paper.id !== "hsb-2025-jan-p2" || scheme.paperId !== paper.id || scheme.sourceSha256 !== "bf37d7daed36860e55d845f463ef520acfadad9171a8a245ad31e58c78014bfb") issues.push("Source identity mismatch.");
  if (parts.length !== 37 || sourceParts.length !== 37 || scheme.questions?.length !== 6) issues.push("Expected all six questions and 37 source parts.");
  for (const part of parts) {
    const source = sourceParts.find(candidate => candidate.id === part.id);
    if (!source || part.marks !== source.marks || part.criteria.length !== part.marks || part.criteria.reduce((sum, criterion) => sum + criterion.marks, 0) !== part.marks) issues.push(`Invalid or incomplete criteria for ${part.id}.`);
    if (!part.modelAnswer?.trim() || part.criteria.some(criterion => !criterion.rule || criterion.authoredBySpark !== true || criterion.sourceSchemeVerified !== false)) issues.push(`Incomplete or misattributed key for ${part.id}.`);
  }
  const voided = parts.filter(part => part.criteria.some(criterion => criterion.voided));
  if (voided.map(part => part.id).join(",") !== "hsb-2025-jan-p2-q3-p4") issues.push("The ambiguous photo item must be voided consistently.");
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || scheme.suppliedCxcExaminerScheme !== false || scheme.scorePublicationApproved !== false) issues.push("Incorrect paper total or unsafe scoring approval.");
  return { valid: issues.length === 0, issues, questionCount: scheme.questions?.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0), voidedPartIds: voided.map(part => part.id) };
}
