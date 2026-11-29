// SPARK-authored source-specific marking guide for January 2020 Paper 2.
// It is not an official CXC mark scheme and cannot approve published scores.
const rows = [
  ["q1-p1", ["Identifies mango tree as producer.", "Identifies mouse as herbivore.", "Identifies hawk as carnivore.", "Identifies blackbird as omnivore."]],
  ["q1-p2", ["States that energy enters through sunlight captured by photosynthesis.", "States that usable energy leaves trophic transfers mainly as heat released during respiration/metabolism."]],
  ["q1-p3", ["States one accurate trend from the base to top of the supplied pyramid.", "States a distinct trend and describes the source drawing without treating its unlabelled quantities as measured biomass."]],
  ["q1-p4", ["Identifies the top/fourth trophic level as having the least available energy."]],
  ["q1-p5", ["Explains that energy is lost at each transfer.", "Links the reduced available energy to the limited number of supported trophic levels; avoids claiming all real food chains have four levels."]],
  ["q1-p6", ["Chooses soya beans based on the supplied comparison.", "Gives one supported reason, such as lower cost per 100 g.", "Gives a distinct supported nutritional reason from the chart, while treating its historical figures cautiously."]],
  ["q1-p7", ["Gives a qualified possible explanation for the source comparison without asserting it proves a universal nutritional fact."]],
  ["q2-p1", ["Explains that antagonistic muscles act as an opposing pair.", "States that one contracts while the other relaxes to move a joint."]],
  ["q2-p2", ["Defines muscle tone as a small continuous partial contraction of resting muscle."]],
  ["q2-p3", ["Gives one valid benefit of well-toned muscles.", "Gives a distinct second benefit."]],
  ["q2-p4", ["States one health benefit of exercise other than muscle tone."]],
  ["q2-p5", ["States that the biceps contracts/shortens as the elbow flexes.", "States that the triceps relaxes/lengthens as the cup is raised."]],
  ["q2-p6", ["Identifies the rapid withdrawal as a reflex action.", "Identifies the spinal cord as the coordinating CNS region for the protective reflex."]],
  ["q2-p7", ["Gives one plausible bunion risk factor, such as tight footwear or inherited foot structure.", "Gives a distinct plausible factor without claiming the X-ray establishes the cause."]],
  ["q2-p8", ["States one plausible effect of poor posture.", "States a distinct plausible effect.", "States a third distinct plausible effect without presenting organ compression as inevitable."]],
  ["q3-p1", ["Identifies organ A as the pituitary gland.", "Identifies organ C as the ovaries."]],
  ["q3-p2", ["States a plausible effect of excess thyroid hormone, such as raised metabolic activity, heat intolerance or rapid heartbeat."]],
  ["q3-p3", ["Names insulin.", "Names glucagon."]],
  ["q3-p4", ["Names one of the two hormones.", "Explains its action on liver cells and correctly links that action to a rise or fall in blood glucose."]],
  ["q3-p5", ["Selects Group A as the higher-risk group in the supplied comparison.", "Uses one relevant diet/activity feature as a reason.", "Uses a distinct second relevant feature; frames this as risk, not diagnosis or certainty."]],
  ["q3-p6", ["States one valid sign or symptom of diabetes mellitus."]],
  ["q3-p7", ["Names a plausible obesity-associated complication.", "Explains a relevant mechanism or health effect.", "Explains how a balanced diet may reduce type 2 diabetes risk.", "Explains how exercise/activity may reduce risk, without promising prevention or replacing clinical care."]],
  ["q4-p1", ["Identifies long-sightedness/hyperopia.", "Explains that rays focus behind the retina for near vision, as shown in the diagram."]],
  ["q4-p2", ["Names a convex/converging lens."]],
  ["q4-p3", ["States that distant objects appear blurred for a short-sighted person."]],
  ["q4-p4", ["States that near objects are usually clearer for a short-sighted person."]],
  ["q4-p5", ["States that ciliary muscles relax for distant focus.", "States that suspensory ligaments become taut.", "States that the lens becomes thinner/less convex.", "Links the lens change to reduced refractive power.", "Connects the changes to bringing distant rays into focus on the retina."]],
  ["q4-p6", ["Explains that cataract clouds the lens.", "Links clouding to scattering/obstruction or reduced transmission of light.", "Links the changed light path/image formation to blurred vision."]],
  ["q4-p7", ["States cataract surgery/removal and replacement with an artificial intraocular lens as a valid correction."]],
  ["q4-p8", ["Explains that reduced pupil dilation lets less light enter in dim conditions and makes night driving more difficult."]],
  ["q5-p1", ["Names one disease that may spread from poorly situated pit latrines.", "Names a distinct second plausible disease."]],
  ["q5-p2", ["States one relevant siting/construction factor.", "Explains why that factor matters for safety or contamination.", "States a distinct second factor.", "Explains why the second factor matters."]],
  ["q5-p3", ["Explains one septic-tank benefit compared with an unlined/poorly sited pit latrine.", "Links that benefit to safer containment or treatment.", "Explains a distinct second benefit.", "Links the second benefit to sanitation or environmental protection."]],
  ["q5-p4", ["Explains one plausible environmental impact of untreated sewage discharge.", "Links it to contamination or oxygen depletion in marine water.", "Explains an effect on aquatic organisms/habitats.", "Explains a human/community or livelihood effect.", "Keeps the answer conditional and does not imply dilution/tides make discharge safe."]],
  ["q6-p1", ["Distinguishes HIV as the virus/infection.", "Distinguishes AIDS as an advanced syndrome/condition resulting from severe immune damage by HIV."]],
  ["q6-p2", ["Identifies CD4 T-helper lymphocytes as the immune cells targeted/destroyed.", "Explains that immune weakening increases vulnerability to opportunistic infections/illness."]],
  ["q6-p3", ["States one possible symptom/sign associated with AIDS.", "States a distinct second symptom/sign without implying any one symptom proves AIDS."]],
  ["q6-p4", ["Rejects the quotation's absolute claim: correct condom use reduces risk but does not make sex risk-free.", "Explains that condoms reduce transmission of HIV and many STIs when used correctly and consistently.", "Notes that effectiveness depends on correct and consistent use and method limitations.", "Offers a balanced, factual conclusion without stigma or fear-based messaging."]],
  ["q6-p5", ["Recommends one effective additional contraceptive method, such as an implant, IUD or pill used correctly.", "Recommends a distinct second reliable method; clarifies that many methods do not prevent STIs, so condoms should continue for STI-risk reduction."]],
  ["q6-p6", ["States that Kim's confidence is not justified solely by her own choices because a partner's injection practices can create exposure risk.", "Explains one plausible HIV transmission route associated with shared injection equipment or sexual exposure.", "Explains that HIV status/risk cannot be inferred from monogamy or appearance and that testing/prevention matters."]],
];

export const HSB_2020_JAN_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "f896000feaa7f3cac5f1787e77dcbb74ebea13cb0b01daf084ed1e007bba1508";

export function verifyHsb2020JanP2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-2020-jan-p2" || paper?.source?.filename !== "CSEC Human and Social Biology P2 2020 JAN.pdf" || paper?.source?.authoredSchemeId !== "HSB-P2-2020-JAN-SPARK-AUTHORED") issues.push("Source identity mismatch.");
  if (parts.length !== 40 || paper.questions.length !== 6) issues.push("Expected all six questions and 40 source response parts.");
  for (const part of parts) {
    const criteria = HSB_2020_JAN_P2_MARKING_CRITERIA[part.id.replace("hsb-2020-jan-p2-", "")];
    if (!criteria || criteria.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or model guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.authoredBySpark !== true || item.sourceSchemeVerified !== false || item.marks !== 1)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || paper?.source?.authoredSchemeSourceSha256 !== sourceSha256) issues.push("Incorrect paper total or source fingerprint.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
