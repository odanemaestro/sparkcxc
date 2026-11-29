/** @jest-environment jsdom */
import React from "react";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import HsbPracticeHub from "./HsbPracticeHub";
import HsbWorkspace from "./HsbWorkspace";
import HsbPartResponse from "./HsbPartResponse";
import { historyV2Responses } from "../../caribbeanHistory/practice/HistoryExam";
import hsbSimulationPaper1 from "../data/hsbSimulationPaper1";
import hsbSimulationPaper2 from "../data/hsbSimulationPaper2";
import { verifyHsbSimulationPaper2AuthoredScheme } from "../data/hsbSimulationPaper2AuthoredScheme";
import { HSB_TOPICS } from "../data/hsbCourse";
import { geneticCross, measurementSummary, percentageChange } from "./hsbToolModels";
import { parseSparkHashValue } from "../../routing/sparkRoutingV270";
import { isV2PaperReleased, readServerExamV2Result, startServerExamAttempt, submitServerExamAttempt } from "../../grading/serverExamAttempt";

jest.mock("../../grading/serverExamAttempt", () => ({
  isV2PaperReleased: jest.fn(),
  localExamDeadline: jest.fn(() => null),
  readServerExamClock: jest.fn(async () => ({ available: false })),
  readServerExamV2Result: jest.fn(async () => ({ available: true, status: "pending" })),
  startServerExamAttempt: jest.fn(),
  submitServerExamAttempt: jest.fn(),
}));

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", "/#/practice/human-and-social-biology");
  isV2PaperReleased.mockResolvedValue(false);
  readServerExamV2Result.mockResolvedValue({ available: true, status: "pending" });
  const { readServerExamClock } = require("../../grading/serverExamAttempt");
  readServerExamClock.mockResolvedValue({ available: false });
  startServerExamAttempt.mockResolvedValue({ available: false });
  submitServerExamAttempt.mockResolvedValue({ available: false });
});

test("original SPARK Paper 2 simulation has per-mark authored criteria for all 90 marks", () => {
  const result = verifyHsbSimulationPaper2AuthoredScheme(hsbSimulationPaper2);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 26, offeredMarks: 90 });
  expect(hsbSimulationPaper2.source).toMatchObject({
    gradingVerified: false,
    answerKeyAuthored: true,
    authoredSchemeId: "HSB-SPARK-P2-01-AUTHORED",
  });
});

test("historical paper library gives students a course-specific return path", () => {
  render(<HsbPracticeHub userId="student-a" />);
  fireEvent.click(screen.getByRole("button", { name: /Paper 1/i }));
  expect(screen.getByRole("button", { name: "Back to HSB practice" })).toBeInTheDocument();
});

const navigate = hash => act(() => {
  window.history.replaceState(null, "", hash);
  window.dispatchEvent(new Event("spark:routechange"));
});

test("source-error credit is explained after submission without imposing a false answer", () => {
  navigate("#/practice/human-and-social-biology?view=exam&paper=1&source=hsb-2010-mj-p1");
  const key = "spark:human-and-social-biology:exam:v1:student-a:hsb-2010-mj-p1";
  localStorage.setItem(key, JSON.stringify({ id: "school-attempt", phase: "exam", deadline: Date.now() + 60000, index: 10, choices: {}, answers: {}, flags: {} }));
  render(<HsbPracticeHub userId="student-a" />);
  expect(screen.queryByText("Full credit awarded")).not.toBeInTheDocument();
  expect(screen.getAllByRole("radio")).toHaveLength(4);
  fireEvent.click(screen.getByRole("button", { name: "Submit paper" }));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Submit paper" }));
  expect(screen.getByText("Full credit awarded")).toBeInTheDocument();
  expect(screen.getByText(/source omits the correct combination/)).toBeInTheDocument();
  expect(screen.queryByText(/^Answer [A-D]$/)).not.toBeInTheDocument();
});

