// SPARK-authored criteria for January 2023 Paper 032. This is not an official
// CXC marking scheme and is not approved for automated score publication.
const rows = [
  ["q1-p1", ["Identifies the investigation focus as the types and/or amounts of garbage found on the beach.", "Makes the problem a clear, investigable question or statement tied to the beach/community context."]],
  ["q2-p1", ["States that the investigation aims to determine or examine beach-garbage types or amounts.", "Keeps the aim consistent with the case study and the data collected."]],
  ["q3-p1", ["Names one method actually used, such as observing/classifying/counting, taking photographs, interviewing the environmental officer, or online research.", "Names a distinct second method used in the case study."]],
  ["q4-p1", ["Gives one relevant question the environmental officer could answer about beach pollution.", "Gives a distinct second relevant question.", "Gives a distinct third relevant question.", "Gives a distinct fourth relevant question; each must be a question seeking information from the officer."]],
  ["q5-p1", ["Names one practical precaution for the clean-up.", "Gives a valid reason for that precaution.", "Names a distinct practical precaution.", "Gives a valid reason for the second precaution."]],
  ["q6-p1", ["Suggests one practical improvement to the data collection, such as repeat sampling, a consistent classification/counting method, or sampling several marked beach sections."]],
  ["q7-p1", ["Gives the recyclable total 19 under the stated SPARK classification policy, or a clearly documented alternative classification total.", "Gives the organic/biodegradable total 13 under the stated policy, or a clearly documented alternative classification total.", "Gives the plastic total 68 under the stated policy, or a clearly documented alternative classification total.", "Gives the Styrofoam total 18 under the stated policy, or a clearly documented alternative classification total.", "Gives the other total 20 under the stated policy, or a clearly documented alternative classification total."]],
  ["q8-p1", ["Includes a suitable title describing the beach-garbage categories.", "Labels the category axis and includes all five categories from the learner's completed table.", "Labels the number axis with items and uses an even scale.", "Uses the stated scale of 2 cm for 10 items (allowing the equivalent digital grid spacing).", "Plots bars to the learner's own totals accurately, applying error-carried-forward from Question 7."]],
  ["q9-p1", ["Names one suitable alternative presentation, such as a pictogram, table, or proportionate pie chart."]],
  ["q10-p1", ["Identifies the most common category from the learner's own totals; plastic under the stated classification policy. Allow error-carried-forward."]],
  ["q10-p2", ["Identifies the least common category from the learner's own totals; organic/biodegradable matter under the stated policy. Allow error-carried-forward."]],
  ["q11-p1", ["Gives one distinct valid concern about the most common category of garbage.", "Gives a distinct second concern.", "Gives a distinct third concern; do not require an unmeasured impact to be claimed as observed fact."]],
  ["q12-p1", ["States one relevant social effect of beach pollution.", "States a distinct second social effect.", "States one relevant economic effect.", "States a distinct second economic effect."]],
  ["q13-p1", ["Recommends one workable way to reduce beach garbage.", "Recommends a distinct second way.", "Recommends a distinct third way.", "Recommends a distinct fourth way."]],
  ["q14-p1", ["States one conclusion supported by the case study or data, without presenting an untested cause as established fact."]],
];

export const HSB_2023_JAN_P032_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "86936df557be76b595621d350c0aa92c7876d246d180361831e49a2972476af5";

export function createHsb2023JanP032AuthoredScheme(paper) {
  return Object.freeze({
    id: "HSB-P032-2023-JAN-SPARK-AUTHORED",
    paperId: paper.id,
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    sourceSha256,
    scorePublicationApproved: false,
    questions: Object.freeze(paper.questions.map((question, qi) => Object.freeze({
      number: qi + 1,
      parts: Object.freeze(question.parts.map((part, pi) => {
        const criteria = HSB_2023_JAN_P032_MARKING_CRITERIA[`q${qi + 1}-p${pi + 1}`] || [];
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

export function verifyHsb2023JanP032AuthoredScheme(paper, scheme = createHsb2023JanP032AuthoredScheme(paper)) {
  const issues = [];
  const parts = scheme.questions?.flatMap(question => question.parts || []) || [];
  const sourceParts = paper?.questions.flatMap(question => question.parts) || [];
  if (!paper || paper.id !== "hsb-2023-jan-p3" || scheme.paperId !== paper.id || scheme.sourceSha256 !== sourceSha256) issues.push("Source identity mismatch.");
  if (parts.length !== 15 || sourceParts.length !== 15 || scheme.questions?.length !== 14) issues.push("Expected all fifteen Paper 032 response parts across fourteen questions.");
  for (const part of parts) {
    const source = sourceParts.find(candidate => candidate.id === part.id);
    if (!source || part.marks !== source.marks || part.criteria.length !== part.marks || part.criteria.reduce((sum, criterion) => sum + criterion.marks, 0) !== part.marks) issues.push(`Invalid or incomplete criteria for ${part.id}.`);
    if (!part.modelAnswer?.trim() || part.criteria.some(criterion => !criterion.rule || criterion.authoredBySpark !== true || criterion.sourceSchemeVerified !== false)) issues.push(`Incomplete or misattributed key for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 40 || scheme.suppliedCxcExaminerScheme !== false || scheme.scorePublicationApproved !== false) issues.push("Incorrect paper total or unsafe scoring approval.");
  return { valid: issues.length === 0, issues, questionCount: scheme.questions?.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
