/** @jest-environment jsdom */
import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import BiologyPracticeHub from "./BiologyPracticeHub";

jest.mock("../data/biologyHistoricalPapers", () => ({
  BIOLOGY_HISTORICAL_PAPERS: [{
    id: "BIO-P1-2025-MJ",
    title: "2025 May/June Paper 1",
    paper: 1,
    duration: 75,
    totalMarks: 60,
    questions: [{ id: "q1" }],
  }],
}));
jest.mock("../../caribbeanHistory/practice/HistoryExam", () => ({
  __esModule: true,
  default: ({ paper, onBack }) => {
    const React = require("react");
    return React.createElement("div", { "data-testid": "biology-exam" }, paper.title,
      React.createElement("button", {onClick:onBack}, "Back to paper selection"));
  },
}));

beforeEach(() => window.history.replaceState(null, "", "/#/practice/biology"));

test("historical archive loads on demand and a refreshed paper route opens the same exam", async () => {
  const first = render(<BiologyPracticeHub/>);

  expect(screen.getByRole("button", { name: "Browse historical papers" })).toBeInTheDocument();
  expect(screen.queryByText("2025 May/June Paper 1")).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Browse historical papers" }));
  expect(await screen.findByText("2025 May/June Paper 1")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Open paper" }));
  expect(await screen.findByTestId("biology-exam")).toHaveTextContent("2025 May/June Paper 1");
  expect(window.location.hash).toContain("view=exam");
  expect(window.location.hash).toContain("source=BIO-P1-2025-MJ");

  const examHash = window.location.hash;
  first.unmount();
  window.history.replaceState(null, "", examHash);
  render(<BiologyPracticeHub/>);
  await waitFor(() => expect(screen.getByTestId("biology-exam")).toHaveTextContent("2025 May/June Paper 1"));
  fireEvent.click(screen.getByRole("button", { name:"Back to paper selection" }));
  expect(window.location.hash).toBe("#/practice/biology?view=archive");
  expect(screen.getByRole("heading", { name:"Biology historical papers" })).toBeInTheDocument();
});

test("practice selection returns to the chosen paper after refresh", async () => {
  const first = render(<BiologyPracticeHub/>);
  fireEvent.click(screen.getByRole("button", {name:/Paper 1/}));
  fireEvent.change(screen.getByRole("combobox"), {target:{value:"2"}});
  fireEvent.click(screen.getByRole("button", {name:"Start practice"}));
  await screen.findByTestId("biology-exam");
  expect(window.location.hash).toContain("source=bio-practice-02");
  first.unmount();
  render(<BiologyPracticeHub/>);
  fireEvent.click(await screen.findByRole("button", {name:"Back to paper selection"}));
  expect(screen.getByRole("combobox")).toHaveValue("2");
  expect(window.location.hash).toBe("#/practice/biology?view=library&paper=2");
});

test.each(["view=exam&source=unknown", "view=exam", "view=topic&topic=unknown"])(
  "a stale link %s resolves to a usable library URL", async params => {
    window.history.replaceState(null, "", "/#/practice/biology?paper=2&" + params);
    render(<BiologyPracticeHub/>);
    await screen.findByRole("heading", { name:"Biology Paper 2" });
    expect(window.location.hash).toBe("#/practice/biology?view=library&paper=2");
    expect(screen.queryByTestId("biology-exam")).not.toBeInTheDocument();
  }
);
