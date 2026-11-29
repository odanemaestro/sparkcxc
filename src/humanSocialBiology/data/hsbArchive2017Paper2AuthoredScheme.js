// SPARK-authored source-specific marking guide for May/June 2017 Paper 2.
// It is not an official CXC scheme and keeps final written scores disabled.
const rows = [
  ["q1-p1", ["Identifies starch as present from positive iodine test.", "Identifies lipid as present from positive spot test.", "Identifies protein as absent from negative Biuret test."]],
  ["q1-p2", ["Selects French fries as the best match for starch and lipid with no detected protein."]],
  ["q1-p3", ["Defines balanced diet as supplying essential nutrients/energy in suitable amounts.", "Relates balance to individual needs and avoiding deficit/excess."]],
  ["q1-p4", ["Explains how pregnancy changes nutrient/energy requirements.", "Compares with a nonpregnant person of the same age.", "Explains a young person's growth-related needs.", "Compares with older adults' often lower energy needs while recognizing individual variation."]],
  ["q1-p5", ["States excess preformed vitamin A can be stored and may cause toxicity/harm; does not give the printed quantities as safe dosing advice."]],
  ["q1-p6", ["Matches vitamin C deficiency to scurvy.", "Matches iron deficiency to iron-deficiency anaemia.", "Matches vitamin D deficiency to rickets/osteomalacia as appropriate."]],
  ["q1-p7", ["States fibre adds bulk/supports bowel movement or helps prevent constipation."]],
  ["q2-p1", ["Identifies X as the tricuspid valve.", "Identifies Y as the left atrium, following the diagram orientation."]],
  ["q2-p2", ["States the tricuspid valve permits right-atrial to right-ventricular flow and/or prevents backflow."]],
  ["q2-p3", ["Identifies A as red blood cell.", "Identifies B as white blood cell and gives its defence function.", "Identifies C as platelets and gives their clotting role."]],
  ["q2-p4", ["Explains sickling/early red-cell breakdown or small-vessel blockage.", "Links anaemia to fewer effective oxygen-carrying cells.", "Links reduced oxygen supply to less tissue respiration/energy and fatigue.", "Gives a clear causal explanation without implying every symptom has one cause."]],
  ["q2-p5", ["Defines plasma as the liquid blood component containing clotting proteins.", "Defines serum as fluid remaining after clotting with most clotting factors removed."]],
  ["q2-p6", ["Explains plasma filtration from capillaries forms tissue fluid.", "Describes exchange between tissue fluid and cells.", "Explains most tissue fluid returns to blood and excess enters lymphatics."]],
  ["q3-p1", ["Selects label F for triceps muscle."]],
  ["q3-p2", ["Identifies the triceps origin label E.", "Identifies insertion label G on the ulna, following the crop leader lines."]],
  ["q3-p3", ["Identifies D as a hinge joint."]],
  ["q3-p4", ["States hinge joint D permits flexion and extension."]],
  ["q3-p5", ["Explains biceps contracts and triceps relaxes for flexion.", "Explains the roles reverse for extension.", "Identifies the muscles as an antagonistic pair.", "Links contraction/relaxation to movement of the forearm through the curls."]],
  ["q3-p6", ["Defines muscle tone as a small continuous partial contraction at rest.", "Links tone to joint stability/support or posture."]],
  ["q3-p7", ["Advises checking load/route and keeping the weight close.", "Recommends bending hips/knees with stable back and lifting with legs.", "Advises avoiding twisting and seeking help/equipment for 50 kg; posture alone cannot make the load safe."]],
  ["q3-p8", ["States poor lifting posture can cause muscle/ligament strain or back/joint injury."]],
  ["q4-p1", ["Defines homeostasis as regulation of internal conditions within suitable limits.", "Mentions stability despite internal/external change."]],
  ["q4-p2", ["Names one organ and a correct excreted product.", "Names a distinct second organ and a correct product.", "Gives one further valid organ/product match.", "Keeps both requested pairs clear and correct."]],
  ["q4-p3", ["Identifies insulin release when blood glucose rises.", "Explains insulin promotes uptake/storage in insulin-responsive tissues while not claiming every cell requires insulin."]],
  ["q4-p4", ["Identifies glucagon release when blood glucose is low.", "Explains liver glycogen breakdown/glucose release raises blood glucose."]],
  ["q4-p5", ["States excess glucose can be stored as glycogen and/or converted to fat."]],
  ["q4-p6", ["Explains one diet-related risk reduction pathway for a named lifestyle disease.", "Explains one exercise-related pathway.", "Links choices to the disease mechanism/risk.", "Avoids guarantees or blame."]],
  ["q5-p1", ["Gives one asthma sign/symptom.", "Gives a distinct second sign/symptom.", "Names one plausible trigger.", "Names a distinct trigger.", "Explains airway inflammation/smooth-muscle tightening narrows airways.", "Links narrowing to difficult airflow/breathing."]],
  ["q5-p2", ["Defines communicable disease as infectious and transmissible directly/indirectly.", "Defines non-communicable disease as not spread between hosts by a pathogen.", "Gives one valid communicable example.", "Gives one valid non-communicable example."]],
  ["q5-p3", ["Corrects the premise: poor male hygiene is not the cause of cervical cancer.", "Identifies persistent high-risk HPV infection as the cause of nearly all cervical cancers.", "Explains circumcision is at most partial risk reduction, not complete protection.", "Separates circumcision from vaccination and screening prevention.", "Avoids blaming/stigmatizing a partner and explains the transmission link accurately."]],
  ["q6-p1", ["Names cholera as the disease caused by Vibrio cholerae.", "Gives one valid symptom.", "Gives a distinct second symptom and recognizes urgent rehydration/assessment where appropriate."]],
  ["q6-p2", ["Explains the pictured drop latrine discharges faeces into a stream and contaminates water.", "Recommends one safely sited/maintained alternative sanitation system.", "Explains containment/treatment prevents faecal contamination.", "Justifies the recommendation with site/water-protection reasoning.", "Includes a relevant maintenance or separation-from-water safeguard.", "Does not endorse the pictured discharge."]],
  ["q6-p3", ["Explains one community measure that reduces water pollution.", "Explains a distinct second measure.", "Explains a distinct third measure.", "Links measures to preventing pollutant entry or treating wastewater.", "Includes practical sanitation/runoff/solid-waste control.", "Gives a further valid community action or monitoring step."]],
];

export const HSB_2017_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "c5e7e9b9cb45553c965670417caf67def88c44c0607013b230b33b3b80693dfd";

export function verifyHsb2017MjP2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-2017-mj-p2" || paper?.source?.filename !== "CSEC Human and Social Biology P2 2017 MJ.pdf" || paper?.source?.authoredSchemeId !== "HSB-P2-2017-MJ-SPARK-AUTHORED") issues.push("Source identity mismatch.");
  if (parts.length !== 33 || paper.questions.length !== 6) issues.push("Expected all six questions and 33 source response parts.");
  for (const part of parts) {
    const criteria = HSB_2017_MJ_P2_MARKING_CRITERIA[part.id.replace("hsb-2017-mj-p2-", "")];
    if (!criteria || criteria.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or model guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.authoredBySpark !== true || item.sourceSchemeVerified !== false || item.marks !== 1)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || paper?.source?.authoredSchemeSourceSha256 !== sourceSha256) issues.push("Incorrect paper total or source fingerprint.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
