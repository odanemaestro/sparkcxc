// SPARK-authored source-specific marking guide for May/June 2011 Paper 2.
// Not an official CXC scheme; historical health claims are qualified.
const rows = [
  ["q1-p1", ["Names the female Aedes mosquito as the dengue vector.", "Names the female Anopheles mosquito as the malaria vector."]],
  ["q1-p2", ["Identifies dengue virus as the organism that causes dengue."]],
  ["q1-p3", ["Gives one valid dengue sign or symptom.", "Gives a distinct second sign or symptom."]],
  ["q1-p4", ["Gives one suitable dengue-prevention method, such as removing/covering breeding containers or preventing bites."]],
  ["q1-p5", ["Plots all Country X values for the correct months on the supplied grid.", "Uses the graph's stated scale correctly (axis is in hundreds) and positions points accurately.", "Connects points clearly without altering the pre-plotted Country Y line.", "Provides a readable, correctly identified Country X data series."]],
  ["q1-p6", ["Describes the Country X trend with its main rise and fall using the plotted data.", "Describes the Country Y trend with its main rise and fall using the plotted data.", "Makes a valid comparison between the two patterns over time."]],
  ["q1-p7", ["Describes a cautious relationship between tourist arrivals and flu spread in both countries without claiming the graphs prove causation.", "Uses one accurate comparison from the supplied graphs to support the description."]],
  ["q2-p1", ["Names one valid vitamin other than vitamin A.", "Names a distinct second vitamin other than vitamin A.", "Names one valid mineral."]],
  ["q2-p2", ["Names a water-soluble vitamin such as vitamin B or C."]],
  ["q2-p3", ["Names a valid non-vitamin/mineral nutrient such as carbohydrate, protein or fat."]],
  ["q2-p4", ["Names the correct digestion end-product for the nutrient given in part (a)(iii)."]],
  ["q2-p5", ["Gives one accurate function for labelled part A.", "Gives one accurate function for labelled part B."]],
  ["q2-p6", ["Explains that stomach acid provides suitable conditions for protein digestion.", "States that pepsin begins protein breakdown in the stomach.", "Explains that proteins are broken into shorter peptides.", "States that pancreatic/intestinal proteases continue digestion in the small intestine.", "Explains that peptides are finally broken into amino acids for absorption through villi into blood."]],
  ["q2-p7", ["Gives one valid role of amino acids in building/repairing body proteins or tissues.", "Gives a distinct role such as making enzymes, hormones or other molecules."]],
  ["q3-p1", ["Names diffusion as the process moving perfume scent through the air."]],
  ["q3-p2", ["Explains that diffusion moves particles down a concentration gradient without a selectively permeable membrane.", "Distinguishes osmosis as water movement through a selectively permeable membrane down a water-potential gradient."]],
  ["q3-p3", ["Defines movement against a concentration gradient.", "States that active transport uses energy (ATP) and membrane carrier proteins."]],
  ["q3-p4", ["Names one valid location, such as small-intestinal absorption or root-hair mineral uptake."]],
  ["q3-p5", ["Identifies the cell-surface/plasma membrane as the site where transport proteins carry out active transport."]],
  ["q3-p6", ["Explains that pulmonary circulation carries blood between the heart and lungs.", "Links impaired pulmonary blood flow/gas exchange to reduced oxygenation of blood.", "Connects reduced oxygen delivery to breathlessness or fatigue during exercise."]],
  ["q3-p7", ["Explains that weak heart-muscle contraction reduces blood pumped into systemic circulation.", "Links reduced systemic perfusion/oxygen delivery to fatigue or breathlessness.", "Gives a further valid circulatory effect such as reduced pressure/perfusion to organs or muscles."]],
  ["q3-p8", ["Gives one valid lymphatic-system function.", "Gives a distinct second function."]],
  ["q4-p1", ["Labels A as the trachea.", "Labels B as a bronchus.", "Labels C as the alveolar region/air sacs indicated by the figure."]],
  ["q4-p2", ["States that the ribcage moves up on inhalation.", "States that the ribcage moves out on inhalation.", "States that the diaphragm contracts/flattens or moves down."]],
  ["q4-p3", ["Explains that working muscles have high ATP demand and anaerobic respiration may contribute when oxygen supply is insufficient for demand.", "Links this to limited performance/fatigue and recognises smoking can impair oxygen delivery."]],
  ["q4-p4", ["Explains that heart rate rises to deliver more oxygen/glucose to working muscles.", "Explains that increased circulation also helps remove carbon dioxide/heat."]],
  ["q4-p5", ["Links sprinting pain/fatigue to intense metabolic demand and temporary metabolite changes without claiming lactate explains all pain.", "Recognises that post-exercise muscle soreness is not simply caused by lactate accumulation."]],
  ["q4-p6", ["Explains that mouth breathing can increase airflow during high exertion.", "States that nasal breathing filters/warms/humidifies air or advises assessment for persistent breathing difficulty."]],
  ["q4-p7", ["Links smoking to reduced exercise capacity through impaired gas exchange or carbon monoxide binding to haemoglobin."]],
  ["q5-p1", ["Correctly labels oviduct on the female diagram.", "Correctly labels vagina on the female diagram.", "Correctly labels prostate gland on the male diagram.", "Correctly labels urethra on the male diagram.", "States that the male urethra carries urine and semen at different times.", "Contrasts this with separate urinary and reproductive passages in females."]],
  ["q5-p2", ["Describes cervical dilation as the first stage of labour.", "Mentions uterine contractions/opening of the cervix in that stage.", "Describes expulsion/delivery of the baby.", "Describes delivery of the placenta/afterbirth.", "Presents the stages in the correct order with relevant events."]],
  ["q5-p3", ["Names one suitable natural family-planning method.", "States a realistic disadvantage such as lower reliability or need for consistent correct use.", "Gives one valid benefit of family planning to a country.", "Gives a distinct second benefit without asserting contraception harms every baby."]],
  ["q6-p1", ["Defines biodegradable as capable of breakdown by microorganisms.", "Defines landfill as a managed waste-disposal site.", "Defines sewage as wastewater containing human excreta/other wastes.", "Defines pollutant as a harmful substance or energy in the environment.", "Names one valid way to decrease solid-waste volume, such as recycling, composting or reuse.", "Names a distinct second method."]],
  ["q6-p2", ["Explains safe siting away from wells/watercourses/flood zones to reduce contamination.", "Describes a stable slab/cover or fly/odour control that reduces exposure.", "Explains safe containment and management/emptying of waste.", "Links proper construction and location to reduced faecal disease risk."]],
  ["q6-p3", ["States that cholera is caused by ingesting food/water contaminated with Vibrio cholerae.", "Gives one valid sign/symptom such as watery diarrhoea or vomiting.", "Gives a distinct symptom or explains dehydration risk.", "Suggests one safe-water/food/sanitation prevention measure.", "Gives a distinct prevention measure and recommends prompt care/rehydration where illness occurs."]],
];

export const HSB_2011_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "6a5f832283b21b4ba09d7ebf4103ce93169f6693cb6e835ae5a0272d1baddd06";

export function verifyHsb2011MjP2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-2011-mj-p2" || paper?.source?.filename !== "CSEC Human and Social Biology P2 2011 MJ.pdf" || paper?.source?.authoredSchemeId !== "HSB-P2-2011-MJ-SPARK-AUTHORED") issues.push("Source identity mismatch.");
  if (parts.length !== 35 || paper.questions.length !== 6) issues.push("Expected all six questions and 35 source response parts.");
  for (const part of parts) {
    const criteria = HSB_2011_MJ_P2_MARKING_CRITERIA[part.id.replace("hsb-2011-mj-p2-", "")];
    if (!criteria || criteria.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or model guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.authoredBySpark !== true || item.sourceSchemeVerified !== false || item.marks !== 1)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  const offeredMarks = parts.reduce((sum, part) => sum + part.marks, 0);
  if (offeredMarks !== 90 || paper?.source?.authoredSchemeSourceSha256 !== sourceSha256) issues.push("Incorrect paper total or source fingerprint.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks };
}
