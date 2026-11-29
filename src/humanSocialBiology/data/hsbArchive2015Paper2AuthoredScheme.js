// SPARK-authored source-specific marking guide for May/June 2015 Paper 2.
// This is not an official CXC scheme and does not approve final scores.
const rows = [
  ["q1-p1", ["States one valid function of water other than serving as reaction medium.", "States a distinct second function."]],
  ["q1-p2", ["Defines a balanced diet as supplying suitable amounts/proportions of energy and nutrients.", "Relates balance to the person's needs and avoiding deficiency/excess."]],
  ["q1-p3", ["Names one energy-yielding nutrient such as carbohydrate or fat.", "Names a distinct second energy-yielding nutrient."]],
  ["q1-p4", ["Identifies reducing sugar/glucose as present from the heated positive Benedict's test."]],
  ["q1-p5", ["States no reliable positive colour change is expected in unheated Test Tube 2.", "Explains heating is required for Benedict's reducing-sugar test.", "Distinguishes the heated blue-to-orange-red result from the unheated control."]],
  ["q1-p6", ["Selects Group B as the closest balance across the listed macronutrients.", "Uses the table to justify the comparison while recognizing serving size/quality/needs are absent."]],
  ["q1-p7", ["Selects the intended group based on its combined fat/carbohydrate servings and notes this is not a reliable obesity prediction without serving sizes/activity/needs.", "Provides a reason drawn from the table without treating counts as proven incidence."]],
  ["q1-p8", ["Names one plausible non-diet/non-exercise contributor to obesity without blame."]],
  ["q2-p1", ["Identifies A as the marrow/medullary cavity.", "Identifies B as spongy/cancellous bone at the epiphysis."]],
  ["q2-p2", ["Explains hollow bones reduce mass while maintaining strength or aiding efficient movement."]],
  ["q2-p3", ["Names carbon dioxide as one photosynthesis raw material.", "Names water as the other raw material.", "Names glucose/starch or oxygen as one product."]],
  ["q2-p4", ["States green leaf regions turn blue-black with iodine after exposure to light.", "States non-green regions remain yellow-brown/no starch.", "Links starch formation to chlorophyll-dependent photosynthesis.", "Explains starch test result and the role of light/previous destarching."]],
  ["q2-p5", ["Identifies producers (banana/coconut plants) as having greatest biomass.", "States their role as food producers/base of the web."]],
  ["q2-p6", ["Explains energy is lost through respiration/heat, movement, waste or uneaten material.", "Links these losses to less energy available to the next trophic level."]],
  ["q2-p7", ["Gives one plausible consequence of parrot removal consistent with the food-web feeding arrows."]],
  ["q3-p1", ["Gives motor-vehicle exhaust/transport as the source expected by the historical paper, with no claim that it is a timeless global ranking."]],
  ["q3-p2", ["Names one greenhouse gas.", "Names a distinct second greenhouse gas."]],
  ["q3-p3", ["Explains breathing brings oxygen to gas-exchange surfaces and removes carbon dioxide.", "States both the oxygen-in and carbon-dioxide-out function."]],
  ["q3-p4", ["Defines vital capacity as maximum air forcibly expired after deepest inhalation."]],
  ["q3-p5", ["Explains exercise can improve cardiovascular/respiratory fitness or oxygen use.", "Explains smoking damages airways/alveoli or increases mucus/inflammation.", "Links smoking to impaired gas exchange/ventilation.", "Avoids claiming exercise substantially enlarges adult lung capacity in all cases."]],
  ["q3-p6", ["Explains lower oxygen availability at altitude can trigger acclimatisation over time.", "Explains this does not automatically improve sea-level performance and timing/health matter.", "Gives a reasoned answer about the specific training context."]],
  ["q3-p7", ["States pollution can irritate/damage airways or reduce oxygen uptake/transport.", "Links exposure to reduced performance with a relevant example such as carbon monoxide."]],
  ["q4-p1", ["Names systole as chamber contraction.", "Names diastole as chamber relaxation."]],
  ["q4-p2", ["Names atherosclerosis as plaque-associated arterial disease.", "Gives one plausible symptom/consequence while noting early disease can be asymptomatic."]],
  ["q4-p3", ["Names one valid hypertension risk factor.", "Names a distinct second factor."]],
  ["q4-p4", ["Explains narrowed arteries reduce blood flow/oxygen supply to brain tissue.", "Describes one resulting brain-function effect.", "Describes a distinct possible effect or stroke consequence.", "Recognizes outcomes depend on the affected vessel/severity."]],
  ["q4-p5", ["Selects Golda based on persistently elevated post-meal glucose in the figure.", "Explains the comparison is a model and not a clinical diagnostic test.", "Uses the graph's glucose pattern as evidence."]],
  ["q4-p6", ["Describes inserting human insulin gene/recombinant DNA into a microorganism.", "Explains cultured microorganisms produce insulin that is harvested/purified."]],
  ["q5-p1", ["Names gametogenesis/meiosis as egg and sperm formation.", "States haploid gametes fuse at fertilisation.", "Explains fertilisation restores the diploid chromosome number."]],
  ["q5-p2", ["Names crossing over or independent assortment as one source of genetic variation.", "Names a distinct process such as the other meiotic process or random fertilisation.", "Gives one population-level benefit of variation, such as adaptation potential."]],
  ["q5-p3", ["Gives one relevant family-planning advantage for the couple.", "Gives a distinct second advantage.", "Gives a distinct third advantage without imposing a preferred family size."]],
  ["q5-p4", ["Explains one country-level benefit of voluntary family planning.", "Explains a distinct second population benefit.", "Explains a distinct third benefit.", "Links each benefit to health, education, work or services.", "Uses informed-choice/non-coercive language.", "Provides a further distinct supporting detail."]],
  ["q6-p1", ["Identifies stage A as egg and stage B as pupa from the life-cycle crop.", "Gives a plausible duration for interval I, allowing source/environmental variability.", "Gives a plausible duration for interval II.", "Gives a plausible duration for interval III.", "Gives a plausible duration for interval IV.", "Does not treat durations as fixed without temperature/moisture/food conditions."]],
  ["q6-p2", ["States one plausible gastroenteritis symptom.", "States a distinct second symptom.", "States a distinct third symptom.", "Explains that gastroenteritis has multiple possible infectious/toxin causes rather than one universal organism."]],
  ["q6-p3", ["Names one other plausible gastroenteritis-causing disease/agent.", "Explains one prevention method such as handwashing/safe water.", "Explains a distinct prevention measure such as thorough cooking/food hygiene.", "Links actions to interrupting faecal-oral/foodborne transmission.", "Gives practical, accurate guidance without overclaiming a diagnosis."]],
];

export const HSB_2015_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "c194ee00a9be7b1764882d4548238053c6d7d7c4db320169cacaef19bfb6fc87";

export function verifyHsb2015MjP2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-2015-mj-p2" || paper?.source?.filename !== "CSEC Human and Social Biology P2 2015 MJ.pdf" || paper?.source?.authoredSchemeId !== "HSB-P2-2015-MJ-SPARK-AUTHORED") issues.push("Source identity mismatch.");
  if (parts.length !== 35 || paper.questions.length !== 6) issues.push("Expected all six questions and 35 source response parts.");
  for (const part of parts) {
    const criteria = HSB_2015_MJ_P2_MARKING_CRITERIA[part.id.replace("hsb-2015-mj-p2-", "")];
    if (!criteria || criteria.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or model guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.authoredBySpark !== true || item.sourceSchemeVerified !== false || item.marks !== 1)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || paper?.source?.authoredSchemeSourceSha256 !== sourceSha256) issues.push("Incorrect paper total or source fingerprint.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
