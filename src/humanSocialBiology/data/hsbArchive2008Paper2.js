import figures from "./hsbArchiveFigures.json";

const sitting = "2008-mj-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)(i)", "Photosynthesis is the process by which plants manufacture their food.\n\nComplete the word equation below for photosynthesis.\n\nWater + __________ → Glucose + __________", 2, { responseLabels: ["First blank", "Second blank"] }],
    ["(a)(ii)", "One condition necessary for photosynthesis is the presence of chlorophyll.\n\nName ONE OTHER condition necessary for photosynthesis.", 1],
    ["(b)(i)", "Students in a class are asked to carry out the following experiment to investigate photosynthesis:\n\n– Attach a strip of foil to the upper and lower surfaces of a leaf of a potted plant, as shown in Figure 1.\n– Put the plant in a sunny place.\n– After a few days detach the leaf and test it for starch.\n\nList the steps involved in testing the leaf for the presence of starch.", 4, { figures: [art.leaf] }],
    ["(b)(ii)", "What would you expect the results of the experiment on page 2 to be? Explain your answer.", 3, { responseLabels: ["Results", "Explanation"] }],
  ] },
  { parts: [
    ["(a)", "Complete Table 1 below by writing the correct word from the list provided in brackets. Each word may be used once, more than once or not at all. An example has been done for you.\n\n(similar, large, small, present, absent)", 3, { responseGrid: {
      caption: "TABLE 1. COMPONENTS OF PLANT AND ANIMAL CELLS", rowHeading: "Cell component", columns: ["Plant", "Animal"], rows: [
        { label: "Chloroplast", cells: ["present", "absent"] },
        { label: "Glycogen", cells: [null, null] },
        { label: "Cell wall", cells: [null, null] },
        { label: "Vacuole", cells: [null, null] },
      ],
    } }],
    ["(b)", "Students in a class are discussing plant and animal cells. Rehanna argues that the cell wall and cell membrane are different. To assist Rehanna, you are asked to describe the structure and function of both the cell wall and cell membrane.", 4, { responseLabels: ["Cell wall — Structure", "Cell wall — Function", "Cell membrane — Structure", "Cell membrane — Function"] }],
    ["(c)", "Complete the following paragraph by writing the correct answer from the list provided at the end of the paragraph.\n\nSome cells in the human body require more energy than others. Most __________ require more energy. This energy is provided by the __________ which are present in __________ quantities in cells using a lot of energy.\n\n(nervous cells, epithelial cells, muscle cells, ribosomes, mitochondria, chloroplasts, greater, smaller)", 3, { responseLabels: ["First blank", "Second blank", "Third blank"] }],
  ] },
  { prompt: "Most of our actions are controlled by the central nervous system.", parts: [
    ["(a)", "State what is a ‘reflex action’.", 1],
    ["(b)", "State TWO differences between a reflex action and a voluntary action?", 2],
    ["(c)(i)", "Describe the actions of the nervous system to produce EACH of the following responses.\n\n(i) Kim injuries her leg in a vehicular accident. When the doctor hits her below the knee with his rubber hammer, her knee jerks.", 4],
    ["(c)(ii)", "(ii) Brian claps his hands near your face and you blink.", 3],
  ] },
  { prompt: "The lymphatic system acts as a circulatory system which deals specifically with infections.", parts: [
    ["(a)(i)", "What is ‘lymph’?", 1],
    ["(a)(ii)", "Describe how lymph is formed.", 2],
    ["(b)(i)", "Tonsils form part of the lymphatic system. Maya had her healthy tonsils removed.\n\nSuggest ONE possible effect that this may have on her health.", 1],
    ["(b)(ii)", "Give ONE reason for your answer in (b) (i) above.", 2],
    ["(c)(i)", "The tricuspid valve is located between the right atrium and right ventricle of the heart. A young man with a weak tricuspid valve tires easily.\n\nDescribe the function of a normal tricuspid valve.", 1],
    ["(c)(ii)", "How does the structure of the tricuspid valve assist the valve to function properly?", 1],
    ["(c)(iii)", "Suggest how a weak tricuspid valve may cause the young man to tire easily.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Respiration is the process whereby living cells produce energy.\n\nComplete the word equation below for aerobic respiration.\n\nGlucose + __________ → __________ + water + energy.", 2, { responseLabels: ["First blank", "Second blank"] }],
    ["(a)(ii)", "What is anaerobic respiration?", 1],
    ["(b)(i)", "Use your knowledge of how the respiratory system works to explain why EACH of the following persons may have difficulty in breathing:\n\n(i) A chronic smoker", 4],
    ["(b)(ii)", "(ii) An asthmatic person", 3],
  ] },
  { prompt: "Organs like the skin and kidneys play an important role in homeostasis.", parts: [
    ["(a)", "Define the term ‘homeostasis’.", 1],
    ["(b)", "Control of carbon dioxide in the blood is a negative feedback mechanism. Explain how the body controls carbon dioxide levels in the blood through this mechanism.", 2],
    ["(c)(i)", "Marathon races are becoming very popular in some Caribbean countries. During the race an athlete tends to drink a lot of water.\n\nExplain how the athlete’s body uses water to control body temperature.", 4],
    ["(c)(ii)", "Why do the kidneys produce less urine, even though the athlete drinks more water?", 3],
  ] },
  { parts: [
    ["(a)", "Figure 2 shows the reproductive tract of the human female. Identify the parts labelled X and Y.", 2, { figures: [art["female-reproductive"]], responseLabels: ["X", "Y"] }],
    ["(b)", "Name ONE birth control method used by males.", 1],
    ["(c)(i)", "During a class discussion, students tell their teacher that a female cannot become pregnant on the first occasion she has sexual intercourse. The teacher informs the students that they are incorrect.\n\nStarting from the point of ejaculation, outline the process of fertilization.", 5],
    ["(c)(ii)", "Write ONE statement which will explain the teacher’s claim that a female can become pregnant on the first occasion she has sexual intercourse.", 2],
  ] },
  { parts: [
    ["(a)", "Complete EACH of the following sentences by writing the correct word from the list provided in brackets.\n\n(reproduction, growth, replace, reproduce, inherited, genetic)\n\n(i) New cells are needed by the body for __________ and to __________ worn out cells.\n(ii) The new cells must have the same __________ information as the original cells.", 3, { responseLabels: ["First blank", "Second blank", "Third blank"] }],
    ["(b)", "Anita notices that she has no dimples but her sister, Sunita, has dimples.\n\nUsing D to represent the dominant gene for dimples, and d to represent the recessive gene for no dimples, deduce the genotype for Anita and Sunita.", 4, { responseLabels: ["Genotype of Parents", "Gametes", "Genotype of F₁", "Genotype of Anita", "Genotype of Sunita"] }],
    ["(c)", "Would the genes determining the presence or absence of dimples also determine the sex (gender) of an individual? Give ONE reason for your answer.", 3, { responseLabels: ["Answer", "Reason"] }],
  ] },
  { parts: [
    ["(a)(i)", "There has been an increase in the number of persons suffering from tuberculosis, and this, it is believed, is related to the AIDS epidemic.\n\nState TWO methods for limiting the spread of AIDS and ONE method for limiting the spread of tuberculosis.", 3, { responseLabels: ["AIDS", "Tuberculosis"] }],
    ["(a)(ii)", "Suggest ONE way in which tuberculosis is related to AIDS.", 3],
    ["(b)", "Your village is infested with mosquitoes. Using your knowledge of the life cycle of the mosquito, outline to the villagers TWO methods they should use to decrease the number of Aedes aegypti mosquitoes, and explain how these methods would reduce the mosquito population.", 4, { responseLabels: ["Method 1", "Explanation 1", "Method 2", "Explanation 2"] }],
  ] },
  { prompt: "As the human population increases, waste disposal becomes more important in maintaining a healthy environment.", parts: [
    ["(a)(i)", "Define EACH of the following terms:\n\n(i) Sewage", 2],
    ["(a)(ii)", "(ii) Biodegradable", 1],
    ["(b)", "Many hotels are built close to the ocean and some of them have faulty sewage treatment plants. Explain how the dumping of sewage into the ocean affects the oxygen content of the water, and the food chain.", 6, { responseLabels: ["Oxygen content", "Food chain"] }],
    ["(c)", "Give ONE reason why large quantities of disinfectants should NOT be added to sewage treatment plants.", 1],
  ] },
  { parts: [
    ["(a)", "List TWO factors that affect the rate of breathing.", 2],
    ["(b)", "The air we breathe in contains 20% oxygen and only 0.04% carbon dioxide. The air we breathe out contains 16% oxygen and 4% carbon dioxide.\n\nExplain what happens in the lungs to bring about this change in levels of oxygen and carbon dioxide. Your answer should include:\n\n– the function of breathing\n– the role of the blood in the lungs\n– the structure and function of the lungs.", 10],
    ["(c)", "Your mother awakes one morning with a high fever, severe headaches and sore throat. She is diagnosed as having the flu.\n\n(i) What is the causative organism of the flu?\n(ii) State TWO OTHER symptoms your mom may experience.\n(iii) Advise your mother on THREE things she should do to relieve the symptoms of the flu.\n(iv) Should you drink from the same glass as your mom? Give ONE reason for your answer.", 8],
  ] },
  { parts: [
    ["(a)", "Digestion is the process whereby food is broken down into smaller substances.\n\n(i) State ONE function of EACH of the following in the stomach:\n\na) Hydrochloric acid\nb) Pepsin\nc) Renin\n\n(ii) In which organ of the body is bile produced and what is the function of bile in digestion?", 5],
    ["(b)", "Your friend complains that she has not had a bowel movement for a few days. You suspect that she is constipated. Explain to your friend:\n\n(i) Why faeces are said to be egested and NOT excreted\n(ii) What occurs in the colon to cause constipation\n(iii) THREE effects of constipation\n(iv) THREE ways to ease constipation", 15],
  ] },
  { parts: [
    ["(a)", "Students in a class are asked to carry out an experiment on two solutions to test for the presence of a food nutrient as shown in Figure 3. They add 2 cm³ of Benedict’s solution to each test tube and then boil the mixture.\n\n(i) Which food nutrient is being tested in the above experiment?\n(ii) Test tube B gives a positive result. What colour will be observed in Test tube B?\n(iii) Test tube A gives a negative result. What colour will be observed in Test tube A?", 3, { figures: [art["food-test"]], responseLabels: ["(i) Food nutrient", "(ii) Test tube B", "(iii) Test tube A"] }],
    ["(b)", "Your middle-aged aunt, who is in excellent health, becomes concerned after hearing about the dangers of very high or very low blood sugar levels.\n\nExplain to her how a healthy body maintains its blood sugar levels\n\n– after a meal rich in carbohydrates is eaten\n– several hours after the meal.", 12],
    ["(c)", "(i) What is ‘diabetes mellitus’?\n(ii) State TWO symptoms of diabetes mellitus and suggest TWO ways in which the disease may be managed.", 5],
  ] },
  { prompt: "The supply of clean drinking water to large populations is becoming increasingly difficult and expensive.", parts: [
    ["(a)", "(i) State TWO ways in which water could be purified at home.\n(ii) State THREE ways in which agricultural and industrial activities pollute water.", 5],
    ["(b)", "(i) Flood waters are usually contaminated with faeces. Explain how contaminated flood waters may be dangerous to your health. Your answer should include the causative organism and symptoms for\n\n– ONE named disease caused by drinking contaminated water\n– ONE named disease caused by parasites.\n\n(ii) For EACH disease named in (b) (i) above, explain the treatment that may be administered to an infected person.", 12],
    ["(c)", "Large amounts of forest have been destroyed worldwide. Describe THREE ways in which deforestation impacts on the water cycle.", 3],
  ] },
];

