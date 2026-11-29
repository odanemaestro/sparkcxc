import figures from "./hsbArchiveFigures.json";
import { HSB_2022_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2022Paper2AuthoredScheme";

const sitting = "2022-mj-p2";
const art = figures[sitting];
const questions = [
  { prompt: "Figure 1 shows an image of a blood smear.", figures: [art["blood-smear"]], parts: [
    ["(a)", "Identify the blood component labelled A and state its function.", 2, { responseLabels: ["Blood component A", "Function"] }],
    ["(b)(i)", "Identify the MOST abundant cell shown in Figure 1.", 1],
    ["(b)(ii)", "State the MAIN function of the cell identified in (b)(i) and give TWO ways in which it is adapted for its function.", 3],
    ["(c)(i)", "Table 1 and Table 2 show the number of males and females, aged 18–50 years, who tested positive for the herpes simplex type 2 virus and human papillomavirus (HPV), respectively, in a certain country.\n\nFrom Table 1, identify the age group among the males which had the HIGHEST incidence of herpes simplex type 2.", 1, { tables: [
      { caption: "TABLE 1: MALES AND FEMALES WITH HERPES SIMPLEX TYPE 2", rowHeading: "Age Group (years)", columns: ["Number of Males with Herpes Simplex Type 2", "Number of Females with Herpes Simplex Type 2"], rows: [["18–25", "190", "145"], ["26–33", "125", "115"], ["34–41", "170", "191"], ["42–50", "95", "80"]] },
      { caption: "TABLE 2: MALES AND FEMALES WITH HUMAN PAPILLOMAVIRUS (HPV)", rowHeading: "Age Group (years)", columns: ["Number of Males with Human Papillomavirus", "Number of Females with Human Papillomavirus"], rows: [["18–25", "125", "160"], ["26–33", "105", "115"], ["34–41", "140", "160"], ["42–50", "95", "80"]] },
    ] }],
    ["(c)(ii)", "Explain why a high incidence of herpes simplex type 2 in the age group identified in (c)(i) would be a public health concern.", 3],
    ["(c)(iii)", "Based on the data in Table 2, state whether the human papillomavirus is more prevalent in males or females.", 1],
    ["(c)(iv)", "Explain how the high prevalence of the human papillomavirus among males and females can impact the economy of that country.", 4],
  ] },
  { parts: [
    ["(a)", "Write the balanced chemical equation for the process of photosynthesis.", 2],
    ["(b)(i)", "Figure 2 shows a diagram of the carbon cycle.\n\nIdentify the processes labelled X, Y and Z in Figure 2.", 3, { figures: [art["carbon-cycle"]], responseLabels: ["X", "Y", "Z"] }],
    ["(b)(ii)", "Name ONE organism which causes decomposition in Figure 2.", 1],
    ["(c)(i)", "The residents in a village clear land for agriculture by burning away trees, shrubs and grass.\n\nDiscuss how this practice could contribute to global warming.", 4],
    ["(c)(ii)", "Explain ONE way in which global warming could impact Caribbean territories.", 2],
    ["(c)(iii)", "Suggest THREE ways in which carbon emissions could be reduced.", 3],
  ] },
  { prompt: "Figure 3 shows four stages in the process of mitosis.", figures: [art.mitosis], parts: [
    ["(a)(i)", "Define the term ‘mitosis’.", 2],
    ["(a)(ii)", "Identify the stage, A, B, C or D, in Figure 3 which shows the telophase.", 1],
    ["(a)(iii)", "State the type of reproduction in which mitosis takes place.", 1],
    ["(a)(iv)", "State TWO features of the process of mitosis.", 2],
    ["(b)(i)", "Figure 4 shows a comparison of the contraceptive methods used and the number of pregnancies in women between the ages of 15 and 40 years.\n\nIdentify the contraceptive method which resulted in the LEAST number of pregnancies and explain why this method is the MOST effective.", 3, { figures: [art["contraceptive-graph"]] }],
    ["(b)(ii)", "Identify the contraceptive method which resulted in the GREATEST number of pregnancies and explain why this method is the LEAST effective.", 3],
    ["(b)(iii)", "State which of the other contraceptive methods in Figure 4 was shown to be as effective as the pill.", 1],
    ["(b)(iv)", "Suggest TWO reasons why the degree of effectiveness for the pill as shown in Figure 4 is not as high as expected.", 2],
  ] },
  { parts: [
    ["(a)", "Distinguish between a ‘pandemic’ and an ‘epidemic’.", 2],
    ["(b)", "Table 3 shows selected drugs and their classification. Complete Table 3 by inserting a missing drug or its classification. The first row has been completed for you.", 2, {
      table: { caption: "TABLE 3: CLASSIFICATION OF SELECTED DRUGS", rowHeading: "Drug", columns: ["Classification"], rows: [["Cocaine", "Stimulant"], ["__________", "Sedative"], ["Heroin", "__________"]] }, responseLabels: ["Drug classified as a sedative", "Classification of heroin"],
    }],
    ["(c)(i)", "Figure 5 is a graph which shows trends observed in the smoking of cigarettes and the practice of vaping among secondary school students in a certain country.\n\nState ONE healthy trend and ONE unhealthy trend that can be observed from the graph in Figure 5.", 2, { figures: [art["smoking-vaping"]], responseLabels: ["Healthy trend", "Unhealthy trend"] }],
    ["(c)(ii)", "Nicotine impairs brain development resulting in a lack of focus and poor judgement. Explain ONE social impact and ONE economic impact that could result from the unhealthy trend observed in Figure 5.", 4, { responseLabels: ["Social impact", "Economic impact"] }],
    ["(c)(iii)", "Studies have shown that vaping leads to an increased number of bacteria on the teeth. Suggest the dental problem that persons who vape are MOST likely to develop. Explain your answer.", 3],
    ["(c)(iv)", "State TWO other negative health effects that could result from the practice of vaping.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Briefly describe EACH of the following processes in the water cycle:\n\n(i) Evaporation", 1],
    ["(a)(ii)", "Condensation", 1],
    ["(a)(iii)", "Precipitation", 1],
    ["(a)(iv)", "Filtration", 1],
    ["(b)(i)", "Lana lives in a village near to an airport. Although each house in the village has its own septic tank, water from pipes and washing machines flows freely into the gutters of the roads. After heavy rains, the water by the beach near to the village becomes cloudy. The sanitation service collects garbage once every three weeks, which results in the accumulation of large piles of garbage bags between collection dates.\n\nDefine the term ‘pollution’.", 2],
    ["(b)(ii)", "List THREE types of pollution that Lana’s village experiences and state ONE likely impact of EACH type of pollution.", 6],
    ["(b)(iii)", "Suggest THREE ways in which the residents in Lana’s village could reduce the negative impacts of pollution.", 3],
  ] },
  { prompt: "Figure 6 shows an internal view of the human brain.", figures: [art.brain], parts: [
    ["(a)", "Identify the structures labelled A and B and state ONE function of EACH structure.", 4, { responseLabels: ["A — structure and function", "B — structure and function"] }],
    ["(b)", "State ONE example of a spinal reflex action and ONE example of a cranial reflex action.", 2, { responseLabels: ["Spinal reflex action", "Cranial reflex action"] }],
    ["(c)(i)", "Frank awoke from a three-month coma and must now learn to walk again.\n\nExplain the process that must occur in his nervous system to enable him to take a step.", 5],
    ["(c)(ii)", "Identify the neurotransmitter that is associated with the process in (c)(i) and describe how the signal will move from one neuron to another.", 4],
  ] },
];

// SPARK-authored teaching key for post-exam review. It is not an official CXC
// mark scheme. Historical graphs are interpreted cautiously where denominators
// or source definitions are missing.
const answerGuidance = [
  [
    "A is a platelet (thrombocyte); platelets help form a clot and reduce blood loss.",
    "The most abundant cells are red blood cells (erythrocytes).",
    "Red blood cells transport oxygen using haemoglobin. Adaptations include a biconcave shape for surface area, no nucleus to leave room for haemoglobin, and flexibility to pass through narrow capillaries. Give the function and two linked adaptations.",
    "The 18–25 age group has the highest male count in Table 1 (190). The table gives positive-test counts, not a population incidence rate because denominators and a time interval are not supplied.",
    "A high count could mean more infections and onward transmission, possible complications, and greater demand for testing and treatment. Explain public-health impact without blaming or stigmatizing people with HSV-2.",
    "Summing the supplied Table 2 counts gives 515 females and 465 males, so the count is higher among females. These raw totals do not establish population prevalence without the numbers tested in each group.",
    "Possible economic impacts include treatment and prevention costs, time away from work, reduced productivity, and costs associated with HPV-related disease. Explain a plausible pathway; the table alone does not quantify the economic effect.",
  ],
  [
    "Balanced equation: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (in the presence of light and chlorophyll).",
    "X is carbon fixation/photosynthesis: carbon dioxide is taken from the atmosphere into plant organic matter. Y is plant respiration returning carbon dioxide to the atmosphere. Z is fossil-fuel combustion at the factory releasing carbon dioxide. For X, accept photosynthesis; preserve the diagram’s inaccurate ‘carbon fixation by consumers’ caption as a source error rather than teaching that consumers photosynthesise.",
    "Decomposers include bacteria and fungi.",
    "Burning vegetation releases carbon dioxide and other greenhouse gases; it also removes plants that would absorb carbon dioxide through photosynthesis. Increased greenhouse-gas concentration traps more outgoing heat, contributing to global warming.",
    "Accept a supported Caribbean impact such as sea-level rise increasing coastal flooding/erosion, coral-reef stress, heat-health risks or agricultural/water stress. Explain a climate mechanism and do not claim that a particular hurricane was caused by global warming alone.",
    "Accept three actions such as renewable electricity, efficient transport/public transit, energy conservation, protecting or restoring forests, and reducing methane from waste/agriculture. Give distinct ways that lower emissions or increase carbon storage.",
  ],
  [
    "Mitosis is nuclear division that produces two genetically identical daughter nuclei/cells with the same chromosome number as the parent cell, after DNA replication.",
    "Stage B shows telophase in the supplied figure.",
    "Mitosis occurs in asexual reproduction; it also supports growth and tissue repair.",
    "Features include one division, two daughter cells, genetically identical cells and an unchanged chromosome number. State two distinct features.",
    "Sterilisation has the fewest pregnancies on the graph (zero shown). It is intended as a permanent method that prevents sperm and egg from meeting, but it does not guarantee zero pregnancy in every real-world case. Raw counts in the chart are not rates because the numbers of users differ.",
    "Withdrawal has the greatest pregnancy count in the graph. It is less reliable because timing and control are difficult and sperm may enter the vagina before withdrawal; it does not protect against STIs. Do not infer a population failure rate from raw counts alone.",
    "The implant is shown with a pregnancy count close to that of the pill and is the likely intended comparison. Since participant numbers differ and the chart supplies counts rather than rates, it cannot establish equal effectiveness.",
    "The pill may be less effective in practice if doses are missed or taken inconsistently; vomiting/diarrhoea or interactions with some medicines can also reduce effectiveness. Give two plausible reasons and distinguish correct use from typical use.",
  ],
  [
    "An epidemic is a disease occurrence above the expected level in a community or region; a pandemic is an epidemic that spreads across multiple countries or continents and affects many people.",
    "A sedative example is a barbiturate or benzodiazepine. Heroin is an opioid/narcotic and also has central-nervous-system depressant effects; accept the classification required by the course framework.",
    "Healthy trend: cigarette smoking falls from 36.5% to 7.6%. Unhealthy trend: vaping rises from 16.3% to 26.7% between the shown years. State one of each with the direction supported by the graph.",
    "Social effects can include impaired concentration/judgement affecting school or relationships; economic effects can include health-care costs, lost work/school productivity or spending on nicotine products. Link one effect to the increase shown; avoid claiming that the graph proves an individual outcome.",
    "Dental caries (tooth decay) or gum disease may become more likely; increased bacterial growth can contribute to plaque, but the graph/question does not establish a diagnosis for an individual. Explain the link.",
    "Possible harms include nicotine dependence, airway/lung irritation, cough, cardiovascular effects or exposure to harmful aerosols. State two distinct risks and do not assume every vape contains nicotine.",
  ],
  [
    "Evaporation is the change of liquid water into water vapour, usually from a surface as it gains heat.",
    "Condensation occurs when water vapour cools and changes into liquid droplets.",
    "Precipitation is water falling from clouds to Earth as rain or other forms of frozen/liquid water.",
    "Filtration/percolation is water moving down through soil or porous rock, where some particles may be trapped; it is distinct from the phase changes in evaporation and condensation.",
    "Pollution is the harmful contamination or alteration of the environment by substances or forms of energy.",
    "The village experiences noise pollution from the airport, water pollution from greywater/runoff reaching gutters and the beach, and land pollution from accumulated garbage. Link each type to a likely impact such as hearing/sleep disturbance, contaminated bathing water or illness, and pests/odour/injury.",
    "Residents can improve wastewater handling, maintain septic systems, keep greywater out of gutters, reduce/reuse/recycle waste, store garbage securely, compost suitable organic waste and coordinate cleanups. Give three practical actions that reduce the identified impacts.",
  ],
  [
    "A is the medulla oblongata/brainstem region, which controls involuntary functions such as breathing and heart rate; B is the cerebellum, which coordinates movement and balance. Check that each function matches the labelled structure.",
    "Spinal reflex: withdrawing a hand from a hot object or the knee-jerk reflex. Cranial reflex: blinking or pupil constriction in bright light. Match each example to the correct pathway.",
    "Walking requires coordinated voluntary motor signals: the brain plans movement, motor pathways send impulses through the spinal cord and motor neurons, and skeletal muscles contract in a coordinated sequence. Practice can support relearning and neural adaptation; do not describe walking as a single simple reflex.",
    "At a neuromuscular junction, motor-neuron impulses release acetylcholine, which crosses the synaptic gap and binds receptors on muscle to trigger contraction. Neuron-to-neuron synapses use neurotransmitters released from one neuron and received by receptors on the next; different synapses use different transmitters, so acetylcholine is not the sole transmitter for walking.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2022, session: "MJ", title: "May/June 2022 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Each question is worth 15 marks. Use the figures and tables where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2022 MJ.pdf",
    uniqueQuestionPdfPages: [[3, 4, 5], [6, 7], [8, 9, 10], [11, 12, 13], [14, 15, 16], [17, 18, 19]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true,
    answerKeyAuthored: true, authoredSchemeId: "HSB-P2-2022-MJ-SPARK-AUTHORED",
    scientificReviewSources: [
      { url: "https://pubmed.ncbi.nlm.nih.gov/32683796/", checkedOn: "2026-11-28", supports: "In-vitro evidence that e-cigarette vapor can promote Streptococcus mutans growth, adhesion and biofilm formation; does not by itself establish clinical disease in an individual." },
      { url: "https://pubmed.ncbi.nlm.nih.gov/35126020/", checkedOn: "2026-11-28", supports: "Pilot observational study of oral bacterial changes in e-cigarette users; findings support cautious phrasing, not a deterministic diagnosis." },
    ],
    editorialNotes: [
      "All source question pages were visually reviewed. The instruction cover is PDF page 2; questions begin on PDF page 3, printed page 4. Question 1's two infection tables and Question 4's classification table remain digital. The handwritten-looking shading, curves, patterns, scales and labels in the six figures are preserved without surrounding question text or marks.",
      "Question 1 uses incidence/prevalence loosely for positive-test counts. Without tested-population denominators or a defined time interval, the supplied tables do not establish population rates. Feedback should distinguish the requested count comparison from broader epidemiological inference, and avoid stigmatising people with HPV or HSV.",
      "Figure 2 labels the transfer to consumers as carbon fixation. Preserve the historical diagram but explain ingestion/feeding rather than photosynthetic fixation by consumers. Question 2's Caribbean impacts should be supported by an explained climate mechanism, not a claim that every hurricane or flood has one cause.",
      "Figure 3 appears to repeat a metaphase-like drawing in A and C. Retain the printed A–D images and labels rather than silently redrawing them. The requested telophase drawing B remains distinct.",
      "Question 3(b) supplies differing numbers of women for each method. Raw pregnancy counts cannot generally rank method effectiveness without considering denominators, time and use. Grading must accept justified rate-based reasoning and distinguish this historical chart from real contraceptive-effectiveness guidance; do not claim sterilisation or any method guarantees zero future pregnancy.",
      "Question 4's vaping graph and wording are historical source material. Review should distinguish nicotine-specific developmental effects from vaping without nicotine, and avoid claiming that the chart alone proves individual outcomes. Review the dental mechanism and accepted alternatives against primary health sources before grading approval.",
      "Question 5's source term filtration is retained; distinguish percolation through soil from evaporation and condensation. The curved scan's paragraph was read at full resolution, including ‘its own’, ‘gutters of the roads’ and ‘becomes cloudy’.",
      "The brain's source credit is preserved as digital caption text. Question 6 must distinguish voluntary movement pathways, reflexes, neuron-to-neuron synapses and the neuromuscular junction; do not imply a single neurotransmitter explains every central synapse involved in walking.",
      "SPARK-authored answer guidance is present for all response parts. This is a teaching key, not an official CXC scheme. The guidance distinguishes count from incidence/prevalence in the infection tables and contraception graph, corrects the consumer-carbon-fixation wording, retains the source figure's repeated metaphase-like drawing, qualifies vaping and dental claims, and separates voluntary walking pathways from spinal/cranial reflexes. V2 grading remains disabled pending calibration.",
      "Internal review checked all six questions, 38 response parts and 90 marks against the scanned source, including the incomplete denominators, repeated metaphase-like figure, source-specific arrows, and cognitive/clinical caveats. The dental response is qualified: primary in-vitro and pilot observational findings support bacterial/biofilm plausibility, not a certain clinical outcome for every vaper. Automated score publication remains disabled pending separate V2 calibration and release.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`,
      label,
      prompt,
      marks,
      guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2022_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1,
        rule,
        authoredBySpark: true,
        sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
