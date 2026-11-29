import figures from "./hsbArchiveFigures.json";
import { HSB_2020_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2020Paper2AuthoredScheme";

const sitting = "2020-mj-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)(i)", "Figure 1 shows a diagram of a diseased artery.\n\nIdentify the condition shown in Figure 1.", 1, { figures: [art.artery] }],
    ["(a)(ii)", "Describe how the condition in Figure 1 contributes to hypertension.", 2],
    ["(a)(iii)", "Name ONE potentially fatal cardiovascular event that the condition in Figure 1 may lead to.", 1],
    ["(a)(iv)", "State TWO risk factors, other than diet, for developing the condition in Figure 1.", 2],
    ["(b)", "Individuals with heart disease are advised to follow a special diet to improve their condition and overall health.\n\nFrom the menu below, circle the healthiest option for EACH mealtime which would contribute to improved cardiovascular health.", 4, {
      table: { rowHeading: "Breakfast", columns: ["Lunch", "Dinner", "Snack"], rows: [
        ["Frosted cornflakes and milk, and banana", "Grilled fish, rice, fresh green salad, string beans and a glass of water", "Slices of pizza", "Potato chips"],
        ["Oatmeal with fruit and herbal tea", "Cheeseburger with lettuce and tomato, fries, soft drink", "Fish soup with vegetables", "Candy bar"],
        ["White bread and butter, and hot cocoa", "Fried chicken, coleslaw, macaroni and cheese, and lemonade", "Peanut butter and jelly on white bread", "Mango"],
      ] }, responseLabels: ["Breakfast", "Lunch", "Dinner", "Snack"],
    }],
    ["(c)(i)", "Figure 2 shows a graph of the leading causes of death during the years 1900 and 2000.\n\nWhat percentage of the deaths in the year 2000 were likely caused by non-communicable diseases?", 1, { figures: [art["death-causes"]] }],
    ["(c)(ii)", "Outline the MOST significant difference in the types of diseases that resulted in death in the year 1900 as compared to 2000.", 2],
    ["(c)(iii)", "Suggest TWO reasons for the difference in the types of diseases outlined in (c)(ii).", 2],
  ] },
  { parts: [
    ["(a)", "List FOUR characteristics of living organisms.", 4],
    ["(b)", "State TWO organelles found in plant cells which are NOT found in animal cells.", 2],
    ["(c)(i)", "Sanjeev carried out an investigation to confirm that oxygen is generated from photosynthesis. Figure 3 shows his experimental set up.\n\nHe followed the procedure below.\n\n1. Count the number of bubbles generated in Experiment A and count the number of bubbles generated in Experiment B.\n2. Remove the test tube in Experiment A by placing your finger over its mouth, taking it out of the water and turning it over.\n3. Move your finger and place a glowing splint into the tube and observe what occurs.\n4. Repeat Steps 2 and 3 for Experiment B.\n\nState which experiment, A or B, would have generated MORE bubbles.", 1, { figures: [art.photosynthesis] }],
    ["(c)(ii)", "State what Sanjeev would have observed happening to the glowing splints in Experiment A and Experiment B.", 2, { responseLabels: ["A", "B"] }],
    ["(c)(iii)", "Identify the gas that would have produced the bubbles in Experiment B and state the process which would have produced this gas.", 2],
    ["(c)(iv)", "Explain why Sanjeev can conclude that oxygen is a by-product of photosynthesis.", 2],
    ["(c)(v)", "State which experiment served as the control and give ONE reason for your response.", 2],
  ] },
  { prompt: "Figure 4 illustrates the position of endocrine glands throughout the body.", figures: [art.endocrine], parts: [
    ["(a)(i)", "Identify the glands labelled A and B.", 2, { responseLabels: ["A", "B"] }],
    ["(a)(ii)", "Complete the following table by inserting the missing hormone or hormone function.", 2, {
      table: { rowHeading: "Hormone", columns: ["Function"], rows: [["Luteinizing hormone (LH)", "Stimulates the corpus luteum to produce progesterone"], ["__________", "Promotes growth of follicles and production of estrogen in the ovaries"], ["Adrenalin", "__________"]] }, responseLabels: ["Missing hormone", "Function of adrenalin"],
    }],
    ["(a)(iii)", "Outline ONE difference between the endocrine system and the nervous system.", 2],
    ["(b)(i)", "Rhonda is a 53-year-old housewife who is experiencing challenges with her weight and is feeling unwell. The doctor suspects she may have a thyroid problem. The table below shows the results of Rhonda’s blood tests.\n\nUsing the lab data in the table above, suggest the endocrine condition that Rhonda may have.", 1, {
      table: { rowHeading: "Test", columns: ["Normal Hormone Levels", "Rhonda’s Hormone Levels", "Hyperthyroidism", "Hypothyroidism"], rows: [["Thyroxine (µg/dl)", "4.6–12", "1.8", ">12", "<4.6"], ["Thyroid Stimulating Hormone (TSH)", "0.5–0.6", "0.55", "<0.5", ">0.6"]] },
    }],
    ["(b)(ii)", "Identify the lab data from the table that supports the diagnosis of the endocrine condition in (b)(i).", 1],
    ["(b)(iii)", "Suggest THREE symptoms that Rhonda would experience as a result of the condition in (b)(i).", 3],
    ["(b)(iv)", "State whether Rhonda’s condition is caused by a malfunctioning pituitary gland. Give ONE reason for your response.", 2],
    ["(b)(v)", "The doctor has prescribed a hormonal replacement drug and as a result Rhonda has lost five pounds. However, she is unable to lose any more weight. Suggest whether the doctor should increase her dosage and state ONE reason for your response.", 2],
  ] },
  { prompt: "Cell division promotes growth and reproduction in organisms. These processes occur by mitosis.", parts: [
    ["(a)", "Identify ONE cell in the body in which mitosis takes place and ONE cell in which mitosis does NOT take place.", 2],
    ["(b)", "Figure 5 shows the process of meiosis.\n\nMatch EACH labelled state of the cells above with the descriptions below by placing the correct letter, A, B or C, on the line next to the description.\n\n(i) Haploid condition\n(ii) Diploid condition\n(iii) DNA duplication", 3, { figures: [art.meiosis], responseLabels: ["(i) Haploid condition", "(ii) Diploid condition", "(iii) DNA duplication"] }],
    ["(c)", "State ONE factor that would account for the variation in daughter cells at the end of meiosis.", 1],
    ["(d)(i)", "Figure 6 and Figure 7 illustrate a straight thumb and a hitchhiker’s thumb.\n\nThe allele for hitchhiker’s thumb is recessive (h) and the allele for a straight thumb is dominant (H). Barry and his father both have hitchhiker’s thumb.\n\nIdentify the genotypes of Barry and his parents.", 3, { figures: [art.thumbs], responseLabels: ["Barry", "Mother", "Father"] }],
    ["(d)(ii)", "Barry’s mother is now pregnant. Complete the Punnett square below and determine the likelihood that her unborn child will have hitchhiker’s thumb.", 3, { drawing: true, background: art["punnett-square"], drawingLabel: "Punnett square drawing area for Question 4", drawingInstructions: "Complete the four cells on the supplied square. You may also describe the parental genotypes, gametes, four offspring genotypes and likelihood in the answer box." }],
    ["(d)(iii)", "Figure 8 illustrates data obtained on the angle at which persons with hitchhiker’s thumb can bend their thumb.\n\nIdentify the type of variation that characterizes the data. Give ONE reason for your answer.", 2, { figures: [art["thumb-angle"]] }],
    ["(d)(iv)", "Based on the type of variation identified in (c)(iii), state whether genetics, or the environment or both determine(s) the phenotype of hitchhiker’s thumb.", 1],
  ] },
  { parts: [
    ["(a)(i)", "Excretion allows for the removal of unwanted metabolic waste from the body.\n\nDefine the term ‘homeostasis’.", 2],
    ["(a)(ii)", "Name TWO major excretory organs in the body.", 2],
    ["(a)(iii)", "Identify TWO excretory products produced by the body.", 2],
    ["(b)(i)", "Reggie is always thirsty. During a visit to the doctor, he learns that he has high levels of sugar in his urine.\n\nIdentify the disease Reggie is likely suffering from and explain how the disease contributes to his excessive thirst.", 5],
    ["(b)(ii)", "Explain how Reggie’s body detects and responds to his need for water.", 4],
  ] },
  { parts: [
    ["(a)(i)", "Define the term ‘pollutant’.", 2],
    ["(a)(ii)", "State TWO examples of air pollutants, other than carbon dioxide.", 2],
    ["(a)(iii)", "Identify TWO sources of air pollutants.", 2],
    ["(b)", "Figure 9 depicts the percentage of carbon dioxide produced by yearly transportation activities of residents in a town.\n\nMost residents go on vacation once a year but commute to work or school approximately five days a week. Explain why vacation travelling produces significantly more carbon dioxide than the daily commute and suggest TWO ways in which the amount of carbon dioxide produced from the daily commute may be reduced.", 5, { figures: [art["transport-emissions"]] }],
    ["(c)", "Many Caribbean countries have banned ‘single use’ plastic items such as straws and plastic bags. Outline TWO reasons why this is a good decision for marine ecosystems and the wider community.", 4],
  ] },
];

