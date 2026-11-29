// SPARK-authored source-specific marking guide for January 2018 Paper 2.
// Examiner-report feedback informed review, but this is not an official mark scheme.
const rows = [
  ["q1-p1", ["Defines a balanced diet as supplying essential nutrients in suitable amounts/proportions.", "Links the amounts to a person's needs, supporting health and normal body function."]],
  ["q1-p2", ["Names one required nutrient other than water.", "Names a distinct second nutrient."]],
  ["q1-p3", ["States one valid function of water other than solvent action."]],
  ["q1-p4", ["Names dietary fibre/roughage as the component helping prevent constipation."]],
  ["q1-p5", ["Uses BMI = mass ÷ height² with correct units/substitution for the listed individuals.", "Calculates the requested BMI values with suitable rounding.", "Assigns categories consistent with the paper's stated/expected BMI bands; BMI is screening, not diagnosis."]],
  ["q1-p6", ["Identifies Peter as the person with the greatest BMI in the table."]],
  ["q1-p7", ["Identifies Stephen as underweight/unhealthy by the paper's classification despite not being obese."]],
  ["q1-p8", ["Gives one plausible hypothesis for the boy/girl obesity comparison.", "Gives a distinct plausible hypothesis; graph comparison alone does not prove causes."]],
  ["q1-p9", ["Gives one plausible explanation for the later sex-group comparison.", "Gives a distinct explanation and identifies these as hypotheses, not graph-proven causes."]],
  ["q2-p1", ["Defines vital capacity as the greatest volume forcibly exhaled after deepest inhalation.", "Includes the maximum/deep-breath condition accurately."]],
  ["q2-p2", ["Names a spirometer as the instrument measuring vital capacity."]],
  ["q2-p3", ["States one factor that increases breathing rate/depth.", "States a distinct second factor.", "States a distinct third factor."]],
  ["q2-p4", ["Explains depressants reduce/slows CNS activity.", "Explains stimulants increase alertness/CNS activity.", "Gives a valid depressant example.", "Gives a valid stimulant example."]],
  ["q2-p5", ["Explains physical dependence as bodily adaptation/withdrawal.", "Distinguishes psychological dependence as craving/perceived mental or emotional need."]],
  ["q2-p6", ["Gives one plausible reason young people may start using drugs.", "Gives a distinct second reason.", "Gives a distinct third reason without stigmatizing young people."]],
  ["q3-p1", ["Correctly identifies label A from the supplied eye figure.", "Correctly identifies label C from the supplied eye figure.", "Correctly identifies label G from the supplied eye figure."]],
  ["q3-p2", ["Matches the light-to-nerve-impulse function to retina/rods and cones.", "Matches light refraction/eye-shape support to vitreous humour.", "Matches lens support to suspensory ligaments."]],
  ["q3-p3", ["Identifies presbyopia/age-related loss of near accommodation.", "Links it to reduced lens flexibility with age.", "Distinguishes it from a short eyeball/hyperopia if explaining cause."]],
  ["q3-p4", ["Recommends a convex/converging lens for the near-focus problem."]],
  ["q3-p5", ["Names a plausible eye disease consistent with the source context, such as glaucoma or hypertensive retinopathy.", "Gives an appropriate treatment/management route and advises professional assessment rather than diagnosing from hypertension history alone."]],
  ["q3-p6", ["States that the eye lens forms an inverted image on the retina.", "Explains that retinal signals are processed by the brain.", "Links brain processing to the upright perception of the scene."]],
  ["q4-p1", ["Lists one suitable antenatal check.", "Lists a distinct second check.", "Lists a distinct third check."]],
  ["q4-p2", ["Gives one plausible breastfeeding benefit.", "Gives a distinct second benefit.", "Gives a distinct third benefit without shaming families."]],
  ["q4-p3", ["Recommends a suitable reversible method for Mandy and explains why it fits delaying pregnancy.", "Recommends a suitable method for Susan and links it to her stated wish not to have more children without assuming sterilisation.", "Recommends a method for Helen consistent with her stated beliefs.", "Explains the choice for Helen in context.", "Provides clear method-choice justification for all three cases.", "Uses respectful, non-coercive family-planning language."]],
  ["q4-p4", ["States one benefit of condoms for pregnancy prevention or STI-risk reduction.", "States a distinct second benefit.", "States one realistic limitation, such as breakage/slippage or incorrect use."]],
  ["q5-p1", ["Names one obesity-associated disease.", "Names two further distinct associated diseases.", "Gives one suitable obesity-management step.", "Gives a distinct second step.", "Gives a distinct third step.", "Uses evidence-based, non-stigmatizing language and recognizes support may be needed."]],
  ["q5-p2", ["Explains Type 1 diabetes involves little/no insulin production.", "Explains Type 2 involves insulin resistance and may later reduce insulin production.", "Gives a distinct accurate difference.", "Avoids age-only or insulin-never claims."]],
  ["q5-p3", ["States one effect of uncontrolled diabetes.", "States a distinct second effect.", "States a distinct third effect.", "States a distinct fourth effect.", "States a distinct fifth effect, allowing chronic complications and symptoms without duplication."]],
  ["q6-p1", ["Describes safe aseptic collection/inoculation of a water sample onto suitable medium.", "Describes sealing and controlled incubation safely.", "Describes observing growth without reopening the plate; unknown cultures remain supervised.", "Gives one suitable home water-purification method.", "Gives a distinct second suitable method.", "Notes that boiling/chlorination reduces microbes but not chemical contamination."]],
  ["q6-p2", ["Describes collection at school and any appropriate sorting/containment.", "Describes covered transport to a landfill.", "Explains controlled placement/compaction.", "Explains covering waste to limit pests/odour/litter.", "Describes leachate or drainage management.", "Describes landfill-gas control or monitoring.", "Explains how operations reduce environmental/community risks.", "Presents the journey in a sensible order.", "Adds a further relevant landfill-operation or control detail."]],
];

export const HSB_2018_JAN_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "17fbed773b79e90dd7f1a8a8f92e13a51cb233ae21e985e125a66bb7f69bf425";

export function verifyHsb2018JanP2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-2018-jan-p2" || paper?.source?.filename !== "CSEC Human and Social Biology P2 2018 JAN.pdf" || paper?.source?.authoredSchemeId !== "HSB-P2-2018-JAN-SPARK-AUTHORED") issues.push("Source identity mismatch.");
  if (parts.length !== 30 || paper.questions.length !== 6) issues.push("Expected all six questions and 30 source response parts.");
  for (const part of parts) {
    const criteria = HSB_2018_JAN_P2_MARKING_CRITERIA[part.id.replace("hsb-2018-jan-p2-", "")];
    if (!criteria || criteria.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or model guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.authoredBySpark !== true || item.sourceSchemeVerified !== false || item.marks !== 1)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || paper?.source?.authoredSchemeSourceSha256 !== sourceSha256) issues.push("Incorrect paper total or source fingerprint.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
