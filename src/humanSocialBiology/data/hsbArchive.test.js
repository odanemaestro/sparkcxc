import fs from "fs";
import path from "path";
import paper1 from "./hsbArchive2026Paper1";
import paper2 from "./hsbArchive2026Paper2";
import { HSB_TOPICS } from "./hsbCourse";
import manifest from "../../../tools/hsb/archive-source-manifest.json";
import { getSparkSubjectRegistry } from "../../subjects/subjectRegistry";
import { historyAnswerKeyVerified, historyQuestionMarks, historyScore, historySelectedQuestions, requiredQuestionCount } from "../../caribbeanHistory/practice/HistoryExam";
import { HSB_ARCHIVE } from "./hsbArchive";
import paper032 from "./hsbArchive2023Paper032";
import { createHsb2023JanP032AuthoredScheme, verifyHsb2023JanP032AuthoredScheme } from "./hsbArchive2023Paper032AuthoredScheme";
import paper2005p2 from "./hsbArchive2005Paper2";
import { createHsb2005MjP2AuthoredScheme, verifyHsb2005MjP2AuthoredScheme } from "./hsbArchive2005Paper2AuthoredScheme";
import paper2006p2 from "./hsbArchive2006Paper2";
import { createHsb2006MjP2AuthoredScheme, verifyHsb2006MjP2AuthoredScheme } from "./hsbArchive2006Paper2AuthoredScheme";
import paper2007janp2 from "./hsbArchive2007JanuaryPaper2";
import { createHsb2007JanP2AuthoredScheme, verifyHsb2007JanP2AuthoredScheme } from "./hsbArchive2007JanuaryPaper2AuthoredScheme";
import paper2007mjp2 from "./hsbArchive2007Paper2";
import { createHsb2007MjP2AuthoredScheme, verifyHsb2007MjP2AuthoredScheme } from "./hsbArchive2007Paper2AuthoredScheme";
import schoolPaper from "./hsbArchive2010Paper1";
import paper2020janp1 from "./hsbArchive2020JanuaryPaper1";
import paper2021janp1 from "./hsbArchive2021JanuaryPaper1";
import paper2019p1 from "./hsbArchive2019Paper1";
import paper2020mjp1 from "./hsbArchive2020Paper1";
import figures from "./hsbArchiveFigures.json";
import { verifyHsb2026MjP2AuthoredScheme } from "./hsbArchive2026Paper2AuthoredScheme";
import { verifyHsb2025JanP2AuthoredScheme } from "./hsbArchive2025JanuaryPaper2AuthoredScheme";
import { verifyHsb2024JanP2AuthoredScheme } from "./hsbArchive2024JanuaryPaper2AuthoredScheme";
import { verifyHsb2024MjP2AuthoredScheme } from "./hsbArchive2024Paper2AuthoredScheme";
import { verifyHsb2023JanP2AuthoredScheme } from "./hsbArchive2023JanuaryPaper2AuthoredScheme";
import { verifyHsb2023MjP2AuthoredScheme } from "./hsbArchive2023Paper2AuthoredScheme";
import { verifyHsb2022JanP2AuthoredScheme } from "./hsbArchive2022JanuaryPaper2AuthoredScheme";
import { verifyHsb2022MjP2AuthoredScheme } from "./hsbArchive2022Paper2AuthoredScheme";
import { verifyHsb2021JanP2AuthoredScheme } from "./hsbArchive2021JanuaryPaper2AuthoredScheme";
import { verifyHsb2021MjP2AuthoredScheme } from "./hsbArchive2021Paper2AuthoredScheme";
import { verifyHsb2020MjP2AuthoredScheme } from "./hsbArchive2020Paper2AuthoredScheme";
import { verifyHsb2020JanP2AuthoredScheme } from "./hsbArchive2020JanuaryPaper2AuthoredScheme";
import { verifyHsb2019JanP2AuthoredScheme } from "./hsbArchive2019JanuaryPaper2AuthoredScheme";
import { verifyHsb2019MjP2AuthoredScheme } from "./hsbArchive2019Paper2AuthoredScheme";
import { verifyHsb2018JanP2AuthoredScheme } from "./hsbArchive2018JanuaryPaper2AuthoredScheme";
import { verifyHsb2018MjP2AuthoredScheme } from "./hsbArchive2018Paper2AuthoredScheme";
import { verifyHsb2017MjP2AuthoredScheme } from "./hsbArchive2017Paper2AuthoredScheme";
import { verifyHsb2016MjP2AuthoredScheme } from "./hsbArchive2016Paper2AuthoredScheme";
import { verifyHsb2015MjP2AuthoredScheme } from "./hsbArchive2015Paper2AuthoredScheme";
import { verifyHsb2014JanP2AuthoredScheme } from "./hsbArchive2014JanuaryPaper2AuthoredScheme";
import { verifyHsb2014MjP2AuthoredScheme } from "./hsbArchive2014Paper2AuthoredScheme";
import { verifyHsb2013MjP2AuthoredScheme } from "./hsbArchive2013Paper2AuthoredScheme";
import { verifyHsb2012MjP2AuthoredScheme } from "./hsbArchive2012Paper2AuthoredScheme";
import { verifyHsb2011MjP2AuthoredScheme } from "./hsbArchive2011Paper2AuthoredScheme";

test.each(HSB_ARCHIVE.filter(paper => paper.paper === 1).map(paper => [paper.id, paper]))("%s has structurally valid options, draft scoring and lesson links", (_id, paper) => {
  const topics = new Set(HSB_TOPICS.map(topic => topic.id));
  for (const question of paper.questions) {
    expect([...topics]).toContain(question.topicId);
    expect(question.options).toHaveLength(4);
    for (const figure of question.figures || []) {
      expect(figure?.src).toBeTruthy();
      expect(figure?.alt).toBeTruthy();
      expect(fs.existsSync(path.join(__dirname, "../../../public", figure.src))).toBe(true);
    }
  }
  const graded = paper.questions.filter(q => !q.voided);
  const correct = Object.fromEntries(graded.map(q => [q.id, "ABCD"[q.answerIndex]]));
  const wrong = Object.fromEntries(graded.map(q => [q.id, "ABCD"[(q.answerIndex + 1) % 4]]));
  if (paper.source.gradingVerified === true || paper.source.answerKeyVerified === true) {
    expect(historyScore(paper, correct)).toBe(paper.totalMarks);
    expect(historyScore(paper, wrong)).toBe(paper.questions.length - graded.length);
    expect(historyScore(paper, {})).toBe(paper.questions.length - graded.length);
  } else {
    expect(historyScore(paper, correct)).toBeNull();
    expect(historyScore(paper, wrong)).toBeNull();
    expect(historyScore(paper, {})).toBeNull();
  }
});

test("unverified archive answer keys are withheld from student review", () => {
  expect(historyAnswerKeyVerified({ id: "hsb-draft", source: { gradingVerified: false, answerKeyVerified: false } })).toBe(false);
  expect(historyAnswerKeyVerified({ id: "hsb-reviewed", source: { answerKeyVerified: true } })).toBe(true);
  expect(historyAnswerKeyVerified({ id: "history-2019", source: { gradingVerified: false } })).toBe(true);
});

test("HSB cannot appear live while any supplied archive source is unverified", () => {
  const archiveIsComplete = manifest.every(row => row.transcriptionVerified && row.figuresVerified && row.gradingVerified);
  const hsb = getSparkSubjectRegistry().find(subject => subject.id === "human-and-social-biology");
  if (!archiveIsComplete) expect(hsb).toMatchObject({ enabled: false, status: "draft" });
});

