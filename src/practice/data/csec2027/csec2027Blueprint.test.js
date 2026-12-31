import { CSEC_2027_SOURCE_PAPERS, getCsec2027Paper } from "../../csec2027Data";
import { calculateCsec2027ModuleMark } from "../../Paper2027ModuleExam";
import { buildCanonicalPaper2Response } from "../../paper2RichGrader";

const sumMarks = items => items.reduce((total, item) => total + item.marks, 0);
const questionSplit = question => ["a", "b"].map(group =>
  sumMarks(question.parts.filter(part => part.id.startsWith(group))));

describe.each(CSEC_2027_SOURCE_PAPERS)("2027 Mathematics Paper 2, form $letter", source => {
  test("matches the raw mark allocations in CXC 05/G/SYLL 16, pages 6–8", () => {
    expect(source.duration_minutes).toBe(150);
    expect(source.questions.map(q => q.section)).toEqual(["I", "I", "I", "II", "II", "II", "III", "III", "III"]);
    expect(source.questions.map(q => q.marks)).toEqual([9, 9, 12, 9, 9, 12, 9, 9, 12]);
    expect(source.questions[1].topic).toMatch(/investigation/i);
    // Q4 combines Statistics 1 with Matrices 1. Q9 combines Statistics 2 with graphs.
    expect(questionSplit(source.questions[3])).toEqual([6, 3]);
    expect(questionSplit(source.questions[8])).toEqual([6, 6]);
    for (const q of source.questions) {
      expect(sumMarks(q.parts)).toBe(q.marks);
      expect(new Set(q.parts.map(part => part.id)).size).toBe(q.parts.length);
      const profile = { CK: 0, AK: 0, R: 0 };
      for (const part of q.parts) {
        const allocations = part.profile
          ? Object.entries(part.profile).map(([profile, marks]) => ({ profile, marks }))
          : part.criteria || part.rubric;
        expect(sumMarks(allocations)).toBe(part.marks);
        for (const criterion of allocations) profile[criterion.profile] += criterion.marks;
      }
      expect(profile).toEqual(q.profile);
    }
  });

  test("the Question 4 matrices given to students produce the marked totals", () => {
    const product = source.questions[3].parts.find(part => part.id === "b3");
    const [sales, values] = product.prompt.split("\n").filter(line => /^[A-Z] = \[\[/.test(line))
      .map(line => JSON.parse(line.split(" = ")[1]));
    const totals = sales.map(row => [row.reduce((sum, value, i) => sum + value * values[i][0], 0)]);
    expect(JSON.parse(product.answer)).toEqual(totals);
  });

  test("the cumulative frequencies and graph agree with the raw frequencies", () => {
    const [tablePart, graphPart] = source.questions[8].parts;
    let total = 0;
    const expected = tablePart.table.rows.map(([, frequency, entry]) => {
      total += Number(frequency);
      const supplied = entry.key ? tablePart.table.cells[entry.key].value : entry;
      expect(Number(supplied)).toBe(total);
      return total;
    });
    expect(graphPart.graph.points.map(p => p.y)).toEqual([0, ...expected]);
  });

  test.each([1, 2, 3])("module %i gives consistent instructions and earns 9/12/9 raw marks", number => {
    const paper = getCsec2027Paper(`module${number}`, source.letter);
    expect(paper.duration_minutes).toBe(50);
    expect(paper.instructions[0]).toContain(`three questions in Module ${number}`);
    expect(Object.values(paper.response_types).reduce((n, m) => n + m, 0))
      .toBe(paper.questions.flatMap(q => q.parts).length);
    const answers = Object.fromEntries(paper.questions.map(q => [q.question_id,
      Object.fromEntries(q.parts.map(part => [part.id, part.responseSchema
        ? buildCanonicalPaper2Response(part)
        : { answer: String(part.answer), working: part.solution }]))]));
    const grade = calculateCsec2027ModuleMark(answers, paper.questions, paper.profile);
    expect(grade.score).toBe(30);
    expect([grade.profile.CK.marks, grade.profile.AK.marks, grade.profile.R.marks]).toEqual([9, 12, 9]);
    expect(calculateCsec2027ModuleMark({}, paper.questions, paper.profile).score).toBe(0);
  });
});
