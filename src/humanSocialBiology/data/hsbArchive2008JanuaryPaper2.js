import figures from "./hsbArchiveFigures.json";

const sitting = "2008-jan-p2";
const art = figures[sitting];
const questions = [
  {
    parts: [
      ["(a)", "Name THREE characteristics of living organisms.", 3],
      ["(b)(i)", "A rose plant accidentally sticks Mary in her arm and she pulls away her arm. Does the muscle in Mary’s arm contract or relax?", 1],
      ["(b)(ii)", "Suggest TWO features of the muscle in Mary’s arm which allow her to respond by pulling away her arm.", 2],
      ["(b)(iii)", "Mary’s muscle needs energy for movement of the arm. Describe the process which produces this energy.", 3],
      ["(b)(iv)", "Is the process described in (iii) above aerobic or anaerobic respiration?", 1],
    ],
  },
  {
    parts: [
      ["(a)(i)", "Explain what is meant by ‘fertilisation’ as it relates to reproduction.", 2],
      ["(a)(ii)", "Does fertilisation occur during asexual reproduction or sexual reproduction?", 1],
      ["(b)(i)", "Mrs. Khan is pregnant. Describe how the foetus she is carrying obtains food and oxygen through the placenta.", 4],
      ["(b)(ii)", "Give TWO reasons why it is essential that the foetal circulatory system is never directly connected to the mother’s blood vessels.", 2],
      ["(c)", "Give ONE example of parental care following birth.", 1],
    ],
  },
  {
    parts: [
      ["(a)(i)", "What is the liquid part of blood called?", 1],
      ["(a)(ii)", "Name the oxygen-carrying pigment of human blood.", 1],
      ["(a)(iii)", "Name the type of blood cells which assists the body in fighting infections.", 1],
      ["(b)(i)", "Thomas is involved in a vehicular accident and one of his blood vessels is cut open.\n\nExplain how his body functions to prevent him bleeding to death.", 4],
      ["(b)(ii)", "Explain how his body prevents his wounds from becoming infected.", 3],
    ],
  },
  {
    prompt: "Ms. Moneyless makes sure her children are never hungry by feeding them a lot of boiled white rice and sugar water. When they become constipated she takes them to the Health Centre, where she learns that her children are malnourished, they have rickets and are suffering from night blindness.",
    parts: [
      ["(a)", "What is meant by the term ‘malnutrition’?", 1],
      ["(b)(i)", "Why would the children be constipated?", 1],
      ["(b)(ii)", "Name ONE food which the children can eat to prevent constipation.", 1],
      ["(c)(i)", "Which vitamin is deficient in the children’s diet to cause EACH of the following diseases:\n\na) Rickets\nb) Night blindness", 2, { responseLabels: ["a) Rickets", "b) Night blindness"] }],
      ["(c)(ii)", "For EACH of the diseases in (c)(i), name ONE food which Ms. Moneyless should have given to her children to prevent the disease.", 2, { responseLabels: ["a) Rickets", "b) Night blindness"] }],
      ["(d)", "Suggest THREE nutrients, OTHER THAN carbohydrates and vitamins, required to balance the children’s diet.", 3],
    ],
  },
  {
    prompt: "The World Health Organization has suggested that it is possible to eradicate mosquito-borne diseases if all communities follow strict guidelines.",
    parts: [
      ["(a)", "Complete Figure 1 to show the correct stages in the life cycle of the mosquito.", 3, { figures: [art["mosquito-cycle"]], responseLabels: ["Stage after Egg — right", "Next stage — bottom", "Stage before Egg — left"] }],
      ["(b)(i)", "You have to inform your community about the Aedes aegypti mosquito.\n\nDescribe how the mosquito transmits the dengue fever virus to human beings.", 2],
      ["(b)(ii)", "Outline TWO activities which the community can carry out on the environment, to prevent the spread of mosquito-borne diseases, and explain how these activities will be effective in preventing the diseases.", 4, { responseLabels: ["Activity 1", "Explanation 1", "Activity 2", "Explanation 2"] }],
      ["(b)(iii)", "Suggest ONE activity, OTHER THAN the two in (b)(ii), which your mother can carry out in the home to prevent the spread of dengue fever.", 1],
    ],
  },
  {
    parts: [
      ["(a)", "Nisha tells her brother, Niall, that the amount of water on earth remains constant, with the assistance of plants, and that the water cycle illustrates how this is so. Figure 2 represents the water cycle.\n\nIdentify the processes labelled A, B, C, D and E in Figure 2.", 5, { figures: [art["water-cycle"]], responseLabels: ["A", "B", "C", "D", "E"] }],
      ["(b)(i)", "Ground water must be purified before it is safe for drinking.\n\nName TWO methods used in the home for purifying water.", 2],
      ["(b)(ii)", "What is the function of screening in water treatment plants?", 1],
      ["(c)", "Niall has a sample of water which he thinks has bacteria. How can he demonstrate the presence of bacteria in the water?", 2],
    ],
  },
  {
    parts: [
      ["(a)(i)", "Define EACH of the following terms:\n\nMitosis", 1],
      ["(a)(ii)", "Meiosis", 1],
      ["(a)(iii)", "Genetic inheritance", 1],
      ["(b)", "Figure 3 shows four steps in the process of mitosis. These steps are NOT in the correct order.\n\nComplete the sequence of the steps in the process of mitosis by writing the correct letter in the boxes below.", 2, {
        figures: [art["mitosis-a"], art["mitosis-b"], art["mitosis-c"], art["mitosis-d"]],
        responseGrid: { caption: "Sequence of steps", rowHeading: "", columns: ["First", "Second", "Third", "Fourth"], rows: [{ label: "Step", cells: ["D", null, null, null] }] },
      }],
      ["(c)(i)", "Suggest TWO reasons why it is important to have cells subdivide by mitosis.", 2],
      ["(c)(ii)", "Give TWO examples of the process of mitosis in the human body.", 2],
      ["(c)(iii)", "Suggest ONE way in which the process of mitosis could be used in the medical field.", 1],
    ],
  },
  {
    parts: [
      ["(a)(i)", "State TWO functions of bones in the human body.", 2],
      ["(a)(ii)", "What is the function of cartilage in the human body?", 1],
      ["(b)(i)", "The lungs are the organs responsible for gaseous exchange.\n\nComplete the statement below by writing the correct answer from the list in brackets.\n\nOxygen from the air moves into our lungs by the process of __________. (diffusion, osmosis, active transport)", 1],
      ["(b)(ii)", "Oxygen enters the blood by the same process as in (b)(i) above. Describe how this process causes oxygen to move into the blood.", 2],
      ["(b)(iii)", "Plants also need oxygen to function.\n\nExplain the process by which oxygen is produced by green plants.", 4],
    ],
  },
  {
    parts: [
      ["(a)(i)", "What is meant by the term ‘pollutant’?", 1],
      ["(a)(ii)", "State TWO causes of water pollution.", 2],
      ["(b)(i)", "Carbon monoxide is an atmospheric pollutant produced by the incomplete combustion of fuel in motor vehicles.\n\nName ONE OTHER process or activity which produces carbon monoxide.", 1],
      ["(b)(ii)", "The driver of an old car has fumes (carbon monoxide) entering the vehicle. Explain the effect of carbon monoxide on the human system.", 2],
      ["(b)(iii)", "Suggest TWO ways in which a community can reduce the risk of carbon monoxide poisoning.", 2],
      ["(c)", "Until recently, carbon dioxide levels remained constant in the atmosphere.\n\nSuggest TWO human activities which cause an increase of carbon dioxide in the atmosphere.", 2],
    ],
  },
  {
    parts: [
      ["(a)(i)", "Name the organism which causes AIDS.", 1],
      ["(a)(ii)", "State TWO ways by which the disease is spread.", 2],
      ["(a)(iii)", "Suggest TWO ways in which a person diagnosed with AIDS can treat or manage the disease.", 2],
      ["(b)", "People suffering from AIDS are at greater risk of contracting infectious diseases like tuberculosis.\n\nSuggest why this is so.", 1],
      ["(c)", "Caribbean governments are concerned about the impact of AIDS on society.\n\nOutline TWO social and TWO economic impacts of AIDS.", 4, { responseLabels: ["Social — (i)", "Social — (ii)", "Economic — (i)", "Economic — (ii)"] }],
    ],
  },
  {
    parts: [
      ["(a)", "Define the term ‘homeostasis’ and state why homeostasis is important for human beings.", 2],
      ["(b)", "What is meant by ‘homeothermy’ and which organ is mainly responsible for it?", 3],
      ["(c)", "Suggest FIVE problems associated with a lack of control of blood glucose in the human body.", 5],
      ["(d)", "Once a day Mr. Stephens eats a meal rich in carbohydrates. Explain how his body regulates his blood sugar levels.", 10],
    ],
  },
  {
    parts: [
      ["(a)(i)", "At which point of a food chain, the beginning, middle or end, is there the MOST energy?", 1],
      ["(a)(ii)", "At which point of a food chain does photosynthesis occur?", 1],
      ["(a)(iii)", "Arrange the following components of a food chain in correct sequence:\n\nBig fish, water weed, small fish, tadpole", 3],
      ["(b)(i)", "In an effort to make it easier for tourists to view coral reefs and exotic fish, one Caribbean island decided to get rid of the seaweed from the sea bed. At first, small levels of weedicide were injected into the seaweeds but some people in the population suffered from weedicide poisoning.\n\nExplain what might have caused the appearance of the weedicide in some people in the population by discussing the concentration levels of weedicide in EACH element of the food chain.", 6],
      ["(b)(ii)", "It was then decided to have divers pull up the seaweeds. Gradually, all the sea life around the island disappeared and the coral reefs died.\n\nExplain how the removal of the seaweeds led to the disappearance of the sea life and the death of the coral reefs around the island.", 6],
      ["(c)", "Rivers provide recreation for us, and for tourists also.\n\nExplain how growing crops near a river can cause the ‘death’ of the river.", 3],
    ],
  },
  {
    parts: [
      ["(a)", "Define the term ‘sterilization’ as it relates to preventing diseases.", 1],
      ["(b)(i)", "Explain how heat is used in the canning of tuna to ensure that it stays for long periods without spoilage.", 3],
      ["(b)(ii)", "Name ONE method, OTHER THAN canning, which employs high temperature for food preservation.", 1],
      ["(c)(i)", "Mrs. Grazette has been taking antibiotics for the common cold, without her doctor’s knowledge.\n\nDefine the term ‘antibiotic’ as used in the pharmaceutical industry.", 2],
      ["(c)(ii)", "Give ONE example of an antibiotic.", 1],
      ["(c)(iii)", "Explain how antibiotic treatments can adversely affect the microorganism population in the intestine.", 4],
      ["(c)(iv)", "Why should antibiotic treatment be regulated by a physician (doctor)?", 4],
      ["(d)", "Another common disease in the Caribbean is leptospirosis. You have to create a poster to inform your community about the disease.\n\nWhat information should be written on the poster about EACH of the following?\n\n(i) The causative organism\n(ii) The vector\n(iii) Transmission of the disease", 4],
    ],
  },
  {
    prompt: "Figure 4 shows a labelled diagram of a molar tooth.", figures: [art.molar],
    parts: [
      ["(a)(i)", "State the function of EACH of the labelled parts.", 5, { responseLabels: ["Enamel", "Dentine", "Pulp", "Cement", "Root"] }],
      ["(a)(ii)", "Your friend, Peter, says that he has a toothache caused by a ‘cavity’ in one of his teeth.\n\nExplain to Peter how bacteria may have caused his tooth to develop a cavity.", 7],
      ["(a)(iii)", "Suggest TWO practices which Peter should follow to prevent cavities in his other teeth, and explain why these practices would be effective.", 4],
      ["(b)", "Granny is missing her canine and molar teeth. Explain how this affects her ability to eat food.", 4],
    ],
  },
];

