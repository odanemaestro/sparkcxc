import { BIOLOGY_TOPICS } from "./biologyCourse";

test("Biology references match the objective numbers in CXC 20/G/SYLL 13", () => {
  // Last numbered objective in each topic, in printed syllabus order.
  const limits = {
    A: [2, 3, 7, 1, 2, 5, 1],
    B: [7, 11, 5, 13, 4, 4, 11, 3, 11, 6],
    C: [1, 10, 3, 2, 2, 2],
  };
  const expected = Object.entries(limits).flatMap(([section, topics]) =>
    topics.flatMap((count, i) => Array.from({ length: count }, (_, n) => `${section}${i + 1}.${n + 1}`)));
  const refs = new Set();
  for (const topic of BIOLOGY_TOPICS) {
    for (const code of topic.metadata.syllabus.objectives) {
      const match = code.match(/^([ABC])(\d+)\.(\d+)(?:–\2\.(\d+))?$/);
      expect(match).toBeTruthy();
      const [, section, number, start, end = start] = match;
      expect(+start).toBeLessThanOrEqual(+end);
      for (let n = +start; n <= +end; n++) refs.add(`${section}${number}.${n}`);
    }
  }
  expect([...refs].sort()).toEqual(expected.sort());
});

test("Biology notes generate complete answer text for section cards", () => {
  for (const {metadata: {lesson}} of BIOLOGY_TOPICS) {
    expect(lesson.sections.length).toBeGreaterThan(0);
    for (const {paragraphs} of lesson.sections) {
      expect(paragraphs[0].trim().length).toBeGreaterThan(0);
      expect(paragraphs[0].length).toBeLessThanOrEqual(700);
    }
  }
});
