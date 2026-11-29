import figures from "./hsbArchiveFigures.json";
import { HSB_2023_JAN_P032_MARKING_CRITERIA } from "./hsbArchive2023Paper032AuthoredScheme";

const sitting = "2023-jan-p3";
const totalsGrid = {
  caption: "Table 2: Table showing broad categories of garbage collected",
  rowHeading: "Category of Garbage", columns: ["Number of Items"],
  rows: ["Recyclables", "Organic/biodegradable matter", "Plastic", "Styrofoam", "Other"].map(label => ({ label, cells: [null] })),
};
const previousTotals = {
  id: `hsb-${sitting}-q7-p1`,
  grid: { ...totalsGrid, caption: "Your totals from Question 7" },
};
const sourceTable = {
  caption: "Table 1: Table showing the number and types of garbage collected",
  rowHeading: "Type of Garbage", columns: ["Number of Items"],
  rows: [
    ["Plastic utensils (forks, spoons, knives)", "34"],
    ["Styrofoam food containers", "18"],
    ["Cigarette butts", "16"],
    ["PET (soft drink, water) bottles", "15"],
    ["Plastic straws", "12"],
    ["Aluminium cans", "12"],
    ["Food scraps", "8"],
    ["Plastic bags", "7"],
    ["Coconut shells", "5"],
    ["Metal bottle caps", "4"],
    ["Broken glass", "3"],
    ["Rubber slippers", "2"],
    ["Clothing (synthetic)", "1"],
    ["Used diapers", "1"],
  ],
};
const questions = [
  { parts: [["", "Write a suitable statement of the problem.", 2]] },
  { parts: [["", "State the aim of the investigation.", 2]] },
  { parts: [["", "State TWO methods that the EC members used to gather data for their research.", 2]] },
  { parts: [["", "Suggest FOUR questions the EC members may have asked the environmental officer in the collection of their data.", 4]] },
  { parts: [["", "State TWO precautions the EC members may have taken to protect themselves during the beach clean-up. Give ONE reason for EACH precaution stated.", 4]] },
  { parts: [["", "Suggest ONE way in which the EC members could have improved their data collection.", 1]] },
  {
    prompt: "The EC members recorded the number of the types of garbage collected from the beach in Table 1.",
    tables: [sourceTable],
    parts: [["", "The EC members placed the types of garbage collected into FIVE broad categories as shown in Table 2. Use the data in Table 1 to complete Column 2 of Table 2 by inserting the total number of EACH category of garbage.", 5, { responseGrid: totalsGrid }]],
  },
  { parts: [["", "On the grid provided on page 7, use a scale of 2 cm to represent 10 items to draw a bar chart to show the information in Table 2. Include a suitable title for your graph.", 5, {
    drawing: true, background: figures[sitting]["graph-grid"], responseReference: previousTotals,
    drawingLabel: "Bar chart drawing area for Question 8",
    drawingInstructions: "Draw with a mouse or touch. Two large grid squares represent 10 items. Enter your title below; you can also describe your axes, scale and bars in the graph notes.",
    responseLabels: ["Title", "Graph notes"],
  }]] },
  { parts: [["", "State ONE other way in which the data could have been presented.", 1]] },
  { prompt: "From your graph, identify", parts: [
    ["(a)", "the MOST common category of garbage found on the beach", 1, { responseReference: previousTotals }],
    ["(b)", "the LEAST common category of garbage found on the beach.", 1],
  ] },
  { parts: [["", "State THREE reasons why the category of garbage identified as most common in 10 (a) should be of concern.", 3, { responseReference: previousTotals }]] },
  { parts: [["", "Suggest TWO social and TWO economic effects of beach pollution.", 4, { responseLabels: ["Social effect 1", "Social effect 2", "Economic effect 1", "Economic effect 2"] }]] },
  { parts: [["", "Recommend FOUR ways in which the amount of garbage on beaches can be reduced.", 4]] },
  { parts: [["", "State ONE conclusion that can be drawn from the research.", 1]] },
];

