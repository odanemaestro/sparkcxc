import figures from "./hsbArchiveFigures.json";
import { HSB_2022_JAN_P2_MARKING_CRITERIA } from "./hsbArchive2022JanuaryPaper2AuthoredScheme";

const sitting = "2022-jan-p2";
const art = figures[sitting];
const answerGuidance = [
  [
    "Both methods use microorganisms to break down organic matter, require oxygen/aeration, and reduce the organic load in wastewater. State two accurate similarities; a biological filter supports a microbial film while activated sludge keeps microbes suspended.",
    "Examples include dumping refuse in gullies or rivers, open burning, indiscriminate roadside dumping, or using unlined pits. Give two distinct unsafe disposal practices.",
    "Improper disposal can attract disease vectors, contaminate soil and water, block drains and worsen flooding, or cause smoke and respiratory irritation. Name two distinct harms.",
    "All listed materials are solid waste/trash that people discard. The table's degradation times vary widely; do not infer that every item is non-biodegradable.",
    "Biodegradable examples include vegetable matter, paper bag, and cotton tee-shirt. Select two table entries that microorganisms can break down.",
    "Non-biodegradable or extremely persistent examples include glass bottle, nylon fabric, plastic bag, plastic ring, or Styrofoam cup. Give two clear examples from the table.",
    "The table does not give enough information to calculate how long this landfill will remain in use. Degradation time is not landfill service life; capacity, incoming waste volume, compaction, and management matter. Explain the limitation.",
    "Reduce landfill inputs by reusing/repairing goods, recycling paper/metals/glass/plastics, composting organic waste, avoiding excess packaging, and separating waste. Give three distinct feasible strategies.",
  ],
  [
    "A human sperm cell is haploid and contains 23 chromosomes.",
    "A typical body cell from the pancreas is diploid and contains 46 chromosomes.",
    "Use the roman numerals printed by the four mitosis drawings and order prophase, metaphase, anaphase, telophase. Inspect the supplied figure to map the numerals; the stages occur in that sequence.",
    "Mitosis produces two genetically similar diploid cells for growth/repair; meiosis produces genetically varied haploid gametes. One clear contrast with both sides earns full credit.",
    "The enlarged cancerous prostate can compress the urethra or disrupt seminal-fluid function; disease or treatment may reduce sperm delivery/ejaculation or sexual function. Fertility effects vary and prostate cancer does not always cause infertility.",
    "Fertilization usually occurs in a fallopian tube. If both tubes are blocked, sperm cannot readily reach an ovum and the fertilized ovum cannot travel to the uterus, reducing the chance of pregnancy.",
    "Possible causes include ovulation disorders/PCOS, endometriosis, age-related decline, uterine conditions, or other infections/scarring. Give two distinct causes; avoid assigning blame.",
  ],
  [
    "Tooth A is identified by its position and shape in the upper dental arch; state the matching function (incisors cut, canines tear, premolars/molars crush and grind). Check the crop before naming the tooth.",
    "Use Figure 3 to identify Tooth B and match it to its function: incisors cut, canines tear, and premolars/molars crush or grind food.",
    "Bacteria use sugars/fermentable carbohydrate from food to produce acids.",
    "Acid dissolves mineral in enamel/dentine, producing demineralization and eventually a cavity/tooth decay.",
    "Tooth Y is more likely to be painful: its decay extends through the tooth toward the pulp and appears to reach the root. The pulp contains nerves and blood vessels; refer to both the deeper lesion and its proximity to pulp/root structures.",
    "Marie is more likely based on the frequent sugary/starchy snack pattern described; oral bacteria ferment sugars into enamel-damaging acids. Frequency and oral hygiene matter, so foods alone do not guarantee cavities.",
    "Brush twice daily with fluoride toothpaste, clean between teeth, limit frequent sugary snacks/drinks, and attend dental checks. Explain two practices that reduce plaque/acid exposure.",
  ],
  [
    "Carbon dioxide or water is a reactant; oxygen or glucose is a product. Solar energy powers the process but is not a material reactant.",
    "Chlorophyll traps light energy; photosynthesis occurs in chloroplasts.",
    "Water and mineral ions enter roots mainly by osmosis/active transport; carbon dioxide diffuses into leaves; sugars are transported in phloem. State two transport processes relevant to the plant.",
    "Leaves B and C contain green regions with chlorophyll and can photosynthesize, assuming they received light and the starch test was properly controlled. Leaf A is entirely yellow and is predicted not to make starch in the simplified setup.",
    "Chlorophyll in green regions absorbs light for photosynthesis; photosynthesis makes glucose that can be converted to starch. A valid test requires destarching, light exposure, and iodine; colour alone is not proof.",
    "Burning and tractor fuel release carbon dioxide; tree removal lowers photosynthetic uptake; lumber stores some carbon until decay/burning; soil disturbance may release stored carbon. Give three links in the cycle.",
    "Nitrogen-fixing bacteria convert atmospheric nitrogen into compounds plants can use, supporting amino-acid/protein and nucleic-acid synthesis and growth. Plants cannot use nitrogen gas directly.",
  ],
  [
    "An antibody is a specific protein made by B lymphocytes/plasma cells that binds a matching antigen and helps neutralize or mark it for destruction.",
    "An antigen is a molecule or molecular feature recognized by the immune system that can trigger a specific immune response.",
    "Accept sterilization, disinfection, antisepsis, refrigeration, pasteurization, or appropriate antimicrobial medicine for a diagnosed infection. Match the method to the setting; antibiotics do not work on viruses.",
    "Mosquitoes are easiest to control as eggs/larvae in standing water because they are concentrated, immobile, and accessible before adults disperse. Drain or cover water safely; do not recommend indiscriminate pesticide use.",
    "Vectors such as flies and mosquitoes can transmit many pathogens, so controlling their breeding/exposure can reduce transmission of multiple diseases. Pathogens also occur in reservoirs and cannot all be removed from communities.",
    "Empty or cover water containers, clear clogged drains, remove/cover rubbish and food waste, and keep bins covered. Give three practical steps after rain that reduce breeding sites for both vectors.",
  ],
  [
    "Arteries carry blood away from the heart and have thick elastic muscular walls; veins return blood to the heart, have thinner walls and often valves. State one correct contrast.",
    "The right side pumps deoxygenated blood to the lungs for gas exchange; oxygenated blood returns to the left side, which pumps it around the body. Valves maintain one-way flow and the two circuits operate as a double pump.",
    "Frequent energy-dense fried foods can supply more energy than used, promoting weight gain; excess saturated/trans fat and sodium can contribute to cardiovascular risk. Explain mechanisms and qualify: the scenario's country comparison is association, not proof CFC alone caused disease.",
    "Government actions could improve affordable healthy-food access, nutrition education, active transport/recreation, tobacco control, screening, and food reformulation/clear labelling. Link three distinct actions to prevention; do not rely only on individual blame.",
  ],
];
const questions = [
  { parts: [
    ["(a)", "State TWO similarities between the biological filter method and the activated sludge method for the treatment of sewage.", 2],
    ["(b)(i)", "Identify TWO improper methods for the disposal of domestic waste.", 2],
    ["(b)(ii)", "State TWO negative effects of the improper disposal of domestic waste.", 2],
    ["(c)(i)", "Most solid waste in the Caribbean ends up in landfills. When a landfill becomes full, it is relocated. This is an expensive task and, for most Caribbean countries, land space is limited.\n\nTable 1 shows types of trash commonly found in a landfill and the estimated length of time each should take to degrade.\n\nState the MAIN characteristic common to ALL types of trash in Table 1.", 1, { table: {
      caption: "TABLE 1: TYPES OF TRASH AND ESTIMATED TIME TO DEGRADE", rowHeading: "Type of Trash", columns: ["Estimated Time to Degrade"], rows: [["Vegetable matter", "5 days to 1 month"], ["Paper bag", "1 month"], ["Cotton tee-shirt", "6 months"], ["Nylon fabric", "30 to 40 years"], ["Cigarette butt", "2 to 5 years"], ["Tin can", "80 to 100 years"], ["Plastic 6-pack ring", "450 years"], ["Styrofoam cup", "Unknown"], ["Glass bottle", "Unknown"], ["Plastic bag", "Unknown"]],
    } }],
    ["(c)(ii)", "Identify, from Table 1, TWO types of trash that could be classified as biodegradable.", 2],
    ["(c)(iii)", "Identify, from Table 1, TWO types of trash that could be classified as non-biodegradable.", 2],
    ["(c)(iv)", "Based on the data in Table 1, how long will the landfill be in use?", 1],
    ["(c)(v)", "Based on the data in Table 1, suggest THREE ways in which the amount of solid waste sent to the landfill can be reduced.", 3],
  ] },
  { prompt: "In the human body, cells divide by mitosis or meiosis.", parts: [
    ["(a)(i)", "State the number of chromosomes in EACH of the following human cells.\n\n(i) A sperm cell", 1],
    ["(a)(ii)", "A cell from the pancreas", 1],
    ["(b)", "Figure 1 shows numbered images representing four stages involved in the process of mitosis.\n\nUsing the numbers I, II, III and IV associated with each image above, list the stages in the correct order in which they occur.", 2, { figures: [art.mitosis] }],
    ["(c)", "Outline ONE difference between mitosis and meiosis.", 2],
    ["(d)", "Prostate cancer is one of the more prevalent cancers which occurs in males. Figure 2 shows a comparison between a normal prostate gland and a cancerous prostate gland.\n\nUsing Figure 2, explain how prostate cancer could affect male fertility.", 4, { figures: [art.prostate] }],
    ["(e)(i)", "As a result of untreated chlamydia, Mary-Jo has blocked fallopian tubes. She now finds it difficult to conceive.\n\nExplain why Mary-Jo would have difficulty conceiving as a result of blocked fallopian tubes.", 3],
    ["(e)(ii)", "Suggest TWO other causes of female infertility.", 2],
  ] },
  { prompt: "Figure 3 shows the upper half of a set of human adult teeth.", figures: [art["adult-teeth"]], parts: [
    ["(a)(i)", "Identify EACH tooth labelled A and B and state its function.\n\n(i) Tooth A", 2, { responseLabels: ["Tooth A", "Function"] }],
    ["(a)(ii)", "Tooth B", 2, { responseLabels: ["Tooth B", "Function"] }],
    ["(b)(i)", "Complete EACH of the following equations that describe the process of tooth decay.\n\n(i) bacteria + __________ = acids", 1],
    ["(b)(ii)", "acids + teeth = __________", 1],
    ["(c)", "Figure 4 and Figure 5 show two decaying teeth, X and Y.\n\nState which tooth is likely to be painful, giving TWO reasons for your response.", 3, { figures: [art["decaying-teeth"]] }],
    ["(d)(i)", "Dave likes to have fruit, nuts or crunchy vegetables for snacks while Marie prefers to snack on pastries, candy bars and potato chips.\n\nState who is MORE likely, Dave or Marie, to develop cavities. Give ONE reason for your response.", 2],
    ["(d)(ii)", "Explain TWO ways in which Marie or Dave could prevent cavities.", 4],
  ] },
  { parts: [
    ["(a)(i)", "Name ONE reactant, other than solar energy, and ONE product in the process of photosynthesis.", 2, { responseLabels: ["Reactant", "Product"] }],
    ["(a)(ii)", "Identify the pigment responsible for trapping solar energy during photosynthesis and state the organelle of the plant cell in which this process occurs.", 2, { responseLabels: ["Pigment", "Organelle"] }],
    ["(a)(iii)", "State TWO transport processes necessary for photosynthesis to occur.", 2],
    ["(b)(i)", "Three leaves are laid out on the laboratory counter. Leaf A is yellow, Leaf B is green and Leaf C is yellow and green. A student was asked to test EACH leaf to determine which of them contains starch.\n\nPredict which TWO leaves will test positive for starch.", 2],
    ["(b)(ii)", "Provide an explanation for your response in (b)(i).", 2],
    ["(c)(i)", "Rakeeb owns a piece of land and wants to prepare it for agriculture. He begins by cutting down trees and removing the underbrush by burning it. He later tills the soil with his tractor and carries the tree logs to a sawmill some distance away to be made into lumber.\n\nSuggest THREE ways in which Rakeeb’s activities could impact the carbon cycle.", 3],
    ["(c)(ii)", "Rakeeb added nitrogen-fixing bacteria to the soil. Explain how this action will be beneficial to his crops.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Define EACH of the following terms.\n\n(i) Antibody", 2],
    ["(a)(ii)", "Antigen", 2],
    ["(b)", "State TWO methods that may be used to control the growth of microorganisms.", 2],
    ["(c)(i)", "During the rainy season, both houseflies and mosquitoes, which cause diseases, can pose problems in communities. The increase in rainfall provides the perfect environment for increased breeding of mosquitoes and houseflies.\n\nUsing your knowledge of the life cycle of the mosquito, suggest the stage of its development at which it would be easiest to eradicate its presence in the community, explaining why this is the BEST stage.", 3],
    ["(c)(ii)", "Explain why it would be more beneficial to the community to eradicate the housefly and the mosquito rather than trying to eliminate the pathogens that cause diseases.", 3],
    ["(c)(iii)", "Suggest THREE ways in which the residents in a community could reduce the breeding sites for mosquitoes and houseflies after heavy rains.", 3],
  ] },
  { parts: [
    ["(a)", "Outline ONE difference between a vein and an artery.", 2],
    ["(b)", "Describe how the heart functions as a double pump.", 4],
    ["(c)(i)", "Country X is the highest seller of Caribbean Fried Chicken (CFC) throughout the Caribbean. The country also has the highest incidence of heart disease and obesity.\n\nExplain how consuming excessive amounts of CFC contributes to the development of obesity and heart disease.", 6],
    ["(c)(ii)", "Suggest THREE actions that could be taken by the Government of Country X in order to reduce the high incidence of heart disease in the country.", 3],
  ] },
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2022, session: "JAN", title: "January 2022 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Each question is worth 15 marks. Use the figures and table where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2022 JAN.pdf",
    uniqueQuestionPdfPages: [[2, 3, 4], [5, 6, 7], [8, 9, 10], [11, 12], [13, 14, 15], [16, 17]],
    supplementalSourcePages: [{ printedPage: 20, pageCode: "01253020/J/CSEC 2022", url: "https://chromestudy.com/cxc-subjects/pastpapers/CXChsb/Human%20and%20Social%20Biology%20Paper%2002%20JAN%202022.pdf", sha256: "0e3ab776cc6d284cfe0b735b36dc07b2c09c356a7e427594dc5fcb7f3aaec39e" }],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2022-JAN-SPARK-AUTHORED",
    editorialNotes: [
      "The supplied scan ends at printed page 19 with GO ON TO THE NEXT PAGE. Printed page 20, containing Question 6(c)(ii), was recovered and visually checked in a complete alternate scan. The recovered page bears the matching CXC 2022 page code. Its exact three-mark task is included here.",
      "The student version contains the six complete questions and all 90 marks. Four source figures remain cropped from the supplied paper and are unchanged. Written-response grading review is still pending.",
      "Question 1's degradation times are the source's simplified estimates, not fixed universal lifetimes. Landfill service life cannot be inferred from degradation times alone; capacity and loading rate matter. Accept a scientifically justified response to 1(c)(iv), not an invented universal 450-year service life.",
      "Question 4(a)(i) calls solar energy a reactant; feedback should distinguish an energy input from material reactants. Question 4(b) assumes suitable prior light exposure and destarching controls; colour alone does not establish starch content under all conditions.",
      "Question 5's vectors transmit pathogens; distinguish that from themselves causing every infection. Question 6's country comparison does not establish causation by itself. Use qualified dietary risk explanations rather than brand-specific or universal disease claims.",
      "SPARK-authored feedback is supplied for all 39 response parts. It is not an official CXC mark scheme.",
      "Internal review checked all six questions, 39 response parts and 90 marks against the supplied paper and the recovered final page. It confirms the landfill-service-life item remains open-ended, the photosynthesis energy-input wording is corrected in feedback, and later graph/model answers retain source limitations. Automated score publication remains disabled pending separate V2 calibration and release.",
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
      authoredMarkingCriteria: (HSB_2022_JAN_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1,
        rule,
        authoredBySpark: true,
        sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
