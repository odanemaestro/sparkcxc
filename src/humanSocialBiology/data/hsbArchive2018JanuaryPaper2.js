import figures from "./hsbArchiveFigures.json";
import { HSB_2018_JAN_P2_MARKING_CRITERIA } from "./hsbArchive2018JanuaryPaper2AuthoredScheme";

const sitting = "2018-jan-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)(i)", "A balanced diet assists in reducing the incidence of diseases.\n\nDefine the term ‘balanced diet’.", 2],
    ["(a)(ii)", "State TWO nutrients, other than water, that must be included in the diet for it to be balanced.", 2],
    ["(b)", "Water can be used as a solvent. State ONE other function of water.", 1],
    ["(c)", "Constipation often occurs as a result of an insufficient intake of water in one's diet. Name ONE other important component of the diet that is necessary to prevent constipation.", 1],
    ["(d)(i)", "Table 1 shows the body mass (in kg) and height (in m) of four males.\n\nCalculate the body mass index (BMI) of EACH male and state the category to which EACH individual belongs. The first row has been done for you. Write your response in Table 1 and show your working in the space below.", 3, {
      responseGrid: { caption: "TABLE 1: BODY MASS AND HEIGHT OF FOUR MALES", rowHeading: "Person", columns: ["Body Mass (kg)", "Height (m)", "Body Mass Index (BMI)", "Category"], workingLabel: "Show your working", rows: [
        { label: "Roger", cells: ["65", "1.55", "27.1", "Overweight"] },
        { label: "John", cells: ["80", "1.80", null, null] },
        { label: "Peter", cells: ["200", "1.90", null, null] },
        { label: "Stephen", cells: ["45", "1.62", null, null] },
      ] },
    }],
    ["(d)(ii)", "Which of the four males would be MOST at risk for developing cardiovascular diseases?", 1],
    ["(d)(iii)", "Which male, though not obese, would be considered unhealthy?", 1],
    ["(e)(i)", "The following graphs show data from a national health and nutrition examination survey. Figure 1 shows the weight data for boys and girls, while Figure 2 shows data for the same boys and girls, as men and women, ten years later.\n\nSuggest TWO reasons why more boys than girls were obese.", 2, { figures: [art["weight-graphs"]] }],
    ["(e)(ii)", "Suggest TWO reasons why as the boys and girls aged, a greater percentage of women than men showed extreme obesity.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Breathing is necessary for life as it brings oxygen into the body and takes carbon dioxide out of the body.\n\nDefine the term ‘vital capacity’.", 2],
    ["(a)(ii)", "Name the instrument used to measure vital capacity.", 1],
    ["(b)", "List THREE factors which increase the rate and depth of breathing.", 3],
    ["(c)(i)", "Drug abuse is a serious problem among young people in the Caribbean. Drugs are chemicals which change the manner in which the body functions. Some drugs can be classified as depressants while others are referred to as stimulants.\n\nExplain the difference between a depressant and a stimulant, and give ONE example of EACH.", 4],
    ["(c)(ii)", "At school, Suresh is tempted to try marijuana because his friends tell him that it can help him to get better grades. He is fearful because his teacher told his class that people can become dependent on drugs. Explain to Suresh the difference between physical and psychological dependence on drugs.", 2],
    ["(c)(iii)", "Suggest THREE reasons why young people may start taking drugs.", 3],
  ] },
  { prompt: "Figure 3 shows the cross-section of a human eye.", figures: [art.eye], parts: [
    ["(a)", "Identify EACH of the structures labelled\n\n(i) A\n(ii) C\n(iii) G", 3, { responseLabels: ["(i) A", "(ii) C", "(iii) G"] }],
    ["(b)", "Which letter represents the structure that\n\n(i) converts light energy to nerve impulses\n(ii) refracts light and helps the eyeball keep its shape\n(iii) supports the lens?", 3, { responseLabels: ["(i)", "(ii)", "(iii)"] }],
    ["(c)(i)", "Nigel was previously able to read the newspaper by holding it about 20 cm away from his eyes. Now that he is 55 years old, he must hold the paper 60 cm away from his eyes in order to read it.\n\nName the condition Nigel has developed and state the cause of the condition.", 3],
    ["(c)(ii)", "What type of lens should be used to correct the problem?", 1],
    ["(d)", "Nigel’s wife is also having vision problems. She was diagnosed with hypertension five years ago. Suggest a possible eye disease that she may have developed and how it may be treated.", 2],
    ["(e)", "Lee’s best friend told her that “our eyes really see things upside down”. Lee is confused by this statement because she sees everything right side up. Is Lee’s friend telling the truth? Explain your response.", 3],
  ] },
  { parts: [
    ["(a)(i)", "List THREE aspects of antenatal care that the doctor should monitor during a woman’s pregnancy.", 3],
    ["(a)(ii)", "State THREE reasons why mothers should breastfeed their babies.", 3],
    ["(b)(i)", "Three women attend a family planning clinic. Mandy is newly married and does not want to have children right away. Susan has four children and does not want any more. Helen’s religious views prohibit her from using artificial contraception. Advise EACH woman on her BEST option for contraception, giving an explanation for EACH option.", 6, { responseLabels: ["Mandy", "Susan", "Helen"] }],
    ["(b)(ii)", "Vernon and Phyllis have a casual sexual relationship. Phyllis insists that Vernon use a condom during sexual intercourse. Suggest TWO benefits and ONE limitation of using condoms.", 3, { responseLabels: ["Benefits", "Limitation"] }],
  ] },
  { parts: [
    ["(a)", "Obesity is linked to many diseases, such as diabetes mellitus, in the Caribbean.\n\nList THREE other diseases that are associated with obesity, and THREE steps one can take to treat obesity.", 6, { responseLabels: ["Diseases associated with obesity", "Steps to treat obesity"] }],
    ["(b)(i)", "Cindy was diagnosed with Type II diabetes mellitus. Explain TWO differences between Type I and Type II diabetes.", 4],
    ["(b)(ii)", "Outline FIVE effects of uncontrolled diabetes.", 5],
  ] },
  { prompt: "After severe flooding, the residents of a village are advised not to drink the water until the water authority says that it is safe to do so. This action is necessary because while some bacteria are not harmful to humans, others can cause serious harm.", parts: [
    ["(a)", "Describe how a sample of water is tested for bacteria in a school laboratory, and state TWO ways in which the floodwater could be purified at home.", 6, { responseLabels: ["Test for Bacteria", "Ways of purifying water at home"] }],
    ["(b)", "For a Human and Social Biology project, your class decides to investigate what happens to the garbage generated from the school fair. You and your classmates track the movement of the garbage from your school to the landfill.\n\nDiscuss the disposal of garbage from collection at your school to its arrival at the landfill. In your discussion, include an explanation of the operations at the landfill.", 9],
  ] },
];

