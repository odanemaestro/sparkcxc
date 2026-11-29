// SPARK-authored source-specific marking guide for May/June 2013 Paper 2.
// Not an official CXC scheme; historical health and biology claims are qualified.
const rows = [
  ["q1-p1", ["Expands HIV as human immunodeficiency virus.", "Expands AIDS as acquired immunodeficiency syndrome."]],
  ["q1-p2", ["Gives one valid route such as contaminated needles or blood products.", "Gives a distinct route such as parent-to-child transmission."]],
  ["q1-p3", ["Gives one plausible AIDS-related symptom or opportunistic illness.", "Gives a distinct second symptom or illness."]],
  ["q1-p4", ["Provides a suitable title and accurately labelled age-group and death axes.", "Uses an even scale and plots the four supplied values accurately.", "Shows clearly separated bars with heights matching the data."]],
  ["q1-p5", ["States that deaths were highest in ages 25–34 (750).", "Makes one accurate comparison with another age group and its value.", "Makes a further accurate comparison/order using the supplied figures."]],
  ["q1-p6", ["Gives one distinct socioeconomic effect, such as reduced workforce or household income.", "Gives a distinct effect such as increased caregiving/orphanhood or health-service costs.", "Gives a third distinct national effect such as lost skills, productivity or tax revenue."]],
  ["q2-p1", ["Gives one correct structural difference between plant and animal cells.", "Gives a distinct second difference."]],
  ["q2-p2", ["Identifies the specialised cell as a sperm cell."]],
  ["q2-p3", ["Links the flagellum to movement toward the ovum.", "Links mitochondria to energy for movement.", "Links the acrosome's enzymes to penetration of egg coverings.", "Links the haploid nucleus to carrying paternal genetic material."]],
  ["q2-p4", ["Names one valid characteristic of living organisms other than respiration or feeding.", "Names a distinct second characteristic.", "Names a distinct third characteristic."]],
  ["q2-p5", ["Explains that a car does not carry out enzyme-controlled cellular respiration in living cells.", "Distinguishes fuel combustion from biological release of energy from food.", "Explains that a car does not feed on and assimilate nutrients.", "Distinguishes fuel from food/nutrients used by a living organism.", "Concludes that oxygen use, exhaust or movement alone do not make a car living."]],
  ["q3-p1", ["Names a valid digestive enzyme and its substrate/action.", "States a correct function of that enzyme.", "Names a distinct valid digestive enzyme and its substrate/action.", "States a correct function of the second enzyme."]],
  ["q3-p2", ["Identifies mechanical digestion as the type performed by teeth."]],
  ["q3-p3", ["Identifies molars as mainly responsible for mechanical breakdown by chewing."]],
  ["q3-p4", ["Reads an approximate temperature near the plotted activity peak.", "Reads an approximate pH near the plotted activity peak."]],
  ["q3-p5", ["Explains that high temperature denatures the enzyme and changes its active site."]],
  ["q3-p6", ["Explains the role of pancreatic beta cells in insulin production.", "Explains that inadequate insulin impairs blood-glucose regulation.", "Distinguishes Type 1 autoimmune beta-cell loss from the simplified source claim.", "Recognises Type 2 insulin resistance/multiple risk factors and avoids blaming food intake as the sole cause."]],
  ["q3-p7", ["Gives one appropriate non-medication management strategy and explains its relevance.", "Gives a distinct second strategy without implying prescribed care should stop."]],
  ["q4-p1", ["Identifies mitosis as the division producing genetically similar daughter cells."]],
  ["q4-p2", ["States that human mitosis produces daughter cells with 46 chromosomes."]],
  ["q4-p3", ["Identifies somatic/body cells as cells in which mitosis occurs."]],
  ["q4-p4", ["Names crossing over/recombination as the exchange of DNA between homologous chromosomes."]],
  ["q4-p5", ["States that homologous chromosomes come one from each parent.", "Explains that crossing over creates new allele combinations/increases genetic variation."]],
  ["q4-p6", ["Describes menstruation/shedding of the uterine lining during about days 0–5 in the source model.", "Describes follicle/ovum maturation during about days 6–14.", "Describes rising oestrogen and rebuilding/thickening of the uterine lining.", "Places ovulation near day 14 in the diagram and recognises cycle timing varies."]],
  ["q4-p7", ["States that progesterone rises after ovulation as the corpus luteum forms.", "Explains that it remains elevated in pregnancy to support the uterine lining.", "Explains that without pregnancy the corpus luteum degenerates, progesterone falls and the lining breaks down."]],
  ["q4-p8", ["States that FSH from the pituitary stimulates ovarian follicles to grow/mature.", "Links follicle activity to production of oestrogen."]],
  ["q5-p1", ["Identifies infected animal urine/reservoir exposure as the route for leptospirosis rather than a mosquito-like vector bite.", "Identifies a housefly as a possible mechanical carrier of some gastroenteritis pathogens, not a necessary cause of all cases."]],
  ["q5-p2", ["For leptospirosis, names the disease and gives a valid sign/symptom.", "Gives a distinct leptospirosis sign/symptom and prevention of entry, such as avoiding contaminated water or covering cuts.", "Gives a relevant safe rodent/environmental control measure.", "For gastroenteritis, names the disease group and gives a valid sign/symptom.", "Gives a distinct gastroenteritis sign/symptom.", "Gives a valid pathogen-entry prevention action such as safe water, handwashing or food hygiene.", "Gives a distinct food/water/sanitation prevention action.", "Explains a relevant control action for possible mechanical carriers, such as covering food or managing waste.", "Distinguishes the diseases' causes/routes without claiming rats or flies cause every case.", "Includes appropriate protection from urine-contaminated water/soil for leptospirosis.", "Includes appropriate sanitation or clean-water action.", "Gives advice that is safe and practical for a community setting.", "Organises information clearly under the requested headings for both diseases."]],
  ["q6-p1", ["Defines a pollutant as a harmful substance or energy introduced into the environment.", "Gives a valid invisible/untouchable pollutant, such as carbon monoxide or noise."]],
  ["q6-p2", ["Names boiling or another valid small-scale water purification method."]],
  ["q6-p3", ["Explains how hurricane flooding can overwhelm sewers or latrines.", "Identifies human/animal waste or sewage as a contaminant carried into water.", "Identifies another plausible contaminant such as chemicals, fuel or rubbish.", "Explains damage/runoff or contamination of wells, rivers or pipes.", "Links polluted water to possible human exposure/illness without claiming every flood causes illness."]],
  ["q6-p4", ["Describes collection of a sterile, labelled sample and a suitable control.", "Names a validated indicator method such as a coliform kit or membrane filtration.", "Explains the supervised procedure and use of the test/medium according to instructions.", "Explains that a positive indicator result suggests contamination and needs action.", "Explains that a negative single test does not prove water is absolutely safe.", "Recommends investigation/treatment by appropriate school or public-health personnel.", "Keeps testing safe and supervised; does not advise culturing unknown water at home."]],
];

export const HSB_2013_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "d1de516d2e9ca97ef13a1104f5dd7e4d9cee7851ca437c53ad10dd1026190d61";

export function verifyHsb2013MjP2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-2013-mj-p2" || paper?.source?.filename !== "CSEC Human and Social Biology P2 2013 MJ.pdf" || paper?.source?.authoredSchemeId !== "HSB-P2-2013-MJ-SPARK-AUTHORED") issues.push("Source identity mismatch.");
  if (parts.length !== 32 || paper.questions.length !== 6) issues.push("Expected all six questions and 32 source response parts.");
  for (const part of parts) {
    const criteria = HSB_2013_MJ_P2_MARKING_CRITERIA[part.id.replace("hsb-2013-mj-p2-", "")];
    if (!criteria || criteria.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or model guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.authoredBySpark !== true || item.sourceSchemeVerified !== false || item.marks !== 1)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  const offeredMarks = parts.reduce((sum, part) => sum + part.marks, 0);
  if (offeredMarks !== 90 || paper?.source?.authoredSchemeSourceSha256 !== sourceSha256) issues.push("Incorrect paper total or source fingerprint.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks };
}
