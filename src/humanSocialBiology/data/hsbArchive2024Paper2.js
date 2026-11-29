import figures from "./hsbArchiveFigures.json";
import { HSB_2024_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2024Paper2AuthoredScheme";

const sitting = "2024-mj-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)(i)", "Justin is an amateur boxer. His trainer advises him that in order to increase his energy levels, he should consume a diet that contains more complex carbohydrates such as sweet potato and cassava, which are rich in starch.\n\nName the test that Justin could use to determine the presence of starch in his diet and state the colour of the precipitate formed if starch is present.", 2, { responseLabels: ["Test for starch", "Positive colour"] }],
    ["(a)(ii)", "Identify TWO foods that are rich in starch, other than sweet potato and cassava.", 2],
    ["(a)(iii)", "State which TWO of the following foods Justin should consume for growth and repair of his muscle tissue: chicken, plantain, tomato, lentil peas.", 2],
    ["(b)(i)", "Table 1 shows the number of children (in hundreds) who suffer from nutritional deficiency diseases in two countries, Country X and Country Y.\n\nOn the grid provided in Figure 1 on page 7, draw a bar graph to represent the data shown in Table 1.", 4, {
      table: { caption: "TABLE 1: NUMBER OF CHILDREN SUFFERING FROM NUTRITIONAL DEFICIENCY DISEASES IN TWO COUNTRIES, X AND Y", rowHeading: "Nutritional Deficiency Disease", columnGroup: "Number of Children (in hundreds)", columns: ["Country X", "Country Y"], rows: [["Marasmus", "65", "55"], ["Kwashiorkor", "70", "45"], ["Night blindness", "35", "25"], ["Rickets", "20", "30"]] },
      drawing: true, background: art["graph-grid"], drawingLabel: "Nutritional deficiency bar graph drawing area for Question 1", drawingInstructions: "Plot both countries on the supplied grid. You may describe your title, axes, scale, key and bar heights in the answer box.",
    }],
    ["(b)(ii)", "From your graph, identify the country which had the HIGHER incidence of BOTH marasmus and kwashiorkor.", 1],
    ["(b)(iii)", "From your graph, identify the country which had the LOWER incidence of diseases overall.", 1],
    ["(b)(iv)", "State the major micronutrient that is lacking in the diets of the children in Country X and the major micronutrient that is lacking in the diets of the children in Country Y.", 2, { responseLabels: ["Country X", "Country Y"] }],
    ["(c)", "Suggest ONE disease that could develop as a result of overeating.", 1],
  ] },
  { parts: [
    ["(a)", "All living organisms share common characteristics.\n\nComplete Table 2 by inserting the characteristic of life that corresponds with EACH definition.", 4, { responseGrid: {
      caption: "TABLE 2: CHARACTERISTICS OF LIVING THINGS", rowHeading: "Definition of Characteristic", rowHeadingPosition: "last", columns: ["Characteristic of Life"], rows: [
        { label: "(i) The ability of an organism to detect and react to a stimulus", cells: [null] },
        { label: "(ii) The removal of waste products, produced by metabolism, from the body", cells: [null] },
        { label: "(iii) The release of energy from food substances to do work in the body", cells: [null] },
        { label: "(iv) The removal of undigested waste products from the body", cells: [null] },
      ],
    } }],
    ["(b)", "Figure 2 shows the four main types of tissue found in the human body, labelled A–D.\n\nUsing letter labels only, identify the type of tissue that is responsible for movement and the type of tissue that is responsible for the protection of body surfaces.", 2, { figures: [art.tissues], responseLabels: ["Movement", "Protection"] }],
    ["(c)(i)", "Seema is a footballer who notices that she tires easily even after very short practice sessions. She researches possible causes of her fatigue and discovers some interesting facts about certain cell organelles.\n\nIdentify the cell organelle in Seema’s body which may not be working adequately and therefore causing her fatigue.", 1],
    ["(c)(ii)", "State the process which occurs in the cell organelle identified in (c) (i) which would prevent Seema’s fatigue.", 1],
    ["(c)(iii)", "Write, in words, an equation that describes the process stated in (c) (ii).", 2],
    ["(c)(iv)", "Seema decides to visit the doctor to be tested to determine the cause of her fatigue. The doctor indicates that her fatigue is not caused by a malfunctioning cell organelle but is the result of a mineral deficiency in her diet.\n\nSuggest the disease that Seema is likely suffering from and state what is occurring in her body as a result of the disease.", 2, { responseLabels: ["Likely deficiency disease", "Effect in the body"] }],
    ["(d)", "The human body consists of several organs and organ systems.\n\nIdentify ONE organ in the body which belongs to two different organ systems and state the names of the TWO organ systems.", 3, { responseLabels: ["Organ", "First system", "Second system"] }],
  ] },
  { parts: [
    ["(a)", "Define the term ‘health’, according to the World Health Organization (WHO).", 2],
    ["(b)", "Identify, by circling, the TWO diseases in the list below which are classified as non-communicable diseases.\n\nMalaria     Cervical cancer     Chlamydia     Influenza     Hypertension", 2, { responseLabels: ["First disease", "Second disease"] }],
    ["(c)", "There are concerns about the increasing global incidence of the viral disease monkey pox. Typically, infected persons will experience the following signs and symptoms.\n\n• Fever\n• Headaches\n• Muscle aches\n• Chills\n• Rash\n\nFrom the list above, identify ONE sign and ONE symptom experienced by a person who is suffering from monkey pox.", 2, { responseLabels: ["(i) Sign", "(ii) Symptom"] }],
    ["(d)", "Explain TWO ways in which the COVID-19 pandemic has impacted societies and economies of the Caribbean.", 4],
    ["(e)(i)", "Human immunodeficiency virus (HIV) is transmitted primarily through sexual contact or body fluids.\n\nExplain TWO ways in which individuals may reduce their risk of contracting HIV.", 4],
    ["(e)(ii)", "State why antibiotics cannot be used to treat HIV infections.", 1],
  ] },
  { prompt: "Figure 3 shows a diagram of a cross-section of the human heart.", figures: [art.heart], parts: [
    ["(a)(i)", "Identify the structure of the heart labelled A and the region of the heart labelled B.", 2, { responseLabels: ["Structure A", "Region B"] }],
    ["(a)(ii)", "Describe the function of the structure of the heart labelled C.", 2],
    ["(a)(iii)", "State the region of the heart in which the pacemaker is located.", 1],
    ["(a)(iv)", "State the function of a pacemaker.", 1],
    ["(b)", "Certain countries within the Caribbean have very high incidences of coronary heart disease (CHD).\n\nDiscuss how ONE named factor contributes to the development of coronary heart disease.", 4],
    ["(c)", "Explain why the walls of the ventricles of the heart may become thicker as a result of coronary heart disease.", 2],
    ["(d)", "Suggest THREE approaches that could be used by governments to reduce the incidence of coronary heart disease.", 3],
  ] },
  { parts: [
    ["(a)", "State TWO sources of water pollution.", 2],
    ["(b)(i)", "Figure 4 shows a diagram of an aquatic ecosystem.\n\nIdentify the process that results in the algal bloom in Figure 4.", 1, { figures: [art["aquatic-ecosystem"]] }],
    ["(b)(ii)", "Explain how the process identified in (b) (i) results in the death of the fish in Figure 4.", 3],
    ["(c)(i)", "Table 3 shows the percentage of pollutants in the air for a city and a rural region.\n\nOutline TWO reasons why the percentage of carbon monoxide is so much higher in the city than in the rural region.", 4, { table: {
      caption: "TABLE 3: AIR POLLUTANTS FOR A CITY AND A RURAL REGION", rowHeading: "Pollutant", columnGroup: "Percentage", columns: ["City", "Rural Region"], rows: [["Carbon monoxide", "60", "25"], ["Sulphur dioxide", "15", "4"], ["Solid particles (dust, etc.)", "8", "1"]],
    } }],
    ["(c)(ii)", "Explain why the percentage of carbon monoxide is so much higher than the percentage of the other pollutants in the rural region.", 2],
    ["(d)", "Recommend THREE ways in which the high levels of pollution in the city can be reduced.", 3],
  ] },
  { parts: [
    ["(a)(i)", "Name ONE excretory product of EACH of the following organs.\n\n(i) Lung", 1],
    ["(a)(ii)", "(ii) Skin", 1],
    ["(a)(iii)", "(iii) Kidney", 1],
    ["(b)(i)", "State which blood vessel carries blood to the kidney.", 1],
    ["(b)(ii)", "Identify the structures in the kidney in which ultrafiltration and reabsorption take place.", 2, { responseLabels: ["Ultrafiltration", "Reabsorption"] }],
    ["(c)", "Manuel and Sonya want to investigate the components of their urine. Each of them collects a urine sample and performs a Biuret’s test and Benedict’s test on the individual samples. Table 4 shows Manuel’s and Sonya’s observations.\n\nUsing the data from Table 4, state the conclusions that can be drawn about Manuel’s and Sonya’s urine, and suggest the diseases for which Manuel and Sonya are at risk.", 6, { table: {
      caption: "TABLE 4: RESULTS OF BIURET’S AND BENEDICT’S TESTS", rowHeading: "", columns: ["Biuret’s Test", "Benedict’s Test"], rows: [["Manuel", "No colour change", "Red"], ["Sonya", "Pinkish colour", "Blue"]],
    } }],
    ["(d)", "Santo is badly injured at work and quickly experiences severe blood loss. He arrives at the emergency room with low blood pressure.\n\nExplain how Santo’s body will respond in order to increase his blood pressure.", 3],
  ] },
];

