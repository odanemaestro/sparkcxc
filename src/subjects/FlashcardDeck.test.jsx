import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { readSparkHashRoute, writeSparkNestedRoute } from "../routing/sparkRoutingV270";
import SocialStudiesFlashcardsPanel from "../socialStudies/components/SocialStudiesFlashcardsPanel";
import { socialStudiesFlashcards } from "../socialStudies/data/socialStudiesCourse";
import GenericSubjectFlashcardsPanel from "./GenericSubjectFlashcardsPanel";

const biology = { id: "biology", name: "Biology" };
const question = () => screen.findByRole("button", { name: /^Flashcard question:/ }, { timeout: 5000 });

afterEach(() => {
  jest.restoreAllMocks();
  window.history.replaceState(null, "", "/");
});

test.each([
  ["biology", <GenericSubjectFlashcardsPanel userId="student" subject={biology} />, /Life Processes and Disease/i, "bio-life-processes"],
  ["social-studies", <SocialStudiesFlashcardsPanel userId="student" />, /^B2 /, "B2"],
])("%s remembers the current section and card without scrolling away or adding history entries", async (id, deck, name, sectionId) => {
  window.history.replaceState({ page: 3 }, "", `/sparkcxc/?theme=dark#/dashboard/flashcards/${id}?from=review`);
  const initialLength = window.history.length;
  const view = render(deck);
  await question();
  const change = jest.fn();
  window.addEventListener("spark:routechange", change);
  try {
    fireEvent.click(screen.getByRole("button", { name }));
    const card = await question();
    card.focus();
    fireEvent.keyDown(card, { key: "ArrowRight" });
    expect(card).toHaveFocus();
    fireEvent.keyDown(card, { key: "ArrowRight" });
    const third = card.getAttribute("aria-label");
    expect(screen.getByText(/^3 of \d+$/)).toBeInTheDocument();
    expect(Object.fromEntries(readSparkHashRoute().params)).toEqual({ section: sectionId, card: expect.any(String), from: "review" });
    expect(window.location.search).toBe("?theme=dark");
    expect(window.history.state).toEqual({ page: 3 });
    expect(window.history.length).toBe(initialLength);
    expect(change).not.toHaveBeenCalled();

    view.unmount();
    render(deck);
    expect(await question()).toHaveAttribute("aria-label", third);
    expect(screen.getByRole("button", { name })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "All review" }));
    expect(Object.fromEntries(readSparkHashRoute().params)).toEqual({ from: "review" });
    expect(screen.getByText(/^1 of \d+$/)).toBeInTheDocument();
  } finally {
    window.removeEventListener("spark:routechange", change);
  }
});

test("Social Studies handles incoming recommendations, stale links and embedded previews", async () => {
  const path = "/dashboard/flashcards/social-studies";
  writeSparkNestedRoute(path, { section: "a2" });
  render(<SocialStudiesFlashcardsPanel />);
  expect(screen.getByRole("button", { name: /^A2 / })).toHaveAttribute("aria-pressed", "true");
  act(() => writeSparkNestedRoute(path, { section: "unknown", card: "gone" }));
  expect(screen.getByRole("button", { name: "All review" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByText(/^1 of \d+$/)).toBeInTheDocument();
  act(() => writeSparkNestedRoute("/dashboard"));
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  expect(screen.getByText(/^2 of \d+$/)).toBeInTheDocument();
  expect(window.location.hash).toBe("#/dashboard");
});

function progressClient(pending) {
  const query = { select: () => query, eq: key => key === "completed" ? pending : query };
  return { from: () => query };
}

test("Biology still opens if progress fails to load", async () => {
  const warning = jest.spyOn(console, "warn").mockImplementation(() => {});
  const supabase = progressClient(Promise.reject(new Error("Offline")));
  render(<GenericSubjectFlashcardsPanel userId="student" subject={biology} supabase={supabase} />);
  expect(await question()).toBeInTheDocument();
  expect(warning).toHaveBeenCalledWith("Could not load flashcard reviews", expect.any(Error));
});

test("a late progress response preserves reviews from this session", async () => {
  let resolveProgress;
  const supabase = progressClient(new Promise(resolve => { resolveProgress = resolve; }));
  render(<SocialStudiesFlashcardsPanel userId="student" supabase={supabase} />);
  fireEvent.click(await question());
  expect(screen.getByText(/^1 of \d+ reviewed$/)).toBeInTheDocument();
  await act(async () => resolveProgress({ data: [{ activity_key: `flashcard:${socialStudiesFlashcards()[1].id}` }] }));
  expect(screen.getByText(/^2 of \d+ reviewed$/)).toBeInTheDocument();
});
