// SPARK-authored source-specific marking guide for May/June 2016 Paper 2.
// The examiner report informs teaching, but this is not an official CXC scheme.
const rows = [
  ["q1-p1", ["Names iodine solution as the starch test."]],
  ["q1-p2", ["Names one suitable starchy food other than potato/cassava.", "Names a distinct second starchy food."]],
  ["q1-p3", ["Selects fish as a protein source for growth and tissue repair."]],
  ["q1-p4", ["Names sodium or potassium hydroxide as one Biuret reagent.", "Names copper(II) sulphate as the second reagent (or identifies Biuret reagent appropriately)."]],
  ["q1-p5", ["Includes a suitable title and labels for the graph.", "Labels axes with disease categories and hundreds of children.", "Uses a sensible scale and plots all Country X/Y values accurately."]],
  ["q1-p6", ["Identifies Country X as higher for both marasmus and kwashiorkor from the table."]],
  ["q1-p7", ["Adds the four disease counts and identifies Country Y as the lower overall total."]],
  ["q1-p8", ["Identifies vitamin A as the nutrient related to night blindness.", "Gives a valid source such as carrots/orange vegetables or dark-green leafy vegetables."]],
  ["q1-p9", ["Names one plausible overeating/inactivity-associated disease.", "Names a distinct second disease."]],
  ["q2-p1", ["Defines diffusion as net particle movement from higher to lower concentration.", "States movement is down a concentration gradient."]],
  ["q2-p2", ["Defines osmosis as net movement of water through a selectively permeable membrane.", "States movement from dilute/high-water-potential to more concentrated/lower-water-potential solution."]],
  ["q2-p3", ["States one difference in the substance/particles that move.", "States a distinct difference such as osmosis requiring a selectively permeable membrane."]],
  ["q2-p4", ["Identifies Figure 2 as the osmosis diagram."]],
  ["q2-p5", ["Predicts the beaker level falls as water enters the Visking tubing.", "Explains movement toward the more concentrated sugar solution by osmosis."]],
  ["q2-p6", ["Names one human organ outside the small intestine where diffusion occurs.", "Names a distinct second organ and/or valid site, such as lungs or kidneys."]],
  ["q2-p7", ["Explains villi increase absorptive surface area.", "Explains thin epithelium shortens diffusion distance.", "Links capillary supply to absorption/transport of water-soluble nutrients.", "Links lacteal or other correct structure to fat-product uptake."]],
  ["q3-p1", ["Names carbon dioxide as an aerobic-respiration product.", "Names water as the other product.", "Does not list oxygen as a product."]],
  ["q3-p2", ["Names lactic acid as human muscle anaerobic-respiration product.", "Names ethanol and/or carbon dioxide when explicitly answering for yeast; accepts context-appropriate syllabus answer.", "Links the answer to the correct organism/context rather than mixing pathways."]],
  ["q3-p3", ["Selects Figure B as inspiration from the rib-cage drawing."]],
  ["q3-p4", ["States external intercostals contract/ribs move up and out.", "States diaphragm contracts/flattens.", "Links these changes to increased thoracic volume and lower pressure.", "States air moves into the lungs down the pressure gradient."]],
  ["q3-p5", ["Identifies asthma as the likely condition."]],
  ["q3-p6", ["Names one valid asthma trigger other than smoke.", "Names a distinct second trigger."]],
  ["q3-p7", ["Names a plausible hospital treatment such as a bronchodilator/nebulizer or oxygen, as appropriate to severity."]],
  ["q4-p1", ["Identifies meiosis from the cell-division figure."]],
  ["q4-p2", ["States sex cells/gametes are produced."]],
  ["q4-p3", ["States diploid parent/haploid daughter numbers consistent with human cells (46 and 23) or explains the simplified figure's schematic counts consistently.", "Distinguishes the source drawing from real human chromosome totals where needed."]],
  ["q4-p4", ["Names X chromosome as one possible paternal contribution.", "Names Y chromosome as the other possible contribution."]],
  ["q4-p5", ["Explains testes remain cooler than core temperature.", "Links the temperature difference to normal sperm production/development.", "Explains the biological advantage without implying the testes are injury-proof."]],
  ["q4-p6", ["Explains epididymis stores/matures sperm.", "Explains seminal vesicles add nutrient-rich seminal fluid.", "Explains prostate adds fluid that supports sperm and contributes to semen."]],
  ["q4-p7", ["Names HPV vaccination as a prevention measure.", "Names cervical screening/Pap testing as a distinct protection/detection measure."]],
  ["q4-p8", ["Names one valid STI other than the source-mentioned infection."]],
  ["q5-p1", ["Names Plasmodium as the parasite.", "Identifies liver as one affected tissue/organ.", "Identifies red blood cells as the other affected site."]],
  ["q5-p2", ["States one plausible malaria symptom.", "States a distinct second symptom.", "States a distinct third symptom."]],
  ["q5-p3", ["Identifies a plausible food/waterborne illness such as gastroenteritis or cholera, without forcing a unique diagnosis.", "Names a plausible causative organism consistent with the proposed illness.", "Explains one plausible route from contaminated oysters/water.", "Explains a distinct possible route or source limitation.", "Recommends one practical food/water-safety prevention step.", "Recommends a distinct second prevention step, such as safe water, hygiene or thorough cooking.", "Does not diagnose from the vignette alone and gives prevention advice accurately.", "Provides a further relevant transmission/prevention point.", "Links the case symptoms to a plausible water/foodborne route without overclaiming certainty."]],
  ["q6-p1", ["Describes one valid water-cycle transfer involving the atmosphere.", "Explains the process/phase change for that transfer.", "Describes a distinct second transfer.", "Explains the second process.", "Describes a distinct third transfer.", "Explains the third process, such as evaporation, transpiration or condensation/precipitation."]],
  ["q6-p2", ["Identifies nutrient enrichment/eutrophication as a likely cause.", "Explains plant/algal growth reduces light to submerged plants.", "Explains dead plant matter is decomposed by microorganisms.", "Links decomposition to dissolved-oxygen depletion.", "Links low oxygen to fish deaths."]],
  ["q6-p3", ["Explains chemicals enter organisms at a lower trophic level.", "Explains accumulation through feeding/food-chain transfer.", "Explains concentration may rise at higher trophic levels (biomagnification).", "Identifies harm to predators/humans consuming contaminated organisms."]],
];

export const HSB_2016_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "86061a43e4373c1ead31cc3ed1482b1516991f1508306bbdf86ae4389fcf45ba";

export function verifyHsb2016MjP2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-2016-mj-p2" || paper?.source?.filename !== "CSEC Human and Social Biology P2 2016 MJ.pdf" || paper?.source?.authoredSchemeId !== "HSB-P2-2016-MJ-SPARK-AUTHORED") issues.push("Source identity mismatch.");
  if (parts.length !== 37 || paper.questions.length !== 6) issues.push("Expected all six questions and 37 source response parts.");
  for (const part of parts) {
    const criteria = HSB_2016_MJ_P2_MARKING_CRITERIA[part.id.replace("hsb-2016-mj-p2-", "")];
    if (!criteria || criteria.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or model guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.authoredBySpark !== true || item.sourceSchemeVerified !== false || item.marks !== 1)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || paper?.source?.authoredSchemeSourceSha256 !== sourceSha256) issues.push("Incorrect paper total or source fingerprint.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