// SPARK-authored post-exam teaching key. This is not an official CXC scheme;
// the source-specific ambiguities below remain unscored until V2 calibration.
const answerGuidance = [
  [
    "The iodine test is used for starch; a positive result turns blue-black. The source calls this a precipitate, but the colour is due to the starch–iodine complex.",
    "Accept two starchy foods such as rice, bread, yam, cornmeal or cereals, other than the foods named in the question.",
    "Chicken and lentil peas both provide protein needed for growth and repair. Select those two from the list.",
    "Include a clear title, correctly labelled axes, a sensible even scale and accurately plotted bars for all eight values. The source table says counts are in hundreds, while the printed graph caption says ‘per 100’; note the inconsistency and do not treat these counts as population incidence rates.",
    "Country X has the higher values for both marasmus and kwashiorkor: 65 vs 55, and 70 vs 45 (in the table’s stated hundreds).",
    "From the table totals, Country Y is lower overall (55 + 45 + 25 + 30 = 155, versus 190 for Country X). Accept the total comparison rather than selecting one disease row.",
    "The data do not establish a unique micronutrient for either country. This two-mark item is credited to everyone; night blindness can indicate vitamin A deficiency and rickets can be associated with vitamin D or calcium deficiency, but the table does not map one nutrient to each country.",
    "Accept a non-communicable condition linked to overeating such as obesity, type 2 diabetes or cardiovascular disease. Do not imply that diet alone determines an individual diagnosis.",
  ],
  [
    "The four characteristics are sensitivity (responding to a stimulus), excretion (removing metabolic waste), respiration (releasing energy from food), and egestion (removing undigested food). Egestion is not the same as excretion.",
    "Movement is performed by muscle tissue C; protection of body surfaces is performed by epithelial tissue A.",
    "Mitochondria are the organelles where aerobic respiration releases usable energy from food.",
    "The process is aerobic respiration.",
    "Word equation: glucose + oxygen → carbon dioxide + water + energy.",
    "Iron-deficiency anaemia is a likely deficiency disease; too little iron limits haemoglobin production and reduces the blood’s oxygen-carrying capacity. Fatigue alone cannot diagnose anaemia.",
    "The pancreas belongs to both the digestive system (produces digestive enzymes and bicarbonate) and endocrine system (releases hormones such as insulin and glucagon). Accept another organ with two correctly named systems and functions.",
  ],
  [
    "WHO describes health as a state of complete physical, mental and social well-being, not merely the absence of disease or infirmity.",
    "Cervical cancer and hypertension are the two non-communicable diseases in the list. Persistent HPV can be transmitted, but the cancer itself is non-communicable.",
    "A sign is observable or measurable by another person, such as fever measured with a thermometer or a visible rash. A symptom is experienced and reported, such as headache or muscle ache. Accept one of each from the list with this distinction.",
    "Accept two distinct Caribbean social/economic effects, such as school closures and learning disruption, pressure on health services, job or tourism losses, reduced household income, or unequal effects on vulnerable communities. Explain each effect.",
    "Risk reduction includes correct condom use, testing and knowing one’s status, PrEP where clinically appropriate, not sharing needles, and effective HIV treatment that maintains viral suppression. Do not imply that casual contact spreads HIV.",
    "HIV is a virus; antibiotics act against bacteria and do not treat the virus. Antibiotics may be used for an appropriate bacterial co-infection, not for HIV itself.",
  ],
  [
    "A is the aorta. B is the left atrium (the upper chamber on the diagram’s right-hand side).",
    "C is the bicuspid/mitral valve. It prevents blood from flowing backward from the left ventricle into the left atrium when the ventricle contracts.",
    "The heart’s natural pacemaker is in the right atrium, at the sinoatrial node.",
    "A pacemaker initiates electrical impulses that set and coordinate the heart rhythm.",
    "Discuss one named risk factor and its pathway. For example, smoking damages vessel lining and promotes atherosclerosis; high LDL cholesterol contributes to plaque formation; persistent high blood pressure strains arteries. Link the factor to narrowed coronary vessels or reduced oxygen supply to heart muscle.",
    "Accept a qualified mechanism in which impaired coronary oxygen supply damages myocardium and can reduce pumping efficiency, increasing workload. The source’s claim that CHD itself causes ventricular thickening is simplified; do not teach it as inevitable or as a direct blockage of blood leaving the ventricle.",
    "Government measures include tobacco control, public access to screening and primary care, safe spaces for physical activity, nutrition education and healthier school/food policies. Give three distinct approaches tied to risk reduction.",
  ],
  [
    "Accept two sources such as sewage, agricultural runoff, industrial chemicals, oil, litter or detergent entering water.",
    "The process is eutrophication: excess nutrients stimulate rapid algal growth.",
    "Algal growth blocks light; aquatic plants die; decomposers break down dead material and use dissolved oxygen in respiration; oxygen depletion can kill fish. Award the linked stages rather than claims that algae simply poison the fish.",
    "High city carbon monoxide may be explained by heavier road traffic and fuel combustion, including congested vehicles or generators. Give two distinct plausible reasons supported by the city/rural comparison; the table does not prove a particular source.",
    "The table lacks a clear denominator/source, so avoid presenting its percentages as real ambient-air composition. A plausible explanation is that the rural reading includes a smaller CO share because other pollutants or sources dominate; accept a response grounded in the provided comparison rather than invented measurements.",
    "Accept three feasible strategies such as cleaner public transport, vehicle-emission enforcement, reduced open burning, clean energy, industrial controls and green buffers. Match the strategy to reducing pollution.",
  ],
  [
    "The lung excretes carbon dioxide and water vapour.",
    "The skin excretes water, mineral salts and a small amount of urea in sweat.",
    "The kidney excretes urea, excess water and mineral ions.",
    "The renal artery carries blood to the kidney.",
    "Ultrafiltration occurs at the glomerulus into Bowman’s capsule; selective reabsorption occurs along the nephron tubules, especially the proximal convoluted tubule. Match each process to its location.",
    "Manuel’s Benedict’s result indicates reducing sugar in the sample; the negative Biuret result gives no evidence of detectable protein. Sonya’s blue Benedict’s result indicates no reducing sugar detected; a pinkish Biuret result may indicate protein/peptide response but is not by itself a diagnosis. Glucose may raise a question about diabetes risk; protein may prompt assessment of kidney function. Interpret these as screening clues only, not definitive diagnoses.",
    "A fall in blood pressure triggers baroreceptor responses: increased sympathetic activity raises heart rate and constricts arterioles. Hormones such as ADH and aldosterone help conserve water and sodium. Severe blood loss is an emergency requiring urgent medical treatment; these compensations are not a substitute for care.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2024, session: "MJ", title: "May/June 2024 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Each question is worth 15 marks. Use the figures and tables where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2024 MJ.pdf",
    uniqueQuestionPdfPages: [[3, 4, 5, 6], [7, 8, 9, 10], [11, 12, 13], [14, 15, 16], [17, 18, 19], [20, 21, 22]],
    omittedNonQuestionPdfPages: [1, 2], transcriptionVerified: true, figuresVerified: true, gradingVerified: true,
    answerKeyAuthored: true, authoredSchemeId: "HSB-P2-2024-MJ-SPARK-AUTHORED",
    editorialNotes: [
      "All question pages were compared visually with the source. PDF page 2 explicitly says nothing has been omitted and contains no questions. Four figure-only crops retain the entire grid, tissue letters, heart pointer lines and ecosystem labels. All four source tables and all captions are digital; the characteristics table remains directly editable.",
      "Question 1(a)(i) calls the positive starch-test colour a precipitate. Preserve the printed wording but explain the blue-black starch–iodine complex rather than teaching that it is a conventional precipitate. Table 1 gives counts in hundreds, while the printed graph caption says per 100. Keep both source texts and make the denominator discrepancy clear in marking. The counts are not population incidence rates without denominators. Part (b)(iv)'s singular micronutrient inference is underdetermined: both countries show vitamin-A-associated night blindness and potentially vitamin-D/calcium-associated rickets. Do not infer protein is a micronutrient or force a unique nutritional diagnosis from the table.",
      "Question 2's last definition is egestion, not metabolic excretion. Keep the source table, explaining this distinction rather than classifying all listed processes as independent MRS GREN characteristics. Fatigue alone does not diagnose mitochondrial dysfunction or iron-deficiency anaemia; the vignette is a simplified examination scenario. Accept appropriate organs shared between two systems, with both functions justified.",
      "Question 3's source name monkey pox is retained as historical wording; current teaching uses mpox. Fever may be an objectively measured sign; subjective symptoms must be distinguished by how they are observed, not by a rigid label detached from context. Cervical cancer itself is non-communicable although persistent transmissible HPV can cause it. HIV is not spread by all body fluids or casual contact; explain specific routes and evidence-based prevention without stigma. Antibiotics do not treat HIV itself but can treat appropriate bacterial coinfections.",
      "Question 4(c) gives a simplified premise: coronary disease does not inevitably cause ventricular-wall thickening. Distinguish coronary blood supply and myocardial damage from pressure overload and compensatory hypertrophy. Accept a qualified account rather than teaching narrowed coronary arteries as a mechanical obstruction to blood leaving the ventricle.",
      "Question 5's pollutant percentages lack an explicit denominator and should not be represented as real ambient-air composition or current national measurements. The rural comparison permits plausible local combustion explanations, not proof of one unreported source. In eutrophication, microbial decomposition and respiration deplete dissolved oxygen; algae do not simply poison all fish or consume their oxygen through photosynthesis.",
      "Question 6's urine tests are historical examination data, not instructions for students to collect bodily fluids. A red Benedict's result supports reducing sugar, not a definitive diabetes diagnosis. The printed pinkish Biuret result is retained and should be qualified when interpreting protein/peptide responses; isolated test results cannot diagnose one kidney disease. Severe haemorrhage is an emergency: compensatory vasoconstriction, tachycardia and hormonal retention do not replace urgent treatment.",
      "SPARK-authored post-exam guidance is present for every part. It is not an official CXC mark scheme. Question 1's table/caption units conflict, the micronutrient comparison is underdetermined, and Questions 5(c)(i)–(ii) do not establish ambient-air denominators or sources. Accept answers consistent with the printed data and avoid treating these items as diagnostic or current measurements. Automated scoring remains disabled pending internal V2 calibration.",
      "Internal review checked all 41 source parts and 90 offered marks, including the voided nutrient comparison, table/graph unit mismatch, air-pollution denominator limits, figure labels, specimen-test interpretations and emergency-response wording. Score publication remains disabled until a separate V2 rubric calibration and release.",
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
      authoredMarkingCriteria: (HSB_2024_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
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
