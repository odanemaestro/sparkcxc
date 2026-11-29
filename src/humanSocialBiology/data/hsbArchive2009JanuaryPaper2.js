import figures from "./hsbArchiveFigures.json";

const sitting = "2009-jan-p2";
const art = figures[sitting];
const questions = [
  { prompt: "Conservationists are concerned about the extinction of whales, dolphins and sharks.", parts: [
    ["(a)", "Develop a food chain of FOUR organisms, ONE of which MUST include the dolphin OR shark.", 3, { drawing: true, drawingLabel: "Marine food chain drawing area for Question 1", drawingInstructions: "Draw the food chain, or type the organisms and arrow directions in the answer box." }],
    ["(b)", "Use your knowledge of food chains to explain how a permanent ban on the fishing of whales, dolphins and sharks would affect the ecosystem.", 4],
    ["(c)", "Define EACH of the following terms:\n\n(i) Carnivore\n(ii) Herbivore\n(iii) Omnivore", 3, { responseLabels: ["(i) Carnivore", "(ii) Herbivore", "(iii) Omnivore"] }],
  ] },
  { parts: [
    ["(a)(i)", "A student sets up an experiment, as shown in Figure 1, to demonstrate the process of osmosis.\n\nComplete the statement below by writing the correct word or words chosen from the list provided in brackets.\n\n(solute, sugar molecules, water molecules, sugar solution)\n\nOsmosis involves the movement of __________ from a region of high concentration to a region of low concentration of __________.", 2, { figures: [art.osmosis], responseLabels: ["First blank", "Second blank"] }],
    ["(a)(ii)", "Give ONE example of the process of osmosis occurring in the human body.", 1],
    ["(b)(i)", "During his visit to the medical doctor, Mr Douglas learns that he has sugar in his urine.\n\nIs it normal for a healthy person to have sugar in his or her urine?", 1],
    ["(b)(ii)", "Ultrafiltration forces water, salts and glucose into the Bowman’s capsule. Describe the process of ultrafiltration in the tubules of the kidneys.", 2],
    ["(b)(iii)", "Name the process by which glucose is reabsorbed into the blood in the tubules of the kidneys.", 1],
    ["(b)(iv)", "Name ONE common disease which Mr Douglas may have, based on his urine test.", 1],
    ["(b)(v)", "Suggest TWO measures which the doctor may recommend to Mr Douglas to treat the disease named in (iv) above.", 2],
  ] },
  { parts: [
    ["(a)", "Figure 2 shows drawings of a nerve and a neurone found in the nervous system of humans.\n\n(i) Identify Structure I and Structure II in Figure 2.\n(ii) What is the name of the part labelled A in Structure I in Figure 2?", 3, { figures: [art["nerve-neurone"]], responseLabels: ["(i) Structure I", "(i) Structure II", "(ii) A"] }],
    ["(b)(i)", "A new sweetener is found to interfere with the neurotransmitters (chemicals) released at synapses in the nervous system.\n\nWhat feature of a synapse makes neurotransmitters (chemicals) necessary?", 2],
    ["(b)(ii)", "How do neurotransmitters function at synapses?", 2],
    ["(b)(iii)", "Why would persons taking the new sweetener experience difficulty responding to stimuli?", 1],
    ["(b)(iv)", "What may be the effect if the sweetener causes spontaneous release of neurotransmitters at synapses?", 2],
  ] },
  { parts: [
    ["(a)", "Complete the following sentences by writing the correct word or words chosen from the list provided in brackets.\n\n(blood, glucose, fats, oxygen, lymphocytes, waste products)\n\nFood molecules, such as, __________ and substances such as, __________ are carried to the cells where they are needed. The blood also collects and carries away __________ from the cells.", 3, { responseLabels: ["First blank", "Second blank", "Third blank"] }],
    ["(b)(i)", "Mrs Eaton’s blood vessels, supplying blood to the heart muscle itself, have become clogged with fatty substances.\n\nUse your knowledge of the heart and circulatory system to answer the following questions.\n\nIdentify a medical condition that Mrs Eaton is LIKELY to suffer and ONE symptom of this condition.", 2, { responseLabels: ["Condition", "Symptom"] }],
    ["(b)(ii)", "Explain how the clogged blood vessels will affect the heart and hence the body.", 5, { responseLabels: ["Effect on the heart", "Effect on the body"] }],
  ] },
  { parts: [
    ["(a)", "Figure 3 shows the detailed structure of part of a lung and its blood supply.\n\nName the parts labelled X and Y in Figure 3.\n\n(i) X\n(ii) Y", 2, { figures: [art.lung], responseLabels: ["(i) X", "(ii) Y"] }],
    ["(b)", "Define the term ‘vital capacity’.", 1],
    ["(c)(i)", "During a sprint race both aerobic and anaerobic respiration occur in an athlete’s body.\n\nExplain the processes of aerobic and anaerobic respiration taking place during the sprint race.", 5, { responseLabels: ["Aerobic respiration", "Anaerobic respiration"] }],
    ["(c)(ii)", "Explain why anaerobic respiration occurs after aerobic respiration in the athlete’s body.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Name ONE water-soluble vitamin and ONE fat-soluble vitamin.", 2, { responseLabels: ["Water-soluble", "Fat-soluble"] }],
    ["(a)(ii)", "Which vitamin, when deficient, causes night blindness?", 1],
    ["(b)(i)", "For years Mr Henry has been having too much carbohydrate in his diet, and no physical exercise. This has affected his health.\n\nWhat is the end-product of carbohydrate digestion?", 1],
    ["(b)(ii)", "Excess carbohydrate leads to excess end-product for Mr Henry. State what happens to the excess end-product of carbohydrate digestion.", 2],
    ["(b)(iii)", "Suggest ONE possible disease which may have resulted from Mr Henry’s diet of excess carbohydrate, and no physical exercise.", 1],
    ["(c)", "Explain how too little calcium in the diet over a prolonged period of time affects the body.", 3],
  ] },
  { parts: [
    ["(a)", "Define the term ‘homoeostasis’, giving ONE example relating to the human body.", 3, { responseLabels: ["Homoeostasis", "Example"] }],
    ["(b)(i)", "Figure 4 shows blood glucose levels over a two-hour period after breakfast.\n\nDescribe the shape of the graph in Figure 4, in terms of blood glucose levels and time after breakfast.", 3, { figures: [art["glucose-graph"]] }],
    ["(b)(ii)", "Name the hormone responsible for the fall in glucose levels in Figure 4, and explain how this hormone causes the fall in blood glucose levels.", 4, { responseLabels: ["Hormone", "Explanation"] }],
  ] },
  { parts: [
    ["(a)", "Complete the statement below by writing the correct word chosen from the list provided in brackets.\n\n(ribosome, DNA, RNA, chromosome, cytoplasm, nucleus)\n\nA gene consists of part of a __________ molecule arranged on a __________ in the __________.", 3, { responseLabels: ["First blank", "Second blank", "Third blank"] }],
    ["(b)", "Your friend, Marc, completed Table 1 below to show the differences between mitosis and meiosis. Some of his information is incorrect.\n\nComplete Table 2 below to show FIVE CORRECT differences between mitosis and meiosis.", 5, {
      table: { caption: "TABLE 1: DIFFERENCES BETWEEN MITOSIS AND MEIOSIS", rowHeading: "", columns: ["Mitosis", "Meiosis"], rows: [
        ["1.", "Two cell divisions.", "One cell division."],
        ["2.", "Occurs in normal body cells.", "Occurs in the formation of gametes."],
        ["3.", "Nuclei have genes mixed by crossing over.", "Nuclei have identical genes."],
        ["4.", "Provides variation.", "Produces clones."],
        ["5.", "Ensures the haploid number of chromosomes.", "Ensures the diploid number of chromosomes."],
      ] },
      responseGrid: { caption: "TABLE 2: DIFFERENCES BETWEEN MITOSIS AND MEIOSIS", rowHeading: "", columns: ["Mitosis", "Meiosis"], rows: Array.from({ length: 10 }, (_, i) => ({ label: `${i + 1}`, cells: [null, null] })) },
    }],
    ["(c)", "Brown eyes are dominant to blue eyes. Mr and Mrs Browne have three children with brown eyes and one child with blue eyes. Both Mr and Mrs Browne have brown eyes. What is the genotype for eye colour for Mr and Mrs Browne, and the genotype of their children? Show your working.", 2, { responseLabels: ["Mr and Mrs Browne", "Gametes", "F₁"] }],
  ] },
  { parts: [
    ["(a)(i)", "Define the term ‘vector’.", 2],
    ["(a)(ii)", "Which vector is responsible for the spread of dengue fever in the Caribbean?", 1],
    ["(b)(i)", "You are preparing a poster for dengue fever awareness in your community. Using your knowledge of the disease, what information would you include with respect to EACH of the following?\n\n(i) The organism which causes the disease", 1],
    ["(b)(ii)", "(ii) The form of the disease in which there is bleeding", 1],
    ["(b)(iii)", "(iii) Transmission of the disease by the vector", 5],
  ] },
  { parts: [
    ["(a)", "What are the TWO MAIN constituents of sewage?", 2],
    ["(b)", "On a visit to a sewage treatment plant you observe that at the end of the treatment, dirty waste water is collected but clear water is discharged into a nearby river.\n\nExplain the processes which transform the dirty water into clean water.", 5],
    ["(c)(i)", "Smoke and high concentrations of sulphur dioxide cause a reducing smog. Photochemical smogs are caused by sunlight reacting with pollutants from car exhausts.\n\nName ONE source of the sulphur dioxide.", 1],
    ["(c)(ii)", "Suggest ONE way in which EACH of the following affects human beings.", 2, { responseLabels: ["Reducing smog", "Photochemical smog"] }],
  ] },
  { parts: [
    ["(a)", "State ONE function of EACH of the following parts of the reproductive system:\n\n(i) Testis\n(ii) Urethra\n(iii) Oviduct\n(iv) Ovary\n(v) Vas deferens", 5, { responseLabels: ["(i) Testis", "(ii) Urethra", "(iii) Oviduct", "(iv) Ovary", "(v) Vas deferens"] }],
    ["(b)", "Birth control methods are being promoted in underdeveloped countries as a means of controlling population growth. Discuss FOUR advantages and FOUR disadvantages of controlling population growth.", 8],
    ["(c)", "Use your knowledge of the menstrual cycle and fertilisation to explain EACH of the following.\n\n(i) Menstruating females can become pregnant during only a few days each month.\n(ii) Females taking the pill do NOT normally become pregnant.\n(iii) Very young females and very old females CANNOT normally become pregnant.", 7],
  ] },
  { parts: [
    ["(a)(i)", "State TWO functions of bones and ONE function of cartilage.", 3],
    ["(a)(ii)", "Name the type of joints found at the\n\na) shoulder\nb) knee.", 2, { responseLabels: ["a) shoulder", "b) knee"] }],
    ["(b)", "In a degenerative disease which affects elderly people, the cartilage in the knee is lost. Predict how the loss of knee cartilage would affect the function of the knee.", 3],
    ["(c)", "A cricketer, who injured his biceps, cannot bend his arm.\n\nUse your knowledge of bones, tendons and muscles to explain why he cannot bend his arm.", 9],
    ["(d)", "Explain why a broken shoulder bone would affect movement of the lower arm.", 3],
  ] },
  { parts: [
    ["(a)", "Name the organism which causes leptospirosis.", 1],
    ["(b)", "Identify the animal vector which commonly carries leptospirosis in the Caribbean.", 1],
    ["(c)", "Give THREE mild symptoms of leptospirosis.", 3],
    ["(d)(i)", "Hurricane Gilbert caused floods in Jamaica, resulting in an increase in leptospirosis.\n\nSuggest how the floods may have caused an increase in the incidence of leptospirosis.", 10],
    ["(d)(ii)", "What treatment is given to a person with leptospirosis?", 1],
    ["(d)(iii)", "Advise your community on FOUR ways to reduce the incidence of leptospirosis.", 4],
  ] },
  { parts: [
    ["(a)", "Explain what is meant by EACH of the following terms as it applies to solid waste:\n\n– Reuse\n– Recycle\n– Reduce\n– Biodegradable\n– Non-biodegradable", 5, { responseLabels: ["Reuse", "Recycle", "Reduce", "Biodegradable", "Non-biodegradable"] }],
    ["(b)(i)", "In some countries, garbage is dumped in an area set aside for solid waste. A lot of smoke and bad smells arise from this area or ‘dump’.\n\nWhat is the cause of the bad smell?", 2],
    ["(b)(ii)", "Suggest FIVE kinds of materials that make up the garbage in such an area.", 5],
    ["(b)(iii)", "Explain how this garbage area can be harmful to health.", 6],
    ["(b)(iv)", "Why is a landfill safer than a dump?", 2],
  ] },
];

