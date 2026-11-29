// SPARK-authored source-specific marking guide for May/June 2012 Paper 2.
// Not an official CXC scheme; health and historical claims are qualified.
const rows = [
  ["q1-p1", ["Identifies W as the right lung.", "Identifies X as the left lung.", "Identifies Y as the diaphragm."]],
  ["q1-p2", ["Gives a valid alveolar location feature, such as being at bronchiole ends near capillaries.", "Gives a valid structural feature, such as thin one-cell walls or a moist surface.", "Gives a distinct structural feature, such as large surface area or rich blood supply."]],
  ["q1-p3", ["Reads the year with the highest combined male and female smoker total from Figure 2."]],
  ["q1-p4", ["Identifies the period with the greatest rise in total smokers using the plotted data."]],
  ["q1-p5", ["Compares the male smoking trend accurately between 1990 and 2010.", "Compares the female trend accurately against the male pattern over the same period."]],
  ["q1-p6", ["Compares the female lung-cancer trend with female smoking over time using the displayed figures.", "Notes an accurate relationship or lag without claiming that these graphs alone prove causation."]],
  ["q1-p7", ["Suggests one plausible social, policy or awareness-related reason for the male smoking trend."]],
  ["q1-p8", ["Gives one plausible reason for the female smoking pattern.", "Gives a distinct second plausible reason."]],
  ["q2-p1", ["Constructs a valid three-organism reef food chain with correct feeding order.", "Uses organisms plausibly found in a reef ecosystem and shows energy-flow direction correctly."]],
  ["q2-p2", ["Identifies a plant-eating organism in the stated food chain as the herbivore."]],
  ["q2-p3", ["Identifies the first trophic level as having the greatest number of species in the intended model."]],
  ["q2-p4", ["Explains that producers capture energy, mainly from sunlight.", "Explains that some energy is lost as heat through respiration/metabolism.", "Explains that energy is used for movement, growth and other life processes.", "Explains that not all biomass/energy is eaten or assimilated, so less passes onward."]],
  ["q2-p5", ["Completes the first blank with parasite.", "Completes the second blank with predator."]],
  ["q2-p6", ["Writes a balanced photosynthesis equation with carbon dioxide and water as reactants.", "Includes light and chlorophyll as conditions and glucose plus oxygen as products.", "Explains that plants remove carbon dioxide and release oxygen during photosynthesis.", "Explains that plants provide food/energy and support food webs.", "Links removal of plants to broader ecosystem effects such as habitat loss or disrupted cycles."]],
  ["q3-p1", ["Names the central and peripheral nervous-system subdivisions.", "Identifies both subdivisions accurately as CNS and PNS."]],
  ["q3-p2", ["Identifies X correctly from the neurone diagram.", "Identifies Y correctly from the neurone diagram."]],
  ["q3-p3", ["Gives one accurate function for labelled part X.", "Gives one accurate function for labelled part Y."]],
  ["q3-p4", ["Identifies the hypothalamus as a brain region involved in temperature regulation.", "Identifies the medulla oblongata as controlling involuntary heartbeat/breathing functions."]],
  ["q3-p5", ["Defines voluntary action as consciously initiated/controlled.", "Defines involuntary action as automatic and not under deliberate conscious control."]],
  ["q3-p6", ["Gives a valid voluntary action other than blinking.", "Gives a valid involuntary action other than blinking."]],
  ["q3-p7", ["Names neurotransmitters/chemical messengers as the chemicals released at a synapse."]],
  ["q3-p8", ["Explains that neurotransmitters cross the synaptic cleft and bind receptors on the next cell.", "Links this signalling to transmission/modification of the nerve impulse."]],
  ["q4-p1", ["Defines genetic engineering as deliberate alteration of an organism's genetic material/genes.", "Mentions insertion, removal or modification of genes using biotechnology."]],
  ["q4-p2", ["Names recombinant human insulin as a product used to assist people with diabetes.", "Explains that the human insulin gene is isolated/copied and inserted into a plasmid/vector.", "Explains that the recombinant vector is transferred into microorganisms.", "Explains that engineered microorganisms are cultured to produce insulin.", "States that insulin is harvested and purified for medical use."]],
  ["q4-p3", ["Gives one plausible advantage of genetic engineering in food production.", "Gives one plausible disadvantage/concern and relates it to a particular trait or evidence."]],
  ["q4-p4", ["States that fatty plaques/deposits build up in artery walls, narrowing or stiffening them."]],
  ["q4-p5", ["Gives one valid cardiovascular effect/risk of hypertension.", "Gives a distinct second effect/risk."]],
  ["q4-p6", ["Suggests one suitable lifestyle change for blood-pressure control.", "Suggests a distinct second lifestyle change.", "Suggests a distinct third change while recognising diagnosed hypertension may need clinical monitoring/care."]],
  ["q5-p1", ["Names a valid hormone produced by gland A.", "Gives one function matching hormone A.", "Names a valid hormone produced by gland B.", "Gives one function matching hormone B."]],
  ["q5-p2", ["Names FSH as a pituitary hormone affecting the gonads.", "Names LH as a second pituitary gonadotropin affecting the gonads."]],
  ["q5-p3", ["Explains an effect of low gonadotropins on sperm production or testosterone in males.", "Explains an effect on follicle maturation or ovulation in females.", "Explains a resulting reproductive-hormone effect in one sex.", "Gives a further relevant reproductive/body effect without inferring a diagnosis from the hypothetical."]],
  ["q5-p4", ["Suggests a possible population-level effect such as reduced fertility/births over time.", "Explains the effect cautiously as hypothetical rather than a verified claim about the actual population."]],
  ["q5-p5", ["Gives one accurate difference in signal type or transmission speed.", "Gives a second difference in duration or route to target tissues.", "Gives a third accurate difference while recognising both systems coordinate body functions."]],
  ["q6-p1", ["Identifies the female Aedes aegypti mosquito as the dengue vector.", "Gives one valid dengue symptom.", "Gives a distinct valid dengue symptom."]],
  ["q6-p2", ["Gives one valid health-authority action to control mosquito breeding/transmission.", "Gives a distinct second health-authority action.", "Gives one household action to reduce breeding or bites."]],
  ["q6-p3", ["Explains that an infected traveller can carry Plasmodium parasites in blood.", "Explains uptake/development of parasites in a local competent female Anopheles mosquito.", "Explains transmission by a later infected mosquito bite and notes suitable vector conditions are also needed."]],
  ["q6-p4", ["Explains that active immunity develops through the person's own immune response and may create memory, but takes time.", "Explains that passive immunity supplies ready-made antibodies and can act quickly but is temporary and creates no memory.", "Compares a relevant advantage of active vaccination/protection.", "Compares a relevant limitation of active immunity, such as delay or incomplete protection.", "Compares a limitation/risk of passive antibody protection and avoids presenting it as routine malaria prevention.", "Places malaria vaccines in a current, evidence-based broader prevention context without treating them as interchangeable with passive immunity."]],
];

export const HSB_2012_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "662c58b283d1c48562fa9cd93f28cf3d231bc3d4bf94e6ce870a446fef509a90";

export function verifyHsb2012MjP2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-2012-mj-p2" || paper?.source?.filename !== "CSEC Human and Social Biology P2 2012 MJ.pdf" || paper?.source?.authoredSchemeId !== "HSB-P2-2012-MJ-SPARK-AUTHORED") issues.push("Source identity mismatch.");
  if (parts.length !== 37 || paper.questions.length !== 6) issues.push("Expected all six questions and 37 source response parts.");
  for (const part of parts) {
    const criteria = HSB_2012_MJ_P2_MARKING_CRITERIA[part.id.replace("hsb-2012-mj-p2-", "")];
    if (!criteria || criteria.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or model guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.authoredBySpark !== true || item.sourceSchemeVerified !== false || item.marks !== 1)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  const offeredMarks = parts.reduce((sum, part) => sum + part.marks, 0);
  if (offeredMarks !== 90 || paper?.source?.authoredSchemeSourceSha256 !== sourceSha256) issues.push("Incorrect paper total or source fingerprint.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks };
}