const answerGuidance = [
  [
    "Accept three characteristics such as nutrition, respiration, movement, sensitivity, excretion, reproduction or cellular organization. Growth is not excluded in this question, but each response should be a distinct life process/property.",
    "The arm muscle contracts to pull it away; the opposing muscle relaxes to allow the movement.",
    "Skeletal muscle is excitable/responds to nerve impulses and contractile/shortens to generate force. It contains contractile proteins and attaches to bones by tendons. Give two features.",
    "Cellular respiration releases usable energy from glucose and transfers it to ATP. Glucose is broken down through enzyme-controlled reactions; oxygen supports aerobic stages, producing carbon dioxide and water. Do not say energy is created.",
    "If oxygen is available for the described process, it is aerobic respiration. Anaerobic respiration occurs without oxygen and yields less ATP per glucose.",
  ],
  [
    "Fertilisation is fusion of male and female gamete nuclei to form a zygote.",
    "Fertilisation occurs in sexual reproduction, not ordinary asexual reproduction.",
    "Oxygen and nutrients diffuse from maternal blood across the placenta into fetal blood; fetal wastes diffuse in the opposite direction. The umbilical cord carries fetal blood to/from the placenta. Maternal and fetal blood normally do not mix directly.",
    "Separate circulations protect each from incompatible blood groups/immune reactions and maintain distinct pressure/composition; the placenta acts as an exchange barrier while allowing selected substances across. Give two reasons without implying no substances can cross.",
    "Parental care includes feeding, protecting, carrying, warming or teaching the newborn. Give one valid example.",
  ],
  [
    "The liquid portion of blood is plasma.",
    "Haemoglobin is the oxygen-carrying pigment in red blood cells.",
    "Leucocytes/white blood cells help defend the body against infection.",
    "Platelets adhere at the injury and help initiate clotting; clotting factors form fibrin threads that trap cells and create a clot. Constriction of the vessel also limits blood loss. Outline an accurate sequence.",
    "The skin barrier, blood clot and immune defences limit entry/spread. White blood cells can engulf pathogens or make antibodies; cleaning/care of a wound also reduces contamination. Explain two lines of defence.",
  ],
  [
    "Malnutrition is ill health caused by insufficient, excessive or imbalanced intake/absorption of energy and nutrients.",
    "A diet very low in fibre can lead to hard stools/slow bowel movement and constipation. Other causes also exist.",
    "Examples include beans, peas, vegetables, fruit, oats or whole-grain foods. Give one fibre-rich choice appropriate for children.",
    "Rickets is associated with vitamin D deficiency (and impaired calcium/phosphate mineralisation); night blindness can result from vitamin A deficiency. Match both correctly.",
    "Vitamin D sources include fortified foods, eggs or oily fish; sunlight supports skin synthesis. Vitamin A sources include liver, eggs/dairy and orange/dark-green produce. Name one suitable food for each disease without suggesting a food alone treats established disease.",
    "Other essential nutrients include proteins, fats/lipids and minerals. Give three other than carbohydrates and vitamins.",
  ],
  [
    "Complete the mosquito life cycle as egg → larva → pupa → adult, matching the provided figure's position and arrows.",
    "An infected female Aedes mosquito acquires dengue virus when feeding on an infected person; after the virus develops in the mosquito, it can transmit virus to another person during a later bite.",
    "Remove/cover standing-water containers, clean gutters, dispose of discarded containers, and use approved public-health larval control. Explain that removing breeding water interrupts egg/larval development; give two activities and links.",
    "At home, cover water-storage containers with tight lids/screens or use an approved personal bite-prevention method. Give one additional action distinct from the two community actions.",
  ],
  [
    "Use Figure 2's leader lines to identify A–E; match the named processes to the actual arrows and labels in the supplied water-cycle crop. Accept the source's diagram labels; do not guess from a different layout.",
    "Boiling and approved household disinfection are valid methods; suitable filtration can remove particles but should be followed by disinfection where needed. Give two.",
    "Screening removes large debris such as sticks, leaves and rubbish before later treatment; it is not disinfection.",
    "A safe demonstration is an approved supervised water-quality test using sealed/ready-made materials. Do not culture unknown water at home or open incubated plates. If the historical question expects growth on nutrient agar, label it as a controlled microbiology-lab method requiring trained supervision and safe disposal.",
  ],
  [
    "Mitosis is nuclear division that produces genetically similar daughter nuclei/cells.",
    "Meiosis consists of two nuclear divisions that produce haploid, genetically varied gametes.",
    "Genetic inheritance is transmission of genetic information/alleles from parents to offspring.",
    "Mitosis phases occur in order: prophase, metaphase, anaphase, telophase. Use the actual figure letters for the four stages and retain the source's given first D only if it matches the source image. DNA replication happens in interphase before mitosis, not as one of the mitotic phases.",
    "Mitosis supports growth and replacement/repair of cells. Give two distinct reasons.",
    "Examples include skin-cell replacement, wound repair, growth of tissues or production of blood cells. Name two human processes.",
    "Medical uses include tissue repair/regeneration or growing cells/tissues for study and some therapies. Explain one plausible application; do not overstate current clinical availability.",
  ],
  [
    "Bones support the body, protect organs, enable movement with muscles, store minerals or contain marrow for blood-cell production. Give two.",
    "Cartilage cushions bone ends, reduces friction at joints, supports flexible structures or helps maintain shape. Give one function.",
    "Oxygen moves from air into alveoli by ventilation (bulk movement of air); the listed diffusion/osmosis/active transport choices apply to movement across membranes, where oxygen diffuses. The source wording is imprecise.",
    "Oxygen diffuses from alveolar air at higher partial pressure across the thin moist alveolar-capillary surface into blood where oxygen partial pressure is lower; haemoglobin binds it, helping maintain the gradient.",
    "Green plants produce oxygen as a by-product of photosynthesis when light energy splits water molecules; hydrogen/electrons are used in photosynthetic reactions and oxygen is released. Explain that plant respiration consumes oxygen too, but photosynthesis is the source asked for.",
  ],
  [
    "A pollutant is a harmful substance or form of energy introduced into the environment at a level that causes adverse effects.",
    "Examples include sewage, fertiliser/pesticide runoff, oil, industrial chemicals, sediments, plastics or heat. Give two water-pollution causes.",
    "Other carbon-monoxide sources include incomplete combustion from faulty fuel-burning heaters/generators, fires, charcoal indoors or industrial combustion. Give one and avoid unsafe indoor fuel use.",
    "Carbon monoxide binds haemoglobin strongly, reducing oxygen transport and causing tissue hypoxia; exposure can cause headache, dizziness, confusion and death. It is colourless/odourless and suspected exposure is an emergency.",
    "Never run engines/generators or burn charcoal indoors; maintain fuel appliances and chimneys; install approved CO alarms where available; leave and seek emergency help if an alarm/symptoms occur. Give two prevention measures.",
    "Burning fossil fuels and deforestation are two human activities that can raise atmospheric CO₂. Give two; land-use change and cement production are also valid.",
  ],
  [
    "AIDS is the advanced stage of infection with HIV; the causative organism is human immunodeficiency virus.",
    "HIV can spread through sexual fluids, blood (including shared injecting equipment), and parent-to-child during pregnancy, birth or breastfeeding. Give two routes; it is not spread by casual contact.",
    "HIV treatment is antiretroviral therapy (ART) prescribed and monitored by health professionals; it suppresses virus and supports health but does not cure HIV. Give a safe management measure without stigma or unsupervised medicine advice.",
    "HIV can damage CD4 T cells and weaken immune defences, increasing risk of active TB and other opportunistic infections; TB is a separate disease.",
    "Social impacts may include stigma/discrimination or family-care strain; economic impacts may include lost income/workforce effects or treatment/support costs. Give two of each without stereotyping people living with HIV.",
  ],
  [
    "Homeostasis maintains internal conditions within limits suitable for body cells. It supports enzyme function and normal body processes; state both.",
    "Homeothermy is maintaining a relatively stable internal body temperature; the hypothalamus coordinates temperature regulation, with effectors such as sweat glands and skin blood vessels.",
    "Poor blood-glucose control can cause excessive thirst/urination, fatigue, blurred vision, dehydration, recurrent infections, poor wound healing, and long-term vessel/nerve/kidney/eye damage. Give five valid problems; don't diagnose from one symptom.",
    "After a carbohydrate meal, glucose rises and pancreatic beta cells release insulin; cells take up glucose and liver/muscle store glycogen, reducing glucose. As levels fall, glucagon promotes liver glycogen breakdown and glucose release. Explain negative feedback and the roles of both hormones; individual diabetes care requires clinical guidance.",
  ],
  [
    "The most energy is generally at the beginning/producer level of a food chain, because energy is lost between trophic levels.",
    "Photosynthesis occurs in producers (plants/algae), at the beginning of the chain.",
    "Water weed → tadpole → small fish → big fish. Arrows point from food to consumer.",
    "Weedicide can accumulate in organisms and become more concentrated at higher trophic levels (biomagnification) when it is persistent and not readily broken down; small amounts in producers pass to herbivores and then predators. Explain concentration change across each chain element, not simply ‘more organisms’ or bioaccumulation in one organism only.",
    "Seaweeds/algae are producers and habitats/food sources; removing them can deprive grazers and higher consumers of food/shelter. However, not all seaweed harms coral: effects depend on species, location and ecological balance. Explain a plausible food-web/habitat chain without claiming all sea life disappears inevitably.",
    "Fertiliser, manure, pesticides and eroded soil can run into rivers; nutrients cause algal growth and decomposition consumes oxygen, while pesticides/sediment can harm organisms. This can reduce dissolved oxygen and disrupt the river food web. Explain one coherent pathway.",
  ],
  [
    "Sterilization destroys/removes all forms of microbial life, including spores, from an object/material.",
    "Canning heats sealed tuna sufficiently to destroy pathogens and spoilage microbes/spores, then the sealed container prevents recontamination. It must use validated time/temperature processing; home canning fish without tested pressure-canning procedures is unsafe.",
    "Pasteurization or UHT treatment uses heat to preserve milk; accept one valid process other than canning.",
    "An antibiotic is a medicine that kills bacteria or inhibits their growth; it does not treat a common cold caused by viruses.",
    "Examples include amoxicillin or penicillin, but they should only be used when prescribed/indicated. Name one antibiotic.",
    "Antibiotics can disrupt normal gut bacteria, causing diarrhoea or other side effects and potentially allowing resistant organisms to spread. The effect varies; not every antibiotic causes lasting damage.",
    "A clinician determines whether antibiotics are appropriate, selects the medicine/duration and checks allergies, interactions and resistance. Using antibiotics without advice can cause harm, fail to treat a virus and contribute to antimicrobial resistance. Do not advise stopping/starting a prescription without professional guidance.",
    "Leptospirosis is caused by Leptospira bacteria; infected mammals such as rats can be reservoirs and shed bacteria in urine; people are infected through contact with urine-contaminated water/soil, often through cuts or mucous membranes. The source's ‘vector’ wording is inaccurate; explain the reservoir/exposure route.",
  ],
  [
    "Enamel protects the crown; dentine supports enamel and forms most of the tooth; pulp contains nerves and blood vessels; cementum covers the root and helps attach it via periodontal ligament; root anchors the tooth in the jaw. Match each label/function.",
    "Plaque bacteria metabolise fermentable sugars and produce acids. Repeated acid attacks remove minerals from enamel; continued decay can reach dentine/pulp and form a cavity. Explain the process without implying bacteria alone cause decay independently of diet, fluoride and oral care.",
    "Brush twice daily with fluoride toothpaste, clean between teeth and limit frequent sugary snacks/drinks; regular dental visits also help. Explain that fluoride strengthens enamel and cleaning removes plaque. Give two practices and reasons.",
    "Canines help tear food; molars grind/crush it. Missing these teeth makes tearing and grinding harder and may limit food choices/chewing efficiency. Adaptation and replacement options vary; avoid implying digestion stops entirely.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2008, session: "JAN", title: "January 2008 · Paper 2",
  duration: 120, totalMarks: 140, sectionRequirements: { 1: 10, 2: 2 },
  selectionInstructions: "Answer all ten questions in Section A and any two questions in Section B.",
  sectionNames: ["", "Compulsory questions", "Essay questions"],
  source: {
    filename: "CSEC Human and Social Biology P2 2008 JAN.pdf",
    uniqueQuestionPdfPages: [[3], [4], [5], [6], [7], [8, 9], [10, 11], [12], [13], [14], [15], [15], [16], [17]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    scientificReviewSources: [
      { url: "https://www.who.int/news-room/questions-and-answers/item/hiv-aids", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "10", note: "HIV transmission and effective antiretroviral treatment context." },
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/dengue-and-severe-dengue", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "5, 11", note: "Dengue virus, mosquito transmission and prevention context." },
      { url: "https://www.cdc.gov/leptospirosis/about/index.html", publisher: "Centers for Disease Control and Prevention", reviewed: "2026-11-21", appliesTo: "13(d)", note: "Leptospira exposure through infected animal urine and contaminated water/soil." },
      { url: "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "13(c)", note: "Responsible antibiotic use and antimicrobial resistance." },
    ],
    editorialNotes: [
      "Question 7 preserves the printed mitosis descriptions and the given first letter D. DNA replication is placed among the pictured steps; review guidance must distinguish replication before mitosis from the phases of mitosis itself.",
      "Question 8(b)(i) prints ‘moves into our lungs’ but offers diffusion, osmosis and active transport. Preserve the wording; review guidance must distinguish bulk ventilation into the lungs from diffusion across a gas-exchange surface.",
      "Question 13(d) uses ‘vector’ for leptospirosis. Review guidance must distinguish an infected animal reservoir and contaminated urine/water from an insect vector.",
      "Historical HIV and ecological scenarios require scientifically accurate, respectful review guidance; avoid implying that all marine algae harm coral or that untreated HIV progression is inevitable with effective treatment.",
      "SPARK-authored teaching guidance covers all 74 response parts. It is not an official CXC mark scheme; written grading remains disabled pending calibration. Figure-label answers follow the supplied crops, and health/safety feedback corrects or qualifies the historical source statements.",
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
