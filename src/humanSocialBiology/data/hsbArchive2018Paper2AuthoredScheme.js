// SPARK-authored source-specific marking guide for May/June 2018 Paper 2.
// It is not an official CXC scheme and cannot enable final scores.
const rows = [
  ["q1-p1", ["Identifies A as larynx.", "Identifies B as bronchus."]],
  ["q1-p2", ["States alveoli provide a large/moist surface for gas exchange between air and blood."]],
  ["q1-p3", ["Chooses the source image showing inspiration.", "Gives one visible reason, such as raised ribs/larger chest cavity.", "Gives a distinct reason, such as flattened/lowered diaphragm; links to increased thoracic volume/air entry."]],
  ["q1-p4", ["Identifies running as highest air intake from the graph.", "Identifies sitting as lowest.", "Gives one physiological reason for higher intake during running.", "Links muscle oxygen/energy demand to increased ventilation."]],
  ["q1-p5", ["States one valid graph conclusion about fit/unfit breathing rates.", "States a distinct conclusion from the plotted trends."]],
  ["q1-p6", ["Gives one plausible fitness-limiting factor.", "Gives a distinct second factor.", "Gives a distinct third factor."]],
  ["q2-p1", ["Identifies ovary A and gives a valid function.", "Identifies vagina B and gives a valid function.", "Matches each label to the corresponding organ rather than swapping them.", "Provides one additional accurate function matched to A or B."]],
  ["q2-p2", ["Identifies fertilisation at C.", "Identifies implantation at D."]],
  ["q2-p3", ["Names progesterone.", "Explains that it maintains the uterine lining.", "Links low levels to possible loss of support for implantation/pregnancy without diagnosing an individual."]],
  ["q2-p4", ["States one plausible effect of maternal smoking on the baby.", "States a distinct second effect.", "States a distinct third effect without claiming every pregnancy has the same outcome."]],
  ["q2-p5", ["Gives one suitable reason abortion may be considered, phrased sensitively and clinically.", "Gives a distinct second valid reason; does not present the source's legal claim as current universal law."]],
  ["q2-p6", ["Explains a possible medical reason spontaneous pregnancy loss may occur, without implying loss is desirable or emotionally easy."]],
  ["q3-p1", ["Identifies mouth/oral cavity A and one function.", "Identifies liver B and one function.", "Identifies large intestine C and one function."]],
  ["q3-p2", ["Defines absorption as movement of soluble digestion products through the gut wall.", "States movement into blood/lymph for transport to body cells."]],
  ["q3-p3", ["Names one valid digestion end product."]],
  ["q3-p4", ["Explains amylase acts on bread starch in Tube A.", "States it does not digest liver protein.", "Explains pepsin acts on liver protein in Tube B; does not digest bread starch."]],
  ["q3-p5", ["States bubbles/foam are observed when hydrogen peroxide is added to liver.", "Explains catalase breaks hydrogen peroxide down and oxygen forms bubbles."]],
  ["q3-p6", ["Describes isolating/copying the human insulin gene.", "Describes inserting it into bacterial plasmid/recombinant DNA and placing it in bacteria.", "Describes bacterial growth and collection/purification of insulin."]],
  ["q3-p7", ["Gives one valid advantage of recombinant human insulin over animal-derived insulin."]],
  ["q4-p1", ["Correctly marks nucleus absent in bacteria and present in animal/plant cells.", "Correctly marks cell wall present in bacteria/plant cells and absent in animal cells.", "Interprets ‘mucus membrane’ as intended cell/plasma membrane and marks it present in all three; does not penalise the student for source wording."]],
  ["q4-p2", ["Matches protein synthesis to ribosomes.", "Matches energy release to mitochondrion.", "Matches enclosing/exchange boundary to cell/plasma membrane."]],
  ["q4-p3", ["Explains one plausible route of Chen's influenza infection.", "Explains contaminated water ingestion as a plausible cholera route for Shiv.", "Explains an infected mosquito bite as the malaria route for Dale; does not attribute malaria to larvae."]],
  ["q4-p4", ["States one plausible cholera symptom.", "States a distinct second symptom.", "States a distinct third symptom; recognizes severity varies and suspected cholera needs care."]],
  ["q4-p5", ["Suggests one valid malaria-prevention action.", "Suggests a distinct second action.", "Suggests a distinct third action."]],
  ["q5-p1", ["Gives one advantage of antiserum (immediate passive protection).", "Gives one disadvantage (temporary effect or allergy risk).", "Names a suitable professionally managed use after dangerous exposure."]],
  ["q5-p2", ["Defines a vaccine as antigen(s) stimulating an immune response/memory.", "Explains vaccine-induced active immunity develops through the recipient's response.", "Distinguishes antiserum as ready-made antibodies/passive temporary protection."]],
  ["q5-p3", ["Identifies naturally acquired active immunity from exposure without illness.", "Identifies naturally acquired passive immunity from breast-milk antibodies.", "Identifies artificially acquired active immunity from vaccination.", "States passive immunity is not long-lasting because recipient memory is not formed."]],
  ["q5-p4", ["Gives one short-term vaccine benefit after an immune response develops.", "Gives one longer-term benefit such as immune memory/reduced severe disease risk."]],
  ["q5-p5", ["Advises Mia not to use another person's antibiotics.", "Explains athlete's foot is fungal and antibiotics treat bacterial infections, not fungi.", "Recommends appropriate professional advice/antifungal care rather than sharing prescriptions."]],
  ["q6-p1", ["Identifies part A and its sheltering function.", "Identifies part B and its cover/odour-or-fly control function.", "Identifies part C and its screened-vent function.", "Matches each label to its correct role.", "Explains ventilation while restricting insects where appropriate.", "Provides a further valid construction/function link."]],
  ["q6-p2", ["States one unsafe siting/construction observation.", "States a distinct second concern.", "States a distinct third concern and links the observations to health/safety risk."]],
  ["q6-p3", ["Explains one advantage such as low cost/simple service where sewers are unavailable.", "Explains one distinct disadvantage such as overflow/groundwater contamination.", "Explains a second distinct disadvantage such as pathogen/vector spread or safe-emptying needs.", "Links each disadvantage to the stated population-growth context.", "Avoids claiming all pit latrines cause the same outcome regardless of construction/site.", "Gives a further relevant explanation of the continuing-use trade-off."]],
];

export const HSB_2018_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "f4434017e7120fee72ae8441c027c2d582a2b785a03a8b9c1c221a1f699ce1a0";

export function verifyHsb2018MjP2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-2018-mj-p2" || paper?.source?.filename !== "CSEC Human and Social Biology P2 2018 MJ.pdf" || paper?.source?.authoredSchemeId !== "HSB-P2-2018-MJ-SPARK-AUTHORED") issues.push("Source identity mismatch.");
  if (parts.length !== 32 || paper.questions.length !== 6) issues.push("Expected all six questions and 32 source response parts.");
  for (const part of parts) {
    const criteria = HSB_2018_MJ_P2_MARKING_CRITERIA[part.id.replace("hsb-2018-mj-p2-", "")];
    if (!criteria || criteria.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or model guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.authoredBySpark !== true || item.sourceSchemeVerified !== false || item.marks !== 1)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || paper?.source?.authoredSchemeSourceSha256 !== sourceSha256) issues.push("Incorrect paper total or source fingerprint.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
