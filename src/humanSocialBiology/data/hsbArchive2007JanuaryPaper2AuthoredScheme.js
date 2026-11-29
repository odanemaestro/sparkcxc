// SPARK-authored per-mark guide for January 2007 Paper 2.
// Informed by the official CXC examiner report; this is not an official scheme.
const rows = [
  ["q1-p1", ["Names carbon dioxide and water as reactants.", "Names glucose and oxygen as products.", "Balances the equation (6CO2 + 6H2O -> C6H12O6 + 6O2)."]],
  ["q1-p2", ["Locates photosynthesis in chloroplasts.", "Explains chlorophyll captures light in light-dependent reactions.", "Explains water splitting and oxygen release.", "Explains carbon dioxide fixation in the Calvin cycle.", "Explains that fixed carbon is used to make carbohydrate using captured energy."]],
  ["q1-p3", ["Constructs a plausible chain beginning with cabbage and a consumer that eats it.", "Uses a valid chain ending with man/humans and arrows from food to consumer; no cycle."]],
  ["q2-p1", ["Identifies X as biceps.", "Identifies Y as triceps."]],
  ["q2-p2", ["States biceps contracts and fibres shorten.", "States triceps relaxes/lengthens as biceps contracts.", "Explains the muscles act as an antagonistic pair.", "Links contraction to elbow flexion/raising the forearm."]],
  ["q2-p3", ["Identifies W (shoulder) as ball-and-socket.", "Identifies Z (elbow) as hinge."]],
  ["q2-p4", ["Explains ball-and-socket movement in several directions/rotation.", "Explains hinge movement mainly by flexion and extension."]],
  ["q3-p1", ["Draws sensory neurone from receptor to spinal cord.", "Draws relay neurone in spinal cord and connects synapses.", "Draws motor neurone to effector with impulse direction clear."]],
  ["q3-p2", ["Labels M on the neurone carrying impulses from spinal cord to effector."]],
  ["q3-p3", ["Gives a serious risk such as overdose/respiratory depression or dependence; do not claim one dose inevitably causes addiction."]],
  ["q3-p4", ["Explains tolerance: repeated use may require a larger dose for the same effect, increasing overdose risk."]],
  ["q3-p5", ["Names one affected region (e.g. brain or heart).", "Explains one valid effect on that region.", "Names a distinct second region.", "Explains a valid effect on the second region without claiming alcohol literally burns organs."]],
  ["q4-p1", ["Names insulin or glucagon for pancreas A.", "Names adrenaline/epinephrine for adrenal glands B."]],
  ["q4-p2", ["Names adrenaline as rapidly acting.", "Names a suitable slower-acting hormone such as insulin or thyroxine."]],
  ["q4-p3", ["Names thyroid gland.", "Locates thyroid at the front/base of the neck around the trachea."]],
  ["q4-p4", ["Gives one normal-level thyroxine effect, e.g. supports metabolism/growth.", "Gives a distinct normal-level effect.", "Gives one high/low thyroxine effect.", "Distinguishes excess from deficiency or gives another distinct abnormal-level effect."]],
  ["q5-p1", ["Diaphragm muscles contract.", "External intercostals contract.", "Thoracic volume increases (diaphragm down, ribs up/out).", "Thoracic pressure falls below atmospheric pressure and air enters."]],
  ["q5-p2", ["States atmospheric pressure/oxygen partial pressure is lower at altitude.", "Links reduced oxygen partial-pressure gradient to less oxygen entering blood and breathing difficulty; oxygen percentage is unchanged."]],
  ["q5-p3", ["Names abdominal muscles as contracting during forced expiration; accept internal intercostals."]],
  ["q5-p4", ["Names medulla/brainstem respiratory centre.", "Explains CO2/pH-sensitive receptors signal respiratory centres.", "Explains nerve impulses adjust diaphragm/intercostal activity by feedback."]],
  ["q6-p1", ["Identifies X as left pulmonary artery.", "Identifies Y as right ventricle."]],
  ["q6-p2", ["States left ventricular wall is thick and muscular.", "Links contraction to high pressure pumping oxygenated blood in systemic circulation."]],
  ["q6-p3", ["Arteries carry blood away from heart.", "Arteries have thick elastic/muscular walls for high pressure.", "Links arterial wall to maintaining forward flow/pressure.", "Veins return blood to heart at lower pressure.", "Veins have thinner walls/wider lumen suited to lower pressure.", "Vein valves prevent backflow and support return."]],
  ["q7-p1", ["Identifies A as renal cortex.", "Identifies B as renal medulla."]],
  ["q7-p2", ["Medulla contains loops/collecting ducts involved in urine concentration.", "Explains medullary gradient supports water reabsorption/concentrated urine.", "Ureter carries urine kidney to bladder.", "Peristalsis moves urine down ureter.", "Distinguishes ureter from urethra.", "Gives a further correct medulla/ureter function without confusing kidney and brain medulla."]],
  ["q7-p3", ["Explains failure to remove urea/toxins and wastes.", "Links electrolyte/fluid imbalance (e.g. potassium) to fatal organ/heart complications; ten days is not a universal clinical timeline."]],
  ["q8-p1", ["Defines sex-linked gene as located on a sex chromosome, commonly X in this model."]],
  ["q8-p2", ["Defines heterozygous as two different alleles of a gene."]],
  ["q8-p3", ["Defines genotype as the allele combination carried for a gene/trait."]],
  ["q8-p4", ["Explains males have one X, so one recessive X-linked allele can be expressed.", "Contrasts females often need two copies and may be carriers; qualify as the simplified red-green model."]],
  ["q8-p5", ["Gives father XN Y and heterozygous mother XN Xn.", "Shows gametes XN/Y and XN/Xn.", "Completes a correct Punnett cross.", "Gives offspring genotypes including carrier daughters and affected sons.", "Gives phenotype/probability; outcomes are chances, not guaranteed for one child."]],
  ["q9-p1", ["Names one valid dengue symptom.", "Names a distinct second symptom.", "Explains transmission by infected female Aedes mosquitoes."]],
  ["q9-p2", ["Removes/ covers standing-water containers.", "Cleans gutters or disposes of water-holding items.", "Recommends community clean-up/approved vector control.", "Recommends bite prevention (screens/repellent/clothing).", "Explains combined actions interrupt breeding/transmission without promising complete prevention."]],
  ["q9-p3", ["Explains Leptospira transmission from infected animal urine in water/soil entering cuts/mucosa.", "Names kidney as the organ emphasized by the source; accept justified liver/multi-organ response."]],
  ["q10-p1", ["Describes one industrial water effect such as chemical/heavy-metal pollution.", "Describes a distinct effect such as depletion or thermal pollution."]],
  ["q10-p2", ["Describes one agricultural effect such as fertiliser/pesticide runoff or animal waste.", "Describes a distinct effect such as erosion, eutrophication or irrigation depletion."]],
  ["q10-p3", ["States UV inactivates/destroys many microorganisms in clear water."]],
  ["q10-p4", ["States controlled fluoridation helps prevent tooth decay."]],
  ["q10-p5", ["States chlorination disinfects water by inactivating many pathogens."]],
  ["q10-p6", ["Describes aerification as bubbling/spraying/agitating water in contact with air.", "Gives one benefit, e.g. removes CO2/acidity or oxidises iron/manganese.", "Gives a distinct benefit, e.g. oxygen for aerobic bacteria or helps sludge rise."]],
  ["q11-p1", ["Names protein/amino-acid synthesis as a use of nitrogen.", "Names nucleic acids, ATP or another valid nitrogen-containing compound/use."]],
  ["q11-p2", ["Identifies A as lightning/rain in the shown model.", "Identifies B as denitrifying bacteria/process returning nitrogen to atmosphere.", "Identifies C as nitrogen-fixing bacteria/process adding usable nitrogen to soil."]],
  ["q11-p3", ["Explains fixation makes nitrogen compounds usable by plants.", "Explains nitrification produces nitrates.", "Links nitrates to plant protein synthesis/food webs.", "Explains decomposers return nitrogen from dead matter.", "Explains bacteria break down animal nitrogen waste.", "Explains denitrifiers return nitrogen to atmosphere.", "Explains destruction disrupts nitrogen cycling/soil fertility.", "Links reduced plant nitrogen to lower plant growth.", "Links lower productivity to consumers/food supply.", "Explains impaired decomposition or waste cycling.", "Gives another correct nitrogen-cycle role.", "Distinguishes helpful ecological bacteria from pathogens.", "Gives a further accurate ecosystem/agriculture consequence.", "Connects multiple cycle processes as cause and effect.", "Concludes all bacteria cannot be destroyed without disrupting ecosystems; avoid claiming every bacterium is beneficial."]],
  ["q12-p1", ["Gives one use of water, e.g. solvent for reactions.", "Gives a distinct use, e.g. transport, temperature control, excretion or osmoregulation.", "Gives a third distinct use."]],
  ["q12-p2", ["Starts at mouth.", "Places oesophagus next.", "Places stomach next.", "Continues to duodenum/small intestine.", "Continues through intestines and notes absorption to villus capillaries/colon; retain expected order."]],
  ["q12-p3", ["Explains water loss/dehydration.", "Explains electrolyte loss.", "Links severe losses to shock/poor circulation.", "Explains untreated severe dehydration can cause organ failure/death."]],
  ["q12-p4", ["Draws a recognisable villus with central lacteal and peripheral capillaries.", "Labels one distinct requested structure correctly.", "Labels a second distinct structure correctly.", "Labels a third distinct structure correctly.", "Labels a fourth distinct structure correctly; blood vessel/capillary labels overlap and must be treated fairly.", "Uses a clear scientific drawing with unambiguous label lines."]],
  ["q12-p5", ["States epithelial cells absorb digested nutrients.", "Gives another function such as thin protection or mucus secretion."]],
  ["q13-p1", ["Defines diabetes mellitus as persistently high blood glucose.", "Links high glucose to insufficient insulin or ineffective insulin action."]],
  ["q13-p2", ["Names one symptom.", "Names a distinct second symptom.", "Names a distinct third symptom; symptoms alone do not diagnose diabetes."]],
  ["q13-p3", ["Type I commonly follows autoimmune beta-cell destruction/very low insulin.", "Type I requires insulin replacement.", "Type II involves insulin resistance/relative deficiency.", "Gives a valid difference in risk/management without age or body-size absolutes.", "States Type II is multifactorial, not a personal failing."]],
  ["q13-p4", ["Explains obesity can increase insulin resistance.", "Links fat/metabolic signalling to reduced insulin response.", "Explains less effective glucose entry into cells.", "Explains glucose remains elevated in blood.", "Links persistent hyperglycaemia to increased Type II risk, not inevitability."]],
  ["q13-p5", ["Names nutrition/meal-planning support.", "Explains dietary support of glucose control.", "Names regular physical activity.", "Explains activity supports glucose use/insulin sensitivity.", "Gives another safe support (education/monitoring/foot care) and clarifies it does not replace prescribed medicines."]],
  ["q14-p1", ["Names paper/cardboard or another common recyclable.", "Names a distinct material such as glass/metal.", "Names a third distinct material such as accepted plastic/metal."]],
  ["q14-p2", ["Explains recycling reduces virgin material extraction/processing.", "Links this to lower industrial pollution/energy use/waste beyond direct reduction of refuse."]],
  ["q14-p3", ["Names one health/environment hazard of scattered refuse.", "Explains vector breeding/disease spread.", "Explains faeces/refuse can contaminate water/food and spread disease.", "Recommends covered bins.", "Recommends regular managed collection.", "Recommends separating/recycling suitable materials.", "Recommends safe composting/burial of organics away from water.", "Explains buried waste should be covered/topsoil restored.", "Recommends covered, well-sited pit latrines where needed.", "Explains latrines need maintenance and safe distance from wells/water.", "Recommends safe faecal-waste handling/handwashing.", "Advises against dumping into drains/watercourses.", "Advises against open burning of plastics or toxic waste.", "Proposes a practical community collection/education plan.", "Gives another safe, locally workable measure linked to reduced contamination/vector risk."]],
];

