import figures from "./hsbArchiveFigures.json";

const sitting = "2011-jan-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)(i)", "Infectious diseases are caused by pathogens. Name the type of organism that causes EACH of the following diseases:\n\n(i) Typhoid", 1],
    ["(a)(ii)", "Dengue", 1],
    ["(a)(iii)", "Tuberculosis", 1],
    ["(b)", "Identify TWO differences between bacteria and viruses.", 2],
    ["(c)", "Suggest ONE reason why a bacterium may be considered a plant cell.", 1],
    ["(d)", "A river has overflowed its banks and the drinking water supply in the area has been contaminated. The Ministry of Health has placed posters in the area outlining the signs/symptoms of cholera, and measures to control its spread. Suggest TWO signs/symptoms, and TWO control measures which may be on the poster.", 4, { responseLabels: ["Signs/symptoms", "Control"] }],
  ] },
  { parts: [
    ["(a)", "Complete the statement below by choosing the correct word from the list provided in brackets.\n\n(motor, sensory, central, spinal, peripheral)\n\nThe nervous system, consisting of the brain and spinal cord, is known as the __________ nervous system, while the __________ nervous system is made up of the paired cranial nerves and the __________ nerves.", 3, { responseLabels: ["First blank", "Second blank", "Third blank"] }],
    ["(b)", "Melissa and her parents are involved in a vehicular accident. Upon recovery, Melissa is having difficulty remembering things, while her father is unable to maintain his balance. Suggest the region of the brain that may have been damaged for:\n\n(i) Melissa\n(ii) Melissa’s father", 2, { responseLabels: ["(i) Melissa", "(ii) Melissa’s father"] }],
    ["(c)", "The doctor suspects that Melissa’s hypothalmus may also have been affected. Figure 1 shows a drawing of the human brain.\n\n(i) Write X on Figure 1 to show the hypothalmus.\n\n(ii) Suggest ONE way Melissa’s bodily functions may be affected by a malfunctioning hypothalmus.", 2, { drawing: true, background: art.brain, drawingLabel: "Brain annotation area for Question 2", drawingInstructions: "Mark X on the diagram. You may describe its position in the answer box. Also answer part (ii).", responseLabels: ["(i) Position of X", "(ii) Effect on bodily functions"] }],
    ["(d)(i)", "Paul and Paula are eight-year-old twins. Paul’s thyroid gland is not producing sufficient thyroxine.\n\nSuggest how Paul’s thyroid gland would make his physical and mental development different from Paula’s.", 2, { responseLabels: ["Physical", "Mental"] }],
    ["(d)(ii)", "Identify ONE effect of an overactive thyroid gland on a human adult.", 1],
  ] },
  { parts: [
    ["(a)", "State TWO functions of blood in the human body.", 2],
    ["(b)", "Name the pigment that gives red blood cells their colour.", 1],
    ["(c)(i)", "On a site visit to a hospital, Dana views some blood slides under a microscope and observes some differences in the blood cells. Suggest TWO differences Dana may have observed between the red blood cells and white blood cells.", 2],
    ["(c)(ii)", "Dana also sees platelets in the blood sample. Identify ONE feature of the platelets which may have assisted her in identifying the platelets.", 1],
    ["(c)(iii)", "What role do the platelets play in the human body?", 1],
    ["(d)(i)", "Explain what is meant by ‘atherosclerosis’.", 2],
    ["(d)(ii)", "Suggest ONE way an individual may prevent atherosclerosis.", 1],
  ] },
  { prompt: "Breathing is the movement of air in and out of the lungs.", parts: [
    ["(a)", "Identify the structures labelled A, B and C in Figure 2. Write your answers in the spaces provided in Figure 2.", 3, { figures: [art.alveoli], responseLabels: ["A", "B", "C"] }],
    ["(b)(i)", "Ian got into difficulties while sea-bathing, causing the lifeguard to employ mouth-to-mouth resuscitation to revive him.\n\nExplain why the lifeguard performed EACH of the following actions during mouth-to-mouth resuscitation:\n\na) Pressed Ian’s head back, and his lower jaw upward\nb) Pressed down on Ian’s chest", 2, { responseLabels: ["a) Head and jaw", "b) Chest"] }],
    ["(b)(ii)", "The air blown into Ian’s lungs contains 4% – 6% carbon dioxide. Suggest which part of the brain the carbon dioxide stimulates to cause breathing to restart.", 1],
    ["(c)(i)", "Some acute respiratory infections, like influenza, occur when we breathe in pathogens.\n\nName the type of organism that causes influenza.", 1],
    ["(c)(ii)", "Suggest how the organism named in (c)(i) is spread.", 1],
    ["(c)(iii)", "Identify TWO signs/symptoms of the flu.", 2],
  ] },
  { prompt: "The bulk of our food consists of the nutrients, carbohydrates, fats and proteins. We require vitamins and minerals in very small quantities.", parts: [
    ["(a)", "State ONE function of EACH of the following nutrients in the human body.\n\n(i) Carbohydrates\n(ii) Fats\n(iii) Proteins", 3, { responseLabels: ["(i) Carbohydrates", "(ii) Fats", "(iii) Proteins"] }],
    ["(b)(i)", "Stella’s lunch consists of chicken, baked potato, lettuce, milk and a slice of mango. David eats a chicken leg and two slices of bread, with a soda and a slice of cake.\n\nExplain what is meant by a ‘balanced diet’.", 2],
    ["(b)(ii)", "Which of the two lunches, Stella’s or David’s, is balanced? Explain your answer.", 3],
    ["(c)(i)", "The teeth of your six-month-old baby sister are now beginning to grow.\n\nWhich mineral is particularly important for the growth of her teeth?", 1],
    ["(c)(ii)", "Suggest ONE vegetable which may be a source of the mineral named in (c)(i) above.", 1],
  ] },
  { parts: [
    ["(a)", "Name the organ that produces oestrogen.", 1],
    ["(b)", "State TWO functions of oestrogen in the human female.", 2],
    ["(c)", "The birth process involves three stages, illustrated in Figure 3.\n\nOutline what occurs in EACH of the three stages in Figure 3.", 5, { figures: [art["birth-stages"]], responseLabels: ["Stage I", "Stage II", "Stage III"] }],
    ["(d)(i)", "A newborn baby shows severe growth deficiencies, believed to be caused by the mother’s alcohol consumption during pregnancy.\n\nSuggest the name of the disease with which the baby is born.", 1],
    ["(d)(ii)", "Name ONE other drug that could cause babies to be underweight at birth.", 1],
  ] },
  { parts: [
    ["(a)(i)", "What is meant by EACH of the following terms?\n\n(i) Chromosome", 1],
    ["(a)(ii)", "Heterozygous", 1],
    ["(b)", "State the number of chromosomes that are found in muscle cells of humans.", 1],
    ["(c)(i)", "Figure 4 shows the inheritance of height in humans. C represents the gene for tallness; c represents the gene for dwarfism.\n\nOn Figure 4, write the genotypes for the F₁ generation.", 4, { figures: [art["height-cross"]], responseLabels: ["Nadia", "Nigel", "Nisha", "Nick"] }],
    ["(c)(ii)", "Name the child who is homozygous dominant.", 1],
    ["(c)(iii)", "Name ONE child who is short and ONE child who is tall.", 2, { responseLabels: ["Short", "Tall"] }],
  ] },
  { parts: [
    ["(a)(i)", "What is meant by the term ‘vector’?", 2],
    ["(a)(ii)", "Name ONE vector found in the Caribbean region.", 1],
    ["(b)(i)", "An outbreak of leptospirosis has occured in your community.\n\nOutline TWO measures which the community can undertake to control the further spread of the disease.", 2],
    ["(b)(ii)", "Suggest ONE method of treatment for a person infected with leptospirosis.", 1],
    ["(c)(i)", "A major disease affecting Caribbean populations is AIDS.\n\nGregory discovers that he is losing weight rapidly. How can he confirm whether or not he has AIDS?", 1],
    ["(c)(ii)", "Identify ONE OTHER sign/symptom of AIDS.", 1],
    ["(c)(iii)", "Suggest TWO means by which the virus that causes AIDS is spread.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Instruments in a hospital must be sterilized before use.\n\nWhat is meant by the term ‘sterilization’?", 1],
    ["(a)(ii)", "Name TWO methods of sterilizing food or other materials.", 2],
    ["(b)(i)", "After Hurricane Dean, the citizens of Jamaica were advised to add a small amount of chlorine bleach to their drinking water.\n\nSuggest the effect of chlorine bleach on the drinking water.", 1],
    ["(b)(ii)", "Explain the function of chlorination in large-scale water purification.", 2],
    ["(c)(i)", "When Johnny steps on a rusty nail, the nurse gives him a tetanus injection, which provides him with artificial passive immunity.\n\nExplain how artificial passive immunity protects Johnny.", 2],
    ["(c)(ii)", "Outline TWO differences between artificial passive immunity and artificial active immunity.", 2],
  ] },
  { parts: [
    ["(a)", "List THREE structures common to plant and animal cells.", 3],
    ["(b)(i)", "Figure 5 is a simplified illustration of osmosis.\n\nUsing ONE arrow, show on Figure 5 the movement of molecules.", 1, { drawing: true, background: art.osmosis, drawingLabel: "Osmosis arrow drawing area for Question 10", drawingInstructions: "Draw one arrow on the diagram. You may also describe its direction below." }],
    ["(b)(ii)", "Which part of the container, A or B, has the greater concentration of water molecules?", 1],
    ["(b)(iii)", "Explain the process of osmosis, using the illustration in Figure 5.", 3],
    ["(c)(i)", "During breathing, oxygen and carbon dioxide pass across the alveoli.\n\nName the process by which oxygen and carbon dioxide move across the alveoli.", 1],
    ["(c)(ii)", "Identify ONE way in which osmosis differs from the process named in (c)(i) above.", 1],
  ] },
  { parts: [
    ["(a)", "(i) Explain what is ‘diabetes mellitus’.\n\n(ii) Name the TWO types of diabetes mellitus.\n\n(iii) Name the hormone which, when deficient, causes diabetes mellitus.", 5, { responseLabels: ["(i) Definition", "(ii) Types", "(iii) Hormone"] }],
    ["(b)", "Figure 6 shows the relationship between obesity and diabetes mellitus in Caribbean people from 1980 to 2005.\n\n(i) Approximately what percentage of the population was diagnosed with diabetes mellitus in 2005?\n\n(ii) Approximately what percentage of the population was considered obese in 2005?\n\n(iii) By approximately how much had diabetes mellitus increased from 1980 to 2005?\n\n(iv) Compare the trends in diabetes mellitus and obesity between 1980 and 2005.", 6, { figures: [art["diabetes-obesity"]], responseLabels: ["(i) Diabetes in 2005", "(ii) Obesity in 2005", "(iii) Increase", "(iv) Trends"] }],
    ["(c)", "(i) Suggest FOUR factors which may have contributed to obesity becoming a problem in the Caribbean.\n\n(ii) Recommend TWO lifestyle changes in managing obesity.", 6, { responseLabels: ["(i) Factors", "(ii) Lifestyle changes"] }],
    ["(d)", "Explain how obesity may affect blood pressure.", 3],
  ] },
  { parts: [
    ["(a)", "(i) Describe how a landfill is made.\n\n(ii) Sorting is one activity that is performed in treating with solid waste at a landfill. Name TWO other activities.", 5, { responseLabels: ["(i) Landfill construction", "(ii) Activities"] }],
    ["(b)", "Community Y has an effective solid waste management programme. Labelled bins are provided for the collection of household refuse, glass, wood and metal products. Community Y also uses methods of incineration, recycling, and composting to manage its solid waste.\n\n(i) Explain the processes of incineration, recycling and composting.\n\n(ii) Suggest ONE advantage of using EACH of the processes in (b)(i) above.", 9, { responseLabels: ["Incineration — process and advantage", "Recycling — process and advantage", "Composting — process and advantage"] }],
    ["(c)", "Community Y is concerned about pollution. Explain how Community Y can prevent water pollution. Your answer should include THREE methods.", 6],
  ] },
  { parts: [
    ["(a)", "The kidney plays an important role in excretion. Figure 7 shows the structure of a nephron in the kidney.\n\n(i) Identify the parts labelled A, B and C in Figure 7.\n\n(ii) State the function of EACH of the parts labelled A and B in Figure 7.", 5, { figures: [art.nephron], responseLabels: ["(i) A", "(i) B", "(i) C", "(ii) Function of A", "(ii) Function of B"] }],
    ["(b)", "Explain how urine is formed. In your answer, explain how the processes of ultrafiltration and selective reabsorption are utilized.", 8],
    ["(c)", "Roger is an excessive consumer of alcohol and this has affected his liver.\n\n(i) Suggest TWO functions of the liver that would be impaired as a result of this disease.\n\n(ii) Roger has begun to experience some tremors. Identify THREE OTHER physiological effects of alcoholism that Roger might experience.\n\n(iii) Suggest TWO social effects that could arise as a result of alcoholism.", 7, { responseLabels: ["(i) Liver functions", "(ii) Physiological effects", "(iii) Social effects"] }],
  ] },
  { parts: [
    ["(a)", "(i) State what is meant by the term ‘hormones’.\n\n(ii) State ONE function of EACH of the following hormones:\na) Adrenaline\nb) Glucagon\n\n(iii) Name the gland that produces adrenaline.", 5, { responseLabels: ["(i) Hormones", "(ii) a) Adrenaline", "(ii) b) Glucagon", "(iii) Gland"] }],
    ["(b)", "Humans reproduce sexually while some organisms like the amoeba reproduce asexually.\n\n(i) Your friend, Reeza, believes that the major disadvantage of sexual reproduction in humans is the time and energy it takes to find a mate. Convince Reeza of the advantages of sexual reproduction over asexual reproduction. Your answer should include a definition and TWO advantages of sexual reproduction.\n\n(ii) With the aid of the diagram in Figure 8, describe how semen is produced.", 9, { figures: [art["male-reproductive-system"]], responseLabels: ["(i) Definition and advantages", "(ii) Production of semen"] }],
    ["(c)", "Pregnancy among teenage girls is on the increase.\n\n(i) Explain TWO disadvantages of very young teenage girls becoming pregnant.\n\n(ii) Sometimes spontaneous abortion occurs during pregnancy. Explain what is meant by ‘spontaneous abortion’.", 6, { responseLabels: ["(i) Disadvantages", "(ii) Definition"] }],
  ] },
];

