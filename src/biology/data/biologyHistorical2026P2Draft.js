// Digital transcription from the supplied source paper, with SPARK-authored
// answer guidance. It does not reproduce an official CXC marking scheme.
const sourceId = "bio-2026-mj-p2";
const figure = (name, alt) => ({
  src: `biology/historical/2026-mj-p2/${name}`,
  alt,
});

const questions = [
  {
    id: `${sourceId}-q01`, number: 1, group: 1, title: "Cells and ecosystems",
    prompt: "Answer all parts of this question.",
    parts: [
      { id: `${sourceId}-q01-a`, label: "(a)", prompt: "List FOUR structures that are common to BOTH an animal cell and a plant cell.", marks: 4, guidance: "Any four shared structures: cell membrane, cytoplasm, nucleus, mitochondria, ribosomes, endoplasmic reticulum or Golgi apparatus. Do not credit a plant cell wall or chloroplast as common to animal cells." },
      { id: `${sourceId}-q01-b`, label: "(b)", prompt: "Suggest an aim for the experiment outlined in (a).", marks: 1, guidance: "A suitable aim compares or observes the structures in plant and animal cells using a microscope; for example, to identify similarities and differences between the two cell types." },
      { id: `${sourceId}-q01-c`, label: "(c)", prompt: "Draw a large, labelled diagram of what you expect to see when ONE plant cell is examined at high power magnification.", marks: 5, drawing: true, drawingLabel: "Plant cell diagram", drawingInstructions: "Draw one clear plant cell as seen in the microscope. Add straight label lines and label appropriate visible structures.", guidance: "Award for a large, biologically plausible onion epidermal cell; clear outline and internal structures; correct labels such as cell wall, cell membrane, cytoplasm, nucleus and vacuole; and neat, unshaded biological drawing. Do not require chloroplasts in onion epidermal cells." },
      { id: `${sourceId}-q01-d`, label: "(d)", prompt: "When conducting the experiment, the students used methylene blue and iodine. State ONE reason why these substances were used in the experiment.", marks: 1, guidance: "They act as stains that increase contrast and make cell structures easier to see. Methylene blue commonly makes the nucleus more visible." },
      { id: `${sourceId}-q01-e`, label: "(e)", prompt: "Suggest TWO precautions which the students should take when conducting the experiment outlined in (a).", marks: 2, guidance: "Any two suitable safety or specimen-handling precautions: handle glass slides/coverslips carefully; use stains with a dropper and avoid skin/eye contact; do not ingest chemicals; carry the microscope with two hands; focus carefully to avoid breaking the slide." },
      { id: `${sourceId}-q01-f`, label: "(f)", prompt: "The students were not able to see chloroplasts when they looked at the sample obtained from the epidermis of the onion bulb. Suggest a reason why the chloroplasts were NOT visible in the onion sample.", marks: 1, guidance: "Onion bulb epidermal cells are underground storage cells, not photosynthetic leaf cells. They are not exposed to light and generally lack chloroplasts." },
      { id: `${sourceId}-q01-g`, label: "(g)", prompt: "Complete Table 1 by suggesting THREE ways in which a cactus plant is adapted to survive in the desert.", marks: 3, table: { caption: "Table 1: Adaptations", columns: ["Organism", "Adaptation"], rows: [["Elephant", "Very large ears that it flaps to keep cool."], ["Cactus", "1. ____________________\n2. ____________________\n3. ____________________"]] }, guidance: "Any three valid adaptations linked to desert survival: leaves reduced to spines to reduce water loss; thick fleshy stem stores water and carries out photosynthesis; waxy cuticle reduces evaporation; extensive shallow roots absorb brief rainfall; deep roots reach water; stomata open mainly at night. Credit a clear adaptation, not an unrelated feature." },
      { id: `${sourceId}-q01-h`, label: "(h)", prompt: "Figure 1 is a food web showing the relationship between organisms in an ecosystem. Using the food web, identify (i) THREE carnivores, (ii) ONE omnivore and (iii) ONE herbivore.", marks: 5, figures: [figure("q01-food-web.png", "Food web containing a bear, rodent, fox, deer, clam, fish, hawk, snake, sparrow, mushroom, earthworm and fruit.")], guidance: "One mark for each valid organism in the requested category, up to five. Accept three organisms that eat other animals as carnivores (for example hawk, snake, fox or fish where supported by the arrows); bear as an omnivore because it eats fruit and animals; and deer or rodent as a herbivore. Follow the arrows in the supplied food web." },
      { id: `${sourceId}-q01-i`, label: "(i)", prompt: "Using the food web in Figure 1, identify a decomposer and explain its role in the food web.", marks: 3, guidance: "Identify the mushroom as the decomposer (1 mark); explain that it breaks down dead organic matter and returns nutrients/mineral ions to the ecosystem for reuse (up to 2 marks)." },
    ],
  },
  {
    id: `${sourceId}-q02`, number: 2, group: 2, title: "Plant and animal nutrition",
    prompt: "Pedro placed his mother's potted plant in a nearby cupboard so his puppy would not damage it. He forgot to remove it, and the plant remained in the cupboard for two days.",
    parts: [
      { id: `${sourceId}-q02-a`, label: "(a)", prompt: "Complete Table 2 by giving TWO other substances the plant needs to survive and the route by which EACH substance enters the plant.", marks: 4, table: { caption: "Substances required by plants and their route of entry", columns: ["Substance", "Route of entry into the plant"], rows: [["", ""], ["", ""]] }, guidance: "Two valid substance-and-route pairs, two marks each: water enters through root hairs and moves in xylem; mineral ions enter mainly through root hairs by active transport/diffusion; carbon dioxide enters leaves through stomata. Do not credit sunlight as a substance." },
      { id: `${sourceId}-q02-b`, label: "(b)", prompt: "Explain ONE biological implication of leaving the potted plant in the cupboard for 48 hours.", marks: 2, guidance: "Without light, photosynthesis is greatly reduced or stops. The plant continues respiration and uses stored carbohydrate, so growth may slow and it may become pale or wilt; explain one linked consequence." },
      { id: `${sourceId}-q02-c`, label: "(c)", prompt: "Pedro was surprised that the plant did not die during the two days in the cupboard. Explain to Pedro why the plant did not die.", marks: 3, guidance: "The plant had stored food (for example starch) made before it was placed in the cupboard; it can use this reserve in respiration to release energy and maintain essential processes for a short time. It also had access to water and minerals unless these ran out." },
      { id: `${sourceId}-q02-d`, label: "(d)", prompt: "Figure 2 shows the internal structure of a typical tooth. State the names of the structures labelled A–F.", marks: 3, figures: [figure("q02-tooth.png", "Cross-section of a tooth labelled A, B, C, D, E and F, with the gum shown.")], guidance: "Award ½ mark for each correct label: A enamel; B dentine; C pulp cavity; D blood vessels and nerves; E cementum; F root canal. Accept equivalent correct biological terms, such as odontoblast/pulp tissue for D where the pointer is clearly identified." },
      { id: `${sourceId}-q02-e`, label: "(e)", prompt: "Pedro lost one of his teeth a few days after a cricket ball struck his face. Suggest THREE consequences which may occur because of Pedro's premature tooth loss.", marks: 3, guidance: "Any three reasonable consequences: difficulty biting or chewing; speech/pronunciation changes; remaining teeth may drift or become misaligned; altered appearance/self-confidence; food may be less thoroughly broken down before swallowing." },
    ],
  },
  {
    id: `${sourceId}-q03`, number: 3, group: 3, title: "Sampling and environmental change",
    prompt: "Jacob noticed many wood lice living near his home and used capture–recapture to estimate their population.",
    parts: [
      { id: `${sourceId}-q03-a`, label: "(a)", prompt: "List THREE other methods ecologists may use to study organisms in an ecosystem, apart from capture–recapture.", marks: 3, guidance: "Any three suitable methods: quadrat sampling, line transect, belt transect, sweep net, pitfall trap, pooter, plankton net, direct observation or an appropriate camera trap." },
      { id: `${sourceId}-q03-b`, label: "(b)", prompt: "Jacob first collected and marked 20 wood lice. One week later, he captured 50 wood lice, 10 of which were marked. Using a suitable equation, estimate the number of wood lice in the area.", marks: 2, guidance: "Use population estimate = (number marked first × number caught second) ÷ number of marked animals recaptured = (20 × 50) ÷ 10 = 100 wood lice. Award for a correct equation/substitution and estimate." },
      { id: `${sourceId}-q03-c`, label: "(c)", prompt: "Suggest TWO assumptions Jacob may have made for the capture–recapture estimate to be realistic.", marks: 2, guidance: "Any two: the population is closed between samples (no major births, deaths, immigration or emigration); marks remain visible and do not affect survival or recapture; marked animals mix randomly back into the population; every animal has a similar chance of capture." },
      { id: `${sourceId}-q03-d`, label: "(d)", prompt: "List FOUR abiotic factors which may influence an ecosystem.", marks: 4, guidance: "Any four non-living environmental factors: temperature, light intensity, water availability, humidity, soil pH, salinity, dissolved oxygen, wind, rainfall or mineral/nutrient availability." },
      { id: `${sourceId}-q03-e`, label: "(e)", prompt: "A large construction project was planned to begin in Jacob's neighbourhood. Suggest FOUR negative environmental consequences that could result.", marks: 4, guidance: "Any four distinct consequences: habitat destruction/fragmentation, reduced biodiversity, soil erosion, sediment entering waterways, air or water pollution, noise/light disturbance, increased runoff/flooding, dust, or loss of ecosystem services." },
    ],
  },
  {
    id: `${sourceId}-q04`, number: 4, group: 4, title: "Fertilisation and plant distribution",
    prompt: "Answer all parts of this question.",
    parts: [
      { id: `${sourceId}-q04-a`, label: "(a)", prompt: "Define the term fertilization.", marks: 2, guidance: "The fusion of the male and female gamete nuclei (or their cells) to form a zygote. Award for fusion and formation of a zygote." },
      { id: `${sourceId}-q04-b`, label: "(b)", prompt: "List FOUR features that may be used to determine if a flower is wind-pollinated.", marks: 4, guidance: "Any four: small/dull petals; little or no scent/nectar; exposed dangling anthers; abundant light pollen; large feathery exposed stigma; flowers often arranged in groups/catkins." },
      { id: `${sourceId}-q04-c`, label: "(c)", prompt: "Tom says a cucumber is a fruit while Jenny says it is a vegetable. Explain why Tom's classification is correct.", marks: 3, guidance: "Botanically, a fruit develops from the flower's ovary after fertilisation and contains seeds; a cucumber fits this definition. ‘Vegetable’ is a culinary use/category, not the botanical classification." },
      { id: `${sourceId}-q04-d`, label: "(d)", prompt: "Botanists visiting the distant island of Micoe found familiar plant species although it was hundreds of miles from their country and university. Explain THREE ways the familiar plants could have arrived on Micoe.", marks: 6, guidance: "Three explained dispersal routes, two marks each: seeds/spores carried by wind; floating on currents or storm water; transported by birds/other animals externally or after passing through the gut; or introduced by people in cargo, soil, boats, footwear or horticulture. Link each route to successful arrival/establishment." },
    ],
  },
  {
    id: `${sourceId}-q05`, number: 5, group: 5, title: "Selection and inheritance",
    prompt: "Mr Banks grows snapdragons commercially. The white allele is Cʷ and the red allele is Cʳ; the paper describes these alleles as codominant and identifies the heterozygous flowers as pink.",
    parts: [
      { id: `${sourceId}-q05-a-i`, label: "(a)(i)", prompt: "Define artificial selection.", marks: 2, guidance: "Humans deliberately choose organisms with desired inherited characteristics to breed, so those characteristics become more common in later generations." },
      { id: `${sourceId}-q05-a-ii`, label: "(a)(ii)", prompt: "Define codominance.", marks: 1, guidance: "Both alleles in a heterozygote are expressed in the phenotype." },
      { id: `${sourceId}-q05-b`, label: "(b)", prompt: "State the genotype of EACH flower colour: white, pink and red.", marks: 3, guidance: "White CʷCʷ; pink CʷCʳ; red CʳCʳ. The source calls the inheritance codominance while describing a pink heterozygote, which is usually termed incomplete dominance; the accepted genotypes follow the stated phenotypes and alleles." },
      { id: `${sourceId}-q05-c-i`, label: "(c)(i)", prompt: "Using a genetic diagram, show ONE way Mr Banks can continuously supply his wife with pink snapdragons. State which flowers will be crossed.", marks: 4, drawing: true, drawingLabel: "Snapdragon genetic cross", drawingInstructions: "Show the parental genotypes, gametes and offspring genotypes in a clear Punnett square or genetic diagram.", guidance: "Cross a homozygous red flower (CʳCʳ) with a homozygous white flower (CʷCʷ). Show gametes Cʳ and Cʷ and offspring all CʷCʳ (pink). Give one mark each for correct parents, gametes, offspring cross and conclusion that all offspring are pink." },
      { id: `${sourceId}-q05-c-ii`, label: "(c)(ii)", prompt: "Determine the phenotypic ratio obtained from the genetic diagram in (c)(i). Express your answer as a percentage.", marks: 2, guidance: "100% pink (0% white, 100% pink, 0% red)." },
      { id: `${sourceId}-q05-d`, label: "(d)", prompt: "Mr Banks found a small patch of yellow snapdragons among the white snapdragons, although he had not planted them. Suggest a biological explanation for their presence.", marks: 3, guidance: "A mutation may have produced a new allele affecting pigment, which was inherited by the plants in the patch. Credit a clear alternative such as accidental seed introduction only if it is biologically explained and fits the scenario." },
    ],
  },
  {
    id: `${sourceId}-q06`, number: 6, group: 6, title: "Nutrition and ecological relationships",
    prompt: "Answer all parts of this question.",
    parts: [
      { id: `${sourceId}-q06-a-i`, label: "(a)(i)", prompt: "Define autotrophic nutrition and state ONE example.", marks: 2, guidance: "An organism makes complex organic food from simple inorganic substances, usually using light energy; example: a green plant or alga." },
      { id: `${sourceId}-q06-a-ii`, label: "(a)(ii)", prompt: "Define heterotrophic nutrition and state ONE example.", marks: 2, guidance: "An organism obtains ready-made organic food from other organisms or their products; example: an animal, fungus or non-photosynthetic bacterium." },
      { id: `${sourceId}-q06-b`, label: "(b)", prompt: "Name TWO minerals that are important in autotrophic nutrition.", marks: 2, guidance: "Any two suitable mineral ions, such as nitrate, magnesium, phosphate, potassium or iron." },
      { id: `${sourceId}-q06-c`, label: "(c)", prompt: "Explain the significance of the small swellings (root nodules) on black-eyed pea plants.", marks: 3, guidance: "Root nodules contain nitrogen-fixing bacteria (such as Rhizobium). The bacteria convert atmospheric nitrogen into usable nitrogen compounds for the plant; the plant supplies sugars/shelter, so both benefit." },
      { id: `${sourceId}-q06-d`, label: "(d)", prompt: "Ants sometimes cut pieces of hibiscus leaves and carry them to their nests. They chew but do not swallow the leaves. The fungus then grows on the chewed leaves in the ants' nests. The ants take care of the fungus and, when it is mature, feed their larvae with the fungus. Explain the nature of the relationship between the fungus and the ants.", marks: 3, guidance: "Mutualism: ants provide leaf material and a protected growing place; the fungus provides food for the ant colony. Both organisms benefit." },
      { id: `${sourceId}-q06-e`, label: "(e)", prompt: "Small birds also feed on the hibiscus plant. Explain why this relationship CANNOT be described as a symbiotic one.", marks: 3, guidance: "Birds obtain food while the hibiscus is harmed by loss of tissue. This is a feeding interaction (herbivory), not the close, sustained association described here as symbiosis." },
    ],
  },
];

export const BIOLOGY_2026_MJ_P2_DIGITIZATION_DRAFT = Object.freeze({
  id: sourceId,
  subjectId: "biology",
  paper: 2,
  year: 2026,
  sitting: "MJ",
  title: "May/June 2026 · Paper 2",
  duration: 150,
  totalMarks: 100,
  allQuestions: true,
  status: "digitized-internal-review-complete",
  source: {
    filename: "CSEC Biology P2 2026 MJ.pdf",
    sourcePages: [4, 17],
    answerKeySource: "SPARK-authored guidance; no official marking scheme supplied",
    notes: "All six questions, their parts and printed mark totals have been transcribed from the supplied scan. The two question figures are cropped from their source pages and checked against them. SPARK-authored guidance has been reviewed against the question material; no official marking scheme was supplied. The source calls the red/white snapdragon inheritance codominance while describing a pink heterozygote; the guidance preserves the wording and uses the stated phenotype for its genetic cross.",
    reviewNotes: [],
  },
  questions,
  digitization: { completeThroughQuestion: 6, requiredQuestions: 6, reviewedFigures: [1, 2] },
});
