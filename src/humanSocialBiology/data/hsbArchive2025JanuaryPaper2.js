import figures from "./hsbArchiveFigures.json";
import { HSB_2025_JAN_P2_MARKING_CRITERIA } from "./hsbArchive2025JanuaryPaper2AuthoredScheme";

const sitting = "2025-jan-p2";
const art = figures[sitting];

const questions = [
  { parts: [
    ["(a)(i)", "Define the term ‘balanced diet’. ", 2],
    ["(a)(ii)", "Identify the component in a balanced diet that CANNOT be digested.", 1],
    ["(a)(iii)", "Anorexia and bulimia are two common eating disorders.\n\nState ONE similarity and ONE difference between anorexia and bulimia.", 3, { responseLabels: ["Similarity", "Difference"] }],
    ["(b)(i)", "Figure 1 and Figure 2 show the nutrition facts labels of two snacks, A and B. Study the information provided in each label and answer the questions that follow.\n\nSuggest which of the two snacks, A or B, is the healthier option.", 1, { figures: [art["nutrition-labels"]] }],
    ["(b)(ii)", "State FOUR reasons to justify your response in (b) (i).", 4, { responseLabels: ["Reason 1", "Reason 2", "Reason 3", "Reason 4"] }],
    ["(c)(i)", "In the Caribbean, it is recommended that individuals consume a diet consisting of foods from each of the six Caribbean food groups.\n\nRecommend TWO Caribbean food groups from which a labourer should consume higher amounts in order to ensure good health.", 2, { responseLabels: ["First food group", "Second food group"] }],
    ["(c)(ii)", "State ONE reason for EACH recommendation made in (c) (i).", 2, { responseLabels: ["Reason for first group", "Reason for second group"] }],
  ] },
  { parts: [
    ["(a)(i)", "State the difference between ‘excretion’ and ‘elimination’. ", 2],
    ["(a)(ii)", "Other than the kidney, name the TWO excretory organs in the body and state ONE excretory product from EACH named organ.", 4, { responseLabels: ["First organ", "Excretory product", "Second organ", "Excretory product"] }],
    ["(b)", "Figure 3 shows a diagram of a nephron of a kidney. Blood is filtered from the glomerulus and the filtrate enters the Bowman’s capsule.\n\nList, in the correct order, the FOUR structures after the Bowman’s capsule through which the filtrate will pass as urine is being formed.", 3, { figures: [art.nephron] }],
    ["(c)(i)", "Table 1 shows the concentration of three substances found in the filtrate and urine of a healthy individual.\n\nExplain why glucose is found in the filtrate but not in the urine.", 4, { table: {
      caption: "TABLE 1: CONCENTRATION OF THREE SUBSTANCES FOUND IN THE FILTRATE AND URINE OF A HEALTHY INDIVIDUAL",
      rowHeading: "Substance", columnGroup: "Concentration (g/cm³)", columns: ["Filtrate in Bowman’s capsule", "Urine"],
      rows: [["Urea", "0.5", "15.0"], ["Glucose", "4.0", "0.0"], ["Protein", "0", "0"]],
    } }],
    ["(c)(ii)", "Explain why protein is found in neither the filtrate nor the urine.", 2],
  ] },
  { parts: [
    ["(a)", "State TWO ways in which genetic variation occurs in living organisms.", 2, { responseLabels: ["First way", "Second way"] }],
    ["(b)", "Complete the following paragraph by inserting the correct word from the list of words provided below.\n\nWord list: disadvantageous · artificial selection · parents · natural selection · generation · adapt · favourable · yield\n\nThe process where organisms with __________ traits are more likely to reproduce is called __________. These traits are passed to the next __________. Over time this process allows organisms to __________ to their environment.", 4, { responseLabels: ["Blank 1", "Blank 2", "Blank 3", "Blank 4"] }],
    ["(c)(i)", "Figure 4 shows a picture of five children with different characteristics.\n\nIdentify TWO examples of continuous variation that can be observed in Figure 4.", 2, { figures: [art.children], responseLabels: ["First example", "Second example"] }],
    ["(c)(ii)", "Identify the example of discontinuous variation in Figure 4.", 1],
    ["(d)(i)", "The table below shows two scenarios. For EACH scenario in the table, use a tick (✓) to show whether antibiotics should be used. Give ONE reason for EACH response.", 4, { responseGrid: {
      caption: "Antibiotic use in two scenarios",
      rowHeading: "Scenario",
      columns: ["Antibiotics: Yes or No", "Reason"],
      rows: [
        { label: "Ravi contracted influenza at school.", cells: [null, null] },
        { label: "Mitch has been diagnosed with syphilis.", cells: [null, null] },
      ],
    } }],
    ["(d)(ii)", "Explain why the misuse of antibiotics is a dangerous practice.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Study the equation below and answer the questions that follow.\n\n6H₂O + 6CO₂ — light → C₆H₁₂O₆ + 6O₂\n\nName the process represented by the equation above.", 1],
    ["(a)(ii)", "State the function of the process represented by the equation above.", 1],
    ["(a)(iii)", "Identify the cell organelle in which the process represented by the equation above occurs.", 1],
    ["(a)(iv)", "Identify the pigment responsible for capturing light in the process shown in the equation above.", 1],
    ["(a)(v)", "State the name of EACH of the products shown in the equation above.", 2, { responseLabels: ["First product", "Second product"] }],
    ["(b)", "Explain how EACH of the products shown in the equation on page 13 is critical to the survival of other organisms.", 4],
    ["(c)(i)", "An agricultural engineer is developing two different varieties of sweet potato, A and B, as shown in Figure 5 and Figure 6.\n\nExplain which variety, A or B, is likely to produce a greater yield of sweet potato.", 4, { figures: [art["sweet-potato-plants"]] }],
    ["(c)(ii)", "Suggest the test the engineer would have to conduct to confirm the major food group found in the sweet potatoes.", 1],
  ] },
  { parts: [
    ["(a)", "During the rainy season, governments are very concerned about the spread of vector-borne diseases.\n\nDefine the term ‘vector’. ", 2],
    ["(b)(i)", "Name ONE mosquito-borne disease that is common in the Caribbean.", 1],
    ["(b)(ii)", "Describe how the disease named in (b) (i) is transmitted.", 2],
    ["(b)(iii)", "State ONE sign or symptom of the disease named in (b) (i).", 1],
    ["(c)", "Compare and contrast the life cycle of a mosquito with that of a housefly.", 5],
    ["(d)", "Recommend FOUR ways in which communities and governments can reduce the transmission of diseases by mosquitos and houseflies.", 4, { responseLabels: ["First measure", "Second measure", "Third measure", "Fourth measure"] }],
  ] },
  { parts: [
    ["(a)", "Figure 7 shows various processes labelled A–E that occur in the water cycle.\n\nIdentify any THREE of the labelled processes in Figure 7. The letter labels must be included in your response.", 3, { figures: [art["water-cycle"]], responseLabels: ["Process 1 (letter and name)", "Process 2 (letter and name)", "Process 3 (letter and name)"] }],
    ["(b)", "List THREE ways in which water can be purified in the home.", 3, { responseLabels: ["First method", "Second method", "Third method"] }],
    ["(c)(i)", "Figure 8 and Figure 9 are graphs which show sources of pollutants at two different locations, X and Y.\n\nSuggest the type of land use that is occurring at Location X and Location Y.", 2, { figures: [art["pollution-pie-charts"]], responseLabels: ["Location X", "Location Y"] }],
    ["(c)(ii)", "Explain TWO social and/or economic effects that can occur if the pollutants from Location X and Location Y were to enter the waterways.", 4, { responseLabels: ["First effect", "Second effect"] }],
    ["(c)(iii)", "Recommend THREE strategies that could be employed to reduce the pollutants from Location X and Location Y.", 3, { responseLabels: ["First strategy", "Second strategy", "Third strategy"] }],
  ] },
];

