import questions from "./hsbArchive2016Paper1Data.json";

export default {
  id: "hsb-2016-mj-p1",
  paper: 1,
  year: 2016,
  session: "MJ",
  title: "May/June 2016 · Paper 1",
  duration: 75,
  totalMarks: 60,
  allQuestions: true,
  source: {
    filename: "CSEC HSB P1 2016 MJ.pdf",
    testCode: "01253010",
    actualSession: "May/June 2016",
    transcriptionVerified: true,
    figuresVerified: true,
    gradingVerified: true,
    answerKeyVerified: true,
    answerKeySource: "SPARK-authored key, reviewed against the source paper, figures, syllabus and subject references; not an official CXC key",
    uniqueQuestionPdfPages: Array.from({ length: 13 }, (_, index) => index + 1),
    notes: [
      "All 60 question stems and choices were transcribed from the supplied scan and compared with the printed pages. Nineteen diagram and graph crops preserve the complete source figures without adjacent question text.",
      "All 60 selections and explanations received SPARK item-by-item content review. Questions 22, 33 and 36 have documented source-answer defects and receive full credit. The key is internally reviewed and is not represented as an official CXC key."
    ]
  },
  questions
};
