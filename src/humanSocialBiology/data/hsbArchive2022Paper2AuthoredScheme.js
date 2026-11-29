// SPARK's source-specific marking key for May/June 2022 Paper 2. This is an
// internally authored guide, not an official CXC scheme or score approval.
const rows = [
  ["q1-p1", ["Identifies A as a platelet/thrombocyte.", "States that platelets help initiate clotting/reduce blood loss."]],
  ["q1-p2", ["Identifies red blood cells/erythrocytes as the most abundant blood cells shown."]],
  ["q1-p3", ["States that red blood cells transport oxygen using haemoglobin.", "Gives one adaptation and links it to oxygen transport.", "Gives a distinct second adaptation and links it to the function."]],
  ["q1-p4", ["Identifies age group 18–25 as having the highest male HSV-2 count in Table 1."]],
  ["q1-p5", ["Explains one public-health concern of high HSV-2 counts, such as onward transmission.", "Explains a distinct health-service/complication concern.", "Avoids stigma and distinguishes positive-test counts from population incidence rates."]],
  ["q1-p6", ["States that female positive-test counts sum to 515 versus 465 for males in Table 2; a source-aware answer may note the table lacks denominators to establish prevalence rates."]],
  ["q1-p7", ["Explains one plausible economic effect of HPV-related illness, such as treatment costs or work absence.", "Explains a distinct productivity/health-service/economic pathway.", "Links the impact to the table context without claiming the counts quantify its size.", "Adds one further valid economic consequence."]],
  ["q2-p1", ["Writes carbon dioxide and water as reactants.", "Writes glucose and oxygen as products in the balanced equation 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂."]],
  ["q2-p2", ["Identifies X as photosynthesis/carbon fixation by plants.", "Identifies Y as plant respiration.", "Identifies Z as fossil-fuel combustion at the factory."]],
  ["q2-p3", ["Names bacteria or fungi as decomposers."]],
  ["q2-p4", ["Explains that burning vegetation releases carbon dioxide/greenhouse gases.", "Explains that removing plants reduces photosynthetic carbon uptake.", "Links increased greenhouse gases to trapping outgoing heat.", "Completes the link to global warming."]],
  ["q2-p5", ["States one plausible Caribbean impact of global warming.", "Explains a relevant climate mechanism or consequence without attributing a particular storm to climate change alone."]],
  ["q2-p6", ["Suggests one action that reduces carbon emissions or increases carbon storage.", "Suggests a distinct second action.", "Suggests a distinct third action."]],
  ["q3-p1", ["Defines mitosis as nuclear/cell division producing daughter cells.", "States that two genetically similar cells retain the parent's chromosome number (after DNA replication)."]],
  ["q3-p2", ["Identifies stage B as telophase from the supplied figure."]],
  ["q3-p3", ["Identifies asexual reproduction as a process involving mitosis."]],
  ["q3-p4", ["States one accurate feature of mitosis.", "States a distinct second feature."]],
  ["q3-p5", ["Identifies sterilisation as the method with the fewest pregnancies shown (zero in this sample).", "Explains that it is intended as a permanent method that prevents sperm and egg from meeting, without claiming zero failure in all real use.", "Notes the chart gives raw counts rather than rates and participant numbers differ."]],
  ["q3-p6", ["Identifies withdrawal as the method with the greatest pregnancy count shown.", "Explains a limitation such as difficult timing or sperm entering before withdrawal.", "Distinguishes the chart's raw count from a population failure rate and/or notes lack of STI protection."]],
  ["q3-p7", ["Identifies the implant as the likely plotted method with a count similar to the pill; a justified denominator-based limitation is acceptable."]],
  ["q3-p8", ["States one reason typical pill effectiveness may be lower than expected, such as missed doses.", "States a distinct reason such as vomiting/diarrhoea or an interacting medicine."]],
  ["q4-p1", ["Distinguishes an epidemic as above-expected disease occurrence in a community/region from a pandemic as spread across multiple countries/continents.", "States the corresponding comparison/scale accurately."]],
  ["q4-p2", ["Names a valid sedative, such as a barbiturate or benzodiazepine.", "Classifies heroin as an opioid/narcotic (accept the course-framework depressant classification where required)."]],
  ["q4-p3", ["States one healthy trend from the graph with correct direction.", "States one unhealthy trend from the graph with correct direction."]],
  ["q4-p4", ["Explains one plausible social effect of nicotine/vaping trend.", "Links that effect to focus, judgement, school or relationships.", "Explains one plausible economic effect.", "Links that effect to health costs, productivity or spending without claiming the graph proves individual causation."]],
  ["q4-p5", ["Suggests dental caries/tooth decay or gum disease as a likely problem.", "Explains how increased bacteria/plaque can contribute to the dental problem.", "Avoids diagnosing an individual from the population claim."]],
  ["q4-p6", ["States one possible negative health effect of vaping.", "States a distinct second effect, distinguishing nicotine-containing from nicotine-free products where relevant."]],
  ["q5-p1", ["Describes evaporation as liquid water changing to water vapour."]],
  ["q5-p2", ["Describes condensation as water vapour cooling to form liquid droplets."]],
  ["q5-p3", ["Describes precipitation as water falling from clouds to Earth's surface."]],
  ["q5-p4", ["Describes filtration/percolation as water passing through soil/porous material, distinct from phase change."]],
  ["q5-p5", ["Defines pollution as harmful contamination or alteration of the environment by substances/energy.", "Links it to adverse environmental effects at the relevant level."]],
  ["q5-p6", ["Identifies one village pollution type and its likely impact.", "Identifies a distinct pollution type and its impact.", "Identifies the third pollution type and a likely impact.", "Completes all three type-impact matches accurately.", "Accepts noise from the airport, water contamination from greywater/runoff and land pollution from accumulated refuse.", "Does not overstate cloudy beach water as proof of a specific pathogen."]],
  ["q5-p7", ["Suggests one practical action reducing one identified pollution impact.", "Suggests a distinct second action.", "Suggests a distinct third action."]],
  ["q6-p1", ["Identifies A as the medulla oblongata/brainstem and gives one relevant involuntary-function role.", "Identifies B as the cerebellum and gives its movement/balance coordination role.", "Matches each function to the correct labelled structure.", "Provides one additional accurate detail about a matched function."]],
  ["q6-p2", ["Gives one valid spinal reflex example.", "Gives one valid cranial reflex example."]],
  ["q6-p3", ["Explains that the brain plans/initiates voluntary movement.", "Explains transmission of motor impulses through descending pathways/spinal cord.", "Explains that motor neurons activate leg muscles.", "Links coordinated muscle contraction to taking a step.", "Recognizes relearning/practice and neural adaptation rather than describing walking as one simple reflex."]],
  ["q6-p4", ["Names acetylcholine as the expected transmitter at the neuromuscular junction.", "Explains release of neurotransmitter from the presynaptic neuron.", "Explains diffusion across the synaptic cleft and receptor binding.", "Explains that this initiates a signal/muscle response; notes that other central synapses use different transmitters."]],
];