test("the 2010 cell labelling task restores the source drawing and a saved annotation", () => {
  navigate("#/practice/human-and-social-biology?view=exam&paper=2&source=hsb-2010-mj-p2");
  const key = "spark:human-and-social-biology:exam:v1:student-a:hsb-2010-mj-p2";
  const choices = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`hsb-2010-mj-p2-q${i + 1}`, `hsb-2010-mj-p2-q${i + 1}`]));
  localStorage.setItem(key, JSON.stringify({ id: "cell-attempt", phase: "exam", deadline: Date.now() + 60000, index: 0, choices, answers: { "hsb-2010-mj-p2-q1-p4:drawing": JSON.stringify(["M100,100 L200,200"]), "hsb-2010-mj-p2-q1-p4": "Nucleus: the large central membrane-bound structure." }, flags: {} }));
  let view = render(<HsbPracticeHub userId="student-a" />);
  expect(screen.getByRole("heading", { name: /Question 1.*10 marks/i })).toBeInTheDocument();
  const drawing = screen.getByRole("img", { name: "Animal-cell label drawing area for Question 1" });
  expect(drawing.querySelector("image").getAttribute("href")).toContain("2010-mj-p2/cell.webp");
  expect(drawing.querySelector('path[d="M100,100 L200,200"]')).toBeInTheDocument();
  view.unmount();
  view = render(<HsbPracticeHub userId="student-a" />);
  expect(view.container.querySelector("#hsb-2010-mj-p2-q1-p4")).toHaveValue("Nucleus: the large central membrane-bound structure.");
  expect(screen.getByRole("img", { name: "Animal-cell label drawing area for Question 1" }).querySelector("image").getAttribute("href")).toContain("2010-mj-p2/cell.webp");
});

test("inheritance tools calculate complete dominance and ABO codominance without mixing models", () => {
  expect(geneticCross("Aa", "Aa")).toMatchObject({ counts: { AA: 1, Aa: 2, aa: 1 }, phenotypeCounts: { "Dominant characteristic": 3, "Recessive characteristic": 1 } });
  expect(geneticCross("AO", "BO", "abo").counts).toEqual({ AB: 1, AO: 1, BO: 1, OO: 1 });
  expect(geneticCross("AB", "OO", "abo").counts).toEqual({ AO: 2, BO: 2 });
  expect(geneticCross("aa", "AA").counts).toEqual({ Aa: 4 });
  expect(geneticCross("AO", "BO")).toBeNull();
  expect(geneticCross("Aa", "Aa", "unknown")).toBeNull();
});

test("data calculations handle decimals, even medians, zero baselines and malformed measurements", () => {
  expect(measurementSummary("1.5, 4.5\n2.5; 3.5")).toMatchObject({ count: 4, mean: 3, median: 3, range: 3 });
  expect(measurementSummary("4 9 7")).toMatchObject({ median: 7, min: 4, max: 9 });
  expect(measurementSummary("12cm, 15cm").error).toContain("numbers only");
  expect(measurementSummary("1, NaN").error).toBeTruthy();
  expect(measurementSummary(Array(101).fill(1).join(",")).error).toContain("100");
  expect(percentageChange("20", "30")).toBe(50);
  expect(percentageChange("20", "0")).toBe(-100);
  expect(percentageChange("0", "30")).toBeNull();
  expect(percentageChange("", "30")).toBeNull();
});

test("the genetic-cross picker and investigation plan survive a remount and remain user-scoped", () => {
  let view = render(<HsbWorkspace userId="student-a" />);
  fireEvent.change(screen.getByLabelText("Inheritance model"), { target: { value: "abo" } });
  expect(screen.getByRole("table")).toHaveTextContent("AO × BO");
  view.unmount();
  view = render(<HsbWorkspace userId="student-a" />);
  expect(screen.getByLabelText("Inheritance model")).toHaveValue("abo");
  view.unmount();
  view = render(<HsbWorkspace userId="student-b" />);
  expect(screen.getByLabelText("Inheritance model")).toHaveValue("simple");
  view.unmount();
  view = render(<HsbWorkspace tool="investigation" userId="student-a" />);
  fireEvent.change(screen.getByLabelText(/Research question/), { target: { value: "How often are water containers covered in the study area?" } });
  view.unmount();
  render(<HsbWorkspace tool="investigation" userId="student-a" />);
  expect(screen.getByLabelText(/Research question/)).toHaveValue("How often are water containers covered in the study area?");
});

test("Paper 1 restores the exact paper, answer, flag, question and deadline after refresh", () => {
  navigate("#/practice/human-and-social-biology?view=exam&paper=1&source=hsb-2026-mj-p1");
  let view = render(<HsbPracticeHub userId="student-a" />);
  fireEvent.click(screen.getByRole("button", { name: "Start examination" }));
  expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("radio", { name: /leaves the cell by osmosis/ }));
  fireEvent.click(screen.getByRole("button", { name: "Flag for review" }));
  fireEvent.click(screen.getByRole("button", { name: "Next question" }));
  const key = "spark:human-and-social-biology:exam:v1:student-a:hsb-2026-mj-p1";
  const saved = JSON.parse(localStorage.getItem(key));
  view.unmount();
  view = render(<HsbPracticeHub userId="student-a" />);
  expect(screen.getByRole("heading", { name: /^Question 2/ })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Question 1, answered, flagged" })).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem(key)).deadline).toBe(saved.deadline);
  fireEvent.click(screen.getByRole("button", { name: "Previous question" }));
  expect(screen.getByRole("radio", { name: /leaves the cell by osmosis/ })).toBeChecked();
  expect(screen.getByRole("button", { name: "Flagged for review" })).toHaveAttribute("aria-pressed", "true");
  expect(window.location.hash).toBe("#/practice/human-and-social-biology?view=exam&paper=1&source=hsb-2026-mj-p1");
});