test("HSB is live after all archive review gates clear", () => {
  expect(manifest.every(row => row.transcriptionVerified && row.figuresVerified && row.gradingVerified)).toBe(true);
  expect(getSparkSubjectRegistry().find(subject => subject.id === "human-and-social-biology")).toMatchObject({ enabled: true, status: "live" });
});

test("every archived HSB question displays a mark total consistent with the selected paper total", () => {
  for (const paper of HSB_ARCHIVE) {
    if (paper.sectionRequirements) {
      const selected = paper.questions.filter(question => question.compulsory ||
        paper.questions.filter(candidate => candidate.group === question.group && !candidate.compulsory).indexOf(question) < paper.sectionRequirements[question.group]);
      const selection = Object.fromEntries(selected.map(question => [question.id, question.id]));
      const actual = historySelectedQuestions(paper, selection).reduce((sum, question) => sum + historyQuestionMarks(paper, question), 0);
      expect(actual).toBe(paper.totalMarks);
      for (const question of paper.questions) expect(historyQuestionMarks(paper, question)).toBe(question.compulsory ? 10 : 20);
    } else {
      expect(paper.questions.reduce((sum, question) => sum + historyQuestionMarks(paper, question), 0)).toBe(paper.totalMarks);
    }
  }
});

test("the misnamed school paper preserves its identity and scores faulty source items fairly", () => {
  expect(schoolPaper.title).toContain("December 2010");
  expect(schoolPaper.source.institution).toBe("ASJA Boys’ College Charlieville");
  const topics = new Set(HSB_TOPICS.map(topic => topic.id));
  expect(schoolPaper.questions.map(q => q.number)).toEqual(Array.from({ length: 60 }, (_, i) => i + 1));
  for (const question of schoolPaper.questions) {
    expect(question.options).toHaveLength(4);
    expect(topics.has(question.topicId)).toBe(true);
    expect(question.explanation.length).toBeGreaterThan(40);
  }
  expect(schoolPaper.questions.filter(q => q.voided).map(q => q.number)).toEqual([11, 14]);
  const correct = Object.fromEntries(schoolPaper.questions.filter(q => !q.voided).map(q => [q.id, "ABCD"[q.answerIndex]]));
  const wrong = Object.fromEntries(schoolPaper.questions.filter(q => !q.voided).map(q => [q.id, "ABCD"[(q.answerIndex + 1) % 4]]));
  expect(historyScore(schoolPaper, correct)).toBe(60);
  expect(historyScore(schoolPaper, wrong)).toBe(2);
  expect(historyScore(schoolPaper, {})).toBe(2);
  const defective = { ...schoolPaper.questions[10], voidReason: "" };
  expect(historyScore({ ...schoolPaper, questions: [defective] }, {})).toBeNull();
});

test("the misnamed 2023 source is a complete 40-mark Paper 032 with digital source data", () => {
  expect(paper032).toMatchObject({ paper: 3, duration: 75, totalMarks: 40, allQuestions: true });
  expect(paper032.source).toMatchObject({ testCode: "01253032", coverPdfPage: 3 });
  expect(paper032.questions.map(q => q.number)).toEqual(Array.from({ length: 14 }, (_, i) => i + 1));
  expect(paper032.questions.flatMap(q => q.parts).reduce((sum, p) => sum + p.marks, 0)).toBe(40);
  const rows = paper032.questions[6].tables[0].rows;
  expect(rows.reduce((sum, [, count]) => sum + Number(count), 0)).toBe(138);
  expect(rows.slice(-2)).toEqual([["Clothing (synthetic)", "1"], ["Used diapers", "1"]]);
  expect(paper032.questions[6].parts[0].responseGrid.rows.every(row => row.cells[0] === null)).toBe(true);
  expect(paper032.questions[7].parts[0].responseReference.id).toBe(paper032.questions[6].parts[0].id);
});

test("January 2023 Paper 032 has internally reviewed SPARK-authored guidance without enabling score publication", () => {
  expect(paper032.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  const parts = paper032.questions.flatMap(question => question.parts);
  expect(parts.every(part => typeof part.guidance === "string" && part.guidance.trim())).toBe(true);
  expect(parts[6].guidance).toContain("Classification policy");
  expect(parts[7].guidance).toContain("error-carried-forward");
  expect(paper032.source.editorialNotes.join(" ")).toContain("automated score publication remains disabled");
});

test("January 2022 Paper 2 includes the recovered final source task and totals 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2022-jan-p2");
  expect(paper).toMatchObject({ paper: 2, year: 2022, session: "JAN", totalMarks: 90, allQuestions: true });
  expect(paper.source.transcriptionVerified).toBe(true);
  expect(paper.source.supplementalSourcePages[0]).toMatchObject({ printedPage: 20, pageCode: "01253020/J/CSEC 2022" });
  expect(paper.questions[5].parts.map(part => part.marks)).toEqual([2, 4, 6, 3]);
  expect(paper.questions[5].parts.at(-1).prompt).toContain("reduce the high incidence of heart disease");
});

test("January 2024 Paper 2 includes the recovered question, checked figures and reviewed key", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2024-jan-p2");
  expect(paper).toMatchObject({ paper: 2, year: 2024, session: "JAN", totalMarks: 90, allQuestions: true });
  expect(paper.source).toMatchObject({ transcriptionVerified: true, figuresVerified: true, gradingVerified: true });
  expect(paper.source.recoveredSourcePages).toEqual([{ pdfPage: 11, printedPage: 13, testCode: "01253020/J/CSEC 2024" }]);
  expect(paper.questions.map(question => question.parts.reduce((sum, part) => sum + part.marks, 0))).toEqual([15, 15, 15, 15, 15, 15]);
  expect(paper.questions.flatMap(question => question.parts.flatMap(part => part.figures || []))).toHaveLength(2);
  expect(paper.questions[3].parts[3].prompt).toContain("37 nation state economies");
  expect(paper.questions[3].parts[3].marks).toBe(4);
  expect(paper.questions[3].parts[4].marks).toBe(3);
});

test("January 2021 Paper 2 includes recovered pages and all ten reviewed figure crops", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2021-jan-p2");
  expect(paper).toMatchObject({ paper: 2, year: 2021, session: "JAN", totalMarks: 90, allQuestions: true });
  expect(paper.source).toMatchObject({ transcriptionVerified: true, figuresVerified: true, gradingVerified: true });
  expect(paper.source.supplementalSourcePages).toEqual([17, 23]);
  expect(paper.questions.flatMap(question => question.parts.flatMap(part => part.figures || []))).toHaveLength(10);
  expect(paper.questions.flatMap(question => question.parts).reduce((sum, part) => sum + part.marks, 0)).toBe(90);
});

test("May/June 2016 Paper 2 has internally reviewed guidance without claiming an official CXC scheme", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2016-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.source.gradingVerified).toBe(true);
  expect(paper.source.editorialNotes.join(" ")).toContain("not a mark scheme");
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(37);
  expect(paper.questions.flatMap(question => question.parts.filter(part => !part.guidance?.trim()).map(part => part.id))).toEqual([]);
  expect(paper.questions[4].parts[2].guidance).toContain("does not establish one diagnosis");
  expect(paper.questions[5].parts[1].guidance).toContain("eutrophication");
});

test("January 2018 Paper 2 has report-based feedback for every written response", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2018-jan-p2");
  expect(paper.source.answerKeyAuthored).toBe(true);
  expect(paper.source.gradingVerified).toBe(true);
  expect(paper.source.editorialNotes.join(" ")).toContain("not a mark scheme");
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[0].parts[4].guidance).toContain("BMI is a screening measure");
  expect(paper.questions[5].parts[0].guidance).toContain("chemically contaminated water safe");
});

