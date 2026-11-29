import figures from "./hsbArchiveFigures.json";

const sitting = "2009-mj-p2";
const art = figures[sitting];
const questions = [
  { prompt: "Living things use materials from the environment. Some of these materials are cycled in nature and returned to the environment.", parts: [
    ["(a)(i)", "Carbon is one element which is cycled in nature. Figure 1 shows a part of the carbon cycle.\n\nFrom the list given in brackets below, identify the processes at I and II in Figure 1. Write your answers in the spaces provided in Figure 1.\n\n(respiration, digestion, osmosis, photosynthesis).", 2, { figures: [art["carbon-cycle"]], responseLabels: ["I", "II"] }],
    ["(a)(ii)", "The lungs are responsible for removing carbon dioxide from the body. Which structure in the lungs is responsible for gaseous exchange?", 1],
    ["(b)(i)", "Nitrogen is another element which is cycled in nature. Plants use nitrogen in the form of nitrates.\n\nExplain the role of nitrifying bacteria in making nitrates available to plants.", 3],
    ["(b)(ii)", "Explain how nitrates in the soil are returned to the atmosphere as nitrogen gas.", 2],
    ["(c)", "Decomposers, like bacteria and fungi, feed on dead organisms and waste droppings from animals, and release nutrients into the soil.\n\nOne way human beings can utilize decomposers is in the production of biogas.\n\nSuggest TWO OTHER ways in which human beings can utilize decomposers to benefit their daily lives.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Figure 2 shows an outline of part of the human body.\n\nName the endocrine glands labelled A, B and C in Figure 2.", 3, { figures: [art.glands], responseLabels: ["A", "B", "C"] }],
    ["(a)(ii)", "Why is the pancreas considered as BOTH an endocrine gland and an exocrine gland?", 3, { responseLabels: ["Endocrine", "Exocrine"] }],
    ["(b)(i)", "Diabetes mellitus is a common disease among Caribbean people.\n\nWhich hormone, produced by the pancreas, is likely to be deficient in people suffering from diabetes mellitus?", 1],
    ["(b)(ii)", "Explain how the hormone named in 2 (b) (i) above functions to lower blood glucose levels.", 3],
  ] },
  { prompt: "Human beings need a variety of foods for healthy living.", parts: [
    ["(a)(i)", "Define the term ‘malnutrition’.", 2],
    ["(a)(ii)", "Fashion models tend to view slimming as very important for their profession. When taken to the extreme, slimming can lead to a mental illness called anorexia nervosa.\n\nDescribe THREE effects of anorexia nervosa on an individual.", 3],
    ["(b)(i)", "Your friend, Ancil, thinks that human beings should not have fibre in their diet.\n\nName ONE food which is high in fibre.", 1],
    ["(b)(ii)", "Advise Ancil of ONE reason why fibre is important to his diet.", 1],
    ["(c)", "Ancil drinks water with all his meals. Suggest THREE functions of water in the human body.", 3],
  ] },
  { prompt: "Many countries in the Caribbean use family planning as a means of controlling population. This is achieved by the use of natural or artificial methods.", parts: [
    ["(a)(i)", "Name ONE natural method of birth control.", 1],
    ["(a)(ii)", "Name TWO artificial methods of birth control, OTHER THAN the contraceptive pill.", 2],
    ["(b)", "Complete the following sentences by writing the correct word from the list given in brackets below.\n\n(medical, natural, genetic, abuse, rape)\n\nSpontaneous abortion is nature’s way of controlling population. Sometimes, spontaneous abortion occurs when the foetus has a __________ problem.\n\nIn some countries, a __________ abortion may be performed in cases of __________, or if the foetus is deformed in some way.", 3, { responseLabels: ["First blank", "Second blank", "Third blank"] }],
    ["(c)", "Mrs. Wise believes that the most reliable method of birth control is the contraceptive pill. Explain how the contraceptive pill functions to prevent pregnancy.", 2],
    ["(d)", "Suggest TWO benefits to a family of having a small number of children.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Gastroenteritis is caused by typhoid, cholera and amoebic dysentery.\n\nComplete the following sentences by writing the correct word from the list given in brackets below.\n\n(damage, pain, lungs, intestines, bacterium, virus)\n\nGastroenteritis results from __________ to the walls of the stomach and __________ by inflammation.\n\nTyphoid is caused by a __________.", 3, { responseLabels: ["First blank", "Second blank", "Third blank"] }],
    ["(a)(ii)", "Suggest ONE method of treating someone who has typhoid.", 1],
    ["(b)(i)", "Your friend, Indar, has dengue fever, which is caused by a pathogen, and the doctor says that he needs a lot of fluids and rest.\n\nA pathogen is a disease-causing organism, for example, a virus or bacterium. How is a vector different from a pathogen?", 2],
    ["(b)(ii)", "Identify the pathogen and the vector for Indar’s disease (dengue fever).", 2, { responseLabels: ["Pathogen", "Vector"] }],
    ["(b)(iii)", "Suggest TWO symptoms of the dengue fever which Indar may be experiencing.", 2],
  ] },
  { parts: [
    ["(a)(i)", "What is meant by the term ‘drug abuse’?", 1],
    ["(a)(ii)", "Name TWO commonly abused legal (social) drugs in the Caribbean.", 2],
    ["(b)(i)", "A woman who smokes gives birth to a small baby, who dies within one week of its birth.\n\nSuggest how smoking causes babies to be smaller than normal.", 2],
    ["(b)(ii)", "Nicotine passes across the placental barrier to the foetus. Describe the effect of nicotine on infants.", 1],
    ["(b)(iii)", "Name ONE OTHER way in which nicotine may be passed to an infant from the mother.", 1],
    ["(c)", "Suggest TWO effects of alcohol consumption on the foetus.", 2],
    ["(d)", "Breast feeding is the recommended form of nutrition for babies.\n\nWhat form of immunity is passed from the mother to the baby by breast milk?", 1],
  ] },
  { prompt: "Human beings in early civilization did not pollute their environment. They maintained the balance of nature.", parts: [
    ["(a)(i)", "Define the term ‘pollution’.", 2],
    ["(a)(ii)", "ONE type of pollution is air pollution. Name ONE OTHER type of pollution.", 1],
    ["(b)", "Vehicular transport causes pollution by the pollutant, carbon dioxide, CO₂. Suggest TWO OTHER pollutants resulting from vehicles.", 2],
    ["(c)(i)", "A vast amount of carbon dioxide, CO₂, is produced by human activities. This CO₂ forms a blanket over the earth, leading to what is described as the greenhouse effect. Figure 3 is a diagrammatic representation of how the greenhouse effect may be responsible for global warming.\n\nComplete the following sentences by writing the correct word from the list given in brackets below.\n\n(heat, light, CO₂, radiation)\n\nThe sun radiates __________ energy which passes through the CO₂ layer. This is converted to __________ energy which cannot pass through the CO₂ layer. This __________ becomes trapped in the atmosphere over the earth’s surface, causing global warming.", 3, { figures: [art.greenhouse], responseLabels: ["First blank", "Second blank", "Third blank"] }],
    ["(c)(ii)", "Suggest TWO possible effects of global warming.", 2],
  ] },
  { prompt: "In the Caribbean, waste disposal is becoming increasingly important to maintaining a healthy society.", parts: [
    ["(a)(i)", "Solid waste may be categorized as biodegradable or non-biodegradable.\n\nWhat is meant by ‘non-biodegradable’?", 1],
    ["(a)(ii)", "Give ONE example of a biodegradable waste material and ONE example of a non-biodegradable waste material.", 2, { responseLabels: ["Biodegradable", "Non-biodegradable"] }],
    ["(b)(i)", "It is possible to reuse, reduce or recycle household waste. Write ONE word from the list in brackets, which BEST applies to EACH of the following situations. EACH word must be used ONCE.\n\n(reuse, reduce, recycle)\n\n(i) Mrs. Karing puts all her empty bottles in a green bin, and all old newspapers and magazines in a blue bin, for the garbage collector.", 1],
    ["(b)(ii)", "(ii) Mr. Atkin takes his water bottle to the supermarket to have it refilled.", 1],
    ["(b)(iii)", "(iii) Mrs. Ram takes her basket to the market. She does not buy vegetables from Mr. Daniel because he packages his vegetables in plastic bags. She buys from Mr. Peter, who does not use plastic bags. She puts all the vegetables which she buys in her basket.", 1],
    ["(c)", "Dumps and landfills are used to dispose of solid waste. A dump is a hole in the ground where garbage is thrown. Suggest TWO negative effects of a dump.", 2],
    ["(d)", "Suggest TWO benefits of proper disposal of household and industrial waste.", 2],
  ] },
  { prompt: "Viruses and bacteria are pathogens, causing diseases like the common cold, AIDS and cholera.", parts: [
    ["(a)", "Determine whether EACH of the following statements is true or false. Write TRUE next to the true statements and FALSE next to the false statements.\n\n(i) All bacteria are parasites.\n(ii) There are harmful and useful bacteria.\n(iii) A virus is a non-cellular organism.", 3, { responseLabels: ["(i) All bacteria are parasites", "(ii) There are harmful and useful bacteria", "(iii) A virus is a non-cellular organism"] }],
    ["(b)(i)", "Zara’s class tests a sample of water for bacteria. Zara explains that a similar test can be used to test for the presence of bacteria in the mouth.\n\nShe sets up an experiment to demonstrate to her classmates that bacteria are present in the mouth. Figure 4 shows the steps which Zara followed.\n\nWhat does Zara do in Step 3?", 1, { figures: [art["bacteria-experiment"]], table: {
      rowHeading: "Step", columns: ["Description"], rows: [["1", "Sterile nutrient agar poured in petri dish and covered"], ["2", "Sterile cotton swab rubbed on teeth"], ["3", ""], ["4", "Observation after 24 hours"]],
    } }],
    ["(b)(ii)", "Zara asks her classmates to set up a control for this experiment by changing Step 2. What should her classmates do at Step 2?", 1],
    ["(c)(i)", "After severe flooding, some villagers complain of having diarrhoea. This results from an outbreak of cholera.\n\nSuggest ONE OTHER sign or symptom of cholera.", 1],
    ["(c)(ii)", "Explain how the villagers may have contracted cholera from the flood waters.", 2],
    ["(d)(i)", "AIDS is caused by the human immunodeficiency virus (HIV), which affects the T lymphocytes. How does this affect the immune system of a human being?", 1],
    ["(d)(ii)", "Suggest ONE method of preventing the spread of HIV.", 1],
  ] },
  { prompt: "The skeleton in human beings has many functions. One function is locomotion.", parts: [
    ["(a)(i)", "What is meant by ‘locomotion’?", 1],
    ["(a)(ii)", "State TWO OTHER functions of the skeleton.", 2],
    ["(b)", "Suggest TWO reasons why locomotion is important to human beings.", 2],
    ["(c)(i)", "George is involved in a vehicular accident, which caused injury to the tendons and ligaments in his legs.\n\nWhat is the function of EACH of the following in the leg?\n\n(i) Tendons", 1],
    ["(c)(ii)", "(ii) Ligaments", 1],
    ["(d)(i)", "Osteoarthritis is a degenerative disease caused by wear and tear on the joints. The cartilage in your grandfather’s knee has become worn and thin.\n\nWhat is the function of cartilage in the knee?", 1],
    ["(d)(ii)", "Suggest TWO effects that the worn, thin cartilage will have on your grandfather when he walks.", 2],
  ] },
  { prompt: "Cell division occurs by mitosis and by meiosis.", parts: [
    ["(a)", "Copy Table 1 on your answer page. Complete Table 1 to show THREE differences between mitosis and meiosis.", 3, { responseGrid: {
      caption: "TABLE 1: DIFFERENCES BETWEEN MITOSIS AND MEIOSIS", rowHeading: "Differences", columns: ["Mitosis", "Meiosis"], rows: [
        { label: "(i)", cells: ["Occurs in normal body cells", null] },
        { label: "(ii)", cells: ["Produces cells having the diploid number of chromosomes", null] },
        { label: "(iii)", cells: [null, "Results in genetic variation"] },
      ],
    } }],
    ["(b)", "Meiosis results in genetic variation.\n\n(i) In continuous variation there are small differences among individuals. Give ONE example of continuous variation in human beings.\n(ii) Discontinuous variation shows distinct differences among individuals. Give ONE example of discontinuous variation in human beings.", 2, { responseLabels: ["(i) Continuous variation", "(ii) Discontinuous variation"] }],
    ["(c)(i)", "The genotype of Mr. Henry is Xᴴ Y⁻ and the genotype of Mrs. Henry is Xᴴ Xʰ. X and Y represent the sex chromosomes, H represents the dominant normal allele, and h represents the recessive allele for haemophilia. One of their two children, John and Jenny, inherited the sex-linked disorder, haemophilia.\n\nUsing a clearly labelled diagram, show how the haemophilia disorder is passed from the parents to one of the children.\n\nYour diagram must include the genotype and phenotype of Mr. and Mrs. Henry, and the children. The beginning of the diagram has been done for you, as follows:\n\nCarrier female     Normal male\nParents: Xᴴ Xʰ     Xᴴ Y⁻", 8, { drawing: true, drawingLabel: "Henry family haemophilia cross drawing area for Question 11", drawingInstructions: "Continue the given parental cross with gametes and possible offspring genotypes and phenotypes. You may set out the cross in the answer box." }],
    ["(c)(ii)", "Which of the children, John or Jenny, inherited haemophilia? Give a reason for your answer.", 2],
    ["(d)", "Haemophilia is a disease in which the blood does not clot. One of your classmates, who suffers from haemophilia gets a cut on his hand.\n\nSuggest ONE sign of the disease, and how can it be treated.", 2],
    ["(e)", "Your friend, Rita, is an albino.\n\n(i) What kind of alleles, dominant or recessive, causes albinism?\n(ii) Suggest ONE characteristic that distinguishes Rita as an albino, and ONE precaution which Rita must take in her daily life.", 3],
  ] },
  { prompt: "Human beings are surrounded by both beneficial and harmful microorganisms. Care must be taken to prevent harmful microorganisms from affecting us.", parts: [
    ["(a)", "(i) What is meant by ‘sterilization’ as it relates to microorganisms?\n(ii) Name TWO processes which use heat to preserve milk.\n(iii) State ONE method of sterilizing instruments used in a hospital.\n(iv) What is an ‘antibiotic’?", 5],
    ["(b)", "A new student, Marsha, has joined your class. She has difficulty finding friends because of her poor hygiene. Advise Marsha on how she can maintain good personal hygiene. Your answer must include:\n\n– TWO reasons for maintaining good personal hygiene\n– TWO methods of hands hygiene\n– TWO methods of skin hygiene\n– ONE reason for EACH method of hands and skin hygiene", 10],
    ["(c)", "Vectors, like the housefly, cause diseases in human beings.\n\n(i) After feeding on faeces containing bacteria, the housefly can transmit bacteria to us when it feeds, walks or defecates on our food.\n\nExplain how the bacteria are transmitted to our food when the housefly\n\na) feeds\nb) walks\nc) defecates.\n\n(ii) Suggest TWO ways of controlling houseflies.", 5],
  ] },
  { prompt: "Many diseases are caused by the activities of human beings.", parts: [
    ["(a)", "Some infectious diseases are caused by drinking water which has been contaminated by human beings. To prevent this, large-scale water purification is undertaken to supply households with clean drinking water.\n\n(i) The final stage in the water purification process is chlorination. List the first THREE steps in the water purification process.\n(ii) What is the function of chlorination?\n(iii) Why is fluoride sometimes added to drinking water?", 5],
    ["(b)", "Lifestyle diseases occur as a result of the way we live. Sometimes our choices lead to obesity, alcoholism and sexually transmitted diseases.\n\n(i) One effect of obesity, caused by eating too much animal fat, is an increase in coronary heart disease. Suggest TWO OTHER effects of obesity.\n(ii) Identify TWO school activities which you can undertake to prevent obesity.\n(iii) Write a report on the effects of alcoholism. Your report must include:\n\n– THREE effects of alcohol on the human body\n– TWO effects of alcoholism on society\n\n(iv) Gonorrhoea and syphilis are two sexually transmitted diseases. Identify TWO signs or symptoms of gonorrhoea and TWO signs or symptoms of syphilis.\n(v) Suggest ONE method of treatment for gonorrhoea and ONE for syphilis.", 15],
  ] },
  { prompt: "The human body has developed a very efficient transport system, with the heart functioning as a double pump.", parts: [
    ["(a)", "Figure 5 is a diagrammatic representation of the heart and major blood vessels.\n\nIdentify the parts labelled A, B, C, D and E.", 5, { figures: [art.heart], responseLabels: ["A", "B", "C", "D", "E"] }],
    ["(b)", "Explain how the heart functions as a double pump.", 4],
    ["(c)", "During one beat of the heart, a series of events occurs in the cardiac cycle.\n\n(i) What is the function of the special tissue in the heart, called the ‘pacemaker’?\n(ii) The pulse rate of your friend, Kimran, during a Human and Social Biology class is 72. How many times does his heart beat in one minute?\n(iii) After lunch, Kimran’s pulse rate is 82. Suggest TWO reasons why his pulse rate may have increased.", 4],
    ["(d)", "Figure 6 represents a transverse section of an artery showing atherosclerosis.\n\n(i) Suggest ONE possible cause of atherosclerosis.\n(ii) What effect do arteries, like the one in Figure 6, have on blood pressure?\n(iii) One difference in structure between an artery and a vein is the thicker muscular wall of the artery.\n\nIdentify ONE OTHER difference in structure.", 3, { figures: [art.artery] }],
    ["(e)", "Blood vessels in the skin (capillaries) assist the body in regulating its temperature.\n\nExplain how vasodilation and vasoconstriction regulate body temperature.", 4],
  ] },
];

