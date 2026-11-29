import figures from "./hsbArchiveFigures.json";
import { HSB_2017_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2017Paper2AuthoredScheme";

const sitting = "2017-mj-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)(i)", "Rebecca carries out the following food tests on a sample of food in the laboratory and obtains the results shown in Table 1.\n\nBased on the data in Table 1, suggest the macronutrients which are present in the food sample and the macronutrient which is absent.", 3, {
      table: { caption: "TABLE 1: RESULTS OF TESTS ON FOOD SAMPLE", rowHeading: "Iodine Test", columns: ["Biuret Test", "Spot Test"], rows: [["Positive", "Negative", "Positive"]] }, responseLabels: ["Present", "Absent"],
    }],
    ["(a)(ii)", "Circle, from the choices below, the food that is MOST likely Rebecca’s test sample.\n\nMango\nFried chicken\nFrench fries\nBeef patties", 1],
    ["(b)(i)", "Define the term ‘balanced diet’.", 2],
    ["(b)(ii)", "Discuss how a balanced diet would differ for EACH of the following groups:\n\n• A pregnant woman versus a nonpregnant woman of the same age\n• A young person versus an older person", 4, { responseLabels: ["Pregnant versus nonpregnant woman", "Young person versus older person"] }],
    ["(c)(i)", "Reza is taking 500 mg of vitamin A daily to treat his poor eyesight. His friend says that all he needs is 90 mg a day and therefore he is wasting his money. What would MOST likely happen with the excess vitamin A?", 1],
    ["(c)(ii)", "Name a disease which is MOST likely to develop from a deficiency of EACH of the following:\n\nVitamin C\nIron\nVitamin D", 3, { responseLabels: ["Vitamin C", "Iron", "Vitamin D"] }],
    ["(d)", "State ONE reason why fibre is an important part of the diet.", 1],
  ] },
  { prompt: "Figure 1 shows a diagram of the human heart.", figures: [art.heart], parts: [
    ["(a)(i)", "Identify the parts labelled X and Y.", 2, { responseLabels: ["X", "Y"] }],
    ["(a)(ii)", "State ONE function of the part labelled X.", 1],
    ["(b)", "Complete the following table for A, B and C.", 3, {
      table: { rowHeading: "Blood Cell", columns: ["Shape", "Function"], rows: [["A __________", "Biconcave disc; lacks a nucleus", "Transports oxygen and carbon dioxide"], ["White blood cell", "Has an irregular shape; contains a nucleus", "B __________"], ["Platelets", "C __________", "Clotting of blood"]] }, responseLabels: ["A", "B", "C"],
    }],
    ["(c)", "Charlotte and George, both nine years old, love to play. Charlotte notices that after a few hours of playing, George complains of feeling tired. George is taken to the doctor and diagnosed with sickle-cell anaemia.\n\nExplain why having sickle-cell anaemia would cause George to feel tired.", 4],
    ["(d)(i)", "The major component of blood is called plasma which contains nutrients and other components.\n\nExplain the difference between plasma and serum.", 2],
    ["(d)(ii)", "Explain the relationship between plasma and tissue fluid.", 3],
  ] },
  { prompt: "Figure 2 shows a diagram of the muscles, bones and joints of the upper arm.", figures: [art["upper-arm"]], parts: [
    ["(a)(i)", "Which letter identifies the triceps muscle?", 1],
    ["(a)(ii)", "Which letters indicate the origin and insertion of the triceps muscle?", 2, { responseLabels: ["Origin", "Insertion"] }],
    ["(a)(iii)", "Identify the type of joint labelled D.", 1],
    ["(a)(iv)", "State the type of movement that joint D allows.", 1],
    ["(b)(i)", "Diana’s personal trainer asks her to complete 20 biceps curls. This exercise requires her to flex and extend her arm. Discuss how the biceps and triceps muscles work together to achieve this task.", 4],
    ["(b)(ii)", "Diana is exercising to tone her muscles. State what is meant by ‘muscle tone’ and suggest how it could benefit Diana’s joints.", 2, { responseLabels: ["Muscle tone", "Benefit"] }],
    ["(c)(i)", "Diana needs to lift a 50-kg weight. Her trainer instructs her to maintain proper posture.\n\nAdvise Diana on the correct way to lift heavy objects.", 3],
    ["(c)(ii)", "Suggest what could happen if Diana does NOT maintain proper posture.", 1],
  ] },
  { prompt: "Homeostasis is necessary for the proper functioning of the body. It includes a negative and a positive feedback mechanism.", parts: [
    ["(a)", "Define the term ‘homeostasis’.", 2],
    ["(b)", "Name TWO organs in the body that are involved in homeostasis and state ONE product that EACH organ excretes. Write your answers in the following table.", 4, {
      table: { rowHeading: "Organ", columns: ["Excretory Product"], rows: [["__________", "__________"], ["__________", "__________"]] }, responseLabels: ["First organ and excretory product", "Second organ and excretory product"],
    }],
    ["(c)(i)", "Kenrick has his first meal of the day at 7:00 a.m. It consists of toast with peanut butter, a glass of juice and some fruit. He works through the day and does not eat again until 4:00 p.m.\n\nAfter digestion of the toast, glucose enters his bloodstream. Explain the role of hormones in causing the glucose to enter the cells of Kenrick’s body.", 2],
    ["(c)(ii)", "Around 4:00 p.m., Kenrick begins to feel listless and suspects that it is as a result of not eating. Upon checking his blood glucose level, he realizes that it is very low. Explain what would take place in his body to raise his blood glucose level.", 2],
    ["(c)(iii)", "As a result of being so hungry, Kenrick eats a very high carbohydrate and fat meal, and soon falls asleep. Suggest what would happen to the excess glucose formed after the digestion of the carbohydrates.", 1],
    ["(d)", "The effects of lifestyle-related diseases on the human body can be significantly reduced or managed by diet and exercise. Explain how diet and exercise can reduce the risks of ONE lifestyle-related disease.", 4],
  ] },
  { parts: [
    ["(a)", "Reshma believes that her sister is having an asthma attack. State TWO signs/symptoms of the disease, TWO factors that may have triggered the disease, and explain to Reshma how asthma affects the respiratory system.", 6, { responseLabels: ["Signs/symptoms", "Factors", "Explanation"] }],
    ["(b)(i)", "Explain the difference between an infectious/communicable and a non-infectious/non-communicable disease and give ONE example from EACH category.", 4],
    ["(b)(ii)", "Because infectious diseases can be communicable and can, therefore, become a public health issue, they need to be carefully monitored. Explain the link between poor personal hygiene in males and the incidence of cervical cancer in females. In your explanation, include the benefits of circumcision.", 5],
  ] },
  { parts: [
    ["(a)", "A bacterium often found in raw sewage is Vibrio cholera. State the disease the bacterium causes and give TWO symptoms of the disease.", 3],
    ["(b)", "Figure 3 shows a diagram of a drop latrine.\n\nDescribe how the drop latrine shown in Figure 3 operates, and recommend a suitable alternative small-scale sewage disposal solution. Justify your recommendation.", 6, { figures: [art["drop-latrine"]] }],
    ["(c)", "Explain THREE steps a community can take to reduce water pollution.", 6],
  ] },
];