const answerGuidance = [
  [
    "Typhoid is caused by a bacterium (Salmonella enterica serovar Typhi).",
    "Dengue is caused by a virus.",
    "Tuberculosis is caused by a bacterium (Mycobacterium tuberculosis).",
    "Bacteria are cells with cytoplasm, a cell membrane, ribosomes and usually a cell wall; viruses are acellular particles with genetic material in a protein coat and reproduce only inside host cells. Accept two clear contrasts.",
    "The intended school-level similarity is that many bacteria have a cell wall. Bacteria are prokaryotes, not plant cells: they lack a nucleus and chloroplasts, and their wall is not cellulose.",
    "Accept two cholera signs such as profuse watery diarrhoea, vomiting or dehydration, and two controls such as safe treated/boiled water, handwashing with soap, sanitation, safe food handling or prompt oral rehydration and medical care. Cholera is acquired mainly through contaminated food or water.",
  ],
  [
    "The brain and spinal cord form the central nervous system; cranial nerves and spinal nerves are part of the peripheral nervous system. The intended blanks are central, peripheral, spinal.",
    "Melissa's memory difficulty suggests damage to the cerebrum; her father's balance difficulty suggests the cerebellum.",
    "Place X on the hypothalamus, beneath the thalamus and just above the pituitary at the brain's base. A malfunction can disturb temperature regulation, thirst, hunger, sleep or pituitary/endocrine control; accept one explained effect.",
    "Insufficient thyroxine in childhood can slow physical growth and normal development. Accept a cautious comparison such as slower growth/short stature; do not imply that one symptom alone predicts an individual's outcome.",
    "An overactive thyroid may cause an increased metabolic rate, weight loss, heat intolerance, sweating, tremor, anxiety or rapid heartbeat. Accept one plausible effect.",
  ],
  [
    "Any two: transport oxygen, carbon dioxide, nutrients, hormones or wastes; defend against pathogens; regulate body temperature; or help clot wounds.",
    "Haemoglobin is the red pigment in red blood cells.",
    "Red cells are biconcave and lack a nucleus when mature; white cells have a nucleus, vary in shape and can engulf pathogens. Give two observable differences.",
    "Platelets are small cell fragments without a nucleus; accept their irregular shape or much smaller size than blood cells.",
    "Platelets help form a plug and initiate blood clotting to reduce blood loss.",
    "Atherosclerosis is buildup of fatty plaques in artery walls, narrowing and stiffening arteries and reducing blood flow.",
    "Reduce risk through not smoking, regular activity, a balanced diet lower in excess saturated/trans fat and salt, and managing blood pressure/lipids with clinical care. Accept one appropriate measure.",
  ],
  [
    "On the supplied figure, A points to the bronchiole, B to the alveolar duct, and C to an alveolus (air sac). The capillaries are already labelled on the source image.",
    "Head tilt and chin lift help open the airway by moving the tongue away from the back of the throat. In a real emergency, follow current local first-aid guidance and use trained emergency support.",
    "The respiratory centres in the medulla oblongata respond to rising carbon dioxide / falling pH and help regulate breathing. Carbon dioxide is not deliberately used as a resuscitation treatment.",
    "Influenza is caused by a virus.",
    "Influenza spreads mainly through respiratory particles from an infected person and through contaminated hands/surfaces followed by touching the face. Accept a valid route.",
    "Accept two flu symptoms such as fever, cough, sore throat, runny nose, muscle aches, headache or fatigue. Symptoms alone do not confirm influenza.",
  ],
  [
    "Carbohydrates provide energy; fats store energy, insulate and form cell membranes; proteins support growth and tissue repair and form enzymes. One suitable function for each earns credit.",
    "A balanced diet supplies energy and all essential nutrients in appropriate proportions for that person's needs; it includes varied foods and is not defined only by the number of food types.",
    "Stella's meal is the more balanced of the two as described because it includes protein, starchy carbohydrate, vegetables/fruit and milk. Explain with components; accept a reasoned answer that notes portion sizes and preparation are not supplied.",
    "Calcium is needed for normal tooth and bone mineralisation. Vitamin D supports calcium absorption, but the question asks for a mineral.",
    "Examples include callaloo and other dark leafy greens, pak choi, kale, broccoli or beans. Accept a locally appropriate calcium-containing vegetable.",
  ],
  [
    "The ovaries produce oestrogen.",
    "Oestrogen contributes to female secondary sexual characteristics, growth of the uterine lining and regulation of the menstrual cycle. Give two functions.",
    "Stage I: cervix dilates as contractions begin; Stage II: contractions push the baby through the cervix and vagina; Stage III: placenta is delivered. Match the three stages shown and allow equivalent descriptions.",
    "The historical description points to fetal alcohol spectrum disorder (FASD), which can result from prenatal alcohol exposure; avoid treating it as a single predictable presentation or diagnosing a baby from the prompt.",
    "Smoking/nicotine is an example associated with low birth weight; accept another drug only if the effect is accurately explained. Avoid implying that all medicines are harmful: pregnancy medication decisions need professional advice.",
  ],
  [
    "A chromosome is a structure of DNA and associated proteins that carries genes.",
    "Heterozygous means having two different alleles of a gene, such as Cc.",
    "A human muscle cell normally has 46 chromosomes (23 pairs) in its nucleus.",
    "Follow the printed cross and write the two allele symbols for each of Nadia, Nigel, Nisha and Nick. Award the four labels from the supplied family/genotype diagram; use C for the dominant tall allele and c for the recessive short allele. Human height is polygenic in reality, so this is only the paper's simplified model.",
    "Identify the child whose two alleles are C (CC) in the supplied cross. Match the diagram; do not infer the child's name if the figure's cross is unclear.",
    "In the paper's simplified model, cc is short and CC/Cc are tall. Name one matching child in each category from the figure; use respectful wording about stature.",
  ],
  [
    "A vector is an organism that carries and transmits a pathogen between hosts. State that it transmits disease; it is not necessarily the pathogen itself.",
    "Examples in the Caribbean include Aedes mosquitoes (dengue/chikungunya/Zika) and Anopheles mosquitoes (malaria); accept a valid regional vector such as rodents for leptospirosis transmission context if appropriately named.",
    "Reduce exposure to urine from infected animals: control rodents humanely and safely, protect food/water, avoid wading in potentially contaminated floodwater, cover cuts, wear protective footwear/gloves, and improve drainage/sanitation. Give two feasible measures.",
    "Leptospirosis is treated with antibiotics when clinically indicated; a healthcare professional determines treatment and severity. Do not recommend self-medication.",
    "A person cannot confirm AIDS from weight loss. HIV testing through an approved test and follow-up clinical assessment establish HIV status; AIDS is an advanced clinical stage of HIV infection, not a synonym for any positive test.",
    "Historical AIDS-related symptoms include prolonged fever, recurrent infections, chronic diarrhoea or weight loss, but none alone diagnoses HIV/AIDS. Accept one and note the need for testing/assessment.",
    "HIV can be transmitted through unprotected sex, blood-to-blood exposure including shared injecting equipment, and from parent to child during pregnancy, birth or breastfeeding. Accept two; it is not spread by ordinary social contact.",
  ],
  [
    "Sterilisation destroys or removes all forms of microbial life, including resistant spores, from an object/material. Distinguish it from ordinary cleaning or disinfection.",
    "Examples include moist heat under pressure (autoclaving), dry heat, filtration for suitable heat-sensitive liquids, or irradiation. Accept two suitable methods and do not suggest household microwaving as reliable sterilisation.",
    "Chlorine disinfects water by inactivating many disease-causing microorganisms when used at an approved dose and contact time. It does not remove every chemical contaminant.",
    "In water treatment, controlled chlorination disinfects water by killing/inactivating pathogens and can leave a protective residual. It follows clarification/filtration as appropriate; dose and contact time matter.",
    "Passive immunity gives ready-made antibodies for short-term protection. Tetanus immune globulin (TIG) is passive; a tetanus toxoid vaccine stimulates the person's own immune response and is active. A vaccine is not passive immunity.",
    "Artificial passive immunity provides antibodies and acts quickly but is temporary and does not create immune memory. Artificial active immunity uses a vaccine to stimulate the person's immune response, takes time, and usually lasts longer with memory cells/boosters. Give two contrasts.",
  ],
  [
    "Common structures include cell membrane, cytoplasm, ribosomes, and genetic material/nucleus. Give three structures found in both plant and animal cells; cell wall and chloroplast are not common to both.",
    "Draw the arrow from the side with higher water potential / more dilute solution toward lower water potential / more concentrated solution through the selectively permeable membrane. Use the actual A/B concentrations shown in Figure 5.",
    "Choose the side shown in Figure 5 with the higher water concentration (more dilute solution). The supplied diagram is authoritative; if the labels or shading are visually ambiguous, accept a justified interpretation and do not mark the drawing as a unique direction.",
    "Osmosis is net movement of water molecules through a selectively permeable membrane from higher water potential to lower water potential. Relate the direction to the solutions in the figure.",
    "Diffusion is the net movement of particles from higher to lower concentration; it does not specifically require water or a selectively permeable membrane.",
    "Osmosis concerns water crossing a selectively permeable membrane; diffusion can involve many particle types and need not use such a membrane. Give one clear difference.",
  ],
  [
    "Diabetes mellitus is a condition of persistently raised blood glucose because insulin is absent, insufficient or not used effectively. The two main types are type 1 and type 2; insulin deficiency is central in type 1, while type 2 includes insulin resistance and relative deficiency. The expected hormone is insulin.",
    "For the graph part, read the approximate 2005 diabetes and obesity values from their correctly identified lines and report the graph's unit; subtract the 1980 diabetes value from its 2005 value in percentage points; then compare both series using their plotted trends. The figure is historical, not current prevalence, and does not show that obesity caused diabetes.",
    "Accept four plausible population-level contributors such as energy-dense diets, sugary drinks, low activity, transport/urban design, food access, marketing or socioeconomic conditions, plus two sustainable lifestyle changes such as enjoyable regular activity, balanced meals, water instead of sugary drinks, adequate sleep or professional support. Avoid blame, crash diets and weight stigma.",
    "Excess body fat can be associated with higher blood pressure through several interacting mechanisms. Accept a clear physiological link such as increased vascular resistance or cardiac workload, while noting that obesity does not determine an individual's blood pressure and that blood pressure has multiple causes.",
  ],
  [
    "Describe an engineered landfill: waste is placed in prepared cells or layers, compacted and covered, with suitable controls for leachate, gas, runoff and access. Also name two activities used in addition to sorting, such as compacting, covering, recycling, composting or controlled incineration; do not describe an uncontrolled dump.",
    "Explain incineration (controlled burning), recycling (reprocessing materials) and composting (decomposition of suitable organic waste), then match an advantage to each: reduced landfill volume/possible energy recovery, lower raw-material use, and useful compost/reduced organic waste. Incineration needs emission controls.",
    "Explain three water-pollution prevention methods, such as safe water and sewage treatment, preventing oils/chemicals/rubbish entering drains or rivers, maintaining septic systems, reducing farm runoff with buffer vegetation, controlling industrial discharge, or protecting watersheds.",
  ],
  [
    "On the supplied nephron figure, A is Bowman's capsule, B is the proximal convoluted tubule and C is the glomerulus. State that Bowman's capsule receives filtrate formed under pressure across the filtration barrier, while the proximal tubule selectively reabsorbs all glucose normally, much water and needed ions into nearby capillaries. Follow the leader lines, which are more specific than the figure's other labels.",
    "Ultrafiltration occurs at the glomerulus: pressure forces water and small solutes into Bowman's capsule while blood cells and most plasma proteins remain in blood. Selective reabsorption returns all glucose (normally), needed ions and much water to blood. Remaining fluid forms urine; hormones such as ADH adjust water reabsorption.",
    "For the alcohol question, give two liver functions that may be impaired (such as detoxification, glycogen storage/release, bile production or plasma-protein synthesis), three other plausible physiological effects (such as impaired coordination, memory problems, poor sleep, neuropathy or nutritional deficiency), and two possible social effects (such as relationship conflict, work/study problems, financial strain, accidents or neglected responsibilities). Avoid diagnosing Roger or stigmatizing people with alcohol-use disorder.",
  ],
  [
    "Define hormones as chemical messengers released by endocrine glands into blood and carried to target cells/organs. Give one function each for adrenaline (short-term action, e.g. increased heart rate or blood glucose) and glucagon (raises blood glucose, including through liver glycogen breakdown), and name the adrenal medulla as the source of adrenaline.",
    "For the combined response, define sexual reproduction as involving fusion of male and female gametes and producing genetically varied offspring; give two advantages such as variation that may help populations adapt; then describe semen as sperm mixed with fluids from reproductive glands, including seminal-vesicle fluid and prostate secretion entering the urethra. Follow the figure and do not imply one organ alone produces semen.",
    "Give two non-stigmatising health or social disadvantages of pregnancy in a very young adolescent, such as increased health risks, interrupted education or financial pressures, without implying every young parent has the same outcome. Define spontaneous abortion as miscarriage: pregnancy loss before the fetus can survive independently outside the uterus; use sensitive, non-blaming language.",
  ],
];

