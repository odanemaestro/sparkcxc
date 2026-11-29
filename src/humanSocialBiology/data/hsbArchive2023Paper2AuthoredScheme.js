// SPARK's source-specific marking key for May/June 2023 Paper 2. This key is
// internally authored, not an official CXC scheme, and cannot publish scores.
const rows = [
  ["q1-p1", ["Names testicular cancer as another male reproductive cancer."]],
  ["q1-p2", ["States one possible prostate-cancer sign/symptom.", "States a distinct second possible sign/symptom.", "States a distinct third possible sign/symptom."]],
  ["q1-p3", ["Identifies one recognized prostate-cancer risk factor.", "Identifies a distinct second recognized factor."]],
  ["q1-p4", ["Uses one survey belief to explain a possible barrier to prevention/early detection.", "Uses a second distinct survey belief.", "Uses a third distinct belief; treats responses as reported attitudes, not proven causes of mortality."]],
  ["q1-p5", ["States one plausible effect of Paul's death on his family.", "States a distinct second effect.", "States a distinct third effect."]],
  ["q1-p6", ["Recommends one government strategy addressing fear/misinformation.", "Recommends a distinct second strategy.", "Recommends a distinct third strategy, such as confidential access, outreach or clear treatment information."]],
  ["q2-p1", ["States one accurate similarity between mitosis and meiosis, such as DNA replication before division."]],
  ["q2-p2", ["States one accurate difference between the processes.", "Explains the difference with chromosome number, number of divisions or daughter-cell outcome."]],
  ["q2-p3", ["Identifies cell B as the sperm/gamete produced by meiosis."]],
  ["q2-p4", ["Explains that meiosis halves chromosome number so fertilization restores diploidy.", "Links meiosis to production of genetically varied gametes or another valid role."]],
  ["q2-p5", ["Gives the brown-spotted female genotype bb and black-spotted male genotype Bb.", "Shows the parents' gametes and a correctly labelled Punnett square or equivalent cross.", "Gives possible offspring genotypes Bb and bb.", "Gives the correct 1:1 genotype outcome/probability."]],
  ["q2-p6", ["Identifies discontinuous variation.", "Gives one valid human categorical example.", "Gives a distinct second example, avoiding unsupported single-gene claims for complex traits."]],
  ["q2-p7", ["Explains that the B/b cross predicts only black or brown spots and cannot alone explain an all-white coat.", "Suggests another gene/pigment pathway or missing genetic information without asserting an unsupported specific diagnosis."]],
  ["q3-p1", ["Names one substance transported by blood.", "Names a distinct second substance.", "Names a distinct third substance (not merely a blood-cell type)."]],
  ["q3-p2", ["States a valid defensive function of white blood cells.", "States a valid transport/buffering function of plasma.", "States a valid clot-formation function of platelets."]],
  ["q3-p3", ["Identifies Benedict's reagent as the classroom test for reducing sugar/glucose."]],
  ["q3-p4", ["States the expected orange/red precipitate for a strong positive Benedict's test; accept concentration-dependent positive colours where appropriate."]],
  ["q3-p5", ["Identifies vitamin K deficiency as the intended clotting-related deficiency.", "Explains that vitamin K supports production/activation of clotting factors.", "Links impaired clotting to prolonged bleeding or difficulty stopping blood loss."]],
  ["q3-p6", ["Identifies sickle-cell disease as the likely examination inference from the pictured cells.", "Explains that sickled cells are less flexible and/or can obstruct small vessels.", "Links sickling/shortened red-cell survival to anaemia or lower oxygen delivery.", "Links reduced oxygen delivery/anaemia to tiredness; this is not a diagnosis from fatigue alone."]],
  ["q4-p1", ["Explains that a balanced diet supplies energy and essential nutrients in suitable amounts/proportions.", "Mentions variety or suitability to a person's needs."]],
  ["q4-p2", ["States one valid protein function.", "States a valid vitamin A function.", "States a valid iron function.", "States a valid calcium function."]],
  ["q4-p3", ["Identifies fruits as one missing Caribbean food group.", "Identifies vegetables as the other missing group."]],
  ["q4-p4", ["Recommends one relevant dietary difference for active Kelly with a valid reason.", "States a separate dietary recommendation for Kelly/Mandy matched to activity needs.", "Recommends a second appropriate difference for Mandy without prescribing restrictive dieting.", "Gives a valid reason matched to the second recommendation and recognizes both need balanced diets."]],
  ["q4-p5", ["Identifies anorexia nervosa as the likely examination inference, not a clinical diagnosis.", "States one possible additional sign/symptom.", "States a distinct second sign/symptom and recommends supportive adult/professional help where appropriate."]],
  ["q5-p1", ["States one clear difference between an engineered/managed landfill and an uncontrolled dump.", "Explains the related environmental/operational consequence."]],
  ["q5-p2", ["Names one valid landfill process.", "Explains its purpose.", "Names a distinct second process.", "Explains its separate purpose."]],
  ["q5-p3", ["Recommends one action that reduces household waste.", "Recommends a distinct second action.", "Recommends a distinct third action.", "Recommends a distinct fourth action.", "Recommends a distinct fifth action."]],
  ["q5-p4", ["States one social benefit of reducing discarded waste.", "States a distinct second social benefit.", "States one economic benefit.", "States a distinct second economic benefit."]],
  ["q6-p1", ["Names the sinoatrial (SA) node as the heart's natural impulse generator.", "Locates it in the right atrium."]],
  ["q6-p2", ["Explains that plaque narrows the artery lumen and/or stiffens its wall.", "Links narrowing/stiffness to increased resistance to blood flow.", "Links increased resistance to raised blood pressure/greater cardiac pressure."]],
  ["q6-p3", ["Names one poor lifestyle practice linked to increased blood-pressure risk."]],
  ["q6-p4", ["Explains that childhood obesity is associated with, but does not guarantee, adult obesity/hypertension.", "Describes a plausible pathway connecting long-term habits/risks to adult hypertension.", "Recommends one feasible population-level prevention strategy.", "Explains how it could reduce risk for children and adults without blame or stigma.", "Adds a distinct relevant supporting link or qualification."]],
  ["q6-p5", ["Explains that chronic pressure overload increases ventricular workload and may cause hypertrophy.", "Links prolonged structural change to reduced efficiency or another possible cardiac consequence.", "Explains a distinct change such as stiffness/impaired filling.", "Connects the changes to increased risk of heart failure or another valid outcome."]],
];