test("Paper 2 restores its digital response fields and statement choices without opening workshop tools", () => {
  navigate("#/practice/human-and-social-biology?view=exam&paper=2&source=hsb-2026-mj-p2");
  let view = render(<HsbPracticeHub userId="student-a" />);
  fireEvent.click(screen.getByRole("button", { name: "Start examination" }));
  fireEvent.change(screen.getByLabelText("Narcotic"), { target: { value: "Heroin" } });
  expect(screen.queryByRole("button", { name: "Open workshop" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Question 2, unanswered" }));
  expect(screen.getByRole("img", { name: /Human skeleton viewed/ })).toBeInTheDocument();
  expect(document.querySelector("svg.geo-sketch-edit").getAttribute("height")).not.toMatch(/NaN/);
  fireEvent.click(screen.getByRole("button", { name: "Question 4, unanswered" }));
  fireEvent.click(screen.getByRole("checkbox", { name: "The offspring are different from each other." }));
  view.unmount();
  view = render(<HsbPracticeHub userId="student-a" />);
  expect(screen.getByRole("heading", { name: /^Question 4/ })).toBeInTheDocument();
  expect(screen.getByRole("checkbox", { name: "The offspring are different from each other." })).toBeChecked();
  fireEvent.click(screen.getByRole("button", { name: "Question 1, answered" }));
  expect(screen.getByLabelText("Narcotic")).toHaveValue("Heroin");
});

test("clearing a digital response leaves a genuinely unanswered part", () => {
  const onChange = jest.fn();
  const part = { id: "part", responseType: "statements", statements: ["Statement one", "Statement two"] };
  render(<HsbPartResponse part={part} value="[0]" onChange={onChange} />);
  fireEvent.click(screen.getByRole("checkbox", { name: "Statement one" }));
  expect(onChange).toHaveBeenLastCalledWith("");
});

test("BMI table entries and calculation working both survive edits and a refresh", () => {
  navigate("#/practice/human-and-social-biology?view=exam&paper=2&source=hsb-2018-jan-p2");
  let view = render(<HsbPracticeHub userId="student-a" />);
  fireEvent.click(screen.getByRole("button", { name: "Start examination" }));
  fireEvent.change(screen.getByLabelText("John: Body Mass Index (BMI)"), { target: { value: "24.7" } });
  fireEvent.change(screen.getByLabelText("Show your working"), { target: { value: "80 / (1.80 × 1.80) = 24.69" } });
  fireEvent.change(screen.getByLabelText("John: Category"), { target: { value: "Normal weight" } });
  view.unmount();
  view = render(<HsbPracticeHub userId="student-a" />);
  expect(screen.getByLabelText("John: Body Mass Index (BMI)")).toHaveValue("24.7");
  expect(screen.getByLabelText("John: Category")).toHaveValue("Normal weight");
  expect(screen.getByLabelText("Show your working")).toHaveValue("80 / (1.80 × 1.80) = 24.69");
  expect(screen.getByRole("row", { name: /Roger 65 1.55 27.1 Overweight/ })).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("John: Body Mass Index (BMI)"), { target: { value: "" } });
  fireEvent.change(screen.getByLabelText("John: Category"), { target: { value: "" } });
  expect(screen.getByLabelText("Show your working")).toHaveValue("80 / (1.80 × 1.80) = 24.69");
  fireEvent.change(screen.getByLabelText("Show your working"), { target: { value: "" } });
  const saved = JSON.parse(localStorage.getItem("spark:human-and-social-biology:exam:v1:student-a:hsb-2018-jan-p2"));
  expect(saved.answers["hsb-2018-jan-p2-q1-p5"]).toBe("");
});

test("ordering tables keep the printed column order, fixed givens and saved responses", () => {
  navigate("#/practice/human-and-social-biology?view=exam&paper=2&source=hsb-2021-mj-p2");
  let view = render(<HsbPracticeHub userId="student-a" />);
  fireEvent.click(screen.getByRole("button", { name: "Start examination" }));
  const birthTable = screen.getByRole("table", { name: "TABLE 1: THE BIRTH PROCESS" });
  expect(within(birthTable).getAllByRole("columnheader").map(cell => cell.textContent)).toEqual(["Order of Step", "Step in Birth Process"]);
  fireEvent.change(screen.getByLabelText("Release of oxytocin: Order of Step"), { target: { value: "1" } });
  fireEvent.click(screen.getByRole("button", { name: "Question 4, unanswered" }));
  const givenRow = screen.getByRole("row", { name: /2 Large particles of grit or sand settle/ });
  expect(within(givenRow).queryByRole("textbox")).not.toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Disposal of effluent: Order in Process"), { target: { value: "5" } });
  view.unmount();
  view = render(<HsbPracticeHub userId="student-a" />);
  expect(screen.getByLabelText("Disposal of effluent: Order in Process")).toHaveValue("5");
  fireEvent.click(screen.getByRole("button", { name: "Question 1, answered" }));
  expect(screen.getByLabelText("Release of oxytocin: Order of Step")).toHaveValue("1");
  expect(screen.getByRole("row", { name: "Suriname 26 46" })).toBeInTheDocument();
});

test("historical answer tables preserve given entries, save student cells and become read-only on submission", () => {
  navigate("#/practice/human-and-social-biology?view=exam&paper=2&source=hsb-2018-mj-p2");
  let view = render(<HsbPracticeHub userId="student-a" />);
  fireEvent.click(screen.getByRole("button", { name: "Start examination" }));
  fireEvent.click(screen.getByRole("button", { name: "Question 2, unanswered" }));
  fireEvent.change(screen.getByRole("textbox", { name: "A: Name of Organ" }), { target: { value: "Ovary" } });
  fireEvent.change(screen.getByRole("textbox", { name: "A: Function of Organ" }), { target: { value: "Produces ova" } });
  view.unmount();
  view = render(<HsbPracticeHub userId="student-a" />);
  expect(screen.getByRole("textbox", { name: "A: Name of Organ" })).toHaveValue("Ovary");
  expect(screen.getByRole("textbox", { name: "A: Function of Organ" })).toHaveValue("Produces ova");
  fireEvent.click(screen.getByRole("button", { name: "Question 4, unanswered" }));
  expect(screen.getByRole("row", { name: "Mitochondria X X" })).toBeInTheDocument();
  expect(screen.getAllByRole("checkbox")).toHaveLength(9);
  fireEvent.click(screen.getByRole("checkbox", { name: "Nucleus: Animal Cell" }));
  view.unmount();
  render(<HsbPracticeHub userId="student-a" />);
  expect(screen.getByRole("checkbox", { name: "Nucleus: Animal Cell" })).toBeChecked();
  fireEvent.click(screen.getByRole("button", { name: "Submit paper" }));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Submit paper" }));
  expect(screen.getByRole("checkbox", { name: "Nucleus: Animal Cell" })).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Question 2, answered" }));
  expect(screen.getByRole("textbox", { name: "A: Name of Organ" })).toHaveAttribute("readonly");
});

test("older papers enforce the ten compulsory plus two essay rule and restore the chosen essays", () => {
  navigate("#/practice/human-and-social-biology?view=exam&paper=2&source=hsb-2005-mj-p2");
  let view = render(<HsbPracticeHub userId="student-a" />);
  const start = screen.getByRole("button", { name: "Start examination" });
  expect(start).toBeDisabled();
  for (let number = 1; number <= 10; number++) {
    const mandatory = screen.getByRole("checkbox", { name: new RegExp(`^Question ${number} ·`) });
    expect(mandatory).toBeChecked();
    expect(mandatory).toBeDisabled();
  }
  fireEvent.click(screen.getByRole("checkbox", { name: /^Question 11 ·/ }));
  expect(start).toBeDisabled();
  fireEvent.click(screen.getByRole("checkbox", { name: /^Question 14 ·/ }));
  expect(start).toBeEnabled();
  expect(screen.getByRole("checkbox", { name: /^Question 12 ·/ })).toBeDisabled();
  expect(screen.getByRole("checkbox", { name: /^Question 13 ·/ })).toBeDisabled();
  fireEvent.click(start);
  fireEvent.change(screen.getByRole("textbox", { name: "First blank" }), { target: { value: "concentration gradient" } });
  fireEvent.click(screen.getByRole("button", { name: "Question 14, unanswered" }));
  expect(screen.queryByRole("button", { name: "Question 12, unanswered" })).not.toBeInTheDocument();
  const key = "spark:human-and-social-biology:exam:v1:student-a:hsb-2005-mj-p2";
  const deadline = JSON.parse(localStorage.getItem(key)).deadline;
  view.unmount();
  render(<HsbPracticeHub userId="student-a" />);
  expect(screen.getByRole("heading", { name: /^Question 14/ })).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem(key)).deadline).toBe(deadline);
  expect(screen.getAllByText("1/12 answered · 0 flagged").length).toBeGreaterThan(0);
  fireEvent.click(screen.getByRole("button", { name: "Question 1, answered" }));
  expect(screen.getByRole("textbox", { name: "First blank" })).toHaveValue("concentration gradient");
});