const answerGuidance = [
  [
    "The balanced word equation is carbon dioxide + water → glucose + oxygen (light energy and chlorophyll are needed but are not reactants).",
    "Light is a necessary condition; suitable temperature and carbon dioxide availability also affect photosynthesis. Give one other than chlorophyll.",
    "Destarch the plant in darkness for about 24–48 hours before covering the leaf. Expose it to light, remove the leaf, boil it in water, heat it in ethanol in a hot-water bath to remove chlorophyll, rinse/soften it, and add iodine. Alcohol is flammable: never heat it directly over a flame; use teacher-supervised lab precautions.",
    "The exposed green area should turn blue-black with iodine; the foil-covered parts should remain brown/yellow because light was blocked. Since the method omitted destarching, residual starch can weaken the inference. Explain that light is needed for starch production, with this limitation.",
  ],
  [
    "In the simplified school comparison: glycogen is present in animal cells and usually absent in plant cells (plants store starch); cell wall is present in plants and absent in animals; plant cells have a large permanent vacuole, while animal cells have small/temporary vacuoles or none. Fill every cell using the provided options.",
    "The cell wall is a rigid cellulose layer outside the membrane that supports/protects the cell and helps maintain shape. The cell membrane is a thin selectively permeable phospholipid/protein boundary that controls movement of substances in and out. Distinguish both structure and function.",
    "Muscle cells require substantial energy; mitochondria provide sites for aerobic respiration and occur in greater quantities in cells with high energy demand. Ribosomes make proteins, not ATP.",
  ],
  [
    "A reflex action is a rapid, automatic response to a stimulus that occurs without conscious decision, coordinated through a reflex pathway.",
    "Reflexes are generally rapid and involuntary/stereotyped; voluntary actions involve conscious choice and are usually controlled by the cerebrum. Give two contrasts; reflex actions can still involve brain pathways.",
    "For the knee-jerk: stretch receptors in the quadriceps detect tendon tap; sensory neurone carries an impulse to the spinal cord; it synapses with a motor neurone; quadriceps contracts and the lower leg extends, while antagonistic hamstrings are inhibited. The main pathway is a spinal stretch reflex.",
    "Blinking to a sudden near-face stimulus is a protective reflex involving sensory input and brainstem cranial pathways; motor output activates eyelid muscles. The knee-jerk and blink are not identical spinal circuits. Do not encourage striking or startling anyone.",
  ],
  [
    "Lymph is a clear fluid derived from tissue fluid, containing water, dissolved substances and white blood cells; it returns through lymph vessels to blood.",
    "Some plasma filters from capillaries to form tissue fluid; most returns to capillaries and excess enters lymphatic capillaries as lymph, eventually draining back to blood.",
    "Tonsil removal may modestly reduce one local immune defence site, but most people retain other immune tissues and removal does not mean they will become immunodeficient. Accept a qualified possible effect.",
    "Tonsils contain immune cells that sample pathogens entering through the mouth/nose and help initiate immune responses. Their removal does not eliminate the whole immune system.",
    "The tricuspid valve prevents backflow from the right ventricle into the right atrium during ventricular contraction.",
    "Flexible valve cusps attached by tendinous cords to papillary muscles open/close with pressure differences; cords prevent the cusps turning inside out during contraction.",
    "A weak/leaky valve may allow regurgitation, so less blood is pumped efficiently to the lungs; reduced forward output may contribute to fatigue/breathlessness. The effect depends on severity and is not the only possible cause of tiredness.",
  ],
  [
    "Glucose + oxygen → carbon dioxide + water + energy (released for cellular work).",
    "Anaerobic respiration releases energy from glucose without oxygen; in human muscles it produces lactate and less ATP per glucose than aerobic respiration.",
    "Smoking can inflame/narrow airways, damage cilia and alveoli, increase mucus and expose blood to carbon monoxide, impairing gas exchange and oxygen delivery. Explain several effects; avoid implying every smoker has the same symptoms.",
    "Asthma involves airway inflammation and variable narrowing/bronchoconstriction, making airflow especially difficult during an episode. Triggers vary; asthma is not simply an infection or caused by a person's choice.",
  ],
  [
    "Homeostasis is regulation of internal conditions within limits suitable for cells despite external change.",
    "Rising blood CO₂ lowers pH; chemoreceptors signal respiratory centres to increase breathing rate/depth, removing more CO₂. As CO₂/pH returns toward normal, the feedback response decreases. Describe the negative feedback loop.",
    "Water absorbs heat and is lost in sweat; evaporation of sweat from skin removes heat and cools the body. Increased skin blood flow also helps transfer heat. Replacing sweat losses supports fluid balance; avoid implying unlimited water intake is safe.",
    "During prolonged exercise the body loses water in sweat and through breathing. ADH increases kidney water reabsorption, so urine volume falls even if the athlete drinks; intake, sweat loss and hormones all matter. Excessive water intake can also be dangerous.",
  ],
  [
    "Identify X and Y using the leader lines in Figure 2 and the original crop. Match labels to the supplied anatomy; do not assume label positions from a different diagram.",
    "A condom is one male birth-control method; vasectomy is another. Give one.",
    "Semen is deposited in the vagina; sperm move through cervix and uterus toward an oviduct. Around ovulation, a sperm may penetrate an egg and their nuclei fuse, forming a zygote that begins cell division and may implant in the uterus. Use cautious sequence; fertilisation usually occurs in an oviduct.",
    "Pregnancy can occur the first time if sperm reach an egg during the fertile window. Prior intercourse is not required; provide consent-based, medically accurate information and note condoms reduce STI risk.",
  ],
  [
    "The intended blanks are growth, replace, genetic. New cells support growth and replace worn-out/damaged cells; under the question's model, daughter cells receive the same genetic information after mitosis.",
    "The data given are insufficient to deduce both parents or Sunita's exact genotype: Anita has no dimples and is dd under the stated model; Sunita with dimples could be DD or Dd. At least one parent must pass a d allele if Anita is dd. State assumptions rather than inventing the missing family genotypes. Human dimples are not established here as a simple single-gene trait.",
    "No. The stated dimple alleles are autosomal in the classroom model; sex is determined by sex chromosomes and broader developmental biology, not by those alleles. Distinguish biological sex traits from gender identity if relevant.",
  ],
  [
    "For HIV/AIDS: condoms, testing/treatment and not sharing needles are valid prevention methods. For TB: early diagnosis/treatment, ventilation/cough hygiene and appropriate vaccination reduce spread/risk. Match two to HIV and one to TB.",
    "Untreated HIV can weaken immune defences, making a person more vulnerable to active tuberculosis; TB is a separate infection caused by Mycobacterium tuberculosis and does not turn into HIV/AIDS.",
    "Remove standing water from containers, cover water storage, clean/empty gutters and dispose of discarded items; larviciding by trained public-health teams may be used. Aedes mosquitoes breed in water containers, so explain how each action removes breeding sites or larvae. Give two methods with explanations.",
  ],
  [
    "Sewage is wastewater containing human excreta and other domestic/industrial wastes.",
    "Biodegradable material can be broken down by microorganisms into simpler substances.",
    "In a sewage treatment plant, screening/settling remove solids; microbial treatment breaks down organic matter and lowers biochemical oxygen demand; sludge settles and effluent may be disinfected. Untreated nutrient-rich sewage raises decomposition and oxygen use in the receiving water, lowering dissolved oxygen. The food chain is disrupted as fish/invertebrates may die and energy/food availability changes.",
    "Large amounts of disinfectant can kill beneficial microbes used to break down organic matter in biological treatment. Controlled final disinfection may still be used where required; the answer is not ‘never disinfect effluent.’",
  ],
  [
    "Breathing rate is affected by exercise/activity, blood CO₂/pH, emotion, temperature, illness/fever, age or altitude. Give two.",
    "Breathing ventilates the lungs; in alveoli, oxygen diffuses into capillary blood and binds haemoglobin, while CO₂ diffuses from blood into alveoli to be exhaled. Thin moist alveolar walls, large surface area, dense capillaries and ventilation maintain gradients. Blood carries gases between lungs and tissues. Address all requested components; the percentages are approximate and inspired oxygen is usually about 21%, not exactly the printed 20%.",
    "Influenza is caused by influenza viruses. Other symptoms may include cough, muscle aches, fatigue, runny nose or chills. Rest, fluids and staying home while infectious can relieve symptoms and reduce spread; seek medical care for severe/high-risk illness and follow local guidance. Do not take antibiotics for viral flu unless separately prescribed for a bacterial complication. Avoid sharing the glass because respiratory/oral secretions can transmit infection; cleaning it is prudent. Cover all four subparts.",
  ],
  [
    "Hydrochloric acid creates an acidic environment and helps denature proteins/activate pepsin; pepsin digests proteins; the printed ‘renin’ likely intends rennin/chymosin in infant milk digestion, not kidney renin. Bile is produced by the liver and emulsifies fats into droplets, aiding lipase action; it is not an enzyme.",
    "(i) Faeces are egested because they contain undigested/unabsorbed food leaving the gut; excretion removes metabolic wastes made by cells. (ii) Constipation can occur when stool moves slowly and too much water is absorbed in the colon, often with low fibre/fluid or inactivity among other causes. (iii) Effects may include hard stools, straining, discomfort, bloating or haemorrhoids. (iv) Fibre-rich foods, adequate fluids, activity and regular toilet habits may help; persistent/severe symptoms need medical advice. Provide the requested definitions, process, three effects and three supportive measures without promising a cure.",
  ],
  [
    "Benedict's test detects reducing sugars such as glucose after heating with Benedict's solution. Positive B turns from blue toward green/yellow/orange/brick-red depending on concentration; negative A remains blue. State nutrient and both colours.",
    "After a carbohydrate-rich meal, blood glucose rises; pancreatic beta cells release insulin, promoting uptake by cells and storage as glycogen in liver/muscle, bringing glucose toward normal. Several hours later glucose falls; glucagon from pancreatic alpha cells stimulates liver glycogen breakdown and glucose release. This is negative feedback; avoid a simplistic claim that one hormone controls every circumstance.",
    "Diabetes mellitus is persistent high blood glucose due to insufficient insulin production/action. Symptoms can include thirst, frequent urination, fatigue or blurred vision, but symptoms do not diagnose it. Management depends on type and includes monitoring, nutrition/activity support and prescribed medicines/insulin with clinical follow-up. Answer all requested elements without giving a personal treatment plan.",
  ],
  [
    "At home: boil water, use an approved household disinfection method, or a suitable filter followed by boiling/disinfection. Agricultural and industrial pollution examples include fertiliser/pesticide runoff, animal waste, industrial chemicals/metals, oil and sediment. Give two purification methods and three pollution pathways.",
    "Choose one waterborne disease such as cholera or typhoid (Vibrio cholerae or Salmonella Typhi) and one parasite-associated disease such as giardiasis or amoebiasis. Explain contamination, organism and symptoms. Treatment should be clinician-directed: oral rehydration is important for diarrhoeal illness; severe cases need urgent care and specific medicines depend on diagnosis. Do not give unsupervised doses or assume antibiotics treat parasites/viruses. Cover both named diseases and their treatment context.",
    "Deforestation reduces interception and transpiration, can increase surface runoff and erosion, and may reduce infiltration/groundwater recharge; it also changes local humidity and rainfall patterns. Describe three distinct links to the water cycle.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2008, session: "MJ", title: "May/June 2008 · Paper 2",
  duration: 120, totalMarks: 140, sectionRequirements: { 1: 10, 2: 2 },
  selectionInstructions: "Answer all ten questions in Section A and any two questions in Section B.",
  sectionNames: ["", "Compulsory questions", "Essay questions"],
  source: {
    filename: "CSEC Human and Social Biology P2 2008 MJ.pdf",
    uniqueQuestionPdfPages: [[2, 3], [3, 4], [4, 5], [6, 7], [7, 8], [8, 9], [10, 11], [11, 12], [12, 13], [13, 14], [15], [15, 16], [16, 17], [17]],
    omittedNonQuestionPdfPages: [1], transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    scientificReviewSources: [
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/dengue-and-severe-dengue", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "9, 14", note: "Dengue virus, Aedes vectors, severe dengue and prevention context." },
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/cholera", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "14(b)", note: "Cholera transmission and safe-water response." },
      { url: "https://www.who.int/news-room/fact-sheets/detail/influenza-(seasonal)", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "11(c)", note: "Influenza symptoms and respiratory transmission context." },
      { url: "https://www.cdc.gov/tb/about/index.html", publisher: "Centers for Disease Control and Prevention", reviewed: "2026-11-21", appliesTo: "9(a)", note: "Tuberculosis is a distinct airborne infection; HIV can increase risk of active TB." },
    ],
    editorialNotes: [
      "All seventeen supplied pages were visually compared. Fourteen questions are complete. Three figure-only crops omit captions, answer wording, publisher crop marks and running file headers. The plant/animal comparison is directly editable with the printed chloroplast row fixed. All source combined essay allocations are retained rather than inventing subpart marks.",
      "Question 1's procedure omits an explicit destarching step; retain the printed experiment but recognise residual starch as a limitation and credit justified predictions. Starch testing is supervised laboratory context: alcohol must not be heated directly over a flame. Question 2's standard animal/plant vacuole comparison is a simplified school model, and cell walls/membranes require distinct structures and functions.",
      "Question 3 retains the printed wording ‘Kim injuries her leg’. The patellar knee-jerk and blink examples should not be treated as identical spinal circuits; cranial reflexes involve the brainstem, and the knee-jerk's main stretch-reflex pathway is monosynaptic. These are explanatory questions, not instructions to strike a person's knee or startle them.",
      "Question 4's introductory statement understates lymphatic roles in tissue-fluid return and fat transport. Tonsil removal does not establish that a person will become immunodeficient; accept qualified reasoning about remaining lymphoid tissue as well as the local immune role. Explain valve regurgitation and efficiency without attributing every instance of fatigue to one valve.",
      "Question 5's phrase ‘produce energy’ means release/transfer of chemical energy, not creation of energy. Question 6's athlete scenario does not justify drinking unlimited water; urine volume depends on fluid losses, intake and hormonal responses. The lower-urine premise is conditional on the described exertion and water balance.",
      "Question 8's dominant-dimple model is an examination simplification, not an established single-gene account of human dimples. The parents' genotypes are not given: Anita is dd, while Sunita could be DD or Dd under the model. Do not force a unique parental cross, gametes or Sunita genotype. Preserve the original five response headings while accepting compatible alternatives and stated assumptions. Distinguish chromosomal sex from gender when explaining the source's parenthesis.",
      "Question 9's AIDS/TB trend is historical context; distinguish HIV transmission from AIDS and explain susceptibility to active TB without implying TB turns into HIV. Question 10's biological treatment depends on microorganisms; this does not imply all final effluent disinfection is prohibited.",
      "Question 11's inspired oxygen percentage of 20 is printed; retain it and distinguish the usual approximate 21% value in feedback. The mixed expired-air percentages are illustrative and vary. Flu guidance requires current review; do not prescribe antibiotics for uncomplicated viral influenza or aspirin for children. Question 12 prints Renin in the stomach list, apparently intending rennin/chymosin; do not teach renal renin as a stomach digestive enzyme. Question 13's Benedict's positive colour depends on concentration and conditions. Question 14's treatment answers must be explanatory, not unsupervised medication/dose instructions.",
      "SPARK-authored guidance covers all 51 written parts. It is not an official CXC scheme; written grading remains disabled pending calibration. Feedback flags the omitted destarching step, the incomplete dimple-genetics data, the source's ‘Renin’ wording and clinical/safety limits.",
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
