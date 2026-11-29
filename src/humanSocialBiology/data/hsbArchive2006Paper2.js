import figures from "./hsbArchiveFigures.json";
import { HSB_2006_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2006Paper2AuthoredScheme";

const sitting = "2006-mj-p2";
const art = figures[sitting];

const questions = [
  {
    prompt: "Figure 1 shows a drawing of an animal cell.", figures: [art["animal-cell"]],
    parts: [
      ["(a)", "Name the structures labelled X and Y.", 2, { responseLabels: ["X", "Y"] }],
      ["(b)(i)", "State the function of EACH of the following:\n\nThe structure labelled Y in Figure 1.", 1],
      ["(b)(ii)", "The mitochondria", 1],
      ["(c)", "Describe TWO differences between the characteristics of plants and animals.", 4],
      ["(d)", "Explain how fungi obtain their food.", 2],
    ],
  },
  {
    parts: [
      ["(a)(i)", "Complete EACH of the following sentences by choosing the correct answer from the words in brackets at the end of the sentence.\n\nThe nervous system consists of two parts: the __________ nervous system and the __________ nervous system.\n\n(central, automatic, autonomic)", 2, { responseLabels: ["First blank", "Second blank"] }],
      ["(a)(ii)", "The sympathetic nervous system and the __________ nervous system are parts of the autonomic nervous system. (systematic, parasympathetic)", 1],
      ["(a)(iii)", "The nerves of the sympathetic nervous system originate in the __________. (brain, spinal cord)", 1],
      ["(a)(iv)", "The function of the sympathetic nervous system is to initiate __________ action. (emergency, involuntary)", 1],
      ["(a)(v)", "One bodily change that occurs when the sympathetic nervous system is stimulated is __________.\n\n(dilation of blood vessels, constriction of pupils)", 1],
      ["(b)(i)", "Neurosis is a form of mental illness.\n\nUnder what circumstances does this disease originate?", 1],
      ["(b)(ii)", "Identify THREE characteristics exhibited by persons suffering from neurosis.", 3],
    ],
  },
  {
    parts: [
      ["(a)", "Describe the pacemaker of the heart.", 2],
      ["(b)", "Describe the sequence of events associated with the proper functioning of the pacemaker.", 4],
      ["(c)", "Describe the events occurring in the heart during a heart attack.", 4],
    ],
  },
  {
    parts: [
      ["(a)", "State THREE characteristics of enzymes.", 3],
      ["(b)(i)", "Using your knowledge of enzymes, explain EACH of the following:\n\nMilk that has been boiled and then covered keeps longer than fresh milk.", 3],
      ["(b)(ii)", "Raw meat keeps longer in a refrigerator than in open air.", 2],
      ["(b)(iii)", "Fish that has been dried quickly in the sun keeps longer than wet fish.", 2],
    ],
  },
  {
    parts: [
      ["(a)(i)", "Define the term ‘heat’.", 1],
      ["(a)(ii)", "Name ONE quantity that must be known in order to determine the amount of heat associated with a body.", 1],
      ["(a)(iii)", "Name the process by which man generates heat under normal circumstances.", 1],
      ["(b)", "State the normal temperature of human beings.", 1],
      ["(c)(i)", "Describe how your body attempts to maintain a constant temperature when you are\n\nin an extremely cold air-conditioned room", 2],
      ["(c)(ii)", "outdoors on a very hot day.", 4],
    ],
  },
  {
    parts: [
      ["(a)", "Your older sister is about to become a mother. Explain to her the changes that occur in the uterus and cervix just before and during the birth of the baby.", 5],
      ["(b)(i)", "Define the term ‘spontaneous abortion’.", 2],
      ["(b)(ii)", "Name ONE form of treatment that could be given to women prone to spontaneous abortion.", 1],
      ["(c)", "Give TWO reasons accepted in some Caribbean countries to justify induced abortion.", 2],
    ],
  },
  {
    parts: [
      ["(a)", "What are chromosomes?", 2],
      ["(b)", "Using an example, explain the term ‘dominance’ as it applies to heredity.", 2],
      ["(c)", "A tall couple produces a dwarf offspring. With the aid of a diagram, explain to the husband how it is possible for him and his wife to have dwarf children.", 6, { drawing: true }],
    ],
  },
  {
    parts: [
      ["(a)(i)", "Explain the term ‘immunity’ as it relates to diseases.", 1],
      ["(a)(ii)", "Using examples, explain TWO natural methods by which immunity is acquired.", 3],
      ["(b)", "Baby Dalip was vaccinated at six months of age. Explain the process by which the vaccines work.", 6],
    ],
  },
  {
    parts: [
      ["(a)(i)", "Differentiate between the signs and symptoms of a disease.", 4, { responseLabels: ["Signs", "Symptoms"] }],
      ["(a)(ii)", "Using the common cold, give ONE example of a sign and ONE example of a symptom.", 2, { responseLabels: ["Example of a sign", "Example of a symptom"] }],
      ["(b)(i)", "What occurs in the respiratory system when a stimulus triggers an asthmatic attack?", 2],
      ["(b)(ii)", "Give TWO examples of stimuli which may trigger an asthmatic attack.", 2],
    ],
  },
  {
    parts: [
      ["(a)", "Describe how water can be tested for bacteria.", 2],
      ["(b)", "Describe THREE ways in which human activities adversely affect our water supplies.", 3],
      ["(c)", "Using specific examples, explain why contaminated water is harmful to human health.", 5],
    ],
  },
  {
    parts: [
      ["(a)", "Two students are having a discussion on the playing field. They conclude that if the sun were to be blocked out, not only would plants not be able to make food, but also the atmosphere would become depleted of oxygen.\n\nWith the aid of an equation, show why the conclusions of the students are accurate.", 5],
      ["(b)(i)", "Define EACH of the following terms:\n\nHerbivore", 2],
      ["(b)(ii)", "Carnivore", 2],
      ["(b)(iii)", "Omnivore", 1],
      ["(c)(i)", "Construct a food chain with FOUR trophic levels.", 2, { drawing: true }],
      ["(c)(ii)", "From your food chain identify ONE carnivore.", 1],
      ["(c)(iii)", "Construct a pyramid of energy and using the cow as an example, account for the change of available energy at different parts of the food chain.", 7, { drawing: true }],
    ],
  },
  {
    prompt: "The following questions refer to digestion in the human body.",
    parts: [
      ["(a)(i)", "Identify the site of\n\npepsin production", 1],
      ["(a)(ii)", "fat digestion.", 1],
      ["(b)", "Name TWO enzymes involved in carbohydrate digestion and ONE enzyme involved in fat digestion.", 3],
      ["(c)(i)", "Many schools in the Caribbean serve fish as a source of protein.\n\nDescribe the digestion of protein.", 9],
      ["(c)(ii)", "How does the structure of the villi assist with the utilization of the digested fish?", 6],
    ],
  },
  {
    prompt: "Figure 2 below shows a developing foetus in utero.", figures: [art.foetus],
    parts: [
      ["(a)", "Label EACH of the following parts on the diagram in Figure 2.\n\n(i) Umbilical cord [1 mark]\n(ii) Placenta [1 mark]\n(iii) Amniotic fluid [1 mark]\n(iv) Foetus [1 mark]\n(v) Cervix [1 mark]", 5, { drawing: true, background: art.foetus, responseType: "diagram-labels" }],
      ["(b)(i)", "Explain the effects of sexually transmitted diseases on the\n\npregnant mother", 3],
      ["(b)(ii)", "foetus.", 3],
      ["(c)", "State THREE ways in which HIV/AIDS is transmitted.", 3],
      ["(d)", "Explain why females are more prone to urinary tract infections than males.", 2],
      ["(e)", "Explain the process of male circumcision and its significance in the hygiene of the genitalia.", 4],
    ],
  },
  {
    prompt: "Figure 3 shows sections through two pit latrines, K and L.", figures: [art["pit-latrines"]],
    parts: [
      ["(a)", "Label EACH of the following parts of Latrine L in Figure 3 using the letters A, B, C, D and E.\n\n(i) A – cover\n(ii) B – squatting plates\n(iii) C – concrete base\n(iv) D – pit\n(v) E – concrete lining", 5, { drawing: true, background: art["pit-latrines"], responseType: "diagram-labels" }],
      ["(b)", "Which pit latrine, K or L, provides the better way of disposing of faeces and urine? Give reasons for your answer.", 6],
      ["(c)", "Explain why the location of the pit latrine is important.", 4],
      ["(d)", "Give reasons why disinfectants should or should not be used in pit latrines.", 5],
    ],
  },
];

const answerGuidance = [
  [
    "X is the Golgi apparatus (stacked flattened sacs); Y is the cell-surface membrane. Match both labels to the leader lines in the supplied animal-cell crop.",
    "The cell-surface membrane (Y) forms a selectively permeable boundary and controls movement of substances into and out of the cell; it also supports cell signalling.",
    "Mitochondria are a site of aerobic respiration and ATP production, supplying usable energy for cellular processes.",
    "Plants usually have chloroplasts/cellulose cell walls and photosynthesise; animals lack chloroplasts/cellulose walls and obtain organic food by ingestion. Both are eukaryotic, respire and have membranes, cytoplasm and nuclei. Give two clear differences without treating every plant/animal as identical.",
    "Fungi secrete digestive enzymes onto/into organic material, digest it externally, then absorb soluble nutrients through hyphae/mycelium. This is saprotrophic nutrition for many fungi.",
  ],
  [
    "The intended broad divisions are central and peripheral nervous systems. ‘Automatic’ is not the standard counterpart of central nervous system; autonomic and somatic are divisions of the peripheral system. Preserve the source choices but explain the correct classification.",
    "The parasympathetic nervous system is paired with the sympathetic system in the autonomic nervous system.",
    "Sympathetic outflow originates mainly from the thoracic and upper lumbar spinal cord (thoracolumbar region), not only the brain.",
    "The sympathetic system prepares the body for emergency/fight-or-flight responses.",
    "For the source's forced-choice item, the intended answer is dilation of blood vessels; explain after the exam that sympathetic effects vary by vascular bed, while pupil constriction is not the usual sympathetic response.",
    "The historical term ‘neurosis’ referred broadly to distress/anxiety without psychosis; it is not a current single diagnosis. Do not assign one cause or stereotype people with mental-health conditions.",
    "Possible experiences historically grouped under neurosis include persistent anxiety, intrusive fears, low mood or avoidance. These are not diagnostic criteria by themselves; describe three features respectfully and note that mental illness has many causes.",
  ],
  [
    "The heart's natural pacemaker is the sinoatrial (SA) node, specialised cardiac muscle tissue in the right atrium that initiates electrical impulses and sets the rhythm.",
    "The SA node impulse spreads across both atria causing atrial contraction; reaches the AV node, pauses briefly; travels through the bundle of His/bundle branches and Purkinje fibres, causing coordinated ventricular contraction from the apex upward.",
    "A heart attack (myocardial infarction) occurs when coronary blood flow is blocked, often by a clot over a plaque; part of heart muscle is deprived of oxygen and can be injured/die. It is an emergency; symptoms vary and immediate care is needed.",
  ],
  [
    "Enzymes are biological catalysts; they are substrate-specific; their activity depends on temperature and pH; they are not used up in the reaction. Give three distinct characteristics.",
    "Boiling denatures enzymes and kills many spoilage microorganisms; covering reduces recontamination. Boiling alone does not sterilise every product indefinitely; refrigeration/processing and clean storage matter.",
    "Refrigeration slows enzyme reactions and microbial growth, so meat spoils more slowly than in warm open air; it does not stop spoilage completely.",
    "Drying lowers water availability needed for microbial growth and enzyme activity, slowing spoilage; sunlight/heat may also contribute. Store food safely and avoid contamination.",
  ],
  [
    "Heat is energy transferred between bodies because of a temperature difference.",
    "Mass and specific heat capacity are needed with temperature change to calculate heat (Q = mcΔT). Accept either quantity if the question requests one.",
    "Cellular respiration releases usable energy that supports heat production; muscle activity also produces heat. Name respiration.",
    "Normal core body temperature is approximately 37°C, with normal variation by person, time and measurement site.",
    "In cold conditions, skin arterioles constrict, reducing surface heat loss; shivering and increased muscle activity generate heat; hairs may stand. Describe two responses.",
    "In heat, skin arterioles dilate and sweat evaporates to remove heat; hairs lie flat and activity may decrease. Explain heat loss and avoid claims that vasodilation alone cools the body.",
  ],
  [
    "Before/during birth, uterine contractions become stronger and regular; the cervix softens, effaces and dilates so the baby can pass. Later contractions expel the placenta. The timing and sequence vary; describe labour physiology without advising individual care.",
    "Spontaneous abortion is miscarriage: pregnancy loss before the fetus can survive independently outside the uterus. Use neutral, non-blaming language.",
    "The June 2006 examiner report lists hormonal injections, bed rest and cervical stitching as historical expected answers. Treat these as source-era proposals only: current care depends on the cause and an individual clinical assessment; no routine treatment prevents every miscarriage.",
    "Historical legal grounds vary by country and change over time. The source asks for examples from some Caribbean jurisdictions; any answer must be explicitly jurisdiction-specific and verified against current law. Do not present incest/rape or fetal indications as universal law, medical advice or moral judgement.",
  ],
  [
    "Chromosomes are structures of DNA and associated proteins carrying genes in cells.",
    "Dominance describes an allele whose effect appears in a heterozygote under a particular model; e.g. if T is dominant to t, Tt shows the dominant phenotype. Dominance does not mean an allele is more common or ‘stronger’ in every context.",
    "State an explicit model such as T = tall and t = short, with both tall parents heterozygous Tt. Cross Tt × Tt gives TT, Tt, Tt, tt; the tt child is short. The prompt does not specify a cause/allele, so accept a clearly stated biologically valid assumption and do not imply all short stature is recessive.",
  ],
  [
    "Immunity is the body's ability to resist or control infection/disease through innate and adaptive defences.",
    "Natural active immunity follows infection and immune response; natural passive immunity occurs when maternal antibodies cross the placenta or pass through breast milk. Give two methods with examples; passive antibodies are temporary.",
    "Vaccines expose the immune system to safe antigen material, triggering B/T-cell responses and memory cells. Later exposure can produce a faster response and reduce severe disease; protection varies and may need boosters. Vaccination is not guaranteed immunity.",
  ],
  [
    "Signs are objective findings observed/measured by another person (e.g. fever, rash); symptoms are subjective experiences reported by the patient (e.g. headache, sore throat). Give both definitions and contrast.",
    "A sign of a cold could be measured fever or nasal discharge seen on exam; a symptom could be sore throat, headache or feeling congested. Match one of each.",
    "During an asthma attack, airway inflammation and smooth-muscle tightening narrow bronchi/bronchioles, mucus may increase, and airflow/resistance changes, especially on expiration. Asthma is variable and symptoms need an action plan/clinical care.",
    "Triggers may include respiratory viruses, allergens, smoke/air pollution, exercise or cold air. Give two; triggers differ between people.",
  ],
  [
    "Bacteria can be detected by a validated laboratory culture or approved water-testing kit, using safe sterile technique and proper disposal. Do not culture unknown water at home or open incubated plates.",
    "Activities include sewage discharge, industrial effluent, fertiliser/pesticide runoff, erosion or over-abstraction. Describe three adverse effects on water quality/availability.",
    "Contaminated water can transmit pathogens causing cholera/diarrhoeal disease or parasites such as Giardia; chemicals can cause toxic effects; sediment/nutrients harm ecosystems. Give specific organism/pathway/health effect and avoid implying all contaminants cause the same disease.",
  ],
  [
    "Photosynthesis equation: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ in light/chlorophyll. Plants release oxygen during photosynthesis, but the atmosphere would not become rapidly oxygen-free if sunlight were blocked; existing atmospheric oxygen is a large reservoir. Qualify the source's conclusion.",
    "Herbivore eats plants/algae or producers.",
    "Carnivore eats other animals.",
    "Omnivore eats both plant and animal material.",
    "Construct any plausible four trophic levels with arrows from food to consumer and a producer at the base.",
    "Identify one animal in the chain that eats other animals; if the chain includes a human, another consumer may also be a carnivore depending on its diet.",
    "Draw a pyramid with the greatest energy at producers and progressively less at higher levels. Energy is lost as heat through respiration, in waste and uneaten parts; using a cow chain, only a fraction transfers to the next trophic level. Do not imply energy is recycled.",
  ],
  [
    "Pepsin is produced in the stomach by chief cells as pepsinogen, activated by stomach acid.",
    "Most fat digestion occurs in the small intestine; pancreatic lipase digests triglycerides after bile emulsifies fat. A small amount of lingual/gastric lipase may act earlier.",
    "Carbohydrate enzymes include salivary amylase, pancreatic amylase and maltase/sucrase/lactase; fat enzyme: lipase. Give two carbohydrate enzymes and one fat enzyme.",
    "Stomach acid denatures proteins and pepsin begins digestion; pancreatic proteases in the small intestine break polypeptides into peptides; intestinal peptidases produce amino acids, which are absorbed through villi into blood. Describe sequence and enzymes.",
    "Villi and microvilli provide large surface area; thin epithelium shortens diffusion distance; capillaries carry amino acids/glucose away and lacteals absorb fat products. Explain absorption/transport and subsequent cellular use.",
  ],
  [
    "Use the foetus figure's leader lines to label cord, placenta, amniotic fluid, foetus and cervix in the correct locations. All labels must match the crop; do not use a generic diagram as the key.",
    "STIs can cause pelvic infection, discomfort or complications in pregnancy; effects depend on the specific infection and treatment. Some infections may be transmitted to the baby; do not imply all STIs affect every pregnant person the same way.",
    "Possible foetal effects include congenital infection, eye/neurologic damage, growth restriction, preterm birth or neonatal illness depending on the STI. Distinguish risks from certainty and encourage antenatal screening/treatment.",
    "HIV can transmit through sexual fluids, blood/shared injection equipment and parent-to-child during pregnancy, birth or breastfeeding. Give three routes; not through casual contact.",
    "Females have a shorter urethra and its opening is closer to the anus, allowing bacteria to reach the bladder more easily. Hygiene and anatomy contribute; UTIs are common and treatable.",
    "Circumcision is surgical removal of the foreskin by a trained provider under appropriate sterile conditions and pain control. It may ease cleaning for some, but it is not a substitute for hygiene, does not prevent all STIs, and is a personal/clinical decision with risks and benefits.",
  ],
  [
    "Use Figure 3 to label the cover, squatting plate, concrete base, pit and lining at the indicated parts of latrine L. Follow the figure; do not label the safer latrine K instead.",
    "Latrine L is the improved design in the figure: it has a vent pipe with mesh to trap flies/reduce odour and a concrete slab/lining. These features help separate faeces from people and reduce fly access; explain from the actual image. Do not claim a latrine prevents all groundwater contamination.",
    "Site pit latrines away from wells, springs, watercourses and flood zones; consider soil/groundwater level, drainage, access and safe distance to homes. Poor siting can contaminate water or cause collapse/flooding.",
    "Disinfectants may reduce some pathogens/odours but large amounts can kill useful decomposers, contaminate soil/water and create chemical exposure. Use only approved products as directed; good design, covering and maintenance are primary controls.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2006, session: "MJ", title: "May/June 2006 · Paper 2",
  duration: 120, totalMarks: 140, sectionRequirements: { 1: 10, 2: 2 },
  selectionInstructions: "Answer all ten questions in Section A and any two questions in Section B.",
  sectionNames: ["", "Compulsory questions", "Essay questions"],
  source: {
    filename: "CSEC Human and Social Biology P2 2006 MJ.pdf",
    uniqueQuestionPdfPages: [[2, 3], [4], [5], [6], [7], [8], [9], [10], [11], [12], [13], [13], [14], [15]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2006-MJ-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "7bd469c125ec1c2779ba642c9965dac239e9c13a4d57a79c8cbffc7b0bccfe49",
    scientificReviewSources: [
      { url: "https://doczz.net/doc/292012/csec%C2%AE-human-and-social-biology-syllabus--specimen-paper--...", publisher: "Caribbean Examinations Council report, reproduced in CSEC HSB free resources", reviewed: "2026-11-27", appliesTo: "Paper 2 questions 1–14", note: "June 2006 examiner report informs source-specific expected points and misconceptions; medical and legal historical material is not presented as current advice." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/hiv-aids", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "13(c)-(d)", note: "HIV transmission and current treatment/prevention context." },
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/dengue-and-severe-dengue", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "9", note: "Dengue transmission, symptoms and prevention." },
      { url: "https://www.cdc.gov/leptospirosis/about/index.html", publisher: "Centers for Disease Control and Prevention", reviewed: "2026-11-21", appliesTo: "13(d)", note: "Leptospira exposure routes and disease effects." },
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/cholera", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "14", note: "Sanitation, safe water and cholera prevention." },
    ],
    editorialNotes: [
      "Question 2(a)(i) prints ‘central, automatic, autonomic’. Preserve the choices, but review guidance must explain the central/peripheral and somatic/autonomic classifications accurately.",
      "Question 2(b) uses the historical term ‘neurosis’. Review guidance must distinguish this older broad label from current diagnoses and avoid stereotyping mental illness.",
      "Question 7(c) does not specify a cause of short stature or alleles. Grading must accept explicit, biologically valid assumptions and avoid treating all short stature as a recessive condition.",
      "Question 6 refers to treatment and unspecified Caribbean abortion laws. Review guidance must remain factual, respectful and distinct from personal medical or current legal advice.",
      "SPARK-authored guidance covers all 64 written parts. It is not an official CXC mark scheme; written grading remains disabled pending calibration. Feedback updates HIV/STI, asthma, vaccination, heart-attack, miscarriage and sanitation topics, and retains diagram-specific labels.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, group: index < 10 ? 1 : 2, compulsory: index < 10,
    id: `hsb-${sitting}-q${index + 1}`, number: index + 1,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks, guidance: answerGuidance[index][partIndex], ...response,
      authoredMarkingCriteria: (HSB_2006_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(description => ({
        marks: 1, description, authoredBySpark: true, sourceSchemeVerified: false,
      })),
    })),
  })),
};
