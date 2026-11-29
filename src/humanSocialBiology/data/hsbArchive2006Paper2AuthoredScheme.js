// SPARK-authored per-mark guide for May/June 2006 Paper 2.
// It is informed by the CXC June 2006 subject report, not an official mark scheme.
const rows = [
  ["q1-p1", ["Identifies X as the ribosome.", "Identifies Y as the cell-surface membrane."]],
  ["q1-p2", ["States that the cell membrane controls/selectively regulates movement of substances into and out of the cell."]],
  ["q1-p3", ["States that mitochondria are a site of aerobic respiration/ATP production, releasing usable energy for cell activity."]],
  ["q1-p4", ["Gives one paired difference: plants, but not animals, have cellulose cell walls.", "Gives the matching contrast that animals lack cellulose cell walls.", "Gives a second paired difference, such as plants photosynthesise using chloroplasts while animals obtain organic food by ingestion.", "Gives the matching contrast for the second difference; compare organisms, not only plant and animal cells."]],
  ["q1-p5", ["States that fungi secrete digestive enzymes onto/into their food source and digest food externally.", "States that soluble products are absorbed through hyphae/mycelium (saprotrophic or parasitic nutrition, as applicable)."]],
  ["q2-p1", ["Selects central nervous system for the first blank.", "Selects the source-intended autonomic/peripheral division for the second blank; feedback must clarify that the scientifically standard pair is central and peripheral, with autonomic/somatic as peripheral divisions."]],
  ["q2-p2", ["Selects parasympathetic as the other autonomic division paired with sympathetic."]],
  ["q2-p3", ["Selects the spinal cord (thoracolumbar outflow) as the main origin of sympathetic nerves."]],
  ["q2-p4", ["Selects emergency/fight-or-flight action as the sympathetic function."]],
  ["q2-p5", ["Selects dilation of blood vessels as the intended answer in the printed forced-choice item; feedback must clarify that vascular responses vary by tissue and that pupil constriction is not the usual sympathetic response."]],
  ["q2-p6", ["Describes neurosis in the historical question as arising in response to severe or prolonged emotional stress/conflict; do not present the obsolete term as a current diagnosis or single cause."]],
  ["q2-p7", ["Names one plausible experience historically grouped under neurosis, such as persistent anxiety.", "Names a distinct feature, such as intrusive fears/obsessions or avoidance.", "Names a third distinct feature, such as low mood or distress, without stereotyping or treating these as diagnostic criteria."]],
  ["q3-p1", ["Identifies the natural pacemaker as the sinoatrial (SA) node in the right atrium.", "States that this specialised tissue initiates electrical impulses that set the heart rhythm."]],
  ["q3-p2", ["States that the SA node initiates an impulse and it spreads across both atria.", "Explains that the atria contract, moving blood into the ventricles.", "States that the impulse reaches the atrioventricular (AV) node and is briefly delayed.", "States that the conducting bundle/branches and Purkinje fibres carry the impulse to coordinate ventricular contraction."]],
  ["q3-p3", ["Identifies obstruction/blockage of a coronary artery, often associated with a clot over atherosclerotic plaque.", "Explains that coronary blood flow to part of the heart muscle is reduced or stopped.", "Links reduced coronary flow with inadequate oxygen/nutrient delivery to myocardium.", "Explains that heart muscle is injured or dies, causing a myocardial infarction/heart attack; this is a medical emergency."]],
  ["q4-p1", ["States that enzymes are biological catalysts.", "States that enzymes are substrate-specific.", "States that enzyme activity depends on conditions such as temperature or pH (accept one valid characteristic per mark; give three distinct points)."]],
  ["q4-p2", ["Explains that boiling denatures enzymes and kills many spoilage microorganisms.", "Explains that covering reduces recontamination by airborne microorganisms.", "Links fewer active enzymes/microbes and reduced contamination to slower spoilage; do not claim boiling guarantees indefinite sterility."]],
  ["q4-p3", ["Explains that refrigeration lowers temperature and slows microbial/enzyme activity.", "Links slower activity to slower meat breakdown/spoilage; refrigeration delays but does not stop spoilage."]],
  ["q4-p4", ["Explains that drying removes water/reduces water availability.", "Links low water availability to reduced microbial growth/enzyme action and slower fish spoilage."]],
  ["q5-p1", ["Defines heat as energy transferred because of a temperature difference."]],
  ["q5-p2", ["Names mass, temperature change, or heat capacity/specific heat capacity as a quantity needed to determine heat; accept one."]],
  ["q5-p3", ["Names cellular respiration as a normal process that generates heat in humans."]],
  ["q5-p4", ["Gives approximately 37°C as normal core temperature; do not accept a broad range as the requested specific value."]],
  ["q5-p5", ["Explains that skin arterioles constrict, reducing heat loss at the body surface.", "Gives another valid cold response, such as shivering/muscle activity generating heat or reduced sweating; explain the effect."]],
  ["q5-p6", ["Explains that skin arterioles dilate, increasing heat transfer to the skin surface.", "Explains that sweat evaporates and removes heat.", "States that hairs lie flatter/reduced piloerection or sweating continues/increases in heat.", "Links these responses to increased heat loss and return toward normal temperature; do not say pores open and close."]],
  ["q6-p1", ["Describes uterine contractions becoming regular/stronger before and during labour.", "Explains that the cervix softens and effaces.", "Explains that the cervix dilates to allow passage of the baby.", "Describes uterine contractions pushing the baby through the cervix/birth canal.", "Mentions placental delivery/afterbirth as a later stage, if included; keep the response focused on changes just before and during birth."]],
  ["q6-p2", ["Defines spontaneous abortion as miscarriage/pregnancy loss that occurs without deliberate induction.", "Places the loss before independent fetal viability or describes premature death of an underdeveloped embryo/fetus; use non-blaming language."]],
  ["q6-p3", ["Names one treatment accepted in the June 2006 report, such as hormonal injection, bed rest or cervical stitching, as a historical answer; current care depends on cause and requires individual clinical assessment."]],
  ["q6-p4", ["Gives one historically recognized ground from the sitting's CXC report, such as serious risk to the pregnant person's life, pregnancy following rape/incest, or severe fetal anomaly.", "Gives a distinct historically recognized ground. This scores the historical examination item only; it is not current legal advice, and law varies by jurisdiction and date."]],
  ["q7-p1", ["States that chromosomes are structures in cells made of DNA and associated proteins.", "States that chromosomes carry genes/genetic information."]],
  ["q7-p2", ["Explains dominance as an allele's effect being expressed in a heterozygote.", "Uses a clear example, such as Tt expressing tallness when T is stipulated dominant to t; does not equate dominance with frequency or strength."]],
  ["q7-p3", ["States a clear model, e.g. T = tall and t = short, and that both tall parents can be heterozygous Tt.", "Shows the parental genotypes Tt × Tt.", "Shows the gametes T and t from each parent.", "Completes a correct Punnett square/cross with TT, Tt, Tt and tt.", "Identifies tt as the possible dwarf/short offspring genotype under the stated model.", "Explains that each parent can pass recessive t; avoid claiming all short stature has this cause."]],
  ["q8-p1", ["Defines immunity as the body's ability to resist/control infection or disease."]],
  ["q8-p2", ["Identifies one natural immunity route, such as active immunity after infection and recovery.", "Explains the route with an appropriate example or antibody/memory response.", "Identifies the second natural route, such as maternal antibodies through placenta or breast milk, and notes that passive protection is temporary."]],
  ["q8-p3", ["Explains that a vaccine introduces a harmless form/part of an antigen or instructions that cause antigen production.", "States that immune cells recognize the antigen as foreign.", "States that specific lymphocytes/B cells respond and produce antibodies (with T-cell responses where appropriate).", "Explains that some activated cells become memory cells.", "Explains that memory cells support a faster/stronger response on later exposure.", "Links this response to reduced risk/severity of disease while noting that protection varies and vaccination is not a guarantee."]],
  ["q9-p1", ["Defines a sign as an objective finding that another person can observe or measure.", "States that signs can be measured/recorded by a health professional.", "Defines a symptom as a subjective experience felt by the patient.", "States that the patient reports/describes symptoms; keep the distinction clear."]],
  ["q9-p2", ["Gives one observable/measurable common-cold sign, such as nasal discharge or measured fever.", "Gives one subjective common-cold symptom, such as sore throat, headache or feeling congested; do not swap the categories."]],
  ["q9-p3", ["Explains that airway inflammation/hyperresponsiveness and smooth-muscle tightening narrow bronchi/bronchioles during an attack.", "Explains that increased mucus and narrowed airways restrict airflow and can cause wheeze/breathing difficulty."]],
  ["q9-p4", ["Names one trigger category, such as an allergen, infection, smoke/air pollution, emotional stress or temperature change.", "Names a distinct second trigger category; triggers vary between people."]],
  ["q10-p1", ["Describes a safe, supervised test method such as adding a water sample to sterile nutrient agar or using an approved water-testing kit.", "Describes a valid observation step (e.g. controlled incubation/colony observation in a proper lab) and safe handling; do not culture unknown water at home."]],
  ["q10-p2", ["Describes one human activity that adversely affects water supplies, such as sewage discharge or solid-waste dumping.", "Describes a distinct activity, such as industrial/chemical effluent or agricultural runoff.", "Describes a third distinct activity, such as erosion/siltation, thermal pollution or water wastage; state its adverse effect."]],
  ["q10-p3", ["Names one specific waterborne pathogen/chemical contaminant and exposure route.", "Explains a corresponding health effect/disease, such as diarrhoeal illness from contaminated water.", "Gives a second specific biological example and linked health effect.", "Gives a chemical/industrial contamination example and a valid toxic effect.", "Explains why contamination creates a health risk (e.g. ingestion or prolonged exposure); do not treat all contaminants as causing the same disease."]],
  ["q11-p1", ["Provides the correct reactants carbon dioxide and water.", "Provides glucose as the stored chemical product.", "Provides oxygen as a product of photosynthesis.", "Balances the equation (e.g. 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂).", "Shows that light and chlorophyll are required/links photosynthesis to oxygen release; qualify that blocked sunlight would stop photosynthesis but would not rapidly remove the atmospheric oxygen reservoir."]],
  ["q11-p2", ["Defines herbivore as an animal that feeds on plants/producers.", "Adds a clear plant-food distinction/example; do not define it merely as a primary consumer if the chain context differs."]],
  ["q11-p3", ["Defines carnivore as an animal that feeds on other animals.", "Adds a clear flesh/animal-food distinction or valid example."]],
  ["q11-p4", ["Defines omnivore as an organism that eats both plant and animal material."]],
  ["q11-p5", ["Shows four trophic levels with a producer and consumers in a biologically plausible feeding sequence.", "Uses arrows in the direction of energy transfer (food to consumer)."]],
  ["q11-p6", ["Identifies one animal from the learner's own chain that eats another animal."]],
  ["q11-p7", ["Draws a correctly shaped pyramid with producers at the broad base and less energy at successive levels.", "Labels the producer level and places the cow/primary consumer at the appropriate level for the example chain.", "Shows at least one further consumer level in correct order.", "States that energy is lost as heat during respiration/metabolism.", "States that energy is lost in waste/egestion or uneaten material.", "Explains that only some stored energy/biomass transfers to the next trophic level.", "Uses the cow example consistently to explain why available energy decreases upward; energy is not recycled."]],
  ["q12-p1", ["Identifies the stomach as the site of pepsin production (chief cells release pepsinogen)."]],
  ["q12-p2", ["Identifies the small intestine as the principal site of fat digestion by pancreatic lipase after bile emulsification."]],
  ["q12-p3", ["Names one valid carbohydrate-digesting enzyme, such as amylase.", "Names a distinct carbohydrate-digesting enzyme, such as maltase, sucrase or lactase.", "Names lipase as a fat-digesting enzyme."]],
  ["q12-p4", ["States that stomach acid denatures proteins and creates conditions for pepsin.", "States that pepsin begins protein digestion in the stomach.", "Explains that proteins are broken into shorter peptides/polypeptides.", "States that partially digested protein passes to the small intestine.", "Names pancreatic proteases (e.g. trypsin) as continuing digestion.", "Explains that intestinal peptidases complete breakdown to amino acids.", "States that amino acids are absorbed through the villus epithelium.", "Explains that amino acids enter blood capillaries and are transported to the liver/body.", "Links absorbed amino acids to assimilation/building or repair of body proteins; keep the sequence accurate."]],
  ["q12-p5", ["Identifies the large surface area from villi and microvilli.", "Links the large surface area to increased absorption.", "Identifies the thin epithelial lining/short diffusion distance.", "Identifies the villus capillary network.", "Explains that capillaries carry absorbed amino acids/sugars away to maintain a gradient.", "Identifies the lacteal and/or explains transport of digested fat products; link structure to use/transport of nutrients."]],
  ["q13-p1", ["Labels the umbilical cord as the structure connecting the fetus to the placenta.", "Labels the placenta at the villous attachment to the uterine wall.", "Labels amniotic fluid in the space surrounding the fetus.", "Labels the fetus/body in utero.", "Labels the cervix at the lower opening/neck of the uterus."]],
  ["q13-p2", ["Names one STI/infection that can affect maternal health or pregnancy, such as syphilis, gonorrhoea, chlamydia, herpes or HIV.", "Explains a plausible maternal effect/complication or need for screening and treatment.", "Links the named infection/route to a possible maternal effect without implying all STIs have the same outcome."]],
  ["q13-p3", ["Explains that some infections can pass from parent to fetus/newborn during pregnancy, birth or breastfeeding, depending on the infection.", "Names one plausible fetal/newborn outcome, such as congenital infection, growth restriction or neonatal illness.", "Gives a second distinct consequence or explains prevention through antenatal screening/treatment; distinguish risk from certainty."]],
  ["q13-p4", ["Gives one valid HIV transmission route, such as sexual exposure to infectious fluids.", "Gives a distinct route such as infected blood/shared injection equipment.", "Gives a distinct parent-to-child route during pregnancy, birth or breastfeeding; exclude casual contact."]],
  ["q13-p5", ["Explains that the female urethra is shorter, so bacteria have a shorter path to the bladder.", "Explains that the urethral opening is closer to the anus, increasing opportunities for bacterial transfer; avoid implying females are at fault."]],
  ["q13-p6", ["Defines circumcision as surgical removal of the foreskin.", "States that it should be done by a trained provider with appropriate sterile technique and pain control.", "Explains that removing the foreskin can make washing the glans easier for some people.", "States that circumcision does not replace hygiene or prevent all infections/STIs and has risks/benefits requiring informed clinical care."]],
  ["q14-p1", ["Places the cover at the top of Latrine L.", "Places the squatting plate on the slab/opening above the pit.", "Places the concrete base/slab around the opening at ground level.", "Labels the pit below the slab.", "Labels the concrete lining along the pit wall."]],
  ["q14-p2", ["Selects Latrine L as the improved design shown, citing its vent pipe.", "Explains that mesh at the vent limits fly entry while allowing gases to escape.", "Cites the covered/concrete slab as separating users from faeces.", "Explains that the improved structure can reduce odour/fly contact.", "Cites the lining/base as a structural improvement, while avoiding an unsupported claim that it fully prevents groundwater contamination.", "Compares the features in L with the simpler open pit K; give a distinct source-based reason."]],
  ["q14-p3", ["States that a latrine should be sited well away from wells/springs used for drinking water.", "States that it should be away from streams or other watercourses.", "Explains that high groundwater/flood-prone sites can carry faecal contamination into water.", "Mentions soil stability/drainage or safe access as a further location consideration."]],
  ["q14-p4", ["Explains one reason disinfectant may be used appropriately, such as reducing some pathogens or odour.", "Explains that excessive chemicals can kill decomposer microbes needed for pit breakdown.", "Explains a possible risk of contaminating surrounding soil/water or exposing people to chemicals.", "States that disinfectants do not replace correct siting, covering, venting and maintenance.", "Recommends only approved, directed use rather than routine/large-dose application; do not present the historical question as universal sanitation guidance."]],
];

