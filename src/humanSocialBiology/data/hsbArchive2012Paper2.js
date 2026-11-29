import figures from "./hsbArchiveFigures.json";
import { HSB_2012_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2012Paper2AuthoredScheme";

const sitting = "2012-mj-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)", "Figure 1 shows a diagram of the human respiratory system.\n\nIdentify the structures labelled W, X and Y in Figure 1.", 3, { figures: [art["respiratory-system"]], responseLabels: ["W", "X", "Y"] }],
    ["(b)", "The location and structure of the alveoli enable them to carry out their function efficiently. Identify ONE feature of their location and TWO features of their structure that allow for this efficiency.", 3, { responseLabels: ["Location", "Structure"] }],
    ["(c)(i)", "Figure 2 shows the number of male and female smokers over the period 1970–2010, while Figure 3 shows the incidence of lung cancer in males and females over the same period.\n\nIn which year was the total number of smokers the HIGHEST?", 1, { figures: [art.smokers, art["lung-cancer"]] }],
    ["(c)(ii)", "In which period was there the GREATEST increase in the total number of smokers?", 1],
    ["(c)(iii)", "Compare the pattern of smoking in men to that of women, between 1990 and 2010.", 2],
    ["(c)(iv)", "How does the pattern of cancer in females compare to that of smoking for females?", 2],
    ["(c)(v)", "Suggest ONE reason for the change in the pattern of smoking seen in men between 2000 and 2010.", 1],
    ["(c)(vi)", "Suggest TWO reasons for the pattern of smoking seen in females.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Mark is fascinated by the wide variety of highly coloured species he sees on the reefs, while he is snorkeling.\n\nConstruct an aquatic food chain using three organisms found on reefs.", 2],
    ["(a)(ii)", "Identify a herbivore from the food chain in (i) above.", 1],
    ["(a)(iii)", "Which trophic level of a food chain, first, second or third, has the HIGHEST number of species?", 1],
    ["(a)(iv)", "Account for the differences in available energy at the different trophic levels of the food chain.", 4],
    ["(b)", "Fill in the blank spaces in the following sentences.\n\nA __________ obtains its food by living in or on another organism but does not normally kill the organism. In contrast, a __________ lives by capturing, killing and feeding on other organisms.", 2, { responseLabels: ["First blank", "Second blank"] }],
    ["(c)", "Mark becomes unhappy when his mother asks him to cut the grass and rake up the leaves in his yard. Mark says that if he has his way he will get rid of all trees, plants and grass everywhere.\n\nUsing the information in Figure 4, explain why Mark’s idea is not a good one. Your answer must include an equation for photosynthesis.", 5, { figures: [art["carbon-cycle"]], responseLabels: ["Photosynthesis", "Explanation"] }],
  ] },
  { parts: [
    ["(a)", "The nervous system is composed of two subdivisions. Name the TWO subdivisions.", 2],
    ["(b)(i)", "Figure 5 shows a diagram of a neurone.\n\nState the names of the parts labelled X and Y.", 2, { figures: [art.neurone], responseLabels: ["X", "Y"] }],
    ["(b)(ii)", "State ONE function of EACH of the parts labelled X and Y.", 2, { responseLabels: ["X — function", "Y — function"] }],
    ["(c)", "Cindy, who is 17 years old, has been experiencing a fever that is not constant, and her heartbeat and breathing are irregular.\n\nSuggest the parts of Cindy’s brain that may be responsible for the\n\n(i) intermittent fever\n(ii) irregular heartbeat and breathing.", 2, { responseLabels: ["(i) Intermittent fever", "(ii) Irregular heartbeat and breathing"] }],
    ["(d)(i)", "Robert wants to become a medical doctor. He is fascinated by the fact that he has no control over blinking, when his friend tries to poke him in his eyes.\n\nExplain the difference between voluntary and involuntary actions.", 2, { responseLabels: ["Voluntary actions", "Involuntary actions"] }],
    ["(d)(ii)", "Give ONE example of a voluntary action and ONE example of an involuntary action OTHER THAN blinking.", 2, { responseLabels: ["Voluntary action", "Involuntary action"] }],
    ["(e)(i)", "During Robert’s science class, his teacher mentions that when a nerve impulse arrives at the synapse, chemicals are released from vesicles.\n\nWhat is the term used for these chemicals that are released?", 1],
    ["(e)(ii)", "Explain the role of these chemicals that are released.", 2],
  ] },
  { parts: [
    ["(a)", "Genetic engineering is also referred to as genetic modification. What is meant by the term ‘genetic engineering’?", 2],
    ["(b)", "Explain how biotechnology, involving recombinant DNA, is used to assist persons with diabetes. Your answer should include the name of ONE product and an outline of how the product is made.", 5, { responseLabels: ["Product", "How it is made"] }],
    ["(c)", "The general public is fearful of ingesting food produced as a result of genetic engineering. Give ONE advantage and ONE disadvantage associated with the use of genetic engineering for food production.", 2, { responseLabels: ["Advantage", "Disadvantage"] }],
    ["(d)(i)", "Sunil, who is 45 years old, has a diet which consists predominantly of fatty foods. Upon visiting his doctor, Sunil is diagnosed with hypertension which resulted from atherosclerosis.\n\nComplete the following sentence to describe atherosclerosis.\n\nAtherosclerosis is a condition which occurs when fat __________.", 1],
    ["(d)(ii)", "Describe to Sunil TWO effects that hypertension could have on his cardiovascular system.", 2],
    ["(d)(iii)", "Suggest to Sunil THREE changes he could make to his lifestyle to control his hypertension.", 3],
  ] },
  { parts: [
    ["(a)", "Figure 6 shows the position of endocrine glands in the human body. State the hormones produced by A and B and give ONE function of EACH hormone stated.", 4, { figures: [art["endocrine-glands"]], responseLabels: ["A — hormone", "A — function", "B — hormone", "B — function"] }],
    ["(b)(i)", "As a result of a nuclear explosion in the Ukraine in the 1980s, many people developed tumours of the pituitary gland. This resulted in an underproduction of some of the hormones produced by this gland.\n\nName TWO hormones produced by the pituitary gland which affect both the testes and the ovaries.", 2],
    ["(b)(ii)", "Explain how an underproduction of the hormones named in (b) (i) above affects the human body.", 4],
    ["(b)(iii)", "Suggest what may have been the effect of an underproduction of the hormones named in (b) (i) above, on the Ukraine population.", 2],
    ["(c)", "The nervous system and the endocrine system both control the activities of the human body. Outline THREE differences between these two systems.", 3],
  ] },
  { parts: [
    ["(a)(i)", "In the last decade, there has been an increase in the spread of dengue fever in the Caribbean.\n\nName the vector that is responsible for the spread of dengue fever, and state TWO signs or symptoms of the disease.", 3],
    ["(a)(ii)", "State TWO measures taken by health authorities, and ONE measure taken by households, to control the spread of dengue fever.", 3],
    ["(b)", "Malaria has been eliminated/eradicated from most of the territories of CARICOM. Explain, giving details of the process, how a visit from one infected person can lead to a fresh outbreak of the disease in a territory.", 3],
    ["(c)", "Scientists are currently testing a malaria vaccine. Explain how knowledge of passive and active immunity may be used to protect an individual from contracting malaria. In your answer, compare the advantages and disadvantages of the two approaches.", 6],
  ] },
];