test("2026 Paper 2 has an internally reviewed SPARK-authored key while score publication stays disabled", () => {
  expect(paper2.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper2.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper2.source.reviewNotes.join(" ")).toContain("not an official CXC mark scheme");
  expect(paper2.source.reviewNotes.join(" ")).toContain("Figure 1 labels antibiotics rather than prescription status");
  expect(paper2.questions[0].parts[1].guidance).toContain("Heroin is the narcotic");
  expect(paper2.questions[1].parts[0].guidance).toContain("A is the humerus");
  expect(paper2.questions[3].parts[4].guidance).toContain("credited to everyone");
  expect(paper2.source.reviewNotes.join(" ")).toContain("intended labels appear to be Anaphase I, Prophase I and Metaphase I");
});

test.each([
  ["2026-mj", paper2, verifyHsb2026MjP2AuthoredScheme],
  ["2025-jan", HSB_ARCHIVE.find(item => item.id === "hsb-2025-jan-p2"), verifyHsb2025JanP2AuthoredScheme],
])("%s Paper 2 authored key covers every source mark and voids ambiguous items", (_label, paper, verify) => {
  const result = verify(paper);
  expect(result.valid).toBe(true);
  expect(result.partCount).toBe(37);
  expect(result.offeredMarks).toBe(90);
  expect(result.voidedPartIds.length).toBeGreaterThan(0);
});

test("January 2024 Paper 2 authored key covers all 38 source parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2024-jan-p2");
  const result = verifyHsb2024JanP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 38, offeredMarks: 90 });
});

test("May/June 2024 Paper 2 authored key covers 41 parts and voids the ambiguous nutrient comparison", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2024-mj-p2");
  const result = verifyHsb2024MjP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 41, offeredMarks: 90 });
  expect(result.voidedPartIds).toEqual(["hsb-2024-mj-p2-q1-p7"]);
});

test("January 2023 Paper 2 authored key covers all 40 source parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2023-jan-p2");
  const result = verifyHsb2023JanP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 40, offeredMarks: 90 });
});

test("May/June 2023 Paper 2 authored key covers all 33 source parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2023-mj-p2");
  const result = verifyHsb2023MjP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 33, offeredMarks: 90 });
});

test("January 2022 Paper 2 authored key covers all 39 source parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2022-jan-p2");
  const result = verifyHsb2022JanP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 39, offeredMarks: 90 });
});

test("May/June 2022 Paper 2 authored key covers all 38 source parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2022-mj-p2");
  const result = verifyHsb2022MjP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 38, offeredMarks: 90 });
});

test("January 2021 Paper 2 authored key covers all 41 source parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2021-jan-p2");
  const result = verifyHsb2021JanP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 41, offeredMarks: 90 });
});

test("May/June 2021 Paper 2 authored key covers all 36 response parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2021-mj-p2");
  const result = verifyHsb2021MjP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 36, offeredMarks: 90 });
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true, authoredSchemeId: "HSB-P2-2021-MJ-SPARK-AUTHORED" });
});

test("May/June 2020 Paper 2 authored key covers all 40 response parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2020-mj-p2");
  const result = verifyHsb2020MjP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 40, offeredMarks: 90 });
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true, authoredSchemeId: "HSB-P2-2020-MJ-SPARK-AUTHORED" });
});

test("January 2020 Paper 2 authored key covers all 40 response parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2020-jan-p2");
  const result = verifyHsb2020JanP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 40, offeredMarks: 90 });
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true, authoredSchemeId: "HSB-P2-2020-JAN-SPARK-AUTHORED" });
});

test("January 2019 Paper 2 authored key covers all 41 response parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2019-jan-p2");
  const result = verifyHsb2019JanP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 41, offeredMarks: 90 });
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true, authoredSchemeId: "HSB-P2-2019-JAN-SPARK-AUTHORED" });
});

test("May/June 2019 Paper 2 authored key covers all 37 response parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2019-mj-p2");
  const result = verifyHsb2019MjP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 37, offeredMarks: 90 });
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true, authoredSchemeId: "HSB-P2-2019-MJ-SPARK-AUTHORED" });
});

test("January 2018 Paper 2 authored key covers all 30 response parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2018-jan-p2");
  const result = verifyHsb2018JanP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 30, offeredMarks: 90 });
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true, authoredSchemeId: "HSB-P2-2018-JAN-SPARK-AUTHORED" });
});

test("May/June 2018 Paper 2 authored key covers all 32 response parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2018-mj-p2");
  const result = verifyHsb2018MjP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 32, offeredMarks: 90 });
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true, authoredSchemeId: "HSB-P2-2018-MJ-SPARK-AUTHORED" });
});

test("May/June 2017 Paper 2 authored key covers all 33 response parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2017-mj-p2");
  const result = verifyHsb2017MjP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 33, offeredMarks: 90 });
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true, authoredSchemeId: "HSB-P2-2017-MJ-SPARK-AUTHORED" });
});

test("May/June 2016 Paper 2 authored key covers all 37 response parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2016-mj-p2");
  const result = verifyHsb2016MjP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 37, offeredMarks: 90 });
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true, authoredSchemeId: "HSB-P2-2016-MJ-SPARK-AUTHORED" });
});

test("May/June 2015 Paper 2 authored key covers all 35 response parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2015-mj-p2");
  const result = verifyHsb2015MjP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 35, offeredMarks: 90 });
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true, authoredSchemeId: "HSB-P2-2015-MJ-SPARK-AUTHORED" });
});

test("January 2014 Paper 2 authored key covers all 33 response parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2014-jan-p2");
  const result = verifyHsb2014JanP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 33, offeredMarks: 90 });
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true, authoredSchemeId: "HSB-P2-2014-JAN-SPARK-AUTHORED" });
});

test("May/June 2014 Paper 2 authored key covers all 40 response parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2014-mj-p2");
  const result = verifyHsb2014MjP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 40, offeredMarks: 90 });
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true, authoredSchemeId: "HSB-P2-2014-MJ-SPARK-AUTHORED" });
});

test("May/June 2013 Paper 2 authored key covers all 32 response parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2013-mj-p2");
  const result = verifyHsb2013MjP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 32, offeredMarks: 90 });
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true, authoredSchemeId: "HSB-P2-2013-MJ-SPARK-AUTHORED" });
});

test("May/June 2012 Paper 2 authored key covers all 37 response parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2012-mj-p2");
  const result = verifyHsb2012MjP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 37, offeredMarks: 90 });
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true, authoredSchemeId: "HSB-P2-2012-MJ-SPARK-AUTHORED" });
});

test("May/June 2011 Paper 2 authored key covers all 35 response parts and 90 marks", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2011-mj-p2");
  const result = verifyHsb2011MjP2AuthoredScheme(paper);
  expect(result).toMatchObject({ valid: true, questionCount: 6, partCount: 35, offeredMarks: 90 });
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true, authoredSchemeId: "HSB-P2-2011-MJ-SPARK-AUTHORED" });
});


test("January 2025 Paper 2 has internally reviewed SPARK guidance without publishing scores", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2025-jan-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[1].parts[2].guidance).toContain("proximal convoluted tubule");
  expect(paper.questions[3].parts[6].guidance).toContain("Variety A");
  expect(paper.questions[5].parts[0].guidance).toContain("precipitation");
  expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC mark scheme");
});

test("May/June 2024 Paper 2 has an internally reviewed source-aware key and no uncalibrated score", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2024-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[0].parts[6].guidance).toContain("do not establish a unique micronutrient");
  expect(paper.questions[0].parts[6].guidance).toContain("credited to everyone");
  expect(paper.questions[3].parts[0].guidance).toContain("A is the aorta");
  expect(paper.questions[4].parts[1].guidance).toContain("eutrophication");
  expect(paper.questions[5].parts[5].guidance).toContain("screening clues only");
});