const answerGuidance = [
  [
    "Any plausible four-organism marine food chain that includes a dolphin or shark and has arrows pointing from food to consumer, for example phytoplankton → zooplankton/small fish → larger fish → dolphin/shark. Accept locally/ecologically plausible chains; not all dolphins or sharks occupy the same trophic position.",
    "A ban may allow protected populations to recover and alter prey/predator numbers and food-web interactions. The direction and scale depend on species, ecological role, other fishing pressure and ecosystem conditions; avoid asserting a universal cascade.",
    "Carnivore eats animals; herbivore eats plants/algae; omnivore eats both plant and animal material. Define all three.",
  ],
  [
    "The intended blanks are water molecules and solute (sugar molecules); osmosis is net movement of water through a selectively permeable membrane from higher water potential to lower water potential. Include the membrane condition in the explanation.",
    "Water moving across intestinal epithelial cells during absorption or between kidney tubule and surrounding tissue can involve osmosis. Give one valid example of water crossing a selectively permeable membrane in the human body.",
    "Normally urine contains little to no glucose because filtered glucose is reabsorbed. Glucose in urine warrants clinical assessment but does not alone diagnose diabetes.",
    "Ultrafiltration occurs at the glomerulus: blood pressure forces water and small solutes through the filtration barrier into Bowman's capsule; blood cells and most plasma proteins remain in blood. The question incorrectly locates it ‘in the tubules’.",
    "Glucose is reabsorbed by active transport in the proximal convoluted tubule (with sodium co-transport).",
    "Diabetes mellitus is a possible explanation in the paper, but glycosuria can have other causes and requires proper blood/urine testing and clinical interpretation.",
    "Management depends on diabetes type and individual assessment. Accept clinician-recommended monitoring, appropriate nutrition/activity, medicines/insulin when prescribed, and follow-up. Do not prescribe a diet or imply one treatment suits all.",
  ],
  [
    "Structure I is a nerve (bundle of nerve fibres); Structure II is a neurone (single nerve cell). A is the labelled part on the larger nerve cross-section; identify it from the crop's leader line and accept the matching connective-tissue sheath/fibre label shown.",
    "Neurones communicate across a synaptic cleft, so a signal must cross a small gap where adjacent cells do not directly touch; neurotransmitters carry the signal chemically.",
    "A neurotransmitter is released from the presynaptic ending, diffuses across the cleft and binds receptors on the next cell, triggering or inhibiting a new impulse; it is then cleared/recycled.",
    "If neurotransmitter release/action is disrupted, signal transmission between neurones can be altered, slowing or preventing an appropriate response to a stimulus.",
    "Spontaneous release could cause unintended stimulation or inhibition and abnormal signalling, depending on receptor and transmitter. Explain an unplanned/incorrect nerve response rather than asserting one specific symptom.",
  ],
  [
    "The intended blanks are glucose, oxygen, waste products. Blood transports nutrients and gases and carries wastes away from cells.",
    "Likely condition: angina or myocardial infarction/coronary heart disease due to reduced coronary blood flow. A possible symptom is chest pain/pressure, breathlessness or pain radiating to arm/jaw; symptoms vary and need urgent assessment.",
    "Reduced coronary flow deprives heart muscle of oxygen, impairing its contraction and potentially causing angina or infarction. A weaker pump can reduce blood and oxygen supply to organs, causing breathlessness/fatigue or other complications. Do not diagnose from the vignette alone.",
  ],
  [
    "Use the lung crop's leader lines to name X and Y; match each to the visible structure in the supplied figure. Do not transfer labels from a different alveolus diagram.",
    "Vital capacity is the greatest volume of air that can be breathed out after the deepest possible inhalation.",
    "Aerobic respiration uses oxygen to release energy from glucose, producing carbon dioxide and water. During a sprint, it contributes throughout but may not meet rapid ATP demand alone. Anaerobic glycolysis supplies additional ATP without oxygen and produces lactate. Both pathways can operate at the same time.",
    "When exercise intensity rises, oxygen delivery may not meet immediate ATP demand, so anaerobic glycolysis contributes more. It does not begin only after aerobic respiration has stopped; both processes overlap.",
  ],
  [
    "Water-soluble examples: vitamin C or a B vitamin. Fat-soluble examples: A, D, E or K. Give one of each.",
    "Vitamin A deficiency can impair dark vision, but night blindness has multiple possible causes and the vignette cannot diagnose a deficiency.",
    "Carbohydrate digestion produces simple sugars, mainly glucose from starch.",
    "Excess glucose may be used in respiration or stored as glycogen; surplus energy can be converted to fat. State a suitable fate of excess glucose.",
    "Excess energy intake and low activity can contribute to overweight/obesity and higher type 2 diabetes risk, but neither outcome is inevitable and many factors contribute. Accept one possible condition without blame.",
    "Long-term low calcium intake can impair bone mineralisation and increase risk of rickets in children or osteomalacia/osteoporosis in adults, depending on age and other factors. Explain a valid effect.",
  ],
  [
    "Homeostasis is regulation of internal conditions within suitable limits despite external change. Example: blood glucose control by insulin/glucagon or temperature regulation by sweating/shivering. State definition and one example.",
    "Describe the plotted pattern using time and values: glucose rises after breakfast, reaches a peak, then falls toward the starting range over the two-hour period. Give the sequence/approximate timing from the graph; do not invent exact data.",
    "Insulin promotes glucose uptake and storage (especially glycogen in liver/muscle), lowering blood glucose. It is released as glucose rises. The graph is a teaching example and not an individual's diagnostic test.",
  ],
  [
    "The intended sequence is DNA, chromosome, nucleus: a gene is a segment of DNA located on a chromosome in the nucleus.",
    "Give five paired differences: mitosis has one division/two genetically similar diploid cells for growth/repair; meiosis has two divisions/four genetically varied haploid gametes for sexual reproduction. Crossing-over and independent assortment occur in meiosis, not ordinary mitosis. Correct the deliberately reversed statements in Table 1 and provide five distinct comparisons.",
    "Under the simplified single-gene model, both brown-eyed parents are Bb carriers because they have a blue-eyed child bb. Each brown-eyed child may be BB or Bb; the blue-eyed child is bb. Do not infer individual genotypes for the brown-eyed children from the family count. Human eye colour is polygenic, so this is a simplified classroom model.",
  ],
  [
    "A vector is an organism that carries and transmits a pathogen between hosts.",
    "Dengue is spread mainly by infected female Aedes aegypti mosquitoes in the Caribbean.",
    "Dengue is caused by dengue virus.",
    "The historical phrase ‘bleeding dengue’ refers to severe dengue with warning signs/serious bleeding; not every severe case has bleeding, and suspected severe dengue needs urgent medical care.",
    "Describe the sequence: an Aedes mosquito takes blood from a person with dengue virus; virus replicates in the mosquito; after an incubation period, an infectious mosquito transmits virus while biting another person. A mosquito vector transmits the virus; it does not create the disease. Include prevention by reducing breeding sites/avoiding bites if relevant to the allocated marks.",
  ],
  [
    "Sewage mainly contains water and human excreta/organic waste. Accept faeces and urine as the two main components in the school model.",
    "Treatment may include screening/grit removal, settling and primary clarification, biological treatment where microbes break down organic matter, settling of sludge, and disinfection before discharge. The effluent is not necessarily drinkable or pathogen-free; describe a sequence consistent with the plant shown.",
    "Sulphur dioxide sources include burning sulfur-containing coal/oil in power generation or industry, and some industrial processes. Give one.",
    "Reducing smog (sulphur dioxide/particles) can irritate airways and worsen asthma/respiratory or cardiovascular illness. Photochemical smog (ground-level ozone and other products) can irritate eyes/lungs and worsen breathing. State one effect for each.",
  ],
  [
    "Testes produce sperm and testosterone; urethra carries urine and semen out at different times; oviduct transports the egg and is a common site of fertilisation; ovary produces eggs and hormones; vas deferens transports sperm. Give one function for each.",
    "Four advantages may include improved access to education/healthcare, resource planning, lower pressure on services and more options for households; disadvantages may include rights violations/coercion, demographic ageing, labour-force changes, cultural/social concerns or unequal impact. Discuss four of each with balanced, voluntary and rights-based framing; population policy should never be coercive.",
    "(i) The fertile window is around ovulation because an egg survives briefly and sperm can remain viable for several days; timing varies, so not a guaranteed fixed number of days. (ii) Hormonal pills usually suppress ovulation and may also thicken cervical mucus/alter endometrium; correct use matters and no method is 100% effective. (iii) Very young and older females may have lower fertility, but pregnancy can still occur after puberty until menopause; avoid the source's absolute ‘cannot’ claim.",
  ],
  [
    "Bones support and protect organs and provide levers/attachment for muscles; cartilage cushions joints and reduces friction. Give two bone functions and one cartilage function.",
    "Shoulder: ball-and-socket; knee: hinge. Give both.",
    "Without articular cartilage, bone ends rub more, causing pain, stiffness and reduced smooth movement; severity varies.",
    "The biceps muscle contracts to flex the elbow by pulling on the forearm through its tendon; the triceps relaxes. If the biceps/tendon is injured, the pull is weakened and bending is difficult. Tendons attach muscle to bone; bones provide joint levers. Address the named injury without claiming one mechanism for every injury.",
    "The shoulder bone forms the shoulder joint and provides attachment/leverage for muscles that move the arm; pain or loss of support can limit movement transmitted to the lower arm. Other muscles may partly compensate, so avoid saying all lower-arm movement becomes impossible.",
  ],
  [
    "Leptospirosis is caused by pathogenic Leptospira bacteria.",
    "Rodents, especially rats, are an important reservoir animal in the Caribbean; infected animals shed bacteria in urine. ‘Reservoir’ is more precise than treating the rat as a direct insect-like vector.",
    "Mild symptoms can include fever, headache, muscle aches (often calves/back), chills, nausea or red eyes. Symptoms vary and may be nonspecific.",
    "Flooding can spread urine-contaminated water/soil from infected animals, bring people into contact with it through skin breaks or mucous membranes, displace rodents and contaminate homes, and increase exposure during cleanup. Explain several routes and links; do not assume every flood causes an outbreak.",
    "Leptospirosis is treated with clinician-prescribed antibiotics when indicated; severe illness may require hospital care. Do not recommend self-medication.",
    "Reduce risk by controlling rodents safely, protecting food/water, improving waste storage/drainage, avoiding floodwater where possible, covering cuts, wearing protective footwear/gloves during cleanup and seeking care after concerning exposure. Give four practical measures.",
  ],
  [
    "Reuse means use again; recycle means process material into new products; reduce means prevent or lower waste generation; biodegradable material can be broken down by organisms; non-biodegradable material does not readily decompose and persists. Define all five.",
    "Bad smells commonly arise when organic waste decomposes without enough oxygen, producing odorous gases; also accept decomposition/rotting waste.",
    "Examples include food scraps, paper/cardboard, plastics, glass, metals, textiles, yard waste, wood or construction debris. Give five distinct types.",
    "A dump can attract flies/rodents, contaminate water/soil via leachate, create smoke/air pollution, cause injury or fire, and expose nearby residents to pathogens. Give six distinct health/environment pathways, avoiding duplicate phrasing.",
    "A properly managed landfill is engineered with lining, leachate and gas controls, compaction/covering and monitoring; an open dump lacks these protections. It reduces but does not eliminate environmental risk.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2009, session: "JAN", title: "January 2009 · Paper 2",
  duration: 120, totalMarks: 140, sectionRequirements: { 1: 10, 2: 2 },
  selectionInstructions: "Answer all ten questions in Section A and any two questions in Section B.",
  sectionNames: ["", "Compulsory questions", "Essay questions"],
  source: {
    filename: "CSEC Human and Social Biology P2 2009 JAN.pdf",
    uniqueQuestionPdfPages: [[2], [3, 4], [4, 5], [6], [7, 8], [9], [10, 11], [12, 13], [13, 14], [15], [16], [16], [17], [17]],
    omittedNonQuestionPdfPages: [1, 18, 19, 20, 21], transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    scientificReviewSources: [
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/cholera", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "5, 9(c)", note: "Cholera spread through contaminated food/water and safe-water prevention." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/hiv-aids", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "9(d), 13(b)", note: "HIV testing, treatment and prevention; distinguish HIV infection from AIDS." },
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/dengue-and-severe-dengue", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "9(a)-(b)", note: "Dengue virus, Aedes vectors, symptoms and severe dengue context." },
      { url: "https://www.cdc.gov/leptospirosis/about/index.html", publisher: "Centers for Disease Control and Prevention", reviewed: "2026-11-21", appliesTo: "13(a)-(d)", note: "Leptospira, animal urine, floodwater exposure, symptoms and prevention." },
    ],
    editorialNotes: [
      "Every supplied page was visually checked. Sixteen question pages contain all fourteen questions. Four figure-only RGB crops preserve diagram labels, graph axes and units. The mitosis/meiosis exercise retains the incorrect printed example table separately from its editable answer table. The source answer table has ten blank rows but requests five correct differences; mark at most five distinct valid paired differences, without requiring use of all rows.",
      "Question 1's conservation scenario is a simplified food-web reasoning task, not evidence that every whale, dolphin or shark is threatened identically or occupies one fixed trophic level. Credit biologically plausible species-specific feeding relationships and qualified ecosystem consequences.",
      "Question 2(b)(ii) prints ultrafiltration ‘in the tubules’, although filtration occurs across the glomerular barrier into Bowman's capsule. Preserve the question and explain the anatomical distinction. Osmosis requires a selectively permeable boundary even though the completion sentence omits it. Glucose in urine alone does not definitively diagnose diabetes; the examination's suggested disease and management require qualified reasoning.",
      "Question 3's unnamed sweetener is hypothetical; do not present it as evidence of harm from a named commercial sweetener. Explain the gap and chemical signalling at chemical synapses without claiming every synapse is chemical. Question 4 concerns coronary circulation, not a fatty obstruction inside the cardiac chambers.",
      "Question 5(c)(ii)'s wording suggests a strict aerobic-then-anaerobic sequence. Both energy pathways contribute from exercise onset and aerobic contribution changes with oxygen delivery; feedback must not teach that anaerobic metabolism starts only after aerobic respiration stops.",
      "Question 8's eye-colour model is simplified Mendelian inheritance, not the full polygenic biology of human eye colour. Under the model both brown-eyed parents must carry b to produce a blue-eyed child, but the three brown-eyed children's individual BB/Bb genotypes cannot be uniquely assigned from the observed count. Do not equate an expected Punnett ratio with guaranteed genotypes in a family of four. Table 1 deliberately contains errors; do not automatically correct its displayed text.",
      "Question 9 preserves historical bleeding-dengue terminology; recognise severe dengue and do not suggest bleeding is required for every severe case. Question 10's clear effluent is not necessarily potable or pathogen-free. Question 11's wording and population-control framing are historical; explain voluntary reproductive choice and avoid coercive claims. A fertile window cannot safely be predicted from a universal fixed calendar, and ovulation may occur before a first period.",
      "Question 13's ‘animal vector’ generally refers to a reservoir animal such as a rat; explain infected urine and exposure pathways rather than implying an insect-bite mechanism. Hurricane Gilbert is the printed historical case, not a new surveillance claim. Treatment answers require current clinical review without unsupervised drug/dose advice. Question 14 must distinguish engineered landfill controls from the risks of unmanaged dumping.",
      "SPARK-authored teaching guidance covers all 62 response parts. It is not an official CXC mark scheme; written grading remains disabled pending calibration. Historical clinical and population-control claims are qualified in feedback, and the microbial-culture item is not an invitation to perform an unsupervised activity.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, group: index < 10 ? 1 : 2, compulsory: index < 10,
    id: `hsb-${sitting}-q${index + 1}`, number: index + 1,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks, guidance: answerGuidance[index][partIndex], ...response,
    })),
  })),
};