const answerGuidance = [
  [
    "The figure shows atherosclerosis: plaque buildup narrows/stiffens an artery. Identify the condition shown, not hypertension itself.",
    "A narrowed, less elastic artery increases peripheral resistance, so the heart must generate greater pressure to move blood; this can contribute to hypertension but is not the only cause.",
    "Atherosclerosis may lead to myocardial infarction (heart attack) or stroke depending on the affected artery. Give one potentially fatal cardiovascular event.",
    "Risk factors other than diet include smoking, hypertension, diabetes, age, family history, physical inactivity or some lipid patterns. Give two; risk factors are not guarantees.",
    "Choose the most balanced lower-salt, minimally processed options shown: oatmeal with fruit; grilled fish with rice/vegetables and water; fish soup with vegetables; mango. Match the four meal columns to the healthiest listed option and explain choices if requested; healthy eating should be varied and culturally appropriate.",
    "Read the percentage of year-2000 deaths attributed to non-communicable diseases from the graph's NCD categories; exclude accidents/violence even if they are non-infectious. Accept an estimate consistent with the printed graph.",
    "In 1900 infectious diseases were more prominent among leading causes; by 2000 non-communicable/chronic diseases predominated. State the comparison shown in the graph, excluding accidents from the disease categories.",
    "Possible reasons include sanitation/vaccination/antibiotics, longer life expectancy, lifestyle/environment changes and improved diagnosis/reporting. Give two plausible population-level explanations, not a single cause.",
  ],
  [
    "Characteristics include cellular organization, nutrition, respiration, movement, sensitivity, growth, reproduction and excretion. Give four distinct accepted characteristics.",
    "Chloroplasts and a cellulose cell wall are present in plant cells but not animal cells. Give two organelles/structures as taught; vacuoles vary in size/type across cells.",
    "Experiment A is expected to make more bubbles if it receives light; light supports photosynthesis. But the figure/procedure's B control is not clearly shielded from ambient light, so accept a reasoned answer based on the setup's actual illumination.",
    "An oxygen-rich gas relights a glowing splint; little/no oxygen means it does not relight. The splint test is qualitative and should be handled only in supervised practical work.",
    "The gas is oxygen produced during photosynthesis. In B, bubbles alone cannot identify the gas; the glowing-splint observation is the relevant test, and its interpretation depends on the lighting/control conditions.",
    "If the collected gas relights the glowing splint and the plant is photosynthesising, this supports oxygen production; bubbles alone are not sufficient evidence. Explain the evidence and limitation.",
    "The control is the setup without the photosynthesis condition (likely B in the source figure, which should be checked against the crop); it provides a comparison. Because no lamp/shielding is explicit, do not claim it was definitely dark. State the condition it controls for and the limitation.",
  ],
  [
    "Identify A and B from Figure 4's leader lines and use the crop's labelled gland positions. Do not assume gland names from a generic endocrine diagram.",
    "The missing hormone is follicle-stimulating hormone (FSH). Adrenaline/adrenalin increases heart rate and cardiac output and mobilises energy during a short-term stress response; give one function.",
    "Endocrine signals are hormones carried in blood, often slower and longer-lasting; nervous signals travel as electrical impulses along neurones and are usually rapid/localised. State one difference.",
    "Low thyroxine with a TSH value in the source's stated normal interval may suggest hypothyroidism, possibly central/secondary hypothyroidism or another clinical interpretation. The supplied ranges are unusually narrow/non-universal; mark the intended underactive-thyroid inference with this caveat, not a real diagnosis.",
    "The thyroxine value (1.8 µg/dL) is below the source's stated reference range and the TSH result is 0.55. These are the data supporting the paper's inference; real interpretation needs appropriate assay ranges and clinical context.",
    "Possible hypothyroidism symptoms include fatigue, cold intolerance, constipation, dry skin, slowed heart rate, low mood or weight gain. Symptoms vary and are not diagnostic; name three.",
    "A normal-range TSH does not prove the pituitary is malfunctioning or rule it out. Low T4 with an inappropriately normal/low TSH can prompt evaluation of pituitary/hypothalamic causes, but one historical table cannot diagnose cause.",
    "Do not increase a thyroid replacement dose just to lose more weight. Dose changes are based on clinical review and repeat thyroid tests; excess thyroid hormone can cause harm. Rhonda should discuss symptoms and test results with her clinician.",
  ],
  [
    "Mitosis occurs in somatic cells such as skin cells; mature red blood cells do not undergo mitosis (they lack a nucleus). Give one of each.",
    "Match haploid (one chromosome set) to the post-meiosis cells, diploid (two sets) to the original cell, and DNA duplication to the S phase before meiosis. Use the A/B/C labels shown in the crop; DNA replication occurs before meiosis I, not during a division stage.",
    "Variation arises through crossing over, independent assortment of chromosomes and random fertilisation. Give one source relevant to meiosis.",
    "Under the supplied single-gene model, Barry and his father are hh. Barry's mother must have supplied an h allele; if she has a straight thumb, she is Hh, while the figure/text does not independently establish her phenotype. State the model and avoid claiming thumb curvature is a real single-gene trait.",
    "If the mother is Hh and the father hh, the cross gives 50% Hh straight-thumb and 50% hh hitchhiker-thumb offspring. If the mother's genotype is not known, the likelihood is conditional: hh mother gives all hh; Hh gives half. Do not force a unique probability from missing information.",
    "The angle data show a range/continuum, so the plotted trait is continuous variation. A histogram alone cannot identify whether genes, environment or both caused it.",
    "The phenotype may reflect both inherited factors and environmental/developmental variation; the source's continuous-angle data do not justify assigning genetics or environment alone. Explain limits of the simple dominant/recessive model.",
  ],
  [
    "Homeostasis is maintaining internal conditions within suitable limits despite external change.",
    "Kidneys and lungs are major excretory organs; skin/liver also remove wastes. Give two.",
    "Excretory products include urea, carbon dioxide, water, excess salts or bile pigments. Give two.",
    "Diabetes mellitus can cause glucose to appear in urine after the renal threshold is exceeded. Glucose raises urine osmotic concentration, causing water loss (osmotic diuresis), dehydration and thirst. Urine sugar alone does not diagnose diabetes; blood glucose testing is required.",
    "Osmoreceptors in the hypothalamus detect increased blood osmolarity; thirst is stimulated and the posterior pituitary releases ADH. ADH increases water reabsorption in kidney collecting ducts, reducing urine volume and helping restore balance.",
  ],
  [
    "A pollutant is a harmful substance or form of energy introduced into the environment at levels that cause adverse change.",
    "Examples include nitrogen oxides, sulphur dioxide, particulate matter, carbon monoxide, ground-level ozone or volatile organic compounds. Name two other than CO₂.",
    "Sources include vehicles, power plants, industry, open burning, construction dust or household fuel combustion. Give two.",
    "Annual vacation travel can create a large total because journeys may be much longer and use high-emission modes or several passengers/legs; the pie chart does not provide distance, mode or occupancy, so treat explanations as hypotheses. Commute emissions may be reduced by public transit, carpooling, walking/cycling where safe, remote work or efficient vehicles. Give two ways.",
    "Plastic bans can reduce ingestion/entanglement, wildlife injury, litter entering waterways and persistent microplastic pollution, and can lower cleanup costs. Give two distinct benefits without claiming a ban alone solves marine pollution.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2020, session: "MJ", title: "May/June 2020 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Each question is worth 15 marks. Use the figures and tables where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2020 MJ.pdf",
    uniqueQuestionPdfPages: [[2, 3, 4, 5], [6, 7], [8, 9, 10], [11, 12, 13], [14, 15], [16, 17, 18]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2020-MJ-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "6047b2bba3d2b1a1d5a71a9bb6f0b113dc7cbb2f5321e541a2144a9891b18d52",
    scientificReviewSources: [
      { url: "https://www.who.int/news-room/questions-and-answers/item/diabetes", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "5(b)", note: "Diabetes symptoms and blood-test diagnosis; urine glucose alone is not diagnostic." },
      { url: "https://medlineplus.gov/lab-tests/tsh-thyroid-stimulating-hormone-test/", publisher: "U.S. National Library of Medicine", reviewed: "2026-11-21", appliesTo: "3(b)", note: "TSH interpretation requires appropriate reference ranges and cannot alone identify a cause." },
      { url: "https://www.nhs.uk/medicines/levothyroxine/", publisher: "National Health Service", reviewed: "2026-11-21", appliesTo: "3(b)(v)", note: "Replacement dosing is prescribed and monitored with blood tests; do not change dose to pursue weight loss." },
      { url: "https://www.who.int/publications/i/item/B09368", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "6", note: "Transport contributes to air pollution and greenhouse-gas emissions; emission reduction options." },
    ],
    editorialNotes: [
      "All question pages and the May/June 2020 instruction cover were visually reviewed. Nine figure-only crops include the supplied blank Punnett square. Menu options and both hormone tables remain digital. Preserve source spellings ‘Adrenalin’, ‘estrogen’ and the incorrect cross-reference ‘(c)(iii)’ in 4(d)(iv), which refers to 4(d)(iii).",
      "Figure 2's source labels and percentages, including ‘Colon cancer 24.4’, are retained as a historical supplied dataset, not authenticated population statistics. In 1(c)(i), distinguish non-communicable diseases from accidents rather than including all non-infectious causes as diseases.",
      "Question 2(b) loosely calls cell structures organelles. Accept appropriate structures with an explanation; animal cells can have small vacuoles, so distinguish the large permanent plant vacuole. Question 2(c)'s control B has no illustrated lamp but is not explicitly dark or shielded from ambient light. Review must recognise that a glowing splint tests oxygen, bubbles alone do not identify a gas, and B's gas cannot be assumed solely from an absent lamp without illumination controls.",
      "Question 3's table is a simplified historical case with an unusually narrow TSH reference interval and low thyroxine despite source-normal TSH. Do not treat the supplied values as universal clinical ranges, rule out pituitary disease from one result, or recommend changing a thyroid-drug dose solely for weight loss. Grading requires a qualified interpretation reviewed against primary endocrine guidance.",
      "Question 4 uses an inaccurate single-gene model for thumb curvature. Apply the supplied model only within this exercise and explain continuous variation separately. Barry and his father are hh; the mother's phenotype is not supplied, so both Hh and hh remain possible. The next-child likelihood is conditional on that choice; do not force an unsupported maternal genotype or one probability. A histogram alone cannot prove environmental causation.",
      "Question 5's historical symptom vignette calls for the intended diabetes/osmotic-diuresis explanation, not diagnosis of a real student. Explain osmoreceptors, thirst and ADH without confusing diabetes mellitus with diabetes insipidus.",
      "Question 6's pie chart gives annual totals but not travel distances, modes or occupancy. Students may propose plausible explanations without treating them as measured facts. Preserve the 2020 plastic-ban premise as historical context rather than a current legal summary for every Caribbean territory.",
      "SPARK-authored guidance covers all 40 response parts. It is not an official CXC mark scheme; written grading remains disabled pending calibration. The guide preserves conditional answers for the thumb cross, qualifies the experiment's ambiguous control and thyroid table, and does not recommend medication dose changes.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks, guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2020_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1, rule, authoredBySpark: true, sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