test("lesson links appear after submission and target the named lesson", () => {
  navigate("#/practice/human-and-social-biology?view=exam&paper=1&source=hsb-2026-mj-p1");
  const key = "spark:human-and-social-biology:exam:v1:student-a:hsb-2026-mj-p1";
  localStorage.setItem(key, JSON.stringify({ id: "review-attempt", phase: "review", deadline: Date.now() - 1000, index: 0, choices: {}, answers: {}, flags: {} }));
  render(<HsbPracticeHub userId="student-a" />);
  expect(screen.getByRole("link", { name: "Study Diffusion, Osmosis and Active Transport" })).toHaveAttribute("href", "#/study/human-and-social-biology?topic=hsb-diffusion-osmosis-active-transport");
});

test("an added graph line and its notes survive refresh without replacing the given Country Y graph", () => {
  const pointerEvent = window.PointerEvent;
  window.PointerEvent = MouseEvent;
  try {
    navigate("#/practice/human-and-social-biology?view=exam&paper=2&source=hsb-2011-mj-p2");
    let view = render(<HsbPracticeHub userId="student-a" />);
    fireEvent.click(screen.getByRole("button", { name: "Start examination" }));
    const svg = screen.getByRole("img", { name: "Country X flu graph drawing area for Question 1" });
    svg.setPointerCapture = jest.fn();
    svg.hasPointerCapture = () => true;
    svg.getBoundingClientRect = () => ({ left: 0, top: 0, width: 600, height: Number(svg.getAttribute("height")) });
    fireEvent.pointerDown(svg, { button: 0, clientX: 90, clientY: 150, pointerId: 1 });
    fireEvent.pointerMove(svg, { clientX: 100, clientY: 200, pointerId: 1 });
    fireEvent.pointerUp(svg, { pointerId: 1 });
    const notes = view.container.querySelector("#hsb-2011-mj-p2-q1-p5");
    fireEvent.change(notes, { target: { value: "Country X peaks at 1,200 people in February." } });
    const key = "spark:human-and-social-biology:exam:v1:student-a:hsb-2011-mj-p2";
    expect(JSON.parse(JSON.parse(localStorage.getItem(key)).answers["hsb-2011-mj-p2-q1-p5:drawing"])).toEqual(["M90,150 L100,200"]);
    view.unmount();
    view = render(<HsbPracticeHub userId="student-a" />);
    const restored = screen.getByRole("img", { name: "Country X flu graph drawing area for Question 1" });
    expect(restored.querySelector('path[d="M90,150 L100,200"]')).toBeInTheDocument();
    expect(restored.querySelector("image").getAttribute("href")).toContain("2011-mj-p2/flu-graph.webp");
    expect(view.container.querySelector("#hsb-2011-mj-p2-q1-p5")).toHaveValue("Country X peaks at 1,200 people in February.");
    expect(screen.getByText("Figure 2. Number of persons affected by the flu virus each month").tagName).toBe("FIGCAPTION");
    fireEvent.click(screen.getByRole("button", { name: "Submit paper" }));
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Submit paper" }));
    expect(screen.queryByRole("button", { name: "Clear sketch" })).not.toBeInTheDocument();
    expect(view.container.querySelector("#hsb-2011-mj-p2-q1-p5")).toHaveAttribute("readonly");
  } finally {
    window.PointerEvent = pointerEvent;
  }
});

