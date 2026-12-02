// Digital transcription of the supplied May/June 2024 Paper 2.
// SPARK-authored grading guidance is used because no official CXC scheme was supplied.
const sourceId = "bio-2024-mj-p2";
const figure = (name, alt) => ({ src: `biology/historical/2024-mj-p2/${name}`, alt });

const questions = [
  {
    id: `${sourceId}-q01`, number: 1, group: 1, title: "Osmosis, diffusion and specialised cells",
    prompt: "An experiment was set up using salt crystals in a well cut into a raw potato, with the potato placed in water in a Petri dish.",
    parts: [
      { id: `${sourceId}-q01-a`, label: "(a)", prompt: "Draw a large, clearly labelled diagram showing what would be observed after two hours.", marks: 4, figures: [figure("q01-potato-well.jpg", "Raw potato with a well containing salt crystals placed in water in a Petri dish.")], drawing: true, drawingLabel: "Potato osmosis experiment", drawingInstructions: "Show the potato well after two hours. Include the salt crystals or solution level and label the potato, Petri-dish water and the solution in the well.", guidance: "Award for a clear, large biological diagram (1), salt dissolving and liquid collecting/rising in the potato well (1), potato and Petri-dish water shown correctly (1), and suitable labels/neat lines (1). Water moves into the well by osmosis through the living potato tissue and dissolves the salt." },
      { id: `${sourceId}-q01-b-i`, label: "(b)(i)", prompt: "Suggest a suitable title for the experiment in Figure 1.", marks: 1, guidance: "Any suitable title identifying osmosis or movement of water through potato tissue into salt, e.g. ‘An investigation of osmosis in potato’." },
      { id: `${sourceId}-q01-b-ii`, label: "(b)(ii)", prompt: "Suggest a suitable hypothesis for the experiment.", marks: 2, guidance: "A testable prediction linking the salt concentration to water movement, e.g. water will move from the Petri-dish water through the potato into the salt-filled well, causing liquid to collect there. Credit prediction and direction/outcome." },
      { id: `${sourceId}-q01-c`, label: "(c)", prompt: "The raw potato is replaced with a boiled potato. Suggest TWO ways the observations may differ.", marks: 2, guidance: "Boiling destroys cell membranes, so selective permeability is lost; little or no osmosis occurs and less water enters the well/salt dissolves less. Award two linked differences." },
      { id: `${sourceId}-q01-d`, label: "(d)", prompt: "Complete the table by stating whether each observation occurs by diffusion or osmosis and giving a reason: amino acids pass across the small-intestine wall; garden slugs shrivel when salt is sprinkled on them; saltwater fish die in freshwater; oxygen moves from alveoli to blood.", marks: 8, table: { caption: "Diffusion and osmosis", columns: ["Observation", "Process", "Reason"], rows: [["Amino acids pass across the wall of the small intestine.", "", ""], ["Garden slugs shrivel when salt is sprinkled on them.", "", ""], ["Saltwater fish die when placed in freshwater aquaria.", "", ""], ["Oxygen moves from alveoli to the blood.", "", ""]] }, guidance: "Two marks per row: process plus explanation. Amino acids—diffusion, moving down a concentration gradient through the intestinal wall. Slug—osmosis, water leaves its cells across partially permeable membranes into the concentrated salt solution. Saltwater fish—osmosis, water enters their cells in hypotonic freshwater and disrupts water/salt balance. Oxygen—diffusion, moves from higher concentration in alveolar air to lower concentration in blood." },
      { id: `${sourceId}-q01-e-i`, label: "(e)(i)", prompt: "Explain TWO ways in which the structure of xylem vessels is suited to their functions.", marks: 4, guidance: "Two structure–function links, two marks each: hollow vessels with no end walls form a continuous low-resistance tube for water/mineral transport; thick lignified walls strengthen the vessel and prevent collapse; pits permit lateral water movement; lignin waterproofs the wall. One mark for structure and one linked function per point." },
      { id: `${sourceId}-q01-e-ii`, label: "(e)(ii)", prompt: "Explain TWO ways in which the structure of red blood cells is suited to their functions.", marks: 4, guidance: "Two structure–function links, two marks each: biconcave shape gives a large surface area and short diffusion path for oxygen; no nucleus leaves more room for haemoglobin; flexible membrane allows passage through narrow capillaries; haemoglobin binds oxygen. One mark for structure and one for linked function per point." },
    ],
  },
  {
    id: `${sourceId}-q02`, number: 2, group: 2, title: "Mitosis and inheritance",
    prompt: "Figure 2 shows randomly placed stages of mitosis in a plant cell.",
    parts: [
      { id: `${sourceId}-q02-a-i`, label: "(a)(i)", prompt: "How many chromosomes are in the parent cell?", marks: 1, figures: [figure("q02-mitosis-stages.jpg", "Five labelled diagrams show stages of plant-cell mitosis.")], guidance: "Four chromosomes." },
      { id: `${sourceId}-q02-a-ii`, label: "(a)(ii)", prompt: "Using the letters A–E, state the stages in the correct order of mitosis.", marks: 2, guidance: "C, B, E, A, D. Award for the correct sequence; accept an equivalent ordering only if it matches the illustrated mitotic stages." },
      { id: `${sourceId}-q02-a-iii`, label: "(a)(iii)", prompt: "State TWO reasons why mitosis is important to living organisms.", marks: 2, guidance: "Any two: growth; replacement/repair of damaged or worn-out cells; asexual reproduction; maintaining chromosome number in body cells. One each." },
      { id: `${sourceId}-q02-b`, label: "(b)", prompt: "List TWO ways genetic variation occurs in living organisms.", marks: 2, guidance: "Any two: mutation, crossing over, independent assortment/random segregation in meiosis, or random fertilisation. One each." },
      { id: `${sourceId}-q02-c`, label: "(c)", prompt: "Complete a genetic diagram to determine whether a child is equally likely to be male or female.", marks: 6, drawing: true, drawingLabel: "Sex determination cross", drawingInstructions: "Show the parents' phenotypes and genotypes, gametes, a Punnett square, offspring genotypes and a conclusion about the probability of male or female offspring.", guidance: "Parents XX female × XY male (1); gametes X and X/Y (1); correct Punnett square (2); XX female and XY male offspring in equal proportions (1); conclusion: each sex has a 1/2 or 50% probability at each conception (1)." },
      { id: `${sourceId}-q02-d`, label: "(d)", prompt: "List the TWO possible genotypes of a female whose father is haemophiliac and whose mother carries the haemophilia allele.", marks: 2, guidance: "The affected father passes Xʰ to every daughter. A carrier mother can pass Xᴴ or Xʰ. The possible genotypes are XᴴXʰ and XʰXʰ." },
    ],
  },
  {
    id: `${sourceId}-q03`, number: 3, group: 3, title: "Food storage and germination",
    prompt: "Answer all parts about stored nutrients in plants and changes in a seed during germination.",
    parts: [
      { id: `${sourceId}-q03-a`, label: "(a)", prompt: "Name TWO substances other than starch and sugar that are stored in plants, and state where EACH is stored.", marks: 4, table: { caption: "Plant storage", columns: ["Stored substance", "Site of storage in plant"], rows: [["", ""], ["", ""]] }, guidance: "Any two correct substance–site pairs, two marks each: oils/lipids in seeds (e.g. sunflower or castor); protein in seeds/cotyledons; oils in fruits such as avocado; water in succulent stems/leaves. Award one for substance and one for suitable site." },
      { id: `${sourceId}-q03-b`, label: "(b)", prompt: "State THREE reasons why storing food is important to living organisms.", marks: 3, guidance: "Any three: provides energy between meals/seasons; supplies material for growth and repair; supports germination before a seedling photosynthesises; allows survival during unfavourable conditions; provides food for reproduction/offspring. One each." },
      { id: `${sourceId}-q03-c-i`, label: "(c)(i)", prompt: "Figure 3 shows changes in starch, sugar and protein in a seed during pre-germination, germination and post-germination. Explain the decrease in protein as the seed germinates.", marks: 3, figures: [figure("q03-seed-germination-graph.jpg", "Graph showing starch and protein decrease while sugar increases during germination.")], guidance: "Stored proteins are broken down by enzymes into amino acids (1); amino acids are used to make new proteins/enzymes and tissues for the growing embryo (1); some amino acids are used in metabolism/respiration (1)." },
      { id: `${sourceId}-q03-c-ii`, label: "(c)(ii)", prompt: "Explain the change in the level of starch as the seed germinates.", marks: 2, guidance: "Starch is hydrolysed by amylase into soluble sugars (1), which are used in respiration and growth (1), so stored starch decreases." },
      { id: `${sourceId}-q03-c-iii`, label: "(c)(iii)", prompt: "Name the sugar most likely represented in Figure 3.", marks: 1, guidance: "Glucose (accept maltose only if the response refers to the immediate product of starch breakdown, though the expected answer is glucose)." },
      { id: `${sourceId}-q03-c-iv`, label: "(c)(iv)", prompt: "Outline ONE reason starch is the preferred storage material in plants.", marks: 2, guidance: "Starch is insoluble and therefore does not affect cell water potential/osmotic balance (1), and is compact/does not diffuse out of cells, making it suitable for storage (1)." },
    ],
  },
  {
    id: `${sourceId}-q04`, number: 4, group: 4, title: "Respiration, exercise and smoking",
    prompt: "Answer all parts about respiration and the effects of smoking.",
    parts: [
      { id: `${sourceId}-q04-a`, label: "(a)", prompt: "Write a balanced chemical equation for aerobic respiration, showing the reactants and final products.", marks: 2, guidance: "Glucose + oxygen → carbon dioxide + water + energy; balanced: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy. Award for correct reactants/products and balancing." },
      { id: `${sourceId}-q04-b`, label: "(b)", prompt: "State TWO ways aerobic respiration differs from anaerobic respiration.", marks: 4, table: { caption: "Aerobic and anaerobic respiration", columns: ["Aerobic respiration", "Anaerobic respiration"], rows: [["", ""], ["", ""]] }, guidance: "Two clear contrasts, two marks each: aerobic uses oxygen; anaerobic does not; aerobic completely breaks down glucose and releases much more energy; anaerobic incompletely breaks down glucose and releases less; products differ (CO₂ and water vs lactic acid in muscles or ethanol and CO₂ in yeast)." },
      { id: `${sourceId}-q04-c`, label: "(c)", prompt: "James ran a 100-metre race, then gasped for air and felt intense pain. Explain why he felt pain and was gasping for air.", marks: 4, guidance: "Vigorous exercise exceeded oxygen supply; muscle cells respired anaerobically (1); lactic acid accumulated, contributing to muscle pain/fatigue (1); he breathed rapidly/deeply to obtain extra oxygen (1); this repays oxygen debt and helps oxidise/remove lactic acid (1)." },
      { id: `${sourceId}-q04-d-i`, label: "(d)(i)", prompt: "State TWO negative effects that smoking for ten years could have had on Mr Smith's health.", marks: 4, guidance: "Any two explained effects, two marks each: tar damages cilia/alveoli and can cause bronchitis/emphysema/lung cancer; carbon monoxide reduces oxygen transport and strains the heart; nicotine raises heart rate/blood pressure and causes addiction; smoking increases risk of cardiovascular disease. Award effect plus brief link." },
      { id: `${sourceId}-q04-d-ii`, label: "(d)(ii)", prompt: "State ONE action governments can take nationally to address smoking.", marks: 1, guidance: "Any one: public education/cessation programmes; restrict tobacco advertising; raise tobacco taxes; enforce smoke-free public spaces; restrict sales to minors; place health warnings on packaging." },
    ],
  },
  {
    id: `${sourceId}-q05`, number: 5, group: 5, title: "Responses and ecosystem disruption",
    prompt: "Answer all parts about stimuli, the knee-jerk reflex and artificial lighting in waterways.",
    parts: [
      { id: `${sourceId}-q05-a`, label: "(a)", prompt: "Define EACH term: (i) stimulus; (ii) response.", marks: 2, guidance: "Stimulus: a detectable change in the internal or external environment (1). Response: an organism's reaction to a stimulus (1)." },
      { id: `${sourceId}-q05-b-i`, label: "(b)(i)", prompt: "Identify parts A, B, C and D in Figure 4, the reflex arc for the knee-jerk reflex.", marks: 4, figures: [figure("q05-knee-reflex-arc.jpg", "Knee-jerk reflex arc showing spinal cord, sensory and motor pathways and a receptor in the thigh muscle.")], guidance: "Identify the structures indicated in the source diagram: A spinal cord; B sensory neurone/afferent pathway; C motor neurone/efferent pathway; D receptor in the muscle (muscle spindle). Award one per correct label; accept equivalent terms that match the arrow locations." },
      { id: `${sourceId}-q05-b-ii`, label: "(b)(ii)", prompt: "Timothy sat still during a knee-jerk reflex test, but did not show the expected kicking response. Suggest ONE biological reason.", marks: 1, guidance: "Any plausible biological explanation: damage to a sensory or motor neurone/reflex pathway, spinal cord injury, muscle or tendon injury, or a neurological condition preventing the reflex response. Do not credit simply being distracted; the reflex is involuntary." },
      { id: `${sourceId}-q05-c`, label: "(c)", prompt: "Millipedes in a basement were responding positively to stimuli. Explain their response to any TWO stimuli that may be present.", marks: 4, guidance: "Two stimulus–response explanations, two marks each. Examples: moisture/humidity attracts millipedes (positive hygrotaxis) because they lose water easily; dark areas attract them (negative phototaxis); decaying organic matter/food odour attracts them (positive chemotaxis); cool sheltered places encourage movement into the basement. Link the stimulus with the movement and survival benefit." },
      { id: `${sourceId}-q05-d`, label: "(d)", prompt: "Daphnia rise to the water surface in darkness to feed on algae. Suggest TWO consequences of artificial lighting in nearshore waterways.", marks: 4, guidance: "Any two explained ecosystem consequences, up to two marks each: light disrupts normal vertical migration and feeding; Daphnia may be more exposed to predators or displaced from food; altered grazing changes algal abundance/water quality; effects cascade through food webs and change population balance. Link artificial light to the effect." },
    ],
  },
  {
    id: `${sourceId}-q06`, number: 6, group: 6, title: "Birth control and HIV/AIDS",
    prompt: "Answer all parts about preventing pregnancy and the impact of HIV/AIDS in the Caribbean.",
    parts: [
      { id: `${sourceId}-q06-a`, label: "(a)", prompt: "List FOUR birth-control methods.", marks: 4, guidance: "Any four valid methods: condom, oral contraceptive pill, intrauterine device, implant, injection, diaphragm, sterilisation, abstinence, fertility-awareness method or emergency contraception. One each." },
      { id: `${sourceId}-q06-b`, label: "(b)", prompt: "Outline how any TWO methods listed in (a) work to prevent pregnancy.", marks: 2, guidance: "One accurate mechanism for each method: condom blocks sperm from entering the reproductive tract; pill/injection/implant prevents ovulation or thickens cervical mucus; IUD prevents fertilisation/implantation; sterilisation blocks gamete transport; abstinence prevents sperm–egg contact. One each." },
      { id: `${sourceId}-q06-c-i`, label: "(c)(i)", prompt: "Using Table 6, calculate the percentage of HIV-positive people in the Caribbean who did NOT access treatment in 2020.", marks: 2, table: { caption: "HIV and AIDS statistics for the Caribbean, 2020", columns: ["People living with HIV", "New HIV infections", "AIDS-related deaths", "People accessing treatment"], rows: [["330,000", "13,000", "6,000", "220,000"]] }, guidance: "People without treatment = 330,000 − 220,000 = 110,000 (1). Percentage = 110,000 ÷ 330,000 × 100 ≈ 33.3% (1). Accept 33% or a correctly rounded answer." },
      { id: `${sourceId}-q06-c-ii`, label: "(c)(ii)", prompt: "Suggest TWO reasons why people with HIV may not access treatment.", marks: 4, guidance: "Any two explained barriers, two marks each: stigma/discrimination or fear of disclosure; treatment cost or travel distance; lack of clinics/medication; limited knowledge or misinformation; fear of side effects; denial or low perceived risk. Link each barrier to failure to access care." },
      { id: `${sourceId}-q06-c-iii`, label: "(c)(iii)", prompt: "Explain why persons with AIDS may die as a result of an opportunistic infection such as tuberculosis.", marks: 3, guidance: "HIV destroys/impairs CD4 helper T cells (1), weakening immune responses (1); the body cannot control opportunistic pathogens such as TB, allowing severe infection/organ damage that can cause death (1)." },
    ],
  },
];

export const BIOLOGY_2024_MJ_P2_DIGITIZATION = Object.freeze({
  id: sourceId, subjectId: "biology", paper: 2, year: 2024, sitting: "MJ",
  title: "May/June 2024 · Paper 2", duration: 150, totalMarks: 100, allQuestions: true,
  status: "digitized-internal-review-complete",
  source: {
    filename: "CSEC Biology P2 2024 MJ.pdf", sourcePages: [4, 24],
    answerKeySource: "SPARK-authored grading guidance; no official marking scheme supplied",
    notes: "Digital transcription from the supplied scan. Figures are cropped from the source; tables and prompts are digital. Printed totals are preserved: 25 marks for Question 1 and 15 for each remaining question. The question about the potato experiment presents its hypothesis and boiled-potato observations as suggested answers; the guidance accepts scientifically sound alternatives. No official CXC marking scheme was supplied.",
    reviewNotes: [],
  },
  questions,
  digitization: { completeThroughQuestion: 6, requiredQuestions: 6, reviewedFigures: [1, 2, 3, 4] },
});