test("May/June 2023 Paper 2 has a complete internally authored teaching key", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2023-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(33);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[1].parts[4].guidance).toContain("50% Bb black-spotted");
  expect(paper.questions[2].parts[5].guidance).toContain("sickle-cell disease");
  expect(paper.questions[3].parts[4].guidance).toContain("anorexia nervosa");
  expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC mark scheme");
});

test("May/June 2022 Paper 2 has internally reviewed source-aware guidance across all written parts", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2022-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(38);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[1].parts[1].guidance).toContain("consumers photosynthesise");
  expect(paper.questions[2].parts[4].guidance).toContain("Sterilisation");
  expect(paper.questions[4].parts[5].guidance).toContain("noise pollution");
  expect(paper.questions[5].parts[3].guidance).toContain("different synapses");
});

test("May/June 2021 Paper 2 has complete guidance and preserves ambiguous source items", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2021-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(36);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[0].parts[2].guidance).toContain("do not reverse the source values");
  expect(paper.questions[2].parts[5].guidance).toContain("does not establish one blood-glucose direction");
  expect(paper.questions[3].parts[0].guidance).toContain("sewage-treatment steps");
  expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC mark scheme");
});

test("January 2020 Paper 2 has a complete SPARK teaching key with safe HIV guidance", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2020-jan-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(40);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[0].parts[5].guidance).toContain("Soya beans are the stronger option");
  expect(paper.questions[3].parts[0].guidance).toContain("long-sightedness");
  expect(paper.questions[5].parts[3].guidance).toContain("misleading and alarmist");
  expect(paper.questions[5].parts[5].guidance).toContain("should not assume her risk is low");
});

test("May/June 2019 Paper 2 has a complete key and handles conflicting potato instructions fairly", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2019-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(37);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[1].parts[4].guidance).toContain("source is inconsistent");
  expect(paper.questions[2].parts[0].guidance).toContain("A is the iris");
  expect(paper.questions[4].parts[2].guidance).toContain("follow the current prescriber's duration");
  expect(paper.questions[5].parts[2].guidance).toContain("microplastics");
});

test("January 2019 Paper 2 has a complete key for the diagram-label and genetics source issues", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2019-jan-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(41);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[1].parts[3].guidance).toContain("accept E");
  expect(paper.questions[3].parts[4].guidance).toContain("translocation forms");
  expect(paper.questions[4].parts[3].guidance).toContain("Antibiotic resistance");
  expect(paper.questions[5].parts[4].guidance).toContain("cannot prove this");
});

test("May/June 2018 Paper 2 has complete source-aware teaching guidance", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2018-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(32);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[1].parts[4].guidance).toContain("current law");
  expect(paper.questions[3].parts[0].guidance).toContain("Mucus membrane");
  expect(paper.questions[4].parts[4].guidance).toContain("fungal");
});

test("May/June 2017 Paper 2 has complete guidance that corrects unsafe and misleading source claims", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2017-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(33);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[0].parts[4].guidance).toContain("not safe intake recommendations");
  expect(paper.questions[4].parts[2].guidance).toContain("does not cause cervical cancer");
  expect(paper.questions[5].parts[1].guidance).toContain("directly into the stream");
});

test("May/June 2015 Paper 2 has complete source-aware teaching guidance", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2015-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(35);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[3].parts[4].guidance).toContain("not a diagnostic test");
  expect(paper.questions[5].parts[0].guidance).toContain("vary with temperature");
});

test("May/June 2014 Paper 2 has complete source-aware guidance and corrects disease and lab safety errors", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2014-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(40);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[0].parts[3].guidance).toContain("is sexually transmissible");
  expect(paper.questions[0].parts[3].authoredMarkingCriteria[0].description).toContain("award credit for correcting the premise");
  expect(paper.questions[3].parts[7].guidance).toContain("timing varies");
  expect(paper.questions[5].parts[3].guidance).toContain("do not culture unknown floodwater at home");
});

test("January 2014 Paper 2 has complete source-aware guidance for all archive items", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2014-jan-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(33);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[1].parts[3].guidance).toContain("does not itself form plaque");
  expect(paper.questions[4].parts[3].guidance).toContain("take antibiotics only when prescribed");
  expect(paper.questions[5].parts[3].guidance).toContain("non-ionising radiation");
});

test("May/June 2013 Paper 2 has complete guidance for health and water-safety items", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2013-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(32);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[2].parts[5].guidance).toContain("not caused by eating too much");
  expect(paper.questions[4].parts[0].guidance).toContain("reservoirs");
  expect(paper.questions[5].parts[3].guidance).toContain("Do not culture unknown school water unsupervised");
});

test("May/June 2012 Paper 2 has complete source-aware guidance across all six questions", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2012-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(37);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[0].parts[2].guidance).toContain("1,700 thousand total");
  expect(paper.questions[1].parts[2].guidance).toContain("not universally greatest");
  expect(paper.questions[5].parts[3].guidance).toContain("RTS,S or R21");
});

test("May/June 2011 Paper 2 has complete guidance and converts the flu graph's units correctly", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2011-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(35);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[0].parts[4].guidance).toContain("0.5, 0.5, 4");
  expect(paper.questions[2].parts[4].guidance).toContain("cell-surface/plasma membrane");
  expect(paper.questions[5].parts[2].guidance).toContain("Vibrio cholerae");
});

test("January 2011 Paper 2 has a complete SPARK-authored key for every part", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2011-jan-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions).toHaveLength(14);
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(72);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[0].parts[4].guidance).toContain("not plant cells");
  expect(paper.questions[3].parts[1].guidance).toContain("Head tilt and chin lift");
  expect(paper.questions[8].parts[4].guidance).toContain("vaccine is not passive immunity");
  expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC mark scheme");
  expect(paper.questions[3].parts[2].guidance).toContain("medulla oblongata");
  expect(paper.questions[7].parts[4].guidance).toContain("cannot confirm AIDS from weight loss");
  expect(paper.questions[8].parts[4].guidance).toContain("Tetanus immune globulin (TIG)");
  expect(paper.questions[10].parts[1].guidance).toContain("2005 diabetes and obesity values");
  expect(paper.questions[10].parts[2].guidance).toContain("four plausible population-level contributors");
  expect(paper.questions[10].parts[3].guidance).toContain("higher blood pressure");
  expect(paper.questions[11].parts[0].guidance).toContain("two activities used in addition to sorting");
  expect(paper.questions[11].parts[1].guidance).toContain("incineration (controlled burning)");
  expect(paper.questions[11].parts[2].guidance).toContain("water-pollution prevention methods");
  expect(paper.questions[12].parts[0].guidance).toContain("A is Bowman's capsule");
  expect(paper.questions[12].parts[2].guidance).toContain("social effects");
  expect(paper.questions[13].parts[0].guidance).toContain("glucagon");
  expect(paper.questions[13].parts[1].guidance).toContain("semen as sperm mixed");
  expect(paper.questions[13].parts[2].guidance).toContain("Define spontaneous abortion as miscarriage");
  expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC mark scheme");
});

test("May/June 2010 Paper 2 has source-aware teaching guidance for every response part", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2010-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions).toHaveLength(14);
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(70);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[1].parts[1].guidance).toContain("rods are more sensitive");
  expect(paper.questions[7].parts[5].guidance).toContain("Aa × Aa");
  expect(paper.questions[12].parts[2].guidance).toContain("dermatophyte fungi");
  expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC scheme");
});

