import {
  PHYSICS_PAPER1_OPTIONS,
  gradePhysicsPaper1,
  loadPhysicsPaper1Paper,
} from "./physicsPaper1Runtime";

test("Paper 1 library metadata stays light and loads a selected complete paper on demand", async () => {
  expect(PHYSICS_PAPER1_OPTIONS).toHaveLength(15);
  expect(PHYSICS_PAPER1_OPTIONS[14].bank_id).toBe("spark-phy-p01-practice-15");

  const paper = await loadPhysicsPaper1Paper("spark-phy-p01-practice-15");
  expect(paper.items).toHaveLength(60);
  const first = paper.items[0];
  expect(gradePhysicsPaper1(paper, { [first.item_id]: first.answer })).toMatchObject({
    score: 1,
    of: 60,
    answeredCount: 1,
  });
});

test.each(["spark-phy-p01-practice-99", "other-practice-1", "spark-phy-p01-practice-01", null])("invalid ID %s cannot load another paper", async paperId => {
  await expect(loadPhysicsPaper1Paper(paperId)).resolves.toBeNull();
});

test("each library choice loads the matching bank, grades its answer key and reports all five sections", async () => {
  const bank = require("./physicsPaper1Bank");
  expect(bank.gradePhysicsPaper1).toBe(gradePhysicsPaper1);
  for (const option of PHYSICS_PAPER1_OPTIONS) {
    const paper = await loadPhysicsPaper1Paper(option.bank_id);
    expect(paper).toBe(bank.getPhysicsPaper1Paper(option.bank_id));
    const grade = gradePhysicsPaper1(paper, bank.physicsPaper1AnswerKey(paper));
    expect(grade).toMatchObject({ score: 60, of: 60, percent: 100, answeredCount: 60, unansweredCount: 0 });
    expect(grade.sections.map(row => row.earned)).toEqual([17, 8, 9, 19, 7]);
  }
});
