// Internal SPARK teaching and fairness rubric for the source paper. It is not
// a CXC-issued scheme and is deliberately not eligible to publish scores.
const rows = [
  // Q1: drugs and their effects (15 marks)
  ["q1-p1", ["Defines a drug as a substance that alters or affects processes in the body."]],
  ["q1-p2", ["Identifies heroin as the narcotic shown.", "Identifies ecstasy as the hallucinogen shown."]],
  ["q1-p3", ["Identifies alcohol as most used (30%).", "Identifies ecstasy as least used (2%)."]],
  ["q1-p4", [{ rule: "Source item is ambiguous: the chart identifies antibiotics but gives no prescription-status data. Award the mark to every candidate.", voided: true }]],
  ["q1-p5", [{ rule: "Source item is ambiguous: categories may overlap, so their percentages cannot safely be added to find people using illegal drugs. Award the mark to every candidate.", voided: true }]],
  ["q1-p6", ["Gives one valid psychological effect of regular cannabis use.", "Gives a distinct second psychological effect."]],
  ["q1-p7", ["Gives one valid physiological effect of heavy alcohol use.", "Gives a distinct second physiological effect.", "Gives a distinct third physiological effect."]],
  ["q1-p8", ["States one plausible negative effect of drug misuse on the household.", "States a distinct second household effect.", "States a distinct third household effect."]],
  // Q2: skeleton and ageing (15 marks)
  ["q2-p1", ["Identifies A as the humerus."]],
  ["q2-p2", ["Correctly labels one bone with a protective function.", "Correctly labels a second distinct protective bone."]],
  ["q2-p3", ["Identifies B as the pelvis.", "Names the sacrum as an attached/articulating bone.", "Names the femur as an attached/articulating bone."]],
  ["q2-p4", ["Explains one age-related joint change that can cause pain.", "Links that change to pain when sitting or standing.", "Explains a distinct second age-related joint change.", "Links the second change to pain or reduced joint function."]],
  ["q2-p5", ["Identifies osteoarthritis as the likely degenerative disease."]],
  ["q2-p6", ["Explains how limited sunlight can reduce vitamin D availability.", "Links vitamin D to calcium absorption/bone mineralisation.", "Explains a distinct nutritional shortfall in the stated diet.", "Links that shortfall to reduced bone health."]],
  // Q3: water and pollution (15 marks)
  ["q3-p1", ["Names one water-borne disease.", "Names a distinct second water-borne disease."]],
  ["q3-p2", ["Describes one valid large-scale treatment step.", "Explains its water-treatment purpose.", "Describes a distinct second valid treatment step.", "Explains its water-treatment purpose."]],
  ["q3-p3", ["States one household source/pathway of water pollution.", "States a distinct second pathway.", "States a distinct third pathway."]],
  ["q3-p4", ["States one socioeconomic impact of water pollution.", "States a distinct second impact.", "States a distinct third impact."]],
  ["q3-p5", ["Recommends one practical family measure to reduce water pollution.", "Recommends a distinct second measure.", "Recommends a distinct third measure."]],
  // Q4: cell division and inheritance (15 marks)
  ["q4-p1", ["Selects that meiotic products differ genetically.", "Selects that genetic material is exchanged between homologous chromosomes."]],
  ["q4-p2", ["Identifies gametes/sex cells as products of meiosis."]],
  ["q4-p3", ["Explains that spindle attachment positions homologous chromosomes for separation.", "Explains that separation reduces chromosome number in the resulting cells."]],
  ["q4-p4", ["States that variation improves the chance some individuals survive and reproduce when conditions change (or an equivalent biological advantage)."]],
  ["q4-p5", [{ rule: "The simplified drawings do not uniquely distinguish all requested stages. Award all three marks to every candidate.", voided: true }, { rule: "Source ambiguity applies to the whole three-mark label task; no further response is required for credit.", voided: true }, { rule: "Source ambiguity applies to the whole three-mark label task; no further response is required for credit.", voided: true }]],
  ["q4-p6", ["Identifies the illustrated sequence as Meiosis I, consistent with the depicted chromosome behaviour."]],
  ["q4-p7", ["States that the cells at telophase are haploid."]],
  ["q4-p8", ["Identifies nondisjunction/failure of chromosome separation.", "Places the failure during meiosis.", "Explains that a gamete receives an extra chromosome 13.", "Explains that fertilisation by a normal gamete produces three copies of chromosome 13."]],
  // Q5: characteristics of life and HIV (15 marks)
  ["q5-p1", ["Names one characteristic of living organisms.", "Describes the first characteristic accurately.", "Names a distinct second characteristic.", "Describes the second characteristic accurately."]],
  ["q5-p2", ["Names one plant-cell structure absent from animal cells.", "Names a distinct second such structure."]],
  ["q5-p3", ["Identifies HIV/advanced HIV disease (AIDS) as the likely examination inference.", "Explains that HIV is transmitted through an infectious exposure such as unprotected sex.", "Explains infection of CD4/helper T cells.", "Explains progressive weakening of immune defence.", "Links immune damage to the described opportunistic infections/weight loss."]],
  ["q5-p4", ["Gives one valid management measure, such as antiretroviral treatment and clinical follow-up.", "Gives a distinct second measure.", "Gives a distinct third measure.", "Gives a distinct fourth measure."]],
  // Q6: blood clotting, Rh incompatibility and hypertension (15 marks)
  ["q6-p1", ["Names one valid clotting factor.", "Names a distinct second clotting factor."]],
  ["q6-p2", ["Correctly matches one named factor to its clotting role.", "Correctly matches the second factor to its role."]],
  ["q6-p3", ["Names haemophilia as the disorder associated with clotting-factor deficiency."]],
  ["q6-p4", ["Identifies platelets/thrombocytes as the cellular component required for clotting."]],
  ["q6-p5", ["Explains how Rh-positive fetal cells can sensitise an Rh-negative mother.", "Identifies formation of maternal anti-D antibodies.", "Explains that a later Rh-positive fetus can trigger the response.", "Explains that maternal IgG crosses the placenta.", "Explains destruction of fetal red blood cells.", "Links severe haemolysis/anaemia to possible stillbirth; does not imply the outcome is inevitable."]],
  ["q6-p6", ["Suggests one appropriate additional hypertension-management measure.", "Suggests a distinct second measure.", "Suggests a distinct third measure."]],
];