test("May/June 2009 Paper 2 has complete feedback while source scoring stays disabled", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2009-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions).toHaveLength(14);
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(73);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[2].parts[1].guidance).toContain("serious mental illness");
  expect(paper.questions[8].parts[1].guidance).toContain("do not open or incubate");
  expect(paper.questions[10].parts[2].guidance).toContain("son XʰY");
  expect(paper.questions[12].parts[0].guidance).toContain("controlled chlorination");
  expect(paper.questions[12].parts[0].guidance).toContain("controlled fluoride");
  expect(paper.questions[12].parts[1].guidance).toContain("School activities:");
  expect(paper.questions[12].parts[1].guidance).toContain("Gonorrhoea and syphilis");
  expect(paper.questions[12].parts[1].guidance).not.toContain("Chlorination disinfects water");
  expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC mark scheme");
});

test("January 2009 Paper 2 has complete source-aware teaching guidance", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2009-jan-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions).toHaveLength(14);
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(62);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[1].parts[3].guidance).toContain("glomerulus");
  expect(paper.questions[8].parts[4].guidance).toContain("Aedes mosquito");
  expect(paper.questions[12].parts[0].guidance).toContain("Leptospira bacteria");
  expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC mark scheme");
});

test("May/June 2008 Paper 2 has complete source-aware guidance without enabling scores", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2008-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions).toHaveLength(14);
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(51);
  expect(paper.questions.flatMap(question => question.parts.filter(part => !part.guidance?.trim()).map(part => part.id))).toEqual([]);
  expect(paper.questions[0].parts[2].guidance).toContain("Destarch");
  expect(paper.questions[5].parts[3].guidance).toContain("Excessive water intake");
  expect(paper.questions[10].parts[2].guidance).toContain("viral flu");
  expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC scheme");
});

test("January 2008 Paper 2 has SPARK-authored guidance for every response part", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2008-jan-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions).toHaveLength(14);
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(74);
  expect(paper.questions.flatMap(question => question.parts.filter(part => !part.guidance?.trim()).map(part => part.id))).toEqual([]);
  expect(paper.questions[6].parts[3].guidance).toContain("interphase before mitosis");
  expect(paper.questions[12].parts[7].guidance).toContain("infected mammals");
  expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC mark scheme");
});

test("May/June 2007 Paper 2 has complete feedback and leaves written scoring disabled", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2007-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions).toHaveLength(14);
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(61);
  expect(paper.questions.flatMap(question => question.parts.filter(part => !part.guidance?.trim()).map(part => part.id))).toEqual([]);
  expect(paper.questions[3].parts[4].guidance).toContain("current local first-aid/CPR training");
  expect(paper.questions[12].parts[4].guidance).toContain("ART can suppress HIV");
  expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC scheme");
});

test("January 2007 Paper 2 has SPARK-authored feedback across all written parts", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2007-jan-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions).toHaveLength(14);
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(56);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[2].parts[2].guidance).toContain("respiratory depression");
  expect(paper.questions[8].parts[1].guidance).toContain("water containers");
  expect(paper.questions[12].parts[3].guidance).toContain("does not make diabetes inevitable");
  expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC mark scheme");
});

test("May/June 2006 Paper 2 has source-aware guidance and keeps scores disabled", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2006-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions).toHaveLength(14);
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(64);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[0].parts[0].guidance).toContain("Golgi apparatus");
  expect(paper.questions[5].parts[1].guidance).toContain("miscarriage");
  expect(paper.questions[13].parts[1].guidance).toContain("Latrine L");
  expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC mark scheme");
});

test("May/June 2005 Paper 2 has complete SPARK teaching guidance for all responses", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2005-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions).toHaveLength(14);
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(61);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[6].parts[1].guidance).toContain("calendar estimates can fail");
  expect(paper.questions[9].parts[2].guidance).toContain("Ozone depletion and climate change are distinct");
  expect(paper.questions[13].parts[3].guidance).toContain("crash diets");
  expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC mark scheme");
});

test("May/June 2020 Paper 2 has complete source-specific teaching guidance", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2020-mj-p2");
  expect(paper.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
  expect(paper.questions).toHaveLength(6);
  expect(paper.questions.flatMap(question => question.parts)).toHaveLength(40);
  expect(paper.questions.every(question => question.parts.every(part => part.guidance?.trim()))).toBe(true);
  expect(paper.questions[1].parts[6].guidance).toContain("definitely dark");
  expect(paper.questions[2].parts[7].guidance).toContain("Do not increase a thyroid replacement dose");
  expect(paper.questions[3].parts[4].guidance).toContain("conditional");
  expect(paper.questions[4].parts[3].guidance).toContain("blood glucose testing is required");
  expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC mark scheme");
});

test("January 2021–2024 Paper 2 archives have SPARK-authored guidance for every written part", () => {
  const expectedParts = new Map([
    ["hsb-2021-jan-p2", 41],
    ["hsb-2022-jan-p2", 39],
    ["hsb-2023-jan-p2", 40],
    ["hsb-2024-jan-p2", 38],
  ]);
  for (const [id, count] of expectedParts) {
    const paper = HSB_ARCHIVE.find(item => item.id === id);
    const parts = paper.questions.flatMap(question => question.parts);
    expect(paper.source.answerKeyAuthored).toBe(true);
    expect(paper.source.gradingVerified).toBe(manifest.find(row => row.id === id.replace(/^hsb-/, "")).gradingVerified);
    expect(parts).toHaveLength(count);
    expect(parts.every(part => part.guidance?.trim())).toBe(true);
    expect(paper.source.editorialNotes.join(" ")).toContain("not an official CXC mark scheme");
  }
});

test("Every digitized historical Paper 2 has a teaching response, with key review tracked separately from score release", () => {
  const papers = HSB_ARCHIVE.filter(item => item.paper === 2);
  expect(papers).toHaveLength(34);
  for (const paper of papers) {
    expect(paper.source.answerKeyAuthored).toBe(true);
    expect(paper.source.gradingVerified).toBe(manifest.find(row => row.id === paper.id.replace(/^hsb-/, "")).gradingVerified);
    expect(paper.questions.flatMap(question => question.parts).every(part => part.guidance?.trim())).toBe(true);
  }
});

test("2026 Paper 1 has every digitized question and four selectable options", () => {
  expect(paper1.questions.map(q => q.number)).toEqual(Array.from({ length: 60 }, (_, i) => i + 1));
  expect(paper1.questions.reduce((sum, q) => sum + q.marks, 0)).toBe(paper1.totalMarks);
  const topics = new Set(HSB_TOPICS.map(topic => topic.id));
  for (const question of paper1.questions) {
    expect(question.options).toHaveLength(4);
    expect(question.options.every(option => typeof option === "string" && option.trim())).toBe(true);
    expect(question.prompt.trim()).toBeTruthy();
    expect(question.answerIndex).toBeGreaterThanOrEqual(0);
    expect(question.answerIndex).toBeLessThan(4);
    expect(question.explanation.length).toBeGreaterThan(40);
    expect(topics.has(question.topicId)).toBe(true);
    expect(question.sourcePage).toBeGreaterThan(1);
    expect(question.sourcePage).toBeLessThanOrEqual(13);
    expect(question.figures?.every(figure => figure?.src && figure.alt) ?? true).toBe(true);
  }
  expect(paper1.questions[6].options[2]).toBe("Iodide solution");
  expect(paper1.questions[6].explanation).toContain("iodine test");
  expect(paper1.questions[3].options[3]).toBe("Carbon dioxide");
});