// SPARK-authored teaching key for post-exam review. It is not an official CXC
// mark scheme, and no written-response score is published from this guide.
const answerGuidance = [
  [
    "A balanced diet provides the energy and nutrients needed for health in suitable amounts and proportions for the person’s needs. It includes a variety of foods; it is not a single fixed menu.",
    "Dietary fibre (roughage) is not digested by human digestive enzymes.",
    "Similarity: both are serious eating disorders involving harmful eating behaviours and concern about body shape or weight. Difference: anorexia commonly involves severe restriction and very low body weight; bulimia involves recurrent binge eating followed by compensatory behaviours such as vomiting or misuse of laxatives. Avoid implying that all people have the same symptoms.",
    "Snack A is the stronger healthier choice on the supplied labels, especially because it has much less total and saturated fat and fewer calories per labelled serving. Credit a reasoned alternative only if the student compares the displayed data accurately and explains the chosen health criterion.",
    "Use four distinct comparisons from the labels: A has lower calories (135 vs 230), total fat (0.56 g vs 14 g), saturated fat (0.137 g vs 8 g), sodium (4 mg vs 35 mg), and more fibre (3.7 g vs 0 g), potassium and vitamin C. Note the servings are different sizes (116 g vs 43 g), so a fair comparison per equal mass would be preferable; sugar is not lower in A per labelled serving.",
    "Accept food groups that supply energy for sustained physical work, such as staples, and groups supporting tissue repair and overall nutrient intake, such as foods from animals or legumes/nuts. The question does not specify the labourer’s full needs, so award any two defensible groups.",
    "Link each selected group to a valid function: staples supply carbohydrate for energy; animal foods or legumes can supply protein for growth and repair; vegetables and fruits provide vitamins, minerals and fibre. Match the reason to the selected food group.",
  ],
  [
    "Excretion removes metabolic wastes made by the body; elimination (egestion) removes undigested food from the digestive tract. State both distinctions.",
    "The lungs excrete carbon dioxide (and water vapour); the skin excretes water, mineral salts and small amounts of urea in sweat. Give two organs and match one product to each.",
    "From Bowman’s capsule, filtrate passes through the proximal convoluted tubule, loop of Henle, distal convoluted tubule, then collecting duct. Accept correct anatomical equivalents and the correct sequence.",
    "Glucose is small enough to pass from the blood into the glomerular filtrate. In a healthy person it is normally selectively and actively reabsorbed, mainly in the proximal convoluted tubule, into surrounding capillaries; therefore it is not normally present in urine.",
    "Protein molecules are generally too large to pass through the glomerular filtration barrier, so they remain in the blood and are absent from normal filtrate and urine. A substantial urine protein result would need clinical interpretation, not a diagnosis from this table alone.",
  ],
  [
    "Genetic variation can arise through mutation, crossing over and independent assortment during meiosis, and random fertilisation. Give two distinct mechanisms.",
    "Insert: favourable; natural selection; generation; adapt.",
    "Continuous variation examples visible in a group can include height and skin shade. Accept another measurable characteristic that varies across a range; do not treat the small photograph as a precise measurement.",
    "The photograph does not provide a sufficiently reliable, unambiguous discontinuous trait. This item is credited to everyone; do not infer personal identity or biology from appearance.",
    "Influenza is viral, so antibiotics should not be used to treat it; they target bacteria. Syphilis is caused by the bacterium Treponema pallidum and is treated with prescribed antibiotics. Match each yes/no decision with the correct reason.",
    "Misuse promotes selection and spread of antibiotic-resistant bacteria, making infections harder to treat. It can also cause avoidable side effects and disrupt normal microbiota. Explain a valid danger, not merely that antibiotics are ‘strong’.",
  ],
  [
    "The process is photosynthesis.",
    "Photosynthesis stores light energy as chemical energy in glucose; the glucose can be used in respiration and to build other organic substances.",
    "Photosynthesis occurs in chloroplasts.",
    "Chlorophyll absorbs light energy.",
    "The products are glucose and oxygen. Name both.",
    "Glucose supplies chemical energy and carbon compounds to organisms that consume plants or plant products. Oxygen supports aerobic respiration in many organisms. Explain one survival role for each product.",
    "Variety A has non-variegated leaves with more leaf area containing chlorophyll, while B has variegated leaves with less green photosynthetic tissue. A is therefore likely to photosynthesise more and produce more carbohydrate for tuber growth, if other growing conditions are comparable.",
    "Use the iodine test for starch: add iodine solution to a cut or crushed sample; blue-black indicates starch. A yellow-brown result indicates no detectable starch.",
  ],
  [
    "A vector is an organism that carries and transmits a disease-causing pathogen between hosts. A vector is not itself necessarily the pathogen.",
    "Accept a mosquito-borne disease found in the Caribbean, such as dengue, malaria, chikungunya, Zika or yellow fever.",
    "Describe the relevant mosquito’s role accurately. For dengue, an infected Aedes mosquito transmits dengue virus while feeding; dengue is caused by the virus, not by the mosquito itself.",
    "Accept a valid sign or symptom of the disease selected, such as fever for dengue; the response must match that disease.",
    "Both mosquito and housefly undergo complete metamorphosis: egg, larva, pupa and adult. Mosquito larvae and pupae develop in water; housefly larvae develop in decaying organic material and pupae usually form in drier material. Describe at least one similarity and one difference with accurate stage names.",
    "Accept four distinct measures that interrupt breeding or pathogen spread: remove or cover standing-water containers, use screens or bed nets, apply approved larvicides/insecticides safely, maintain drains, cover food, dispose of waste, and support surveillance or public education. Match actions to mosquitoes or flies as appropriate.",
  ],
  [
    "From Figure 7: A is evaporation from the sea; B is transpiration from the plant; C is water vapour released by animal respiration; D is condensation/cloud formation; E is precipitation. Name any three with their letter labels.",
    "Household purification can include boiling, filtration, chlorination with a safe measured dose, or validated solar disinfection. Explain that filtering alone does not reliably kill pathogens. Name three suitable methods.",
    "Location X is most consistent with agricultural land use because fertilizer is its largest pollutant category (60%); Location Y is most consistent with residential/urban land use because sewage is largest (65%). These are inferences from the chart, not proof of a single source.",
    "Possible effects include illness from contaminated water, increased household or public treatment costs, loss of safe fishing/recreation, reduced tourism income, fish deaths or reduced food supply. Explain two distinct social or economic effects.",
    "For X, reduce fertilizer runoff through correct application, buffer strips and soil management; for Y, improve sewage collection and treatment, maintain septic systems and prevent illegal discharge. Accept three feasible strategies matched to the pollutant sources.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2025, session: "JAN", title: "January 2025 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Each question is worth 15 marks. Use the figures and tables where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2025 JAN.pdf",
    uniqueQuestionPdfPages: [[2, 3, 4], [5, 6, 7], [8, 9, 10], [11, 12, 13], [14, 15], [16, 17, 18, 19]],
    omittedNonQuestionPdfPages: [1],
    recoveredSourcePages: [{ pdfPage: 10, printedPage: 12, testCode: "01253020/J/CSEC 2025" }],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true,
    answerKeyAuthored: true, authoredSchemeId: "HSB-P2-2025-JAN-SPARK-AUTHORED",
    editorialNotes: [
      "The supplied scan has a blank PDF page 10. Question 3(d) is recovered and visually transcribed from a complete alternate scan bearing the matching 01253020/J/CSEC 2025 code. Both the supplied scan and the alternate scan show the same surrounding pages and paper sequence.",
      "The original nutrition labels and figures are retained as figure-only crops. Question wording, the nephron table, selection word bank, and antibiotic-response table are digital text. The equation is typed with subscripts.",
      "The scanned paper has a public watermark and a monochrome figure set; the crops preserve all source labels, arrows, percentages, legends and captions while removing the answer lines and page furniture.",
      "No official historical key was supplied. SPARK's authored key has been internally checked against all six questions, 37 parts and 90 marks, including the recovered page; do not treat it as an official CXC scheme.",
      "SPARK has authored post-exam answer guidance for every part after checking the included figure crops. It is not an official CXC mark scheme. Question 1(b)(i) compares unequal serving sizes, and Question 3(c)(ii) asks students to infer a discontinuous trait from a small photograph; accept defensible, source-aware responses and keep automated grading disabled until the V2 rubric is calibrated.",
      "Internal review confirmed the four nephron structures in order, the glucose/protein filtration explanations, the alternate-scan transcription and paper identity, the source-dependent figure answers, and the fact that unequal snack serving sizes prevent a simple unqualified comparison. Score publication remains disabled pending separate V2 calibration and release.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question,
    id: `hsb-${sitting}-q${index + 1}`,
    number: index + 1,
    group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`,
      label,
      prompt,
      marks,
      guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2025_JAN_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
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
