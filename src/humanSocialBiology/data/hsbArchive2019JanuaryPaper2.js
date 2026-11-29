import figures from "./hsbArchiveFigures.json";
import { HSB_2019_JAN_P2_MARKING_CRITERIA } from "./hsbArchive2019JanuaryPaper2AuthoredScheme";

const sitting = "2019-jan-p2";
const art = figures[sitting];
const questions = [
  { prompt: "Figure 1 shows the image of an upper limb. The image shows a skeletal muscle labelled A which forms one of a pair of antagonistic muscles.", figures: [art["upper-limb"]], parts: [
    ["(a)(i)", "Identify the muscle labelled A.", 1],
    ["(a)(ii)", "Name the muscle that is antagonistic to the muscle named in (a) (i).", 1],
    ["(b)(i)", "Contraction and relaxation of the skeletal muscles in Figure 1 are necessary for locomotion.\n\nExplain how these muscles work together to cause movement of the forearm.", 2],
    ["(b)(ii)", "State TWO reasons why locomotion is important to humans.", 2],
    ["(c)(i)", "Malaria and dengue are two diseases that are prevalent throughout the Caribbean. Table 1 and Table 2 show the incidence of the diseases in two Caribbean islands, X and Y, during the period 1990 to 1994.\n\nOn the grid provided on page 7, plot a bar graph to show the number of dengue cases and malaria cases in EACH year shown in Table 1 and Table 2.", 3, {
      tables: [
        { caption: "Table 1: Number of cases of dengue fever in Caribbean island X between 1990 and 1994", rowHeading: "Year", columns: ["Number of Cases of Dengue Fever"], rows: [["1990", "160"], ["1991", "125"], ["1992", "80"], ["1993", "50"], ["1994", "0"]] },
        { caption: "Table 2: Number of cases of malaria in Caribbean island Y between 1990 and 1994", rowHeading: "Year", columns: ["Number of Cases of Malaria"], rows: [["1990", "30"], ["1991", "0"], ["1992", "45"], ["1993", "70"], ["1994", "117"]] },
      ], drawing: true, background: art["graph-grid"], drawingLabel: "Disease cases bar graph drawing area for Question 1",
      drawingInstructions: "Draw with a mouse or touch. Use the answer box to add your title, axes, scale, key or a description of the bars.",
    }],
    ["(c)(ii)", "Which island had the greater number of cases of disease during the period 1990–1994?", 1],
    ["(c)(iii)", "Suggest THREE reasons that could account for the pattern shown in the number of dengue cases in Caribbean island X.", 3],
    ["(c)(iv)", "State TWO similarities between malaria and dengue.", 2],
  ] },
  { parts: [
    ["(a)", "Define the term ‘excretion’.", 2],
    ["(b)(i)", "Figure 2 shows a diagram of structures of the excretory system.\n\nMatch EACH function below with its appropriate structure by writing the letters, A, B, C or D in the spaces provided. (Please note that there are more structures given than there are functions).\n\nThe structure that carries blood away from the kidney", 1, { figures: [art["excretory-system"]] }],
    ["(b)(ii)", "The structure that houses the Bowman’s capsule", 1],
    ["(b)(iii)", "The structure through which urine leaves the body", 1],
    ["(b)(iv)", "The structure that stores urine", 1],
    ["(c)(i)", "Reba is 50 pounds overweight. Her doctor tells her that she has developed diabetes mellitus.\n\nPredict THREE effects Reba may experience if she leaves her diabetes unmanaged.", 3],
    ["(c)(ii)", "State THREE recommendations which Reba’s doctor may suggest to help her manage her diabetes.", 3],
    ["(c)(iii)", "Reba’s husband, Mike, is a high-powered lawyer who is also overweight and smokes for relaxation. Suggest ONE disease that Mike could be at risk for developing and give TWO symptoms of the disease.", 3],
  ] },
  { parts: [
    ["(a)(i)", "The nervous system, together with the endocrine system, regulates all of the activities of the human body. It consists of two major divisions, the central nervous system and the peripheral nervous system.\n\nName the TWO main components of the central nervous system.", 2],
    ["(a)(ii)", "Name the main component of the peripheral nervous system.", 1],
    ["(b)(i)", "The table below shows FOUR functions of different parts of the brain.\n\nMatch EACH part of the brain below with its appropriate function by writing the letters, A, B, C or D in the spaces provided. (Please note that there are more functions listed than there are parts of the brain.)\n\nCerebrum", 1, { table: {
      caption: "Functions of the Brain", rowHeading: "Reference", columns: ["Function"], rows: [
        ["A", "Controls heart rate and blood pressure"], ["B", "Secretes hormones that control growth and metabolism"], ["C", "Controls conscious thought, memory and learning"], ["D", "Coordinates balance, posture and movement"],
      ],
    } }],
    ["(b)(ii)", "Cerebellum", 1],
    ["(b)(iii)", "Pituitary gland", 1],
    ["(c)", "During a Human and Social Biology class, a teacher explained the difference between voluntary and involuntary actions.\n\nName ONE voluntary action and explain how the action occurs.", 4],
    ["(d)", "Identify TWO drugs which act as stimulants and ONE drug which acts as a depressant.", 3, { responseLabels: ["Stimulant", "Depressant"] }],
    ["(e)", "Differentiate between ‘physical drug dependence’ and ‘psychological drug dependence’.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Conrad and his sister, April, are fraternal twins.\n\nState the genotype that determines the gender of Conrad and the gender of April.", 2, { responseLabels: ["Genotype of Conrad", "Genotype of April"] }],
    ["(a)(ii)", "Identify the chromosome that makes Conrad male and the chromosome that makes April female.", 2, { responseLabels: ["Male chromosome", "Female chromosome"] }],
    ["(b)(i)", "Figure 3 shows a karyotype of an individual with a genetic disorder that occurs on chromosome 21.\n\nName the disorder that this individual may have.", 1, { figures: [art.karyotype] }],
    ["(b)(ii)", "State which parent(s) passes on the chromosome that determines the sex of this individual.", 1],
    ["(b)(iii)", "State whether or not this disease can be inherited.", 1],
    ["(c)", "Define the term ‘degenerative disease’.", 2],
    ["(d)", "Haemophilia and sickle-cell anaemia are both genetic disorders. State TWO similarities and TWO differences between these diseases.", 6, { responseLabels: ["Similarities", "Differences"] }],
  ] },
  { parts: [
    ["(a)(i)", "Due to the worldwide prevalence of diseases, health and health-related issues have become a major concern. Personal hygiene is extremely important to one’s overall good health and when neglected, certain infections can develop.\n\nDefine the term ‘good health’.", 4],
    ["(a)(ii)", "Name TWO infections that could develop as a result of improper personal hygiene.", 2],
    ["(b)", "Many pathogens are foodborne and therefore it is extremely important to ensure that food is as free as possible from pathogens.\n\nDescribe TWO named methods by which pathogens may be removed from foods.", 6],
    ["(c)", "Antibiotics can be used to treat some infections but their use has been abused. One issue that has arisen as a result of the abuse of antibiotics is drug sensitivity.\n\nIdentify and explain ONE other issue relating to the overuse of antibiotics, which could make them ineffective.", 3],
  ] },
  { parts: [
    ["(a)(i)", "On a field trip, David visited the municipal sewage treatment plant.\n\nList FOUR stages in the sewage treatment process he would have observed.", 4],
    ["(a)(ii)", "Name TWO unsafe methods of sewage disposal used in the home.", 2],
    ["(b)(i)", "Benjamin has a pit latrine that is filled with faecal matter due to slow decomposition. He is thinking of using the contents of the latrine to fertilize his garden.\n\nAdvise Benjamin as to whether this is a good idea. State THREE reasons to support your response.", 4],
    ["(b)(ii)", "Suggest TWO actions Benjamin should take when his pit latrine is filled with faecal matter.", 2],
    ["(c)(i)", "Charlotte walks through her sweet potato patch and notices that one vine has larger leaves than the other vines. She later discovers that the vine with larger leaves produces very large sweet potatoes.\n\nName the event that could have caused the difference in the size of the leaves and the sweet potatoes.", 1],
    ["(c)(ii)", "State TWO reasons why the event named in (c) (i) is beneficial.", 2],
  ] },
];