export const HSB_2007_JAN_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "42d8c132e218c4f39a8020d3de14b786e02283f7916c87fafff87b71ab2f7f07";

export function verifyHsb2007JanP2AuthoredScheme(paper, scheme = createHsb2007JanP2AuthoredScheme(paper)) {
  const issues = [];
  const parts = scheme.questions?.flatMap(question => question.parts || []) || [];
  const sourceParts = paper?.questions.flatMap(question => question.parts) || [];
  const choose = (items, count) => {
    if (count === 0) return [[]];
    if (items.length < count) return [];
    const [first, ...rest] = items;
    return [...choose(rest, count - 1).map(selection => [first, ...selection]), ...choose(rest, count)];
  };
  if (!paper || paper.id !== "hsb-2007-jan-p2" || scheme.paperId !== paper.id || scheme.sourceSha256 !== sourceSha256) issues.push("Source identity mismatch.");
  if (sourceParts.length !== 56 || parts.length !== 56 || scheme.questions?.length !== 14) issues.push("Expected all fourteen questions and 56 response parts.");
  for (const part of parts) {
    const source = sourceParts.find(candidate => candidate.id === part.id);
    if (!source || part.marks !== source.marks || part.criteria.length !== part.marks || part.criteria.reduce((sum, criterion) => sum + criterion.marks, 0) !== part.marks) issues.push("Invalid or incomplete criteria for " + part.id + ".");
    if (!part.modelAnswer?.trim() || part.criteria.some(criterion => !criterion.rule || criterion.authoredBySpark !== true || criterion.sourceSchemeVerified !== false)) issues.push("Incomplete or misattributed key for " + part.id + ".");
  }
  const availableMarks = parts.reduce((sum, part) => sum + part.marks, 0);
  let attempts = [[]];
  for (const [group, requiredCount] of Object.entries(paper.sectionRequirements || {})) {
    const selections = choose(paper.questions.filter(question => question.group === Number(group)), requiredCount);
    attempts = attempts.flatMap(prefix => selections.map(selection => [...prefix, ...selection]));
  }
  const attemptMarks = attempts.map(questions => questions.flatMap(question => question.parts).reduce((sum, part) => sum + part.marks, 0));
  const offeredMarks = attemptMarks.length && attemptMarks.every(marks => marks === paper.totalMarks) ? paper.totalMarks : 0;
  if (!attemptMarks.length || offeredMarks !== 140 || availableMarks !== 180) issues.push("Invalid legal question selection or incorrect paper/available-question mark total.");
  if (scheme.suppliedCxcExaminerScheme !== false || scheme.scorePublicationApproved !== false) issues.push("Unsafe scoring approval.");
  return { valid: issues.length === 0, issues, questionCount: scheme.questions?.length || 0, partCount: parts.length, offeredMarks, availableMarks, legalAttemptCount: attempts.length };
}

export function createHsb2007JanP2AuthoredScheme(paper) {
  return Object.freeze({
    id: "HSB-P2-2007-JAN-SPARK-AUTHORED",
    paperId: paper.id,
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    sourceSha256,
    scorePublicationApproved: false,
    questions: Object.freeze(paper.questions.map((question, qi) => Object.freeze({
      number: qi + 1,
      parts: Object.freeze(question.parts.map((part, pi) => {
        const criteria = HSB_2007_JAN_P2_MARKING_CRITERIA["q" + (qi + 1) + "-p" + (pi + 1)] || [];
        return Object.freeze({
          id: part.id,
          marks: part.marks,
          modelAnswer: part.guidance,
          criteria: Object.freeze(criteria.map(rule => Object.freeze({ marks: 1, rule, authoredBySpark: true, sourceSchemeVerified: false }))),
        });
      })),
    }))),
  });
}
