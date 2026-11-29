import figures from "./hsbArchiveFigures.json";

const sitting = "2007-mj-p2";
const art = figures[sitting];
const questions = [
  {
    parts: [
      ["(a)(i)", "Explain the principles of a food chain.", 2],
      ["(a)(ii)", "Account for the variation of available energy in a food chain.", 3],
      ["(b)", "Give an example of an aquatic food chain.", 2],
      ["(c)", "A pesticide gets into the food chain below. Which animal would have the highest accumulation of the pesticide? Explain your answer.\n\nChicken → fox → lion", 3, { responseLabels: ["Animal", "Reason"] }],
    ],
  },
  {
    prompt: "Figure 1 below shows the structure of a long bone.", figures: [art["long-bone"]],
    parts: [
      ["(a)", "Identify EACH of the parts labelled A to C in Figure 1.", 3, { responseLabels: ["A", "B", "C"] }],
      ["(b)", "State FOUR functions of the skeleton.", 4],
      ["(c)", "State whether bone is dead or living tissue.\n\nExplain your answer.", 3],
    ],
  },
  {
    parts: [
      ["(a)(i)", "Define a reflex action.", 2],
      ["(a)(ii)", "Give an example of a reflex action.", 1],
      ["(b)(i)", "Miriam accidently touches a hot pot and quickly withdraws her hand. Describe the series of events in the nervous system which causes Miriam to react this way.", 6],
      ["(b)(ii)", "Explain the importance of Miriam’s reaction.", 1],
    ],
  },
  {
    parts: [
      ["(a)", "Explain the concept of gaseous exchange in humans.", 2],
      ["(b)(i)", "What kind of reaction is responsible for the liberation of carbon dioxide in red blood cells?", 1],
      ["(b)(ii)", "In what form is most of the carbon dioxide transported in the blood?", 1],
      ["(c)(i)", "Give TWO examples of events which may cause the arrest (stoppage) of breathing movements.", 2],
      ["(c)(ii)", "For any ONE example named in (c)(i) above, explain how breathing can be re-started.", 4],
    ],
  },
  {
    parts: [
      ["(a)(i)", "Name THREE fat-soluble vitamins.", 3],
      ["(a)(ii)", "Trevor has ingested a meal rich in fat-soluble vitamins.\n\nExplain how the fat-soluble vitamins are absorbed from the alimentary tract into the circulatory system.", 2],
      ["(b)", "Explain why less Vitamin C is lost when vegetables are plunged into boiling water.", 2],
      ["(c)", "Jenny is suffering from a deficiency of Vitamin C. What may be some of her symptoms?", 3],
    ],
  },
  {
    parts: [
      ["(a)(i)", "Define the term ‘excretion’.", 2],
      ["(a)(ii)", "Name TWO excretory organs, OTHER THAN the kidneys.", 2],
      ["(b)(i)", "The kidneys regulate blood composition in three ways. One way is by removing excess water. Identify TWO OTHER ways.", 2],
      ["(b)(ii)", "How do the kidneys assist in maintaining blood pH?", 1],
      ["(c)", "Brian sweats profusely during a cricket game. Explain how the sweat reaches the surface of the skin.", 3],
    ],
  },
  {
    prompt: "Mr Garcia decides to seek help because he abuses alcohol.",
    parts: [
      ["(a)(i)", "Why does Mr Garcia frequently forget where he left his keys?", 1],
      ["(a)(ii)", "Why does Mr Garcia have very shaky hands?", 2],
      ["(a)(iii)", "Name ONE symptom, OTHER THAN those mentioned in (i) and (ii) above, likely to be experienced by Mr Garcia.", 1],
      ["(a)(iv)", "What condition is Mr Garcia likely to have?", 1],
      ["(a)(v)", "Explain why Mr Garcia may NOT be considered a safe driver.", 3],
      ["(b)", "What advice would you give to an expectant mother regarding alcohol?", 2],
    ],
  },
  {
    parts: [
      ["(a)", "Figure 2 below represents a sewage treatment plant. Explain what occurs at EACH of the points labelled A, B and C.", 4, { figures: [art["sewage-treatment"]], responseLabels: ["A", "B", "C"] }],
      ["(b)(i)", "Explain what is a disinfectant.", 1],
      ["(b)(ii)", "The Public Health Authorities want to spray a landfill with a disinfectant. Explain why this is NOT advisable.", 3],
      ["(c)(i)", "In recent years, plastics have been creating a major problem for landfills.\n\nDescribe the problem of plastics in landfills.", 1],
      ["(c)(ii)", "How is the problem described in (c)(i) above being addressed?", 1],
    ],
  },
  {
    prompt: "After severe flooding in a country, there is an outbreak of cholera.",
    parts: [
      ["(a)", "What is meant by the word ‘carrier’ as it relates to cholera?", 2],
      ["(b)", "Describe how carriers, flood and disease outbreaks are linked.", 4],
      ["(c)(i)", "The Health Authorities suspect that Sushma has contracted cholera.\n\nWhat treatment should be administered to her, even before she visits the doctor?", 1],
      ["(c)(ii)", "Why is this treatment necessary?", 3],
    ],
  },
  {
    parts: [
      ["(a)", "Compare the structure and function of veins and arteries.\n\nStructure [2 marks]\nFunction [2 marks]", 4, { responseLabels: ["Structure — Veins", "Structure — Arteries", "Function — Veins", "Function — Arteries"] }],
      ["(b)", "How does the structure of the right chambers of the heart (the atrium and ventricle) relate to the functions of the right chambers?\n\nAtrium [3 marks]\nVentricle [3 marks]", 6, { responseLabels: ["Atrium — Structure", "Atrium — Function", "Ventricle — Structure", "Ventricle — Function"] }],
    ],
  },
  {
    parts: [
      ["(a)", "State ONE characteristic of living things which is common to both plants and animals and ONE characteristic which is NOT common to both plants and animals.", 2],
      ["(b)(i)", "Describe the structure of a plant cell.", 3],
      ["(b)(ii)", "Explain the importance of EACH of the following processes to the growth of the plant:\n\na) Diffusion\nb) Osmosis\nc) Active transport", 14],
      ["(b)(iii)", "What feature of the structure of a leaf makes it suitable for diffusion to occur?", 1],
    ],
  },
  {
    prompt: "Guydath notices that most of his classmates can sit at their desks and read easily from the chalkboard or from their books. His teacher, Miss Angela, has to hold her book at arms’ length in order to read it.",
    parts: [
      ["(a)(i)", "Explain how the human eye makes adjustments to see near and distant objects.", 5],
      ["(a)(ii)", "What is the name of the process explained in (a)(i) above?", 1],
      ["(b)", "Explain why the near point of vision of most of the students is shorter than the near point of vision of Miss Angela.", 3],
      ["(c)(i)", "Guydath sees objects that are distant but not those that are near.\n\nWhat are the causes of long-sightedness?", 2],
      ["(c)(ii)", "How does the eye respond to light rays to manifest long-sightedness, and how can Guydath’s problem be corrected?", 4],
      ["(d)", "What is astigmatism and how can it be corrected?", 5],
    ],
  },
  {
    parts: [
      ["(a)(i)", "What is Acquired Immune Deficiency Syndrome (AIDS)?", 1],
      ["(a)(ii)", "Name the virus that causes AIDS.", 1],
      ["(a)(iii)", "List THREE ways in which the AIDS virus may be spread.", 3],
      ["(b)(i)", "As a health educator you are addressing a church youth group.\n\nDescribe how the virus which causes AIDS enters the body.", 3],
      ["(b)(ii)", "Explain how full-blown AIDS develops from the time the virus enters the blood.", 9],
      ["(c)", "Give THREE reasons why Caribbean people must be concerned about the AIDS epidemic.", 3],
    ],
  },
  {
    parts: [
      ["(a)", "Name TWO ways of purifying water in the home.", 2],
      ["(b)(i)", "List THREE activities of man which negatively affect water supplies.", 3],
      ["(b)(ii)", "For EACH activity listed in (b)(i) above, write ONE paragraph to explain how it affects water supplies.", 15],
    ],
  },
];

