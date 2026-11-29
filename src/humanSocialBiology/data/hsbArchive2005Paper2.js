import figures from "./hsbArchiveFigures.json";
import { HSB_2005_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2005Paper2AuthoredScheme";

const sitting = "2005-mj-p2";
const art = figures[sitting];
const boneParts = ["Cartilage", "Cancellous bone", "Compact bone", "Fatty marrow"];

const questions = [
  {
    prompt: "The movement of ions and other materials across membranes is extremely important in biological systems. Materials can normally be moved by osmosis, simple diffusion and active transport.",
    parts: [
      ["(a)", "Complete the following statement:\n\nIn simple diffusion, the higher the __________, the __________ the rate of movement.", 2, { responseLabels: ["First blank", "Second blank"] }],
      ["(b)(i)", "Briefly explain the term ‘active transport’.", 2],
      ["(b)(ii)", "Give an example of active transport.", 1],
      ["(c)", "Define the term ‘osmosis’.", 2],
      ["(d)", "Complete the following statements:\n\nWhen a peeled potato is placed in distilled water it will __________ as a result of osmosis.\n\nIf some salt is added to the water the potato will __________.", 2, { responseLabels: ["In distilled water", "After salt is added"] }],
      ["(e)", "A drop of ink is placed in a glass of pure, clear water, and after a while all the water turns blue. This spread is as a result of __________.", 1],
    ],
  },
  {
    prompt: "Figure 1 shows a section through the head of a femur.", figures: [art.femur],
    parts: [
      ["(a)(i)", "By means of a line and a label, show on the diagram EACH of the following parts:\n\na) Cartilage\nb) Cancellous (spongy) bone\nc) Compact bone\nd) Fatty marrow", 4, { drawing: true, background: art.femur, responseType: "diagram-labels" }],
      ["(a)(ii)", "Describe the function of EACH of the parts labelled in (a)(i) above.", 4, { responseLabels: boneParts }],
      ["(b)", "Give TWO reasons for the elasticity of cartilage.", 2],
    ],
  },
  {
    prompt: "Figure 2 represents a horizontal section through the eye.", figures: [art.eye],
    parts: [
      ["(a)", "Name the parts labelled A, B, C and D.", 4, { responseLabels: ["A", "B", "C", "D"] }],
      ["(b)", "Name the part of the eye which decreases in size when a bright light is shone into the eye.", 1],
      ["(c)", "Explain why objects in dim light are seen more clearly from the corner of the eye.", 1],
      ["(d)", "Explain how the eye is nourished.", 2],
      ["(e)", "Describe how images are formed on the retina.", 2],
    ],
  },
  {
    prompt: "Figure 3 shows drawings of blood cells.", figures: [art["blood-cells"]],
    parts: [
      ["(a)", "Identify the blood cells, X, Y and Z in Figure 3.", 3, { responseLabels: ["X", "Y", "Z"] }],
      ["(b)", "Describe oxygen transport in the red blood cell.", 3],
      ["(c)(i)", "What is the liquid part of the blood called?", 1],
      ["(c)(ii)", "Distinguish between the part named in (c)(i) and serum.", 1],
      ["(d)", "Distinguish between the functions of the blood and the circulation of the blood.", 2],
    ],
  },
  {
    prompt: "Glucose → lactic acid → carbon dioxide and water",
    parts: [
      ["(a)(i)", "With reference to the above equation, identify EACH of the following processes:\n\nAnaerobic respiration:", 1],
      ["(a)(ii)", "Aerobic respiration:", 1],
      ["(b)(i)", "Explain EACH of the following processes:\n\nAnaerobic respiration", 3],
      ["(b)(ii)", "Aerobic respiration", 3],
      ["(c)", "Explain the concept of oxygen debt.", 2],
    ],
  },
  {
    prompt: "Figure 4 shows parts of the alimentary canal.", figures: [art["alimentary-canal"]],
    parts: [
      ["(a)", "Name EACH of the parts labelled E, F and G.", 3, { responseLabels: ["E", "F", "G"] }],
      ["(b)(i)", "Name the substance that is stored in G.", 1],
      ["(b)(ii)", "State TWO functions of the substance named in (b)(i).", 2],
      ["(c)", "Name TWO enzymes produced by the part labelled H in Figure 4, and the substrate on which EACH of these enzymes act.", 4, { responseLabels: ["Name of enzyme 1", "Substrate 1", "Name of enzyme 2", "Substrate 2"] }],
    ],
  },
  {
    parts: [
      ["(a)", "Choose the word from the brackets at the end of the statement, to complete the statement correctly.\n\nThe rhythm method is an example of a/an __________ method of birth control, while contraceptive pills are an example of a/an __________ method of birth control.\n\n(artificial, natural, surgical)", 2, { responseLabels: ["Rhythm method", "Contraceptive pills"] }],
      ["(b)", "What is meant by the ‘safe period’ in reproduction?", 1],
      ["(c)", "Which days of the menstrual cycle are considered NOT safe?", 1],
      ["(d)", "Explain TWO ways in which contraceptive pills prevent pregnancy.", 2],
      ["(e)", "In pregnancy, explain how the structure of the placenta is related to its function.", 4],
    ],
  },
  {
    parts: [
      ["(a)", "Briefly describe DNA and explain its function.", 3],
      ["(b)(i)", "Explain what is meant by EACH of the following terms:\n\nHomozygous", 1],
      ["(b)(ii)", "Dominance", 1],
      ["(c)(i)", "With the aid of a diagram, determine the inheritance of eye-colour for a homozygous male with brown eyes mating with a homozygous female with blue eyes. Brown eye-colour is dominant over blue eye-colour.", 3, { drawing: true }],
      ["(c)(ii)", "What is the phenotype of the F1 generation in (c)(i)?", 1],
      ["(c)(iii)", "What proportion of the F1 generation will be homozygous recessive?", 1],
    ],
  },
  {
    parts: [
      ["(a)", "Drug abuse is a common societal problem. Name THREE drugs which are commonly abused.", 3],
      ["(b)(i)", "What is the effective ingredient in alcoholic drinks?", 1],
      ["(b)(ii)", "Describe ONE social impact of alcohol abuse on the family.", 1],
      ["(c)", "Explain how alcohol acts on the human body.", 5],
    ],
  },
  {
    prompt: "One of the problems created by modern man is the greenhouse effect.",
    parts: [
      ["(a)(i)", "What causes the greenhouse effect?", 2],
      ["(a)(ii)", "What is the initial consequence of the greenhouse effect?", 2],
      ["(a)(iii)", "State ONE health consequence of the thinning of the ozone layer.", 1],
      ["(b)(i)", "Name TWO sources of atmospheric (air) pollution.", 2],
      ["(b)(ii)", "Which THREE dilute acids are produced by water in the atmosphere combining with the pollutants named in (b)(i)?", 3],
    ],
  },
  {
    parts: [
      ["(a)", "Define the term ‘hormone’.", 2],
      ["(b)", "Describe the role of hormones in the regulation of the menstrual cycle.", 9],
      ["(c)", "Which is faster, nervous control or hormonal action? Explain your answer.", 9],
    ],
  },
  {
    prompt: "Figure 5 shows a simplified drawing of a human heart.", figures: [art.heart],
    parts: [
      ["(a)", "Copy Figure 5 on your answer page. On your drawing:\n\n(i) Label EACH of the structures, A, B, C and D in Figure 5. [4 marks]\n\n(ii) Shade the part of the heart which is associated with oxygenated blood. [1 mark]\n\n(iii) Label the atria and ventricles. [2 marks]", 7, { drawing: true, background: art.heart, responseType: "diagram-labels" }],
      ["(b)", "Compare the relative thickness of the walls of the atria and ventricles.", 3],
      ["(c)", "Describe the role played by the different parts of the heart in the circulation of blood.", 10],
    ],
  },
  {
    parts: [
      ["(a)", "With the aid of diagrams, describe cell division by the process of mitosis.", 15, { drawing: true }],
      ["(b)", "State TWO main differences between mitosis and meiosis.", 2],
      ["(c)", "Explain how gender is determined in humans.", 3],
    ],
  },
  {
    parts: [
      ["(a)", "Define the term ‘obesity’.", 2],
      ["(b)", "State FOUR main causes of obesity.", 4],
      ["(c)", "Explain how hypertension can become a complication of obesity.", 4],
      ["(d)", "Explain what is meant by lifestyle changes, and discuss how lifestyle changes can be used in treating obesity.", 10],
    ],
  },
];

const answerGuidance = [
  [
    "The steeper the concentration gradient, the faster the net rate of simple diffusion, all else equal. Temperature, surface area and diffusion distance also affect rate.",
    "Active transport moves substances across a membrane against a concentration gradient using energy (ATP) and carrier proteins.",
    "Examples include active mineral-ion uptake by root hair cells, glucose absorption against a gradient, or the sodium–potassium (Na+/K+) pump. Name the process, not just a location.",
    "Osmosis is net movement of water through a selectively permeable membrane from higher water potential (more dilute solution) to lower water potential (more concentrated solution).",
    "In distilled water the potato gains water and becomes firm/swollen as water enters by osmosis. Adding salt lowers water potential outside, so water leaves and the potato becomes flaccid/shrinks. State both changes.",
    "The ink spreads through water by diffusion from higher concentration to lower concentration.",
  ],
  [
    "Use the femur crop and label cartilage over the bone end, cancellous/spongy bone within the epiphysis, compact bone in the dense shaft wall and fatty marrow in the medullary cavity. Follow the exact figure boundaries.",
    "Cartilage cushions bone ends and reduces friction; cancellous bone provides light support and contains marrow spaces; compact bone provides strength/protection; fatty marrow stores fat/energy. Match each named part to function.",
    "Cartilage is elastic because its matrix contains collagen fibres and proteoglycan-rich ground substance that can deform and spring back; it has no mineralised rigid matrix like bone. Give two material/structural reasons.",
  ],
  [
    "Identify A–D using the eye crop's leader lines. Follow the original diagram's labels; accept anatomically equivalent terms and avoid substituting letters from another eye figure.",
    "The pupil decreases in size in bright light; the iris muscles constrict it.",
    "The retina's peripheral region contains more rods, which are more sensitive in dim light; looking slightly away from an object can place its image on rod-rich peripheral retina.",
    "The cornea and lens are avascular; nutrients/oxygen reach them mainly by diffusion from aqueous humour (and the cornea also from tears). The retina has its own blood supply. Explain the route to the relevant eye tissues.",
    "The cornea and lens refract light to focus an inverted, diminished image on the retina. Photoreceptors convert light to nerve signals that travel through the optic nerve to the brain.",
  ],
  [
    "Use the blood-cell figure and its labels to identify X, Y and Z. Common cells are red cells, white cells and platelets; match each letter to its appearance in the supplied crop.",
    "Oxygen diffuses into red cells in lung capillaries and binds reversibly to haemoglobin to form oxyhaemoglobin; it dissociates in tissues where oxygen is lower and is used in respiration.",
    "The liquid part of whole blood is plasma.",
    "Serum is plasma after clotting factors (especially fibrinogen) have been removed/used during clotting; plasma contains clotting factors.",
    "Blood is the fluid tissue carrying cells and dissolved substances; circulation is the movement of blood through the heart and vessels around the body. Distinguish the medium from the process/system.",
  ],
  [
    "The first step, glucose → lactic acid, represents anaerobic respiration in human muscle.",
    "The second step, lactic acid → carbon dioxide and water, represents aerobic oxidation of lactate during recovery; aerobic respiration of glucose is usually summarized glucose + oxygen → carbon dioxide + water.",
    "Anaerobic respiration in human muscle breaks down glucose without oxygen, releasing a small amount of ATP and producing lactate. It can contribute when ATP demand is high.",
    "Aerobic respiration uses oxygen to oxidise glucose, producing carbon dioxide and water and transferring energy to ATP. It occurs mainly through glycolysis, link reaction, Krebs cycle and oxidative phosphorylation across cytoplasm/mitochondria.",
    "Oxygen debt is the extra oxygen consumed after strenuous exercise to restore resting conditions, including oxidising/processing lactate, restoring oxygen stores and ATP/phosphocreatine. Modern physiology treats recovery as more complex than simply ‘repaying’ lactate.",
  ],
  [
    "Identify E, F and G from the alimentary-canal figure's leader lines; match labels to the source image rather than assume a standard order.",
    "If G is the gall bladder, it stores and concentrates bile made by the liver. Verify the label on the supplied crop.",
    "Bile emulsifies fats into small droplets and helps neutralise acidic chyme, supporting lipase activity. Give two functions of bile.",
    "The pancreas (H) produces amylase acting on starch and lipase acting on fats; it also produces proteases acting on proteins. Give two enzyme-substrate pairs.",
  ],
  [
    "The rhythm method is natural; contraceptive pills are artificial/hormonal.",
    "The ‘safe period’ is a predicted part of the menstrual cycle when pregnancy is considered less likely, but ovulation timing varies and calendar estimates can fail. It is not guaranteed contraception and does not protect against STIs.",
    "The days around ovulation are more fertile/‘not safe’, but the fertile window varies; sperm may survive for several days. Avoid giving a universal fixed day range as reliable for every cycle.",
    "Combined pills mainly suppress ovulation and also thicken cervical mucus/alter the uterine lining. Correct, consistent use matters; method-specific advice should come from a qualified provider.",
    "Placenta has a large folded surface and thin exchange barrier with maternal/fetal capillaries close together, enabling diffusion/transport of oxygen, nutrients and wastes. Maternal and fetal blood normally remain separate; the umbilical cord connects fetal circulation to placenta.",
  ],
  [
    "DNA is a double-stranded molecule of nucleotides arranged as a helix; it stores genetic information and provides instructions for making RNA/proteins.",
    "Homozygous means carrying two identical alleles of a gene, such as BB or bb.",
    "Dominance describes an allele whose effect appears in a heterozygote in a given model; it does not mean the allele is more common or stronger.",
    "Under the simplified model, homozygous brown male BB × homozygous blue female bb gives gametes B and b and all F₁ offspring Bb.",
    "All F₁ offspring are brown-eyed under the stated dominant-recessive model.",
    "Zero of the F₁ are homozygous recessive; all are Bb. Human eye colour is polygenic in reality, but follow the paper's simplified model.",
  ],
  [
    "Examples include alcohol, nicotine/tobacco, cannabis, cocaine, opioids or inhalants. Name three commonly abused substances without implying all are used in the same way.",
    "The effective intoxicating ingredient in alcoholic drinks is ethanol (ethyl alcohol).",
    "Alcohol misuse can cause conflict, neglect, financial strain, fear or disrupted caregiving; describe one plausible family impact without blame.",
    "Alcohol depresses central nervous system activity, impairing judgement, coordination and reaction time. Heavy/chronic use can damage liver, brain, heart and other organs and may cause dependence. Avoid stereotyping or diagnosing from one behaviour.",
  ],
  [
    "The natural greenhouse effect occurs because greenhouse gases absorb and re-emit some outgoing infrared radiation; human emissions enhance warming. It is not a literal impermeable ‘blanket’ that traps all heat.",
    "The initial consequence is a rise in average global temperature / warming of Earth's surface and lower atmosphere. Distinguish this from later impacts.",
    "Greater UV-B exposure from ozone depletion can raise risks of skin cancer, cataracts and immune effects. Ozone depletion and climate change are distinct processes.",
    "Sources include vehicle/industrial emissions, power generation, open burning, construction dust or household fuels. Give two.",
    "Sulphur dioxide and nitrogen oxides react with water/oxygen to form sulphurous/sulphuric and nitrous/nitric acids. State three dilute acids with correct names; the exact reaction depends on pollutants and conditions.",
  ],
  [
    "A hormone is a chemical messenger released by endocrine cells/glands into blood and carried to target cells with specific receptors.",
    "FSH stimulates follicle development and oestrogen production; oestrogen helps rebuild uterine lining and feedback-regulates FSH/LH; an LH surge triggers ovulation; corpus luteum secretes progesterone to maintain the lining. If no pregnancy, hormone levels fall and menstruation occurs. Explain the sequence and feedback accurately.",
    "Nervous control is generally faster because electrical impulses travel rapidly along neurones and act locally; hormones travel in blood and often act more slowly but can have longer-lasting/widespread effects. Speed depends on the hormone and response.",
  ],
  [
    "Use the heart diagram to label A–D, shade the oxygenated side (left side anatomically: pulmonary veins, left atrium, left ventricle and aorta), and label both atria and ventricles. Patient left/right is opposite the viewer's view; follow crop orientation.",
    "Atrial walls are thinner because they move blood only into nearby ventricles; ventricular walls are thicker because they pump blood out of the heart. The left ventricular wall is thickest for systemic pressure.",
    "Deoxygenated blood enters the right atrium via venae cavae, passes through tricuspid valve to right ventricle and is pumped through pulmonary artery to lungs. Oxygenated blood returns via pulmonary veins to left atrium, crosses mitral valve to left ventricle and is pumped through aorta to body. Valves prevent backflow; explain the sequence.",
  ],
  [
    "Mitosis: show prophase (chromosomes condense), metaphase (line up), anaphase (sister chromatids separate) and telophase/cytokinesis (two genetically similar daughter cells). Include chromosome movement and labels; DNA replicates in interphase beforehand, not during mitosis.",
    "Mitosis has one division and makes two genetically similar diploid cells; meiosis has two divisions and makes four genetically varied haploid cells. State two differences.",
    "In the simplified XX/XY model, an egg contributes X and sperm contributes X or Y; fertilisation produces XX or XY with roughly equal probability. Sex development is more complex than chromosomes alone, and gender is distinct from chromosomal sex.",
  ],
  [
    "Obesity is excess body fat that can impair health; BMI is a screening measure, not a complete diagnosis and has limits across ages/body types.",
    "Causes include interacting factors such as energy intake/activity, genetics, sleep, medicines, stress, food access, built environment and medical conditions. Give four plausible contributors without blaming individuals.",
    "Obesity is associated with hypertension through increased cardiac workload, vascular resistance, kidney/hormonal and metabolic changes; blood pressure also has many other causes and the outcome is not inevitable.",
    "Lifestyle changes can include sustainable nutrition support, enjoyable regular physical activity, sleep improvement and behaviour/clinical support. Tailor goals with a health professional; avoid crash diets, stigma or promises of cure. Discuss how changes support health and weight management.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2005, session: "MJ", title: "May/June 2005 · Paper 2",
  duration: 120, totalMarks: 140, sectionRequirements: { 1: 10, 2: 2 },
  selectionInstructions: "Answer all ten questions in Section A and any two questions in Section B.",
  sectionNames: ["", "Compulsory questions", "Essay questions"],
  source: {
    filename: "CSEC Human and Social Biology P2 2005 MJ.pdf",
    uniqueQuestionPdfPages: [[2], [3], [4, 5], [5, 6], [7], [8, 9], [9, 10], [10, 11], [11, 12], [12], [13], [13], [14], [14]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2005-MJ-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "bdde14e8b17e6929735ca9304988af7ed0b72d0ce65a00bc1cebef827df75a8d",
    scientificReviewSources: [
      { url: "https://www.cxc.org/SiteAssets/2005SchoolReports/CSEC_2005_HumanandSocBio.pdf", publisher: "Caribbean Examinations Council", reviewed: "2026-11-27", appliesTo: "1(b)(ii), 3(d), 7(b)–(e), 10(a)(iii)", note: "Official examiner report clarifies expected responses and recurring source-era misconceptions; historical clinical framing is not reused as current advice." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/hiv-aids", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "9", note: "HIV distinction, treatment and stigma-free health context." },
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/dengue-and-severe-dengue", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "9", note: "Dengue transmission and prevention." },
      { url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "14", note: "Obesity as a multifactorial health issue and associated risks." },
      { url: "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "9, 13", note: "Appropriate antibiotic use and infection-treatment context." },
    ],
    editorialNotes: [
      "Question 8 uses a single-gene model of eye colour; review guidance must distinguish the question's model from the polygenic inheritance of real human eye colour.",
      "Question 7 uses ‘safe period’. Review guidance must explain cycle variability and avoid implying that calendar estimates guarantee contraception or protect against infections.",
      "Question 10 preserves historical greenhouse wording. Review guidance must distinguish the natural greenhouse effect, its human-caused enhancement and ozone depletion.",
      "Question 13(c) uses ‘gender’ for a question about chromosomal sex determination. Retain the historical wording and explain the biological model accurately in review.",
      "SPARK-authored teaching guidance covers all 61 response parts. It is not an official CXC mark scheme; written grading remains disabled pending calibration. Feedback keeps the eye-colour model separate from real polygenic inheritance and qualifies historical reproductive-health, greenhouse, obesity and diet statements.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, group: index < 10 ? 1 : 2, compulsory: index < 10,
    id: `hsb-${sitting}-q${index + 1}`, number: index + 1,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks, guidance: answerGuidance[index][partIndex], ...response,
      authoredMarkingCriteria: (HSB_2005_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(description => ({
        marks: 1, description, authoredBySpark: true, sourceSchemeVerified: false,
      })),
    })),
  })),
};
