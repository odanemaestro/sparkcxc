// SPARK's source-specific marking key for January 2021 Paper 2. It is an
// internal teaching rubric, not an official CXC scheme or score approval.
const rows = [
  ["q1-p1", ["Identifies A as ventilation/breathing.", "Identifies B as alveolar-capillary gas exchange by diffusion."]],
  ["q1-p2", ["States one gas-exchange adaptation of the alveolus/capillary walls and links it to diffusion.", "States a distinct adaptation and its link, such as thin moist surfaces, surface area or blood supply."]],
  ["q1-p3", ["Explains that energy from respiration phosphorylates ADP to ATP at the point shown.", "Explains that ATP breakdown releases usable energy at the other point, matching the arrow labels."]],
  ["q1-p4", ["Reads the graph's x-axis and identifies when oxygen uptake first falls below oxygen requirement."]],
  ["q1-p5", ["Explains that exercise raises muscle ATP/oxygen demand.", "Explains that oxygen delivery/aerobic respiration cannot increase immediately at the same rate.", "Links the temporary mismatch to oxygen deficit."]],
  ["q1-p6", ["States one valid compensatory response, such as anaerobic respiration in muscle or increased breathing/heart rate."]],
  ["q1-p7", ["Identifies 30 minutes from the plotted recovery point where uptake again meets oxygen requirement; reads the broken time axis correctly."]],
  ["q1-p8", ["Explains that extra oxygen supports lactate oxidation/removal or repayment of the oxygen debt.", "Explains restoration of ATP/phosphocreatine or oxygen stores.", "Links recovery oxygen to returning the body toward resting conditions."]],
  ["q2-p1", ["Identifies A as lymph nodes from the label arrows.", "Identifies B as a lymphatic vessel from the label arrow."]],
  ["q2-p2", ["States one valid spleen function, such as filtering blood, removing aged red cells or supporting immune responses."]],
  ["q2-p3", ["Explains that blood pressure forces plasma through capillary walls to form tissue fluid.", "Explains that most tissue fluid returns to capillaries at the venous end.", "Explains that excess tissue fluid enters lymph capillaries and is returned to blood as lymph."]],
  ["q2-p4", ["States that coronavirus disease is viral, so antibiotics do not treat it.", "Explains that unnecessary antibiotic use can cause adverse effects or select for antibiotic-resistant bacteria."]],
  ["q2-p5", ["Identifies artificially acquired active immunity after vaccination."]],
  ["q2-p6", ["Explains one reason illness can occur after vaccination, such as exposure before protection develops.", "Explains that protection is incomplete or not immediate and may reduce risk/severity rather than guarantee prevention.", "Recognizes that symptoms may be due to another illness or individual response variation."]],
  ["q2-p7", ["Explains one reason exposure may not lead to infection/symptoms, such as insufficient infectious dose or immune clearance.", "Explains a distinct possibility such as immune protection or asymptomatic infection.", "States that exposure alone cannot establish infection or symptoms."]],
  ["q3-p1", ["Defines cell differentiation as development of specialized structure/function from an unspecialized cell.", "Links specialization to a particular role."]],
  ["q3-p2", ["Identifies Cell A as skeletal/striated muscle cell from the visible banded fibres.", "States its function as contraction/movement."]],
  ["q3-p3", ["Identifies Cell B as epithelial cell from the sheet of polygonal cells.", "States a suitable function, such as covering/protection of body surfaces."]],
  ["q3-p4", ["Identifies the vacuole as the likely structure affected in a wilted plant (loss of turgor).", "Identifies chloroplast as the organelle for carbon-dioxide uptake/photosynthesis."]],
  ["q3-p5", ["Explains that myelin insulates the axon.", "Links loss of insulation to slower/disrupted nerve impulses.", "Links impaired signalling to reduced arm muscle control/movement."]],
  ["q3-p6", ["Explains one life characteristic the pinwheel does not perform through living cells.", "Explains a distinct second characteristic.", "Explains a distinct third characteristic.", "Explains a fourth characteristic and concludes that motion alone does not make the pinwheel living."]],
  ["q4-p1", ["Names HIV as the causative virus of AIDS."]],
  ["q4-p2", ["States one valid method for limiting HIV transmission, such as consistent condom use, testing/treatment or avoiding shared needles."]],
  ["q4-p3", ["Names one sexually transmitted infection that can harm a fetus/newborn.", "Names a distinct second STI."]],
  ["q4-p4", ["States one possible newborn effect of maternal STI.", "States a distinct second effect."]],
  ["q4-p5", ["Identifies Country Z as having the highest listed birth count (70 per thousand).", "Explains a plausible withdrawal-method limitation such as timing or lack of STI protection; the table alone does not prove causation."]],
  ["q4-p6", ["Identifies condoms as the most protective of the table's listed methods when used correctly and consistently.", "Explains pregnancy prevention and/or added STI protection while noting the table reports ecological birth rates, not a controlled effectiveness comparison."]],
  ["q4-p7", ["States one plausible reason condom-associated births may remain high, such as inconsistent/incorrect use.", "States a distinct access/context/education or ecological-table limitation."]],
  ["q4-p8", ["States that condoms reduce the risk of many sexually transmitted infections when used correctly and consistently."]],
  ["q4-p9", ["Names one highly effective non-surgical method, such as an implant or IUD.", "Names a distinct effective non-surgical method, such as injection or pill with correct use."]],
  ["q5-p1", ["Explains that a balanced diet supplies suitable energy and essential nutrients.", "Explains that proportions/variety should meet the person's health, growth or activity needs."]],
  ["q5-p2", ["Identifies the largest-share group in the source Caribbean food guide, such as staples/energy-giving foods.", "Identifies foods high in fats, oils, salt and sugar as the smallest/limited-share group."]],
  ["q5-p3", ["States one benefit of dietary fibre.", "States a distinct second benefit."]],
  ["q5-p4", ["Explains that a vitamin-A gene is selected/isolated and inserted into a plasmid.", "Explains that bacteria carry/replicate the recombinant plasmid containing the gene.", "Explains introduction of the gene into plant cells/DNA.", "Explains selection/growth of transformed plant cells.", "Explains expression of the gene to produce beta-carotene/vitamin-A precursor in the plant."]],
  ["q5-p5", ["States one potential nutritional/food-security advantage of vitamin-A engineering.", "States a distinct advantage or suitable qualification regarding access/local suitability."]],
  ["q5-p6", ["States one possible way genetic engineering could improve food production.", "States a distinct second application."]],
  ["q6-p1", ["Describes one valid home water-purification method with sufficient steps/detail.", "Explains how the first method removes/kills contaminants or pathogens.", "Describes a distinct second valid method.", "Explains the second method's action/appropriate safe use."]],
  ["q6-p2", ["Identifies sample F as having the fewest visible colonies.", "Identifies sample C as having the greatest visible colonies."]],
  ["q6-p3", ["Explains one plausible contamination route, such as sewage/animal waste or runoff.", "Links the route to the sampled water.", "Explains a distinct second contamination route.", "Links the second route to the water, with appropriate lab-safety caution."]],
  ["q6-p4", ["Explains how untreated sewage/pathogens can reach community water or living areas.", "Links exposure to diarrhoeal/other infections.", "Explains an additional health/environmental pathway or consequence."]],
  ["q6-p5", ["Identifies primary sewage treatment as screening/sedimentation/solids removal.", "Identifies secondary treatment as microbial breakdown of organic waste."]],
];