export const HSB_2026_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));

const sourceSha256 = "9f7efc94a2208d14633e66a5090bd1009663485db816ca8d3a8a99eb187a26ee";

export function createHsb2026MjP2AuthoredScheme(paper) {
  return Object.freeze({
  id: "HSB-P2-2026-MJ-SPARK-AUTHORED",
  paperId: paper.id,
  origin: "SPARK-internally-authored-not-official-CXC",
  suppliedCxcExaminerScheme: false,
  sourceSha256,
  scorePublicationApproved: false,
  questions: Object.freeze(paper.questions.map((question, qi) => Object.freeze({
    number: qi + 1,
    parts: Object.freeze(question.parts.map((part, pi) => {
      const id = `q${qi + 1}-p${pi + 1}`;
      const criteria = HSB_2026_MJ_P2_MARKING_CRITERIA[id] || [];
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
        sourceQuestionVisuallyReviewed: true,
      });
    })),
  }))),
  });
}

export function verifyHsb2026MjP2AuthoredScheme(paper, scheme = createHsb2026MjP2AuthoredScheme(paper)) {
  const issues = [];
  if (!paper || scheme.paperId !== paper.id || scheme.sourceSha256 !== sourceSha256) issues.push("Source identity mismatch.");
  if (scheme.questions?.length !== 6) issues.push("Expected six source questions.");
  const parts = scheme.questions?.flatMap(question => question.parts || []) || [];
  const sourceParts = paper?.questions.flatMap(question => question.parts) || [];
  if (parts.length !== sourceParts.length || parts.length !== 37) issues.push("Expected complete coverage of all 37 response parts.");
  for (const part of parts) {
    const source = sourceParts.find(candidate => candidate.id === part.id);
    if (!source || part.marks !== source.marks || part.criteria?.length !== part.marks || part.criteria.reduce((sum, criterion) => sum + criterion.marks, 0) !== part.marks) issues.push(`Invalid or incomplete criteria for ${part.id}.`);
    if (typeof part.modelAnswer !== "string" || part.modelAnswer.length < 20) issues.push(`Missing model answer for ${part.id}.`);
    if (part.criteria?.some(criterion => !criterion.rule || criterion.authoredBySpark !== true || criterion.sourceSchemeVerified !== false)) issues.push(`Invalid criterion attribution for ${part.id}.`);
  }
  const voided = parts.filter(part => part.criteria.some(criterion => criterion.voided));
  if (voided.map(part => part.id).sort().join(",") !== ["hsb-2026-mj-p2-q1-p4", "hsb-2026-mj-p2-q1-p5", "hsb-2026-mj-p2-q4-p5"].sort().join(",")) issues.push("Source-ambiguous items must receive consistent full credit.");
  if (scheme.suppliedCxcExaminerScheme !== false || scheme.scorePublicationApproved !== false) issues.push("A SPARK-authored key cannot be treated as official or approved for score publication.");
  return { valid: issues.length === 0, issues, questionCount: scheme.questions?.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0), voidedPartIds: voided.map(part => part.id) };
}
