import figures from "./hsbArchiveFigures.json";
import { HSB_2024_JAN_P2_MARKING_CRITERIA } from "./hsbArchive2024JanuaryPaper2AuthoredScheme";

const sitting = "2024-jan-p2";
const art = figures[sitting];
const answerGuidance = [
  [
    "Examples include cataract (lens becomes cloudy), glaucoma (optic-nerve damage often associated with raised eye pressure), or conjunctivitis (inflammation/infection of conjunctiva). Describe the chosen condition accurately.",
    "Match treatment to the named condition: cataracts may be treated by surgery replacing the cloudy lens; glaucoma may be managed with prescribed drops/laser/surgery; conjunctivitis care depends on cause. Do not recommend unsupervised medication.",
    "Choose the figure in which rays from the object focus on the retina, as indicated by the diagram. Compare the ray convergence in both cropped figures.",
    "Accommodation is the change in lens shape/focusing power that keeps images focused on the retina as viewing distance changes.",
    "For a near object, ciliary muscles contract, suspensory ligaments slacken, and the lens becomes thicker/more convex; for a distant object, the opposite changes flatten it. Describe the sequence for the clearly focused object shown.",
    "Read which sex has the higher plotted death values in the relevant graph, then offer one plausible social/biological/access-related explanation as a hypothesis. The graph alone cannot establish why; follow its age-group and disease labels.",
    "State two trends visible across age groups or disease categories, such as deaths generally rising with age or one condition showing a different age pattern. Use values/trends from the graph rather than repeating male-female differences.",
    "Shared risks include high-sodium/unbalanced diet, physical inactivity, tobacco use, excess alcohol, and family history. Give two recognized risks; age and sex are excluded by the prompt.",
  ],
  [
    "Passive transport moves substances down a concentration/electrochemical gradient without cellular energy input; diffusion and osmosis are examples.",
    "Examples include glucose absorption by sodium-glucose co-transport in the small intestine and reabsorption of glucose/amino acids in kidney tubules. Name two body processes that use energy-dependent transport.",
    "Plasma is the liquid part of blood containing clotting proteins and other dissolved substances. Serum is the fluid left after blood clots, so most clotting factors (including fibrinogen) have been removed/used.",
    "A high solute concentration in blood lowers its water potential, so water tends to move out of tissue cells toward the blood by osmosis; actual movement also depends on capillary pressure and regulation.",
    "Hypertension is a likely intended answer because high salt intake is associated with raised blood pressure, but a vignette alone cannot diagnose it. Severe dehydration is another possible concern depending on context; explain a defensible choice.",
    "Greater fluid volume in circulation can increase blood pressure and cardiac workload. Salt does not make water move directly into vessels in every circumstance; kidney and hormone regulation also affect volume.",
    "Platelets help form a clot to reduce bleeding; white blood cells/phagocytes engulf microbes and lymphocytes produce antibodies or targeted responses. Plasma carries these components. Explain at least two defenses and avoid saying blood sterility is guaranteed.",
  ],
  [
    "Photosynthesis uses light energy to convert carbon dioxide and water into glucose, releasing oxygen; name the process and its products/reactants clearly.",
    "Carbon dioxide + water → glucose + oxygen, in light and chlorophyll. Balanced form: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.",
    "Photosynthesis takes place in chloroplasts of plant cells, especially leaf mesophyll cells.",
    "Chlorophyll is the light-absorbing pigment needed for photosynthesis.",
    "Fewer plants can reduce food, medicines, materials and livelihoods; lower photosynthetic uptake can affect atmospheric carbon and climate; habitat loss harms pollination/ecosystem services. Explain two distinct human effects.",
    "Name an activity such as burning fossil fuels or clearing/burning forests. Explain that combustion releases stored carbon as CO₂, or deforestation reduces uptake and may release stored carbon.",
    "Effects include sea-level rise, more heat extremes, changing rainfall/drought, stronger coastal flooding, coral stress, and shifting species ranges. Give three distinct plausible effects; climate impacts vary by region and scenario.",
  ],
  [
    "A pollutant is a substance or energy introduced into the environment in a quantity or form that causes harmful change.",
    "Agricultural examples include fertilizer, pesticide, manure runoff; industrial examples include smoke, chemical effluent, or oil. Give one example in each category.",
    "Air pollution can worsen asthma/respiratory or cardiovascular disease, injure plants, reduce visibility, or contribute to acid deposition. State two distinct harms.",
    "Marine pollution can damage coral/fisheries, reduce tourism, harm beaches and recreation, and require costly cleanup, reducing jobs/income. Explain two separate links to regional economies.",
    "Governments can enforce wastewater and ship-discharge rules, improve sewage treatment, reduce single-use plastics, protect mangroves/coral, and coordinate regional monitoring. Recommend three practical actions.",
    "Air pollutants such as sulfur and nitrogen oxides can form acids in clouds and return as acid deposition; this acidifies rivers/ponds and can harm fish, plants, and other aquatic organisms. Deposition can occur far from its source.",
  ],
  [
    "At the end of mitosis, each daughter cell normally has 46 chromosomes; at the end of meiosis, each gamete has 23. These counts assume a typical human cell.",
    "At metaphase, chromosomes line up at the cell equator. At telophase, chromosomes reach opposite poles, new nuclear membranes form, and chromosomes begin to uncoil; cytokinesis may follow.",
    "A seed grows by sexual reproduction and may inherit a new combination of alleles, so the tree may differ. A cutting, graft, or air-layering is vegetative propagation that can produce a clone of the parent, subject to variation/mutation.",
    "Kylie likely used genetically varied sexual propagation, so some trees had alleles conferring resistance; Karene's genetically similar/clonal trees shared susceptibility, allowing rapid spread. Disease environment and management also matter.",
  ],
  [
    "A pandemic is an epidemic that spreads across multiple countries/continents; an endemic disease is consistently present at an expected level in a particular population or area.",
    "Immunity is the capacity to resist or control a particular infection through immune defenses.",
    "Immunization is the process of making a person protected, usually through vaccination; the term can also include acquiring protection by other routes, depending on the syllabus definition.",
    "COVID-19 vaccines provide artificially acquired active immunity: vaccine antigen stimulates antibody and cellular responses and immune memory. Protection is not immediate or absolute.",
    "Examples include diabetes and cardiovascular disease, chronic lung disease, cancer, or chronic kidney disease. Give two NCDs associated with higher risk of severe COVID-19, without implying every person with them will die.",
    "Examples: long sedentary hours can affect fitness and social connection; poor sleep or chronic stress can harm mood/health; increased access to energy-dense food can raise NCD risk. Discuss two behaviors, mechanisms, and possible social/physical effects without assuming higher income harms everyone.",
  ],
];