export const HSB_2021_JAN_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "0f1bec79c64e5827c18d7c533cced170bb15faae752711f3daddf7052975ae6a";

export function createHsb2021JanP2AuthoredScheme(paper) {
  return Object.freeze({
    id: "HSB-P2-2021-JAN-SPARK-AUTHORED",
    paperId: paper.id,
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    sourceSha256,
    scorePublicationApproved: false,
    questions: Object.freeze(paper.questions.map((question, qi) => Object.freeze({
      number: qi + 1,
      parts: Object.freeze(question.parts.map((part, pi) => {
        const criteria = HSB_2021_JAN_P2_MARKING_CRITERIA[`q${qi + 1}-p${pi + 1}`] || [];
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

export function verifyHsb2021JanP2AuthoredScheme(paper, scheme = createHsb2021JanP2AuthoredScheme(paper)) {
  const issues = [];
  const parts = scheme.questions?.flatMap(question => question.parts || []) || [];
  const sourceParts = paper?.questions.flatMap(question => question.parts) || [];
  if (!paper || paper.id !== "hsb-2021-jan-p2" || scheme.paperId !== paper.id || scheme.sourceSha256 !== sourceSha256) issues.push("Source identity mismatch.");
  if (parts.length !== 41 || sourceParts.length !== 41 || scheme.questions?.length !== 6) issues.push("Expected all six questions and 41 source parts.");
  for (const part of parts) {
    const source = sourceParts.find(candidate => candidate.id === part.id);
    if (!source || part.marks !== source.marks || part.criteria.length !== part.marks || part.criteria.reduce((sum, criterion) => sum + criterion.marks, 0) !== part.marks) issues.push(`Invalid or incomplete criteria for ${part.id}.`);
    if (!part.modelAnswer?.trim() || part.criteria.some(criterion => !criterion.rule || criterion.authoredBySpark !== true || criterion.sourceSchemeVerified !== false)) issues.push(`Incomplete or misattributed key for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || scheme.suppliedCxcExaminerScheme !== false || scheme.scorePublicationApproved !== false) issues.push("Incorrect paper total or unsafe scoring approval.");
  return { valid: issues.length === 0, issues, questionCount: scheme.questions?.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
