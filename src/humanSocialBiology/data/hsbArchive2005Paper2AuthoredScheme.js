// SPARK-authored per-mark guide for May/June 2005 Paper 2.
// It is informed by the official CXC examiner report, not an official mark scheme.
const rows = [
  ["q1-p1", ["States that a steeper/larger concentration gradient increases the diffusion rate.", "Completes the relationship with a faster/higher rate of movement."]],
  ["q1-p2", ["States that active transport moves substances against their concentration gradient.", "States that it requires energy (ATP) and membrane transport proteins/carriers."]],
  ["q1-p3", ["Gives a process/example of active transport, such as the Na+/K+ pump or active mineral-ion/glucose uptake against a gradient; a location alone is insufficient."]],
  ["q1-p4", ["Defines osmosis as net movement of water through a selectively permeable membrane.", "Gives the direction: from higher water potential/more dilute solution to lower water potential/more concentrated solution."]],
  ["q1-p5", ["States that the potato gains water and swells/becomes firm in distilled water.", "States that in salt solution it loses water and shrinks/becomes flaccid."]],
  ["q1-p6", ["Names diffusion as the process spreading the ink through the water."]],
  ["q2-p1", ["Labels cartilage at the femur's joint surface, matching the original leader line.", "Labels cancellous/spongy bone in the epiphysis, matching the original leader line.", "Labels compact bone in the dense outer shaft, matching the original leader line.", "Labels fatty marrow in the medullary cavity, matching the original leader line."]],
  ["q2-p2", ["Gives a correct function for cartilage, such as cushioning the joint and reducing friction.", "Gives a correct function for cancellous bone, such as light support or housing marrow spaces.", "Gives a correct function for compact bone, such as strength and support.", "Gives a correct function for fatty marrow, such as fat/energy storage."]],
  ["q2-p3", ["Identifies collagen/protein fibres in the cartilage matrix as a source of flexibility.", "Identifies the absence of mineral calcium salts/rigid mineralisation as a reason cartilage remains flexible."]],
  ["q3-p1", ["Identifies A as the ciliary body/ciliary muscle region.", "Identifies B as the iris.", "Identifies C as the cornea.", "Identifies D as the lens."]],
  ["q3-p2", ["Names the pupil as the opening that becomes smaller in bright light."]],
  ["q3-p3", ["Explains that peripheral retina contains many rods that are sensitive in dim light, so looking slightly away places the image on rod-rich retina."]],
  ["q3-p4", ["Gives a source/route of nourishment consistent with the source-era accepted response, such as blood capillaries in the choroid supplying the retina or dietary vitamin A for retinal function.", "Explains what is supplied or how it reaches the relevant eye tissue; do not credit tears as nourishing the eye."]],
  ["q3-p5", ["States that light enters through the pupil and is refracted by the cornea/lens.", "States that the lens forms an inverted, diminished image on the retina."]],
  ["q4-p1", ["Identifies X as red blood cells/erythrocytes.", "Identifies Y as a white blood cell/leucocyte.", "Identifies Z as platelets/thrombocytes."]],
  ["q4-p2", ["States that oxygen diffuses from lung air/blood into red blood cells.", "States that oxygen binds reversibly with haemoglobin to form oxyhaemoglobin.", "States that oxyhaemoglobin releases oxygen in peripheral tissues where it is needed."]],
  ["q4-p3", ["Names plasma as the liquid part of blood."]],
  ["q4-p4", ["States that serum is plasma from which fibrinogen/clotting factors have been removed during clotting."]],
  ["q4-p5", ["States one transport/support function of blood, such as carrying gases, nutrients, wastes or cells.", "Distinguishes circulation as the movement/distribution of blood through the heart and vessels."]],
  ["q5-p1", ["Identifies the glucose-to-lactic-acid step as anaerobic respiration."]],
  ["q5-p2", ["Identifies the lactic-acid-to-carbon-dioxide-and-water step as aerobic oxidation/respiration in recovery."]],
  ["q5-p3", ["States that glucose is broken down in muscle without sufficient oxygen.", "States that lactate/lactic acid is produced.", "States that the process releases energy/ATP, less than aerobic respiration."]],
  ["q5-p4", ["States that aerobic respiration uses oxygen to break down glucose.", "Names carbon dioxide and water as products.", "States that energy is transferred/released for ATP and cellular work."]],
  ["q5-p5", ["Explains that oxygen consumption remains elevated after strenuous exercise.", "Links recovery oxygen use to processing lactate/restoring oxygen and energy stores or return toward resting state."]],
  ["q6-p1", ["Identifies E by matching the original alimentary-canal figure's leader line.", "Identifies F by matching the original alimentary-canal figure's leader line.", "Identifies G as the gall bladder, matching the original leader line."]],
  ["q6-p2", ["Names bile as the substance stored in the gall bladder."]],
  ["q6-p3", ["States that bile emulsifies fat into smaller droplets.", "States that bile helps neutralise acidic chyme in the small intestine."]],
  ["q6-p4", ["Names one enzyme produced by the pancreas, such as amylase.", "Matches that enzyme to its substrate, such as starch for amylase.", "Names a distinct pancreatic enzyme, such as lipase or a protease.", "Matches the second enzyme to its substrate, such as fat for lipase or protein for a protease."]],
  ["q7-p1", ["Classifies the rhythm method as natural.", "Classifies contraceptive pills as artificial/hormonal."]],
  ["q7-p2", ["Describes the calendar ‘safe period’ as an estimated time of lower pregnancy likelihood, without claiming that pregnancy is impossible or that the method prevents STIs."]],
  ["q7-p3", ["For historical scoring, accepts the cycle ranges listed in the June 2005 CXC report (including days 11–17 from the start of menstruation or the stated three-day windows); feedback must explain that these calendar estimates are not reliable for every cycle."]],
  ["q7-p4", ["Explains that pill hormones suppress follicle/egg maturation or ovulation.", "Explains a further valid mechanism, such as thickening cervical mucus or altering the uterine lining, linked to reduced chance of fertilisation/implantation."]],
  ["q7-p5", ["Explains that villi/folds provide a large exchange surface.", "Explains that thin exchange surfaces and nearby maternal/fetal capillaries support diffusion of oxygen/nutrients.", "Explains that carbon dioxide/wastes pass from fetal to maternal blood for removal.", "States that maternal and fetal blood normally remain separate while exchange occurs."]],
  ["q8-p1", ["Expands DNA as deoxyribonucleic acid or describes its nucleotide molecule.", "States that DNA is located in the cell nucleus/chromosomes in the model used.", "States that DNA stores/carries inherited genetic information for offspring or protein production."]],
  ["q8-p2", ["Defines homozygous as having two identical alleles for a gene."]],
  ["q8-p3", ["Defines dominance as an allele's effect being expressed in a heterozygote in the stated genetic model."]],
  ["q8-p4", ["Shows the parental genotypes as BB × bb and the corresponding B and b gametes.", "Shows a correctly completed cross producing Bb offspring.", "Presents a clear diagram/table with the expected genotype result for the F1 generation."]],
  ["q8-p5", ["States that the F1 phenotype is brown-eyed under the paper's simplified dominant-recessive model."]],
  ["q8-p6", ["States that none/zero of the F1 are homozygous recessive (0%)."]],
  ["q9-p1", ["Names one commonly abused drug using an accepted scientific or familiar name.", "Names a distinct second commonly abused drug.", "Names a distinct third commonly abused drug."]],
  ["q9-p2", ["Names ethanol/ethyl alcohol as the effective intoxicating ingredient."]],
  ["q9-p3", ["Describes one plausible social effect of alcohol misuse on family members, such as conflict, neglect, fear or financial strain, without stereotyping."]],
  ["q9-p4", ["States that alcohol is absorbed and carried in the blood to body tissues/brain.", "Explains its depressant effect on the central nervous system.", "Links this effect to impaired judgement, coordination or reaction time.", "Gives one further valid effect on body function/organs, without claiming it literally burns internal organs.", "Explains a chronic effect or dependence risk with suitable qualification."]],
  ["q10-p1", ["Identifies increased greenhouse gases, especially carbon dioxide, as contributing to the greenhouse effect.", "Explains that greenhouse gases absorb/re-emit outgoing infrared energy, increasing heat retained in the atmosphere."]],
  ["q10-p2", ["Identifies initial warming/a rise in Earth's average surface or lower-atmosphere temperature as the consequence.", "Links that warming to increased heat retained by the atmosphere rather than to ozone depletion."]],
  ["q10-p3", ["Names a valid health consequence of increased UV exposure from ozone depletion, such as increased skin-cancer or cataract risk."]],
  ["q10-p4", ["Names one source of air pollution, not merely a pollutant.", "Names a distinct second source of air pollution."]],
  ["q10-p5", ["Names carbonic acid as one possible dilute atmospheric acid.", "Names sulphuric acid formed from sulphur oxides.", "Names nitric acid formed from nitrogen oxides."]],
  ["q11-p1", ["Defines hormones as chemical messengers released by endocrine/ductless glands into the bloodstream.", "States that they act on target cells/organs to produce specific effects."]],
  ["q11-p2", ["States that FSH stimulates ovarian follicle development and oestrogen secretion.", "States that oestrogen rebuilds/thickens the uterine lining.", "Explains an oestrogen feedback effect on pituitary FSH/LH release.", "States that an LH surge triggers ovulation.", "States that the corpus luteum forms after ovulation.", "States that the corpus luteum secretes progesterone.", "Explains that progesterone maintains the uterine lining.", "States that without pregnancy the corpus luteum regresses and hormone levels fall.", "Links the fall in hormones to menstruation/shedding of the uterine lining."]],
  ["q11-p3", ["States that nervous control is generally faster than hormonal action.", "States that nervous messages travel as electrical impulses.", "Identifies neurones/nerve fibres as the route of nervous impulses.", "Explains that nerve impulses rapidly reach an effector such as a muscle or gland.", "States that hormones are secreted by endocrine glands.", "States that hormones enter and travel in the bloodstream.", "Explains that hormones act on target cells/organs.", "Explains that hormone action generally has a slower onset than a rapid nervous impulse.", "Notes that hormonal effects may last longer, while qualifying that timing varies."]],
  ["q12-p1", ["Correctly labels structure A by the source heart figure's leader line.", "Correctly labels structure B by the source heart figure's leader line.", "Correctly labels structure C by the source heart figure's leader line.", "Correctly labels structure D by the source heart figure's leader line.", "Shades the oxygenated-blood side/structures as shown by the original figure orientation.", "Labels the atria correctly.", "Labels the ventricles correctly."]],
  ["q12-p2", ["States that atrial walls are thinner than ventricular walls.", "Explains that atria move blood only into nearby ventricles, requiring less force.", "Explains that ventricles pump blood out of the heart; the left ventricular wall is thickest for systemic circulation."]],
  ["q12-p3", ["States that venae cavae return deoxygenated blood from the body to the right atrium.", "States that blood passes from right atrium through the tricuspid valve to right ventricle.", "States that the right ventricle pumps blood through the pulmonary artery to the lungs.", "Explains that gas exchange in the lungs oxygenates blood and removes carbon dioxide.", "States that pulmonary veins return oxygenated blood to the left atrium.", "States that blood passes through the mitral/bicuspid valve to the left ventricle.", "States that the left ventricle pumps oxygenated blood into the aorta.", "States that the aorta distributes blood to the body.", "Explains that valves prevent backflow during the sequence.", "Maintains the correct order and distinguishes pulmonary from systemic circulation."]],
  ["q13-p1", ["Shows prophase with chromosomes condensing/becoming visible.", "Shows nuclear membrane breakdown or spindle formation in prophase.", "Shows chromosomes attached to spindle fibres.", "Shows chromosomes aligned at the equator in metaphase.", "Shows sister chromatids separating at centromeres in anaphase.", "Shows chromatids moving toward opposite poles.", "Shows chromosomes reaching the poles.", "Shows telophase/nuclear membranes reforming.", "Shows chromosomes decondensing at telophase.", "Shows cytokinesis/division of cytoplasm.", "Shows two daughter cells at the end.", "Shows daughter cells with the same chromosome number as the parent cell.", "Shows daughter cells as genetically similar/identical in the mitotic model.", "Uses labelled, sequential diagrams that agree with the written description.", "Does not place DNA replication within mitosis; if shown, identifies it as preceding interphase."]],
  ["q13-p2", ["Gives one correct difference, such as one mitotic division versus two meiotic divisions.", "Gives a distinct correct difference, such as two similar diploid cells versus four varied haploid cells."]],
  ["q13-p3", ["States that an ovum contributes an X chromosome.", "States that sperm contributes either X or Y.", "Explains that fertilisation produces the simplified XX or XY chromosomal pattern with roughly equal probability; distinguishes chromosomal sex from gender."]],
  ["q14-p1", ["Defines obesity as excessive body fat/body mass that may impair health.", "Relates the excess to height/body composition or an appropriate screening concept, without treating BMI as a complete diagnosis."]],
  ["q14-p2", ["Gives one plausible contributor to obesity, such as sustained energy intake exceeding expenditure.", "Gives a distinct contributor such as low activity, genetics, medicine, sleep, stress, food access or a health condition.", "Gives a third distinct plausible contributor.", "Gives a fourth distinct plausible contributor; avoid blame and unsupported rules about meal timing."]],
  ["q14-p3", ["Explains that atherosclerotic fatty deposits can narrow artery lumen.", "Links the narrower lumen to increased resistance to blood flow.", "Links increased resistance/cardiac workload to elevated blood pressure.", "Keeps the relationship medically qualified; obesity is associated with, but does not guarantee, hypertension."]],
  ["q14-p4", ["Defines lifestyle changes as sustained changes to daily habits/routine.", "Identifies a balanced, sustainable dietary change appropriate to the person's needs.", "Explains how the dietary change can moderate energy intake and improve health.", "Identifies regular, suitable physical activity.", "Explains how activity supports energy use and cardiovascular/metabolic health.", "States that habits need to be maintained as part of a realistic routine.", "Includes a further supportive change such as sleep, stress support or behaviour counselling.", "Recognises individual health, access and medical factors and recommends suitable professional support.", "Suggests monitoring progress and adjusting the plan with appropriate support.", "Connects the combined changes to improved health/weight management over time."]],
];

