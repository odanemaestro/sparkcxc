// SPARK-authored source-specific marking guide for May/June 2020 Paper 2.
// Not an official CXC scheme; criteria are for teaching/review and are not score approval.
const rows = [
  ["q1-p1", ["Identifies atherosclerosis/plaque buildup in the artery."]],
  ["q1-p2", ["Explains that plaque narrows or stiffens the artery.", "Links the reduced elasticity/narrowing to increased resistance and blood pressure."]],
  ["q1-p3", ["Names a relevant fatal cardiovascular event, such as heart attack or stroke."]],
  ["q1-p4", ["States one relevant non-diet risk factor.", "States a distinct second risk factor."]],
  ["q1-p5", ["Selects oatmeal with fruit for breakfast.", "Selects grilled fish with rice/vegetables and water for lunch.", "Selects fish soup with vegetables for dinner.", "Selects mango for the snack."]],
  ["q1-p6", ["Reads an approximate percentage from the year-2000 non-communicable-disease slices, excluding accidents; accept a value consistent with the printed chart."]],
  ["q1-p7", ["Compares the source chart accurately: infectious diseases were more prominent among listed causes in 1900, while non-communicable diseases predominated in 2000.", "States the comparison clearly and does not classify accidents/violence as diseases."]],
  ["q1-p8", ["Gives one plausible population-level explanation for the change, such as sanitation, vaccination, antibiotics, life expectancy, lifestyle or diagnosis/reporting.", "Gives a distinct plausible explanation without claiming the historical chart proves causation."]],
  ["q2-p1", ["Lists one accepted characteristic of living organisms.", "Lists a distinct second characteristic.", "Lists a distinct third characteristic.", "Lists a distinct fourth characteristic."]],
  ["q2-p2", ["Names chloroplast as a plant-cell structure absent from animal cells.", "Names cellulose cell wall (accepted in the syllabus's broad organelle wording) as a plant-cell structure absent from animal cells."]],
  ["q2-p3", ["Chooses the setup receiving light for the greater photosynthesis rate, with a reason consistent with the displayed setup; accepts a qualified alternative if ambient light/control ambiguity is noted."]],
  ["q2-p4", ["States the glowing splint relights in the oxygen-positive setup.", "States it does not relight (or shows no oxygen test) in the comparison setup, with the setup limitation acknowledged where relevant."]],
  ["q2-p5", ["Identifies oxygen as the gas intended for Experiment B.", "Names photosynthesis as the process producing oxygen, while recognising that bubbles alone do not identify the gas."]],
  ["q2-p6", ["Uses the positive glowing-splint oxygen test as evidence.", "Links oxygen in the collected gas to photosynthesis and notes that the conclusion depends on a valid control/lighting condition."]],
  ["q2-p7", ["Identifies the comparison setup without the photosynthesis condition as the intended control (likely B from source art).", "Explains that it provides a baseline/comparison; does not assume it was dark when the figure does not show shielding."]],
  ["q3-p1", ["Correctly identifies the structure at gland label A from the source crop.", "Correctly identifies the structure at gland label B from the source crop."]],
  ["q3-p2", ["Names follicle-stimulating hormone (FSH).", "Gives one correct adrenaline function, such as increasing heart rate or mobilising energy."]],
  ["q3-p3", ["States one accurate difference between endocrine and nervous signalling.", "Explains the contrasting signal route, speed or duration accurately."]],
  ["q3-p4", ["Suggests the source-intended underactive-thyroid/hypothyroidism interpretation, qualified by the unusual source ranges and clinical uncertainty."]],
  ["q3-p5", ["Identifies the low thyroxine result (1.8 µg/dL) as evidence from the supplied table; may also cite its TSH value with appropriate caveat."]],
  ["q3-p6", ["Names one plausible hypothyroidism symptom.", "Names a distinct second symptom.", "Names a distinct third symptom; symptoms are not treated as diagnostic."]],
  ["q3-p7", ["Gives a qualified yes/no response about pituitary malfunction, recognising low T4 with a normal-range TSH may warrant evaluation.", "Uses the supplied values or the limits of a single historical test to justify the answer without asserting a definitive cause."]],
  ["q3-p8", ["Advises against increasing replacement dose solely to lose weight.", "Explains that dose changes require clinician review/testing and excess hormone can harm."]],
  ["q4-p1", ["Names one body cell type in which mitosis occurs.", "Names a suitable body cell that does not undergo mitosis, such as a mature red blood cell."]],
  ["q4-p2", ["Matches haploid to the one-set chromosome condition shown.", "Matches diploid to the two-set condition shown.", "Matches DNA duplication to the pre-meiosis replication stage shown in the source crop."]],
  ["q4-p3", ["States one valid source of meiotic variation, such as crossing over or independent assortment."]],
  ["q4-p4", ["Identifies Barry as hh under the question's simplified model.", "Identifies his father as hh.", "Gives the mother's possible genotype(s) consistently with the information; do not infer a phenotype not stated."]],
  ["q4-p5", ["Completes the gamete/cross entries consistently for a stated parental genotype.", "Gives the offspring genotype outcomes consistently with that cross.", "States a conditional hitchhiker-thumb probability; for Hh × hh it is 50%, while an hh mother gives 100% under the simplified model."]],
  ["q4-p6", ["Identifies continuous variation from the range of thumb-bending angles.", "Explains that the values form a continuum/range, while noting a histogram alone does not establish cause."]],
  ["q4-p7", ["States a justified phenotype explanation that may include both genes and environment/development, and rejects an unsupported single-cause conclusion from the graph."]],
  ["q5-p1", ["Defines homeostasis as maintaining internal conditions within suitable limits.", "Includes stability despite changes in the internal/external environment."]],
  ["q5-p2", ["Names one major excretory organ.", "Names a distinct second major excretory organ."]],
  ["q5-p3", ["Names one excretory product.", "Names a distinct second excretory product."]],
  ["q5-p4", ["Identifies diabetes mellitus as the likely intended condition.", "Explains that glucose in urine can draw water into urine after renal threshold is exceeded.", "Links excess urine water loss to dehydration.", "Links dehydration/increased blood osmolarity to thirst.", "Avoids treating urine glucose alone as a clinical diagnosis."]],
  ["q5-p5", ["Explains that osmoreceptors detect increased blood osmolarity/water need.", "States that thirst is stimulated.", "Identifies ADH release from the posterior pituitary.", "Links ADH to greater kidney water reabsorption and restoration of balance."]],
  ["q6-p1", ["Defines a pollutant as a harmful substance or energy introduced into the environment.", "Links it to adverse environmental change/effects."]],
  ["q6-p2", ["Names one air pollutant other than carbon dioxide.", "Names a distinct second air pollutant."]],
  ["q6-p3", ["Identifies one plausible source of air pollution.", "Identifies a distinct second source."]],
  ["q6-p4", ["Explains that annual vacation journeys may cover longer distances and/or use higher-emission modes than daily commuting.", "Acknowledges the pie chart lacks distance/mode/occupancy data, so the explanation is plausible rather than demonstrated.", "Suggests one practical lower-emission commute option.", "Suggests a distinct second practical option.", "Keeps the response tied to reducing transport emissions."]],
  ["q6-p5", ["Gives one marine-ecosystem benefit of reducing single-use plastics, such as less ingestion, entanglement or persistent litter.", "Explains a related effect on organisms/habitat.", "Gives a distinct community benefit, such as cleaner waterways or lower cleanup burden.", "Explains the community benefit without claiming the ban alone eliminates marine pollution."]],
];

export const HSB_2020_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "6047b2bba3d2b1a1d5a71a9bb6f0b113dc7cbb2f5321e541a2144a9891b18d52";

export function verifyHsb2020MjP2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-2020-mj-p2" || paper?.source?.filename !== "CSEC Human and Social Biology P2 2020 MJ.pdf") issues.push("Source identity mismatch.");
  if (parts.length !== 40 || paper.questions.length !== 6) issues.push("Expected all six questions and 40 source response parts.");
  for (const part of parts) {
    const criteria = HSB_2020_MJ_P2_MARKING_CRITERIA[part.id.replace("hsb-2020-mj-p2-", "")];
    if (!criteria || criteria.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or model guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.authoredBySpark !== true || item.sourceSchemeVerified !== false || item.marks !== 1)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || paper?.source?.authoredSchemeSourceSha256 !== sourceSha256) issues.push("Incorrect paper total or source fingerprint.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