const questions = [
  { parts: [
    ["(a)(i)", "Myopia (short-sightedness) and hyperopia (long-sightedness) are two diseases which affect the eye.\n\nName ONE other disease associated with the eye and describe how the disease develops.", 3],
    ["(a)(ii)", "State ONE form of treatment for the disease named in (a) (i).", 1],
    ["(b)(i)", "Figure 1 and Figure 2 show light from an object passing through the cornea and lens of an eye.\n\nIn which of the two figures, Figure 1 or Figure 2, is the object being clearly seen?", 1, { figures: [art["eye-accommodation"]] }],
    ["(b)(ii)", "Identify the process which has occurred in order for the object to be clearly seen.", 1],
    ["(b)(iii)", "Describe the physical changes that occur in the eye during the process identified in (b) (ii).", 3],
    ["(c)(i)", "Figure 3 shows a comparison of the number of deaths (per hundred) resulting from diabetes and hypertension in males and females of different age groups.\n\nIdentify the gender, male or female, that has the higher number of deaths and suggest ONE reason why this may have occurred.", 2, { figures: [art["diabetes-hypertension-deaths"]] }],
    ["(c)(ii)", "State TWO trends that can be observed from the data in the graph, other than the differences in the number of deaths in males and females.", 2, { responseLabels: ["First trend", "Second trend"] }],
    ["(c)(iii)", "State TWO risk factors, other than age and gender, that would contribute to the development of both diabetes and hypertension.", 2, { responseLabels: ["First risk factor", "Second risk factor"] }],
  ] },
  { parts: [
    ["(a)(i)", "Define the term ‘passive transport’. ", 2],
    ["(a)(ii)", "State TWO examples of active transport in the human body.", 2, { responseLabels: ["First example", "Second example"] }],
    ["(a)(iii)", "Define the term ‘plasma’ and state how plasma differs from ‘serum’. ", 2],
    ["(b)(i)", "Rhonda eats lots of salty snacks and does not drink much water. As a result, her blood has a very high salt content.\n\nExplain how Rhonda’s condition might impact the movement of water between her tissue cells and capillaries.", 2],
    ["(b)(ii)", "Suggest the health condition that Rhonda is likely to develop if she does not adjust her eating habits.", 1],
    ["(b)(iii)", "Explain how the movement of water into her blood vessels could contribute to the health condition in (b) (ii).", 2],
    ["(c)", "Aaron is walking barefoot in his backyard. He steps on a contaminated nail and the sole of his foot is punctured.\n\nExplain how the components of his blood will work to protect him from getting an infection.", 4],
  ] },
  { parts: [
    ["(a)(i)", "Define the term ‘photosynthesis’. ", 2],
    ["(a)(ii)", "Write the chemical equation for photosynthesis.", 2],
    ["(a)(iii)", "Identify the site in the cell of a plant at which photosynthesis occurs.", 1],
    ["(a)(iv)", "Name the pigment necessary for photosynthesis to occur in plant cells.", 1],
    ["(b)", "Due to forest fires in the Amazon, many species of plants are being depleted.\n\nOutline TWO ways in which a reduction in the plant population could have a negative effect on humans.", 4],
    ["(c)(i)", "Explain how ONE named human activity may result in the accumulation of carbon dioxide in the atmosphere.", 2],
    ["(c)(ii)", "Suggest THREE effects of global warming on planet earth.", 3, { responseLabels: ["First effect", "Second effect", "Third effect"] }],
  ] },
  { parts: [
    ["(a)(i)", "Define the term ‘pollutant’. ", 2],
    ["(a)(ii)", "Identify ONE example of an agricultural pollutant and ONE example of an industrial pollutant.", 2, { responseLabels: ["Agricultural pollutant", "Industrial pollutant"] }],
    ["(a)(iii)", "State TWO harmful effects of air pollution.", 2, { responseLabels: ["First effect", "Second effect"] }],
    ["(b)(i)", "The Caribbean Sea supports 37 nation state economies and is considered one of the habitats most seriously damaged by human activity.\n\nExplain TWO ways in which the pollution of the Caribbean Sea could affect its region’s economies.", 4, { responseLabels: ["First economic effect", "Second economic effect"] }],
    ["(b)(ii)", "Recommend THREE actions that could be taken by Caribbean governments to help protect the Caribbean Sea.", 3, { responseLabels: ["First action", "Second action", "Third action"] }],
    ["(c)", "Rebecca lives in a rural area with many rivers and ponds. She observes that several fish and plants in the waterways are dying, but she can find no evidence of water pollution. While watching the evening news, she learns that air pollutants are being blown into the area from the industrialized city 50 miles away.\n\nExplain ONE way in which these air pollutants may be causing the aquatic organisms to die.", 2],
  ] },
  { parts: [
    ["(a)(i)", "State the number of chromosomes in a human cell at the end of EACH of the following types of cell division.\n\nMitosis\nMeiosis", 2, { responseLabels: ["Mitosis", "Meiosis"] }],
    ["(a)(ii)", "Bernadette is viewing two cells under a microscope. She concludes that one cell is in the metaphase stage and the other cell is in the telophase stage of mitosis.\n\nDescribe what she would have observed in EACH cell that led her to these conclusions.", 4, { responseLabels: ["Metaphase", "Telophase"] }],
    ["(b)(i)", "Bingley enjoys the fruit from his friend Navindra’s mango tree. He asks Navindra for a seed so that he can grow a tree exactly like his. Navindra tells him that his plan will not work and suggests that he uses another method to propagate a new mango plant.\n\nExplain why Bingley’s plan will not work and suggest ONE alternative method by which he could obtain a mango tree exactly like Navindra’s.", 4],
    ["(b)(ii)", "Karene has an orchard of trees of the same species. A disease attacks one of the trees and quickly spreads to the others, destroying her orchard. Kylie has an adjacent orchard but only a few of her trees get the disease and die.\n\nUsing your understanding of genetics, explain why many of Kylie’s trees survived and why Karene’s orchard was destroyed.", 5],
  ] },
  { parts: [
    ["(a)", "Differentiate between the terms ‘pandemic’ and ‘endemic’. ", 2],
    ["(b)(i)", "Define the term ‘immunity’. ", 1],
    ["(b)(ii)", "Define the term ‘immunization’. ", 1],
    ["(c)", "During the COVID-19 pandemic, it was highly recommended that individuals be vaccinated to reduce the incidence of being COVID-19 positive.\n\nSuggest the type of immunity that was provided by the COVID-19 vaccine and explain how the vaccine provides immunity against the COVID-19 virus.", 3],
    ["(d)", "It was observed that the highest incidence of deaths due to COVID-19 infections occurred in individuals with non-communicable diseases (NCDs).\n\nIdentify TWO NCDs that may have increased the incidence of deaths in those individuals infected with the COVID-19 virus.", 2, { responseLabels: ["First NCD", "Second NCD"] }],
    ["(e)", "As life becomes more hectic together with an increase in income, there occurs a shift in certain behaviours that impacts on one’s health and productivity.\n\nDiscuss TWO ways in which modern habits may negatively impact the social and physical well-being of individuals.", 6, { responseLabels: ["First way", "Second way"] }],
  ] },
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2024, session: "JAN", title: "January 2024 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Each question is worth 15 marks. Use the figures where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2024 JAN.pdf",
    uniqueQuestionPdfPages: [[2, 3, 4, 5], [6, 7], [8, 9], [10, 12], [13, 14, 15], [16, 17, 18]],
    omittedNonQuestionPdfPages: [1, 11],
    recoveredSourcePages: [{ pdfPage: 11, printedPage: 13, testCode: "01253020/J/CSEC 2024" }],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2024-JAN-SPARK-AUTHORED",
    editorialNotes: [
      "The supplied scan has a blank PDF page 11. Question 4(b), worth seven marks, was transcribed from a complete alternate scan with the matching 01253020/J/CSEC 2024 code. The recovered page contains a short Caribbean Sea context, two economy effects and three government actions.",
      "The two ray diagrams and the complete diabetes and hypertension graph are retained as figure-only crops. All question wording and response areas are digital.",
      "No official historical key was supplied. SPARK's authored criteria have been internally checked against the six questions, 38 response parts and 90 marks. The hypertension vignette's blood-water explanation is retained as printed; the marking accepts scientifically supported explanations and does not imply that salt intake alone diagnoses a condition.",
      "SPARK-authored feedback is supplied for all 38 response parts. It is a teaching guide, not an official CXC mark scheme; written-response grading remains disabled pending V2 calibration.",
      "Internal review confirmed the recovered page and matching test code, figure-dependent eye/accommodation and mortality-graph responses, and mark allocation for all parts. Automated score publication remains disabled pending separate V2 calibration and release.",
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
      authoredMarkingCriteria: (HSB_2024_JAN_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1,
        rule,
        authoredBySpark: true,
        sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
