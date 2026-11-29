import figures from "./hsbArchiveFigures.json";
import sourceQuestions from "./hsbArchive2025Paper1Source.json";
import reviews from "./hsbArchive2025Paper1Review";

const art = figures["2025-mj-p1"];

export default {
  id: "hsb-2025-mj-p1",
  paper: 1,
  year: 2025,
  session: "MJ",
  title: "May/June 2025 · Paper 1",
  duration: 75,
  totalMarks: 60,
  allQuestions: true,
  source: {
    filename: "CSEC Human and Social Biology P1 2025 MJ.pdf",
    testCode: "01253010/M/CSEC 2025",
    coverPdfPage: 1,
    uniqueQuestionPdfPages: Array.from({ length: 12 }, (_, index) => index + 2),
    transcriptionVerified: true,
    figuresVerified: true,
    answerKeyVerified: true,
    gradingVerified: true,
    answerKeySource: "SPARK-authored answers and explanations, reviewed against the supplied scan, corroborating transcript, figures and syllabus; not an official CXC key",
    referenceChecks: [
      {
        url: "https://caribbeans.ai/csec-past-papers/human-and-social-biology/paper-1-2025-mj",
        checkedOn: "2026-11-21",
        use: "Corroborated the complete wording where the supplied scan clips the ends of questions 4, 6 and 7, and checked the recovered text transcription.",
      },
    ],
    notes: [
      "All 60 question stems and choices were checked against the supplied scan. The cut-off endings of questions 4, 6 and 7 were restored from a corroborating complete transcription. Question 23's cut-off word and option were restored as ‘transported’ and ‘then’ from that same transcript.",
      "The question 5 cell figure is the complete matching diagram from SPARK's reviewed 2016 May/June Paper 1. The label X points to rough endoplasmic reticulum. The other 13 figures were tightly cropped from the supplied 2025 scan; wording, diagrams, tables and answer choices are digital except for the figures themselves.",
      "The 60 SPARK-authored answer selections and explanations received internal item-by-item review. Feedback qualifies the source's simplified claims about antibiotics and CPR. This is not an official CXC answer key.",
    ],
  },
  questions: sourceQuestions.map(row => {
    const review = reviews.find(item => item.number === row.number);
    const { figure, ...question } = row;
    return {
      ...question,
      id: `hsb-2025-mj-p1-q${row.number}`,
      marks: 1,
      topicId: review.topicId,
      answerIndex: review.answerIndex,
      explanation: review.explanation,
      reviewNote: review.explanation,
      ...(figure ? { figures: [art[figure]] } : {}),
    };
  }),
};