export const HSB_2006_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "7bd469c125ec1c2779ba642c9965dac239e9c13a4d57a79c8cbffc7b0bccfe49";

export function verifyHsb2006MjP2AuthoredScheme(paper, scheme = createHsb2006MjP2AuthoredScheme(paper)) {
  const issues = [];
  const parts = scheme.questions?.flatMap(question => question.parts || []) || [];
  const sourceParts = paper?.questions.flatMap(question => question.parts) || [];
  const choose = (items, count) => {
    if (count === 0) return [[]];
    if (items.length < count) return [];
    const [first, ...rest] = items;
    return [...choose(rest, count - 1).map(selection => [first, ...selection]), ...choose(rest, count)];
  };
  if (!paper || paper.id !== "hsb-2006-mj-p2" || scheme.paperId !== paper.id || scheme.sourceSha256 !== sourceSha256) issues.push("Source identity mismatch.");
  if (sourceParts.length !== 64 || parts.length !== 64 || scheme.questions?.length !== 14) issues.push("Expected all fourteen questions and 64 response parts.");
  for (const part of parts) {
    const source = sourceParts.find(candidate => candidate.id === part.id);
    if (!source || part.marks !== source.marks || part.criteria.length !== part.marks || part.criteria.reduce((sum, criterion) => sum + criterion.marks, 0) !== part.marks) issues.push(`Invalid or incomplete criteria for ${part.id}.`);
    if (!part.modelAnswer?.trim() || part.criteria.some(criterion => !criterion.rule || criterion.authoredBySpark !== true || criterion.sourceSchemeVerified !== false)) issues.push(`Incomplete or misattributed key for ${part.id}.`);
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

export function createHsb2006MjP2AuthoredScheme(paper) {
  return Object.freeze({
    id: "HSB-P2-2006-MJ-SPARK-AUTHORED",
    paperId: paper.id,
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    sourceSha256,
    scorePublicationApproved: false,
    questions: Object.freeze(paper.questions.map((question, qi) => Object.freeze({
      number: qi + 1,
      parts: Object.freeze(question.parts.map((part, pi) => {
        const criteria = HSB_2006_MJ_P2_MARKING_CRITERIA[`q${qi + 1}-p${pi + 1}`] || [];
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
