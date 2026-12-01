// Text-first digitization of the supplied May/June 2014 Paper 2.
// The paper did not include an official marking scheme; guidance is written by SPARK.
const sourceId = "bio-2014-mj-p2";
const figure = (name, alt) => ({ src: `biology/historical/2014-mj-p2/${name}`, alt });

const questions = [
  {
    id: `${sourceId}-q01`, number: 1, group: 1, title: "Marine life and population change",
    prompt: "Answer all parts about organisms in a marine ecosystem.",
    parts: [
      { id: `${sourceId}-q01-a-i`, label: "(a)(i)", prompt: "Construct a table that classifies the fish in Figure 1 into groups using TWO visible features other than size.", marks: 3, figures: [figure("q01-fish-classification.jpg", "Eight fish drawings labelled I–VIII for classification by visible features.")], table: { caption: "Classifying the fish", columns: ["Visible feature", "Groups of fish"], rows: [["Feature 1", ""], ["Feature 2", ""]] }, guidance: "Award one mark for each useful visible feature and one for a clear classification into groups. Accept features such as body shape, fin shape/position, presence of spines, or body markings. The groups must match the feature described." },
      { id: `${sourceId}-q01-a-ii`, label: "(a)(ii)", prompt: "Annotate Figure 2 to show TWO characteristics that make a fish gill suitable for gaseous exchange.", marks: 2, figures: [figure("q01-fish-gill.jpg", "Fish gill with many fine filaments and lamellae.")], guidance: "Any two correctly indicated features, one mark each: many gill filaments/lamellae give a large surface area; thin exchange surface gives a short diffusion distance; rich blood supply; water and blood flow in opposite directions to maintain a concentration gradient." },
      { id: `${sourceId}-q01-a-iii`, label: "(a)(iii)", prompt: "State TWO reasons gaseous exchange is important in living organisms.", marks: 2, guidance: "Any two, one mark each: obtains oxygen for aerobic respiration and energy release; removes carbon dioxide produced by respiration; in plants, takes in carbon dioxide for photosynthesis; supports maintenance of suitable internal gas levels." },
      { id: `${sourceId}-q01-b-i`, label: "(b)(i)", prompt: "Identify TWO producers in the marine food web in Figure 3.", marks: 2, figures: [figure("q01-marine-food-web.jpg", "Marine food web showing sea grass, phytoplankton, zooplankton, corals and consumers.")], guidance: "Sea grass and phytoplankton. One each." },
      { id: `${sourceId}-q01-b-ii`, label: "(b)(ii)", prompt: "State TWO characteristics of producers in a food web.", marks: 2, guidance: "Any two, one each: make organic food from inorganic substances; usually photosynthesize using light and chlorophyll; form the first trophic level; provide energy/food for consumers." },
      { id: `${sourceId}-q01-b-iii`, label: "(b)(iii)", prompt: "Name the feeding relationship between the coral and zooxanthellae and give a reason.", marks: 2, guidance: "Mutualism/mutualistic symbiosis (1): both organisms benefit because the coral supplies carbon dioxide, shelter and protection while the algae supply nutrients and oxygen (1)." },
      { id: `${sourceId}-q01-c-i`, label: "(c)(i)", prompt: "Plot the parrotfish and predatory-fish data from Table 1 on the graph grid.", marks: 6, table: { caption: "Estimated marine-fish populations", columns: ["Date", "Parrotfish", "Predatory fish"], rows: [["January 2007", "2500", "35"], ["June 2007", "2000", "40"], ["December 2007", "1200", "55"], ["June 2008", "1100", "80"], ["December 2008", "970", "95"], ["June 2009", "400", "105"], ["December 2009", "200", "120"]] }, figures: [figure("q01-population-graph-grid.jpg", "Blank graph grid supplied for the population data.")], drawing: true, background: { src: "biology/historical/2014-mj-p2/q01-population-graph-grid.jpg", alt: "Blank graph grid", width: 860, height: 1090 }, drawingLabel: "Graph the two fish populations", drawingInstructions: "Use date or time on the horizontal axis. Label both axes with the variables and units, choose suitable scales (the populations differ greatly), plot the values accurately, and use a key to distinguish the two lines.", guidance: "Award suitable labelled axes and scales (2); accurate plotting of both data sets (2); and clear, correctly identified lines/key (2). Accept a suitable line graph or a clearly keyed comparative graph." },
      { id: `${sourceId}-q01-c-ii`, label: "(c)(ii)", prompt: "Suggest why the two population graphs have different shapes.", marks: 2, guidance: "Predatory fish feed on parrotfish, so increased predation contributes to the falling parrotfish population (1); with abundant prey, predator numbers can rise after a time lag, while later prey scarcity may limit them (1). Accept other biologically sound explanations linked to the trends." },
      { id: `${sourceId}-q01-c-iii`, label: "(c)(iii)", prompt: "Name TWO features a predatory fish may have that help it act as a predator.", marks: 2, guidance: "Any two, one each: sharp teeth or strong jaws; forward-facing eyes/good vision; streamlined body and strong fins for speed; camouflage; keen senses; large mouth." },
      { id: `${sourceId}-q01-c-iv`, label: "(c)(iv)", prompt: "Suggest likely consequences if the predatory-fish population is not controlled.", marks: 2, guidance: "Predatory fish may increase and reduce parrotfish numbers further (1), disrupting the food web and potentially causing prey depletion and a later decline in predators (1). Accept another linked, ecologically valid consequence." },
    ],
  },
  {
    id: `${sourceId}-q02`, number: 2, group: 2, title: "Transport in humans and flowering plants",
    prompt: "Answer all parts about transport in the human heart, blood vessels and flowering plants.",
    parts: [
      { id: `${sourceId}-q02-a-i`, label: "(a)(i)", prompt: "Identify structures A, B and C on the external view of the heart in Figure 4.", marks: 3, figures: [figure("q02-heart.jpg", "External heart diagram labelled A, B and C; a coronary artery is indicated at X.")], guidance: "A—vena cava; B—aorta; C—left ventricle. One each." },
      { id: `${sourceId}-q02-a-ii`, label: "(a)(ii)", prompt: "Explain how a blockage of the blood vessel at X may affect the heart's function.", marks: 2, guidance: "X is a coronary artery (1). A blockage reduces oxygenated blood reaching heart muscle, so it cannot respire/contract effectively and may cause a heart attack (1)." },
      { id: `${sourceId}-q02-b-i`, label: "(b)(i)", prompt: "Which blood vessel, A or B, represents a vein in Figure 5?", marks: 1, figures: [figure("q02-blood-vessels.jpg", "Cross-sections of blood vessel A and B, showing the thinner-walled vessel with a valve.")], guidance: "Blood vessel B." },
      { id: `${sourceId}-q02-b-ii`, label: "(b)(ii)", prompt: "Identify ONE structure in Figure 5 that helps the vein carry out its function.", marks: 1, guidance: "The valve." },
      { id: `${sourceId}-q02-b-iii`, label: "(b)(iii)", prompt: "Explain how the structure you identified helps the vein carry out its function.", marks: 2, guidance: "The valve prevents backflow (1), keeping blood moving toward the heart despite low pressure (1)." },
      { id: `${sourceId}-q02-b-iv`, label: "(b)(iv)", prompt: "Explain how plaques caused by a diet high in saturated fats may lead to hypertension.", marks: 2, guidance: "Plaques narrow/harden arteries and reduce their elasticity (1); resistance to blood flow rises, increasing blood pressure (1)." },
      { id: `${sourceId}-q02-c`, label: "(c)", prompt: "Identify the transport vessels labelled P and Q in Figure 6.", marks: 2, figures: [figure("q02-plant-transport.jpg", "Flowering-plant transport tissues with upward-flowing xylem at P and phloem tissue at Q.")], guidance: "P—xylem; Q—phloem. One each." },
      { id: `${sourceId}-q02-d`, label: "(d)", prompt: "Explain why plants do not need a heart and outline ONE mechanism that moves fluids through their transport vessels.", marks: 2, guidance: "Plants are generally stationary and have lower transport/energy demands, with water moving through xylem driven by transpiration rather than a central pump (1); describe one mechanism such as transpiration pull/cohesion-tension, root pressure or pressure-flow in phloem (1)." },
    ],
  },
  {
    id: `${sourceId}-q03`, number: 3, group: 3, title: "Kidney function and diabetes",
    prompt: "Answer all parts about the nephron, water balance and urine composition.",
    parts: [
      { id: `${sourceId}-q03-a-i`, label: "(a)(i)", prompt: "Identify A, B and C in Figure 7 and briefly describe a process that takes place in EACH structure.", marks: 6, figures: [figure("q03-nephron.jpg", "Simplified nephron showing the renal tubule, loop and collecting duct, with A, B and C indicated.")], guidance: "Award one mark for each correct structure and one for its process. A—Bowman's capsule/glomerulus region: ultrafiltration of blood forms filtrate. B—convoluted tubule: selective reabsorption of useful substances such as glucose, amino acids, salts and water. C—loop of Henle: water and salts are reabsorbed to help establish a concentration gradient. Accept correct equivalent nephron labels/processes consistent with the indicated position; do not require a process not shown at that labelled segment." },
      { id: `${sourceId}-q03-a-ii`, label: "(a)(ii)", prompt: "Name the hormone secreted by the pituitary gland when the body does not have enough water.", marks: 1, guidance: "Antidiuretic hormone (ADH/vasopressin)." },
      { id: `${sourceId}-q03-a-iii`, label: "(a)(iii)", prompt: "Explain why urine produced at X differs after drinking a lot of water compared with going without water for over 24 hours.", marks: 4, guidance: "After drinking plenty, less ADH is released (1), collecting ducts become less permeable and less water is reabsorbed (1), so a larger volume of dilute urine is produced (1). During dehydration, more ADH is released and more water is reabsorbed, producing a smaller volume of concentrated urine (1)." },
      { id: `${sourceId}-q03-b-i`, label: "(b)(i)", prompt: "Assuming the kidneys are functioning properly, explain why glucose is present in a diabetic person's urine.", marks: 2, guidance: "Blood glucose is abnormally high (1); the filtered glucose exceeds the kidney tubules' capacity for reabsorption, so some remains in the urine (1)." },
      { id: `${sourceId}-q03-b-ii`, label: "(b)(ii)", prompt: "Describe TWO ways of managing diabetes mellitus.", marks: 2, guidance: "Any two, one each: insulin or prescribed medication; monitor blood glucose; balanced diet and controlled carbohydrate intake; regular exercise; maintain a healthy weight; follow a clinician's treatment plan." },
    ],
  },
  {
    id: `${sourceId}-q04`, number: 4, group: 4, title: "Carbon cycling and forest loss",
    prompt: "Answer all parts about carbon movement between organisms and the atmosphere.",
    parts: [
      { id: `${sourceId}-q04-a`, label: "(a)", prompt: "With a diagram, outline THREE processes that return carbon to the atmosphere and ONE process that removes it. Include the form of carbon in the atmosphere.", marks: 6, drawing: true, drawingLabel: "Show the carbon cycle", drawingInstructions: "Draw and label arrows for three processes that return carbon to the atmosphere and one process that removes it. Include the atmospheric carbon form.", guidance: "Award a correct carbon-cycle diagram (1); three return processes such as respiration, decomposition and combustion, one each (3); photosynthesis removing carbon dioxide (1); atmospheric carbon dioxide identified (1)." },
      { id: `${sourceId}-q04-b`, label: "(b)", prompt: "Describe the impact of cutting down or burning large areas of forest on the carbon cycle.", marks: 6, guidance: "Award up to six linked points: burning releases stored carbon dioxide; fewer trees means less photosynthesis and carbon removal; dead plant matter may decompose and release carbon; carbon dioxide concentration rises; less carbon is stored in biomass/soils; enhanced greenhouse effect and warming may result. Credit coherent cause-and-effect explanations." },
      { id: `${sourceId}-q04-c`, label: "(c)", prompt: "Suggest THREE changes people could make in their daily activities to reduce carbon in the atmosphere.", marks: 3, guidance: "Any three, one each: walk, cycle or use public transport; carpool; conserve electricity/use efficient appliances; use renewable energy; reduce, reuse and recycle; avoid burning waste; plant/protect trees; choose lower-carbon products." },
    ],
  },
  {
    id: `${sourceId}-q05`, number: 5, group: 5, title: "Inheritance and antibiotic resistance",
    prompt: "Answer all parts about inherited traits, variation and natural selection.",
    parts: [
      { id: `${sourceId}-q05-a`, label: "(a)", prompt: "Define genotype, phenotype, recessive and dominant.", marks: 4, guidance: "One mark each: genotype—allele combination/genetic makeup of an organism; phenotype—observable characteristics resulting from genes and environment; recessive—allele expressed in the phenotype only when no dominant allele masks it; dominant—allele expressed when present in one copy." },
      { id: `${sourceId}-q05-b-i`, label: "(b)(i)", prompt: "Give TWO examples of traits that show continuous variation.", marks: 2, guidance: "Any two, one each: height, body mass, skin colour, hand span, foot length or another trait with a range of values." },
      { id: `${sourceId}-q05-b-ii`, label: "(b)(ii)", prompt: "A normally pigmented man and an albino woman have two children, one of whom is albino. Using suitable symbols, show the parents' genotypes and expected offspring phenotypes in a genetic diagram.", marks: 5, table: { caption: "Inheritance of albinism", columns: ["Stage", "Answer"], rows: [["Alleles", ""], ["Parents", ""], ["Gametes", ""], ["Offspring genotypes", ""], ["Expected phenotypes", ""]] }, guidance: "Use A for normal pigment and a for albinism (1); albino mother aa and normally pigmented father Aa because they have an albino child (1); correct gametes/cross Aa × aa (1); offspring genotypes Aa and aa in a 1:1 ratio (1); expected 50% normal carriers and 50% albino (1)." },
      { id: `${sourceId}-q05-c`, label: "(c)", prompt: "Use natural selection to explain why some antibiotics no longer work well against tuberculosis.", marks: 4, guidance: "Variation/mutations mean some TB bacteria are resistant (1); antibiotics kill susceptible bacteria while resistant ones survive (1); survivors reproduce and pass resistance to offspring (1); resistant bacteria become more common, making the antibiotic less effective (1)." },
    ],
  },
  {
    id: `${sourceId}-q06`, number: 6, group: 6, title: "Movement and focusing the eye",
    prompt: "Answer all parts about movement in animals and how the eye focuses on a nearby object.",
    parts: [
      { id: `${sourceId}-q06-a-i`, label: "(a)(i)", prompt: "Name THREE types of tissue that coordinate movement in animals and give THREE reasons movement is important to animals.", marks: 6, guidance: "Name three: nervous, muscular and skeletal tissue (one each). Reasons: obtaining food, escaping predators, finding mates, reaching shelter, migration, finding suitable conditions or another valid survival/reproductive reason (one each)." },
      { id: `${sourceId}-q06-a-ii`, label: "(a)(ii)", prompt: "Explain why plants can survive without moving from place to place.", marks: 2, guidance: "Plants are anchored but grow toward light and roots grow toward water/mineral salts (1); they make their own food by photosynthesis and can meet needs where they grow (1)." },
      { id: `${sourceId}-q06-b`, label: "(b)", prompt: "A father watches his son run towards him. Describe the changes in the father's eyes that keep the son's face in focus.", marks: 7, guidance: "Award up to seven points for accommodation: ciliary muscles contract; suspensory ligaments slacken; lens becomes thicker/more convex; lens refracts light more strongly; rays from the nearer face are focused; image falls sharply on the retina; ciliary muscles/ligaments adjust as distance changes so focus is maintained. Credit correct detail and sequencing." },
    ],
  },
];

export const BIOLOGY_2014_MJ_P2_DIGITIZATION = Object.freeze({
  id: sourceId, subjectId: "biology", paper: 2, year: 2014, sitting: "MJ",
  title: "May/June 2014 · Paper 2", duration: 150, totalMarks: 100, allQuestions: true,
  status: "digitized-internal-review-complete",
  source: {
    filename: "CSEC Biology P2 2014 MJ.pdf", sourcePages: [2, 21],
    answerKeySource: "SPARK-authored grading guidance; no official CXC marking scheme supplied",
    notes: "Question text, tables and response prompts are digitized. Relevant diagrams and the graph grid are cropped from the supplied paper. Students complete the population graph and carbon-cycle diagram in the response workspace.",
    reviewNotes: [],
  },
  questions,
  digitization: { completeThroughQuestion: 6, requiredQuestions: 6, reviewedFigures: [1, 2, 3, 4, 5, 6, 7] },
});