export const HSB_2005_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "bdde14e8b17e6929735ca9304988af7ed0b72d0ce65a00bc1cebef827df75a8d";

export function verifyHsb2005MjP2AuthoredScheme(paper, scheme = createHsb2005MjP2AuthoredScheme(paper)) {
  const issues = [];
  const parts = scheme.questions?.flatMap(question => question.parts || []) || [];
  const sourceParts = paper?.questions.flatMap(question => question.parts) || [];
  const choose = (items, count) => {
    if (count === 0) return [[]];
    if (items.length < count) return [];
    const [first, ...rest] = items;
    return [...choose(rest, count - 1).map(selection => [first, ...selection]), ...choose(rest, count)];
  };
  if (!paper || paper.id !== "hsb-2005-mj-p2" || scheme.paperId !== paper.id || scheme.sourceSha256 !== sourceSha256) issues.push("Source identity mismatch.");
  if (sourceParts.length !== 61 || parts.length !== 61 || scheme.questions?.length !== 14) issues.push("Expected all fourteen questions and 61 response parts.");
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

export function createHsb2005MjP2AuthoredScheme(paper) {
  return Object.freeze({
    id: "HSB-P2-2005-MJ-SPARK-AUTHORED",
    paperId: paper.id,
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    sourceSha256,
    scorePublicationApproved: false,
    questions: Object.freeze(paper.questions.map((question, qi) => Object.freeze({
      number: qi + 1,
      parts: Object.freeze(question.parts.map((part, pi) => {
        const criteria = HSB_2005_MJ_P2_MARKING_CRITERIA[`q${qi + 1}-p${pi + 1}`] || [];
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