const answerGuidance = [
  [
    "W is the right lung, X the left lung, and Y the diaphragm. Identify each by the figure's leader line.",
    "Alveoli lie at the ends of bronchioles deep within the lungs, close to capillaries. Their thin one-cell walls, moist surface, large combined surface area and rich blood supply support rapid gas diffusion. Give one location and two structural features.",
    "2000 has the largest total in the supplied graph: about 1,400 thousand male plus 300 thousand female smokers (1,700 thousand total). Add both sexes for each year.",
    "The greatest increase is from 1970 to 1980: the plotted total rises from about 800 thousand to 1,350 thousand. Compare changes between adjacent years, not just total size.",
    "Male smoking rises to about 1,400 thousand by 1990, stays level to 2000, then falls to about 1,000 thousand by 2010. Female smoking rises steadily from near zero/150 thousand to about 400 thousand. State the contrasting trends and approximate values.",
    "Female lung-cancer incidence rises through 2010, alongside an earlier and continuing rise in female smoking, but the chart alone cannot prove smoking caused the observed trend or establish timing/individual risk. Mention the similar upward direction and possible lag; do not claim a precise causal relationship from these data alone.",
    "Possible reasons for the fall include health education, smoke-free rules, taxes, changing social attitudes or reduced marketing. These are hypotheses; the graph does not identify the cause.",
    "Possible explanations for rising female smoking include changes in marketing, social norms, access or stress. Avoid blaming women or treating these suggestions as proven causes.",
  ],
  [
    "Example reef chain: phytoplankton/algae → zooplankton or herbivorous fish → larger predatory fish. Arrows point from food to consumer. Any plausible three-organism chain with correct feeding order is acceptable.",
    "The herbivore is the primary consumer that eats the producer (for example a parrotfish grazing algae, if used in the chain).",
    "The source expects the first trophic level/producers. This is a simplified exam generalisation: species richness is not universally greatest at the first level in every ecosystem, and the question supplies no community census.",
    "Energy decreases up the chain because organisms use energy for respiration, movement and maintaining body functions, and lose energy as heat, waste or uneaten/undigested material. Only a fraction becomes biomass available to the next level.",
    "A parasite lives in or on a host and benefits while usually not killing it immediately; a predator captures, kills and eats prey.",
    "Photosynthesis: 6CO₂ + 6H₂O —light/chlorophyll→ C₆H₁₂O₆ + 6O₂. Plants remove carbon dioxide and release oxygen, store energy in organic matter, provide food and habitats, and support the carbon cycle. Removing vegetation would disrupt these functions and food webs.",
  ],
  [
    "The two subdivisions are the central nervous system (brain and spinal cord) and the peripheral nervous system (nerves outside them).",
    "X is the axon; Y is the axon terminal/nerve ending.",
    "The axon carries impulses away from the cell body. Axon terminals release neurotransmitter to pass a signal to another cell across a synapse.",
    "The hypothalamus helps regulate body temperature. The medulla oblongata controls involuntary functions such as breathing and heart rate. The vignette alone cannot diagnose a brain problem.",
    "Voluntary actions are consciously initiated/controlled (often by the cerebrum); involuntary actions occur automatically without deliberate conscious control, often through reflex pathways or autonomic centres.",
    "Examples: voluntary—writing or walking; involuntary—heartbeat, digestion, pupil reflex or breathing at rest. Do not repeat blinking.",
    "The chemicals are neurotransmitters (chemical messengers).",
    "Neurotransmitters are released from the presynaptic ending, diffuse across the synaptic cleft and bind receptors on the next cell, transmitting or modifying the nerve signal.",
  ],
  [
    "Genetic engineering is deliberately changing an organism's genetic material by inserting, removing or modifying genes using biotechnology.",
    "The product is recombinant human insulin. Scientists isolate/copy the insulin gene, insert it into a plasmid or other vector, transfer it into microorganisms, culture them to produce insulin, and harvest/purify the protein. Outline clear linked steps.",
    "Possible advantage: improved yield, nutrition, shelf life or pest resistance. Possible concern/disadvantage: gene flow, resistant pests/weeds, ecological effects or unequal access. Evaluate the particular trait and evidence; do not claim every genetically engineered food is harmful or safe without assessment.",
    "Atherosclerosis occurs when fatty deposits/plaques build up in artery walls, narrowing and stiffening them. Fat does not simply float inside the blood vessel lumen.",
    "Hypertension makes the heart work harder and can damage vessel walls; it raises risks of coronary heart disease, heart failure, stroke and kidney damage. It often has no symptoms and needs blood-pressure measurement.",
    "Options include reducing salt and highly processed foods, regular physical activity, stopping tobacco, limiting alcohol, a nutritious diet and weight management where appropriate. Give three changes; lifestyle changes complement, not replace, prescribed care for someone with diagnosed hypertension.",
  ],
  [
    "A is the adrenal gland: it produces adrenaline, which helps prepare the body for a short-term ‘fight or flight’ response (such as increasing heart rate). B is the thyroid gland: it produces thyroxine, which helps regulate metabolic rate and growth/development. Match each gland, hormone and one function.",
    "The pituitary gonadotropins are FSH (follicle-stimulating hormone) and LH (luteinising hormone). They act on the gonads in both sexes.",
    "Low FSH/LH can impair sperm production and testosterone secretion in testes, and follicle maturation/ovulation and ovarian hormone production in ovaries. Effects depend on age, degree and cause; do not diagnose from the vignette.",
    "If many people had reduced fertility, births might fall over time and the age structure could change. This is a hypothetical population-level possibility, not evidence about actual Chernobyl outcomes or a specific population's fertility.",
    "Nervous control uses electrical impulses and neurotransmitters, is usually rapid and brief, and travels along neurons to particular targets. Endocrine control uses hormones carried in blood, is usually slower to begin and longer-lasting, and can affect cells with matching receptors. Both coordinate body functions and can interact.",
  ],
  [
    "The main vector is the female Aedes aegypti mosquito; dengue is caused by a virus. Symptoms may include fever, headache, pain behind the eyes, muscle/joint pain, nausea or rash. The mosquito transmits the virus when an infected female bites.",
    "Health authorities can remove breeding sites, run safe larval/vector-control programmes and monitor cases; households can empty/cover water containers, screens, and prevent bites with repellents/protective clothing. Separate the two authority actions from one household action.",
    "An infected traveller may carry Plasmodium parasites in blood. A local competent female Anopheles mosquito can take up parasites when it bites, the parasites develop in the mosquito, and a later bite can infect another person. An outbreak also requires suitable vectors and conditions; a traveller alone does not guarantee one.",
    "Active immunity (infection or vaccination) stimulates the person's own immune response and memory, usually takes time to develop and may be incomplete; WHO now recommends RTS,S or R21 malaria vaccines for children in malaria-endemic areas as part of broader control, not routine passive protection for any traveller. Passive immunity gives ready-made antibodies and can act immediately but is temporary and produces no immune memory; it can have risks and is not routine malaria prevention. Compare benefits/limits without treating these as interchangeable clinical options.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2012, session: "MJ", title: "May/June 2012 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Use the figures where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2012 MJ.pdf",
    uniqueQuestionPdfPages: [[3, 4, 5], [6, 7], [8, 9], [10, 11], [12, 13, 14], [15, 16]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2012-MJ-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "662c58b283d1c48562fa9cd93f28cf3d231bc3d4bf94e6ce870a446fef509a90",
    scientificReviewSources: [
      { url: "https://www.who.int/news-room/questions-and-answers/item/q-a-on-rts-s-malaria-vaccine", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "6(c)", note: "WHO recommends RTS,S and R21 malaria vaccines for children in malaria-endemic areas; vaccination is part of a comprehensive strategy and not interchangeable with passive antibody immunity." },
      { url: "https://www.who.int/news-room/fact-sheets/detail/hypertension", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "4(d)(ii)-4(d)(iii)", note: "Hypertension risks and lifestyle support; diagnosed hypertension may still require medication and monitoring." },
      { url: "https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "6(a)(i)-6(a)(ii)", note: "Dengue is caused by a virus and transmitted mainly by infected female Aedes aegypti mosquitoes; symptoms and severity vary." },
    ],
    editorialNotes: [
      "Question 2(a)(iii) asks about number of species. Preserve the words, but do not treat species richness as equivalent to numbers of individuals or available energy, or assert a universal ordering unsupported by the particular community.",
      "Question 3(c) is a simplified brain-function application, not sufficient evidence for a clinical diagnosis.",
      "Question 4(c) needs balanced, evidence-based review of genetic engineering. Do not award unsupported blanket claims that all genetically engineered food is harmful.",
      "Question 5(b)'s historical assertion about pituitary tumours needs source review. Do not conflate the hypothetical gonadotropin scenario with verified thyroid-cancer findings following the Chernobyl accident.",
      "Question 6 describes the 2012 setting. Distinguish local elimination from global eradication, and update review guidance on malaria vaccination rather than presenting the old ‘currently testing’ premise as present-day status. The passive-immunity comparison is conceptual, not a recommendation of routine antibody treatment for malaria prevention.",
      "SPARK-authored per-mark criteria cover all 37 response parts and 90 marks. The guide checks the lung, neuron and endocrine figures, treats trends as historical and non-causal, keeps the pituitary/Chernobyl scenario hypothetical, and updates malaria vaccine information. It is not an official CXC scheme; written scores remain disabled pending V2 calibration.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks,
      guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2012_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(description => ({
        marks: 1, description, authoredBySpark: true, sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
