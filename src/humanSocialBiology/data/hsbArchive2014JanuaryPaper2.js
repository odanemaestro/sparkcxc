import figures from "./hsbArchiveFigures.json";
import { HSB_2014_JAN_P2_MARKING_CRITERIA } from "./hsbArchive2014JanuaryPaper2AuthoredScheme";

const sitting = "2014-jan-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)", "Figure 1 is a diagram of part of the human respiratory system.\n\nName the structures labelled A, B and C in Figure 1.", 3, { figures: [art["respiratory-system"]], responseLabels: ["A", "B", "C"] }],
    ["(b)(i)", "Choose the correct term from the list provided in brackets to complete the following sentence.\n\n(lifestyle, nutritional, respiratory, sexually transmitted)\n\nAsthma is described as a __________ disease.", 1],
    ["(b)(ii)", "State TWO signs/symptoms of asthma.", 2],
    ["(c)(i)", "Table 1 shows the number of persons suffering from asthma in different parts of a country.\n\nOn the grid provided on page 5, draw a bar graph to represent the data in Table 1 (Location and Number of Asthma Cases).", 3, {
      table: { caption: "Table 1: Data on asthma cases", rowHeading: "Location", columns: ["Activity", "Number of Asthma Cases per 1000 Persons"], rows: [
        ["City", "Business", "25"], ["Countryside A", "Vegetable farming", "5"], ["Countryside B", "Heavy metal industries", "40"],
      ] }, drawing: true, background: art["graph-grid"], drawingLabel: "Bar graph drawing area for Question 1",
      drawingInstructions: "Draw with a mouse or touch. Use the answer box to add your title, axes, scale or a description of your bars.",
    }],
    ["(c)(ii)", "Use your knowledge of the triggers of asthma and the data provided in Table 1 to account for the number of asthma cases in different parts of the country.", 4],
    ["(d)", "Figure 2 shows the average number of asthma attacks per person during a year-long study, and the level of Sahara dust particles in the air.\n\nDescribe the trend shown in Figure 2.", 2, { figures: [art["asthma-and-dust"]] }],
  ] },
  { prompt: "The purpose of the circulatory system is to transport substances from one part of the body to another. Figure 3 shows a micrograph of blood cells.", figures: [art["blood-cells"]], parts: [
    ["(a)(i)", "Name the structures labelled A and B in Figure 3.", 2, { responseLabels: ["A", "B"] }],
    ["(a)(ii)", "State ONE function of EACH of the structures labelled A and B.", 2, { responseLabels: ["A — function", "B — function"] }],
    ["(b)", "When a blood vessel is cut, a clot soon forms to prevent the entry of bacteria. During the blood-clotting process, fibrinogen is converted to fibrin. Which of these proteins (fibrinogen and fibrin) is soluble and which is insoluble?", 2, { responseLabels: ["Soluble", "Insoluble"] }],
    ["(c)", "Figure 4 shows a transverse section through a normal artery.\n\nComplete the drawing of the artery in Figure 5 to show the effects of nicotine on the artery. Annotate your drawing to explain how nicotine affects the artery.", 5, {
      figures: [art["normal-artery"]], drawing: true, background: art["artery-outline"], drawingLabel: "Artery drawing area for Question 2",
      drawingInstructions: "Complete the outline with a mouse or touch. Add your annotations in the answer box, or describe the changes you would show.",
    }],
    ["(d)", "After sitting on a stool in the laboratory for several hours, Robert notices that his lower limbs feel very heavy. After walking around for a while, the heavy feeling goes away. Explain the association of tissue fluid and lymph with Robert’s symptoms.", 4],
  ] },
  { prompt: "Figure 6 shows a diagram of a human nephron.", figures: [art.nephron], parts: [
    ["(a)(i)", "Name the parts labelled A and B in Figure 6.", 2, { responseLabels: ["A", "B"] }],
    ["(a)(ii)", "State ONE function of EACH of the parts labelled A and B.", 2, { responseLabels: ["A — function", "B — function"] }],
    ["(b)", "The kidney is an excretory organ. Name ONE OTHER excretory organ, and the substance it excretes.", 2, { responseLabels: ["Organ", "Substance"] }],
    ["(c)(i)", "As a result of diabetes, Tommy’s kidneys have malfunctioned and he needs renal dialysis to control the volume and composition of his blood. Figure 7 shows a simple representation of the inside of a kidney dialysis machine.\n\nBased on the diagram in Figure 7, explain why a partially permeable membrane is needed in renal dialysis.", 2, { figures: [art["dialysis-machine"]] }],
    ["(c)(ii)", "Why is it necessary for the dialysis fluid to have approximately the same glucose concentration as Tommy’s blood?", 2],
    ["(c)(iii)", "If Tommy’s kidneys were normal, explain how his hypothalamus would control the water content of his blood when blood solute concentration is high.", 5],
  ] },
  { parts: [
    ["(a)(i)", "Complete the following sentence:\n\nSewage consists of __________ and __________, along with household __________.", 3, { responseLabels: ["First blank", "Second blank", "Third blank"] }],
    ["(a)(ii)", "State TWO ways that remote communities could reduce the volume of household refuse produced by the community.", 2],
    ["(a)(iii)", "Your neighbours throw all their household refuse on a vacant piece of land next to the playground. Explain why this improper disposal of household refuse poses a threat to the health of the community.", 2],
    ["(a)(iv)", "Name TWO diseases that may be caused by this improper disposal of household refuse.", 2],
    ["(b)(i)", "Two methods used in large-scale sewage treatment are activated sludge and biological filter.\n\nWhich component of the treatment plant comes immediately before the activated sludge tank?", 1],
    ["(b)(ii)", "Compare the functioning of the activated sludge and biological filter tanks. Your answer should include TWO similarities and THREE differences.", 5, { responseLabels: ["Similarities", "Differences"] }],
  ] },
  { parts: [
    ["(a)(i)", "To reduce the chances of babies becoming ill, mothers often use sterilization and disinfection.\n\nState TWO differences between sterilization and disinfection.", 4],
    ["(a)(ii)", "Suggest how sterilization and disinfection could be used when caring for a baby. Provide TWO situations for EACH method.", 4],
    ["(b)(i)", "Each time Shoba goes to the beach she gets an ear infection. The doctor prescribes antibiotics for five days but each time, she stops taking the medication after three days, when she is no longer in pain. Now Shoba finds that the antibiotics are not effective anymore.\n\nWhat is meant by the term ‘antibiotic’?", 2],
    ["(b)(ii)", "Explain why the antibiotics are not effective anymore, and suggest the measures that Shoba should take in the future so that the antibiotics would be effective.", 5],
  ] },
  { parts: [
    ["(a)", "The differences among individuals are due to variation.\n\nDistinguish between continuous and discontinuous variation, and give ONE example of EACH type of variation.", 4],
    ["(b)", "Down’s syndrome arises from a chromosomal mutation. How does the chromosome number of a person with Down’s syndrome differ from that of a normal person?", 2],
    ["(c)", "Sex-linked inheritance occurs when the genes are on the sex chromosome. In most cases, the genes are on the X chromosome and not on the Y chromosome.\n\nUse a Punnett square to determine the genotype of the offspring of a cross between a female carrier of red-green colour blindness and a normal male. State the phenotype of EACH offspring.\n\nUse XᴿXʳ to denote the carrier female and XᴿY⁻ to denote the normal male.", 6, {
      drawing: true, drawingLabel: "Punnett square drawing area for Question 6",
      drawingInstructions: "Draw your Punnett square with a mouse or touch. You can also set out the parental genotypes, gametes, offspring combinations and phenotypes in the answer box.",
    }],
    ["(d)(i)", "Cell phone towers have caused some concern because of their close proximity to homes. Suggest the possible\n\ntype of pollution that could result from these towers", 1],
    ["(d)(ii)", "effect of the pollution on humans", 1],
    ["(d)(iii)", "action that humans could take to reduce the effect of the pollution.", 1],
  ] },
];

