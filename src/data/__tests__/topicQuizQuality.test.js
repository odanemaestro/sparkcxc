import {
  LESSONS, QUESTION_BANK, SYLLABUS_SECTIONS, getQuizQuestionsForTopic, prepareTopicQuizOptions,
} from "../lessonBank";
import { FLASHCARDS, FLASHCARD_DECKS } from "../../learning/flashcards";

const questions = Object.values(QUESTION_BANK).flat();
const mcqs = questions.filter(q => q.type === "mcq");

test("each study topic has lesson notes and a usable quiz", () => {
  const topics = SYLLABUS_SECTIONS.flatMap(section => section.topics);
  expect(new Set(topics).size).toBe(topics.length);
  expect(new Set(questions.map(q => q.id)).size).toBe(questions.length);
  for (const topic of topics) {
    expect(LESSONS[topic].intro.trim()).toBeTruthy();
    expect(LESSONS[topic].sections.length).toBeGreaterThan(0);
    expect(getQuizQuestionsForTopic(topic).questions.some(q => q.type === "mcq")).toBe(true);
  }
  const decks = FLASHCARD_DECKS.map(deck => deck.id);
  expect(new Set(FLASHCARDS.map(card => card.id)).size).toBe(FLASHCARDS.length);
  for (const card of FLASHCARDS) {
    expect(decks).toContain(card.deck);
    expect(card.front.trim()).toBeTruthy();
    expect(card.back.trim()).toBeTruthy();
  }
});

test("every possible ordering keeps the original answer index and readable A–D labels", () => {
  const original = JSON.stringify(mcqs);
  const orders = new Set();
  for (let i = 0; i < 24; i++) {
    const draws = [i % 4 / 4, Math.floor(i / 4) % 3 / 3, Math.floor(i / 12) / 2];
    let n = 0;
    const attempt = prepareTopicQuizOptions(mcqs, () => draws[n++ % 3]);
    orders.add(attempt[0].choices.map(x => x.index).join(""));
    const broken = attempt.filter(q =>
      q.choices.length !== 4 ||
      new Set(q.choices.map(c => c.index)).size !== 4 ||
      q.choices.filter(c => c.index === q.correct).length !== 1 ||
      q.choices.some(({label, index}, position) =>
        label !== "ABCD"[position] + ") " + q.options[index].slice(3))
    );
    expect(broken.map(q => q.id)).toEqual([]);
  }
  expect(orders.size).toBe(24);
  expect(JSON.stringify(mcqs)).toBe(original);
});

test("randomly selected questions stand alone and feedback does not depend on option letters", () => {
  for (const q of mcqs) {
    expect(q.question).not.toMatch(/same .+ as above|previous question/i);
    expect(q.explanation).not.toMatch(/\b(?:option|choice|answer) [A-D]\b/);
    expect(new Set(q.options.map(o => o.slice(3).trim())).size).toBe(4);
  }
  const structured = questions.filter(q => q.type === "structured");
  expect(prepareTopicQuizOptions(structured)).toEqual(structured);
});
