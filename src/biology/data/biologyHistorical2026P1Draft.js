// Digitized historical paper. The answer key is SPARK-authored and clearly
// identified as such because no official key was supplied.
const sourceId = "bio-2026-mj-p1";
const sourceFigure = (name, alt) => ({
  src: `biology/historical/2026-mj-p1/${name}`,
  alt,
});
const item = (number, sourcePage, prompt, options, answerIndex, extra = {}) => ({
  id: `${sourceId}-q${String(number).padStart(2, "0")}`, number, sourcePage, prompt, options, answerIndex, ...extra,
});

const questions = [
  {
    id: `${sourceId}-q01`, number: 1, sourcePage: 2,
    prompt: "Which of the following features is used to classify a group of organisms as Class Insecta?",
    options: ["Size", "Shape", "Colour", "Number of segments"], answerIndex: 3,
    answerReason: "Insects are identified by their segmented body plan, including three body regions and six legs.",
  },
  {
    id: `${sourceId}-q02`, number: 2, sourcePage: 2,
    prompt: "Which of the following sampling methods is MOST suitable for estimating the density of mushrooms in a garden?",
    options: ["Quadrat", "Line transect", "Belt transect", "Mark/Release/Recapture"], answerIndex: 0,
    answerReason: "A quadrat is suitable for estimating the density of organisms that do not move from place to place.",
  },
  {
    id: `${sourceId}-q03`, number: 3, sourcePage: 2,
    prompt: "Which of the following correctly defines a niche and a habitat?",
    options: ["A", "B", "C", "D"], optionsAreReferences: true, answerIndex: 0,
    optionsTable: {
      caption: "Niche and habitat definitions",
      columns: ["Niche", "Habitat"],
      rowHeading: "Option",
      rows: [
        ["A", "The role that an organism plays in the habitat in which it lives", "The place where an organism lives"],
        ["B", "The place where an organism lives", "The role that an organism plays in the habitat in which it lives"],
        ["C", "A community of living organisms that share the environment", "The abiotic and biotic factors of the ecosystem in which an organism lives"],
        ["D", "The biotic factors of the ecosystem where an organism lives", "The abiotic factors of the ecosystem where an organism lives"],
      ],
    },
    answerReason: "A niche describes an organism's role; a habitat is the place where it lives.",
  },
  {
    id: `${sourceId}-q04`, number: 4, sourcePage: 3,
    prompt: "Trophic level 1 is represented by",
    figure: sourceFigure("q04-food-web.png", "Food web showing phytoplankton, zooplankton, small fish and crustaceans, large fish and marine mammals, connected by arrows."),
    options: ["zooplankton", "phytoplankton", "marine mammals", "small fish and crustaceans"], answerIndex: 1,
    answerReason: "Phytoplankton are producers and form the first trophic level.",
  },
  {
    id: `${sourceId}-q05`, number: 5, sourcePage: 3,
    prompt: "Which of the following organisms are MOST important in biodegradation?",
    options: ["Bacteria", "Vultures", "Omnivores", "Earthworms"], answerIndex: 0,
    answerReason: "Bacteria are decomposers that break down dead organic material.",
  },
  {
    id: `${sourceId}-q06`, number: 6, sourcePage: 3,
    prompt: "Which of the following relationships may present harm to one of the organisms involved?",
    source: "I. Commensalism\nII. Parasitism\nIII. Predation",
    options: ["I and II only", "I and III only", "II and III only", "I, II and III"], answerIndex: 2,
    answerReason: "Parasitism harms the host, and predation harms the prey. Commensalism does not harm the unaffected organism.",
  },
  {
    id: `${sourceId}-q07`, number: 7, sourcePage: 4,
    prompt: "Approximately 10% of the energy stored in food is available to the next organism in a food chain because",
    options: [
      "most of the energy is lost as heat during the process of respiration",
      "most of the energy is lost during the process of excretion",
      "there are fewer consumers than producers in a food chain",
      "many consumers compete for the same food source",
    ], answerIndex: 0,
    answerReason: "Much of the energy taken in is used in respiration and released as heat, so only a small portion passes to the next trophic level.",
  },
  {
    id: `${sourceId}-q08`, number: 8, sourcePage: 4,
    prompt: "Which of the following processes convert organic matter to inorganic forms?",
    figure: sourceFigure("q08-carbon-cycle.png", "Carbon-cycle diagram linking atmospheric carbon dioxide, grass, a cow and organic compounds in bacteria and fungi; arrows I to VI show transfers."),
    options: ["I and III only", "II and IV only", "II and VI only", "I, V and VI only"], answerIndex: 2,
    answerReason: "Respiration and decomposer activity return carbon from organic compounds to inorganic carbon dioxide.",
  },
  {
    id: `${sourceId}-q09`, number: 9, sourcePage: 4,
    prompt: "Human activities would have the LEAST immediate impact on",
    options: ["eutrophication", "overpopulation", "coral bleaching", "the formation of fossil fuels"], answerIndex: 3,
    answerReason: "Fossil fuels form over geological time, so their formation is not immediately affected by human activity.",
  },
  {
    id: `${sourceId}-q10`, number: 10, sourcePage: 4,
    prompt: "Replanting trees on a bare hillside is an example of",
    options: [
      "restoration and preservation",
      "reafforestation and restoration",
      "conservation and afforestation",
      "preservation and conservation",
    ], answerIndex: 1,
    answerReason: "Replanting trees is reafforestation and restores a previously degraded area.",
  },
  {
    id: `${sourceId}-q11`, number: 11, sourcePage: 4,
    prompt: "Phase 4 of the graph of population growth is MOST likely due to",
    figure: sourceFigure("q11-population-graph.png", "Population growth curve over time with phases 1, 2, 3 and 4; the population falls during phase 4."),
    options: ["competition from invasive species", "adequate food and space", "a high natural birth rate", "disease resistance"], answerIndex: 0,
    answerReason: "Phase 4 shows the population declining; increased competition from an invasive species can reduce the population.",
  },
  {
    id: `${sourceId}-q12`, number: 12, sourcePage: 4,
    prompt: "When compared to a cheek cell, a muscle cell contains more",
    options: ["chromosomes", "mitochondria", "ribosomes", "vacuoles"], answerIndex: 1,
    answerReason: "Muscle contraction needs energy, so muscle cells contain many mitochondria for aerobic respiration.",
  },
  {
    id: `${sourceId}-q13`, number: 13, sourcePage: 5,
    prompt: "Which of the following comparisons between the cell wall and cell membrane is INCORRECT?",
    options: ["A", "B", "C", "D"], optionsAreReferences: true, answerIndex: 0,
    optionsTable: {
      caption: "Comparison of the cell wall and cell membrane",
      columns: ["Cell wall", "Cell membrane"], rowHeading: "Option",
      rows: [
        ["A", "Found in both plant and animal cells", "Found in animal cells only"],
        ["B", "Freely permeable", "Differentially permeable"],
        ["C", "Contains cellulose", "Does not contain cellulose"],
        ["D", "Found in plant cells only", "Found in both plant and animal cells"],
      ],
    },
    answerReason: "The cell wall is not found in animal cells, and the cell membrane is found in both plant and animal cells.",
  },
  {
    id: `${sourceId}-q14`, number: 14, sourcePage: 5,
    prompt: "The MAJOR feature that is responsible for the rigid structure of the xylem vessel is the",
    figure: sourceFigure("q14-xylem-vessel.png", "Xylem vessel diagram labelling the space, cell wall containing lignin and gap where two cells meet."),
    options: ["lignin", "cell wall", "space in the cells", "gap where two cells meet"], answerIndex: 0,
    answerReason: "Lignin strengthens and waterproofs the xylem vessel wall, helping it remain rigid.",
  },
  {
    id: `${sourceId}-q15`, number: 15, sourcePage: 5,
    prompt: "What can be done to cause the level of the solution in the petri dish to rise after 20 minutes?",
    figure: sourceFigure("q15-osmosis-apparatus.png", "Hollowed potato containing distilled water sits in a petri dish of distilled water."),
    options: [
      "Add 5 g of salt to the distilled water in the potato only.",
      "Add 5 g of salt to the distilled water in the petri dish only.",
      "Add 5 g of salt to the distilled water in both the petri dish and the potato.",
      "Add 0 g of salt to the distilled water in both the petri dish and the potato.",
    ], answerIndex: 1,
    answerReason: "Making the solution outside the potato more concentrated causes water to move out of the potato tissue and into the petri dish by osmosis.",
  },
  {
    id: `${sourceId}-q16`, number: 16, sourcePage: 6,
    prompt: "Autotrophic organisms derive their nutrition from",
    source: "I. water\nII. simple inorganic substances\nIII. complex organic substances",
    options: ["I only", "II only", "III only", "II and III only"], answerIndex: 1,
    answerReason: "Autotrophs make complex food from simple inorganic raw materials; they do not obtain nutrition from complex organic food.",
  },
  {
    id: `${sourceId}-q17`, number: 17, sourcePage: 6,
    prompt: "Which of the following features would NOT enhance a leaf's ability to absorb solar energy?",
    options: ["Large surface area", "Transparent cuticle", "Presence of a vascular bundle", "Numerous chloroplasts in the palisade cells"], answerIndex: 2,
    answerReason: "A vascular bundle transports substances; it is not a feature for absorbing more light energy.",
  },
  {
    id: `${sourceId}-q18`, number: 18, sourcePage: 6,
    prompt: "Which of the following statements BEST accounts for the shape of the graph?",
    figure: sourceFigure("q18-photosynthesis-graph.png", "Graph of rate of photosynthesis against light intensity at 0.03% carbon dioxide, rising then reaching a plateau."),
    options: [
      "As photosynthesis rates increase, there is a decrease in carbon dioxide levels.",
      "As light intensity increases, there is an increase in photosynthesis until there is no further increase in the rate due to some other limiting factor.",
      "As light intensity increases, the rate of photosynthesis also increases until a stationary phase exists, when denaturation of the enzymes occurs.",
      "As carbon dioxide levels gradually increase, there is a similar increase in the rate of photosynthesis until a plateau phase exists, where no further increase in carbon dioxide results in any further increase in photosynthesis.",
    ], answerIndex: 1,
    answerReason: "Light is a limiting factor at first. Once another factor becomes limiting, increasing light intensity no longer raises the rate.",
  },
  {
    id: `${sourceId}-q19`, number: 19, sourcePage: 7,
    prompt: "The samples X, Y and Z MOST likely contain",
    options: ["A", "B", "C", "D"], optionsAreReferences: true, answerIndex: 3,
    source: "Sample X: violet colour with sodium hydroxide and copper sulphate.\nSample Y: blue/black precipitate with iodine.\nSample Z: orange precipitate when heated with Benedict's reagent after hydrolysis.",
    optionsTable: {
      caption: "Possible food contents of samples X, Y and Z",
      columns: ["X", "Y", "Z"], rowHeading: "Option",
      rows: [
        ["A", "Non-reducing sugar", "Starch", "Protein"],
        ["B", "Protein", "Reducing sugar", "Starch"],
        ["C", "Starch", "Protein", "Reducing sugar"],
        ["D", "Protein", "Starch", "Non-reducing sugar"],
      ],
    },
    answerReason: "The Biuret test indicates protein in X, iodine indicates starch in Y, and a positive Benedict's test after hydrolysis indicates non-reducing sugar in Z.",
  },
  {
    id: `${sourceId}-q20`, number: 20, sourcePage: 7,
    prompt: "Which region of the tooth contains a large number of blood vessels and nerves?",
    figure: sourceFigure("q20-tooth-section.png", "Longitudinal section of a tooth with regions I, II, III and IV labelled."),
    options: ["I", "II", "III", "IV"], answerIndex: 2,
    answerReason: "The pulp cavity (labelled III) contains blood vessels and nerve endings.",
  },
  {
    id: `${sourceId}-q21`, number: 21, sourcePage: 8,
    prompt: "A 50-year-old male is advised by his doctor to reduce the amount of salt he consumes in his diet. If he ignores his doctor's advice, he has a high chance of developing",
    options: ["obesity", "diabetes", "hypertension", "sickle-cell anaemia"], answerIndex: 2,
    answerReason: "A high salt intake can contribute to high blood pressure (hypertension).",
  },
  {
    id: `${sourceId}-q22`, number: 22, sourcePage: 8,
    prompt: "Which of the labelled parts represents the rib?",
    figure: sourceFigure("q22-respiratory-system.png", "Human respiratory system with parts I to IV labelled; label II points to a rib."),
    options: ["I", "II", "III", "IV"], answerIndex: 1,
    answerReason: "Label II points to one of the ribs surrounding the lungs.",
  },
  {
    id: `${sourceId}-q23`, number: 23, sourcePage: 8,
    prompt: "The energy released from the process above is",
    source: "C₆H₁₂O₆ + O₂ → CO₂ + H₂O + release of energy",
    options: ["converted to ADP", "converted to ATP", "stored in a high energy bond in ADP", "stored in a high energy bond in CDP"], answerIndex: 1,
    answerReason: "Energy released during respiration is used to form ATP from ADP and phosphate.",
  },
  {
    id: `${sourceId}-q24`, number: 24, sourcePage: 8,
    prompt: "Which of the following conditions is an effect of the carbon monoxide found in cigarette smoke?",
    options: ["Increased heart rate", "Increased beating of cilia", "Reduced oxygen transport in the blood", "Increased mucus production in the cells lining the respiratory passage"], answerIndex: 2,
    answerReason: "Carbon monoxide binds strongly to haemoglobin, reducing the blood's oxygen-carrying capacity.",
  },
  item(25, 8, "An amoeba obtains all the oxygen it needs by diffusion via its cell membrane, while a human needs to have special respiratory surfaces for this purpose. The BEST explanation for this difference is that", [
    "the amoeba does not require much oxygen",
    "oxygen cannot pass through the skin of a human",
    "a human requires a larger volume of oxygen",
    "a human's surface area to volume ratio is too small for diffusion to be effective",
  ], 3, { answerReason: "A human has a much smaller surface area in relation to volume than an amoeba, so diffusion across the body surface is not enough to supply all cells." }),
  item(26, 9, "Which of the following features can be found in red blood cells?", ["I and II only", "I and III only", "II and III only", "I, II and III"], 2, {
    source: "I. Nucleus\nII. Bi-concave shape\nIII. Thin and elastic membrane",
    answerReason: "Mature human red blood cells lack a nucleus and have a biconcave shape with a thin, flexible membrane.",
  }),
  item(27, 9, "In which of the following plant tissues are tracheids found?", ["I only", "II only", "I and II only", "II and III only"], 0, {
    source: "I. Xylem\nII. Phloem\nIII. Epidermis",
    answerReason: "Tracheids are water-conducting cells found in xylem.",
  }),
  item(28, 9, "Artificial immunity can BEST be described as immunity", [
    "acquired from the body's natural defence against disease",
    "produced by deliberate exposure to a pathogen",
    "that has been passed on from mother to child in the uterus",
    "that has been passed on to a child from a mother's colostrum",
  ], 1, { answerReason: "Artificial active immunity is stimulated by deliberate exposure to an antigen, usually through vaccination." }),
  item(29, 9, "Which of the following correctly lists the sequence of activities involved in the clotting of blood?", [
    "I, II, III, IV", "II, III, IV, I", "III, IV, I, II", "IV, III, I, II",
  ], 3, {
    source: "I. Fibrinogen is converted to fibrin.\nII. Blood cells are trapped.\nIII. Platelets are activated.\nIV. Blood vessels are damaged.",
    answerReason: "Damage to a blood vessel activates platelets; clotting reactions form fibrin, which traps blood cells.",
  }),
  item(30, 9, "In the transport of solutes in the phloem, the source is defined as any area of the plant where", [
    "water is loaded into the phloem", "sucrose is loaded into the phloem", "water is taken out of the phloem", "sucrose is taken out of the phloem",
  ], 1, { answerReason: "A source is a region where sucrose is loaded into the phloem for transport to sinks." }),
  item(31, 10, "Which part of the plant contains the MOST starch?", ["I", "II", "III", "IV"], 2, {
    figure: sourceFigure("q31-potato-plant.png", "Potato plant diagram labelled I to IV; label III points to the potato tubers."),
    answerReason: "Potato tubers store starch; label III points to a tuber.",
  }),
  item(32, 10, "Which of the following substances is removed during egestion?", ["Urea", "Bilirubin", "Excess water", "Undigested food"], 3, {
    answerReason: "Egestion is the removal of undigested material from the digestive tract.",
  }),
  item(33, 10, "Which of the following correctly describes movement in plants?", [
    "Irreversible, whole or part movement", "Reversible, whole or part movement", "Irreversible, growth or part movement", "Reversible, growth or part movement",
  ], 2, { answerReason: "Plant movement commonly results from irreversible growth in part of the plant, such as a shoot bending toward light." }),
  item(34, 10, "Locomotion is an evolutionary adaptation performed by animals. What advantages does this mechanism have over the type of movement that occurs in plants?", [
    "I and II only", "I and III only", "II and III only", "I, II and III",
  ], 1, {
    source: "I. The ability to move to favourable conditions\nII. The increased chance of predator attacks\nIII. The ability to find food",
    answerReason: "Locomotion helps animals find favourable conditions and food. It does not provide an advantage to face more predator attacks.",
  }),
  item(35, 11, "Which of the following options BEST describes the terms ‘stimulus’ and ‘response’?", ["A", "B", "C", "D"], 3, {
    optionsAreReferences: true,
    optionsTable: {
      caption: "Stimulus and response",
      columns: ["Stimulus", "Response"], rowHeading: "Option",
      rows: [
        ["A", "A deliberate provocation of an organism", "The movement of an organism"],
        ["B", "An organism's exposure to sunlight", "The growth of an organism away from light"],
        ["C", "A wave of excitement in an organism", "Locomotion of an organism"],
        ["D", "A detectable change in an organism's environment", "An organism's reaction to a change in its environment"],
      ],
    },
    answerReason: "A stimulus is a detectable environmental change; a response is the organism's reaction to it.",
  }),
  item(36, 11, "The numbered structures are", ["A", "B", "C", "D"], 1, {
    figure: sourceFigure("q36-reflex-neurons.png", "Diagram of an arm and spinal cord showing three nerve pathways labelled I, II and III."),
    optionsAreReferences: true,
    optionsTable: {
      caption: "Nerve pathways shown in the diagram",
      columns: ["I", "II", "III"], rowHeading: "Option",
      rows: [
        ["A", "Sensory neurone", "Motor neurone", "Relay neurone"],
        ["B", "Motor neurone", "Sensory neurone", "Relay neurone"],
        ["C", "Sensory neurone", "Relay neurone", "Motor neurone"],
        ["D", "Motor neurone", "Relay neurone", "Sensory neurone"],
      ],
    },
    answerReason: "I carries a motor impulse from the spinal cord toward the biceps, II carries a sensory impulse from the hand, and III is the relay pathway in the spinal cord.",
  }),
  item(37, 12, "Which labelled structure relays the impulse to an effector?", ["A", "B", "C", "D"], 2, {
    figure: sourceFigure("q37-reflex-arc.png", "Reflex arc diagram with receptor A, relay structure B and pathway C leading to an effector."),
    answerReason: "The motor neurone (label C) carries the impulse from the spinal cord to the effector muscle.",
  }),
  item(38, 12, "The function of the choroid layer in the eye is to", [
    "focus most light rays", "prevent internal reflection", "maintain the shape of the eyeball", "control the amount of light entering the eye",
  ], 1, { answerReason: "The dark pigment in the choroid absorbs stray light and prevents internal reflection." }),
  item(39, 13, "Which structure is NOT involved in temperature regulation?", ["I", "II", "III", "IV"], 1, {
    figure: sourceFigure("q39-skin-section.png", "Section of human skin labelled I, II, III and IV, including a hair, sebaceous gland, blood vessel and sweat gland."),
    answerReason: "Label II is the sebaceous gland, which produces sebum; it is not a temperature-control structure.",
  }),
  item(40, 13, "Which of the following sequences of events occurs during the germination of a seed?", [
    "I → II → III", "I → III → II", "II → I → III", "II → III → I",
  ], 3, {
    source: "I. The embryo uses food to develop the radicle and plumule.\nII. Enzymes break down proteins into amino acids.\nIII. Soluble products move into the embryo.",
    answerReason: "Stored food is first digested by enzymes, soluble products move to the embryo, and the embryo uses them to grow.",
  }),
  item(41, 13, "Which of the following structures is common to both cells?", ["Cilium", "Nucleus", "Cell wall", "Acrosome"], 1, {
    figure: sourceFigure("q41-specialised-cells.png", "Diagrams of an ovum labelled I and a sperm cell labelled II."),
    answerReason: "Both the ovum and sperm contain a nucleus. The other listed structures are not shared by both cells.",
  }),
  item(42, 14, "The production of new organisms from one parent only is known as", ["mitosis", "meiosis", "sexual reproduction", "asexual reproduction"], 3, {
    answerReason: "Asexual reproduction produces offspring from a single parent without fusion of gametes.",
  }),
  item(43, 14, "Which of the following sequences is the correct order of activities in the menstrual cycle?", [
    "I → II → III → IV", "II → I → III → IV", "IV → III → II → I", "IV → I → II → III",
  ], 3, {
    source: "I. Repair of the uterine lining\nII. Ovulation\nIII. Shedding of the uterine lining\nIV. Development of the Graafian follicle",
    answerReason: "The follicle develops, the uterine lining is repaired, ovulation occurs, and the lining is later shed if pregnancy does not occur.",
  }),
  item(44, 14, "Which of the following forms of birth control is MOST likely 100% effective?", ["Condom", "Diaphragm", "Tubal ligation", "Birth control pill"], 2, {
    answerReason: "Tubal ligation is a permanent contraceptive procedure that blocks the fallopian tubes.",
  }),
  item(45, 14, "Which of the following statements is true concerning the flowers?", [
    "I is pollinated by a hummingbird; II is pollinated by the wind.",
    "Both are pollinated by hummingbirds.",
    "Petals are absent from both I and II.",
    "Both are wind pollinated.",
  ], 0, {
    figure: sourceFigure("q45-flower-types.png", "Two flower forms: a tubular flower labelled I and an exposed flower with prominent anthers and stigmas labelled II."),
    answerReason: "The tubular flower is suited to hummingbird pollination, while the exposed structures of flower II are consistent with wind pollination.",
  }),
  item(46, 14, "Which of the following shows the correct sequence for seed formation after fertilization?", [
    "Ovule → zygote → embryo → seed", "Ovule → embryo → seed → zygote", "Embryo → ovule → zygote → seed", "Embryo → zygote → ovule → seed",
  ], 0, { answerReason: "After fertilisation the zygote develops into an embryo within the ovule, which matures into a seed." }),
  item(47, 15, "A vector is defined as an organism that", [
    "bites humans", "causes diseases", "lives on other organisms", "transmits disease-carrying organisms",
  ], 3, { answerReason: "A vector carries and transmits a disease-causing organism between hosts." }),
  item(48, 15, "At which stage is this vector easily controlled by the use of aerosol insecticides?", ["I", "II", "III", "IV"], 3, {
    figure: sourceFigure("q48-mosquito-life-cycle.png", "Mosquito life cycle showing eggs at I, larva at II, pupa at III and adult mosquito at IV."),
    answerReason: "Aerosol insecticide is most readily used against the adult mosquito, stage IV.",
  }),
  item(49, 15, "A 60-year-old man has been diagnosed with hypertension as well as diabetes. Which of the following treatments would be MOST effective for the diseases?", [
    "Exercising and lowering the intake of salt and refined carbohydrates",
    "Spending more time watching television to relax",
    "Starting a rigorous exercise programme",
    "Taking insulin injections",
  ], 0, { answerReason: "Regular moderate exercise and reducing salt and refined carbohydrates support management of both conditions; any treatment plan should be guided by the person's clinician." }),
  item(50, 15, "Which of the following statements BEST describes a chromosome?", [
    "Two forms of the same gene", "Structure made up of DNA wrapped around histones", "Nucleic acid that contains all genetic information", "Part of the DNA which carries genetic information to produce a protein",
  ], 1, { answerReason: "A chromosome consists of DNA packaged with proteins, including histones." }),
  item(51, 16, "The correct order of the stages is", [
    "II, I, IV and III", "III, I, II and IV", "III, II, I and IV", "IV, III, II and I",
  ], 2, {
    figure: sourceFigure("q51-mitosis-stages.png", "Four cell diagrams labelled I to IV showing stages of mitosis."),
    answerReason: "The diagrams show prophase (III), metaphase (II), anaphase (I) and telophase (IV).",
  }),
  item(52, 16, "On a certain Caribbean island where sugar cane is grown, a fungus is accidentally introduced into the island and destroys the entire sugar cane crop. Which of the following BEST explains why the entire crop was destroyed by the fungus?", [
    "The plants were old and therefore more susceptible to the fungus.",
    "The plants were not of a hardy enough variety to withstand the fungus.",
    "The plants were planted too close together so the fungus spread easily.",
    "There was no genetic variation among the plants so none could survive the attack.",
  ], 3, { answerReason: "With little genetic variation, the crop may share the same susceptibility, leaving no resistant plants to survive the outbreak." }),
  item(53, 16, "Which of the following statements about meiosis is NOT true?", [
    "It allows for genetic variation.", "It results in the production of gametes.", "It doubles the number of chromosomes in gametes.", "It causes haploid cells to form from diploid cells.",
  ], 2, { answerReason: "Meiosis halves the chromosome number to produce haploid gametes; it does not double it." }),
  item(54, 17, "What percentage of the offspring are likely to have white flowers in the following crosses?", ["A", "B", "C", "D"], 0, {
    optionsAreReferences: true,
    optionsTable: {
      caption: "Percentage of offspring with white flowers",
      columns: ["Homozygous dominant (PP) × homozygous recessive (pp)", "Heterozygous (Pp) × homozygous recessive (pp)"],
      rowHeading: "Option",
      rows: [["A", "0%", "50%"], ["B", "25%", "75%"], ["C", "50%", "100%"], ["D", "100%", "0%"]],
    },
    answerReason: "PP × pp produces only purple heterozygotes (0% white); Pp × pp produces half pp offspring (50% white).",
  }),
  item(55, 17, "Albinism is caused by a recessive allele. Two normal parents produce an albino child. This is because", [
    "both parents were homozygous recessive",
    "both parents were heterozygous for the gene",
    "one parent was homozygous dominant for the trait and the other heterozygous",
    "one parent was homozygous dominant for the trait and the other homozygous recessive",
  ], 1, { answerReason: "Two heterozygous parents can each pass the recessive allele, producing an albino homozygous recessive child." }),
  item(56, 17, "Two goats, heterozygous for fast growth rate, are crossed. What percentage of the entire F₁ population would be expected to possess homozygous alleles?", ["25%", "75%", "50%", "100%"], 2, {
    answerReason: "A heterozygote cross gives 1 homozygous dominant : 2 heterozygous : 1 homozygous recessive, so 2 of 4 offspring are homozygous (50%).",
  }),
  item(57, 17, "Variation in populations is due to", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, {
    source: "I. Mutation\nII. Crossing over\nIII. Asexual reproduction",
    answerReason: "Mutation and crossing over create genetic variation; asexual reproduction generally produces genetically similar offspring unless mutation occurs.",
  }),
  item(58, 17, "A species consists of members that", [
    "occupy the same habitat", "reproduce by asexual means", "interbreed under natural conditions", "interbreed to produce infertile offspring",
  ], 2, { answerReason: "A species is commonly defined as a group whose members can interbreed under natural conditions and produce fertile offspring." }),
  item(59, 18, "Which of the following descriptions is true of natural and artificial selection?", ["A", "B", "C", "D"], 0, {
    optionsAreReferences: true,
    optionsTable: {
      caption: "Natural selection and artificial selection",
      columns: ["Natural selection", "Artificial selection"], rowHeading: "Option",
      rows: [
        ["A", "Produces great biological diversity", "Produces very different organisms from natural populations"],
        ["B", "Involves genetic modification in nature", "Largely controlled by the environment"],
        ["C", "Occurs in domestic populations", "Occurs in natural populations"],
        ["D", "Is a faster process", "Is a slower process"],
      ],
    },
    answerReason: "Natural selection contributes to biological diversity, while artificial selection can produce forms that differ markedly from their wild ancestors.",
  }),
  item(60, 18, "In which of the stages above can insulin be produced by the bacterium?", ["I", "II", "III", "IV"], 3, {
    figure: sourceFigure("q60-insulin-engineering.png", "Genetic engineering stages showing an insulin gene joined to a bacterial plasmid and introduced into a bacterium."),
    source: "The diagram shows stages I, II, III and IV in the production of insulin by genetic engineering.",
    answerReason: "The bacterium produces insulin after it receives and expresses the recombinant plasmid, shown at stage IV.",
  }),
];

export const BIOLOGY_2026_MJ_P1_DIGITIZATION_DRAFT = Object.freeze({
  id: sourceId,
  subjectId: "biology",
  paper: 1,
  year: 2026,
  sitting: "MJ",
  title: "May/June 2026 · Paper 1",
  duration: 75,
  totalMarks: 60,
  status: "digitized-internal-review-complete",
  source: {
    filename: "CSEC Biology P1 2026 MJ.pdf",
    sourcePages: [2, 18],
    answerKeySource: "SPARK-authored key; no official key supplied",
    notes: "All 60 question stems and options have been compared with the user-supplied scan; the 17 required figure crops and SPARK-authored answer explanations have been reviewed against the displayed source material. No official answer key was supplied; the key is labelled as SPARK-authored.",
  },
  questions,
  digitization: { completeThroughQuestion: 60, requiredQuestions: 60, reviewedFigures: [4, 8, 11, 14, 15, 18, 20, 22, 31, 36, 37, 39, 41, 45, 48, 51, 60] },
});
