/** @jest-environment jsdom */
import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Paper2027ModuleExam, { calculateCsec2027ModuleMark } from "../../Paper2027ModuleExam";
import { buildCanonicalPaper2Response } from "../../paper2RichGrader";
import {
  CSEC_2027_BANK_VERSION, CSEC_2027_ORIGINAL_BANK_VERSION, csec2027ActiveKey,
  csec2027ResultsKey, csec2027PaperForVersion, getCsec2027Paper,
} from "../../csec2027Data";

jest.mock("../../persistence", () => ({ savePracticeExamAttempt: jest.fn() }));
beforeEach(() => {
  localStorage.clear();
  window.scrollTo = jest.fn();
});

const paper = getCsec2027Paper("module2", "A");
const key = csec2027ActiveKey("A", "module2");
const save = () => ({
  paperId: paper.paper_id, deadline: Date.now() + 60000, currentIndex: 0,
  answers: { "p2027a-q4": { b1: { answer: "[[45, 30], [52, 25]]" } } },
});

test.each(["A", "B", "C", "D"])("saved form %s earns full credit under the original Q4 marking rules", letter => {
  for (const mode of ["module2", "full"]) {
    const current = getCsec2027Paper(mode, letter);
    const legacy = csec2027PaperForVersion(current, CSEC_2027_ORIGINAL_BANK_VERSION);
    const q4 = legacy.questions.find(q => q.question_number === 4);
    expect(q4.parts.map(p => p.id)).toEqual(["a1", "a2", "a3", "b1", "b2", "b3", "b4"]);
    const answers = Object.fromEntries(q4.parts.map(part => [part.id, part.responseSchema
      ? buildCanonicalPaper2Response(part) : { answer: part.answer, working: part.solution }]));
    expect(calculateCsec2027ModuleMark({ [q4.question_id]: answers }, [q4], q4.profile).score).toBe(9);
    expect(current.questions.find(q => q.question_number === 4).parts[3].id).toBe("a4");
  }
});

test("unowned active saves resume the old matrix question only in guest mode", () => {
  localStorage.setItem(key, JSON.stringify(save()));
  const view = render(<Paper2027ModuleExam paper={paper} />);
  expect(screen.getByDisplayValue("[[45, 30], [52, 25]]")).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem(key)).bankVersion).toBe(CSEC_2027_ORIGINAL_BANK_VERSION);
  view.rerender(<Paper2027ModuleExam paper={paper} userId="second" />);
  expect(screen.queryByDisplayValue("[[45, 30], [52, 25]]")).toBeNull();
  expect(screen.getByRole("button", {name: "Begin Paper"})).toBeInTheDocument();
});

test("existing learner reviews retain old Q4 on reload and new attempts persist revised Q4", () => {
  const review = key + ":review:first";
  localStorage.setItem(review, JSON.stringify({ ...save(), phase:"review", reviewIndex:0 }));
  const first = render(<Paper2027ModuleExam paper={paper} userId="first" />);
  expect(document.body.textContent).toContain("A school canteen in Kingston sells patties and bottles of juice");
  expect(JSON.parse(localStorage.getItem(review)).bankVersion).toBe(CSEC_2027_ORIGINAL_BANK_VERSION);
  first.unmount();
  const next = render(<Paper2027ModuleExam paper={paper} userId="first" startFresh />);
  fireEvent.click(screen.getByRole("button", { name:"Start Paper" }));
  expect(document.body.textContent).toContain("In how many weeks did the farm");
  const active = csec2027ActiveKey("A","module2","first");
  expect(JSON.parse(localStorage.getItem(active)).bankVersion).toBe(CSEC_2027_BANK_VERSION);
  next.unmount();
  render(<Paper2027ModuleExam paper={paper} userId="first" />);
  expect(document.body.textContent).toContain("In how many weeks did the farm");
  expect(localStorage.getItem(review)).toBeNull();
});

test("expired attempts submit results only for the matching account", () => {
  const learnerKey = csec2027ActiveKey("A", "module2", "first");
  localStorage.setItem(learnerKey, JSON.stringify({ ...save(), deadline:Date.now()-10000 }));
  const view = render(<Paper2027ModuleExam paper={paper} userId="second" />);
  expect(localStorage.getItem(learnerKey)).not.toBeNull();
  view.rerender(<Paper2027ModuleExam paper={paper} userId="first" />);
  expect(JSON.parse(localStorage.getItem(csec2027ResultsKey("first")))[0].score).toBe(1);
  expect(localStorage.getItem(csec2027ResultsKey("second"))).toBeNull();
  expect(localStorage.getItem(csec2027ResultsKey())).toBeNull();
  expect(JSON.parse(localStorage.getItem(key + ":review:first")).bankVersion).toBe(CSEC_2027_ORIGINAL_BANK_VERSION);
});
