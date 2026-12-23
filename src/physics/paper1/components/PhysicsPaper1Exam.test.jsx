/** @jest-environment jsdom */
import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import PhysicsPaper1Exam from "./PhysicsPaper1Exam";
import {
  readPhysicsPaper1Active, readPhysicsPaper1Results, savePhysicsPaper1Active,
} from "../physicsPaper1Runtime";

const firstPaper = "spark-phy-p01-practice-1";
const answerId = `${firstPaper}-001`;
const button = name => screen.getByRole("button", { name });
const choosePaper = name => {
  const card = screen.getByRole("heading", { name }).closest("article");
  fireEvent.click(within(card).getByRole("button", { name: "View instructions" }));
};

beforeEach(() => {
  window.history.replaceState(null, "", "/#/practice/physics/paper-1");
  localStorage.clear();
  window.scrollTo = jest.fn();
});

test("select, start, save, refresh and submit the same timed Paper 1 once", async () => {
  const onActivity = jest.fn();
  const session = <PhysicsPaper1Exam userId="ava" onActivity={onActivity} />;
  const original = render(session);
  choosePaper("Practice Paper A");
  fireEvent.click(await screen.findByRole("button", { name: "Start examination" }));
  fireEvent.click(button(/Increasing the length of the string/));
  fireEvent.click(button("Flag for review"));
  const panel = original.container;
  panel.classList.add("app-scroll-panel");
  panel.scrollTop = 300;
  fireEvent.click(button("Next question"));
  expect(panel.scrollTop).toBe(0);
  const saved = readPhysicsPaper1Active("ava");
  expect(saved).toMatchObject({
    paperId: firstPaper, phase: "exam", currentIndex: 1, answers: { [answerId]: "B" }, flags: { [answerId]: true },
  });
  expect(saved.endsAt).toBeGreaterThan(Date.now());
  original.unmount();

  const restored = render(session);
  expect(await screen.findByRole("heading", { name: "Question 2" })).toBeInTheDocument();
  expect(readPhysicsPaper1Active("ava").endsAt).toBe(saved.endsAt);
  fireEvent.click(button("Question 1, flagged"));
  expect(button(/Increasing the length of the string/)).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(button("Submit Paper 1"));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Submit paper" }));
  expect(onActivity).toHaveBeenCalledWith(expect.objectContaining({ paperId: firstPaper, score: 1, maxScore: 60 }));
  expect(readPhysicsPaper1Results("ava")).toHaveLength(1);
  restored.unmount();

  render(session);
  expect(await screen.findByText("Answer review")).toBeInTheDocument();
  expect(onActivity).toHaveBeenCalledTimes(1);
  expect(readPhysicsPaper1Results("ava")).toHaveLength(1);
  fireEvent.click(button("Paper 1 library"));
  choosePaper("Practice Paper B");
  expect(await screen.findByRole("button", { name: "Start examination" })).toBeInTheDocument();
  expect(readPhysicsPaper1Active("ava")).toMatchObject({ phase: "instructions", answers: {}, flags: {} });
});

test("changing accounts restores the right attempt without copying the other student's data", async () => {
  const active = { paperId: firstPaper, phase: "exam", endsAt: Date.now() + 120000, currentIndex: 99,
    answers: { [answerId]: "B", unrelated: "D" }, flags: { unrelated: true } };
  savePhysicsPaper1Active("ava", active);
  const view = render(<PhysicsPaper1Exam userId="ava" />);
  expect(await screen.findByRole("heading", { name: "Question 1" })).toBeInTheDocument();
  expect(button(/Increasing the length of the string/)).toHaveAttribute("aria-pressed", "true");
  view.rerender(<PhysicsPaper1Exam userId="kai" />);
  expect(readPhysicsPaper1Active("kai")).toBeNull();
  choosePaper("Practice Paper O");
  fireEvent.click(await screen.findByRole("button", { name: "Start examination" }));
  expect(readPhysicsPaper1Active("kai")).toMatchObject({ paperId: "spark-phy-p01-practice-15", answers: {} });
  view.rerender(<PhysicsPaper1Exam userId="ava" />);
  expect(await screen.findByRole("heading", { name: "Practice Paper A" })).toBeInTheDocument();
  expect(readPhysicsPaper1Active("ava")).toEqual({ ...active, currentIndex: 0, answers: { [answerId]: "B" }, flags: {} });
});

test("stale paper IDs leave every library choice usable, and viewing instructions does not lock the library", async () => {
  savePhysicsPaper1Active("ava", { paperId: "old-practice-1", phase: "exam", endsAt: Date.now() + 120000 });
  const original = render(<PhysicsPaper1Exam userId="ava" />);
  expect(screen.getAllByRole("button", { name: "View instructions" })).toHaveLength(15);
  choosePaper("Practice Paper O");
  fireEvent.click(await screen.findByRole("button", { name: "Paper 1 library" }));
  expect(window.location.hash).toContain("library=true");
  original.unmount();
  render(<PhysicsPaper1Exam userId="ava" />);
  choosePaper("Practice Paper A");
  expect(await screen.findByRole("heading", { name: "Practice Paper A" })).toBeInTheDocument();
  expect(readPhysicsPaper1Active("ava").paperId).toBe(firstPaper);
});

test("an expired attempt loaded asynchronously is graded once with its saved response", async () => {
  savePhysicsPaper1Active("ava", { paperId: firstPaper, phase: "exam", endsAt: Date.now() - 1000, answers: { [answerId]: "B" } });
  const onActivity = jest.fn();
  render(<React.StrictMode><PhysicsPaper1Exam userId="ava" onActivity={onActivity} /></React.StrictMode>);
  expect(await screen.findByText("Answer review")).toBeInTheDocument();
  expect(readPhysicsPaper1Results("ava")).toEqual([expect.objectContaining({ score: 1, timedOut: true })]);
  expect(onActivity).toHaveBeenCalledTimes(1);
});