const answerGuidance = [
  [
    "Iodine positive indicates starch; Biuret negative indicates protein was not detected; a positive spot test indicates lipid. Award the named nutrients present and the nutrient absent as protein.",
    "French fries are the closest match: potatoes provide starch and frying adds fat, while the negative Biuret test indicates little/no protein in the test sample. This is an inference from the stated tests.",
    "A balanced diet supplies suitable amounts of energy and essential nutrients, fibre and water for a person's needs, with no nutrient in excess or deficit.",
    "Pregnancy increases needs for some nutrients and energy to support the pregnant person and fetal growth. Young people need nutrients for growth; many older adults need less energy but still need nutrient-dense food. Avoid claiming every person in a group has identical needs.",
    "Excess preformed vitamin A is not simply wasted: the body can store it, and excessive long-term intake can be harmful. The paper's 500 mg and 90 mg values are not safe intake recommendations; do not use them as dosing advice. Individual treatment needs clinical advice.",
    "Vitamin C deficiency: scurvy. Iron deficiency: iron-deficiency anaemia. Vitamin D deficiency: rickets in children or osteomalacia in adults.",
    "Fibre adds bulk and helps normal bowel movement, reducing constipation; it also supports a healthy digestive pattern.",
  ],
  [
    "X is the tricuspid valve between the right atrium and right ventricle; Y is the left atrium. Follow the source labels, noting that heart diagrams are shown as if facing the person.",
    "The tricuspid valve opens to allow blood from the right atrium into the right ventricle and closes during ventricular contraction to limit backflow.",
    "A is a red blood cell. B: white blood cells defend against pathogens (for example by engulfing them or producing antibodies). C: platelets are small cell fragments without a nucleus that help blood clot.",
    "Sickle-shaped cells can break down early and may block small blood vessels. Anaemia reduces the number of healthy oxygen-carrying red cells, so less oxygen reaches tissues for respiration; this can cause fatigue.",
    "Plasma is the liquid component of blood that carries cells and dissolved substances, including clotting proteins. Serum is the fluid left after blood clots, so most clotting factors such as fibrinogen have been removed.",
    "Some plasma filters out of capillaries to form tissue fluid around cells. Exchange occurs between tissue fluid and cells; most tissue fluid returns to capillaries and the excess enters lymph vessels and later returns to blood.",
  ],
  [
    "F identifies the triceps muscle in the figure.",
    "The triceps originates at the shoulder region (label E in the figure) and inserts on the ulna at the elbow (label G). The two attachment labels should be read from the crop's leader lines.",
    "D is a hinge joint (the elbow).",
    "It mainly permits flexion and extension in one plane.",
    "During flexion, the biceps contracts and the triceps relaxes; during extension, the triceps contracts and the biceps relaxes. The pair work antagonistically to move the forearm.",
    "Muscle tone is a small, continuous level of partial contraction in resting muscles. It helps stabilise posture and support joints; it does not mean a muscle is permanently shortened.",
    "Check the load and route, keep it close to the body, bend at hips and knees with a stable back, lift using leg muscles, and avoid twisting. A 50-kg load should not be attempted alone; get help or equipment.",
    "Poor technique can strain muscles or ligaments and injure the back or joints.",
  ],
  [
    "Homeostasis is the regulation of internal conditions within suitable limits despite changes inside or outside the body.",
    "Examples: kidneys excrete urea and regulate excess water/salts; lungs excrete carbon dioxide and water vapour; skin excretes water, salts and small amounts of urea. Name two organs and a correct excretory product for each.",
    "When blood glucose rises, pancreatic beta cells release insulin. Insulin promotes glucose uptake by insulin-responsive cells and storage as glycogen, especially in liver and muscle. Some tissues can take up glucose without insulin, so do not claim it is required by every cell.",
    "Low blood glucose stimulates pancreatic alpha cells to release glucagon. Glucagon acts mainly on the liver to break glycogen down and release glucose, raising blood glucose.",
    "Some excess glucose is stored as glycogen in liver and muscles; additional energy may be converted to fat for storage.",
    "For example, a balanced diet and regular activity can lower type 2 diabetes risk by supporting healthy glucose regulation and weight; explain the chosen lifestyle changes and link them to reduced risk. Avoid implying prevention is guaranteed or blaming people who develop disease.",
  ],
  [
    "Possible asthma signs include wheezing, coughing, chest tightness and shortness of breath. Triggers can include allergens, smoke, respiratory infections, exercise or cold air. In asthma, airway inflammation and smooth-muscle tightening narrow bronchi/bronchioles and make airflow difficult.",
    "An infectious/communicable disease is caused by an infectious agent and can pass between hosts directly or indirectly; examples include influenza or cholera. A non-infectious/non-communicable condition is not spread by a pathogen, such as asthma or type 2 diabetes.",
    "The source premise is misleading: poor male hygiene does not cause cervical cancer. Persistent infection with high-risk HPV causes almost all cervical cancers. Circumcision can reduce HPV acquisition risk but is only partial protection; vaccination, screening and informed sexual-health choices are important. Do not blame a partner or imply circumcision replaces vaccination/screening.",
  ],
  [
    "The disease is cholera, caused by Vibrio cholerae. Possible symptoms include profuse watery diarrhoea and vomiting, which can lead rapidly to dehydration. Anyone with suspected cholera needs urgent medical assessment and rehydration.",
    "The illustrated drop latrine allows excreta to fall directly into the stream, contaminating water. Recommend a safely sited, maintained pit latrine or septic system with containment and treatment, kept away from water sources; explain how it prevents faecal waste entering the stream. Never endorse the pictured discharge.",
    "Community steps include treating sewage before discharge, preventing dumping and runoff, improving sanitation, protecting stream buffers, managing agricultural chemicals and solid waste, and monitoring water quality. Explain three practical measures.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2017, session: "MJ", title: "May/June 2017 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Each question is worth 15 marks. Use the figures and tables where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2017 MJ.pdf",
    uniqueQuestionPdfPages: [[2, 3, 4], [5, 6, 7, 8], [9, 10, 11], [12, 13, 14], [15, 16, 17], [18, 19, 20]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2017-MJ-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "c5e7e9b9cb45553c965670417caf67def88c44c0607013b230b33b3b80693dfd",
    scientificReviewSources: [
      { url: "https://ods.od.nih.gov/factsheets/VitaminA-HealthProfessional/", publisher: "NIH Office of Dietary Supplements", reviewed: "2026-11-28", appliesTo: "1(c)(i)", note: "Recommended intakes are in micrograms RAE; excessive preformed vitamin A can be toxic. The source's milligram quantities are not recommendations." },
      { url: "https://www.who.int/news-room/fact-sheets/detail/cervical-cancer", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "5(b)(ii)", note: "Persistent HPV infection causes cervical cancer; HPV vaccination and screening prevent disease. Circumcision is a risk-reduction measure, not complete protection or evidence for the source's hygiene claim." },
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/cholera", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "6(a), 6(b), 6(c)", note: "Cholera is caused by consuming food or water contaminated with Vibrio cholerae; safe water, sanitation, hygiene and prompt rehydration are essential." },
    ],
    editorialNotes: [
      "All question pages were visually checked. Source PDF page 2 is printed page 4. Preserve the printed 500 mg and 90 mg in 1(c)(i), rather than silently changing the units. Both quantities are unsuitable as recommended vitamin A intake; the item must receive an explicit source correction in reviewed feedback and must never be presented as dosing advice.",
      "Tables are digital, including the A/B/C blanks in the blood-cell table and paired organ/excretory-product answers. Heart X/Y, upper-arm A–G and the latrine stream label are included in the figure-only crops. Captions, marks, barcodes and adjacent question text are excluded.",
      "Question 2(b)'s red-cell carbon-dioxide statement is simplified: most carbon dioxide is transported as bicarbonate. Feedback should distinguish cell structure, haemoglobin transport and plasma transport.",
      "Question 3(c) is a historical lifting scenario, not advice that a student should attempt a 50-kg lift. Review should include assessing the load and seeking suitable help or equipment, without implying posture makes any load safe.",
      "Question 4's introductory claim about positive feedback needs context: negative feedback stabilises most homeostatic variables; positive feedback amplifies a change until an endpoint. Insulin-dependent glucose uptake is tissue-specific, not a requirement for glucose entry into every cell.",
      "Question 5(b)(ii) has a misleading and stigmatising historical premise. The reviewed answer must centre persistent high-risk HPV infection as the cause of almost all cervical cancers, avoid blaming hygiene or a partner, and explain the limits of any circumcision association. HPV vaccination and screening remain distinct prevention measures. Do not certify grading until this correction and its marking treatment are reviewed against primary health sources.",
      "Question 6(a) prints ‘Vibrio cholera’; preserve the source but use the correct species name Vibrio cholerae in feedback. The drop latrine discharges into a stream; alternative sanitation must be justified in terms of preventing water contamination, with suitable siting and maintenance.",
      "SPARK-authored teaching guidance is present for all 33 parts. It corrects the vitamin A dose implication, explains the source's mislabeled heart and upper-arm figures, rejects the cervical-cancer hygiene premise, and does not recommend the stream-discharging latrine. This is not an official CXC scheme; written scoring remains disabled pending calibration.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks,
      guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2017_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1, rule, authoredBySpark: true, sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