const answerGuidance = [
  [
    "Use the printed carbon-cycle figure to match I and II to the listed processes. Plants photosynthesise and also respire; do not teach that plants only photosynthesise.",
    "Gas exchange occurs across the alveoli (air sacs), where oxygen and carbon dioxide diffuse across thin walls.",
    "Nitrifying bacteria oxidise ammonium first to nitrite and then nitrate. Plants absorb nitrate ions; nitrification does not itself fix atmospheric nitrogen.",
    "Denitrifying bacteria convert soil nitrates to nitrogen gas under low-oxygen conditions, returning nitrogen to the atmosphere.",
    "Examples include composting organic waste, sewage treatment, decomposition of waste, and producing fermented foods. Give two ways decomposers benefit people other than biogas.",
  ],
  [
    "Identify A, B and C using the labels' leader lines in the supplied body diagram. Use the source figure rather than substituting a different standard gland diagram.",
    "The pancreas is endocrine because islets release hormones such as insulin and glucagon into blood; it is exocrine because acinar cells release digestive enzymes through a duct into the small intestine.",
    "The expected hormone is insulin. Diabetes mellitus has different forms and is not always simply a lack of insulin; type 2 commonly involves insulin resistance and relative deficiency.",
    "Insulin promotes glucose uptake by some cells and storage as glycogen in liver/muscle, lowering blood glucose. Explain that effects depend on tissue and insulin availability.",
  ],
  [
    "Malnutrition is poor health resulting from insufficient, excessive or imbalanced intake/absorption of energy or nutrients. It includes undernutrition and overnutrition.",
    "Possible effects of anorexia nervosa include severe malnutrition, weakness, low blood pressure/heart-rate abnormalities, menstrual disruption, bone loss, mood/cognitive changes or organ complications. This is a serious mental illness; avoid diagnosis from appearance, blame or dieting advice.",
    "Examples include beans, peas, lentils, oats, whole-grain foods, vegetables or fruit with edible skin. Give one fibre-rich food.",
    "Fibre adds bulk and helps normal bowel movement, reducing constipation; it can also support gut health. Give one clear reason.",
    "Water transports substances, supports chemical reactions, regulates temperature, lubricates tissues and helps remove wastes. Give three functions.",
  ],
  [
    "Examples include fertility-awareness/rhythm, abstinence or lactational amenorrhoea when its strict conditions are met. Name one natural method and do not imply all have equal effectiveness.",
    "Examples include condoms, IUDs, implants, injections, sterilisation or diaphragms. Give two methods other than the pill; condoms also reduce STI risk.",
    "The intended blanks are genetic, medical, rape. The historical wording is retained but should not be presented as current legal advice or as describing miscarriage as population control. A spontaneous abortion is pregnancy loss/miscarriage, not a chosen procedure.",
    "Combined oral contraceptive pills suppress ovulation and also thicken cervical mucus and alter the uterine lining. Correct use matters; the prompt's reliability comparison is general rather than an individual guarantee.",
    "Accept two benefits such as more time/resources per child, easier planning for education and health needs, or reduced financial pressure. Family size is a personal choice; do not imply one ideal number.",
  ],
  [
    "The source's intended blanks are damage, intestines, bacterium. However, gastroenteritis is inflammation of the stomach/intestines caused by many possible infections or other causes; typhoid is one bacterial infection and not the general cause of gastroenteritis.",
    "Typhoid needs professional assessment and clinician-prescribed antibiotics chosen according to susceptibility/local guidance, plus fluids/supportive care. Do not recommend self-medication.",
    "A pathogen causes disease; a vector is a living carrier that transmits a pathogen between hosts. A vector is not the pathogen itself.",
    "Dengue is caused by dengue virus; the main vector is an infected female Aedes mosquito, especially Aedes aegypti in the Caribbean.",
    "Possible dengue symptoms include fever, severe headache, pain behind the eyes, muscle/joint pain, nausea or rash. Symptoms vary and cannot confirm dengue by themselves.",
  ],
  [
    "Drug abuse is harmful or inappropriate use of a substance, including use contrary to medical direction or in a way that causes harm. Avoid stigmatizing language.",
    "Commonly used legal/social drugs include alcohol and tobacco/nicotine. Give two examples; legality does not mean harmless.",
    "Smoking can expose the fetus to carbon monoxide and other toxic substances, reducing oxygen delivery and impairing growth; it raises risk but cannot establish why a particular baby was small or died.",
    "Nicotine can affect the developing nervous and cardiovascular systems; the question's one-mark response should name a plausible adverse developmental effect without claiming every infant is affected identically.",
    "Nicotine can reach an infant through breast milk; household second-hand smoke is also harmful but is not nicotine being passed through milk. Accept a clearly described transfer route from mother to infant if the source expects breastfeeding.",
    "Prenatal alcohol exposure can affect fetal growth and brain development and cause fetal alcohol spectrum disorders. Effects vary; do not imply a safe dose or diagnose from the vignette.",
    "Breast milk transfers maternal antibodies, especially secretory IgA, giving natural passive protection. This does not provide complete or permanent immunity.",
  ],
  [
    "Pollution is introduction of substances or energy into the environment at levels that cause harm or unwanted change.",
    "Examples include water, land/soil, noise, light or thermal pollution. Name one other than air.",
    "Vehicle pollutants besides carbon dioxide include carbon monoxide, nitrogen oxides, particulate matter and unburned hydrocarbons. Give two.",
    "The intended blanks are light, heat, heat. More precisely, incoming short-wave solar radiation passes through the atmosphere; Earth's surface emits long-wave infrared radiation, which greenhouse gases absorb and re-emit. CO₂ is not a solid blanket and does not stop all heat escaping.",
    "Possible effects include sea-level rise, coastal flooding/erosion, heat stress, shifts in rainfall/drought, stronger impacts from extreme weather, coral stress or ecosystem changes. Give two plausible effects and avoid implying every event is caused solely by global warming.",
  ],
  [
    "Non-biodegradable material is not readily broken down by microorganisms into simpler natural substances, or persists for a long time under environmental conditions.",
    "Biodegradable: food scraps, leaves, paper or untreated wood. Non-biodegradable: glass, many plastics or metals. Give one of each.",
    "Sorting bottles and newspapers for processing into material/products is recycling.",
    "Refilling and using the same bottle again is reuse.",
    "Avoiding single-use packaging by carrying a basket is reduce (reducing waste at source). Use each of the three Rs once as directed.",
    "An uncontrolled dump can attract disease vectors, contaminate soil/water through leachate, create smoke/odour, cause injury/fire or release greenhouse gases. Give two distinct effects.",
    "Proper waste disposal protects health and water/soil, reduces vectors/odours, enables material recovery, and keeps communities safer/cleaner. Give two benefits.",
  ],
  [
    "(i) False: not all bacteria are parasites. (ii) True: some bacteria are harmful, while others are useful. (iii) True in the school-level sense that viruses are acellular, though they are not cells and are not universally classified as organisms.",
    "Step 3 should expose/inoculate the sterile agar with the mouth sample using the swab, then close and secure the dish as the diagram indicates. Human microbial cultures are a biosafety hazard; do not open or incubate them outside an approved supervised lab protocol.",
    "For a control, perform the same procedure using a sterile unused swab or no mouth sample, keeping other conditions the same. Do not culture mouth samples as a home/class activity.",
    "Cholera can cause vomiting, profuse watery diarrhoea, cramps or dehydration. Accept one sign other than diarrhoea; severe symptoms need urgent care.",
    "Villagers may ingest food or water contaminated by faeces containing Vibrio cholerae after sanitation/water supplies are disrupted by floodwater. Cholera is mainly faecal-oral, not spread by ordinary contact.",
    "HIV damages CD4 T lymphocytes, weakening immune coordination and increasing vulnerability to opportunistic infections if untreated.",
    "Prevention includes condoms, HIV testing and treatment, not sharing needles, and effective prevention of parent-to-child transmission. Give one valid method without stigma.",
  ],
  [
    "Locomotion is movement of the whole organism from one place to another.",
    "The skeleton supports the body, protects organs, provides muscle attachment/levers, produces blood cells in marrow, and stores minerals. Give two other functions.",
    "Locomotion helps find food/water/shelter, escape danger, reach resources or interact with others. Give two reasons.",
    "Tendons attach muscles to bones and transmit muscle force to move joints.",
    "Ligaments connect bone to bone and stabilise joints while allowing controlled movement.",
    "Articular cartilage provides a smooth, low-friction surface and cushions the ends of bones in the knee.",
    "Worn cartilage can cause pain, stiffness, reduced smooth movement and difficulty walking. Accept two plausible effects; symptoms and severity vary.",
  ],
  [
    "Mitosis: occurs in body cells; one division; produces two genetically similar diploid daughter cells. Meiosis: occurs in germ-line cells; two divisions; produces four genetically varied haploid cells. Complete the three table rows with valid contrasts.",
    "Continuous variation examples include height, body mass or skin shade (influenced by multiple genes and environment). Discontinuous examples include ABO blood group or ability to roll the tongue under the simplified classroom model; avoid claiming complex traits are purely genetic.",
    "For the supplied carrier mother XᴴXʰ and unaffected father XᴴY, gametes combine to give daughters XᴴXᴴ or XᴴXʰ and sons XᴴY or XʰY. The affected child under this model is a son XʰY; the Y chromosome has no corresponding allele. Include parent genotypes/phenotypes and offspring genotypes/phenotypes.",
    "John is the affected child if the diagram assigns him XʰY; a son inheriting the mother's Xʰ has haemophilia under this recessive model, while a daughter also receives the father's normal Xᴴ. State the genotype-based reason.",
    "A cut may bleed for longer or bruise easily; treatment depends on severity and may include specialist-administered clotting-factor replacement. Apply pressure and seek appropriate medical help; do not attempt school treatment.",
    "Albinism is usually inherited recessively in the simplified model. Features can include reduced pigmentation of skin/hair/eyes and vision differences. A useful precaution is sun protection and eye care; accept one relevant feature and one protective step without stigma.",
  ],
  [
    "Sterilization destroys/removes all viable microorganisms, including spores. Milk heat treatments include pasteurization and UHT (ultra-high-temperature treatment). Hospital instruments may be sterilized by autoclaving; accept another validated method. Antibiotics act against susceptible bacteria, not viruses. Cover all four subparts.",
    "Give two reasons such as reducing infection spread and supporting comfort/self-respect; two hand-hygiene methods such as soap-and-water washing and keeping nails clean; two skin methods such as regular washing and clean/dry clothing; explain one reason for each method category. Avoid shaming or assumptions about access to facilities.",
    "When feeding, flies can regurgitate contaminated fluid onto food; when walking, pathogens on feet/body contaminate surfaces/food; in faeces, swallowed pathogens can pass into droppings that contaminate food. Control with covered food/waste, screens, sanitation and safe pest control. Give two controls.",
  ],
  [
    "For the water-purification question, name the first three conventional treatment steps as screening, sedimentation/coagulation (flocculation) and filtration in the source's sequence; explain that controlled chlorination inactivates many pathogens but does not remove all chemicals; and state that appropriately controlled fluoride can reduce tooth decay by strengthening enamel. Treatment stages and fluoride policy vary by system and local regulation.",
    "(i) Obesity is associated with type 2 diabetes, hypertension, joint problems, sleep apnoea and other risks, but effects are not inevitable and are not simply caused by animal fat alone. Give two. (ii) School activities: enjoyable active clubs/PE, active transport or inclusive sports; name two. (iii) Alcohol effects: impair judgement/coordination and can harm liver/brain/heart; societal impacts can include injury, family/financial/work harm. Give required counts. (iv) Gonorrhoea and syphilis may cause discharge, painful urination, sores or rash, but both can be asymptomatic; list two signs for each if present. (v) Both need prompt clinician-directed antibiotic treatment based on current guidelines; do not prescribe a named regimen or self-treat. Address every subpart with non-stigmatizing language.",
  ],
  [
    "Identify A–E using the leader lines on the supplied heart crop. Use the exact printed orientation; anatomical right/left are the person's sides, not the viewer's.",
    "The right side pumps deoxygenated blood to the lungs (pulmonary circuit); the left side pumps oxygenated blood to the rest of the body (systemic circuit). The two circuits operate in sequence through the heart, hence double pump.",
    "The pacemaker initiates/co-ordinates the heartbeat's electrical impulse. A pulse of 72 means 72 beats per minute. After lunch, digestion, movement, emotion, temperature or activity may raise heart rate; give two plausible causes and note meals alone do not prove a cause.",
    "(i) Possible causes include smoking, raised LDL cholesterol, diabetes or hypertension; multiple factors contribute. (ii) Narrow/stiff arteries increase resistance and can raise blood pressure. (iii) Another structural difference: veins have thinner walls/larger lumen and valves; arteries usually have thicker elastic muscular walls and no valves along most lengths. Answer all parts.",
    "When warm, skin arterioles dilate, increasing blood flow near the surface and heat loss; sweating and evaporation also cool the body. When cold, they constrict, reducing surface blood flow and heat loss. Arterioles regulate skin capillary-bed flow; capillaries themselves do not actively contract.",
  ],
];

