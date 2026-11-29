// SPARK's source-specific marking key for January 2023 Paper 2. This is not
// an official CXC scheme and cannot authorize score publication.
const rows = [
  ["q1-p1", ["Names one valid greenhouse gas."]],
  ["q1-p2", ["Lists one distinct human practice that increases greenhouse gases.", "Lists a distinct second practice.", "Lists a distinct third practice."]],
  ["q1-p3", ["Identifies the disaster category with the greatest increase between the plotted years, comparing change rather than final height."]],
  ["q1-p4", ["Identifies the category with the greatest plotted frequency in 2000 only."]],
  ["q1-p5", ["Explains one way flooding can disrupt food availability/access.", "Explains a distinct second pathway to food insecurity."]],
  ["q1-p6", ["States one social effect of sea-level rise.", "States one economic effect.", "States a distinct second economic effect."]],
  ["q1-p7", ["Names one renewable energy source.", "Names a distinct second renewable source."]],
  ["q1-p8", ["Explains how a renewable source reduces a Caribbean environmental problem, such as fossil-fuel emissions.", "Develops the environmental benefit or energy-security link, allowing for managed siting impacts."]],
  ["q2-p1", ["Selects the figure letter pointing to the testes, using the printed crop."]],
  ["q2-p2", ["Selects the figure letter pointing to the prostate gland."]],
  ["q2-p3", ["Selects the figure letter pointing to the seminal vesicle(s)."]],
  ["q2-p4", ["Explains that the ovum contains cytoplasm/nutrient reserves for early development.", "Contrasts this with the sperm's smaller, streamlined role in delivering genetic material."]],
  ["q2-p5", ["Names LH as a hormone necessary for ovulation.", "Names FSH as the other hormone necessary for ovulation."]],
  ["q2-p6", ["Identifies progesterone as the hormone important for endometrial thickening in the luteal phase."]],
  ["q2-p7", ["States that basal temperature rises slightly around/after ovulation.", "Explains a cautious fertility-tracking significance without claiming it precisely predicts ovulation or prevents pregnancy."]],
  ["q2-p8", ["States that FSH stimulates ovarian follicle growth/maturation or supports sperm production in males."]],
  ["q2-p9", ["Explains that Pap testing screens for cervical cell changes/precancer.", "Links follow-up/treatment to reduced cervical-cancer incidence.", "Clarifies that Pap tests do not screen for endometrial/uterine cancer.", "Gives an accurate limitation or appropriate follow-up explanation without treating the source's grouped cancers as equivalent."]],
  ["q3-p1", ["Defines pollutant as a harmful substance or energy that causes adverse environmental effects at the relevant level.", "Includes its introduction/presence in the environment."]],
  ["q3-p2", ["Names one air-pollution source other than factory exhaust.", "Names a distinct second source."]],
  ["q3-p3", ["States one harmful air-pollution effect other than acid rain.", "States a distinct second effect."]],
  ["q3-p4", ["Matches urbanization to reduced groundwater storage/increased runoff.", "Matches deforestation to reduced transpiration and increased runoff/erosion.", "Matches factory exhaust to the source's simplified cloud/precipitation statement.", "Matches dams to increased surface area/evaporation; use each letter once."]],
  ["q3-p5", ["Identifies one nutrient source shown, such as fertilizer.", "Identifies a distinct second source, such as sewage/septic discharge.", "Identifies a distinct third source, such as manure/runoff; exclude items that do not add relevant nutrients."]],
  ["q3-p6", ["Recommends one action that reduces nitrogen/phosphorus entering water.", "Recommends a distinct second nutrient-reduction action."]],
  ["q4-p1", ["Defines phenotype as observable characteristics resulting from genotype and environment.", "Defines homozygous as two identical alleles for a gene."]],
  ["q4-p2", ["Names X as one human sex chromosome.", "Names Y as the other human sex chromosome."]],
  ["q4-p3", ["Gives Ned's genotype as XʰY.", "Gives Brian's unaffected genotype as XᴴY."]],
  ["q4-p4", ["Identifies that the mother must carry Xʰ to have an affected son in the stated model.", "States that the father's genotype/phenotype is not determined by the sons because each son inherits his Y chromosome.", "Gives one compatible paternal genotype/phenotype possibility.", "Shows the mother's possible Xᴴ and Xʰ gametes.", "Shows the father's Y gamete and relevant X gamete(s), consistent with his stated possible genotype.", "Gives a Punnett outcome/offspring combination compatible with the two sons and clearly states assumptions."]],
  ["q4-p5", ["Explains that haemophilia is usually X-linked recessive.", "Explains that a male with an affected allele on his single X is affected.", "Explains that females usually need affected alleles on both X chromosomes; carriers may be unaffected."]],
  ["q5-p1", ["Identifies SARS-CoV-2 viral antigen (or a valid viral surface antigen) as the antigen.", "Explains that antibiotics act against bacteria, not viruses."]],
  ["q5-p2", ["Defines immunity as the ability to resist/control infection through immune defenses."]],
  ["q5-p3", ["Explains that immunization safely exposes the immune system to an antigen, commonly by vaccination.", "Explains that the body mounts an antibody/cellular response.", "Explains formation of immune memory; protection is not necessarily complete."]],
  ["q5-p4", ["Explains one innate/adaptive defense response to SARS-CoV-2.", "Explains a distinct response, such as antibodies or B-cell action.", "Explains a T-cell role or immune memory in controlling infection."]],
  ["q5-p5", ["Identifies naturally acquired active immunity from infection.", "Explains that Ethan's own immune system responds and forms memory.", "Notes that protection can vary or wane and infection is not recommended as a way to gain immunity."]],
  ["q5-p6", ["Explains that prior infection may provide some protection but does not guarantee protection against a new variant.", "Links uncertainty to waning immunity or antigenic differences between variants.", "Recommends following current public-health guidance rather than assuming immunity is complete."]],
  ["q6-p1", ["Identifies structure X from the heart crop.", "States that the identified valve/structure prevents backflow or supports one-way blood flow, as appropriate to the crop."]],
  ["q6-p2", ["Identifies the heart showing ventricular contraction as systole.", "States that blood is being ejected/ventricles emptied."]],
  ["q6-p3", ["States that blood in the left ventricle is oxygenated.", "Justifies this by its return from the lungs and/or impending flow to the body through the aorta."]],
  ["q6-p4", ["Identifies one risk factor visibly supported by the dinner-table image, excluding obesity.", "Identifies a distinct second depicted risk factor.", "Identifies a distinct third risk factor; avoid treating a cartoon as diagnosis or proof of a person's habits."]],
  ["q6-p5", ["Names one plausible NCD associated with the identified risk factors.", "Names a distinct second plausible NCD."]],
  ["q6-p6", ["Explains one government strategy to reduce childhood obesity risk.", "Links it to food/activity access or another relevant mechanism.", "Explains a distinct second strategy.", "Links the second strategy to a plausible health outcome without stigmatizing children."]],
];

