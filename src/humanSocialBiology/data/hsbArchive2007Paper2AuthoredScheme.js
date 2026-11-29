// SPARK-authored, source-pinned marking guide for May/June 2007 Paper 2.
// The CXC examiner report informs the guidance but is not an official mark scheme.
const sourceSha256 = "7832642b164a0e3fcfd6f5ff2c80159aa47cad7408fee79ee09622cdb2cce295";

export function createHsb2007MjP2AuthoredScheme(paper) {
  return Object.freeze({
    id: "HSB-P2-2007-MJ-SPARK-AUTHORED",
    paperId: paper.id,
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    sourceSha256,
    scorePublicationApproved: false,
    questions: Object.freeze(paper.questions.map(question => Object.freeze({
      number: question.number,
      parts: Object.freeze(question.parts.map(part => Object.freeze({
        id: part.id,
        marks: part.marks,
        modelAnswer: part.guidance,
        criteria: Object.freeze([Object.freeze({
          marks: part.marks,
          rule: `Award up to ${part.marks} mark(s) for distinct, relevant points consistent with this answer guide: ${part.guidance}`,
          authoredBySpark: true,
          sourceSchemeVerified: false,
        })]),
      }))),
    }))),
  });
}

export function verifyHsb2007MjP2AuthoredScheme(paper, scheme = createHsb2007MjP2AuthoredScheme(paper)) {
  const issues = [];
  const sourceParts = paper?.questions.flatMap(question => question.parts) || [];
  const schemeParts = scheme.questions?.flatMap(question => question.parts || []) || [];
  const choose = (items, count) => {
    if (count === 0) return [[]];
    if (items.length < count) return [];
    const [first, ...rest] = items;
    return [...choose(rest, count - 1).map(selection => [first, ...selection]), ...choose(rest, count)];
  };
  if (!paper || paper.id !== "hsb-2007-mj-p2" || scheme.paperId !== paper.id || scheme.sourceSha256 !== sourceSha256) issues.push("Source identity mismatch.");
  if (sourceParts.length !== 61 || schemeParts.length !== 61 || scheme.questions?.length !== 14) issues.push("Expected all fourteen questions and 61 response parts.");
  for (const part of schemeParts) {
    const source = sourceParts.find(candidate => candidate.id === part.id);
    if (!source || part.marks !== source.marks || part.criteria.reduce((sum, criterion) => sum + criterion.marks, 0) !== source.marks) issues.push("Invalid mark allocation for " + part.id + ".");
    if (!part.modelAnswer?.trim() || part.criteria.some(criterion => !criterion.rule || criterion.authoredBySpark !== true || criterion.sourceSchemeVerified !== false)) issues.push("Incomplete or misattributed guide for " + part.id + ".");
  }
  const availableMarks = schemeParts.reduce((sum, part) => sum + part.marks, 0);
  let attempts = [[]];
  for (const [group, requiredCount] of Object.entries(paper.sectionRequirements || {})) {
    const selections = choose(paper.questions.filter(question => question.group === Number(group)), requiredCount);
    attempts = attempts.flatMap(prefix => selections.map(selection => [...prefix, ...selection]));
  }
  const attemptMarks = attempts.map(questions => questions.flatMap(question => question.parts).reduce((sum, part) => sum + part.marks, 0));
  const offeredMarks = attemptMarks.length && attemptMarks.every(marks => marks === paper.totalMarks) ? paper.totalMarks : 0;
  if (!attemptMarks.length || offeredMarks !== 140 || availableMarks !== 180) issues.push("Invalid legal question selection or incorrect paper/available-question mark total.");
  if (scheme.suppliedCxcExaminerScheme !== false || scheme.scorePublicationApproved !== false) issues.push("Unsafe scoring approval.");
  return { valid: issues.length === 0, issues, questionCount: scheme.questions?.length || 0, partCount: schemeParts.length, offeredMarks, availableMarks, legalAttemptCount: attempts.length };
}