if (answerGuidance.length !== questions.length ||
    answerGuidance.some((entries, questionIndex) => entries.length !== questions[questionIndex].parts.length)) {
  throw new Error("May/June 2009 HSB guidance must map one-to-one to the source response parts.");
}

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2009, session: "MJ", title: "May/June 2009 · Paper 2",
  duration: 120, totalMarks: 140, sectionRequirements: { 1: 10, 2: 2 },
  selectionInstructions: "Answer all ten questions in Section A and any two questions in Section B.",
  sectionNames: ["", "Compulsory questions", "Essay questions"],
  source: {
    filename: "CSEC Human and Social Biology P2 2009 MJ.pdf",
    uniqueQuestionPdfPages: [[2, 3], [4, 5], [6], [7], [8], [9], [10, 11], [12, 13], [14, 15], [16], [17, 18], [19], [20], [21, 22]],
    omittedNonQuestionPdfPages: [1, 23, 24, 25, 26], transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    scientificReviewSources: [
      { url: "https://www.who.int/news-room/fact-sheets/detail/hiv-aids%E2%80%AF", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "9(d), 13(b)(iii-v)", note: "HIV treatment and prevention, with non-stigmatizing health guidance." },
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/cholera", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "5, 9(c), 13(b)", note: "Cholera transmission and safe-water prevention." },
      { url: "https://www.who.int/tools/elena/interventions/nutrition-counselling-pregnancy", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "6(c), 13(b)", note: "Pregnancy nutrition and antenatal context." },
      { url: "https://www.cdc.gov/ringworm/treatment/", publisher: "Centers for Disease Control and Prevention", reviewed: "2026-11-21", appliesTo: "13(c)", note: "Ringworm and athlete's foot are fungal infections; treatment guidance depends on infection site and severity." },
    ],
    editorialNotes: [
      "All 26 supplied pages were visually checked. The 21 question pages contain all fourteen questions. Six RGB crops retain figure-only content and required labels. The microbiology figure's four printed step descriptions are digital beneath the four drawings. The cell-division response table retains its three given entries. Question 11's supplied parental genotypes and phenotypes are digital, including the source's superscript dash on Y. All combined essay allocations are preserved.",
      "Question 1's partial carbon cycle intentionally omits plant respiration; do not teach that plants only photosynthesise. Nitrifying bacteria oxidise ammonium through nitrite to nitrate, while denitrification returns nitrogen gas. Do not confuse either with direct atmospheric nitrogen fixation.",
      "Question 3's eating-disorder premise is historical and oversimplifies a multifactorial illness. Feedback must avoid diagnosis from body size, stigma, calorie restriction instructions or blame. Question 4's miscarriage/abortion wording, including ‘nature’s way of controlling population’ and ‘deformed’, is retained as source content, not adopted as current respectful teaching or jurisdiction-specific legal guidance. Voluntary family-planning explanations must not assert one family size is universally best.",
      "Question 5's first sentence incorrectly uses named diseases as causes of gastroenteritis. Explain pathogens and intestinal inflammation without repeating that all gastrointestinal disease has one mechanism. Typhoid treatment requires clinician-directed current guidance. Question 6's smoking vignette cannot establish the cause of the baby's death; distinguish increased risk, placental oxygen supply and nicotine exposure without assigning individual blame. Breast-milk immune transfer is passive protection, not complete immunity to all infection.",
      "Question 7's claim that early civilizations did not pollute is not historically universal. The source greenhouse diagram and completion sentence are simplified: CO₂ is not a separate impermeable atmospheric layer; greenhouse gases absorb and emit infrared radiation rather than stopping all heat from escaping. Preserve the historical wording and explain the corrected mechanism in feedback.",
      "Question 9's bacterial-culture experiment is source examination context, not an unsupervised activity with human samples. Do not recommend opening incubated cultures or culturing oral samples at body temperature. Step 3's description is intentionally blank, matching the source. Viruses are acellular; the word organism reflects the printed statement, not proof that viruses meet all characteristics of cellular life.",
      "Question 11 uses a simplified X-linked haemophilia model. The superscript minus on Y is a source placeholder, not a haemophilia allele located on Y. With an unaffected father and carrier mother, the affected child can be the son under the model. Albinism has multiple genetic forms; distinguish the intended recessive example from a universal claim, and use respectful language in feedback. Severe bleeding needs appropriate professional care, not a school experiment.",
      "Question 12's friendship/hygiene framing must not encourage exclusion or imply poverty or skin conditions make a student unclean. Distinguish sterilization from pasteurization. Houseflies transmit pathogens mechanically; they are not themselves the pathogen. Question 13's ‘lifestyle disease’ framing oversimplifies causes and social context. STI symptoms may be absent, and treatment must follow current clinical guidance without unsupervised dosing. Question 14's skin-capillary wording is simplified: arteriolar smooth muscle regulates skin blood flow; capillaries themselves do not actively dilate by contracting muscle walls.",
      "SPARK-authored teaching guidance covers all 70 written parts. It is not an official CXC mark scheme; written-response scoring remains disabled pending calibration. Source misconceptions and ambiguous wording are called out in the feedback instead of being treated as current medical or scientific facts.",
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
