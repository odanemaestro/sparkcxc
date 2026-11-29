import figures from "./hsbArchiveFigures.json";
import reviews from "./hsbArchive2026Paper1Review";

const art = figures["2026-mj-p1"];
const letters = ["A", "B", "C", "D"];
const rows = [
  [1, "The change in the red blood cell shown in II occurs because water", ["enters the cell by osmosis", "leaves the cell by osmosis", "enters the cell by diffusion", "leaves the cell by diffusion"], "red-blood-cells", 2, {
    sourceIntro: "Item 1 refers to the following diagrams which show a red blood cell before and after being placed in a concentrated salt solution for one hour.",
  }],
  [2, "Which of the following features is NOT common to all living organisms?", ["Using food to produce energy", "Producing identical cells in reproduction", "Getting rid of metabolic waste products", "Releasing energy by a process of respiration"], null, 2],
  [3, "The MAIN function of the visking tube is to act as a", ["plastic barrier", "impermeable barrier", "permeable membrane", "semipermeable membrane"], "visking-tube", 2, {
    sourceIntro: "Item 3 refers to the following diagram in which osmosis is demonstrated.",
  }],
  [4, "Which of the following factors is NOT necessary for photosynthesis to take place?", ["Water", "Oxygen", "Sunlight", "Carbon dioxide"], null, 2],
  [5, "Which organelle in muscle cells provides energy for contraction?", ["Nucleus", "Myofibril", "Ribosome", "Mitochondrion"], null, 3],
  [6, "Which of the following statements is NOT true of anaemia?", ["It is caused by the presence of an extra chromosome.", "It is caused by a lack of iron compounds in the diet.", "It can be treated by eating green vegetables, liver and egg yolk.", "It results from the manufacture of an inadequate number of red blood cells."], null, 3],
  [7, "Which of the following reagents gives a positive test for the main food present in a slice of baked potato?", ["Biuret", "Ethanol", "Iodide solution", "Benedict’s solution"], null, 3],
  [8, "Which of the following foods would BEST prevent constipation?", ["Chicken soup", "Vegetable rice and fish", "Fruit and vegetable salad", "Wholewheat bread and cheese"], null, 3],
  [9, "Which of the foods above is MOST likely a cereal?", letters, "food-composition", 3, {
    sourceIntro: "Items 9 and 10 refer to the following bar chart which shows the composition of four foods.",
  }],
  [10, "Which of the foods above is NOT suitable for a person suffering from arteriosclerosis?", letters, "food-composition", 3, {
    sourceIntro: "Items 9 and 10 refer to the following bar chart which shows the composition of four foods.",
  }],
  [11, "Which of the following are properties of enzymes?\n\nI. They mostly work on only one substrate.\nII. They are not affected by temperature.\nIII. They work best at a particular pH.", ["I and II only", "I and III only", "II and III only", "I, II and III"], null, 4],
  [12, "Lisa has BMI of 24.5. She is considered to be", ["underweight", "normal weight", "overweight", "obese"], null, 4, {
    sourceIntro: "Item 12 refers to the following table which shows categories of body mass index (BMI).\n\nThe BMI categories are as follows.",
    tables: [{ caption: "", rowHeading: "Category", columns: ["BMI"], rows: [["Underweight", "<18.5"], ["Normal weight", "18.5–24.9"], ["Overweight", "25–29.9"], ["Obese", ">30"]] }],
  }],
  [13, "Which of the following types of teeth is BEST adapted for tearing tough pieces of food?", ["Molar", "Incisor", "Canine", "Premolar"], null, 4],
  [14, "Which of the following vitamins is water-soluble?", ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin E"], null, 4],
  [15, "The process of egestion is defined as the removal of", ["toxic waste", "non-toxic waste", "metabolic waste", "undigested waste"], null, 4],
  [16, "Which row in the table above correctly matches the structure with its function?", letters, null, 4, {
    sourceIntro: "Item 16 refers to the following table which shows functions of some of the structures of the respiratory system.",
    tables: [{ caption: "", rowHeading: "", columns: ["Structure", "Function"], rows: [["A", "Epiglottis", "Vibrates to make sounds"], ["B", "Larynx", "Protects lungs and heart"], ["C", "Bronchus", "Facilitates the passage of air to lungs"], ["D", "Ribcage", "Prevents food from entering trachea"]] }],
  }],
  [17, "While climbing up a mountain, a group of hikers finds that breathing becomes difficult. This is MOST likely because", ["the air is colder", "the air pressure decreases", "they become tired from the long walk", "they lose too much water by sweating"], null, 5],
  [18, "The equation for aerobic respiration is", ["C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy", "C₆H₁₂O₆ + 6CO₂ → 6O₂ + 6H₂O + energy", "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + energy", "C₆H₁₂O₆ → 2C₃H₆O₃ + energy"], null, 5],
  [19, "During respiration, the release of energy in a cell occurs when", ["ATP is converted to ADP", "ADP is converted to ATP", "ADP is converted to lactic acid", "ATP and oxygen form oxyhaemoglobin"], null, 5],
  [20, "Capillaries have very thin walls which have only one layer of cells. This is to allow the", ["slow diffusion of gases and glucose", "rapid diffusion of gases and glucose", "rapid diffusion of protein and fats", "slow diffusion of protein and fats"], null, 5],
  [21, "Which of the following are true about phagocytes?\n\nI. Have a rounded nucleus\nII. Engulf and ingest bacteria\nIII. Are a type of white blood cell", ["I and II only", "I and III only", "II and III only", "I, II and III"], null, 5],
  [22, "The left side of the heart has a thicker muscular wall in order to", ["pump blood to the lungs", "receive blood from the lungs", "pump blood to the rest of the body", "receive blood from the rest of the body"], null, 5],
  [23, "Which sequence of events needs to occur in order for a blood clot to form?", ["Thromboplastin → prothrombin → thrombin → fibrinogen → fibrin", "Prothrombin → thromboplastin → thrombin → fibrinogen → fibrin", "Fibrinogen → fibrin → thrombin → prothrombin → thromboplastin", "Thromboplastin → thrombin → fibrin → prothrombin → fibrinogen"], null, 5],
  [24, "Coronary thrombosis occurs when", ["the valves in the heart stop working", "there is too much blood flowing through the heart", "a coronary artery becomes blocked with a blood clot", "the coronary vein becomes blocked with a blood clot"], null, 5],
  [25, "Which of the following is a tough, flexible, fibrous connective tissue that joins two bones to form a stable joint?", ["Muscle", "Tendon", "Cartilage", "Ligament"], null, 6],
  [26, "Which of the following joints allows movement in all directions?", ["Knee", "Ankle", "Elbow", "Shoulder"], null, 6],
  [27, "Which of the following combinations correctly identifies the bones labelled X, Y and Z?", letters, "leg-bones", 6, {
    sourceIntro: "Item 27 refers to the following diagram of part of the human skeleton.",
    optionsTable: { caption: "", rowHeading: "", columns: ["Bone X", "Bone Y", "Bone Z"], rows: [["A", "Tibia", "Femur", "Fibula"], ["B", "Femur", "Tibia", "Fibula"], ["C", "Fibula", "Tibia", "Femur"], ["D", "Femur", "Fibula", "Tibia"]] },
  }],
  [28, "The biceps are attached to the radius in the area known as the", ["point of insertion", "point of origin", "ligament", "tendon"], "biceps", 6, {
    sourceIntro: "Item 28 refers to the following diagram which shows the biceps attached to the top and bottom of a bone.",
  }],
  [29, "Liam notices that his face is flushed (red) after playing football. Which of the following processes causes his face to be flushed?", ["Insulation", "Evaporation", "Vasodilation", "Vasoconstriction"], null, 6],
  [30, "Which labelled part collects filtrate from the glomerulus?", letters, "kidney-tubule", 7, {
    sourceIntro: "Items 30 and 31 refer to the following simplified diagram of a kidney tubule.\n\nIn answering Items 30 and 31, each labelled part may be used once, more than once or not at all.",
  }],
  [31, "Which labelled part brings blood to the glomerulus?", letters, "kidney-tubule", 7, {
    sourceIntro: "Items 30 and 31 refer to the following simplified diagram of a kidney tubule.\n\nIn answering Items 30 and 31, each labelled part may be used once, more than once or not at all.",
  }],
  [32, "Which of the following structures of the skin causes its hair to stand on end?", ["Hair follicle", "Nerve ending", "Erector muscle", "Pacinian corpuscle"], null, 7],
  [33, "Which labelled part is the axon?", ["I", "II", "III", "IV"], "motor-neurone", 7, {
    sourceIntro: "Item 33 refers to the following diagram of a motor neurone.",
  }],
  [34, "The central nervous system is made up of the", ["brain and spinal cord", "brain and spinal nerves", "brain and cranial nerves", "spinal cord and cranial nerves"], null, 8],
  [35, "Which of the following is an involuntary action?", ["Eating", "Walking", "Peristalsis", "Riding a bicycle"], null, 8],
  [36, "The part labelled X is the", ["iris", "cornea", "ciliary muscle", "circular muscle"], "eye", 8, {
    sourceIntro: "Item 36 refers to the following diagram of a longitudinal section through a human eye.",
  }],
  [37, "Which row in the table above correctly matches the endocrine gland with the hormone it secretes?", letters, null, 8, {
    sourceIntro: "Item 37 refers to the following table which shows endocrine glands and hormones they secrete.",
    tables: [{ caption: "", rowHeading: "", columns: ["Endocrine Gland", "Hormone"], rows: [["A", "Adrenal gland", "Insulin"], ["B", "Pancreas", "Thyroxine"], ["C", "Ovary", "Progesterone"], ["D", "Thyroid", "Growth hormones"]] }],
  }],
  [38, "The MAIN reason for practising family planning is to", ["make families healthier", "improve the economy of a country", "give family members more leisure time", "ensure sufficient resources for each family member"], null, 9],
  [39, "Which of the following birth control methods is considered the LEAST reliable?", ["Rhythm", "Condom", "Oral contraceptive", "Intrauterine device"], null, 9],
  [40, "Implantation occurs when the fertilized ovum", ["is in the oviduct", "reaches the uterus", "reaches the cervix", "is embedded in the uterus wall"], null, 9],
  [41, "Which of the following methods of female contraception functions by preventing sperm from entering the uterus?", ["Barrier", "Natural", "Surgical", "Hormonal"], null, 9],
  [42, "Which of the following are true about the fallopian tube?\n\nI. Produces the ovum\nII. Site where fertilization of the ovum occurs\nIII. Facilitates the passage of the ovum to the uterus", ["I and II only", "I and III only", "II and III only", "I, II and III"], null, 9],
  [43, "Which of the following is an example of genetic engineering?", ["Using stem cells to produce organs", "Tissue culture in banana production", "Cloning of high-producing animals", "Production of insulin by E. coli bacteria"], null, 9],
  [44, "Which of the following offspring inherited the homozygous recessive genotype?", ["K", "L", "M", "N"], "blood-group-cross", 10, {
    sourceIntro: "Item 44 refers to the following genetic cross which shows the inheritance of blood groups in humans. Alleles A and B are codominant to each other and both are dominant to O.",
  }],
  [45, "Chromosomes are made up of protein and", ["DNA", "RNA", "starch", "fat"], null, 10],
  [46, "Which of the following occurs when a zygote receives ONE extra chromosome?", ["A gene mutation", "Sex-linked inheritance", "Incomplete dominance", "A chromosomal mutation"], null, 10],
  [47, "Beriberi is an example of a disease that is classified as", ["hereditary", "pathogenic", "sexually transmitted", "nutritional deficiency"], null, 10],
  [48, "Good health may be BEST defined as", ["a state of complete physical and economic well-being", "a state of complete physical, social and mental well-being", "the absence of disease, as well as complete social well-being", "the absence of disease, as well as complete physical well-being"], null, 10],
  [49, "Which of the following organisms is the causative agent for cholera?", ["Virus", "Fungus", "Flatworm", "Bacterium"], null, 10],
  [50, "Which of the following cells does the AIDS virus attack?", ["Phagocytes", "Erythrocytes", "Lymphocytes", "Thrombocytes"], null, 11],
  [51, "Which of the following stages are found in or on water?", ["II and III only", "III and IV only", "I, III and IV only", "II, III and IV only"], "mosquito-cycle", 11, {
    sourceIntro: "Item 51 refers to the following diagram which shows the stages in the life cycle of the mosquito.",
  }],
  [52, "Which of the following symptoms causes the MOST injury to a person suffering from dengue fever?", ["Muscle pain", "Aching joint", "Abdominal pain", "Internal haemorrhaging"], null, 11],
  [53, "Which of the following types of immunity occurs when a baby receives antibodies from its mother before birth?", ["Natural active", "Natural passive", "Artificial active", "Artificial passive"], null, 11],
  [54, "Contamination of water sources is detrimental to humans because of the spread of water-borne diseases such as", ["rabies", "cholera", "influenza", "tuberculosis"], null, 11],
  [55, "Water pollution may be controlled by", ["educating the public and implementing laws", "using nitrate fertilizers on crops planted near rivers", "washing in rivers using detergents containing phosphates", "pouring sewage into rivers after bacterial decomposition"], null, 11],
  [56, "Recycling may BEST be defined as", ["using a collected resource over and over in the same form", "reprocessing a collected resource into new products", "reducing the use of a resource", "chemically altering a resource"], null, 12],
  [57, "What is the effect of carbon monoxide on the human body?", ["Prevents oxygen uptake by blood", "Damages cilia present on the trachea", "Causes eye irritation and reduced visibility", "Has toxic effects on the nervous system"], null, 12],
  [58, "Which of the following is the correct sequence when testing water for bacteria?\n\nI. Examine the agar in the petri dish for the presence of coliform colonies.\nII. Incubate the petri dish at 35 °C for 24 hours.\nIII. Place collected water in a sterile bottle.\nIV. Pour the water onto sterile agar in a sterile petri dish.", ["I, II, III, IV", "II, III, I, IV", "III, IV, II, I", "IV, I, II, III"], null, 12],
  [59, "Transpiration is represented by", ["I", "II", "III", "IV"], "water-cycle", 12, {
    sourceIntro: "Item 59 refers to the following diagram of the water cycle.",
  }],
  [60, "Which of the following is an example of a non-biodegradable pollutant?", ["Lead", "Paper", "Cotton", "Sewage"], null, 13],
];

export default {
  id: "hsb-2026-mj-p1", paper: 1, year: 2026, session: "MJ",
  title: "May/June 2026 · Paper 1", duration: 75, totalMarks: 60, allQuestions: true,
  source: {
    filename: "CSEC Human and Social Biology P1 2026 MJ.pdf",
    transcriptionVerified: true,
    figuresVerified: true,
    answerKeySource: "SPARK-authored review; not an official CXC marking scheme",
    answerKeyVerified: true,
    notes: ["Question 7 option C says ‘Iodide solution’ in the source. The wording is preserved.", "The BMI table’s >30 boundary is reproduced as printed."],
  },
  questions: rows.map(([number, prompt, options, figure, sourcePage, extra]) => ({
    id: `hsb-2026-mj-p1-q${number}`, number, prompt, options, marks: 1, sourcePage,
    ...(figure ? { figures: [art[figure]] } : {}), ...extra,
    ...(extra?.sourceIntro ? { source: extra.sourceIntro } : {}),
    ...(options === letters ? { optionsAreReferences: true } : {}),
    ...reviews.find(review => review.number === number),
    reviewNote: reviews.find(review => review.number === number)?.explanation,
  })),
};