export const HSB_2023_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "179d31af0e99ca3789572c579675e899ac90f70f4f7c4607afe5a37f30b20e64";

export function createHsb2023MjP2AuthoredScheme(paper) {
  return Object.freeze({
    id: "HSB-P2-2023-MJ-SPARK-AUTHORED",
    paperId: paper.id,
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    sourceSha256,
    scorePublicationApproved: false,
    questions: Object.freeze(paper.questions.map((question, qi) => Object.freeze({
      number: qi + 1,
      parts: Object.freeze(question.parts.map((part, pi) => {
        const criteria = HSB_2023_MJ_P2_MARKING_CRITERIA[`q${qi + 1}-p${pi + 1}`] || [];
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

export function verifyHsb2023MjP2AuthoredScheme(paper, scheme = createHsb2023MjP2AuthoredScheme(paper)) {
  const issues = [];
  const parts = scheme.questions?.flatMap(question => question.parts || []) || [];
  const sourceParts = paper?.questions.flatMap(question => question.parts) || [];
  if (!paper || paper.id !== "hsb-2023-mj-p2" || scheme.paperId !== paper.id || scheme.sourceSha256 !== sourceSha256) issues.push("Source identity mismatch.");
  if (parts.length !== 33 || sourceParts.length !== 33 || scheme.questions?.length !== 6) issues.push("Expected all six questions and 33 source parts.");
  for (const part of parts) {
    const source = sourceParts.find(candidate => candidate.id === part.id);
    if (!source || part.marks !== source.marks || part.criteria.length !== part.marks || part.criteria.reduce((sum, criterion) => sum + criterion.marks, 0) !== part.marks) issues.push(`Invalid or incomplete criteria for ${part.id}.`);
    if (!part.modelAnswer?.trim() || part.criteria.some(criterion => !criterion.rule || criterion.authoredBySpark !== true || criterion.sourceSchemeVerified !== false)) issues.push(`Incomplete or misattributed key for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || scheme.suppliedCxcExaminerScheme !== false || scheme.scorePublicationApproved !== false) issues.push("Incorrect paper total or unsafe scoring approval.");
  return { valid: issues.length === 0, issues, questionCount: scheme.questions?.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
