// SPARK-authored source-specific marking guide for January 2019 Paper 2.
// It is not an official CXC marking scheme and cannot approve score release.
const rows = [
  ["q1-p1", ["Identifies the labelled upper-arm muscle A as biceps/biceps brachii."]],
  ["q1-p2", ["Names triceps/triceps brachii as the antagonistic muscle."]],
  ["q1-p3", ["Explains that biceps contracts to flex the elbow.", "Explains that triceps relaxes as the forearm bends (or gives the correctly reversed action for extension)."]],
  ["q1-p4", ["Gives one valid human reason for locomotion.", "Gives a distinct second reason."]],
  ["q1-p5", ["Includes a clear title for annual dengue and malaria cases.", "Labels axes and years/units accurately.", "Uses a consistent scale/key and plots the two series correctly for all years: dengue 160, 125, 80, 50, 0; malaria 30, 0, 45, 70, 117."]],
  ["q1-p6", ["Identifies Island X using the supplied totals: 415 dengue cases versus 262 malaria cases on Island Y."]],
  ["q1-p7", ["Gives one plausible factor that could reduce dengue cases.", "Gives a distinct second factor.", "Gives a distinct third factor, while not claiming the table proves which factor caused the decline."]],
  ["q1-p8", ["States one valid similarity between malaria and dengue.", "States a distinct valid similarity without claiming the diseases have the same pathogen."]],
  ["q2-p1", ["Defines excretion as removal of metabolic waste made by cells.", "Distinguishes excretion from removal of undigested food or other waste disposal."]],
  ["q2-p2", ["Identifies renal vein as the structure carrying blood away from the kidney; accepts source label A."]],
  ["q2-p3", ["Identifies renal cortex as the region housing glomeruli/Bowman's capsules; accepts source label C."]],
  ["q2-p4", ["Identifies urethra as the urine-exit structure; accepts the source-correct label E despite the printed A–D instruction."]],
  ["q2-p5", ["Identifies urinary bladder as the urine-storage structure; accepts source label D."]],
  ["q2-p6", ["Gives one plausible consequence of unmanaged diabetes.", "Gives a distinct second effect.", "Gives a distinct third effect without implying that every patient experiences them."]],
  ["q2-p7", ["Recommends one practical diabetes-management action.", "Recommends a distinct second action.", "Recommends a distinct third action and recognises care should be individualized."]],
  ["q2-p8", ["Names a plausible disease associated with smoking/overweight risk.", "Gives one relevant symptom.", "Gives a distinct symptom and does not diagnose Mike from risk factors alone."]],
  ["q3-p1", ["Names the brain as a CNS component.", "Names the spinal cord as the other CNS component."]],
  ["q3-p2", ["Names cranial/spinal nerves or the peripheral nervous system's nerves outside brain and spinal cord."]],
  ["q3-p3", ["Matches cerebrum to C, the conscious thought/memory/learning function."]],
  ["q3-p4", ["Matches cerebellum to D, balance/posture/movement coordination."]],
  ["q3-p5", ["Matches pituitary gland to B, hormone secretion controlling growth/metabolism."]],
  ["q3-p6", ["Names a clearly voluntary action.", "Explains that the brain/cerebrum initiates the action.", "Describes motor-impulse transmission through CNS/peripheral motor nerves to skeletal muscle.", "Links the impulse to muscle contraction and the voluntary movement."]],
  ["q3-p7", ["Names one stimulant drug.", "Names a distinct stimulant drug.", "Names one depressant drug."]],
  ["q3-p8", ["Defines physical dependence by bodily adaptation/withdrawal.", "Distinguishes psychological dependence by craving or perceived emotional/mental need."]],
  ["q4-p1", ["Gives Conrad's genotype as XY under the paper's simplified XX/XY model.", "Gives April's genotype as XX under that model."]],
  ["q4-p2", ["Identifies Y chromosome as the chromosome associated with typical male development in the model.", "Identifies X chromosome as the female-associated chromosome requested for April."]],
  ["q4-p3", ["Identifies Down syndrome/trisomy 21 from the karyotype."]],
  ["q4-p4", ["States that the mother contributes an X sex chromosome."]],
  ["q4-p5", ["Answers whether it can be inherited with a qualified distinction: most nondisjunction cases are not inherited, while some translocation forms can be."]],
  ["q4-p6", ["Defines degeneration as progressive deterioration/loss of function.", "Places that deterioration in tissues/organs or over time."]],
  ["q4-p7", ["Gives one accurate similarity between haemophilia and sickle-cell disease.", "Gives a distinct second similarity.", "Gives one accurate difference in cause, inheritance or affected blood component.", "Gives a distinct second difference.", "Keeps the diseases distinct (clotting factor vs abnormal haemoglobin/red cells).", "Uses medically sound language without overgeneralising severity or inheritance."]],
  ["q5-p1", ["Covers physical well-being.", "Covers mental well-being.", "Covers social well-being.", "Clarifies that health is more than simply the absence of disease."]],
  ["q5-p2", ["Names one plausible hygiene-related infection.", "Names a distinct plausible infection."]],
  ["q5-p3", ["Names one food-treatment method and describes how it reduces pathogens.", "Names a distinct second method.", "Explains how the second method reduces/removes pathogens.", "Uses appropriate controls such as adequate cooking/pasteurization conditions.", "Keeps food handling claims accurate.", "Avoids implying washing alone sterilizes food."]],
  ["q5-p4", ["Identifies antibiotic resistance as a distinct issue from personal allergy/sensitivity.", "Explains that resistant bacteria survive exposure.", "Explains that resistant bacteria reproduce/spread."]],
  ["q6-p1", ["Lists one valid sewage-treatment stage.", "Lists a second distinct stage.", "Lists a third distinct stage.", "Lists a fourth distinct stage in a sensible treatment sequence."]],
  ["q6-p2", ["Names one unsafe household sewage-disposal method.", "Names a distinct second unsafe method."]],
  ["q6-p3", ["Advises against applying raw pit contents to food crops.", "Explains one pathogen/parasite exposure risk.", "Explains a distinct soil, water or crop-contamination risk.", "Adds a further valid supporting reason without advising unsafe handling."]],
  ["q6-p4", ["Recommends safe emptying/treatment or a properly managed alternative.", "Gives a distinct practical action or safe-disposal recommendation."]],
  ["q6-p5", ["Names mutation as the likely intended source event, while recognising the vignette alone does not prove it."]],
  ["q6-p6", ["States one population-level benefit of genetic variation.", "States a distinct benefit or explains how variation supports adaptation/selection without claiming every mutation is beneficial."]],
];

export const HSB_2019_JAN_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "5d7c5e651c7b1fdabefa308b723edfd7363fc75cb954002e465744940e90a0a3";

export function verifyHsb2019JanP2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-2019-jan-p2" || paper?.source?.filename !== "CSEC Human and Social Biology P2 2019 JAN.pdf" || paper?.source?.authoredSchemeId !== "HSB-P2-2019-JAN-SPARK-AUTHORED") issues.push("Source identity mismatch.");
  if (parts.length !== 41 || paper.questions.length !== 6) issues.push("Expected all six questions and 41 source response parts.");
  for (const part of parts) {
    const criteria = HSB_2019_JAN_P2_MARKING_CRITERIA[part.id.replace("hsb-2019-jan-p2-", "")];
    if (!criteria || criteria.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or model guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.authoredBySpark !== true || item.sourceSchemeVerified !== false || item.marks !== 1)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || paper?.source?.authoredSchemeSourceSha256 !== sourceSha256) issues.push("Incorrect paper total or source fingerprint.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