const answerGuidance = [
  [
    "A points to the larynx, B to the trachea, and C to the smaller airway branches within the lung (bronchus/bronchiole as indicated by the leader tip). Accept the exact airway level shown by the crop.",
    "Asthma is a respiratory disease.",
    "Possible symptoms include wheezing, cough (often at night), chest tightness and shortness of breath. Symptoms vary; give two accurate signs.",
    "Use the data: City 25 cases, Countryside A 5, Countryside B 40. Include a title, labelled location and case axes, even scale and correctly plotted bars. Do not imply these counts are population rates without population sizes.",
    "Countryside B has the most cases and is described as having heavy-metal industries; pollutants/irritants may trigger symptoms. The city also has potential traffic or business pollutants, while countryside A may have fewer irritants. The table shows association only; it does not prove the industries caused asthma or control for population size and other triggers.",
    "The graph shows asthma attacks and Sahara dust levels generally rising together from the early months to a peak/plateau around July–September, then both falling; asthma attacks show a December rise while dust continues to fall. Describe trends and note the graph alone cannot prove dust caused attacks.",
  ],
  [
    "A is a white blood cell (leukocyte) and B is a red blood cell (erythrocyte).",
    "White blood cells defend the body against pathogens, for example by phagocytosis or antibody production. Red blood cells carry oxygen mainly using haemoglobin.",
    "Fibrinogen is soluble in blood plasma; fibrin is insoluble and forms threads that make the clot mesh.",
    "Show a reduced/narrower arterial lumen from vasoconstriction and annotate that nicotine stimulates the sympathetic response, raising heart rate and blood pressure. Nicotine does not itself form plaque; long-term smoking also damages vessel lining and increases cardiovascular risk.",
    "Prolonged sitting allows fluid to filter into tissues while reduced leg-muscle movement slows venous return and lymph flow. Tissue fluid can accumulate, making the legs feel heavy; walking activates the muscle pump and supports return of fluid to circulation. Persistent swelling needs clinical assessment.",
  ],
  [
    "A is Bowman's capsule (around the glomerulus); B is the collecting duct.",
    "Bowman's capsule receives the filtrate formed by pressure filtration from glomerular blood. The collecting duct carries filtrate towards the renal pelvis and reabsorbs variable amounts of water under ADH control.",
    "The lungs are another excretory organ; they remove carbon dioxide and water vapour in exhaled air. Accept another organ and correct waste, such as skin—water/salts/urea or liver—bile pigments.",
    "A partially permeable membrane lets small waste molecules and excess ions diffuse between blood and dialysis fluid while retaining blood cells and large plasma proteins. Explain selective passage and the concentration gradient.",
    "Equal glucose concentration prevents net glucose diffusion out of the blood or into it, helping maintain blood glucose while other wastes diffuse according to their gradients. This is a simplified diagram, not a patient's prescription.",
    "High blood solute concentration is detected by hypothalamic osmoreceptors. The posterior pituitary releases more ADH; kidney collecting ducts become more permeable, more water is reabsorbed into blood and a smaller volume of concentrated urine is produced. Thirst may also increase.",
  ],
  [
    "Sewage includes human excreta (urine and faeces), wastewater and other household wastes. Accept scientifically suitable descriptions that account for the three blanks.",
    "Reduce refuse by reusing containers/materials, recycling, composting suitable organic waste, choosing less packaging and repairing items. Give two distinct actions.",
    "Open dumping near a playground attracts flies, rats and mosquitoes, can contaminate soil and water, creates injury/fire hazards and exposes children to pathogens or sharp waste. Explain the health pathway.",
    "Examples include dengue (mosquito breeding), leptospirosis (rodent urine), gastroenteritis, cholera or typhoid from contaminated food/water. Name two plausible diseases linked to unsafe waste disposal.",
    "Primary sedimentation/clarification follows screening and grit removal and comes before the activated-sludge tank; accept the immediately preceding primary settling tank.",
    "Both use microorganisms and oxygen to break down organic matter, lower the biological oxygen demand and produce sludge that must be managed. In activated sludge, sewage is mixed/aerated with suspended microbial flocs; in a biological filter, wastewater trickles over media carrying an attached biofilm. Give two shared features and three accurate differences.",
  ],
  [
    "Sterilization destroys all forms of microbial life, including bacterial spores, when properly performed. Disinfection reduces or inactivates many disease-causing microorganisms on objects/surfaces but may not destroy spores. Sterilization is the stronger process; distinguish method, target and result.",
    "Sterilize feeding bottles, teats or equipment that contacts prepared feeds using an appropriate validated method. Disinfect cleaned changing surfaces, toys or high-touch surfaces with a safe product as directed. Give two suitable situations for each, keeping chemicals away from babies and food.",
    "An antibiotic is a medicine that kills bacteria or stops bacterial growth; it does not treat viral infections such as colds or flu.",
    "Bacterial resistance can arise when resistant bacteria survive and multiply; missed doses or stopping contrary to the clinician's instructions can contribute, but this story alone does not prove the cause of treatment failure. She should not reuse someone else's medicine, should take antibiotics only when prescribed, follow the prescriber's current directions (including any change in duration), and seek review if symptoms recur or treatment fails. Avoid the blanket claim that every course must always be finished regardless of updated clinical advice.",
  ],
  [
    "Continuous variation shows a range of values (for example height or body mass), usually influenced by many genes and environment. Discontinuous variation falls into distinct categories (for example ABO blood group), commonly determined by particular gene variants. Give one example of each.",
    "The usual form of Down syndrome is trisomy 21: 47 chromosomes rather than the usual 46. Some people have translocation or mosaic forms, so avoid describing every case as the same chromosome arrangement.",
    "Gametes: mother Xᴿ or Xʳ; father Xᴿ or Y. Offspring: XᴿXᴿ (daughter, normal colour vision), XᴿXʳ (daughter, carrier with typical colour vision), XᴿY (son, normal colour vision), XʳY (son, red-green colour blindness). Each is 25% under the stated simple model; among sons, half are expected to be affected.",
    "The relevant exposure is radiofrequency electromagnetic radiation, a form of non-ionising radiation. The paper does not establish that compliant mobile towers cause disease; do not assert cancer or mutation as proven effects.",
    "No adverse human effect is established by the paper's scenario; RF at sufficiently high intensity can heat tissue, while ordinary public exposure under limits is much lower. Do not diagnose symptoms or claim inevitable harm from proximity alone.",
    "Use accurate public information and require operators to meet exposure standards; keep people out of restricted areas close to antennas. Do not recommend unsupported treatments or imply that moving homes is medically necessary.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2014, session: "JAN", title: "January 2014 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Use the figures and tables where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2014 JAN.pdf",
    uniqueQuestionPdfPages: [[3, 4, 5, 6], [7, 8, 9], [11, 12, 13], [14, 15], [16, 17, 18], [19, 20, 21]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2014-JAN-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "e886a3af9340bb5b570580c9c60072934c5dcbae1ef67327d01589c5959c6dff",
    scientificReviewSources: [
      { url: "https://www.who.int/news-room/fact-sheets/detail/asthma", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "1(b)-1(d)", note: "Asthma symptoms and common irritant triggers such as dust, smoke and air pollution; a graph alone cannot diagnose or prove cause." },
      { url: "https://www.who.int/teams/environment-climate-change-and-health/radiation-and-health/non-ionizing/wireless", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "6(d)(i)-6(d)(iii)", note: "Radiofrequency emissions from base stations are non-ionizing; current evidence does not establish the claimed health effects from typical public exposure." },
      { url: "https://www.who.int/news/item/30-04-2014-who-s-first-global-report-on-antibiotic-resistance-reveals-serious-worldwide-threat", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "5(b)(i)-5(b)(ii)", note: "Use antibiotics only when prescribed; resistance is in microorganisms, not a person's body. Follow the clinician's directions rather than an absolute, context-free stop/finish rule." },
    ],
    editorialNotes: [
      "PDF page 10 intentionally says ‘Nothing has been omitted’; it is not a missing question page.",
      "Figure 2 shows January to February across fourteen plotted month positions even though the introduction says ‘year-long’. Preserve the source graph and judge trend descriptions against its actual data.",
      "Question 2(c) needs grading that distinguishes nicotine-related vasoconstriction from longer-term atherosclerotic plaque, rather than treating nicotine as a plaque deposit.",
      "Figure 7 uses a simplified dialysis-fluid glucose comparison. Review the model's concentration gradient without presenting it as an individual patient's clinical prescription.",
      "Question 5 preserves historical medical scenarios. Before grading, check current infection-control and antibiotic guidance; distinguish bacterial resistance from a person's body becoming resistant and do not promise that an earlier stop is the sole possible cause of treatment failure.",
      "Question 6(b) uses historical ‘normal person’ wording and a simplified chromosome-number comparison. Review guidance must account for the usual trisomy-21 model and recognise translocation/mosaic forms without demeaning language.",
      "Question 6(d) does not establish a health effect from ordinary compliant mobile-tower exposure. A reviewed rubric must distinguish non-ionising radiofrequency signals from ionising radiation and avoid awarding unsupported claims that towers necessarily cause cancer or mutation.",
      "SPARK-authored teaching guidance is included for all 33 parts. It corrects the tobacco/plaque conflation, qualifies the study's asthma/dust and asthma-case comparisons, follows current antibiotic-use nuance, and does not assert unsupported mobile-tower harms. It is not an official CXC scheme; written scores remain disabled pending calibration.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks,
      guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2014_JAN_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1, rule, authoredBySpark: true, sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