// SPARK-authored post-exam teaching key. It is not an official CXC scheme;
// source errors and simplified health/genetics statements are qualified.
const answerGuidance = [
  [
    "A is the biceps (biceps brachii) in the supplied arm figure.",
    "The triceps is antagonistic to the biceps at the elbow.",
    "To bend the elbow and raise the forearm, the biceps contracts/shortens while the triceps relaxes/lengthens. To extend the arm, the roles reverse.",
    "Locomotion helps people obtain food and water, escape danger, find shelter, reach resources or interact with others. Give two distinct benefits.",
    "Include a title, labelled axes and a consistent scale, a key for dengue/malaria, and correctly plotted values for all five years. Preserve dengue: 160, 125, 80, 50, 0; malaria: 30, 0, 45, 70, 117.",
    "Island X (dengue) has 415 cases across the period; Island Y (malaria) has 262. Compare the supplied totals, not just the largest single-year value.",
    "Dengue cases decline to zero in the table. Plausible reasons include mosquito-control campaigns, removal of breeding sites, improved surveillance, weather variation or changes in population immunity. The data do not establish which factor caused the pattern; give three plausible factors.",
    "Both are mosquito-borne diseases and can cause fever/flu-like illness; both may lead to serious complications. They are caused by different pathogens (malaria by Plasmodium parasites, dengue by dengue virus), so do not say they are the same infection.",
  ],
  [
    "Excretion is the removal from the body of metabolic waste products made by cells, such as urea, carbon dioxide or excess salts/water.",
    "The renal vein carries blood away from the kidney. In the source diagram this is label A; distinguish it from the renal artery, which brings blood to the kidney.",
    "The renal cortex houses the glomeruli and Bowman’s capsules. In the figure, this is label C.",
    "The urethra carries urine out of the body; the source figure labels it E. The instructions list only A–D, so accept E as the source-correct answer.",
    "The urinary bladder stores urine; label D.",
    "Unmanaged diabetes can lead to persistently high blood glucose and complications such as blurred vision/retinal damage, kidney disease, nerve damage, poor wound healing or cardiovascular disease. Give three plausible effects; do not imply every person develops them.",
    "Management may include a balanced eating pattern, regular physical activity, prescribed medication/insulin as appropriate, blood-glucose monitoring and clinical follow-up. Give three practical recommendations; management is individualized and should be clinician-guided.",
    "An overweight smoker may be at increased risk of coronary heart disease. Possible symptoms include chest discomfort, breathlessness or fatigue, but risk factors alone cannot diagnose disease and some people have no early symptoms.",
  ],
  [
    "The central nervous system consists of the brain and spinal cord.",
    "The peripheral nervous system consists of the nerves outside the brain and spinal cord (cranial and spinal nerves).",
    "Cerebrum: C, controls conscious thought, memory and learning.",
    "Cerebellum: D, coordinates balance, posture and movement.",
    "Pituitary gland: B, secretes hormones that influence growth and metabolism (and regulates other endocrine glands).",
    "Example: raising a hand voluntarily. The cerebrum initiates the action; motor impulses travel through the spinal cord and peripheral motor nerves to skeletal muscles, which contract. Include the route and effector response.",
    "Stimulants include caffeine and nicotine; a depressant example is alcohol. Name two stimulants and one depressant; other accepted examples may be used.",
    "Physical dependence involves bodily adaptation and possible withdrawal when use stops; psychological dependence involves craving or feeling a drug is needed for its mental/emotional effects.",
  ],
  [
    "Under the simplified XX/XY model in the question, Conrad is XY and April is XX. This model does not describe every person's sex characteristics or gender.",
    "The Y chromosome is associated with typical male development in this model; April's second X chromosome gives XX. Avoid confusing biological sex chromosomes with gender identity.",
    "The karyotype shows trisomy 21, associated with Down syndrome.",
    "Each parent usually contributes one sex chromosome through a gamete; the mother's egg contributes X, while the father's sperm contributes X or Y. Trisomy 21 itself is usually due to chromosome-separation error, not a sex chromosome from one parent.",
    "Most Down syndrome cases caused by nondisjunction are not inherited. Some translocation forms can be inherited from a parent carrying a balanced translocation; the source wording should accept this distinction.",
    "A degenerative disease involves progressive deterioration or loss of function in tissues/organs over time.",
    "Similarities: both are inherited genetic blood disorders and can affect health throughout life. Differences: haemophilia involves deficient clotting factors and prolonged bleeding (usually X-linked); sickle-cell disease involves abnormal haemoglobin/red-cell shape and anaemia or pain crises (autosomal recessive). State two accurate similarities and two differences.",
  ],
  [
    "Good health follows the WHO concept of physical, mental and social well-being, not merely the absence of disease. For four marks, cover all three dimensions and the broader definition.",
    "Examples include ringworm, athlete’s foot, scabies, head lice or some gastrointestinal infections linked to contaminated hands/food. Name two plausible infections.",
    "Describe two named methods such as thorough cooking (heat kills many pathogens) and pasteurization (controlled heat reduces harmful microbes in liquids). Give the process and how it reduces pathogens; washing alone does not sterilize food.",
    "Antibiotic resistance is one key issue: resistant bacteria survive treatment and multiply, so infections become harder to treat. Misuse selects for resistant bacteria; it does not make a person's body ‘immune’ to antibiotics. Distinguish resistance from drug sensitivity/allergy.",
  ],
  [
    "Four sewage-treatment stages may include screening to remove large solids, grit removal, primary sedimentation, aeration, microbial breakdown of organic matter, secondary settling and disinfection before safe discharge. List four in a sensible process order.",
    "Unsafe methods include open defecation, an inadequately sited/constructed pit latrine, direct discharge to drains/rivers/sea, or leaking untreated sewage. Name two.",
    "No. Untreated faecal matter can contain pathogens and parasite eggs that contaminate soil, crops, groundwater and people. Advise against using it; give three risks/reasons, including infection and unsafe food/water exposure.",
    "He should arrange safe emptying and treatment by trained sanitation services, or replace/upgrade the latrine with a properly sited, managed system such as a septic tank. Do not handle or spread raw waste.",
    "A mutation could produce a heritable difference in leaf/tuber traits, but the story alone cannot prove this; environmental conditions can also produce variation. State the intended event with this qualification.",
    "Genetic variation can help populations adapt to environmental change and provides traits for selective breeding/natural selection. Benefits are population-level possibilities, not a guarantee that every mutation is useful.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2019, session: "JAN", title: "January 2019 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Use the figures and tables where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2019 JAN.pdf",
    uniqueQuestionPdfPages: [[4, 5, 6, 7, 8], [9, 10], [11, 12], [14, 15], [16, 17], [18, 19, 20]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true,
    answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2019-JAN-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "5d7c5e651c7b1fdabefa308b723edfd7363fc75cb954002e465744940e90a0a3",
    scientificReviewSources: [
      { url: "https://www.who.int/news-room/questions-and-answers/item/malaria", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "1(c), 1(d)", note: "Malaria is caused by Plasmodium parasites and transmitted by infected female Anopheles mosquitoes." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/dengue-and-severe-dengue", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "1(c), 1(d)", note: "Dengue is mosquito-borne; the historical island data do not establish causes for the trends." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/diabetes", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "2(c)", note: "Diabetes complications and individualized management; risk factors do not determine an individual diagnosis." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/HIV-AIDS", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "5", note: "HIV is the virus and AIDS describes advanced HIV disease; treatment and context matter when discussing population projections." },
      { url: "https://www.who.int/publications/i/item/9789240104204", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "5(a)", note: "Evidence-based abortion care; legal, regulatory and service contexts vary." },
      { url: "https://iris.who.int/bitstream/handle/10665/337425/9789240015395-eng.pdf?sequence=1", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "4", note: "Most Down syndrome is due to nondisjunction; a minority of cases involve translocations, informing the qualified inheritance response." },
    ],
    editorialNotes: [
      "The source cover is PDF page 3. PDF page 13 is intentionally blank and states that nothing has been omitted. Pages 21–24 are extra space and examination receipts, not further questions.",
      "Question 1(c)'s data concern two different diseases on two islands in 1990–1994. Preserve the source's framing without presenting malaria as currently endemic throughout all Caribbean territories.",
      "Question 2(b)'s instructions list only A–D although Figure 2 includes E, which is necessary for the urine-exit task. Keep the printed wording and all five diagram labels; response fields allow E. Review guidance must explain this source error rather than penalise the scientifically correct answer.",
      "Question 4 uses ‘gender’ for its simplified chromosome/sex model. Review guidance should distinguish gender from biological sex and avoid treating the simplified XX/XY model as a description of every individual.",
      "Question 4(b)(iii) asks whether the condition can be inherited. Review must distinguish usual nondisjunction trisomy 21 from potentially inherited translocation forms; a blanket statement that it can never be inherited is inappropriate.",
      "Question 5(c) retains the phrase ‘drug sensitivity’. Review must distinguish an individual's adverse reaction from bacterial antibiotic resistance.",
      "Question 6(c) presents a possible beneficial mutation. Review must not imply that every large plant proves a mutation occurred or that all mutations are beneficial; environmental variation and the stated hypothetical interpretation should be distinguished.",
      "SPARK-authored post-exam guidance is present for all 41 parts. It is not an official CXC marking scheme. The guide accepts label E for urine exit despite the A–D instruction, distinguishes trisomy nondisjunction from inherited translocation, separates antibiotic resistance from personal sensitivity, and does not claim the potato-size vignette proves a mutation. V2 written scoring remains disabled pending calibration.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks, guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2019_JAN_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1, rule, authoredBySpark: true, sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
