/** @jest-environment jsdom */
import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import OaPracticeHub from "./OaPracticeHub";

const mockArchiveRead = jest.fn();
jest.mock("../data/oaHistoricalPaper1", () => ({
  __esModule: true,
  get OA_HISTORICAL_PAPER1S() {
    mockArchiveRead(1);
    return jest.requireActual("../data/oaHistoricalPaper1").OA_HISTORICAL_PAPER1S;
  },
}));
jest.mock("../data/oaHistoricalPaper2", () => ({
  __esModule: true,
  get OA_HISTORICAL_PAPER2S() {
    mockArchiveRead(2);
    return jest.requireActual("../data/oaHistoricalPaper2").OA_HISTORICAL_PAPER2S;
  },
}));
jest.mock("../../subjects/subjectProgress", () => ({ recordSubjectActivity: jest.fn() }));
jest.mock("../../grading/serverExamAttempt", () => ({}));

const path = "/#/practice/office-administration";
const click = name => fireEvent.click(screen.getByRole("button", {name}));
const title = name => screen.findByRole("heading", {name}, {timeout: 5000});
const renderHub = () => render(<OaPracticeHub userId="student"/>);
const restore = hash => act(() => {
  window.history.replaceState(null, "", hash);
  window.dispatchEvent(new PopStateEvent("popstate"));
});

beforeEach(() => {
  window.history.replaceState(null, "", path);
  window.scrollTo = jest.fn();
  localStorage.clear();
  mockArchiveRead.mockReset();
});

test("the first library fills in and its archive filter survives exam refresh and exit", async () => {
  const first = renderHub();
  click(/Paper 1/);
  await title(/Paper 1 practice 1/);
  expect(mockArchiveRead).not.toHaveBeenCalled();
  click("Historical papers");
  await title("2025 May–June · Paper 1");
  expect(mockArchiveRead.mock.calls).toEqual([[1]]);
  fireEvent.change(screen.getByRole("combobox", {name:"Year"}), {target:{value:"2025"}});
  const listHash = window.location.hash;
  click("Open paper");
  await title("Examination instructions");
  const examHash = window.location.hash;
  expect(examHash).toContain("source=OA-P1-2025-MJ");
  first.unmount();
  renderHub();
  await title("Examination instructions");
  expect(window.location.hash).toBe(examHash);
  click("Back to paper selection");
  expect(window.location.hash).toBe(listHash);
  expect(screen.getByRole("combobox")).toHaveValue("2025");
  expect(screen.getAllByRole("button", {name:"Open paper"})).toHaveLength(1);
  click("Back to practice");
  click(/Paper 2/);
  await title(/Harbour View Services/);
  expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
  expect(mockArchiveRead).not.toHaveBeenCalledWith(2);
});

test("Back and Forward restore the correct paper bank and ignore obsolete filters", async () => {
  window.history.replaceState(null, "", path+"?view=library&paper=2&library=historical&year=1900");
  renderHub();
  await title("2025 May–June · Paper 2");
  expect(screen.getByRole("combobox")).toHaveValue("all");
  expect(window.location.hash).not.toContain("year=");
  expect(mockArchiveRead.mock.calls).toEqual([[2]]);
  const archive = window.location.hash;
  click("Practice papers");
  await title(/Harbour View Services/);
  const practice = window.location.hash;
  restore(archive);
  await title("CXC specimen 2024 · Paper 2");
  restore(practice);
  await title(/Harbour View Services/);
  expect(mockArchiveRead).not.toHaveBeenCalledWith(1);
});

test.each([
  ["OA-P2-2025-MJ", "2025 May–June · Paper 2", 2, true],
  ["OA-SPECIMEN-P1-2024", "CXC specimen 2024 · Paper 1", 1, true],
  ["OA-P2-SPECIMEN-2024", "CXC specimen 2024 · Paper 2", 2, true],
  ["OA-ORIGINAL-02-01", /Harbour View Services/, 2, false],
])("source-only exam link %s returns to its own paper library", async (id, name, paper, historical) => {
  window.history.replaceState(null, "", path+"?view=exam&source="+id);
  renderHub();
  await title("Examination instructions");
  expect(screen.getByRole("heading", {name})).toBeInTheDocument();
  expect(mockArchiveRead.mock.calls).toEqual(historical ? [[paper]] : []);
  click("Back to paper selection");
  await title("Office Administration Paper "+paper);
  expect(screen.getByRole("button", {name:historical ? "Historical papers" : "Practice papers"})).toHaveAttribute("aria-pressed","true");
  expect(window.location.hash).not.toContain("source=");
});

test("an unavailable archive can be retried, then a stale paper link returns to the library", async () => {
  mockArchiveRead.mockImplementationOnce(() => { throw new Error("offline"); });
  window.history.replaceState(null, "", path+"?view=exam&source=OA-P1-unknown");
  renderHub();
  await screen.findByRole("alert");
  click("Try again");
  await title("2025 May–June · Paper 1");
  expect(window.location.hash).toContain("view=library");
  expect(window.location.hash).not.toContain("source=");
  expect(screen.queryByRole("heading",{name:"Examination instructions"})).not.toBeInTheDocument();
});
