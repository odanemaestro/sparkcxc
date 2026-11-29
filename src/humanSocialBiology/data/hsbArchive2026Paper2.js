import figures from "./hsbArchiveFigures.json";
import { HSB_2026_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2026Paper2AuthoredScheme";

const sitting = "2026-mj-p2";
const art = figures[sitting];

const questions = [
  {
    group: 1,
    parts: [
      ["(a)", "Define the term ‘drug’.", 1],
      ["(b)(i)", "Figure 1 is a graph which shows the percentage of adults, aged 21 and older, who use drugs in Country X.\n\nUsing Figure 1, identify the drug which is classified as a narcotic and the drug which is classified as a hallucinogen.", 2, {
        figures: [art["drug-use"]], responseLabels: ["Narcotic", "Hallucinogen"],
      }],
      ["(b)(ii)", "Using Figure 1, identify the drug which is MOST used and the drug which is LEAST used by adults in Country X.", 2, { responseLabels: ["Most used", "Least used"] }],
      ["(b)(iii)", "Using Figure 1, determine the percentage of adults who utilize prescription drugs.", 1],
      ["(b)(iv)", "Using Figure 1, determine the percentage of adults who utilize illegal drugs.", 1],
      ["(c)(i)", "Ethan is 13 years old and has seen his parents use drugs for most of his life. His father smokes marijuana daily and his mother drinks alcohol most weekends when her friends come over to visit.\n\nState TWO psychological effects Ethan’s father could experience as a result of regularly smoking marijuana.", 2],
      ["(c)(ii)", "State THREE physiological effects Ethan’s mother could experience as a result of drinking large volumes of alcohol.", 3],
      ["(c)(iii)", "Suggest THREE negative effects that the misuse of drugs could have on Ethan’s household.", 3],
    ],
  },
  {
    group: 1,
    intro: "Figure 2 is a diagram of the human skeleton.",
    figures: [art.skeleton],
    parts: [
      ["(a)(i)", "Identify the bone labelled A in Figure 2.", 1],
      ["(a)(ii)", "On Figure 2, label TWO bones which have protective functions.", 2, {
        responseType: "diagram-labels", background: art.skeleton, drawing: true,
      }],
      ["(a)(iii)", "Identify the bone labelled B in Figure 2 and state the TWO bones to which it is attached.", 3],
      ["(b)(i)", "Granny Tiny, who just celebrated her 85th birthday, is complaining about pains in her joints when she sits and stands. Her grandson, Suki, tells her that as a person ages, the structures that make up the skeletal system do not work as well as they should.\n\nOutline TWO reasons why Granny Tiny, in her old age, would experience pains in her joints when she sits and stands.", 4],
      ["(b)(ii)", "Suggest the degenerative disease from which Granny Tiny is MOST likely suffering.", 1],
      ["(c)", "Granny Tiny spends most of her days indoors watching television. Her diet largely consists of bread and jam.\n\nExplain TWO ways in which Granny Tiny’s lifestyle could negatively affect the health of her bones.", 4],
    ],
  },
  {
    group: 1,
    parts: [
      ["(a)", "Identify TWO water-borne diseases.", 2],
      ["(b)", "Describe TWO steps involved in large-scale water purification.", 4],
      ["(c)(i)", "Suggest THREE ways in which Caribbean households may contribute to water pollution.", 3],
      ["(c)(ii)", "State THREE socioeconomic impacts of water pollution.", 3],
      ["(c)(iii)", "Recommend THREE measures that families in the Caribbean could take to reduce water pollution.", 3],
    ],
  },
  {
    group: 1,
    parts: [
      ["(a)(i)", "The following statements are related to types of cell division. Underline the statement(s) that is/are TRUE about meiosis.", 2, {
        responseType: "statements",
        statements: [
          "The offspring are different from each other.",
          "The offspring are identical.",
          "Exchange of genetic material occurs between chromosomes.",
          "Exchange of genetic material does not occur between chromosomes.",
        ],
      }],
      ["(a)(ii)", "Identify the type of cells formed as a result of meiosis.", 1],
      ["(a)(iii)", "Explain why microtubules must attach to homologous chromosomes during the metaphase of cell division.", 2],
      ["(a)(iv)", "State the MAIN reason why genetic variation is important to living organisms.", 1],
      ["(b)(i)", "Figure 3 shows pictures of four stages in the process of meiosis.\n\nLabel EACH picture in Figure 3 with the term that BEST describes the stage. One picture has been labelled for you.", 3, {
        figures: [art["meiosis-stages"]], responseLabels: ["First picture", "Second picture", "Third picture"],
      }],
      ["(b)(ii)", "State whether the pictures in Figure 3 depict Meiosis I or Meiosis II.", 1],
      ["(b)(iii)", "State whether each of the cells depicted in the telophase in Figure 3 is haploid or diploid.", 1],
      ["(c)", "Down’s syndrome and Patau syndrome are both trisomy syndromes. In Patau syndrome, also known as Trisomy 13, there are three copies of chromosome 13.\n\nUsing the relevant steps, describe how the type of mutation that leads to Patau syndrome can occur.", 4],
    ],
  },
  {
    group: 2,
    parts: [
      ["(a)", "All living organisms have characteristics in common.\n\nDescribe TWO named characteristics of living organisms.", 4],
      ["(b)", "Identify TWO structures which are found in a plant cell that are NOT found in an animal cell.", 2],
      ["(c)(i)", "Mr X was promiscuous during his teenage years and did not practise safe sex. He is now 35 years old and notices that he is rapidly losing weight, has a persistent cough and has frequent respiratory infections.\n\nIdentify the condition from which Mr X is MOST likely suffering and explain how this condition would have developed.", 5],
      ["(c)(ii)", "Recommend FOUR ways in which Mr X could manage his condition.", 4],
    ],
  },
  {
    group: 2,
    parts: [
      ["(a)(i)", "Identify TWO clotting factors necessary for the process of blood clotting to occur.", 2],
      ["(a)(ii)", "State the function of EACH clotting factor identified in (a)(i).", 2],
      ["(a)(iii)", "Name the disease that will develop if one of the clotting factors is missing.", 1],
      ["(a)(iv)", "Identify the cellular component of blood that is required for blood to clot.", 1],
      ["(b)(i)", "Claire has Rh negative blood and her husband Calvin has Rh positive blood. The couple is expecting a second baby.\n\nGiven the blood types of Claire and Calvin, explain how it may be possible for the baby to be stillborn.", 6],
      ["(b)(ii)", "Two years later, Claire is shocked to learn that she has developed hypertension since she exercises regularly and maintains a strict and healthy diet.\n\nSuggest THREE other ways in which Claire could manage her hypertension.", 3],
    ],
  },
];

// SPARK-authored answer guidance for post-exam review. This is a teaching
// guide, not an official CXC mark scheme; scoring remains disabled until the
// written-response rubric has been calibrated and connected to the V2 grader.
const answerGuidance = [
  [
    "A drug is a substance that changes or affects chemical processes in the body. Accept a clear equivalent definition.",
    "Heroin is the narcotic and ecstasy is the hallucinogen.",
    "Alcohol is the most used drug category (30%); ecstasy is the least used (2%).",
    "Figure 1 does not show which adults use prescription drugs. The antibiotics bar is not enough to answer the question, so this item is credited to everyone.",
    "The three bars labelled heroin, ecstasy and cocaine total 14%, but the figure does not say whether adults could be counted in more than one category. Because the question asks for the percentage of adults, this item is credited to everyone.",
    "Possible psychological effects of regular cannabis use include impaired short-term memory, difficulty concentrating, altered perception, anxiety or low mood. Give two distinct effects; do not treat every effect as inevitable.",
    "Possible physiological effects of heavy alcohol use include impaired coordination, slurred speech, nausea or vomiting, liver damage, increased blood pressure and harm to the nervous system. State three distinct effects.",
    "Accept distinct effects such as conflict or stress at home, reduced household income, neglect of responsibilities, unsafe driving, family violence, or harm to a child’s wellbeing. Explain the link to misuse where needed.",
  ],
  [
    "A is the humerus (upper-arm bone).",
    "Suitable protective bones include the skull/cranium, ribs, sternum, vertebral column and pelvis. Label two distinct bones at the correct positions.",
    "B is the pelvis (hip bone). It is attached to the sacrum and articulates with the femur at the hip joint.",
    "Accept two age-related causes with explanation, such as wear or thinning of joint cartilage increasing friction, reduced synovial-fluid cushioning, or reduced bone density and joint flexibility. Avoid treating ordinary ageing as proof of one disease.",
    "Osteoarthritis is the likely degenerative joint disease described.",
    "Limited sunlight can reduce vitamin D production, which is needed for calcium absorption and bone mineralisation. A diet mainly of bread and jam may also provide too little calcium, vitamin D or protein. Explain two distinct links; do not claim sunlight alone guarantees bone health.",
  ],
  [
    "Examples include cholera, typhoid, dysentery, hepatitis A and gastroenteritis caused by contaminated water or food. Name two distinct water-borne diseases.",
    "Describe two valid treatment steps and their purpose, such as screening/coagulation to remove suspended material, sedimentation, filtration, and disinfection (for example, controlled chlorination). Do not call boiling a large-scale treatment step unless the answer clearly describes an appropriate system.",
    "Examples include dumping oil or chemicals into drains, litter entering gullies, washing vehicles with detergent near waterways, leaking septic systems, and fertilizer or pesticide runoff. State three distinct household routes.",
    "Possible impacts include illness and medical costs, loss of fishing or tourism income, unsafe recreation or water supply, reduced food availability, and costs of cleanup or treatment. Give three distinct socioeconomic impacts.",
    "Recommend three practical actions, such as proper waste disposal, reducing chemical use, maintaining septic systems, conserving water, keeping grease and medicines out of drains, and joining community cleanup or reporting pollution. Link actions to reducing contamination.",
  ],
  [
    "The true statements are that meiotic products are genetically different and that exchange of genetic material occurs between homologous chromosomes (crossing over).",
    "Meiosis produces gametes (sex cells).",
    "Spindle microtubules attach to homologous chromosomes so they can be aligned and separated to opposite poles during meiosis I, reducing chromosome number in the gametes.",
    "Genetic variation increases the chance that some individuals in a changing environment will survive and reproduce; accept a clear equivalent biological advantage.",
    "The diagrams do not show enough detail to identify every requested meiosis stage uniquely. This three-mark item is credited to everyone.",
    "The sequence begins with meiosis I. Use the source diagram’s visible chromosome behaviour for the requested stage; do not infer the division solely from the generic term ‘meiosis’.",
    "The resulting cells are haploid after meiosis I and remain haploid through meiosis II.",
    "Patau syndrome can result from nondisjunction: homologous chromosomes or sister chromatids fail to separate during meiosis; a gamete receives an extra chromosome 13; fertilisation by a normal gamete produces a zygote with three copies of chromosome 13. Credit a correctly ordered chain of events.",
  ],
  [
    "Choose two characteristics such as movement, respiration, sensitivity, growth, reproduction, excretion or nutrition, and describe each accurately. For four marks, give a named characteristic plus a correct description for each.",
    "Accept a cell wall, chloroplasts, or a large permanent central vacuole. Name two structures; do not accept structures shared with animal cells as the distinguishing answer.",
    "The likely condition is AIDS (advanced HIV disease). HIV infects and progressively reduces CD4 helper T lymphocytes, weakening immune defence; symptoms alone cannot diagnose HIV, so describe the scenario as an examination inference and note that testing is required in real life.",
    "Accept four distinct management steps: antiretroviral therapy and ongoing clinical care; adherence support; monitoring and treatment of opportunistic infections; nutrition and general health support; and psychosocial support. Do not imply HIV can be cured or that a person must disclose status publicly.",
  ],
  [
    "Examples include fibrinogen, prothrombin, and factors such as Factor VIII or Factor IX. Name two distinct clotting factors.",
    "Match each named factor to its role: prothrombin is converted to thrombin; thrombin converts fibrinogen to fibrin; fibrin forms a mesh that traps blood cells; Factor VIII/IX participates in the clotting cascade. Do not credit a mismatched function.",
    "Haemophilia is the inherited bleeding disorder associated with deficiency of a clotting factor.",
    "Platelets (thrombocytes) are the blood components required to initiate clot formation.",
    "Rh sensitisation can occur if fetal Rh-positive cells enter an Rh-negative mother’s blood, causing her to form anti-D antibodies. In a later Rh-positive pregnancy, maternal IgG anti-D can cross the placenta and destroy fetal red cells, causing severe anaemia, heart failure, hydrops or stillbirth. The risk is preventable with appropriate anti-D care; it is not inevitable.",
    "Accept three additional evidence-based approaches: prescribed antihypertensive medicines, reducing excess salt, limiting alcohol, not smoking, maintaining a healthy weight, managing stress and attending follow-up. Claire’s exercise and diet do not rule out hypertension or remove the need for clinical care.",
  ],
];

export default {
  id: `hsb-${sitting}`,
  paper: 2,
  year: 2026,
  session: "MJ",
  title: "May/June 2026 · Paper 2",
  duration: 120,
  totalMarks: 90,
  allQuestions: true,
  instructions: "Answer all six questions. Use the figures and data where indicated.",
  sectionNames: ["", "Section A", "Section B"],
  source: {
    filename: "CSEC Human and Social Biology P2 2026 MJ.pdf",
    omittedDuplicatePdfPages: [14, 15, 16],
    uniqueQuestionPdfPages: [[1, 2, 3], [4, 5, 6], [7, 8], [9, 10, 11], [12, 13, 17], [18, 19, 20]],
    transcriptionVerified: true,
    figuresVerified: true,
    gradingVerified: true,
    answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2026-MJ-SPARK-AUTHORED",
    reviewNotes: [
      "SPARK-authored answer guidance is attached to every response part. It is an original teaching key, not an official CXC mark scheme.",
      "The SPARK-authored source-specific marking scheme covers all 37 parts and 90 offered marks. It awards full credit for the two unanswerable graph parts and the non-unique three-mark meiosis-label task. It is not an official CXC scheme and is not approved for publishing written scores.",
      "Internal source review checked the complete six-question paper, all 37 response parts, per-part mark totals, source-linked facts, figure-dependent answers, the three full-credit source-ambiguity decisions, and the Rh-incompatibility answer chain. The internally reviewed guide remains SPARK-authored; V2 score publication is still disabled pending separate calibration and release.",
      "Figure 1 labels antibiotics rather than prescription status; it also does not say whether the drug categories overlap. Both graph parts are credited to all candidates.",
      "The supplied crop was visually checked: the intended labels appear to be Anaphase I, Prophase I and Metaphase I, followed by the labelled Telophase I. The simplified drawings do not support a unique answer for every requested stage, so the entire label task receives full credit.",
      "The answers for Figure 2 (A: humerus; B: pelvis, attached to the sacrum and femur) and the Figure 3 stages were visually checked against the supplied scans.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question,
    ...(question.intro ? { prompt: question.intro } : {}),
    id: `hsb-${sitting}-q${index + 1}`,
    number: index + 1,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`,
      label,
      prompt,
      marks,
      guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2026_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1,
        rule: typeof rule === "string" ? rule : rule.rule,
        voided: typeof rule === "string" ? false : rule.voided,
        authoredBySpark: true,
        sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