const answerGuidance = [
  [
    "A food chain shows feeding relationships and the transfer of matter/energy from food to consumer; arrows point from the organism eaten to the eater.",
    "Available energy decreases at higher trophic levels because organisms use energy for respiration, movement and maintenance, and some is lost as heat or in waste/uneaten parts.",
    "Example: phytoplankton → zooplankton → small fish; any plausible aquatic chain with correct arrow direction earns credit.",
    "Lion has the greatest pesticide accumulation in the simplified chain because persistent pesticide can become more concentrated at each trophic level (biomagnification). State the model's assumptions; real accumulation depends on pesticide properties and food-web pathways.",
  ],
  [
    "Identify A–C by following the leader lines on the supplied long-bone figure. Use the original crop and accept anatomically equivalent terms for the labelled regions.",
    "Four functions: support, protection, movement/leverage for muscles, blood-cell production in marrow, or mineral storage. Give four distinct functions.",
    "Bone is living tissue: it contains living cells, blood vessels and nerves, grows/remodels and can repair after a fracture. Explain with evidence.",
  ],
  [
    "A reflex action is a rapid, automatic response to a stimulus, coordinated through a reflex pathway without conscious decision.",
    "Examples include withdrawing from heat, blinking, pupil constriction to light or knee-jerk. Give one.",
    "Heat/pain receptors in skin detect the hot pot; sensory neurone carries impulses to the spinal cord; an interneurone relays to a motor neurone; motor impulse activates arm flexors while extensors relax, withdrawing the hand. Describe the sequence accurately.",
    "Withdrawal limits tissue damage by reducing contact with the harmful heat; it is protective.",
  ],
  [
    "Gaseous exchange is diffusion of oxygen and carbon dioxide between alveolar air and blood across thin moist surfaces down partial-pressure gradients.",
    "In red cells, carbon dioxide reacts reversibly with water to form carbonic acid, which dissociates into hydrogen and bicarbonate ions; carbonic anhydrase speeds the reaction.",
    "Most carbon dioxide is transported in blood as bicarbonate ions in plasma; smaller amounts are dissolved or bound to haemoglobin.",
    "Breathing may stop after airway obstruction, drowning, severe injury, poisoning/overdose, neurological injury or cardiac arrest. Give two plausible causes.",
    "Call emergency services and follow current local first-aid/CPR training; if the person is unresponsive and not breathing normally, begin CPR and use an AED if available. For isolated respiratory arrest with a pulse, trained rescuers provide rescue breaths. Do not teach unsafe outdated manoeuvres or delay emergency help.",
  ],
  [
    "Vitamins A, D, E and K are fat-soluble; name any three.",
    "Fat-soluble vitamins are incorporated into lipid micelles with bile salts, absorbed by intestinal cells and packaged into chylomicrons that enter lymph before blood. Give the main steps.",
    "Plunging vegetables into boiling water quickly inactivates enzymes and shortens cooking; less water-soluble vitamin C has time to leach into water. Use little water and avoid prolonged boiling; heat can still destroy some vitamin C.",
    "Vitamin C deficiency can cause scurvy: bleeding/swollen gums, easy bruising, poor wound healing, fatigue or joint pain. Give three possible signs; symptoms need clinical assessment.",
  ],
  [
    "Excretion is removal of metabolic waste products made by cells, such as urea, carbon dioxide or excess salts/water.",
    "Lungs remove carbon dioxide/water vapour; skin excretes small amounts of water, salts and urea in sweat; liver converts ammonia to urea. Name two organs other than kidneys.",
    "Kidneys also remove nitrogenous wastes such as urea and regulate salt/ion levels. Identify two functions beyond removing excess water.",
    "Kidneys help regulate blood pH by secreting hydrogen ions and reabsorbing/generating bicarbonate; the lungs also contribute to pH control through CO₂ removal.",
    "Sweat is produced by eccrine glands from fluid derived from surrounding blood; it passes through gland ducts to pores and reaches the skin surface. Evaporation cools the body.",
  ],
  [
    "Alcohol can impair attention, memory formation and judgement, so Mr Garcia may have difficulty remembering recent events/where he placed things.",
    "Shaky hands may reflect withdrawal tremor after heavy regular alcohol use, but many causes are possible; the vignette is not a diagnosis. Encourage medical help rather than abrupt unsupervised withdrawal if dependence is possible.",
    "Other possible symptoms include poor coordination, sleep disturbance, nausea, anxiety, sweating or impaired judgement. Give one not already named.",
    "Alcohol-use disorder/alcohol dependence is a likely intended answer; a clinician should assess the person rather than infer a diagnosis from one sign.",
    "Alcohol impairs reaction time, attention, coordination and judgement; he should not drive after drinking or when impaired. Suggest safe alternatives such as a designated sober driver.",
    "Advise avoiding alcohol during pregnancy because it can affect fetal growth and brain development; no safe amount or timing is established. Offer nonjudgmental antenatal support.",
  ],
  [
    "Follow A–C in the sewage-treatment diagram: identify each stage/process from the original figure, such as screening/settling, biological treatment and final clarification/disinfection. Match descriptions to the actual labels, not a generic plant layout.",
    "A disinfectant is a chemical/agent used on non-living surfaces or materials to inactivate many microorganisms; it is not the same as sterilization.",
    "Spraying landfill broadly with disinfectant can harm non-target organisms and beneficial decomposers, contaminate soil/water and fail to address the source of pests/odour. Targeted, approved pest control and waste management are safer; explain why blanket spraying is unsuitable.",
    "Plastics persist because they are not readily biodegradable, occupy landfill space and may fragment or release pollutants; they do not rapidly decompose like organic waste.",
    "Reduce single-use plastics, reuse items and recycle suitable plastics; improve collection and material recovery. Give one relevant strategy.",
  ],
  [
    "A carrier is a person who harbours a pathogen and can transmit it, sometimes without symptoms. For cholera, a person may shed Vibrio cholerae in faeces; not all carriers are asymptomatic.",
    "Floods can damage water/sewage systems and mix faeces with drinking water or food; ingestion of water/food contaminated by Vibrio cholerae can cause cholera. Explain sanitation disruption and exposure, not casual contact.",
    "Start oral rehydration solution promptly if cholera is suspected and seek urgent medical care; severe dehydration requires rapid professional treatment. Do not delay care or prepare an improvised solution with inaccurate measurements.",
    "ORS replaces water and electrolytes lost in diarrhoea and helps prevent/treat dehydration while care is arranged. Severe cases may need intravenous fluids and other clinician-directed care.",
  ],
  [
    "Veins generally have thinner walls, larger lumens and valves; arteries have thicker elastic/muscular walls and smaller lumens. Veins return blood to the heart at lower pressure; arteries carry blood away from the heart at higher pressure. Cover both structure and function.",
    "The right atrium has thin walls and receives blood from the venae cavae, then passes it through the tricuspid valve to the ventricle. The right ventricle has thicker muscle than the atrium to pump blood to the lungs, but thinner than the left ventricle because pulmonary resistance is lower. Relate each structure to its job.",
  ],
  [
    "A characteristic shared by plants and animals is cellular respiration, growth, reproduction or sensitivity. A characteristic not shared in the school comparison may be photosynthesis/cellulose cell wall (plants) or locomotion/ingestion (animals); explain carefully because some plants move and some animals have complex nutrition.",
    "A plant cell has a cell membrane, cytoplasm, nucleus, mitochondria, ribosomes, cellulose cell wall, chloroplasts in photosynthetic cells and a large permanent vacuole. Describe shape/arrangement as appropriate.",
    "Diffusion: moves gases/nutrients into cells and CO₂/wastes out. Osmosis: brings water into root hairs/cells and supports turgor. Active transport: takes mineral ions into root hairs against gradients and loads materials where needed. Explain each process and its role in plant growth; avoid implying one process performs all transport.",
    "A leaf is broad/has large surface area, thin, has stomata and air spaces, and mesophyll cells near air pathways. Name a feature that shortens diffusion distance or increases surface area.",
  ],
  [
    "For near vision, ciliary muscles contract, suspensory ligaments slacken and the lens becomes rounder/thicker, increasing refraction. For distant vision, ciliary muscles relax, ligaments tighten and the lens flattens. Light is focused on the retina.",
    "The focusing adjustment is accommodation.",
    "Children/young people usually have a more flexible lens and can accommodate more; with age the lens stiffens and near point moves farther away (presbyopia). Individual variation exists.",
    "Long-sightedness (hyperopia) may result from a shorter eyeball or insufficient optical power, causing near images to focus behind the retina unless accommodation compensates.",
    "In hyperopia, near rays would focus behind the retina; a converging/convex lens adds refractive power and helps focus the image on the retina. An eye-care professional determines correction.",
    "Astigmatism is uneven curvature of the cornea or lens causing different focus in different meridians and blurred/distorted vision. It can be corrected with cylindrical/toric lenses or, for suitable patients, specialist procedures.",
  ],
  [
    "AIDS is a group of conditions resulting from advanced HIV infection that has severely weakened immune function; HIV is the virus, AIDS the advanced syndrome/stage.",
    "Human immunodeficiency virus (HIV).",
    "HIV spreads through certain body fluids: unprotected sexual exposure, infected blood/shared injection equipment, and parent-to-child during pregnancy, birth or breastfeeding. Give three routes; not through hugging, shared utensils or casual contact.",
    "HIV enters through mucous membranes or directly into the bloodstream via infected fluids; it targets CD4 T cells. Explain a valid entry route without stigma.",
    "HIV infects CD4 T cells and integrates its genetic material; without effective treatment viral replication gradually damages immune function, allowing opportunistic infections/cancers and meeting clinical AIDS criteria. ART can suppress HIV and prevent progression; progression is not inevitable with effective treatment.",
    "Reasons include protecting public health, reducing stigma and discrimination, supporting testing/treatment access, preventing transmission and supporting families/health services. Give three grounded concerns, not fear or blame.",
  ],
  [
    "Boiling and approved household disinfection/filtration are valid home methods. Use safe storage after treatment to prevent recontamination.",
    "Human activities include sewage discharge, fertiliser/pesticide runoff, industrial effluent, deforestation/erosion and over-extraction. List three.",
    "For each listed activity, explain a distinct effect such as pathogens/nutrients in sewage, eutrophication from fertiliser, toxic chemicals from industry, sediment from erosion, or reduced supply from over-extraction. Match one paragraph to each activity and avoid repeated effects.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2007, session: "MJ", title: "May/June 2007 · Paper 2",
  duration: 120, totalMarks: 140, sectionRequirements: { 1: 10, 2: 2 },
  selectionInstructions: "Answer all ten questions in Section A and any two questions in Section B.",
  sectionNames: ["", "Compulsory questions", "Essay questions"],
  source: {
    filename: "CSEC Human and Social Biology P2 2007 MJ.pdf",
    uniqueQuestionPdfPages: [[2], [3], [4], [5], [6], [7], [8], [9, 10], [10], [11, 12], [12], [13], [13], [13]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2007-MJ-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "7832642b164a0e3fcfd6f5ff2c80159aa47cad7408fee79ee09622cdb2cce295",
    scientificReviewSources: [
      { url: "https://www.cxc.org/SiteAssets/2007SchoolReports/2007JunHumanSocBio.pdf", publisher: "Caribbean Examinations Council", reviewed: "2026-11-27", appliesTo: "Paper 2 questions 1–14", note: "The May/June 2007 examiner report informs expected responses and misconceptions; this SPARK-authored guide is not an official CXC marking scheme." },
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/cholera", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "9", note: "Cholera transmission, oral rehydration and urgent-care context." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/hiv-aids", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "13", note: "HIV transmission, treatment and non-stigmatizing prevention information." },
      { url: "https://www.who.int/news-room/fact-sheets/detail/alcohol", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "7", note: "Alcohol-related harm and pregnancy context." },
      { url: "https://www.cdc.gov/tb/about/index.html", publisher: "Centers for Disease Control and Prevention", reviewed: "2026-11-21", appliesTo: "13", note: "TB is a distinct airborne infection; immunosuppression increases risk of active disease." },
    ],
    editorialNotes: [
      "The CXC examiner report clarifies key source-specific expectations: producer-to-consumer food-chain principles and pesticide accumulation, bone as living tissue, reflex-arc order, gaseous exchange at alveoli, bile-salt-assisted fat-soluble vitamin absorption, renal hydrogen-ion excretion, anaerobic/aerobic sewage treatment roles, faecal contamination in cholera outbreaks, and the distinction between structure/function in blood vessels and heart chambers.",
      "The examiner report is historical evidence, not current medical advice. Use current first-aid guidance for resuscitation; current oral rehydration and urgent-care guidance for suspected cholera; and non-stigmatizing, treatment-aware HIV information. Avoid historical claims that HIV progression to AIDS is inevitable.",
      "Question 4(c) concerns resuscitation. Review guidance must use current first-aid protocols and distinguish respiratory arrest from cardiac arrest.",
      "Question 13 preserves historical HIV/AIDS terminology. Review guidance must distinguish the virus from the syndrome, explain that progression is not inevitable with effective treatment and use respectful language.",
      "Question 1(c) preserves the printed chicken–fox–lion chain as a simplified examination model; do not present it as a typical Caribbean ecological relationship.",
      "SPARK-authored teaching guidance covers all 61 response parts. It is not an official CXC scheme; written grading remains disabled pending calibration. The guide corrects outdated source claims about HIV, alcohol, cholesterol/ecology, resuscitation, sewage and plant physiology while retaining the original examination content.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, group: index < 10 ? 1 : 2, compulsory: index < 10,
    id: `hsb-${sitting}-q${index + 1}`, number: index + 1,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks, guidance: answerGuidance[index][partIndex], ...response,
      authoredMarkingCriteria: [{ marks, description: `Award up to ${marks} mark(s) for distinct, relevant points consistent with the answer guide: ${answerGuidance[index][partIndex]}`, authoredBySpark: true, sourceSchemeVerified: false }],
    })),
  })),
};