test("May/June 2020 Paper 1 is fully digitized with digital comparison tables and ten checked figures", () => {
  expect(paper2020mjp1).toMatchObject({ paper: 1, year: 2020, session: "MJ", duration: 75, totalMarks: 60, allQuestions: true });
  expect(paper2020mjp1.source).toMatchObject({ transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyVerified: true, testCode: "01253010/M/CSEC 2020" });
  expect(paper2020mjp1.questions.map(question => question.number)).toEqual(Array.from({ length: 60 }, (_, index) => index + 1));
  expect(paper2020mjp1.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(60);
  expect(paper2020mjp1.questions.flatMap(question => question.figures || [])).toHaveLength(10);
  expect(paper2020mjp1.questions[8].optionsTable.rows).toHaveLength(4);
  expect(paper2020mjp1.questions[8].answerIndex).toBe(2);
  expect(paper2020mjp1.questions[30].answerIndex).toBe(2);
  expect(paper2020mjp1.questions[37].optionsTable.columns).toEqual(["Nervous control", "Hormonal control"]);
  expect(paper2020mjp1.questions[51].answerIndex).toBe(2);
});
test("January 2020 Paper 1 has 60 digitized source questions and clean reviewed figures", () => {
  expect(paper2020janp1).toMatchObject({ paper: 1, year: 2020, session: "JAN", totalMarks: 60, allQuestions: true });
  expect(paper2020janp1.source).toMatchObject({ transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyVerified: true, testCode: "01253010/J/CSEC 2020" });
  expect(paper2020janp1.questions.map(question => question.number)).toEqual(Array.from({ length: 60 }, (_, index) => index + 1));
  expect(paper2020janp1.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(60);
  expect(paper2020janp1.questions.flatMap(question => question.figures || [])).toHaveLength(10);
  expect(paper2020janp1.questions[21].sourceIntro).toContain("Solid and Liquid");
  for (const question of paper2020janp1.questions) {
    expect(question.options).toHaveLength(4);
    expect(question.options.every(option => typeof option === "string" && option.trim())).toBe(true);
    expect(question.prompt.trim()).toBeTruthy();
    expect(question.explanation.length).toBeGreaterThan(40);
    expect(question.sourcePage).toBeGreaterThan(1);
    expect(question.sourcePage).toBeLessThanOrEqual(12);
  }
});

test("archive provenance covers every supplied sitting and prevents an early course launch", () => {
  expect(manifest).toHaveLength(45);
  expect(HSB_ARCHIVE).toHaveLength(manifest.length);
  expect(new Set(HSB_ARCHIVE.map(paper => paper.id)).size).toBe(manifest.length);
  expect(new Set(manifest.map(row => row.id)).size).toBe(45);
  expect(manifest.filter(row => row.paper === 1)).toHaveLength(10);
  expect(manifest.filter(row => row.paper === 2)).toHaveLength(34);
  expect(manifest.filter(row => row.paper === 3).map(row => row.id)).toEqual(["2023-jan-p3"]);
  expect(manifest.every(row => row.gradingVerified)).toBe(true);
  for (const row of manifest) {
    expect(row.sha256).toMatch(/^[a-f0-9]{64}$/);
    expect(row.answerKeyAuthored).toBe(true);
  }
  const draftSeed = fs.readFileSync(path.resolve("supabase/migrations/20261121090000_human_social_biology_course_draft.sql"), "utf8");
  expect(draftSeed).toContain('"suppliedHistoricalPapers":45,"digitizedHistoricalPapers":45');
  for (const paper of HSB_ARCHIVE) {
    const row = manifest.find(row => `hsb-${row.id}` === paper.id);
    expect(row.transcriptionVerified).toBe(paper.source.transcriptionVerified);
    expect(row.figuresVerified).toBe(paper.source.figuresVerified);
    expect(row.filename).toBe(paper.source.filename);
    expect(row.paper).toBe(paper.paper);
    expect(row.year).toBe(paper.year);
    expect(row.digitizedQuestions).toBe(paper.questions.length);
  }
  if (manifest.some(row => !row.transcriptionVerified || !row.figuresVerified || !row.gradingVerified)) {
    expect(getSparkSubjectRegistry().find(subject => subject.id === "human-and-social-biology")).toMatchObject({ enabled: false, status: "draft" });
  }
});

test("digitized Paper 2 sittings have all compulsory parts and source-page provenance", () => {
  for (const paper of HSB_ARCHIVE.filter(item => item.paper === 2 && item.allQuestions)) {
    expect(paper.questions.map(q => q.number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(paper.questions.map(q => q.group)).toEqual([1, 1, 1, 1, 2, 2]);
    expect(paper.allQuestions).toBe(true);
    expect(paper.source.uniqueQuestionPdfPages).toHaveLength(6);
    for (const question of paper.questions) {
      expect(question.parts.reduce((sum, part) => sum + part.marks, 0)).toBe(15);
      expect(question.parts.every(part => part.prompt.trim() && part.marks > 0)).toBe(true);
    }
  }
  const paper2018 = HSB_ARCHIVE.find(item => item.id === "hsb-2018-mj-p2");
  expect(paper2018.questions.flatMap(q => q.parts)).toHaveLength(32);
  expect(paper2018.questions.flatMap(q => q.parts.flatMap(p => p.figures || []))).toHaveLength(8);
  expect(paper2018.questions.flatMap(q => q.parts.filter(p => p.responseGrid))).toHaveLength(3);
  expect(paper2018.questions[3].parts[0].responseGrid.rows[3].label).toBe("Mucus membrane");
});

test.each(HSB_ARCHIVE.filter(paper => paper.sectionRequirements).map(paper => [paper.id, paper]))("%s requires all ten short questions and exactly two 20-mark essays", (_id, paper) => {
  expect(paper.questions).toHaveLength(14);
  expect(requiredQuestionCount(paper)).toBe(12);
  expect(paper.source.uniqueQuestionPdfPages).toHaveLength(14);
  expect(paper.questions.filter(q => q.compulsory).map(q => q.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  for (const question of paper.questions) {
    expect(question.parts.reduce((sum, part) => sum + part.marks, 0)).toBe(question.compulsory ? 10 : 20);
  }
  const selected = paper.questions.filter(q => q.compulsory || [11, 14].includes(q.number));
  const choices = Object.fromEntries(selected.map(q => [q.id, q.id]));
  expect(historySelectedQuestions(paper, choices).map(q => q.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 14]);
  expect(selected.flatMap(q => q.parts).reduce((sum, part) => sum + part.marks, 0)).toBe(paper.totalMarks);
});

test("2026 source tables and shared figures remain digital and attached to both questions", () => {
  for (const [first, second] of [[9, 10], [30, 31]]) {
    expect(paper1.questions[first - 1].figures[0]).toEqual(paper1.questions[second - 1].figures[0]);
  }
  for (const number of [12, 16, 27, 37]) {
    const question = paper1.questions[number - 1];
    const table = question.optionsTable || question.tables[0];
    expect(table.rows).toHaveLength(4);
    expect(table.rows.every(row => row.length === table.columns.length + 1)).toBe(true);
  }
  const uniqueFigures = new Set(paper1.questions.flatMap(q => (q.figures || []).map(f => f.src)));
  expect(uniqueFigures.size).toBe(11);
});

test("the reviewed 2026 MCQ key scores full, wrong and unanswered attempts consistently", () => {
  const correct = Object.fromEntries(paper1.questions.map(question => [question.id, "ABCD"[question.answerIndex]]));
  const wrong = Object.fromEntries(paper1.questions.map(question => [question.id, "ABCD"[(question.answerIndex + 1) % 4]]));
  expect(historyScore(paper1, correct)).toBe(60);
  expect(historyScore(paper1, wrong)).toBe(0);
  expect(historyScore(paper1, {})).toBe(0);
  expect(historyScore(paper1, { [paper1.questions[0].id]: "B" })).toBe(1);
});

test("May/June 2025 Paper 1 is fully digitized with reviewed keys, restored stems and clean figures", () => {
  const row = manifest.find(item => item.id === "2025-mj-p1");
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2025-mj-p1");
  expect(row).toMatchObject({ transcriptionVerified: true, figuresVerified: true, gradingVerified: true, digitizedQuestions: 60, answerKeyAuthored: true });
  expect(paper.questions).toHaveLength(60);
  expect(paper.source).toMatchObject({ transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyVerified: true });
  expect(paper.questions.filter(question => question.figures?.length)).toHaveLength(14);
  expect(new Set(paper.questions.flatMap(question => question.figures || []).map(figure => figure.src)).size).toBe(14);
  expect(paper.questions.find(question => question.number === 19).tables[0].rows).toHaveLength(4);
  expect(paper.questions.find(question => question.number === 49).optionsTable.rows).toHaveLength(4);
  expect(paper.questions.find(question => question.number === 5).figures[0].src).toBe("human-and-social-biology/archive/2016-mj-p1/cell-x.png");
  expect(figures["2025-mj-p1"]).toBeDefined();
});

test("unverified historical MCQ keys are saved for review instead of shown as scores", () => {
  const verifiedPaper = HSB_ARCHIVE.find(item => item.id === "hsb-2020-jan-p1");
  const paper = { ...verifiedPaper, source: { ...verifiedPaper.source, answerKeyVerified: false, gradingVerified: false } };
  const answers = Object.fromEntries(paper.questions.map(question => [question.id, "ABCD"[question.answerIndex]]));
  expect(paper.source.gradingVerified).toBe(false);
  expect(historyScore(paper, answers)).toBeNull();
});

test("January 2015 Paper 1 verifies the SPARK key and gives full credit for three defective source items", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2015-jan-p1");
  const source = manifest.find(item => item.id === "2015-jan-p1");
  expect(paper.questions).toHaveLength(60);
  expect(paper.source).toMatchObject({ transcriptionVerified: true, figuresVerified: true, answerKeyVerified: true, gradingVerified: true });
  expect(source.gradingVerified).toBe(true);
  expect(paper.questions.filter(question => question.voided).map(question => question.number)).toEqual([2, 4, 56]);
  expect(paper.questions.filter(question => !question.voided && Number.isInteger(question.answerIndex))).toHaveLength(57);
  const correct = Object.fromEntries(paper.questions.filter(question => !question.voided).map(question => [question.id, "ABCD"[question.answerIndex]]));
  const wrong = Object.fromEntries(paper.questions.filter(question => !question.voided).map(question => [question.id, "ABCD"[(question.answerIndex + 1) % 4]]));
  expect(historyScore(paper, correct)).toBe(60);
  expect(historyScore(paper, wrong)).toBe(3);
  expect(historyScore(paper, {})).toBe(3);
});

test("May/June 2016 Paper 1 retains its short-sight diagrams and source-error scoring", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2016-mj-p1");
  const question = paper.questions.find(item => item.number === 36);
  expect(question.figures).toHaveLength(1);
  expect(question.figures[0].src).toBe("human-and-social-biology/archive/2016-mj-p1/short-sight-lenses.png");
  expect(fs.existsSync(path.join(__dirname, "../../../public", question.figures[0].src))).toBe(true);
  expect(paper.questions.filter(item => item.voided).map(item => item.number)).toEqual([22, 33, 36]);
  expect(paper.questions.filter(item => item.voided).every(item => item.voidReason.includes("Full credit is awarded"))).toBe(true);
  expect(paper.source).toMatchObject({ answerKeyVerified: true, gradingVerified: true });
  const correct = Object.fromEntries(paper.questions.filter(item => !item.voided).map(item => [item.id, "ABCD"[item.answerIndex]]));
  const wrong = Object.fromEntries(paper.questions.filter(item => !item.voided).map(item => [item.id, "ABCD"[(item.answerIndex + 1) % 4]]));
  expect(historyScore(paper, correct)).toBe(60);
  expect(historyScore(paper, wrong)).toBe(3);
  expect(historyScore(paper, {})).toBe(3);
});

test("May/June 2019 Paper 1 verifies SPARK's key and gives full credit for its ambiguous accommodation item", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2019-mj-p1");
  expect(paper.source).toMatchObject({ answerKeyVerified: true, gradingVerified: true });
  expect(paper.questions.filter(item => item.voided).map(item => item.number)).toEqual([35]);
  const correct = Object.fromEntries(paper.questions.filter(item => !item.voided).map(item => [item.id, "ABCD"[item.answerIndex]]));
  const wrong = Object.fromEntries(paper.questions.filter(item => !item.voided).map(item => [item.id, "ABCD"[(item.answerIndex + 1) % 4]]));
  expect(historyScore(paper, correct)).toBe(60);
  expect(historyScore(paper, wrong)).toBe(1);
  expect(historyScore(paper, {})).toBe(1);
});

test("May/June 2020 Paper 1 verifies SPARK's key and gives full credit for the undefined severity item", () => {
  const paper = HSB_ARCHIVE.find(item => item.id === "hsb-2020-mj-p1");
  expect(paper.source).toMatchObject({ answerKeyVerified: true, gradingVerified: true });
  expect(paper.questions.filter(item => item.voided).map(item => item.number)).toEqual([28]);
  const correct = Object.fromEntries(paper.questions.filter(item => !item.voided).map(item => [item.id, "ABCD"[item.answerIndex]]));
  const wrong = Object.fromEntries(paper.questions.filter(item => !item.voided).map(item => [item.id, "ABCD"[(item.answerIndex + 1) % 4]]));
  expect(historyScore(paper, correct)).toBe(60);
  expect(historyScore(paper, wrong)).toBe(1);
  expect(historyScore(paper, {})).toBe(1);
});

test("January 2020 Paper 1 verifies SPARK's 60-item key against the source and digital figures", () => {
  const paper = paper2020janp1;
  expect(paper.source).toMatchObject({ answerKeyVerified: true, gradingVerified: true });
  expect(paper.questions.filter(item => item.voided)).toHaveLength(0);
  const correct = Object.fromEntries(paper.questions.map(item => [item.id, "ABCD"[item.answerIndex]]));
  const wrong = Object.fromEntries(paper.questions.map(item => [item.id, "ABCD"[(item.answerIndex + 1) % 4]]));
  expect(historyScore(paper, correct)).toBe(60);
  expect(historyScore(paper, wrong)).toBe(0);
  expect(historyScore(paper, {})).toBe(0);
});

test("January 2021 Paper 1 verifies SPARK's key and gives full credit for two defective items", () => {
  const paper = paper2021janp1;
  expect(paper.source).toMatchObject({ answerKeyVerified: true, gradingVerified: true });
  expect(paper.questions.filter(item => item.voided).map(item => item.number)).toEqual([26, 46]);
  const correct = Object.fromEntries(paper.questions.filter(item => !item.voided).map(item => [item.id, "ABCD"[item.answerIndex]]));
  const wrong = Object.fromEntries(paper.questions.filter(item => !item.voided).map(item => [item.id, "ABCD"[(item.answerIndex + 1) % 4]]));
  expect(historyScore(paper, correct)).toBe(60);
  expect(historyScore(paper, wrong)).toBe(2);
  expect(historyScore(paper, {})).toBe(2);
});

test("January 2021 Paper 1 is fully digitized with source figures and digital BMI data", () => {
  expect(HSB_ARCHIVE).toContain(paper2021janp1);
  expect(paper2021janp1.questions.map(question => question.number)).toEqual(Array.from({ length: 60 }, (_, index) => index + 1));
  expect(paper2021janp1.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(60);
  expect(paper2021janp1.questions.every(question => question.options.length === 4 && question.prompt.trim())).toBe(true);
  expect(paper2021janp1.questions[5].tables[0].rows).toHaveLength(4);
  expect(paper2021janp1.questions[5].tables[0].rows.every(row => row.length === 4)).toBe(true);
  expect(new Set(paper2021janp1.questions.flatMap(question => (question.figures || []).map(figure => figure.src))).size).toBe(12);
  expect(paper2021janp1.source).toMatchObject({ transcriptionVerified: true, figuresVerified: true, answerKeyVerified: true, gradingVerified: true });
  expect(paper2021janp1.questions.every(question => HSB_TOPICS.some(topic => topic.id === question.topicId))).toBe(true);
  expect(paper2021janp1.questions[45]).toMatchObject({
    voided: true,
    voidReason: expect.stringContaining("Full credit is awarded"),
  });
  expect(paper2021janp1.questions[25]).toMatchObject({ voided: true, voidReason: expect.stringContaining("Full credit is awarded") });
  expect(historyScore(paper2021janp1, {})).toBe(2);
});

test("May/June 2019 Paper 1 has all source questions, digital tables and ten checked figure crops", () => {
  expect(HSB_ARCHIVE).toContain(paper2019p1);
  expect(paper2019p1).toMatchObject({ paper: 1, year: 2019, session: "MJ", totalMarks: 60, allQuestions: true });
  expect(paper2019p1.source).toMatchObject({ transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyVerified: true, testCode: "01253010/M/CSEC 2019" });
  expect(paper2019p1.questions.map(question => question.number)).toEqual(Array.from({ length: 60 }, (_, index) => index + 1));
  expect(paper2019p1.questions.reduce((sum, question) => sum + question.marks, 0)).toBe(60);
  const paperFigures = paper2019p1.questions.flatMap(question => question.figures || []);
  expect(paperFigures).toHaveLength(11);
  expect(new Set(paperFigures.map(figure => figure.src)).size).toBe(10);
  expect(paper2019p1.questions[14].optionsTable.rows).toHaveLength(4);
  expect(paper2019p1.questions[20].optionsTable.rows[2]).toEqual(["C", "Pulmonary artery", "Liver", "Mesenteric artery", "Kidney"]);
  expect(paper2019p1.questions[36].optionsTable.rows[2]).toEqual(["C", "Sperm duct", "Urethra", "Prostate gland", "Seminal vesicle"]);
  expect(paper2019p1.questions[34]).toMatchObject({ voided: true, voidReason: expect.stringContaining("does not specify the viewing distance") });
  expect(paper2019p1.questions.every(question => question.options.length === 4 && HSB_TOPICS.some(topic => topic.id === question.topicId))).toBe(true);
});

test("January 2023 Paper 032 has an internally reviewed SPARK-authored 40-mark guide without score approval", () => {
  const scheme = createHsb2023JanP032AuthoredScheme(paper032);
  expect(verifyHsb2023JanP032AuthoredScheme(paper032, scheme)).toMatchObject({
    valid: true,
    questionCount: 14,
    partCount: 15,
    offeredMarks: 40,
  });
  expect(scheme).toMatchObject({
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    scorePublicationApproved: false,
  });
  expect(paper032.questions.flatMap(question => question.parts).every(part => part.authoredMarkingCriteria.length === part.marks)).toBe(true);
  expect(paper032.questions[6].parts[0].authoredMarkingCriteria[0].rule).toContain("classification policy");
  expect(paper032.questions[7].parts[0].authoredMarkingCriteria.at(-1).rule).toContain("error-carried-forward");
  expect(paper032.source.gradingVerified).toBe(true);
});

test("May/June 2005 Paper 2 has a complete SPARK-authored 140-mark scheme without score approval", () => {
  const scheme = createHsb2005MjP2AuthoredScheme(paper2005p2);
  expect(verifyHsb2005MjP2AuthoredScheme(paper2005p2, scheme)).toMatchObject({
    valid: true,
    questionCount: 14,
    partCount: 61,
    offeredMarks: 140,
    availableMarks: 180,
    legalAttemptCount: 6,
  });
  expect(scheme).toMatchObject({
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    scorePublicationApproved: false,
  });
  expect(paper2005p2.source).toMatchObject({
    authoredSchemeId: "HSB-P2-2005-MJ-SPARK-AUTHORED",
    gradingVerified: true,
  });
  expect(paper2005p2.questions.flatMap(question => question.parts).every(part => part.authoredMarkingCriteria.length === part.marks)).toBe(true);
});

test("May/June 2006 Paper 2 has a complete SPARK-authored 140-mark scheme without score approval", () => {
  const scheme = createHsb2006MjP2AuthoredScheme(paper2006p2);
  expect(verifyHsb2006MjP2AuthoredScheme(paper2006p2, scheme)).toMatchObject({
    valid: true,
    questionCount: 14,
    partCount: 64,
    offeredMarks: 140,
    availableMarks: 180,
    legalAttemptCount: 6,
  });
  expect(scheme).toMatchObject({
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    scorePublicationApproved: false,
  });
  expect(paper2006p2.source).toMatchObject({
    authoredSchemeId: "HSB-P2-2006-MJ-SPARK-AUTHORED",
    gradingVerified: true,
  });
  expect(paper2006p2.questions.flatMap(question => question.parts).every(part => part.authoredMarkingCriteria.length === part.marks)).toBe(true);
});

test("January 2007 Paper 2 has a complete SPARK-authored 140-mark scheme without score approval", () => {
  const scheme = createHsb2007JanP2AuthoredScheme(paper2007janp2);
  expect(verifyHsb2007JanP2AuthoredScheme(paper2007janp2, scheme)).toMatchObject({
    valid: true,
    questionCount: 14,
    partCount: 56,
    offeredMarks: 140,
    availableMarks: 180,
    legalAttemptCount: 6,
  });
  expect(scheme).toMatchObject({
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    scorePublicationApproved: false,
  });
  expect(paper2007janp2.source).toMatchObject({
    authoredSchemeId: "HSB-P2-2007-JAN-SPARK-AUTHORED",
    gradingVerified: true,
  });
  expect(paper2007janp2.questions.flatMap(question => question.parts).every(part => part.authoredMarkingCriteria.length === part.marks)).toBe(true);
});

test("May/June 2007 Paper 2 has a source-pinned SPARK-authored guide without score approval", () => {
  const scheme = createHsb2007MjP2AuthoredScheme(paper2007mjp2);
  expect(verifyHsb2007MjP2AuthoredScheme(paper2007mjp2, scheme)).toMatchObject({
    valid: true,
    questionCount: 14,
    partCount: 61,
    offeredMarks: 140,
    availableMarks: 180,
    legalAttemptCount: 6,
  });
  expect(scheme).toMatchObject({
    origin: "SPARK-internally-authored-not-official-CXC",
    suppliedCxcExaminerScheme: false,
    scorePublicationApproved: false,
  });
  expect(paper2007mjp2.source).toMatchObject({
    authoredSchemeId: "HSB-P2-2007-MJ-SPARK-AUTHORED",
    gradingVerified: true,
  });
  expect(paper2007mjp2.questions.flatMap(question => question.parts).every(part => part.authoredMarkingCriteria.reduce((sum, criterion) => sum + criterion.marks, 0) === part.marks)).toBe(true);
});

test("2026 Paper 2 retains the printed structure and internally reviewed key without scan duplicates", () => {
  expect(paper2.questions.map(q => q.number)).toEqual([1, 2, 3, 4, 5, 6]);
  expect(paper2.questions.map(q => q.group)).toEqual([1, 1, 1, 1, 2, 2]);
  expect(paper2.questions.flatMap(q => q.parts)).toHaveLength(37);
  for (const question of paper2.questions) {
    expect(question.parts.reduce((sum, part) => sum + part.marks, 0)).toBe(15);
  }
  expect(paper2.source.omittedDuplicatePdfPages).toEqual([14, 15, 16]);
  expect(paper2.questions[5].parts.find(p => p.label === "(b)(i)").marks).toBe(6);
  expect(paper2.source).toMatchObject({ answerKeyAuthored: true, gradingVerified: true });
});
