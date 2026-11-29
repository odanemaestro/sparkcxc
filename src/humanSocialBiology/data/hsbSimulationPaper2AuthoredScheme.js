// SPARK-authored marking criteria for the original Paper 2 simulation.
// This teaching key is not an official CXC scheme and does not enable scoring.
const rows = [
  ["q1-p1", ["States that nitrate increases downstream with reference to the readings.", "States that dissolved oxygen or fish count decreases downstream with reference to the readings."]],
  ["q1-p2", ["Explains that untreated sewage adds organic matter to the stream.", "States that decomposer microorganisms feed on/break down the organic matter.", "Explains that microbial respiration uses dissolved oxygen.", "Links falling oxygen to stress or harm to aquatic organisms."]],
  ["q1-p3", ["Identifies fertilizer runoff after rain as a route for nitrate to enter the water.", "Identifies animal manure/waste washing into drains or stream as a route.", "Identifies a distinct plausible farming runoff route into the water."]],
  ["q1-p4", ["Recommends sewage treatment before discharge or another valid wastewater action.", "Recommends a distinct stream-protection action such as restoring vegetated buffers.", "Recommends a third distinct action such as careful fertilizer use or monitoring."]],
  ["q1-p5", ["Identifies the single sampling morning/no repeated readings as a limitation.", "Identifies other differences between sites or possible pollution sources as a limitation.", "Identifies variation in fish counts/observation or absence of direct source testing as a limitation."]],
  ["q2-p1", ["States one valid function of carbohydrates, such as supplying energy.", "States a distinct function, such as energy storage or fibre supporting gut movement.", "States a third distinct valid function."]],
  ["q2-p2", ["Names iodine solution as the reagent for starch.", "Describes adding iodine to the food sample.", "States that a blue-black colour is a positive result.", "Interprets the colour change as starch being present."]],
  ["q2-p3", ["Links villi/microvilli to increased surface area.", "Links thin epithelium to a short absorption path.", "Links rich blood-capillary supply to transport of absorbed nutrients.", "Identifies lacteals as absorbing many fat-digestion products."]],
  ["q2-p4", ["States that the liver continues to produce bile after gall-bladder removal.", "States that the gall bladder normally stores/concentrates bile.", "Explains that bile is not stored for a large meal-time release after removal.", "Explains that bile emulsifies fat but does not itself digest it."]],
  ["q3-p1", ["Identifies activity/time condition as the independent variable.", "Identifies breathing rate as a dependent variable.", "Identifies pulse rate as the second dependent variable."]],
  ["q3-p2", ["States that breathing rate increased from 14 to 26 breaths per minute after activity.", "States that pulse increased from 72 to 112 beats per minute.", "States that both rates fell toward resting values after three minutes.", "Notes accurately that neither rate had fully returned to baseline."]],
  ["q3-p3", ["Explains that working muscles need more energy/ATP.", "Links increased respiration to greater oxygen and glucose demand.", "Explains that faster circulation delivers more oxygen/glucose to muscles.", "Explains that faster breathing/circulation helps remove extra carbon dioxide."]],
  ["q3-p4", ["Names one fair-control measure, such as keeping activity/duration consistent.", "Names a distinct measure, such as using the same rest period or counting interval.", "Names a repeated-trial/consistent-instruction measure.", "Includes an appropriate safety measure such as stopping if unwell and avoiding fitness judgements."]],
  ["q4-p1", ["Names antidiuretic hormone (ADH).", "Identifies the posterior pituitary as the release site (ADH is made in the hypothalamus)."]],
  ["q4-p2", ["States one plausible sign consistent with dehydration.", "States a distinct plausible sign.", "States a third plausible sign without treating signs as a diagnosis."]],
  ["q4-p3", ["Explains that dehydration raises blood concentration/water potential stimulus.", "States that more ADH is released.", "Explains that kidney tubules/collecting ducts become more permeable to water.", "Links increased reabsorption to smaller-volume, more concentrated urine."]],
  ["q4-p4", ["States one safe action such as resting in shade/cooler place.", "States a distinct action such as drinking safe water regularly.", "States a further action, such as seeking help if symptoms worsen."]],
  ["q4-p5", ["States one kidney function besides water balance.", "States a distinct second function.", "States a distinct third function."]],
  ["q5-p1", ["Identifies T and t as the possible gametes from the Tt parent.", "Identifies t as the only gamete from the tt parent.", "Shows the gametes are haploid alleles/one allele per gamete."]],
  ["q5-p2", ["Shows a valid Tt × tt cross/Punnett square with the two possible genotypes.", "Identifies Tt and tt as the offspring genotypes.", "States the expected proportions as 1:1/50% each."]],
  ["q5-p3", ["States that each fertilisation is a separate event.", "Explains that gamete fusion is by chance.", "States that each child has the same probability while a small family may not match the ratio exactly.", "Gives a clear explanation of probability rather than a guaranteed sequence."]],
  ["q5-p4", ["Gives one appropriate antenatal-health measure, such as attending qualified appointments.", "Gives a distinct safe action about medicines, infection risks or seeking care.", "Gives a suitable nutrition measure without prescribing individual doses.", "Gives a distinct health-support measure such as avoiding alcohol/tobacco.", "Avoids claiming any measure guarantees a pregnancy outcome."]],
  ["q6-p1", ["Defines a sign as observable/measurable by another person.", "Gives a valid sign example such as measured fever or rash.", "Defines a symptom as experienced and reported by the person."]],
  ["q6-p2", ["Gives one valid transmission route.", "Gives a distinct route with a suitable example.", "Gives a third distinct route.", "Gives a fourth distinct route without repeating the same mechanism."]],
  ["q6-p3", ["Recommends one practical measure appropriate to a route, such as hand hygiene.", "Recommends a distinct measure, such as safe food/water or ventilation.", "Recommends a distinct measure such as vaccination, vector control or staying home when acutely ill.", "Recommends a further appropriate action such as qualified testing/treatment."]],
  ["q6-p4", ["Explains that illness is not proof of irresponsible behaviour.", "Explains that stigma can deter testing, care or honest discussion.", "States that private health information should not be exposed.", "Links respectful, accurate communication to trust and prevention."]],
];

export const HSB_SIMULATION_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
export const HSB_SIMULATION_P2_AUTHORED_SCHEME_ID = "HSB-SPARK-P2-01-AUTHORED";

export function verifyHsbSimulationPaper2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-spark-practice-p2-01" || paper?.source?.authoredSchemeId !== HSB_SIMULATION_P2_AUTHORED_SCHEME_ID) issues.push("Simulation source identity mismatch.");
  if (paper?.questions.length !== 6 || parts.length !== 26) issues.push("Expected six questions and 26 response parts.");
  for (const part of parts) {
    const criteria = HSB_SIMULATION_P2_MARKING_CRITERIA[part.id.replace("hsb-spark-p2-01-", "")];
    if (!criteria || criteria.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.marks !== 1 || item.authoredBySpark !== true || item.sourceSchemeVerified !== false)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  const offeredMarks = parts.reduce((sum, part) => sum + part.marks, 0);
  if (offeredMarks !== 90 || paper?.totalMarks !== 90 || paper?.source?.gradingVerified !== false) issues.push("Incorrect offered marks or grading state.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks };
}