// SPARK-authored teaching guidance for the supplied source. The overlapping
// recyclable/plastic categories need a stated classification policy, so this
// guidance supports review but does not enable automated written scoring.
const answerGuidance = [
  ["Award for a focused problem about the types or amount of garbage on the beach, with the place/group or investigation context clear."],
  ["The aim is to investigate the types and/or amounts of garbage found on the beach. Accept an equivalent purpose that matches the case study."],
  ["Accept two methods actually used: direct observation/classification/counting, photographs, interviewing the environmental officer, or online research. Award one per distinct method."],
  ["Award one mark for each relevant open question the club could ask, such as effects on health/wildlife, common sources, local disposal practices, regulations, or ways to reduce beach litter. Questions must seek information from the officer."],
  ["Accept two practical precautions, each paired with a valid reason: gloves to reduce contact with sharp/contaminated waste; closed shoes to protect feet; tongs to avoid direct handling; handwashing to remove contamination. Do not require these exact examples."],
  ["A sound improvement is to use random or systematic sampling at several marked beach sections, repeat the count on multiple dates/tides, or use a consistent category/counting protocol. Explain how the change improves representativeness or reliability."],
  ["Classification policy: Recyclables = aluminium cans (12) + metal bottle caps (4) + broken glass (3) = 19; organic/biodegradable = food scraps (8) + coconut shells (5) = 13; plastic = utensils (34) + PET bottles (15) + straws (12) + bags (7) = 68; Styrofoam = 18; other = cigarette butts (16) + rubber slippers (2) + synthetic clothing (1) + diapers (1) = 20. Because labels overlap, accept another internally consistent classification if the learner states it clearly."],
  ["Use the learner's completed category totals. For full credit the chart needs a suitable title, labelled categories and number axis, a consistent scale where 2 cm represents 10 items, and bars drawn to the learner's totals. Allow error-carried-forward from Question 7; do not fill in the correct totals on the learner's graph."],
  ["Accept another clear presentation suited to category counts, such as a pictogram, data table, or a pie chart with appropriate proportions and a key."],
  [
    "Using the stated classification policy, Plastic is most common (68 items). Allow error-carried-forward if the learner uses their own completed totals consistently.",
    "Using the stated classification policy, Organic/biodegradable matter is least common (13 items). Allow error-carried-forward from the learner's table.",
  ],
  ["Award three distinct concerns, such as ingestion/entanglement harming wildlife, plastics persisting and fragmenting into microplastics, blocked drains or waterways, unsafe/sharp litter, or damage to beach quality and habitats. Avoid unsupported claims about a specific measured impact."],
  ["Accept two distinct social effects (for example reduced safe/recreational beach use, health or injury risk, community nuisance) and two economic effects (for example reduced tourism income, cleanup costs, lost fishing income, damage to local businesses). Responses must identify the effect, not just repeat ‘pollution’."],
  ["Accept four distinct, workable measures such as convenient separated bins, regular collection, public education, deposit-return/recycling programmes, restrictions on disposable items, enforcement against dumping, business take-back schemes, or organised clean-ups. Credit measures that address prevention or collection."],
  ["A supported conclusion from these data is that plastic was the largest category under the stated classification and organic/biodegradable matter the smallest. Accept another conclusion directly supported by the table/research; do not infer a cause the investigation did not test."],
];

for (const [questionIndex, question] of questions.entries()) {
  for (const [partIndex, part] of question.parts.entries()) {
    part[3] = { ...(part[3] || {}), guidance: answerGuidance[questionIndex][partIndex] };
  }
}

export default {
  id: `hsb-${sitting}`, paper: 3, year: 2023, session: "JAN", title: "January 2023 · Paper 032",
  duration: 75, totalMarks: 40, allQuestions: true,
  instructions: "The following case study contains information for a research project. Read the case and answer the questions that follow each section. Answer all fourteen questions.",
  context: {
    title: "Case study and source data",
    prompt: "Jan is a member of her school’s environmental club (EC). The popular beaches on the island are heavily polluted and so, once a month, the EC members organize a beach clean-up. At the last clean-up, rather than randomly placing the garbage in bags as customary, the members sorted the garbage by type. Before bagging the sorted garbage, they took pictures and counted the items of each type. When they returned to the school, they recorded their observations in a table. The club members decided to find out more about beach pollution. Later that week, they telephoned an officer from one of the island’s environmental agencies to discuss the pollution seen on the beach. They also conducted research online to determine the best way to reduce the amount of solid waste that was ending up on their island’s beaches.",
    tables: [sourceTable],
  },
  source: {
    filename: "CSEC Human and Social Biology P1 2023 JAN.pdf", testCode: "01253032", coverPdfPage: 3,
    uniqueQuestionPdfPages: [[4], [4], [5], [5], [5], [5], [6], [6, 7], [8], [8], [8], [9], [10], [10]],
    transcriptionVerified: true, figuresVerified: true, answerKeyAuthored: true, gradingVerified: true,
    editorialNotes: [
      "The supplied filename says P1, but the cover and test code identify Paper 032. Preserve the original filename in provenance and place this sitting in the Paper 032 library.",
      "Table 1 contains 138 items. Clothing (synthetic) and Used diapers each have one item, not seven; both values were checked against the scanned page.",
      "SPARK's classification policy groups the five Table 2 categories without double-counting and yields 19 recyclables, 13 organic/biodegradable items, 68 plastic items, 18 Styrofoam items and 20 other items (138 total). The scanned source does not define the overlapping categories, so a consistent alternative classification is accepted.",
      "The graph grid is cropped from PDF page 7. Its printed centimetres scale with the screen; the digital drawing instructions use large grid squares to preserve the intended scale.",
      "Internal review compared the SPARK-authored criteria with all fourteen source questions, all fifteen response parts and their printed mark allocations (40 total). The review checked the data totals, graph scale, error-carried-forward handling and open-response criteria. This is not an official CXC mark scheme; automated score publication remains disabled until the Paper 032 V2 rubric is separately calibrated and released.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1,
    parts: parts.map(([label, prompt, marks, response], partIndex) => {
      const id = `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`;
      const criteria = HSB_2023_JAN_P032_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || [];
      return {
        id, label, prompt, marks, ...response,
        authoredMarkingCriteria: criteria.map(rule => ({ marks: 1, rule, authoredBySpark: true, sourceSchemeVerified: false })),
      };
    }),
  })),
};