if (answerGuidance.length !== questions.length ||
    answerGuidance.some((entries, questionIndex) => entries.length !== questions[questionIndex].parts.length)) {
  throw new Error("January 2011 HSB guidance must map one-to-one to the source response parts.");
}

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2011, session: "JAN", title: "January 2011 · Paper 2",
  duration: 120, totalMarks: 140, allQuestions: false,
  instructions: "Answer all ten questions in Section A and any two of the four questions in Section B. Write your Section B answers in the answer spaces provided. Each Section A question is worth 10 marks; each Section B question is worth 20 marks.",
  sectionRequirements: { 1: 10, 2: 2 },
  source: {
    filename: "CSEC Human and Social Biology P2 2011 JAN.pdf",
    uniqueQuestionPdfPages: [[2], [3, 4], [4, 5], [5, 6], [7], [8, 9], [9, 10], [11], [12], [13], [14, 15], [15], [16], [17]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    scientificReviewSources: [
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/cholera", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "1(d), 10(c)", note: "Cholera transmission, symptoms, safe water, sanitation and hygiene." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/hiv-aids", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "8(c)", note: "HIV testing is needed to determine HIV status; AIDS is an advanced stage of HIV infection." },
      { url: "https://www.cdc.gov/tetanus/about/", publisher: "Centers for Disease Control and Prevention", reviewed: "2026-11-21", appliesTo: "9(c)", note: "Tetanus immunoglobulin and vaccination are distinct prevention tools; wound care depends on vaccination history and wound risk." },
      { url: "https://www.who.int/health-topics/cholera", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "1(d), 10(c)", note: "Safe water and sanitation are central to cholera prevention." },
    ],
    editorialNotes: [
      "All fourteen source questions were visually reviewed. Preserve the older ten-compulsory-plus-two-essays rule and printed combined allocations, including 2(b), 2(c), 5(a), 11(a)–(c), 12(a)–(b), 13(a)/(c) and 14(a)–(c).",
      "Question 1(c) uses an obsolete classification premise: bacteria are prokaryotes, not plant cells. Review must explain the shared cell-wall feature without affirming that bacteria are plants.",
      "The source spelling ‘hypothalmus’ in 2(c) and ‘occured’ in 8(b) is retained. Question 2 concerns historical school-level examples, not diagnosis of a particular patient's injury or thyroid condition.",
      "Question 4(b)(ii) presents a misleading resuscitation premise. Review must distinguish the medullary respiratory centre from modern rescue breathing and chest-compression purposes; it must not teach carbon dioxide as the aim of resuscitation.",
      "Question 7 uses a simplified, scientifically inaccurate single-gene height model. Interpret the supplied C/c cross for this question and explain that ordinary human height is polygenic and environmental. Use respectful language about stature in feedback.",
      "Question 8(c) must distinguish HIV testing from an AIDS diagnosis; weight loss alone diagnoses neither. Question 9(c) assumes a passive injection: distinguish tetanus immunoglobulin from active vaccination, and do not teach rust itself as the cause of tetanus.",
      "The birth-stage, brain, osmosis, nephron, reproductive and genetic figures retain all original diagram labels. Captions remain digital. Question 11's graph is a historical supplied dataset, not verified current Caribbean prevalence. Distinguish percentage-point change from relative percentage change.",
      "Question 14(c)'s historical phrase ‘spontaneous abortion’ means miscarriage. Review must be respectful, avoid blame and recognise health and social-support needs.",
      "SPARK-authored teaching guidance is supplied for all 72 written parts. It is not an official CXC mark scheme; written grading remains disabled pending calibration. Guidance flags outdated or misleading source premises, uses the printed diagrams as the authority for label positions, and distinguishes HIV testing from an AIDS diagnosis and passive tetanus immunoglobulin from active vaccination.",
      "Internal archive review checked the 72 response parts, all 140 offered marks and the older Section A/Section B choice rule against the digitized source. The authored guidance was reviewed for source-specific diagrams, misleading premises and current health information. No official CXC key was supplied; score publication remains disabled pending separate V2 calibration.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 10 ? 1 : 2, compulsory: index < 10,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks, guidance: answerGuidance[index][partIndex], ...response,
    })),
  })),
};