// Paraphrased post-exam feedback from CXC's January 2018 examiner report.
// This teaches the tested ideas; it is not a criterion-by-criterion mark scheme.
const examinerGuidance = [
  [
    "A balanced diet supplies all essential nutrients, fibre and water in suitable proportions for a person's needs and activity.",
    "Name two nutrients such as carbohydrates, protein, fats, vitamins or minerals.",
    "Water also transports dissolved substances, supports chemical reactions, helps regulate temperature or lubricates joints.",
    "Fibre (roughage) adds bulk to faeces and supports movement through the gut. Naming vegetables alone does not name the dietary component.",
    "Calculate BMI as mass in kilograms divided by height in metres squared, then apply the categories supplied or taught for this paper. Show working and round consistently. BMI is a screening measure, not a diagnosis or complete health assessment.",
    "Peter has the highest BMI from the supplied figures and falls in the paper's obese category. This is a comparison using the exercise's BMI measure, not a diagnosis or complete cardiovascular risk assessment.",
    "Stephen's BMI falls in the paper's underweight category, so he is unhealthy by the exercise's classification without being obese. BMI alone is not a full health assessment.",
    "Use the chart to suggest hypotheses such as differences in activity, diet or social patterns. These are possible explanations, not causes established by the graph.",
    "The graph supports possible explanations such as differences in activity, diet, pregnancy or social patterns. Present these as hypotheses; the chart does not establish why the groups changed.",
  ],
  [
    "Vital capacity is the greatest volume of air a person can force out after taking the deepest possible breath in.",
    "A spirometer measures vital capacity.",
    "Factors include exercise, anxiety, fear, obesity, smoking or moving to high altitude. Give three distinct factors.",
    "A depressant slows activity in the central nervous system; a stimulant increases alertness or wakefulness. Give an example of each and explain the contrast.",
    "Physical dependence involves bodily adaptation and withdrawal symptoms when a drug is stopped; psychological dependence involves craving or feeling that the drug is needed. They are related but not interchangeable.",
    "Possible reasons include curiosity, peer pressure, stress, boredom, depression, rebellion or modelling behaviour seen at home. Give three distinct reasons.",
  ],
  [
    "Use the labelled eye figure to name A, C and G. Check each structure against its location and role in the diagram.",
    "Match the functions to the labelled parts: rods and cones in the retina convert light to nerve impulses; the vitreous humour refracts light and helps maintain eye shape; suspensory ligaments support the lens.",
    "Nigel most likely has presbyopia: with age, the lens becomes less flexible and accommodation for near objects becomes more difficult. Do not confuse this with hyperopia due to eye shape.",
    "A convex (converging) lens helps correct difficulty focusing on near objects.",
    "The report accepts glaucoma and treatment such as eye drops or surgery. Hypertension can also damage retinal blood vessels; state a possible condition carefully and recommend professional assessment rather than implying the history proves a diagnosis.",
    "Yes. The lens forms an inverted image on the retina; the brain processes that signal so a person perceives the scene upright.",
  ],
  [
    "Antenatal care can monitor the mother's blood pressure, weight, urine, blood tests and the baby's growth and position. Give three suitable checks.",
    "Benefits can include nutrients and antibodies for the baby, reduced infection risk, convenient feeding and health benefits for the mother. Give three distinct reasons without judging families who cannot or choose not to breastfeed.",
    "Match each recommendation to the person's stated needs and explain it. For Helen, use an option consistent with her beliefs; the report says withdrawal is not acceptable in this scenario. Avoid assuming that having four children means sterilisation is required.",
    "Benefits include reducing pregnancy risk and reducing transmission of many sexually transmitted infections. A limitation is that condoms can break, slip or be used incorrectly; they do not eliminate risk.",
  ],
  [
    "Other obesity-associated conditions include Type 2 diabetes, hypertension, cardiovascular disease and some joint problems. Treatment can include sustainable dietary changes, regular activity and professional support. Avoid presenting weight as a moral failing.",
    "Compare mechanisms accurately: Type 1 involves little or no insulin production, often because pancreatic beta cells are destroyed; Type 2 involves insulin resistance and may later include reduced insulin production. Do not define them only by age or say Type 2 never needs insulin.",
    "Possible effects include raised blood glucose, glucose in urine, increased thirst and urination, fatigue, poor wound healing, blurred vision, infections and long-term damage to eyes, kidneys, nerves or blood vessels. Give five distinct effects.",
  ],
  [
    "In supervised school conditions, describe aseptic sampling and inoculation onto suitable nutrient medium, sealing and controlled incubation, then observing growth without opening the plate. Include a suitable control if asked. Unknown environmental cultures should not be handled unsupervised. At home, boiling or correct chlorination can reduce microbes; neither makes chemically contaminated water safe.",
    "Describe the waste journey in order: school collection and sorting where available, covered transport to an approved landfill, controlled placement, compaction and covering. Include site controls such as drainage, leachate management, gas collection and monitoring where relevant. Explain what each operation achieves rather than listing only a few steps.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2018, session: "JAN", title: "January 2018 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Each question is worth 15 marks. Use the figures and table where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2018 JAN.pdf",
    uniqueQuestionPdfPages: [[2, 3, 4], [5, 6, 7], [8, 9], [10, 11], [12, 13], [14, 15]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2018-JAN-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "17fbed773b79e90dd7f1a8a8f92e13a51cb233ae21e985e125a66bb7f69bf425",
    scientificReviewSources: [
      { url: "https://www.who.int/news-room/questions-and-answers/item/diabetes", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "5", note: "Type 1 and type 2 diabetes mechanisms, symptoms, complications and ongoing management." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/how-do-i-protect-my-health-in-a-flood/", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "6(a)", note: "Floodwater can be contaminated; boiling or chlorination reduces microbial risk but does not establish chemical safety." },
      { url: "https://www.who.int/news-room/fact-sheets/detail/infant-and-young-child-feeding/", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "4(a)(ii)", note: "Breastfeeding benefits should be explained in a supportive way, without shaming families who cannot or choose not to breastfeed." },
      { url: "https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/glaucoma/glaucoma-and-eye-pressure", publisher: "National Eye Institute", reviewed: "2026-11-28", appliesTo: "3(d)", note: "Eye pressure is a risk factor, not by itself a glaucoma diagnosis; professional eye assessment is needed." },
      { url: "https://www.who.int/publications/i/item/9789240104204", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "4(b)(i)", note: "Family-planning and reproductive-health decisions should be evidence-based and respect context and individual choice." },
    ],
    editorialNotes: [
      "All question pages were visually reviewed. PDF page 16 is extra answer space. The source BMI table preserves the supplied Roger example, 27.1 and Overweight; the other BMI/category cells remain blank and editable, with a separate saved working response.",
      "Figures 1 and 2 share a figure-only crop retaining percentages, patterns and legends. Figure 3 retains all eye labels A–H. Captions and question text are digital.",
      "Question 1(d) uses simplified BMI categories. Feedback must distinguish this screening measure from diagnosis or a complete assessment of health; the question supplies no ages or other cardiovascular risk factors. Avoid stigmatising the people in the table.",
      "Question 1(e)'s graphs support comparison, not causal claims about sex or gender. Proposed reasons are hypotheses, not findings established by the chart, and the source's claimed ten-year follow-up is not independently established by the image.",
      "Question 2's character reports a claim about marijuana; the paper does not establish improved grades. Feedback must distinguish physical dependence, psychological dependence and addiction without treating them as interchangeable.",
      "Question 3(c) describes age-related loss of near accommodation. Question 3(d) must not confuse systemic hypertension with raised intraocular pressure or diagnose an eye disease from that history alone. Grading should accept an appropriate qualified explanation with professional assessment rather than demanding that all hypertension causes glaucoma.",
      "Question 4 preserves the source's historical breastfeeding and family-planning wording. Reviewed feedback should explain benefits without shaming families, recognise individual needs and informed choice, and avoid assuming sterilisation is required merely because someone has four children.",
      "Question 5 must distinguish Type 1 and Type 2 mechanisms without claiming that Type 1 only occurs in children or Type 2 never requires insulin. Question 6 is an examination description: review safe supervised testing and do not imply boiling removes chemical contamination or that all floodwater is suitable for home treatment.",
      "CXC's January 2018 examiner report was reviewed for post-exam learning feedback. The paraphrased guidance is not a mark scheme and does not verify this sitting's written grading.",
      "SPARK-authored teaching guidance is available for all response parts, informed by the examiner report and source review. It is not an official CXC marking scheme; automated written scoring remains disabled pending calibration.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks,
      guidance: examinerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2018_JAN_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1, rule, authoredBySpark: true, sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
