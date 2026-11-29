import figures from "./hsbArchiveFigures.json";
import { HSB_2016_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2016Paper2AuthoredScheme";

const sitting = "2016-mj-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)(i)", "Matthew is interested in increasing his body mass. His trainer recommends that his diet should contain more complex carbohydrates and suggests that he use foods such as potato and cassava, which are rich in starch.\n\nName a test that Matthew could use to determine the presence of starch in his diet.", 1],
    ["(a)(ii)", "Other than potato and cassava, state TWO foods that are rich in starch.", 2],
    ["(a)(iii)", "Which of the following foods should Matthew ingest for growth and repair of his muscle tissue: fish, plantain, carrots, lentil peas?", 1],
    ["(a)(iv)", "Name TWO reagents that Matthew should use to test for the presence of protein in his meal.", 2],
    ["(b)(i)", "Table 1 shows the number of children (in hundreds) who suffer from diet-related diseases in Country X and Country Y.\n\nOn the grid provided on page 7, draw a bar graph to represent the data in Table 1.", 3, {
      table: { caption: "Table 1: Diet-related diseases of children in two countries, X and Y", rowHeading: "Disease", columnGroup: "Number of Children", columns: ["Country X", "Country Y"], rows: [
        ["Marasmus", "65", "55"], ["Kwashiorkor", "70", "30"], ["Scurvy", "35", "45"], ["Night blindness", "20", "25"],
      ] },
      drawing: true, background: art["graph-grid"], drawingLabel: "Bar graph drawing area for Question 1",
      drawingInstructions: "Draw with a mouse or touch. Use the answer box to add your title, axes, scale, key or a description of your bars.",
    }],
    ["(b)(ii)", "Which country has the HIGHER incidence of BOTH marasmus and kwashiorkor?", 1],
    ["(b)(iii)", "Which country has the LOWER incidence of diseases altogether?", 1],
    ["(b)(iv)", "Using your knowledge of nutritional diseases, suggest the major nutrient that may be lacking in the diet of children from Country X that could cause them to develop night blindness, and state ONE source of this nutrient.", 2, { responseLabels: ["Nutrient", "Source"] }],
    ["(c)", "As a result of a change in government, a certain country no longer suffers from the effects of hunger. Suggest TWO diseases that could develop as a result of overeating and lack of exercise.", 2],
  ] },
  { parts: [
    ["(a) — Diffusion", "State the meaning of EACH of the following terms:\n\nDiffusion", 2],
    ["(a) — Osmosis", "Osmosis", 2],
    ["(b)(i)", "Figure 1 and Figure 2 represent experiments to show the movement of molecules.\n\nBoth experiments show the movement of molecules. Suggest TWO differences between the movement of molecules in Figure 1 and Figure 2.", 2, { figures: [art["molecule-movement"], art["osmosis-experiment"]] }],
    ["(b)(ii)", "In which of the diagrams, Figure 1 or Figure 2, is osmosis taking place?", 1],
    ["(b)(iii)", "After one hour, what would be expected to happen to the level of water in the beaker in Figure 2? Explain why this would occur.", 2],
    ["(c)(i)", "The process of diffusion is necessary in the human body in order for it to obtain essential materials. Other than the small intestine, state TWO organs in the human body in which diffusion occurs.", 2],
    ["(c)(ii)", "The inner surface of the small intestine is modified to carry out its function. One modification is the villus. Describe and explain the structure and function of the villus.", 4],
  ] },
  { parts: [
    ["(a)(i)", "Name the end products of EACH of the following types of cellular respiration:\n\nAerobic", 3],
    ["(a)(ii)", "Anaerobic", 3],
    ["(b)(i)", "Breathing involves inspiration and expiration. Figure 3 shows the position of the rib cage during breathing.\n\nWhich of the drawings in Figure 3, A or B, shows the rib cage during inspiration?", 1, { figures: [art["rib-cages"]] }],
    ["(b)(ii)", "With the aid of Figure 3, outline the activities that occur during the process of inspiration.", 4],
    ["(c)(i)", "Desirée has difficulty breathing during the dry season when bush fires occur. Her bronchiole tubes become inflamed and she often has to be hospitalized.\n\nSuggest the disease from which Desirée is MOST likely suffering.", 1],
    ["(c)(ii)", "Other than smoke, suggest TWO factors that may trigger Desirée’s disease.", 2],
    ["(c)(iii)", "Name the treatment that Desirée MOST likely receives at the hospital.", 1],
  ] },
  { parts: [
    ["(a)(i)", "Figure 4 illustrates a form of cell division in humans.\n\nIdentify the type of cell division illustrated in Figure 4.", 1, { figures: [art["cell-division"]] }],
    ["(a)(ii)", "Which type of cells, sex cells or somatic cells, are produced by this process?", 1],
    ["(a)(iii)", "What is the chromosome number of the parent cell and the daughter cell?", 2, { responseLabels: ["Parent cell", "Daughter cell"] }],
    ["(a)(iv)", "Which TWO types of sex chromosomes are fathers able to pass on to their offspring?", 2],
    ["(b)(i)", "Sunil receives a painful blow to his groin during a game. Later he wonders why his testes are not protected inside his body.\n\nExplain to Sunil the advantage of his testes being carried outside his body.", 3],
    ["(b)(ii)", "Sunil and his wife would like to have a child. Outline the roles that the epididymis, the seminal vesicles and the prostate gland play in forming semen in Sunil’s body.", 3],
    ["(c)(i)", "Sunil’s wife learns that cervical cancer is common and kills many women in the Caribbean. What TWO measures should she take to protect herself from cervical cancer?", 2],
    ["(c)(ii)", "Cervical cancer is believed to be caused by a sexually transmitted infection. Name ONE other sexually transmitted infection.", 1],
  ] },
  { parts: [
    ["(a)(i)", "Identify the single-cell organism that causes malaria and state the TWO tissues/organs that it destroys in the human body.", 3, { responseLabels: ["Organism", "Organs"] }],
    ["(a)(ii)", "List THREE symptoms that someone suffering from malaria is likely to exhibit.", 3],
    ["(b)", "While on vacation Ravi enjoys some oysters and drinks a glass of water. The next morning he experiences severe abdominal cramps and diarrhoea.\n\nDiscuss the disease that Ravi most likely contracted. Include in your discussion, the name of the disease, the causative organism, TWO possible ways in which Ravi may have contracted it, and TWO steps that he could take to avoid getting ill like this in the future.", 9],
  ] },
  { parts: [
    ["(a)", "Describe THREE ways in which water is cycled between the earth and the atmosphere.", 6],
    ["(b)", "Kheana has a garden near a pond from which she can fish. She notices that the surface of the pond is covered by water plants. Later she observes dead plants and dead fish in the pond. Explain to Kheana why the fish in the pond are most likely dying.", 5],
    ["(c)", "Acme Industries have been dumping their chemical waste in a river that is frequented by a diversity of animals and used by humans for swimming and fishing. Explain the effect that these chemicals have on the food chain.", 4],
  ] },
];

