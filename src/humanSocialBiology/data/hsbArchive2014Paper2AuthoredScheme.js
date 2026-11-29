// SPARK-authored source-specific marking guide for May/June 2014 Paper 2.
// Not an official CXC scheme; historical source issues remain qualified.
const rows = [
  ["q1-p1", ["Gives one valid non-sexual transmission route, such as contaminated needles or blood.", "Gives a distinct valid route, such as parent-to-child transmission during pregnancy, birth or breastfeeding."]],
  ["q1-p2", ["Identifies CD4 T-helper lymphocytes (white blood cells) as the cells targeted by HIV."]],
  ["q1-p3", ["Gives one plausible AIDS-related sign, symptom or opportunistic illness.", "Gives a distinct second sign, symptom or opportunistic illness."]],
  ["q1-p4", ["Explains that ‘venereal’ is historical terminology for sexually transmitted infection; award credit for correcting the premise that HIV/AIDS is excluded, since HIV can be sexually transmitted and is an STI."]],
  ["q1-p5", ["Includes an appropriate graph title and accurately labelled country and AIDS-death axes.", "Uses a suitable even scale and plots the supplied death values accurately.", "Shows clearly separated bars for all seven countries with heights matching the data."]],
  ["q1-p6", ["Identifies Haiti as having the highest number living with HIV/AIDS in the supplied table."]],
  ["q1-p7", ["Identifies Barbados as having the lowest number of AIDS deaths in the supplied table."]],
  ["q1-p8", ["Gives one plausible explanation for the lower estimate, such as differences in treatment or prevention access.", "Explains the comparison cautiously and does not claim that the table proves a cause."]],
  ["q1-p9", ["Identifies a plausible tourism effect, such as workforce illness/absence or reduced visitor confidence.", "Links the effect to tourism activity or income without implying HIV spreads through casual contact."]],
  ["q2-p1", ["Names A as the nucleus.", "Names B as endoplasmic reticulum."]],
  ["q2-p2", ["Gives one accurate function of chloroplast C.", "Gives one accurate function of mitochondrion D."]],
  ["q2-p3", ["Identifies genetic material (DNA or RNA) as a feature shared by viruses and plant cells."]],
  ["q2-p4", ["Gives one valid virus–plant-cell difference, such as a virus being acellular and much smaller.", "Gives a distinct difference, such as plant cells having cytoplasm and organelles while viruses have a protein coat."]],
  ["q2-p5", ["Identifies Y as a nerve cell/neuron."]],
  ["q2-p6", ["Classifies the pictured cells as differentiated/specialised cells."]],
  ["q2-p7", ["Names one illustrated characteristic of living things, such as movement or respiration.", "Names a distinct second characteristic shown by the scenario.", "Names a distinct third characteristic shown by the scenario."]],
  ["q2-p8", ["Concludes that a flame is not a living organism because it is not made of cells and lacks biological life processes.", "Explains that movement, growth or spreading by sparks alone does not establish life.", "Gives a further accurate distinction, such as lack of heredity or biological homeostasis."]],
  ["q3-p1", ["Names A as the liver.", "States one accurate function of the liver.", "Names B as the oesophagus.", "States that the oesophagus moves food to the stomach by peristalsis."]],
  ["q3-p2", ["Names one food group whose digestion is affected, such as carbohydrate, protein or fat."]],
  ["q3-p3", ["States one health effect consistent with the nutrient named in part (b)(i)."]],
  ["q3-p4", ["Identifies Test Tube 1 as the tube in which starch is digested."]],
  ["q3-p5", ["Explains that boiling denatures the amylase in Test Tube 2.", "Links denaturation to loss of the enzyme's functional active site.", "Explains that Test Tube 3 contains no amylase to digest the starch.", "States that starch digestion requires active amylase under suitable conditions."]],
  ["q3-p6", ["Explains that chewing mechanically breaks food into smaller pieces.", "Links smaller pieces to increased surface area for enzyme action.", "Explains that saliva mixes with food and starts starch digestion; may also note choking risk from large pieces."]],
  ["q3-p7", ["Identifies the small intestine as the site of the final stages of starch digestion."]],
  ["q4-p1", ["States that meiosis halves/reduces the chromosome number.", "States that each human gamete has 23 chromosomes."]],
  ["q4-p2", ["Identifies germ-line/reproductive cells in the gonads as the cells that undergo meiosis."]],
  ["q4-p3", ["Gives one accurate difference between mitosis and meiosis.", "Gives a distinct second accurate difference."]],
  ["q4-p4", ["Names Down syndrome/trisomy 21 or another valid condition caused by an extra chromosome."]],
  ["q4-p5", ["Identifies approximately days 1–5 in the displayed 28-day model as the menstruation period."]],
  ["q4-p6", ["Describes follicle/ovum development in the ovary.", "Places it in the approximate follicular period shown as the uterine lining thickens."]],
  ["q4-p7", ["States that ovarian hormone levels fall when pregnancy does not occur.", "Identifies the breakdown of the corpus luteum as the reason for the fall.", "Links the fall in hormones to shedding of the uterine lining/new cycle.", "Interprets the plotted days 14–28 as a simplified model rather than a fixed cycle for everyone."]],
  ["q4-p8", ["Names luteinising hormone (LH) as the pituitary hormone controlling ovulation.", "Reads approximately day 14 as ovulation in the supplied diagram."]],
  ["q5-p1", ["Identifies the female Aedes aegypti mosquito as the main dengue vector.", "Gives one valid dengue symptom.", "Gives a distinct second valid dengue symptom."]],
  ["q5-p2", ["Explains that a mosquito first feeds on a person with dengue virus.", "States that the virus infects/replicates in the mosquito.", "Explains that an infected mosquito can transmit the virus while feeding on another person."]],
  ["q5-p3", ["Identifies poor rubbish storage/accumulation as supporting vectors or rodents.", "Explains how pathogens can contaminate food, hands, soil or water.", "Links shared exposure to spread while noting symptoms alone do not identify one disease."]],
  ["q5-p4", ["Suggests one practical community measure and explains how it reduces disease spread.", "Suggests a distinct second measure with a relevant reason.", "Suggests a distinct third measure with a relevant reason.", "Connects actions to safe waste, food or water handling.", "Includes a relevant prevention measure such as handwashing, rodent/vector control or public-health support.", "Keeps advice safe and suitable for the community context."]],
  ["q6-p1", ["Defines pollution as harmful introduction of substances or energy into the environment.", "Gives one valid example of a water pollutant.", "Gives a distinct valid example or clarifies the harm to organisms/ecosystems."]],
  ["q6-p2", ["Identifies nutrient-rich runoff, such as nitrates or phosphates, as a cause.", "Explains rapid algal growth/algal bloom.", "Explains that decomposition lowers dissolved oxygen and harms aquatic life."]],
  ["q6-p3", ["Links floodwater to sewage, animal waste or pathogens contaminating crops.", "Suggests one safe preventive action and explains its value.", "Suggests a distinct second preventive action.", "Explains how the actions reduce exposure, such as discarding unsafe produce or using safe water.", "Includes safe handling/cooking advice without claiming it removes chemical contamination."]],
  ["q6-p4", ["Describes safe supervised sampling with sterile equipment and a validated bacterial test.", "Names a suitable method such as membrane filtration or a presence/absence test.", "Suggests one appropriate water treatment method, such as boiling or approved chlorination.", "Suggests a distinct safe treatment method or explains its limitations and the risk of recontamination."]],
];

export const HSB_2014_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "90eb8d296749cdf0b0e74934912debc211032f1b60b71b8f07e4455e4b48c253";

export function verifyHsb2014MjP2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-2014-mj-p2" || paper?.source?.filename !== "CSEC Human and Social Biology P2 2014 MJ.pdf" || paper?.source?.authoredSchemeId !== "HSB-P2-2014-MJ-SPARK-AUTHORED") issues.push("Source identity mismatch.");
  if (parts.length !== 40 || paper.questions.length !== 6) issues.push("Expected all six questions and 40 source response parts.");
  for (const part of parts) {
    const criteria = HSB_2014_MJ_P2_MARKING_CRITERIA[part.id.replace("hsb-2014-mj-p2-", "")];
    if (!criteria || criteria.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or model guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.authoredBySpark !== true || item.sourceSchemeVerified !== false || item.marks !== 1)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  const offeredMarks = parts.reduce((sum, part) => sum + part.marks, 0);
  if (offeredMarks !== 90 || paper?.source?.authoredSchemeSourceSha256 !== sourceSha256) issues.push("Incorrect paper total or source fingerprint.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks };
}