test("the 2019 task shows both digital data tables and accepts the missing printed E reference", () => {
  navigate("#/practice/human-and-social-biology?view=exam&paper=2&source=hsb-2019-jan-p2");
  let view = render(<HsbPracticeHub userId="student-a" />);
  fireEvent.click(screen.getByRole("button", { name: "Start examination" }));
  expect(screen.getAllByRole("table")).toHaveLength(2);
  expect(within(screen.getByRole("table", { name: /Table 1: Number of cases of dengue/ })).getByRole("row", { name: "1994 0" })).toBeInTheDocument();
  expect(within(screen.getByRole("table", { name: /Table 2: Number of cases of malaria/ })).getByRole("row", { name: "1994 117" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Question 2, unanswered" }));
  fireEvent.change(screen.getByLabelText(/The structure through which urine leaves the body/), { target: { value: "E" } });
  view.unmount();
  view = render(<HsbPracticeHub userId="student-a" />);
  expect(screen.getByLabelText(/The structure through which urine leaves the body/)).toHaveValue("E");
  expect(screen.getByRole("img", { name: /Excretory system diagram with the original labels/ })).toHaveAttribute("src", expect.stringContaining("2019-jan-p2/excretory-system.webp"));
});

test("Paper 032 keeps a student's category totals available for later tasks after a refresh", () => {
  navigate("#/practice/human-and-social-biology?view=exam&paper=3&source=hsb-2023-jan-p3");
  let view = render(<HsbPracticeHub userId="student-a" />);
  fireEvent.click(screen.getByRole("button", { name: "Start examination" }));
  expect(screen.getByText(/Jan is a member of her school/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Question 7, unanswered" }));
  const field = screen.getByRole("textbox", { name: "Plastic: Number of Items" });
  expect(field).toHaveValue("");
  fireEvent.change(field, { target: { value: "52" } });
  fireEvent.click(screen.getByRole("button", { name: "Question 8, unanswered" }));
  expect(screen.getByRole("textbox", { name: "Plastic: Number of Items" })).toHaveValue("52");
  expect(screen.getByRole("textbox", { name: "Plastic: Number of Items" })).toHaveAttribute("readonly");
  expect(screen.getByRole("img", { name: "Bar chart drawing area for Question 8" })).toHaveAttribute("height", expect.stringMatching(/^\d+$/));
  expect(screen.getByRole("textbox", { name: "Title" })).toHaveValue("");
  expect(screen.getAllByText("1/14 answered · 0 flagged").length).toBeGreaterThan(0);
  fireEvent.change(screen.getByRole("textbox", { name: "Title" }), { target: { value: "Waste collected on the beach" } });
  view.unmount();
  view = render(<HsbPracticeHub userId="student-a" />);
  expect(screen.getByRole("heading", { name: /^Question 8/ })).toBeInTheDocument();
  expect(screen.getByRole("textbox", { name: "Title" })).toHaveValue("Waste collected on the beach");
  expect(screen.getByRole("textbox", { name: "Plastic: Number of Items" })).toHaveValue("52");
  fireEvent.click(screen.getByRole("button", { name: "Question 10, unanswered" }));
  view.unmount();
  render(<HsbPracticeHub userId="student-a" />);
  expect(screen.getByRole("heading", { name: /^Question 10/ })).toBeInTheDocument();
  fireEvent.click(screen.getByText("Case study and source data"));
  expect(screen.getByText(/Jan is a member of her school/).closest("details")).toHaveAttribute("open");
  expect(screen.getByRole("textbox", { name: "Plastic: Number of Items" })).toHaveValue("52");
});

test.each([["paper-1", "1"], ["paper-2", "2"], ["paper-032", "3"]])("nested %s links open the intended paper library", (suffix, paper) => {
  const route = parseSparkHashValue(`#/practice/human-and-social-biology/${suffix}`);
  expect(route.path).toBe("/practice/human-and-social-biology");
  expect(route.params.get("view")).toBe("library");
  expect(route.params.get("paper")).toBe(paper);
});

test("the original timed Paper 1 simulation has a complete key and refreshable exam route", () => {
  const topicIds = new Set(HSB_TOPICS.map(topic => topic.id));
  expect(hsbSimulationPaper1.questions).toHaveLength(60);
  expect(new Set(hsbSimulationPaper1.questions.map(question => question.id)).size).toBe(60);
  const invalidQuestions = hsbSimulationPaper1.questions.filter(question => !topicIds.has(question.topicId) ||
    !Number.isInteger(question.answerIndex) || question.answerIndex < 0 || question.answerIndex >= question.options.length ||
    !question.explanation?.trim()).map(({ id, topicId, explanation }) => ({ id, topicId, explanation }));
  expect(invalidQuestions).toEqual([]);

  navigate("#/practice/human-and-social-biology?view=simulations");
  let view = render(<HsbPracticeHub userId="student-a" />);
  fireEvent.click(screen.getAllByRole("button", { name: "Start practice paper" })[0]);
  expect(window.location.hash).toContain("view=exam");
  expect(window.location.hash).toContain(`simulation=${hsbSimulationPaper1.id}`);
  fireEvent.click(screen.getByRole("button", { name: "Start examination" }));
  fireEvent.click(screen.getByRole("radio", { name: /Irritability/ }));
  fireEvent.click(screen.getByRole("button", { name: "Next question" }));
  view.unmount();
  render(<HsbPracticeHub userId="student-a" />);
  expect(screen.getByRole("heading", { name: /^Question 2/ })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Question 1, answered" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Question 1, answered" }));
  expect(screen.getByRole("radio", { name: /Irritability/ })).toBeChecked();
});

test("the original timed Paper 2 simulation keeps its source marks and refreshable responses", () => {
  const topicIds = new Set(HSB_TOPICS.map(topic => topic.id));
  expect(hsbSimulationPaper2.questions).toHaveLength(6);
  expect(hsbSimulationPaper2.questions.reduce((sum, question) => sum + question.parts.reduce((qsum, part) => qsum + part.marks, 0), 0)).toBe(90);
  expect(hsbSimulationPaper2.questions.every(question => topicIds.has(question.topicId) &&
    question.parts.every(part => part.id && part.guidance?.trim()))).toBe(true);

  navigate("#/practice/human-and-social-biology?view=simulations");
  const view = render(<HsbPracticeHub userId="student-p2" />);
  fireEvent.click(screen.getAllByRole("button", { name: "Start practice paper" })[1]);
  expect(window.location.hash).toContain(`simulation=${hsbSimulationPaper2.id}`);
  fireEvent.click(screen.getByRole("button", { name: "Start examination" }));
  const response = screen.getByRole("textbox", { name: /State TWO patterns/ });
  fireEvent.change(response, { target: { value: "Nitrate increases downstream." } });
  view.unmount();
  render(<HsbPracticeHub userId="student-p2" />);
  expect(screen.getByRole("heading", { name: /^Question 1/ })).toBeInTheDocument();
  expect(screen.getByRole("textbox", { name: /State TWO patterns/ })).toHaveValue("Nitrate increases downstream.");
  fireEvent.click(screen.getByRole("button", { name: "Submit paper" }));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Submit paper" }));
  expect(screen.getByText("Review your answers")).toBeInTheDocument();
  expect(screen.queryByText(/Your score:/)).not.toBeInTheDocument();
  expect(screen.getByText(/Award one mark for each distinct comparison/)).toBeInTheDocument();
});

test("HSB Paper 2 submits to V2 only when the exact paper is released, without publishing a client score", async () => {
  isV2PaperReleased.mockResolvedValue(true);
  startServerExamAttempt.mockResolvedValue({ available: true, attempt_id: "hsb-server-attempt" });
  submitServerExamAttempt.mockResolvedValue({ available: true, attempt_id: "hsb-server-attempt" });
  navigate("#/practice/human-and-social-biology?view=simulations");
  render(<HsbPracticeHub userId="student-v2" supabase={{ rpc: jest.fn(async () => ({ data: null, error: null })) }} />);
  fireEvent.click(screen.getAllByRole("button", { name: "Start practice paper" })[1]);
  fireEvent.click(screen.getByRole("button", { name: "Start examination" }));
  await waitFor(() => expect(startServerExamAttempt).toHaveBeenCalledWith(expect.objectContaining({
    subjectId: "human-and-social-biology", paper: "02", rubricVersion: "hsb-p2-source-draft-v1",
    metadata: expect.objectContaining({ paper_id: hsbSimulationPaper2.id }),
  })));
  fireEvent.change(await screen.findByRole("textbox", { name: /State TWO patterns/ }), { target: { value: "Nitrate increases downstream." } });
  fireEvent.click(screen.getByRole("button", { name: "Submit paper" }));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Submit paper" }));
  await waitFor(() => expect(submitServerExamAttempt).toHaveBeenCalledWith(expect.objectContaining({
    attemptId: "hsb-server-attempt", score: null, maxScore: 90,
    responses: expect.objectContaining({ "hsb-spark-p2-01-q1-p1": "Nitrate increases downstream." }),
    metadata: expect.objectContaining({ scorePublicationAllowed: false, unresolved_marks: 90 }),
  })));
  expect(await screen.findByText(/submitted to SPARK for V2 grading/)).toBeInTheDocument();
  expect(screen.queryByText(/Your score:/)).not.toBeInTheDocument();
});

test("unreleased HSB Paper 2 stays local and cannot start a V2 attempt", async () => {
  const rpc = jest.fn(async () => ({ data: null, error: null }));
  navigate("#/practice/human-and-social-biology?view=simulations");
  render(<HsbPracticeHub userId="student-v2" supabase={{ rpc }} />);
  fireEvent.click(screen.getAllByRole("button", { name: "Start practice paper" })[1]);
  fireEvent.click(screen.getByRole("button", { name: "Start examination" }));
  await waitFor(() => expect(isV2PaperReleased).toHaveBeenCalled());
  expect(isV2PaperReleased).toHaveBeenCalledWith(expect.objectContaining({
    subjectId: "human-and-social-biology", paperId: hsbSimulationPaper2.id,
  }));
  expect(startServerExamAttempt).not.toHaveBeenCalled();
  fireEvent.change(await screen.findByRole("textbox", { name: /State TWO patterns/ }), { target: { value: "Saved locally." } });
  fireEvent.click(screen.getByRole("button", { name: "Submit paper" }));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Submit paper" }));
  expect(await screen.findByText("Review your answers")).toBeInTheDocument();
  expect(submitServerExamAttempt).not.toHaveBeenCalled();
  expect(screen.getByText(/not released for server grading yet/)).toBeInTheDocument();
});

test("V2 submission preserves diagram work as unresolved review evidence", () => {
  const drawing = JSON.stringify(["M10,10 L20,20"]);
  expect(historyV2Responses({ questions: [{ parts: [{ id: "hsb-part" }] }] }, { "hsb-part:drawing": drawing }))
    .toEqual({ "hsb-part": { answer: "[diagram response for manual review]", drawing } });
});

test("a topic recommendation opens the named self-check and saves self-assessed progress", async () => {
  navigate("#/practice/human-and-social-biology?view=topic&topic=hsb-animal-and-plant-cells");
  const rpc = jest.fn().mockResolvedValue({ data:null, error:null });
  render(<HsbPracticeHub userId="student-a" supabase={{ rpc }} />);
  expect(screen.getByRole("heading", { name:/Quick practice: Animal and Plant Cells/ })).toBeInTheDocument();
  expect(screen.getByText(/not used as exam marks/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name:/Study Animal and Plant Cells/ })).toHaveAttribute("href", expect.stringContaining("/study/human-and-social-biology"));
  const revealButtons = screen.getAllByRole("button", { name:"Show answer" });
  revealButtons.forEach(button => fireEvent.click(button));
  const knownButtons = screen.getAllByRole("button", { name:"I knew it" });
  knownButtons.forEach(button => fireEvent.click(button));
  fireEvent.click(screen.getByRole("button", { name:"Save practice" }));
  await screen.findByText("Your self-check is saved.");
  expect(rpc).toHaveBeenCalledWith("spark_record_subject_progress", expect.objectContaining({
    p_subject_id:"human-and-social-biology",
    p_activity_type:"other",
    p_topic_id:"hsb-animal-and-plant-cells",
    p_metadata:expect.objectContaining({ scoring_mode:"learner-self-assessment" }),
  }));
  expect(rpc.mock.calls[0][1].p_score).toBeNull();
  expect(rpc.mock.calls[0][1].p_metadata.self_assessment).toBeTruthy();
});

test("the CXC SBA report planner follows the 40-mark format without scoring and saves drafts locally", () => {
  navigate("#/practice/human-and-social-biology?view=workshop&tool=sba");
  const view = render(<HsbPracticeHub userId="student-a" />);
  expect(screen.getByRole("heading", { name: "Plan your SBA report" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Read the official CXC syllabus and SBA guidance" })).toHaveAttribute("href", expect.stringContaining("cxc.org"));
  expect(screen.getByText(/SPARK does not score the project/)).toBeInTheDocument();
  fireEvent.change(screen.getByRole("textbox", { name: "Introduction: background working notes" }), { target: { value: "A local health issue needs careful investigation." } });
  fireEvent.change(screen.getByRole("textbox", { name: "Bibliography working notes" }), { target: { value: "A source name with many words that do not count." } });
  expect(screen.getByText("7 / 1,000")).toBeInTheDocument();
  view.unmount();
  render(<HsbPracticeHub userId="student-a" />);
  expect(screen.getByRole("textbox", { name: "Introduction: background working notes" })).toHaveValue("A local health issue needs careful investigation.");
  fireEvent.click(screen.getByText("View the CXC assessment criteria"));
  expect(screen.getAllByText("Methodology").find(element => element.tagName === "SPAN").closest("li")).toHaveTextContent("8 marks");
  expect(screen.getAllByText("Reflection").find(element => element.tagName === "SPAN").closest("li")).toHaveTextContent("6 marks");
});