// Student-facing feedback synthesized from the official CXC examiner report.
// It explains the knowledge and reasoning expected, but is not a mark scheme.
const examinerGuidance = [
  [
    "Use iodine solution to test for starch. Suitable examples of starchy foods include rice, bread, yam, sweet potato, corn and cereals.",
    "Name two other foods that contain substantial starch; examples include rice, bread, yam, sweet potato, corn and cereals.",
    "Fish and lentil peas provide protein needed for growth and tissue repair.",
    "Use the Biuret test: sodium or potassium hydroxide and copper(II) sulphate (often supplied as Biuret reagent).",
    "Give the graph a clear title, labelled axes with units, a sensible even scale, and bars that accurately represent all eight values.",
    "Compare the two countries' values for both marasmus and kwashiorkor. Country X is higher for both.",
    "Add the four disease values for each country before comparing totals. Country Y has the lower overall total.",
    "Night blindness can result from vitamin A deficiency. Give a source such as carrots or another orange vegetable, or dark-green leafy vegetables.",
    "Obesity and cardiovascular disease are accepted examples of conditions linked to overeating and too little exercise.",
  ],
  [
    "Diffusion is the net movement of particles from a region of higher concentration to lower concentration, down a concentration gradient.",
    "Osmosis is the net movement of water molecules through a selectively permeable membrane from a more dilute solution to a more concentrated solution.",
    "Compare what moves and whether a membrane is crossed: diffusion involves particles moving down their concentration gradient and need not cross a membrane; osmosis is water moving through a selectively permeable membrane.",
    "Osmosis is shown in Figure 2, where water crosses the membrane of the Visking tubing.",
    "The beaker water level falls because water moves through the selectively permeable tubing into the more concentrated sugar solution. Explain the direction using water concentration or water potential.",
    "Examples include the lungs (gas exchange), kidneys (exchange during filtration/reabsorption) and small intestine (absorption). Name two organs and identify diffusion as occurring there.",
    "Link villus structure to absorption: a large surface area, thin epithelium, rich capillary supply and a lacteal help absorbed nutrients enter the blood or lymph. Explain relevant nutrient routes.",
  ],
  [
    "Aerobic respiration produces carbon dioxide and water, releasing energy. State the products rather than listing oxygen as a product.",
    "In humans, anaerobic respiration in muscle produces lactic acid and releases energy. In yeast, it produces ethanol and carbon dioxide; credit depends on the context requested by the syllabus and question.",
    "Figure B shows the rib cage during inspiration.",
    "During inspiration, the external intercostal muscles contract, moving the ribs up and out; the diaphragm contracts and flattens. Thoracic volume increases, pressure falls, and air moves into the lungs.",
    "The likely condition is asthma, which can be triggered by smoke from bush fires.",
    "Possible asthma triggers include pollen, dust and mould; accept other medically recognized triggers.",
    "Hospital treatment may include oxygen or a nebulizer to relieve breathing difficulty.",
  ],
  [
    "The cell division shown is meiosis.",
    "Meiosis produces sex cells (gametes), not somatic body cells.",
    "A human parent cell is diploid with 46 chromosomes; each daughter sex cell is haploid with 23. If interpreting the simplified drawing, state that explicitly and distinguish it from actual human counts.",
    "A father can pass on either an X chromosome or a Y chromosome.",
    "The testes are held cooler than core body temperature, which supports normal sperm production.",
    "The epididymis stores and allows sperm to mature; seminal vesicles add nutrient-rich fluid; the prostate adds alkaline fluid that supports sperm and contributes to semen.",
    "Risk-reducing measures include HPV vaccination and cervical screening (Pap smear). Safer sex can reduce HPV transmission; distinguish prevention from screening.",
    "Accept a sexually transmitted infection such as gonorrhoea, herpes, chlamydia or trichomoniasis.",
  ],
  [
    "The organism is Plasmodium, a protozoan parasite. In humans it affects the liver and red blood cells.",
    "Symptoms can include high fever, chills, sweating, nausea and fatigue. Give three distinct symptoms.",
    "The symptoms suggest gastroenteritis, but the short scenario does not establish one diagnosis. The CXC report accepts gastroenteritis caused by E. coli or Salmonella, or cholera caused by Vibrio cholerae. Explain a plausible route such as raw/contaminated oysters or water contaminated by sewage, then give prevention such as safe treated water, sanitation, handwashing and thoroughly cooked seafood.",
  ],
  [
    "Describe three transfers involving the atmosphere, such as evaporation (liquid water becomes vapour), transpiration (water vapour released from plants) and condensation (vapour cools to liquid droplets), followed by precipitation. Explain the change or movement rather than listing process names only.",
    "This is eutrophication: fertilizer nutrients enter the pond and promote algal growth. The surface growth blocks light; submerged plants die, and decomposers use dissolved oxygen as they break them down. Oxygen depletion can kill fish. Avoid claiming that plants simply use all the oxygen.",
    "Toxic chemicals enter organisms and can accumulate through the food chain. Their concentration may increase at higher trophic levels, harming or killing predators, including humans who eat contaminated fish.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2016, session: "MJ", title: "May/June 2016 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Use the figures and tables where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2016 MJ.pdf",
    uniqueQuestionPdfPages: [[3, 4, 5], [6, 7], [8, 9], [10, 11], [12, 13], [14, 15]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2016-MJ-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "86061a43e4373c1ead31cc3ed1482b1516991f1508306bbdf86ae4389fcf45ba",
    scientificReviewSources: [
      { url: "https://www.who.int/news-room/questions-and-answers/item/malaria", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "5(a)", note: "Plasmodium infection and current malaria context; avoid unsupported diagnosis from symptom lists." },
      { url: "https://www.who.int/news-room/fact-sheets/detail/asthma", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "3(c)", note: "Asthma symptoms, triggers and treatment context." },
      { url: "https://www.who.int/news-room/fact-sheets/detail/cervical-cancer", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "4(c)", note: "High-risk HPV, vaccination and cervical screening." },
      { url: "https://www.who.int/news-room/fact-sheets/detail/food-safety", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "5(b)", note: "Foodborne illness, seafood and contaminated-water risks." },
    ],
    editorialNotes: [
      "Table 1 values are numbers of children in hundreds, as stated in its introductory sentence. Keep that unit when reviewing graph axes and totals.",
      "Question 4(a)(iii) is ambiguous between actual human chromosome numbers and the simplified chromosome counts drawn in Figure 4. Review both interpretations before constructing the grading rubric.",
      "Question 4(c)(ii) retains the historical ‘believed to be caused’ wording. Review guidance should identify persistent high-risk HPV as the cause of nearly all cervical cancer and distinguish vaccination from screening.",
      "Question 5(b) describes a food/waterborne illness without a diagnostic test. The grading rubric must consider scientifically justified alternatives rather than diagnose an individual from this short scenario.",
      "CXC's May/June 2016 examiner report was reviewed for post-exam teaching feedback. The paraphrased guidance is not a mark scheme and does not verify the answer key.",
      "SPARK has prepared a teaching key for all 37 written parts using the examiner report and current science references. It is not an official CXC mark scheme; grading remains disabled pending calibration.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks,
      guidance: examinerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2016_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1, rule, authoredBySpark: true, sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
