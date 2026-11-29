// SPARK-authored source-specific marking guide for January 2014 Paper 2.
// Not an official CXC scheme; uncertain historical claims remain qualified.
const rows = [
  ["q1-p1", ["Identifies A as larynx.", "Identifies B as trachea.", "Identifies C as the airway branch indicated (bronchus/bronchiole as leader tip shows)."]],
  ["q1-p2", ["Selects respiratory disease."]],
  ["q1-p3", ["States one valid asthma symptom/sign.", "States a distinct second sign/symptom."]],
  ["q1-p4", ["Provides graph title and labelled axes with appropriate units.", "Uses an even scale and accurate bars for City 25, Countryside A 5 and Countryside B 40 per 1000.", "Presents the three data values correctly with a clear category/scale layout."]],
  ["q1-p5", ["Uses the high Countryside B count/heavy-industry context as a possible irritant explanation.", "Links the data to asthma triggers while noting association does not prove industrial causation or control for population size.", "Accounts for the other locations with plausible trigger differences, without overclaiming.", "Uses the supplied data and relevant asthma knowledge in a reasoned comparison."]],
  ["q1-p6", ["Describes the general co-rise/peak/fall pattern in dust and attacks.", "Notes a meaningful exception such as the December asthma rise while dust falls."]],
  ["q2-p1", ["Identifies A as a white blood cell/leukocyte.", "Identifies B as a red blood cell/erythrocyte."]],
  ["q2-p2", ["Gives one correct white-blood-cell defence function.", "Gives red blood cell oxygen transport using haemoglobin."]],
  ["q2-p3", ["States fibrinogen is soluble in plasma.", "States fibrin is insoluble and forms clot threads."]],
  ["q2-p4", ["Shows reduced/narrowed arterial lumen/vasoconstriction.", "Explains nicotine stimulates sympathetic effects such as increased heart rate/blood pressure.", "Annotates one relevant consequence for blood flow/vascular risk.", "Does not claim nicotine itself directly creates plaque.", "Provides a clear source figure completion plus explanatory labels."]],
  ["q2-p5", ["Explains fluid filters from capillaries into tissue spaces during prolonged sitting.", "Links limited leg movement to reduced venous/lymph return and tissue-fluid accumulation.", "Explains walking activates the muscle pump and improves return.", "Recognizes persistent swelling needs clinical assessment rather than assuming a harmless cause."]],
  ["q3-p1", ["Identifies A as Bowman's capsule.", "Identifies B as collecting duct."]],
  ["q3-p2", ["Gives one accurate function of Bowman's capsule.", "Gives one accurate function of collecting duct, including ADH-regulated water reabsorption where relevant."]],
  ["q3-p3", ["Names another excretory organ.", "Names a correct substance it excretes."]],
  ["q3-p4", ["Explains membrane permits small wastes/ions to diffuse.", "Explains it retains blood cells/large plasma proteins through selective permeability."]],
  ["q3-p5", ["Explains equal glucose concentration prevents net glucose diffusion.", "Links this to maintaining blood glucose while other substances diffuse along gradients."]],
  ["q3-p6", ["Explains osmoreceptors detect high blood solute concentration.", "Identifies increased ADH release.", "Explains collecting ducts become more permeable and reabsorb more water.", "Links response to smaller, more concentrated urine and restored blood balance.", "Mentions increased thirst or a further valid regulatory detail."]],
  ["q4-p1", ["Completes sewage content with human excreta/urine/faeces and wastewater/household refuse terms consistent with the source.", "Supplies two distinct valid components.", "Completes the third household-waste component accurately."]],
  ["q4-p2", ["Suggests one practical refuse-reduction action for a remote community.", "Suggests a distinct second action."]],
  ["q4-p3", ["Explains one health pathway from open dumping near a playground, such as vectors/pathogens or contaminated soil/water.", "Links the exposure to community/child health risk."]],
  ["q4-p4", ["Names one plausible disease linked to unsafe refuse disposal.", "Names a distinct second disease."]],
  ["q4-p5", ["Identifies primary sedimentation/settling as the step immediately before activated sludge."]],
  ["q4-p6", ["States one valid similarity between activated sludge and biological filter treatment.", "States a distinct second similarity.", "Explains suspended aerated microbial flocs in activated sludge.", "Explains attached biofilm/trickling media in biological filter.", "Gives a further accurate difference such as process configuration or biomass arrangement."]],
  ["q5-p1", ["States sterilization destroys all microbial life including spores.", "States disinfection reduces/inactivates many pathogens but may not destroy spores.", "Gives one distinct difference in process/strength/use.", "Gives a further accurate contrast without conflating the terms."]],
  ["q5-p2", ["Gives one suitable baby-care situation for sterilization.", "Gives a distinct second sterilization situation.", "Gives one suitable disinfection situation.", "Gives a distinct second disinfection situation and includes safe-use context."]],
  ["q5-p3", ["Defines antibiotic as a medicine that kills bacteria or inhibits bacterial growth.", "Distinguishes bacterial treatment from viral infections."]],
  ["q5-p4", ["Explains resistance can allow bacteria to survive and multiply.", "Links inappropriate/changed antibiotic use to treatment failure without overclaiming causation from the vignette.", "Advises taking antibiotics only when prescribed.", "Advises following the current prescriber's directions and seeking review if ineffective.", "Warns against sharing/reusing medication and gives a further relevant prevention measure."]],
  ["q6-p1", ["Distinguishes continuous variation as a range with an example.", "Distinguishes discontinuous variation as categories with a valid example.", "Gives an accurate contrast in type of variation.", "Uses a scientifically suitable example for each."]],
  ["q6-p2", ["States usual Down syndrome is trisomy 21: 47 rather than 46 chromosomes.", "Recognizes other translocation/mosaic forms exist or accurately describes the common form without universal overstatement."]],
  ["q6-p3", ["Shows correct maternal gametes Xᴿ and Xʳ and paternal gametes Xᴿ and Y.", "Completes the four genotype combinations correctly.", "Identifies XᴿXᴿ daughter phenotype.", "Identifies XᴿXʳ carrier daughter phenotype.", "Identifies XᴿY unaffected son and XʳY affected son phenotypes.", "States appropriate probabilities under the stated simplified model."]],
  ["q6-p4", ["Identifies non-ionising radiofrequency electromagnetic radiation as the pollution/exposure type."]],
  ["q6-p5", ["Avoids claiming a human effect is proven by tower proximity; gives a careful qualified response distinguishing high-intensity heating from ordinary compliant exposure."]],
  ["q6-p6", ["Suggests a proportionate action such as meeting exposure standards/restricted access and rejects unsupported medical action."]],
];

export const HSB_2014_JAN_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "e886a3af9340bb5b570580c9c60072934c5dcbae1ef67327d01589c5959c6dff";

export function verifyHsb2014JanP2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-2014-jan-p2" || paper?.source?.filename !== "CSEC Human and Social Biology P2 2014 JAN.pdf" || paper?.source?.authoredSchemeId !== "HSB-P2-2014-JAN-SPARK-AUTHORED") issues.push("Source identity mismatch.");
  if (parts.length !== 33 || paper.questions.length !== 6) issues.push("Expected all six questions and 33 source response parts.");
  for (const part of parts) {
    const criteria = HSB_2014_JAN_P2_MARKING_CRITERIA[part.id.replace("hsb-2014-jan-p2-", "")];
    if (!criteria || criteria.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or model guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.authoredBySpark !== true || item.sourceSchemeVerified !== false || item.marks !== 1)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || paper?.source?.authoredSchemeSourceSha256 !== sourceSha256) issues.push("Incorrect paper total or source fingerprint.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