export const HSB_2023_JAN_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "e844b2ab95efe4050157290d853b0683c01c2dfee97f44e215319d10a9cab8f7";

export function createHsb2023JanP2AuthoredScheme(paper) {
  return Object.freeze({
    id: "HSB-P2-2023-JAN-SPARK-AUTHORED",
    paperId: paper.id,
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    sourceSha256,
    scorePublicationApproved: false,
    questions: Object.freeze(paper.questions.map((question, qi) => Object.freeze({
      number: qi + 1,
      parts: Object.freeze(question.parts.map((part, pi) => {
        const criteria = HSB_2023_JAN_P2_MARKING_CRITERIA[`q${qi + 1}-p${pi + 1}`] || [];
        return Object.freeze({
          id: part.id,
          marks: part.marks,
          modelAnswer: part.guidance,
          criteria: Object.freeze(criteria.map(item => Object.freeze({
            marks: 1,
            rule: typeof item === "string" ? item : item.rule,
            voided: typeof item === "string" ? false : item.voided,
            authoredBySpark: true,
            sourceSchemeVerified: false,
          }))),
        });
      })),
    }))),
  });
}

export function verifyHsb2023JanP2AuthoredScheme(paper, scheme = createHsb2023JanP2AuthoredScheme(paper)) {
  const issues = [];
  const parts = scheme.questions?.flatMap(question => question.parts || []) || [];
  const sourceParts = paper?.questions.flatMap(question => question.parts) || [];
  if (!paper || paper.id !== "hsb-2023-jan-p2" || scheme.paperId !== paper.id || scheme.sourceSha256 !== sourceSha256) issues.push("Source identity mismatch.");
  if (parts.length !== 40 || sourceParts.length !== 40 || scheme.questions?.length !== 6) issues.push("Expected all six questions and 40 source parts.");
  for (const part of parts) {
    const source = sourceParts.find(candidate => candidate.id === part.id);
    if (!source || part.marks !== source.marks || part.criteria.length !== part.marks || part.criteria.reduce((sum, criterion) => sum + criterion.marks, 0) !== part.marks) issues.push(`Invalid or incomplete criteria for ${part.id}.`);
    if (!part.modelAnswer?.trim() || part.criteria.some(criterion => !criterion.rule || criterion.authoredBySpark !== true || criterion.sourceSchemeVerified !== false)) issues.push(`Incomplete or misattributed key for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || scheme.suppliedCxcExaminerScheme !== false || scheme.scorePublicationApproved !== false) issues.push("Incorrect paper total or unsafe scoring approval.");
  return { valid: issues.length === 0, issues, questionCount: scheme.questions?.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
