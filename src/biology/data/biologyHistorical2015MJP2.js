// Digital transcription of the supplied May/June 2015 Paper 2.
// SPARK-authored answer guidance is used because no official CXC marking scheme was supplied.
const sourceId = "bio-2015-mj-p2";
const figure = (name, alt) => ({ src: `biology/historical/2015-mj-p2/${name}`, alt });

const questions = [
  {
    id: `${sourceId}-q01`, number: 1, group: 1, title: "Field sampling, food webs and soil",
    prompt: "An ecology class studies an area between savannah and forest and records the organisms shown in Table 1.",
    parts: [
      { id: `${sourceId}-q01-a-i`, label: "(a)(i)", prompt: "Describe TWO sampling methods students could use to estimate the abundance of plant species in the area.", marks: 4, guidance: "Any two methods, two marks each: quadrat sampling—place quadrats at random or systematically along a transect, identify/count plants in each, repeat and estimate abundance/density; line/belt transect—lay a tape across the habitat and record plants touching the line or in quadrats at intervals, repeat across the area. Include how each method produces an estimate." },
      { id: `${sourceId}-q01-a-ii`, label: "(a)(ii)", prompt: "Describe ONE method to collect data on mobile animals in the area.", marks: 2, guidance: "Mark-release-recapture: capture animals safely, mark them harmlessly, release and allow them to mix, then recapture a sample and use the proportion marked to estimate population size (2). Also accept suitable trapping/counting methods with a clear procedure." },
      { id: `${sourceId}-q01-b-i`, label: "(b)(i)", prompt: "Using the table, construct a food web for the organisms in the study.", marks: 4, table: { caption: "Organisms recorded in the field study", columns: ["Species", "Estimated number per 100 m²", "Feeding behaviour"], rows: [["Savannah grass", "1000", ""], ["Grasshopper", "50", "Eats grass and leaves"], ["Caterpillar", "25", "Eats leaves"], ["Poui tree", "2", ""], ["Hawk", "3", "Eats woodpeckers and lizards"], ["Woodpecker", "5", "Eats caterpillars"], ["Lizard", "15", "Eats caterpillars"]] }, drawing: true, drawingLabel: "Build the field-study food web", drawingInstructions: "Use the feeding information in the table. Draw arrows from each food organism to the organism that eats it, and include both producers and consumers.", guidance: "Award a coherent web with producers (savannah grass and poui tree) (1); grass/leaf feeding links to grasshopper and caterpillar (1); caterpillars to woodpecker and lizard (1); woodpecker/lizard to hawk, with arrows pointing from food to consumer (1)." },
      { id: `${sourceId}-q01-b-ii`, label: "(b)(ii)", prompt: "Draw a pyramid of numbers to show the feeding relationships among the organisms in the area.", marks: 2, drawing: true, drawingLabel: "Draw a pyramid of numbers", drawingInstructions: "Show the number of organisms at each trophic level using the table values and label each level.", guidance: "Award a correctly labelled trophic pyramid with producers at the base and consumers above (1), and relative widths reflecting the large producer numbers and smaller consumer numbers (1). Because the field includes two producers, show a sensible combined producer base." },
      { id: `${sourceId}-q01-c-i`, label: "(c)(i)", prompt: "Describe an experiment to investigate the water-holding capacity of the topsoil.", marks: 3, guidance: "Place a known mass/volume of dry soil in a funnel or filter and add a measured volume of water slowly (1); collect and measure the water that drains through (1); calculate water retained as water added minus water drained, keeping soil mass and conditions constant or comparing equal samples (1)." },
      { id: `${sourceId}-q01-c-ii`, label: "(c)(ii)", prompt: "State FOUR ways soil is important to living organisms.", marks: 4, guidance: "Any four, one each: anchors plants; supplies water and mineral nutrients; provides habitat/shelter for organisms; supports decomposers and nutrient cycling; provides substrate for plant growth; stores seeds or organic matter." },
      { id: `${sourceId}-q01-d`, label: "(d)", prompt: "Figure 1 shows apparatus used to extract small invertebrates from soil. Outline how EACH named part functions.", marks: 3, table: { caption: "Soil-invertebrate extractor", columns: ["Part", "Function"], rows: [["Light bulb", ""], ["Alcohol", ""]] }, figures: [figure("q01-soil-invertebrate-extractor.jpg", "Berlese-style soil extractor with light bulb, funnel, sieve, leaf litter and alcohol.")], guidance: "Light bulb: warms/dries the soil and drives invertebrates downward through the sieve/funnel (2); alcohol collects/kills and preserves the animals for counting/identification (1)." },
      { id: `${sourceId}-q01-e`, label: "(e)", prompt: "Fungi and bacteria live in forest soil. Explain their role in nutrient cycling.", marks: 3, guidance: "They act as decomposers (1), break down dead organisms and waste using enzymes (1), and release mineral nutrients back into the soil for plant uptake (1). Their respiration also returns carbon dioxide to the environment." },
    ],
  },
  {
    id: `${sourceId}-q02`, number: 2, group: 2, title: "Photosynthesis and carbohydrate digestion",
    prompt: "Answer all parts about photosynthesis and digestion of cassava starch.",
    parts: [
      { id: `${sourceId}-q02-a-i`, label: "(a)(i)", prompt: "Name TWO conditions not shown in the equation that are essential for photosynthesis.", marks: 2, guidance: "Light and chlorophyll, one each." },
      { id: `${sourceId}-q02-a-ii`, label: "(a)(ii)", prompt: "Name the gas given off during photosynthesis and state which reactant produces it.", marks: 2, table: { caption: "Gas produced during photosynthesis", columns: ["Gas", "Reactant source"], rows: [["", ""]] }, guidance: "Oxygen (1), released from water by photolysis/light-dependent reactions (1)." },
      { id: `${sourceId}-q02-a-iii`, label: "(a)(iii)", prompt: "Explain TWO ways plants use the glucose produced during photosynthesis.", marks: 4, guidance: "Any two uses, two marks each: respiration for energy; converted to starch for storage; converted to cellulose for cell walls; combined with nitrate to make amino acids/proteins; converted to sucrose for transport; used to make lipids. Explain each use." },
      { id: `${sourceId}-q02-a-iv`, label: "(a)(iv)", prompt: "State THREE environmental factors that affect photosynthesis.", marks: 3, guidance: "Any three: light intensity; carbon dioxide concentration; temperature; water availability. One each." },
      { id: `${sourceId}-q02-b`, label: "(b)", prompt: "A boy eats cassava. Explain how his body converts its starch into glucose, naming the organs and enzymes involved.", marks: 4, guidance: "Salivary amylase begins starch digestion in the mouth (1); pancreatic amylase continues digestion in the small intestine/duodenum to maltose (1); maltase in the small intestine converts maltose to glucose (1); glucose is absorbed through the villi of the small intestine into blood (1)." },
    ],
  },
  {
    id: `${sourceId}-q03`, number: 3, group: 3, title: "Human reproduction and stem cells",
    prompt: "Figure 2 shows the human female reproductive system.",
    parts: [
      { id: `${sourceId}-q03-a`, label: "(a)", prompt: "On Figure 2, identify where ova are made, where fertilization normally occurs and where implantation normally occurs.", marks: 3, figures: [figure("q03-female-reproductive-system.jpg", "Diagram of the human female reproductive system for identifying the ovary, oviduct and uterus lining.")], drawing: true, background: { src: "biology/historical/2015-mj-p2/q03-female-reproductive-system.jpg", alt: "Female reproductive system for annotation", width: 335, height: 220 }, drawingLabel: "Label three reproductive locations", drawingInstructions: "Mark the ovary where ova are made, the oviduct/fallopian tube where fertilization normally occurs, and the uterus lining where implantation occurs.", guidance: "Ovary (1); oviduct/fallopian tube (1); uterus/endometrium (1)." },
      { id: `${sourceId}-q03-b`, label: "(b)", prompt: "Outline how male and female gametes come together in the human reproductive system to form a zygote.", marks: 3, guidance: "Sperm are deposited in the vagina during intercourse (1); they swim through cervix and uterus into an oviduct (1); one sperm penetrates and fuses with an ovum, combining nuclei to form a zygote (1)." },
      { id: `${sourceId}-q03-c-i`, label: "(c)(i)", prompt: "Name the type of cell division by which female gametes are made.", marks: 1, guidance: "Meiosis." },
      { id: `${sourceId}-q03-c-ii`, label: "(c)(ii)", prompt: "Describe TWO ways meiosis differs from the cell division by which an embryo grows and develops.", marks: 4, guidance: "Any two paired differences, two marks each: meiosis has two divisions while mitosis has one; meiosis produces four haploid cells while mitosis produces two diploid cells; meiosis produces genetically varied cells while mitosis produces genetically identical cells; meiosis forms gametes while mitosis supports growth and repair." },
      { id: `${sourceId}-q03-d-i`, label: "(d)(i)", prompt: "Suggest TWO reasons cell specialization is important.", marks: 2, guidance: "Any two, one each: enables division of labour; cells develop structures suited to particular functions; specialized cells work together to form tissues and organs; makes complex multicellular organisms possible." },
      { id: `${sourceId}-q03-d-ii`, label: "(d)(ii)", prompt: "Explain why embryonic stem cells can be used to treat physiological diseases.", marks: 2, guidance: "They are undifferentiated and can divide (1) and can develop into specialized replacement cells/tissues to repair damaged organs (1). Credit a suitable example." },
    ],
  },
  {
    id: `${sourceId}-q04`, number: 4, group: 4, title: "Inheritance and variation in skin colour",
    prompt: "Albinism results when a person inherits two recessive alleles for melanin production.",
    parts: [
      { id: `${sourceId}-q04-a`, label: "(a)", prompt: "Distinguish between each pair: allele and gene; dominant and recessive; homozygous and heterozygous.", marks: 6, table: { caption: "Genetics terms", columns: ["Pair", "Difference"], rows: [["Allele / gene", ""], ["Dominant / recessive", ""], ["Homozygous / heterozygous", ""]] }, guidance: "Two marks per pair: gene is a length of DNA coding for a trait/protein, allele is a version of that gene; dominant allele is expressed with one copy, recessive usually only when two copies are present; homozygous has two identical alleles, heterozygous has two different alleles." },
      { id: `${sourceId}-q04-b-i`, label: "(b)(i)", prompt: "Use a genetic diagram to show how a couple with normal pigmentation may have an albino child. Use A for normal and a for albinism.", marks: 5, table: { caption: "Inheritance of albinism", columns: ["Stage", "Answer"], rows: [["Parents' genotypes", ""], ["Gametes", ""], ["Offspring genotypes", ""], ["Chance of albino child", ""]] }, guidance: "Both normally pigmented parents are carriers Aa (1); gametes A and a from each parent (1); correct cross gives AA, Aa, Aa, aa (2); probability albino child is 25%/one quarter (1)." },
      { id: `${sourceId}-q04-b-ii`, label: "(b)(ii)", prompt: "Suggest TWO precautions albino people living in the Caribbean should take outdoors.", marks: 2, guidance: "Any two, one each: use high-SPF sunscreen; wear protective clothing/long sleeves; wear a broad-brimmed hat and UV-protective sunglasses; seek shade/avoid midday sun; have regular skin and eye checks." },
      { id: `${sourceId}-q04-c`, label: "(c)", prompt: "Suggest THREE ways variation in skin colour may occur.", marks: 2, guidance: "Accept genetic differences in alleles, mutation/recombination, and environmental effects such as sun exposure. The supplied paper requests three ideas but prints a two-mark allocation; responses are digitized as asked and the score is capped at the printed two marks." },
    ],
  },
  {
    id: `${sourceId}-q05`, number: 5, group: 5, title: "Vision, alcohol and homeostasis",
    prompt: "The central nervous system links stimuli and responses.",
    parts: [
      { id: `${sourceId}-q05-a`, label: "(a)", prompt: "Draw and label a horizontal section through the human eye and describe how the eye enables us to see.", marks: 6, drawing: true, drawingLabel: "Draw a labelled section through the eye", drawingInstructions: "Include and label the cornea, iris, pupil, lens, retina and optic nerve. Add a short description of how light is focused and signals reach the brain.", guidance: "Award up to 3 for a recognisable, correctly labelled horizontal eye section (cornea, iris/pupil, lens, retina, optic nerve); up to 3 for vision: light enters through cornea/pupil, lens refracts and focuses it on retina, photoreceptors convert light to nerve impulses, optic nerve carries impulses to the brain where an image is interpreted." },
      { id: `${sourceId}-q05-b`, label: "(b)", prompt: "Discuss how alcohol abuse affects the body's ability to respond to stimuli and maintain homeostasis.", marks: 9, guidance: "Award up to 9 clear points: alcohol depresses the central nervous system; slows nerve transmission/reaction time; impairs judgement, coordination and balance; alters vision/speech; increases risk of accidents; affects brain function and dependence; liver damage impairs detoxification and glycogen/blood-glucose control; dehydration/diuresis disrupts water balance; long-term abuse affects temperature regulation, digestion, blood pressure or other homeostatic systems. Credit linked explanations and avoid double-counting repeated effects." },
    ],
  },
  {
    id: `${sourceId}-q06`, number: 6, group: 6, title: "Speciation and natural selection",
    prompt: "Answer all parts about species, the peppered moth and antibiotic resistance.",
    parts: [
      { id: `${sourceId}-q06-a`, label: "(a)", prompt: "Name THREE characteristics that distinguish a biological species and THREE factors that may lead to formation of a new species.", marks: 6, table: { caption: "Species and speciation", columns: ["Characteristics of a species", "Factors leading to a new species"], rows: [["", ""], ["", ""], ["", ""]] }, guidance: "Any three characteristics (one each): organisms can interbreed; produce fertile offspring; share a common gene pool/similar characteristics. Any three factors (one each): geographic isolation; reproductive/behavioural isolation; mutation; natural selection/adaptation to different environments; genetic drift; accumulation of genetic differences." },
      { id: `${sourceId}-q06-b`, label: "(b)", prompt: "The dark form of the peppered moth increased after industrialization. Account for this change.", marks: 3, guidance: "Industrial soot darkened tree surfaces and lichens declined (1); dark moths were better camouflaged and less likely to be eaten by predators (1); they survived and reproduced more, passing the dark allele on so its frequency increased (1)." },
      { id: `${sourceId}-q06-c`, label: "(c)", prompt: "Use natural selection to explain antibiotic resistance.", marks: 6, guidance: "Variation exists in a bacterial population, including rare resistant mutations (1); antibiotic is applied and susceptible bacteria are killed (1); resistant bacteria survive (1), reproduce rapidly (1), and pass resistance genes to offspring or other bacteria (1); the resistant type becomes more common over generations and the antibiotic becomes less effective (1)." },
    ],
  },
];

export const BIOLOGY_2015_MJ_P2_DIGITIZATION = Object.freeze({
  id: sourceId, subjectId: "biology", paper: 2, year: 2015, sitting: "MJ",
  title: "May/June 2015 · Paper 2", duration: 150, totalMarks: 100, allQuestions: true,
  status: "digitized-internal-review-complete",
  source: {
    filename: "CSEC Biology P2 2015 MJ.pdf", sourcePages: [2, 17],
    answerKeySource: "SPARK-authored grading guidance; no official CXC marking scheme supplied",
    notes: "Historical questions and response tables are digitized as text; the soil-extraction and reproductive-system diagrams are cropped from the supplied scan. Food-web, pyramid and eye diagrams are created in the response workspace. Question 4(c) asks for three examples but prints two marks; the displayed mark total follows the printed allocation.",
    reviewNotes: [],
  },
  questions,
  digitization: { completeThroughQuestion: 6, requiredQuestions: 6, reviewedFigures: [1, 2] },
});