export const HSB_2022_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "b9fa372eb4548f1ece088975e1ab188a63ebc3f371fca68123aa4ed758e57765";

export function createHsb2022MjP2AuthoredScheme(paper) {
  return Object.freeze({
    id: "HSB-P2-2022-MJ-SPARK-AUTHORED",
    paperId: paper.id,
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    sourceSha256,
    scorePublicationApproved: false,
    questions: Object.freeze(paper.questions.map((question, qi) => Object.freeze({
      number: qi + 1,
      parts: Object.freeze(question.parts.map((part, pi) => {
        const criteria = HSB_2022_MJ_P2_MARKING_CRITERIA[`q${qi + 1}-p${pi + 1}`] || [];
        return Object.freeze({
          id: part.id,
          marks: part.marks,
          modelAnswer: part.guidance,
          criteria: Object.freeze(criteria.map(item => Object.freeze({ marks: 1, rule: item, authoredBySpark: true, sourceSchemeVerified: false }))),
        });
      })),
    }))),
  });
}

export function verifyHsb2022MjP2AuthoredScheme(paper, scheme = createHsb2022MjP2AuthoredScheme(paper)) {
  const issues = [];
  const parts = scheme.questions?.flatMap(question => question.parts || []) || [];
  const sourceParts = paper?.questions.flatMap(question => question.parts) || [];
  if (!paper || paper.id !== "hsb-2022-mj-p2" || scheme.paperId !== paper.id || scheme.sourceSha256 !== sourceSha256) issues.push("Source identity mismatch.");
  if (parts.length !== 38 || sourceParts.length !== 38 || scheme.questions?.length !== 6) issues.push("Expected all six questions and 38 source parts.");
  for (const part of parts) {
    const source = sourceParts.find(candidate => candidate.id === part.id);
    if (!source || part.marks !== source.marks || part.criteria.length !== part.marks || part.criteria.reduce((sum, criterion) => sum + criterion.marks, 0) !== part.marks) issues.push(`Invalid or incomplete criteria for ${part.id}.`);
    if (!part.modelAnswer?.trim() || part.criteria.some(criterion => !criterion.rule || criterion.authoredBySpark !== true || criterion.sourceSchemeVerified !== false)) issues.push(`Incomplete or misattributed key for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || scheme.suppliedCxcExaminerScheme !== false || scheme.scorePublicationApproved !== false) issues.push("Incorrect paper total or unsafe scoring approval.");
  return { valid: issues.length === 0, issues, questionCount: scheme.questions?.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
