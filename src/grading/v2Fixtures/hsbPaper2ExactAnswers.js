import HSB_P2_AUTHORED_POINT_RULES from "./hsbPaper2AuthoredPointRules";
import HSB_P2_BATCH14_RULES from "./hsbPaper2Batch14Rules.cjs";
import HSB_P2_BATCH15_RULES from "./hsbPaper2Batch15Rules.cjs";
import HSB_P2_BATCH16_RULES from "./hsbPaper2Batch16Rules.cjs";
import HSB_P2_BATCH17_RULES from "./hsbPaper2Batch17Rules.cjs";

const paperId = "hsb-2026-mj-p2";
const sourceFormat = "human-social-biology";

// Narrow, source-checked exact answers for unambiguous one-mark items. These
// rules deliberately abstain on unlisted paraphrases, so they can never turn
// unfamiliar prose into a false zero or a guessed mark.
export const HSB_P2_EXACT_RULES = Object.freeze({
  "hsb-2009-mj-p2-q9-p2": Object.freeze({
    paperId: "hsb-2009-mj-p2",
    accepted: ["streak the swabbed sample across the sterile agar", "use the swab to inoculate the agar plate", "rub the mouth-sample swab over the surface of the agar"],
    confirmedIncorrect: ["incubate the dish without inoculating the agar"],
    sourceNote: "Step 3 transfers the mouth sample from the swab onto the agar; the historical procedure is not an instruction to culture human samples outside an approved supervised laboratory.",
  }),
  "hsb-2009-mj-p2-q9-p3": Object.freeze({
    paperId: "hsb-2009-mj-p2",
    accepted: ["use a sterile unused swab without rubbing it on the mouth", "use a sterile swab with no mouth sample as the control", "leave the swab sterile and process the control plate the same way"],
    confirmedIncorrect: ["rub the control swab on the mouth as well"],
    sourceNote: "The control changes the mouth-sample step to a sterile unused swab while other conditions stay the same; do not culture human samples outside approved supervised protocols.",
  }),
  "hsb-2014-mj-p2-q1-p4": Object.freeze({
    paperId: "hsb-2014-mj-p2",
    accepted: ["the premise is inaccurate because hiv is also sexually transmitted and can also spread through blood or from parent to child", "hiv is sexually transmissible too; it is also spread by blood and parent-to-child routes", "aids can follow sexually transmitted hiv, although hiv also has blood-borne and parent-to-child transmission routes"],
    confirmedIncorrect: ["hiv cannot be transmitted sexually"],
    sourceNote: "Correct the source premise: HIV can be sexually transmitted and is also transmitted by blood and parent-to-child routes; AIDS is an advanced stage of HIV infection.",
  }),
  "hsb-2015-mj-p2-q3-p1": Object.freeze({
    paperId: "hsb-2015-mj-p2",
    accepted: ["motor vehicle exhaust", "motor vehicle emissions", "exhaust fumes from road traffic"],
    confirmedIncorrect: ["oxygen is the largest source of air pollutants"],
    sourceNote: "Motor-vehicle emissions are the historical paper's expected answer. Preserve the date/context; do not present this as a timeless global ranking of all air pollution.",
  }),
  "hsb-2017-mj-p2-q1-p5": Object.freeze({
    paperId: "hsb-2017-mj-p2",
    accepted: ["the excess vitamin a can be stored in the liver", "the body stores excess vitamin a in the liver", "excess preformed vitamin a is stored and can become toxic"],
    confirmedIncorrect: ["excess vitamin a is not stored and is immediately excreted unchanged in urine"],
    sourceNote: "Excess preformed vitamin A can be stored and high intake can be harmful. The source's milligram quantities are not safe-dose guidance and require explicit correction in feedback.",
  }),
  "hsb-2019-jan-p2-q4-p5": Object.freeze({
    paperId: "hsb-2019-jan-p2",
    accepted: ["most down syndrome cases are not inherited but some translocation forms can be inherited from a parent", "yes, a translocation form of down syndrome can be inherited if a parent carries the chromosome rearrangement", "it can be inherited in some translocation cases, although most cases result from nondisjunction and are not inherited"],
    confirmedIncorrect: ["all cases of down syndrome are inherited"],
    sourceNote: "Distinguish usually non-inherited nondisjunction from the less common translocation forms that may be inherited; do not mark the condition as invariably inherited or invariably non-inherited.",
  }),
  "hsb-2019-jan-p2-q4-p4": Object.freeze({
    paperId: "hsb-2019-jan-p2",
    accepted: ["both parents", "mother and father", "each parent contributes an x chromosome", "both parents pass on an x chromosome"],
    confirmedIncorrect: ["the father passed on a y chromosome"],
    sourceNote: "The displayed karyotype has XX sex chromosomes. Under the paper's model, each parent contributed an X chromosome to this individual; do not key the source item as mother-only, since that omits the father's X in this karyotype.",
  }),
  "hsb-2019-jan-p2-q6-p5": Object.freeze({
    paperId: "hsb-2019-jan-p2",
    accepted: ["mutation", "gene mutation", "genetic mutation"],
    confirmedIncorrect: ["natural selection", "selective breeding"],
    sourceNote: "The source-authored key identifies mutation as the likely event. This is a concise historical item key, not a claim that the vignette proves the trait was genetic; surrounding guidance notes environmental variation as another possible influence.",
  }),
  "hsb-2026-mj-p2-q2-p1": Object.freeze({
    paperId: "hsb-2026-mj-p2",
    accepted: ["humerus", "upper arm bone"],
    confirmedIncorrect: ["femur"],
    sourceNote: "Figure 2 label A points to the humerus.",
  }),
  "hsb-2026-mj-p2-q2-p5": Object.freeze({
    paperId: "hsb-2026-mj-p2",
    accepted: ["osteoarthritis", "osteo arthritis"],
    confirmedIncorrect: ["rheumatoid arthritis"],
    sourceNote: "The question asks for the most likely degenerative joint disease.",
  }),
  "hsb-2026-mj-p2-q4-p2": Object.freeze({
    paperId: "hsb-2026-mj-p2",
    accepted: ["gametes", "sex cells", "reproductive cells"],
    confirmedIncorrect: ["zygotes", "somatic cells"],
    sourceNote: "Meiosis forms haploid gametes (sex cells).",
  }),
  "hsb-2026-mj-p2-q4-p4": Object.freeze({
    paperId: "hsb-2026-mj-p2",
    accepted: [
      "genetic variation helps some individuals survive environmental change",
      "variation increases the chance that some individuals survive and reproduce",
    ],
    confirmedIncorrect: ["genetic variation makes all offspring identical"],
    sourceNote: "A single exact source point: variation can aid survival and reproduction in changing environments.",
  }),
  "hsb-2026-mj-p2-q6-p3": Object.freeze({
    paperId: "hsb-2026-mj-p2",
    accepted: ["haemophilia", "hemophilia"],
    confirmedIncorrect: ["anaemia", "anemia"],
    sourceNote: "The paper links missing clotting factor to haemophilia.",
  }),
  "hsb-2026-mj-p2-q6-p4": Object.freeze({
    paperId: "hsb-2026-mj-p2",
    accepted: ["platelets", "thrombocytes"],
    confirmedIncorrect: ["red blood cells", "erythrocytes", "white blood cells", "leucocytes", "leukocytes"],
    sourceNote: "Platelets (thrombocytes) initiate clot formation.",
  }),
  "hsb-2025-jan-p2-q1-p2": Object.freeze({
    paperId: "hsb-2025-jan-p2", accepted: ["dietary fibre", "dietary fiber", "roughage", "fibre", "fiber", "cellulose"],
    confirmedIncorrect: ["protein"], sourceNote: "Dietary fibre is not digested by human digestive enzymes.",
  }),
  "hsb-2025-jan-p2-q4-p1": Object.freeze({
    paperId: "hsb-2025-jan-p2", accepted: ["photosynthesis"], confirmedIncorrect: ["respiration"],
    sourceNote: "The displayed equation represents photosynthesis.",
  }),
  "hsb-2025-jan-p2-q4-p3": Object.freeze({
    paperId: "hsb-2025-jan-p2", accepted: ["chloroplast", "chloroplasts"], confirmedIncorrect: ["mitochondrion", "mitochondria"],
    sourceNote: "Photosynthesis occurs in chloroplasts.",
  }),
  "hsb-2025-jan-p2-q4-p4": Object.freeze({
    paperId: "hsb-2025-jan-p2", accepted: ["chlorophyll"], confirmedIncorrect: ["haemoglobin", "hemoglobin"],
    sourceNote: "Chlorophyll absorbs light energy for photosynthesis.",
  }),
  "hsb-2025-jan-p2-q1-p4": Object.freeze({
    paperId: "hsb-2025-jan-p2",
    accepted: ["a", "snack a", "option a"],
    confirmedIncorrect: ["no answer"],
    sourceNote: "On the two printed labels, Snack A has substantially less energy, total fat and saturated fat per listed serving. Other responses remain for review because a student may justify a different health criterion from the displayed figures.",
  }),
  "hsb-2024-mj-p2-q2-p3": Object.freeze({
    paperId: "hsb-2024-mj-p2", accepted: ["mitochondrion", "mitochondria"], confirmedIncorrect: ["chloroplast", "chloroplasts"],
    sourceNote: "Mitochondria are the organelles where aerobic respiration releases usable energy.",
  }),
  "hsb-2024-mj-p2-q2-p4": Object.freeze({
    paperId: "hsb-2024-mj-p2", accepted: ["aerobic respiration", "cellular respiration using oxygen"],
    confirmedIncorrect: ["anaerobic respiration"], sourceNote: "The expected process is aerobic respiration.",
  }),
  "hsb-2024-mj-p2-q4-p3": Object.freeze({
    paperId: "hsb-2024-mj-p2", accepted: ["right atrium", "sinoatrial node", "sa node"],
    confirmedIncorrect: ["left atrium"], sourceNote: "The natural pacemaker is the sinoatrial node in the right atrium.",
  }),
  "hsb-2024-mj-p2-q4-p4": Object.freeze({
    paperId: "hsb-2024-mj-p2", accepted: ["initiates electrical impulses that set the heart rhythm", "sets and coordinates the heart rhythm", "controls the heart rhythm"],
    confirmedIncorrect: ["pumps blood around the body"], sourceNote: "A pacemaker initiates impulses that set and coordinate the heart rhythm.",
  }),
  "hsb-2024-mj-p2-q5-p2": Object.freeze({
    paperId: "hsb-2024-mj-p2", accepted: ["eutrophication"], confirmedIncorrect: ["photosynthesis"],
    sourceNote: "Nutrient enrichment causing algal bloom is eutrophication.",
  }),
  "hsb-2024-mj-p2-q6-p1": Object.freeze({
    paperId: "hsb-2024-mj-p2", accepted: ["carbon dioxide", "co2", "water vapour", "water vapor"],
    confirmedIncorrect: ["urea"], sourceNote: "The lungs excrete carbon dioxide and water vapour.",
  }),
  "hsb-2024-mj-p2-q6-p4": Object.freeze({
    paperId: "hsb-2024-mj-p2", accepted: ["renal artery"], confirmedIncorrect: ["renal vein"],
    sourceNote: "The renal artery carries blood to the kidney.",
  }),
  "hsb-2024-jan-p2-q3-p3": Object.freeze({
    paperId: "hsb-2024-jan-p2", accepted: ["chloroplast", "chloroplasts"], confirmedIncorrect: ["mitochondrion", "mitochondria"],
    sourceNote: "Photosynthesis takes place in the chloroplasts of plant cells.",
  }),
  "hsb-2024-jan-p2-q3-p4": Object.freeze({
    paperId: "hsb-2024-jan-p2", accepted: ["chlorophyll"], confirmedIncorrect: ["haemoglobin", "hemoglobin"],
    sourceNote: "Chlorophyll is the pigment needed for photosynthesis.",
  }),
  "hsb-2023-mj-p2-q3-p3": Object.freeze({
    paperId: "hsb-2023-mj-p2", accepted: ["benedict's solution", "benedict's reagent", "benedict solution", "benedict reagent"],
    confirmedIncorrect: ["iodine solution", "biuret reagent"],
    sourceNote: "Benedict's reagent is the classroom test for reducing sugar such as glucose.",
  }),
  "hsb-2023-mj-p2-q1-p1": Object.freeze({
    paperId: "hsb-2023-mj-p2", accepted: ["testicular cancer"], confirmedIncorrect: ["prostate cancer"],
    sourceNote: "Testicular cancer is another cancer of the male reproductive system.",
  }),
  "hsb-2022-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2022-mj-p2", accepted: ["red blood cells", "erythrocytes"], confirmedIncorrect: ["white blood cells", "leukocytes", "leucocytes"],
    sourceNote: "Figure 1 identifies red blood cells as the most abundant blood cell.",
  }),
  "hsb-2022-mj-p2-q2-p3": Object.freeze({
    paperId: "hsb-2022-mj-p2", accepted: ["bacteria", "fungi"], confirmedIncorrect: ["green plant", "grass"],
    sourceNote: "Bacteria and fungi are decomposers shown in the source ecosystem figure.",
  }),
  "hsb-2022-mj-p2-q3-p3": Object.freeze({
    paperId: "hsb-2022-mj-p2", accepted: ["asexual reproduction", "asexual"], confirmedIncorrect: ["sexual reproduction", "sexual"],
    sourceNote: "Mitosis occurs in asexual reproduction.",
  }),
  "hsb-2022-jan-p2-q2-p1": Object.freeze({
    paperId: "hsb-2022-jan-p2", accepted: ["23", "twenty three"], confirmedIncorrect: ["46", "forty six"],
    sourceNote: "A human sperm cell is haploid and contains 23 chromosomes.",
  }),
  "hsb-2022-jan-p2-q2-p2": Object.freeze({
    paperId: "hsb-2022-jan-p2", accepted: ["46", "forty six"], confirmedIncorrect: ["23", "twenty three"],
    sourceNote: "A typical human pancreas cell is diploid and contains 46 chromosomes.",
  }),
  "hsb-2022-jan-p2-q3-p3": Object.freeze({
    paperId: "hsb-2022-jan-p2", accepted: ["sugar", "fermentable carbohydrate", "food sugar"], confirmedIncorrect: ["water", "calcium"],
    sourceNote: "Oral bacteria use sugars in food to produce acids that contribute to tooth decay.",
  }),
  "hsb-2021-mj-p2-q2-p2": Object.freeze({
    paperId: "hsb-2021-mj-p2", accepted: ["cellular respiration", "respiration"], confirmedIncorrect: ["photosynthesis", "digestion"],
    sourceNote: "The food-chain diagram shows oxygen being used and carbon dioxide released during cellular respiration.",
  }),
  "hsb-2021-mj-p2-q2-p1": Object.freeze({
    paperId: "hsb-2021-mj-p2", accepted: ["direction of energy transfer", "direction of energy flow", "energy transfer from one organism to another", "energy flow through the food chain"], confirmedIncorrect: ["direction of matter transfer", "direction of water flow"],
    sourceNote: "In a food-chain diagram, arrows show the direction in which energy is transferred between organisms.",
  }),
  "hsb-2021-mj-p2-q2-p7": Object.freeze({
    paperId: "hsb-2021-mj-p2", accepted: ["no"], confirmedIncorrect: ["yes"],
    sourceNote: "The question asks whether snake and frog numbers would be the same; at a higher trophic level, the simplified food-chain model supports fewer snakes.",
  }),
  "hsb-2019-mj-p2-q2-p4": Object.freeze({
    paperId: "hsb-2019-mj-p2", accepted: ["osmosis"], confirmedIncorrect: ["active transport", "evaporation"],
    sourceNote: "Distilled water moves through selectively permeable potato-cell membranes by osmosis.",
  }),
  "hsb-2019-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2019-mj-p2", accepted: ["kidney", "kidneys"], confirmedIncorrect: ["urinary bladder", "liver"],
    sourceNote: "The kidneys regulate body-water volume by changing water reabsorption and urine concentration.",
  }),
  "hsb-2019-mj-p2-q4-p4": Object.freeze({
    paperId: "hsb-2019-mj-p2", accepted: ["hypothalamus"], confirmedIncorrect: ["cerebellum", "medulla oblongata"],
    sourceNote: "The hypothalamus coordinates temperature regulation and acts as the body's thermostat.",
  }),
  "hsb-2019-mj-p2-q1-p8": Object.freeze({
    paperId: "hsb-2019-mj-p2",
    accepted: ["75 years", "age 75", "75 to 79 years", "75-79 years", "75 to 79", "75-79"],
    confirmedIncorrect: ["25 years", "age 45", "45 years"],
    sourceNote: "On the supplied 2020 population pyramid, the with-AIDS and without-AIDS bars first become approximately equal in the 75–79 age band. Accept the band or its lower-bound age. This is a historical projection, not a current population estimate.",
  }),
  "hsb-2019-jan-p2-q1-p1": Object.freeze({
    paperId: "hsb-2019-jan-p2", accepted: ["biceps", "biceps brachii"], confirmedIncorrect: ["triceps", "deltoid"],
    sourceNote: "The source arm figure labels the biceps muscle A.",
  }),
  "hsb-2019-jan-p2-q1-p2": Object.freeze({
    paperId: "hsb-2019-jan-p2", accepted: ["triceps", "triceps brachii"], confirmedIncorrect: ["biceps", "biceps brachii"],
    sourceNote: "The triceps is antagonistic to the biceps at the elbow.",
  }),
  "hsb-2019-jan-p2-q4-p3": Object.freeze({
    paperId: "hsb-2019-jan-p2", accepted: ["down syndrome", "trisomy 21"], confirmedIncorrect: ["turner syndrome", "klinefelter syndrome"],
    sourceNote: "The karyotype shows trisomy 21, associated with Down syndrome.",
  }),
  "hsb-2019-jan-p2-q2-p2": Object.freeze({
    paperId: "hsb-2019-jan-p2", accepted: ["a", "label a"], confirmedIncorrect: ["b", "c", "d"],
    sourceNote: "The source excretory-system figure labels the renal vein A; it carries blood away from the kidney.",
  }),
  "hsb-2019-jan-p2-q2-p3": Object.freeze({
    paperId: "hsb-2019-jan-p2", accepted: ["c", "label c"], confirmedIncorrect: ["a", "b", "d"],
    sourceNote: "The renal cortex houses glomeruli and Bowman's capsules; the source diagram labels it C.",
  }),
  "hsb-2019-jan-p2-q2-p4": Object.freeze({
    paperId: "hsb-2019-jan-p2", accepted: ["e", "label e"], confirmedIncorrect: ["a", "b", "c", "d"],
    sourceNote: "The urethra carries urine out of the body and is labelled E in the source image, although the printed instruction lists only A–D.",
  }),
  "hsb-2019-jan-p2-q2-p5": Object.freeze({
    paperId: "hsb-2019-jan-p2", accepted: ["d", "label d"], confirmedIncorrect: ["a", "b", "c"],
    sourceNote: "The urinary bladder stores urine; the source diagram labels it D.",
  }),
  "hsb-2019-jan-p2-q3-p2": Object.freeze({
    paperId: "hsb-2019-jan-p2", accepted: ["nerves outside the brain and spinal cord", "cranial and spinal nerves", "nerves outside the central nervous system", "peripheral nerves"], confirmedIncorrect: ["brain and spinal cord", "central nervous system"],
    sourceNote: "The peripheral nervous system consists of the nerves outside the brain and spinal cord.",
  }),
  "hsb-2019-jan-p2-q3-p3": Object.freeze({
    paperId: "hsb-2019-jan-p2", accepted: ["c", "label c"], confirmedIncorrect: ["a", "b", "d"],
    sourceNote: "The source brain-function table assigns function C to the cerebrum.",
  }),
  "hsb-2019-jan-p2-q3-p4": Object.freeze({
    paperId: "hsb-2019-jan-p2", accepted: ["d", "label d"], confirmedIncorrect: ["a", "b", "c"],
    sourceNote: "The source brain-function table assigns function D to the cerebellum.",
  }),
  "hsb-2019-jan-p2-q3-p5": Object.freeze({
    paperId: "hsb-2019-jan-p2", accepted: ["b", "label b"], confirmedIncorrect: ["a", "c", "d"],
    sourceNote: "The source brain-function table assigns function B to the pituitary gland.",
  }),
  "hsb-2019-jan-p2-q1-p6": Object.freeze({
    paperId: "hsb-2019-jan-p2", accepted: ["island x", "x"], confirmedIncorrect: ["island y", "y"],
    sourceNote: "The source totals are 415 dengue cases on Island X and 262 malaria cases on Island Y during 1990–1994; compare the full-period totals.",
  }),
  "hsb-2018-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2018-mj-p2", accepted: ["gas exchange", "oxygen diffuses into the blood and carbon dioxide diffuses into the air spaces"],
    confirmedIncorrect: ["pumps blood around the body"], sourceNote: "Alveoli provide the surface for gas exchange between air and surrounding blood.",
  }),
  "hsb-2018-mj-p2-q3-p3": Object.freeze({
    paperId: "hsb-2018-mj-p2", accepted: ["glucose", "amino acids", "fatty acids", "glycerol"],
    confirmedIncorrect: ["starch", "protein"], sourceNote: "Glucose, amino acids, fatty acids and glycerol are end products of digestion.",
  }),
  "hsb-2018-jan-p2-q1-p3": Object.freeze({
    paperId: "hsb-2018-jan-p2", accepted: ["transports dissolved substances", "transport medium", "medium for chemical reactions", "supports chemical reactions", "regulates body temperature", "temperature regulation", "lubricates joints"], confirmedIncorrect: ["solvent"],
    sourceNote: "Besides acting as a solvent, water transports substances, supports reactions, helps regulate temperature and lubricates joints.",
  }),
  "hsb-2018-jan-p2-q1-p6": Object.freeze({
    paperId: "hsb-2018-jan-p2", accepted: ["peter"], confirmedIncorrect: ["stephen"],
    sourceNote: "Peter has the greatest BMI in the supplied comparison and is classed as obese in the question's scheme; BMI is not by itself a complete cardiovascular-risk diagnosis.",
  }),
  "hsb-2018-jan-p2-q1-p7": Object.freeze({
    paperId: "hsb-2018-jan-p2", accepted: ["stephen"], confirmedIncorrect: ["peter"],
    sourceNote: "Stephen is classified as underweight in the supplied BMI comparison, so he is unhealthy by the exercise's stated scheme without being obese.",
  }),
  "hsb-2018-jan-p2-q3-p4": Object.freeze({
    paperId: "hsb-2018-jan-p2", accepted: ["convex lens", "converging lens"], confirmedIncorrect: ["concave lens", "diverging lens"],
    sourceNote: "A convex/converging lens corrects the near-vision problem described in the source question.",
  }),
  "hsb-2018-jan-p2-q1-p4": Object.freeze({
    paperId: "hsb-2018-jan-p2", accepted: ["fibre", "fiber", "roughage", "dietary fibre", "dietary fiber"],
    confirmedIncorrect: ["protein"], sourceNote: "Dietary fibre helps prevent constipation by adding bulk to faeces.",
  }),
  "hsb-2018-jan-p2-q2-p2": Object.freeze({
    paperId: "hsb-2018-jan-p2", accepted: ["spirometer", "spirometry"], confirmedIncorrect: ["sphygmomanometer", "thermometer"],
    sourceNote: "A spirometer measures lung volumes including vital capacity.",
  }),
  "hsb-2017-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2017-mj-p2", accepted: ["french fries", "fries", "chips"], confirmedIncorrect: ["mango", "fried chicken", "beef patty", "beef patties"],
    sourceNote: "Among the listed foods, French fries best match a starch-positive, fat-positive and little/no-protein test pattern.",
  }),
  "hsb-2017-mj-p2-q2-p2": Object.freeze({
    paperId: "hsb-2017-mj-p2", accepted: ["allows blood to flow from the right atrium to the right ventricle", "prevents backflow of blood into the right atrium", "ensures one-way blood flow from right atrium to right ventricle"], confirmedIncorrect: ["allows blood to flow from the right ventricle to the right atrium"],
    sourceNote: "The labelled tricuspid valve allows one-way flow from the right atrium into the right ventricle and limits backflow during contraction.",
  }),
  "hsb-2017-mj-p2-q4-p5": Object.freeze({
    paperId: "hsb-2017-mj-p2", accepted: ["stored as glycogen in the liver", "converted to glycogen and stored in the liver", "stored as glycogen in the liver and muscles"], confirmedIncorrect: ["stored as starch in humans"],
    sourceNote: "Excess glucose is stored as glycogen, mainly in the liver and skeletal muscles; longer-term excess energy can also be stored as fat.",
  }),
  "hsb-2007-jan-p2-q5-p3": Object.freeze({
    paperId: "hsb-2007-jan-p2", accepted: ["internal intercostal muscles and abdominal muscles", "internal intercostals and abdominal muscles", "internal intercostals", "abdominal muscles"], confirmedIncorrect: ["external intercostals", "diaphragm alone"],
    sourceNote: "During forced expiration, internal intercostal and abdominal muscles contract to reduce thoracic volume; quiet expiration is generally passive.",
  }),
  "hsb-2007-jan-p2-q8-p1": Object.freeze({
    paperId: "hsb-2007-jan-p2", accepted: ["a gene located on a sex chromosome", "a gene found on the x or y chromosome", "a gene on a sex chromosome"], confirmedIncorrect: ["a gene found only on an autosome"],
    sourceNote: "A sex-linked gene is located on a sex chromosome; the school example commonly discusses X-linked inheritance.",
  }),
  "hsb-2007-jan-p2-q8-p2": Object.freeze({
    paperId: "hsb-2007-jan-p2", accepted: ["having two different alleles of a gene", "two different alleles", "having dissimilar alleles for a gene"], confirmedIncorrect: ["having two identical alleles"],
    sourceNote: "Heterozygous describes an individual with two different alleles of a gene.",
  }),
  "hsb-2007-jan-p2-q8-p3": Object.freeze({
    paperId: "hsb-2007-jan-p2", accepted: ["the allele combination of an individual", "the genetic make-up for a trait", "the alleles an individual carries for a gene", "the genetic constitution of an individual"], confirmedIncorrect: ["the observable characteristics only"],
    sourceNote: "Genotype is the allele combination carried by an individual; phenotype refers to observable characteristics.",
  }),
  "hsb-2007-mj-p2-q3-p4": Object.freeze({
    paperId: "hsb-2007-mj-p2", accepted: ["protects the body from injury", "withdraws the body from the harmful stimulus", "reduces tissue damage", "removes the body from danger"], confirmedIncorrect: ["increases contact with the harmful stimulus"],
    sourceNote: "The withdrawal reaction is protective because it reduces continued exposure to the harmful heat stimulus.",
  }),
  "hsb-2007-mj-p2-q12-p2": Object.freeze({
    paperId: "hsb-2007-mj-p2", accepted: ["accommodation", "accommodation of the eye"], confirmedIncorrect: ["dark adaptation", "pupil reflex"],
    sourceNote: "Changing lens shape to focus near and distant objects is accommodation.",
  }),
  "hsb-2005-mj-p2-q3-p3": Object.freeze({
    paperId: "hsb-2005-mj-p2", accepted: ["the peripheral retina has more rods", "rods are more sensitive to dim light", "rods are concentrated at the edge of the retina", "the image falls on the rod-rich peripheral retina"], confirmedIncorrect: ["cones are more sensitive in dim light"],
    sourceNote: "Peripheral retina contains more rod cells, which are more sensitive in dim light than cones.",
  }),
  "hsb-2005-mj-p2-q4-p4": Object.freeze({
    paperId: "hsb-2005-mj-p2", accepted: ["plasma contains clotting factors but serum does not", "serum is plasma without clotting factors", "serum lacks fibrinogen while plasma contains it"], confirmedIncorrect: ["serum contains more clotting factors than plasma"],
    sourceNote: "Serum is the fluid remaining after clotting; plasma contains clotting factors such as fibrinogen.",
  }),
  "hsb-2005-mj-p2-q10-p3": Object.freeze({
    paperId: "hsb-2005-mj-p2", accepted: ["increased risk of skin cancer", "more skin cancer", "increased risk of cataracts", "more cataracts", "increased uv exposure can damage skin and eyes"], confirmedIncorrect: ["increased greenhouse effect", "global warming"],
    sourceNote: "Ozone depletion allows more harmful UV-B radiation to reach Earth's surface, increasing risks such as skin cancer and cataracts; it is distinct from climate change.",
  }),
  "hsb-2006-mj-p2-q2-p4": Object.freeze({
    paperId: "hsb-2006-mj-p2", accepted: ["emergency action", "emergency response", "fight or flight response", "fight-or-flight response"], confirmedIncorrect: ["involuntary action"],
    sourceNote: "The sympathetic nervous system prepares the body for an emergency (fight-or-flight) response.",
  }),
  "hsb-2006-mj-p2-q2-p5": Object.freeze({
    paperId: "hsb-2006-mj-p2", accepted: ["dilation of blood vessels", "vasodilation", "blood vessel dilation"], confirmedIncorrect: ["constriction of pupils", "pupil constriction"],
    sourceNote: "For this source's forced-choice item, dilation of blood vessels is the intended answer. Feedback should note that sympathetic vascular effects vary by tissue and should not be generalized to every blood vessel.",
  }),
  "hsb-2006-mj-p2-q5-p2": Object.freeze({
    paperId: "hsb-2006-mj-p2", accepted: ["mass", "specific heat capacity", "temperature change", "change in temperature"], confirmedIncorrect: ["colour", "shape"],
    sourceNote: "The heat equation Q = mcΔT requires mass, specific heat capacity and temperature change; the question asks for any one quantity.",
  }),
  "hsb-2006-mj-p2-q8-p1": Object.freeze({
    paperId: "hsb-2006-mj-p2", accepted: ["the body's ability to resist infection", "ability to resist disease", "protection against a specific infection", "the body's ability to fight pathogens"], confirmedIncorrect: ["the ability to cause infection"],
    sourceNote: "Immunity is the body's capacity to resist or control infection through immune defences.",
  }),
  "hsb-2008-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2008-mj-p2", accepted: ["fluid formed from tissue fluid that circulates in lymph vessels", "tissue fluid in the lymphatic system", "clear fluid containing white blood cells in lymph vessels"], confirmedIncorrect: ["blood plasma inside arteries", "fluid made by the heart"],
    sourceNote: "Lymph is tissue fluid collected in lymph vessels and returned to the bloodstream; it contains white blood cells.",
  }),
  "hsb-2008-mj-p2-q4-p6": Object.freeze({
    paperId: "hsb-2008-mj-p2", accepted: ["tendinous cords prevent the valve cusps from turning inside out", "cusps open and close with pressure differences", "valve cusps prevent backflow between the right atrium and ventricle"], confirmedIncorrect: ["the valve pumps blood by contracting"],
    sourceNote: "The tricuspid cusps respond to pressure changes and attached tendinous cords prevent them prolapsing during ventricular contraction.",
  }),
  "hsb-2011-jan-p2-q1-p5": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["both have a cell wall", "a bacterium has a cell wall", "presence of a cell wall"], confirmedIncorrect: ["both have a nucleus", "both have chloroplasts"],
    sourceNote: "The intended school-level similarity is a cell wall; bacteria are prokaryotes and their wall is not the cellulose wall of a plant cell.",
  }),
  "hsb-2011-jan-p2-q8-p5": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["take an hiv test", "have an hiv test", "undergo approved hiv testing"], confirmedIncorrect: ["diagnose from weight loss alone"],
    sourceNote: "HIV testing and follow-up assessment establish HIV status; weight loss alone cannot diagnose HIV or AIDS.",
  }),
  "hsb-2011-jan-p2-q8-p6": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["prolonged fever", "recurrent infections", "persistent diarrhoea", "persistent diarrhea", "night sweats", "oral thrush"], confirmedIncorrect: ["weight loss"],
    sourceNote: "These may occur with advanced HIV disease, but no symptom alone diagnoses HIV/AIDS; testing and clinical assessment are needed.",
  }),
  "hsb-2012-mj-p2-q1-p3": Object.freeze({
    paperId: "hsb-2012-mj-p2", accepted: ["2000", "the year 2000"], confirmedIncorrect: ["1970", "1980", "1990", "2010"],
    sourceNote: "The supplied graph's combined male-plus-female total is greatest in 2000; this uses the historical graph data, not a current estimate.",
  }),
  "hsb-2012-mj-p2-q1-p4": Object.freeze({
    paperId: "hsb-2012-mj-p2", accepted: ["1970 to 1980", "1970–1980", "between 1970 and 1980"], confirmedIncorrect: ["1980 to 1990", "1990 to 2000", "2000 to 2010"],
    sourceNote: "The largest adjacent-period increase in the supplied combined graph is from 1970 to 1980.",
  }),
  "hsb-2007-mj-p2-q6-p4": Object.freeze({
    paperId: "hsb-2007-mj-p2", accepted: ["excrete hydrogen ions in urine", "secrete hydrogen ions", "reabsorb bicarbonate ions", "regulate blood bicarbonate", "remove acid from the blood"], confirmedIncorrect: ["release more carbon dioxide through the kidneys"],
    sourceNote: "Kidneys help regulate blood pH by controlling hydrogen-ion excretion and bicarbonate reabsorption; the lungs also contribute.",
  }),
  "hsb-2007-mj-p2-q7-p1": Object.freeze({
    paperId: "hsb-2007-mj-p2", accepted: ["alcohol impairs memory", "alcohol affects short-term memory", "alcohol impairs attention and memory", "alcohol makes it harder to remember recent events"], confirmedIncorrect: ["alcohol improves memory"],
    sourceNote: "Alcohol can impair attention and memory formation, which may explain forgetting a recent event; this is not a diagnosis.",
  }),
  "hsb-2007-mj-p2-q7-p3": Object.freeze({
    paperId: "hsb-2007-mj-p2",
    accepted: ["poor coordination", "sleep disturbance", "nausea", "anxiety", "sweating", "impaired judgement", "impaired judgment"],
    confirmedIncorrect: ["forgetting where he left his keys", "shaky hands", "tremor"],
    sourceNote: "The source asks for one additional alcohol-related symptom, excluding Mr Garcia's forgetfulness and shaky hands already described. These checked examples earn the single mark; unlisted clinical wording remains for review.",
  }),
  "hsb-2007-mj-p2-q8-p4": Object.freeze({
    paperId: "hsb-2007-mj-p2", accepted: ["plastics are not readily biodegradable", "plastics persist in landfill for a long time", "plastics do not decompose readily", "plastics occupy landfill space because they persist"], confirmedIncorrect: ["plastics decompose rapidly"],
    sourceNote: "Most conventional plastics persist because they are not readily biodegraded and take up landfill space.",
  }),
  "hsb-2007-mj-p2-q9-p3": Object.freeze({
    paperId: "hsb-2007-mj-p2", accepted: ["give oral rehydration solution", "start oral rehydration salts solution", "oral rehydration therapy"], confirmedIncorrect: ["withhold fluids", "use an unmeasured home remedy"],
    sourceNote: "Prompt oral rehydration is appropriate while arranging urgent medical care for suspected cholera; severe dehydration needs professional treatment.",
  }),
  "hsb-2007-mj-p2-q11-p4": Object.freeze({
    paperId: "hsb-2007-mj-p2", accepted: ["large surface area", "broad and thin leaf", "thin leaf gives a short diffusion distance", "many stomata", "air spaces in the leaf"], confirmedIncorrect: ["thick leaf gives a longer diffusion distance"],
    sourceNote: "A broad thin leaf with stomata and internal air spaces can provide surface area and a short path for diffusion.",
  }),
  "hsb-2007-mj-p2-q13-p1": Object.freeze({
    paperId: "hsb-2007-mj-p2", accepted: ["acquired immunodeficiency syndrome", "acquired immune deficiency syndrome", "advanced hiv infection that weakens the immune system", "a syndrome caused by advanced hiv infection and immune damage"], confirmedIncorrect: ["hiv is the same thing as aids", "a single virus"],
    sourceNote: "AIDS is the syndrome/stage caused by advanced HIV infection and severe immune damage; HIV is the virus.",
  }),
  "hsb-2007-jan-p2-q3-p3": Object.freeze({
    paperId: "hsb-2007-jan-p2", accepted: ["can cause respiratory depression and overdose", "risk of fatal overdose", "can dangerously slow or stop breathing", "risk of addiction and overdose"], confirmedIncorrect: ["one dose is always safe", "one dose cannot cause harm"],
    sourceNote: "A single exposure can have unpredictable potency and may cause respiratory depression, overdose or death; do not imply that every first use has the same outcome.",
  }),
  "hsb-2011-mj-p2-q1-p4": Object.freeze({
    paperId: "hsb-2011-mj-p2", accepted: ["remove standing water", "empty containers where water collects", "cover water-storage containers", "use mosquito nets", "use insect repellent", "wear protective clothing"], confirmedIncorrect: ["take antibiotics to prevent dengue", "drink untreated water"],
    sourceNote: "Dengue prevention includes reducing Aedes breeding sites and preventing mosquito bites.",
  }),
  "hsb-2011-mj-p2-q2-p2": Object.freeze({
    paperId: "hsb-2011-mj-p2", accepted: ["vitamin c", "ascorbic acid", "vitamin b", "b vitamins", "vitamin b complex"], confirmedIncorrect: ["vitamin a", "vitamin d", "vitamin e", "vitamin k"],
    sourceNote: "Vitamin C and the B vitamins are water-soluble; vitamins A, D, E and K are fat-soluble.",
  }),
  "hsb-2011-mj-p2-q2-p3": Object.freeze({
    paperId: "hsb-2011-mj-p2", accepted: ["protein", "carbohydrate", "carbohydrates", "fat", "fats", "lipid", "lipids"], confirmedIncorrect: ["vitamin", "vitamins", "mineral", "minerals"],
    sourceNote: "Protein or an energy-yielding nutrient such as carbohydrate or fat could be lacking; the item asks for one nutrient other than vitamins or minerals.",
  }),
  "hsb-2011-mj-p2-q2-p4": Object.freeze({
    paperId: "hsb-2011-mj-p2", accepted: ["amino acids", "glucose", "simple sugars", "fatty acids and glycerol", "fatty acids plus glycerol"], confirmedIncorrect: ["starch", "protein"],
    sourceNote: "Match the digestion end product to the nutrient named in the preceding part: protein yields amino acids, carbohydrate yields simple sugars, and fat yields fatty acids and glycerol.",
  }),
  "hsb-2011-mj-p2-q3-p4": Object.freeze({
    paperId: "hsb-2011-mj-p2", accepted: ["small intestine", "ileum", "kidney tubules", "proximal convoluted tubule", "nephron tubules"], confirmedIncorrect: ["stomach", "large intestine"],
    sourceNote: "Active transport occurs in absorptive cells of the small intestine and in nephron tubules, among other sites.",
  }),
  "hsb-2011-mj-p2-q4-p7": Object.freeze({
    paperId: "hsb-2011-mj-p2", accepted: ["carbon monoxide binds to haemoglobin and reduces oxygen transport", "carbon monoxide binds to hemoglobin and reduces oxygen transport", "smoking damages the lungs and reduces oxygen uptake", "smoking reduces the oxygen supply to working muscles"], confirmedIncorrect: ["smoking increases oxygen transport"],
    sourceNote: "Carbon monoxide in smoke binds haemoglobin and reduces oxygen delivery; smoking-related lung damage can also limit exercise capacity.",
  }),
  "hsb-2018-mj-p2-q3-p7": Object.freeze({
    paperId: "hsb-2018-mj-p2", accepted: ["human insulin is identical to human insulin made by the body", "human insulin is more similar to the body's own insulin", "less likely to cause an immune reaction than animal insulin", "can be produced consistently without extracting insulin from animals"], confirmedIncorrect: ["animal insulin is always ineffective"],
    sourceNote: "Recombinant human insulin matches the human hormone closely and can be produced consistently without relying on animal pancreases.",
  }),
  "hsb-2008-mj-p2-q4-p3": Object.freeze({
    paperId: "hsb-2008-mj-p2", accepted: ["slightly reduced local immune defence in the throat", "slightly reduced local immune defense in the throat", "less local protection against pathogens entering through the mouth or throat", "may be somewhat more vulnerable to throat infections"], confirmedIncorrect: ["tonsil removal causes hiv", "tonsil removal removes all immunity"],
    sourceNote: "Tonsils are one local immune defence site. Their removal may modestly reduce that protection, but other immune tissues remain and removal does not cause general immunodeficiency.",
  }),
  "hsb-2020-mj-p2-q3-p5": Object.freeze({
    paperId: "hsb-2020-mj-p2", accepted: ["the thyroxine level is below the stated reference range", "t4 is 1.8 micrograms per decilitre and is below the stated range", "low thyroxine with a t4 value of 1.8", "the t4 result is below the laboratory range given in the paper"], confirmedIncorrect: ["the thyroxine result is above the stated range"],
    sourceNote: "The source table reports T4 of 1.8 µg/dL, below its own stated reference interval; this supports the paper's underactive-thyroid inference but is not a clinical diagnosis.",
  }),
  "hsb-2020-mj-p2-q4-p7": Object.freeze({
    paperId: "hsb-2020-mj-p2", accepted: ["both genetics and the environment", "both genetic and environmental factors", "genetics and environment both influence the phenotype"], confirmedIncorrect: ["genetics alone", "the environment alone"],
    sourceNote: "The source's variation data do not support a single-cause explanation; both inherited and environmental/developmental factors can influence phenotype.",
  }),
  "hsb-2015-mj-p2-q1-p8": Object.freeze({
    paperId: "hsb-2015-mj-p2", accepted: ["genetics", "some medications", "certain medicines", "lack of sleep", "stress", "an endocrine condition", "a sedentary environment", "limited access to nutritious food"], confirmedIncorrect: ["obesity is caused only by overeating"],
    sourceNote: "Obesity can have multiple contributors beyond diet and exercise, including genetics, some medicines, health conditions, sleep, stress and environmental factors; avoid blaming individuals.",
  }),
  "hsb-2015-mj-p2-q2-p7": Object.freeze({
    paperId: "hsb-2015-mj-p2", accepted: ["banana plants may increase", "more bananas may be available", "the banana plant population may increase", "less food is available to the jaguar", "the jaguar may have less prey"], confirmedIncorrect: ["the parrot population increases after the parrots are removed"],
    sourceNote: "The food web shows arrows from banana plants to parrots, so removing parrots may reduce feeding on banana plants; the web also links the parrot as a prey source in the wider food web.",
  }),
  "hsb-2020-mj-p2-q1-p6": Object.freeze({
    paperId: "hsb-2020-mj-p2", accepted: ["70%", "70 percent", "approximately 70%", "about 70 percent"], confirmedIncorrect: ["4.1%", "30%"],
    sourceNote: "The non-communicable disease bars in the 2000 graph total 70.0%: heart disease 31.3, colon cancer 24.4, cardiovascular disease 6.9, emphysema/COPD 4.7 and diabetes 2.7. Accidents are not a disease; pneumonia/influenza is communicable.",
  }),
  "hsb-2017-mj-p2-q1-p7": Object.freeze({
    paperId: "hsb-2017-mj-p2", accepted: ["fibre", "fiber", "roughage"], confirmedIncorrect: ["protein"],
    sourceNote: "Dietary fibre supports bowel movement and helps reduce constipation.",
  }),
  "hsb-2017-mj-p2-q3-p1": Object.freeze({
    paperId: "hsb-2017-mj-p2", accepted: ["f"], confirmedIncorrect: ["a", "b", "c", "d", "e"],
    sourceNote: "In the supplied muscle diagram, label F identifies the triceps.",
  }),
  "hsb-2017-mj-p2-q3-p3": Object.freeze({
    paperId: "hsb-2017-mj-p2", accepted: ["hinge joint", "hinge"], confirmedIncorrect: ["ball and socket", "pivot joint"],
    sourceNote: "Label D indicates the elbow hinge joint.",
  }),
  "hsb-2017-mj-p2-q3-p4": Object.freeze({
    paperId: "hsb-2017-mj-p2", accepted: ["flexion", "extension", "flexion and extension"], confirmedIncorrect: ["rotation", "circumduction"],
    sourceNote: "The elbow hinge joint permits flexion and extension.",
  }),
  "hsb-2016-mj-p2-q1-p1": Object.freeze({
    paperId: "hsb-2016-mj-p2", accepted: ["iodine solution", "iodine test"], confirmedIncorrect: ["benedict's solution", "biuret reagent"],
    sourceNote: "Iodine solution tests for starch.",
  }),
  "hsb-2016-mj-p2-q2-p4": Object.freeze({
    paperId: "hsb-2016-mj-p2", accepted: ["figure 2", "fig 2", "2"], confirmedIncorrect: ["figure 1", "fig 1", "1"],
    sourceNote: "Figure 2 shows water crossing the selectively permeable Visking tubing by osmosis.",
  }),
  "hsb-2016-mj-p2-q3-p3": Object.freeze({
    paperId: "hsb-2016-mj-p2", accepted: ["b", "figure b"], confirmedIncorrect: ["a", "figure a"],
    sourceNote: "Figure B shows the rib cage during inspiration.",
  }),
  "hsb-2016-mj-p2-q3-p5": Object.freeze({
    paperId: "hsb-2016-mj-p2", accepted: ["asthma"], confirmedIncorrect: ["pneumonia", "tuberculosis"],
    sourceNote: "Smoke-triggered bronchiole inflammation and the vignette identify asthma as the intended condition.",
  }),
  "hsb-2016-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2016-mj-p2", accepted: ["meiosis"], confirmedIncorrect: ["mitosis"],
    sourceNote: "The figure depicts meiosis, which forms gametes.",
  }),
  "hsb-2016-mj-p2-q4-p2": Object.freeze({
    paperId: "hsb-2016-mj-p2", accepted: ["sex cells", "gametes", "reproductive cells"], confirmedIncorrect: ["somatic cells", "body cells"],
    sourceNote: "Meiosis produces sex cells (gametes), not somatic cells.",
  }),
  "hsb-2015-mj-p2-q1-p4": Object.freeze({
    paperId: "hsb-2015-mj-p2", accepted: ["reducing sugar", "glucose", "sugar"], confirmedIncorrect: ["starch", "protein"],
    sourceNote: "A heated positive Benedict's test indicates a reducing sugar such as glucose.",
  }),
  "hsb-2015-mj-p2-q2-p2": Object.freeze({
    paperId: "hsb-2015-mj-p2", accepted: ["lighter", "reduced weight", "less mass", "lighter skeleton"],
    confirmedIncorrect: ["stronger than solid bones"], sourceNote: "A hollow shaft reduces bone mass while retaining useful strength.",
  }),
  "hsb-2015-mj-p2-q3-p4": Object.freeze({
    paperId: "hsb-2015-mj-p2", accepted: ["maximum volume of air expelled after the deepest inhalation", "maximum amount of air breathed out after the deepest breath in"],
    confirmedIncorrect: ["air remaining in the lungs after expiration"], sourceNote: "Vital capacity is the maximum air expired after maximal inspiration.",
  }),
  "hsb-2014-mj-p2-q2-p5": Object.freeze({
    paperId: "hsb-2014-mj-p2", accepted: ["neuron", "nerve cell"], confirmedIncorrect: ["muscle cell", "red blood cell"],
    sourceNote: "Figure 3 labels a neuron (nerve cell) specialised to transmit impulses.",
  }),
  "hsb-2014-mj-p2-q2-p6": Object.freeze({
    paperId: "hsb-2014-mj-p2", accepted: ["differentiated", "specialised", "specialized"],
    confirmedIncorrect: ["undifferentiated", "stem cells"], sourceNote: "The pictured human cells are differentiated, specialised cells.",
  }),
  "hsb-2014-mj-p2-q3-p4": Object.freeze({
    paperId: "hsb-2014-mj-p2", accepted: ["test tube 1", "tube 1", "1"], confirmedIncorrect: ["test tube 2", "test tube 3", "2", "3"],
    sourceNote: "Test Tube 1 contains active amylase at 37°C and is the source's starch-digestion condition.",
  }),
  "hsb-2014-mj-p2-q3-p7": Object.freeze({
    paperId: "hsb-2014-mj-p2", accepted: ["small intestine", "ileum"], confirmedIncorrect: ["stomach", "large intestine"],
    sourceNote: "The final stages of starch digestion occur in the small intestine.",
  }),
  "hsb-2014-mj-p2-q4-p2": Object.freeze({
    paperId: "hsb-2014-mj-p2", accepted: ["germ cells", "reproductive cells", "germ-line cells", "germ line cells"],
    confirmedIncorrect: ["somatic cells", "body cells"], sourceNote: "Meiosis occurs in germ-line/reproductive cells in the gonads to form gametes.",
  }),
  "hsb-2014-jan-p2-q1-p2": Object.freeze({
    paperId: "hsb-2014-jan-p2", accepted: ["respiratory"], confirmedIncorrect: ["nutritional", "lifestyle", "sexually transmitted"],
    sourceNote: "Asthma is a respiratory disease.",
  }),
  "hsb-2014-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2014-mj-p2", accepted: ["cd4 t helper lymphocyte", "cd4 t cell", "t helper lymphocyte", "helper t cell", "t lymphocyte", "lymphocyte"], confirmedIncorrect: ["red blood cell", "platelet"],
    sourceNote: "HIV targets CD4 helper T lymphocytes, which are white blood cells involved in immune defence.",
  }),
  "hsb-2014-mj-p2-q1-p6": Object.freeze({
    paperId: "hsb-2014-mj-p2", accepted: ["haiti"], confirmedIncorrect: ["barbados", "cuba", "jamaica"],
    sourceNote: "Haiti has the highest listed estimate of persons living with HIV/AIDS in the paper's 2009 table.",
  }),
  "hsb-2014-mj-p2-q1-p7": Object.freeze({
    paperId: "hsb-2014-mj-p2", accepted: ["barbados"], confirmedIncorrect: ["cuba", "haiti", "jamaica"],
    sourceNote: "Barbados has the lowest listed AIDS-death count in the paper's 2009 table.",
  }),
  "hsb-2014-mj-p2-q2-p3": Object.freeze({
    paperId: "hsb-2014-mj-p2", accepted: ["genetic material", "nucleic acid", "dna", "rna"], confirmedIncorrect: ["cell membrane", "cytoplasm", "nucleus"],
    sourceNote: "Both viruses and plant cells contain nucleic acid; viruses may carry DNA or RNA and are not cells.",
  }),
  "hsb-2014-mj-p2-q3-p2": Object.freeze({
    paperId: "hsb-2014-mj-p2", accepted: ["carbohydrate", "carbohydrates", "protein", "proteins", "fat", "fats", "lipid", "lipids"], confirmedIncorrect: ["vitamin", "vitamins", "mineral", "minerals"],
    sourceNote: "Pancreatic juice contains enzymes that digest carbohydrate, protein and fat; the item asks for one affected food group.",
  }),
  "hsb-2014-mj-p2-q4-p4": Object.freeze({
    paperId: "hsb-2014-mj-p2", accepted: ["down syndrome", "down's syndrome", "trisomy 21"], confirmedIncorrect: ["sickle cell anaemia", "sickle cell anemia", "haemophilia", "hemophilia"],
    sourceNote: "Down syndrome is caused by an extra copy of chromosome 21, commonly arising from chromosome-separation error during gamete formation.",
  }),
  "hsb-2010-mj-p2-q2-p4": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["accommodation", "accommodation of the eye"], confirmedIncorrect: ["dark adaptation", "pupil reflex"],
    sourceNote: "The eye changes lens curvature to focus near and distant objects by accommodation.",
  }),
  "hsb-2010-mj-p2-q3-p2": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["tendons attach muscle to bone while ligaments attach bone to bone", "tendon connects muscle to bone while ligament connects bone to bone", "tendons connect muscle to bone; ligaments connect bone to bone", "tendons attach muscles to bones; ligaments attach bones to bones"], confirmedIncorrect: ["tendons attach bone to bone while ligaments attach muscle to bone"],
    sourceNote: "The defining distinction is attachment: tendon joins muscle to bone; ligament joins bone to bone.",
  }),
  "hsb-2010-mj-p2-q3-p5": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["a pair of muscles that contract and relax alternately to move a joint", "one muscle contracts while the other relaxes to produce opposite movements", "muscles that work in opposite directions at a joint"], confirmedIncorrect: ["both muscles contract together to produce the same movement"],
    sourceNote: "Antagonistic muscles work as an opposing pair: when one contracts, the other relaxes.",
  }),
  "hsb-2010-mj-p2-q5-p4": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["fat", "fats", "lipid", "lipids", "protein", "proteins"], confirmedIncorrect: ["water", "vitamin", "vitamins"],
    sourceNote: "Fats/lipids and, when needed, proteins can be metabolised as energy substrates in addition to glucose.",
  }),
  "hsb-2010-mj-p2-q5-p7": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["vitamin a", "retinol"], confirmedIncorrect: ["vitamin c", "vitamin d", "vitamin b12"],
    sourceNote: "Vitamin A deficiency can impair vision in dim light; this one-mark answer is not a diagnosis of night blindness.",
  }),
  "hsb-2010-mj-p2-q8-p1": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["inherited differences in genetic information among individuals", "differences in genes or alleles among individuals of a population", "differences in inherited genetic material between individuals"], confirmedIncorrect: ["differences caused only by the environment"],
    sourceNote: "Genetic variation refers to inherited differences in genetic information among individuals of a population.",
  }),
  "hsb-2010-mj-p2-q8-p2": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["differences caused by environmental factors", "differences caused by surroundings or experience", "variation caused by diet climate or training"], confirmedIncorrect: ["differences caused only by genes"],
    sourceNote: "Environmental variation results from surroundings or experiences; many traits reflect both genes and environment.",
  }),
  "hsb-2010-mj-p2-q4-p4": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["fever", "high temperature", "headache", "abdominal pain", "stomach pain", "weakness", "constipation", "diarrhoea", "diarrhea"], confirmedIncorrect: ["hair loss", "broken bone"],
    sourceNote: "Typhoid may cause sustained fever, headache, weakness, abdominal pain, constipation or diarrhoea; these signs alone do not diagnose it.",
  }),
  "hsb-2010-mj-p2-q4-p6": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["antibiotics", "antibiotic treatment", "clinician-prescribed antibiotics"], confirmedIncorrect: ["antiviral drugs", "antifungal drugs"],
    sourceNote: "Typhoid is a bacterial infection treated with antibiotics prescribed by a clinician, with choice guided by current local resistance information.",
  }),
  "hsb-2010-mj-p2-q5-p5": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["mitochondrion", "mitochondria"], confirmedIncorrect: ["chloroplast", "nucleus", "golgi apparatus"],
    sourceNote: "The mitochondrion is the organelle associated with aerobic respiration and major ATP production from glucose; glycolysis itself occurs in the cytoplasm.",
  }),
  "hsb-2010-mj-p2-q10-p2": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["nutrient enrichment of water", "enrichment of water with nitrates and phosphates", "excess nutrients cause excessive algal growth", "excess nutrients cause algal blooms and oxygen depletion"], confirmedIncorrect: ["water loses all nutrients", "ozone depletion"],
    sourceNote: "Eutrophication is nutrient enrichment that can cause excessive algal/plant growth and later reduce dissolved oxygen.",
  }),
  "hsb-2010-mj-p2-q10-p5": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["treat sewage at a treatment plant", "sewage treatment plant", "properly designed septic tank", "maintain a septic system", "connect to a safe sewer system"], confirmedIncorrect: ["discharge untreated sewage into rivers", "dump sewage into the sea"],
    sourceNote: "Proper disposal includes suitable sewage treatment or a correctly designed and maintained septic/sewer system; untreated discharge contaminates waterways.",
  }),
  "hsb-2010-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["x", "line x"], confirmedIncorrect: ["y", "line y"],
    sourceNote: "The graph's X curve shows an earlier adolescent growth spurt and lower adult weight, matching the paper's intended female growth comparison; this is a simplified population example, not a rule for every individual.",
  }),
  "hsb-2010-mj-p2-q3-p3": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["hinge joint", "hinge", "ball and socket joint", "ball-and-socket joint"], confirmedIncorrect: ["pivot joint", "fixed joint"],
    sourceNote: "Both the knee hinge joint and hip ball-and-socket joint are used in kicking; accept either correctly named joint.",
  }),
  "hsb-2010-mj-p2-q6-p3": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["7", "ph 7", "approximately 7", "neutral ph"], confirmedIncorrect: ["4", "10"],
    sourceNote: "The supplied graph shows salivary amylase activity peaking at about pH 7 (neutral).",
  }),
  "hsb-2010-mj-p2-q7-p5": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["more resources for each child", "more money to support each child", "more time and attention for each child", "easier to provide education and healthcare", "less financial strain"], confirmedIncorrect: ["children are guaranteed to be healthier"],
    sourceNote: "A smaller family may make it easier to provide time, education, healthcare and financial support; family planning is a personal choice.",
  }),
  "hsb-2010-mj-p2-q9-p6": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["high cost of antiretroviral drugs", "limited availability of treatment", "difficulty accessing treatment", "side effects of treatment", "difficulty adhering to long-term medication"], confirmedIncorrect: ["antiretroviral treatment is ineffective"],
    sourceNote: "Historical barriers may include cost, availability, side effects and adherence, but antiretroviral therapy is effective and should not be discouraged.",
  }),
  "hsb-2016-mj-p2-q1-p3": Object.freeze({
    paperId: "hsb-2016-mj-p2", accepted: ["fish", "lentil peas", "lentils", "peas"], confirmedIncorrect: ["plantain", "carrots"],
    sourceNote: "Fish and lentil peas are the protein-rich choices among those listed for muscle growth and repair.",
  }),
  "hsb-2016-mj-p2-q1-p6": Object.freeze({
    paperId: "hsb-2016-mj-p2", accepted: ["country x", "x"], confirmedIncorrect: ["country y", "y"],
    sourceNote: "Country X has the higher plotted incidence for both marasmus and kwashiorkor in the source table.",
  }),
  "hsb-2016-mj-p2-q1-p7": Object.freeze({
    paperId: "hsb-2016-mj-p2", accepted: ["country y", "y"], confirmedIncorrect: ["country x", "x"],
    sourceNote: "Adding the four listed disease values gives Country Y the lower total in the source table.",
  }),
  "hsb-2016-mj-p2-q4-p8": Object.freeze({
    paperId: "hsb-2016-mj-p2", accepted: ["gonorrhoea", "gonorrhea", "chlamydia", "genital herpes", "herpes simplex", "trichomoniasis", "syphilis", "hiv"], confirmedIncorrect: ["malaria", "cholera", "tuberculosis"],
    sourceNote: "Examples of sexually transmitted infections include gonorrhoea, chlamydia, genital herpes, trichomoniasis, syphilis and HIV.",
  }),
  "hsb-2013-mj-p2-q2-p2": Object.freeze({
    paperId: "hsb-2013-mj-p2", accepted: ["sperm cell", "spermatozoon", "sperm"], confirmedIncorrect: ["red blood cell", "nerve cell"],
    sourceNote: "The specialised cell in Figure 1 is a sperm cell.",
  }),
  "hsb-2013-mj-p2-q3-p2": Object.freeze({
    paperId: "hsb-2013-mj-p2", accepted: ["mechanical digestion", "physical digestion"], confirmedIncorrect: ["chemical digestion", "absorption"],
    sourceNote: "Teeth cut and grind food by mechanical (physical) digestion.",
  }),
  "hsb-2013-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2013-mj-p2", accepted: ["mitosis"], confirmedIncorrect: ["meiosis"],
    sourceNote: "Mitosis produces genetically similar daughter cells.",
  }),
  "hsb-2013-mj-p2-q4-p2": Object.freeze({
    paperId: "hsb-2013-mj-p2", accepted: ["46", "forty six"], confirmedIncorrect: ["23", "twenty three"],
    sourceNote: "Mitosis in a typical human somatic cell produces daughter cells with 46 chromosomes.",
  }),
  "hsb-2013-mj-p2-q4-p3": Object.freeze({
    paperId: "hsb-2013-mj-p2", accepted: ["somatic cells", "body cells"], confirmedIncorrect: ["gametes", "sex cells"],
    sourceNote: "Mitosis occurs in somatic/body cells for growth and repair.",
  }),
  "hsb-2013-mj-p2-q4-p4": Object.freeze({
    paperId: "hsb-2013-mj-p2", accepted: ["crossing over", "genetic recombination", "recombination"], confirmedIncorrect: ["independent assortment", "fertilisation", "fertilization"],
    sourceNote: "Exchange of DNA between homologous chromosomes is crossing over.",
  }),
  "hsb-2012-mj-p2-q3-p7": Object.freeze({
    paperId: "hsb-2012-mj-p2", accepted: ["neurotransmitters", "neurotransmitter", "chemical messengers"], confirmedIncorrect: ["hormones", "enzymes"],
    sourceNote: "The chemicals released from synaptic vesicles are neurotransmitters.",
  }),
  "hsb-2011-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2011-mj-p2", accepted: ["virus", "dengue virus"], confirmedIncorrect: ["bacterium", "plasmodium"],
    sourceNote: "Dengue is caused by dengue virus.",
  }),
  "hsb-2011-mj-p2-q3-p1": Object.freeze({
    paperId: "hsb-2011-mj-p2", accepted: ["diffusion"], confirmedIncorrect: ["osmosis", "active transport"],
    sourceNote: "Perfume molecules spread from a region of higher to lower concentration by diffusion.",
  }),
  "hsb-2011-mj-p2-q3-p5": Object.freeze({
    paperId: "hsb-2011-mj-p2", accepted: ["cell membrane", "plasma membrane", "cell surface membrane"],
    confirmedIncorrect: ["nucleus", "mitochondrion"], sourceNote: "Carrier proteins used in active transport are located in the cell-surface membrane.",
  }),
  "hsb-2011-jan-p2-q1-p1": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["bacterium", "bacteria"], confirmedIncorrect: ["virus", "fungus"],
    sourceNote: "Typhoid is caused by Salmonella Typhi, a bacterium.",
  }),
  "hsb-2011-jan-p2-q1-p2": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["virus", "viral"], confirmedIncorrect: ["bacterium", "fungus"],
    sourceNote: "Dengue is caused by a virus.",
  }),
  "hsb-2011-jan-p2-q1-p3": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["bacterium", "bacteria"], confirmedIncorrect: ["virus", "fungus"],
    sourceNote: "Tuberculosis is caused by Mycobacterium tuberculosis, a bacterium.",
  }),
  "hsb-2011-jan-p2-q3-p2": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["haemoglobin", "hemoglobin"], confirmedIncorrect: ["chlorophyll", "melanin"],
    sourceNote: "Haemoglobin is the red pigment in red blood cells.",
  }),
  "hsb-2011-jan-p2-q3-p5": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["blood clotting", "clotting", "form a clot", "reduce blood loss"],
    confirmedIncorrect: ["carry oxygen", "produce antibodies"], sourceNote: "Platelets help form a clot and reduce blood loss.",
  }),
  "hsb-2011-jan-p2-q4-p3": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["medulla oblongata", "medulla"], confirmedIncorrect: ["cerebellum", "cerebrum"],
    sourceNote: "The respiratory centres in the medulla oblongata respond to rising carbon dioxide and regulate breathing.",
  }),
  "hsb-2011-jan-p2-q4-p4": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["virus", "viral"], confirmedIncorrect: ["bacterium", "fungus"],
    sourceNote: "Influenza is caused by a virus.",
  }),
  "hsb-2011-jan-p2-q5-p4": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["calcium"], confirmedIncorrect: ["iron", "iodine"],
    sourceNote: "Calcium is a mineral required for normal tooth mineralisation.",
  }),
  "hsb-2011-jan-p2-q6-p1": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["ovaries", "ovary"], confirmedIncorrect: ["testes", "pituitary gland"],
    sourceNote: "The ovaries produce oestrogen.",
  }),
  "hsb-2011-jan-p2-q7-p2": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["two different alleles", "different alleles", "heterozygous"],
    confirmedIncorrect: ["two identical alleles", "homozygous"], sourceNote: "Heterozygous means having two different alleles of a gene.",
  }),
  "hsb-2011-jan-p2-q7-p3": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["46", "forty six"], confirmedIncorrect: ["23", "twenty three"],
    sourceNote: "A typical human muscle cell has 46 chromosomes in its nucleus.",
  }),
  "hsb-2010-mj-p2-q4-p2": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["phagocytes", "phagocyte"], confirmedIncorrect: ["lymphocytes", "platelets"],
    sourceNote: "Phagocytes engulf pathogens by phagocytosis.",
  }),
  "hsb-2010-mj-p2-q4-p3": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["bacterium", "bacteria", "salmonella typhi", "salmonella enterica serovar typhi"],
    confirmedIncorrect: ["virus", "fungus"], sourceNote: "Typhoid is caused by Salmonella enterica serovar Typhi, a bacterium.",
  }),
  "hsb-2010-mj-p2-q5-p1": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["breakdown of glucose using oxygen to release energy", "release of energy from glucose in the presence of oxygen", "uses oxygen to release energy from glucose"],
    confirmedIncorrect: ["breakdown of glucose without oxygen"], sourceNote: "Aerobic respiration releases energy from glucose using oxygen.",
  }),
  "hsb-2010-mj-p2-q5-p2": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["release of energy without oxygen", "breakdown of glucose without oxygen", "respiration without oxygen"],
    confirmedIncorrect: ["respiration using oxygen"], sourceNote: "Anaerobic respiration releases energy without oxygen.",
  }),
  "hsb-2010-mj-p2-q5-p3": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["carbon dioxide", "water", "lactate", "lactic acid"],
    confirmedIncorrect: ["urea", "oxygen"], sourceNote: "Carbon dioxide and water are products of aerobic respiration; lactate can result from anaerobic respiration in muscle.",
  }),
  "hsb-2010-mj-p2-q6-p2": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["starch", "carbohydrate"], confirmedIncorrect: ["protein", "fat"],
    sourceNote: "Salivary amylase digests starch, a carbohydrate.",
  }),
  "hsb-2010-mj-p2-q6-p6": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["alkaline", "slightly alkaline"], confirmedIncorrect: ["acidic", "neutral"],
    sourceNote: "Pancreatic amylase works best in slightly alkaline conditions in the small intestine.",
  }),
  "hsb-2010-mj-p2-q6-p7": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["bicarbonate", "bicarbonate ions", "hydrogencarbonate"],
    confirmedIncorrect: ["hydrochloric acid", "pepsin"], sourceNote: "Bicarbonate ions in pancreatic juice help neutralise acidic chyme.",
  }),
  "hsb-2010-mj-p2-q7-p2": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["urethra"], confirmedIncorrect: ["ureter", "ureteric duct"],
    sourceNote: "The urethra is the passage most likely compressed by an enlarged prostate.",
  }),
  "hsb-2010-mj-p2-q8-p3": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["deoxyribonucleic acid"], confirmedIncorrect: ["ribonucleic acid", "deoxyribose nucleic acid"],
    sourceNote: "DNA means deoxyribonucleic acid.",
  }),
  "hsb-2010-mj-p2-q9-p1": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["herpes simplex virus", "hsv"], confirmedIncorrect: ["bacterium", "neisseria gonorrhoeae"],
    sourceNote: "Genital herpes is caused by herpes simplex virus.",
  }),
  "hsb-2010-mj-p2-q9-p2": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["bacterium", "bacteria", "neisseria gonorrhoeae"],
    confirmedIncorrect: ["virus", "herpes simplex virus"], sourceNote: "Gonorrhoea is caused by the bacterium Neisseria gonorrhoeae.",
  }),
  "hsb-2010-mj-p2-q9-p3": Object.freeze({
    paperId: "hsb-2010-mj-p2", accepted: ["hiv", "human immunodeficiency virus"], confirmedIncorrect: ["aids", "human immunodeficiency syndrome"],
    sourceNote: "HIV is the virus that can lead to AIDS; AIDS is the advanced clinical stage of HIV infection.",
  }),
  "hsb-2005-mj-p2-q1-p3": Object.freeze({
    paperId: "hsb-2005-mj-p2", accepted: ["glucose absorption in the small intestine", "mineral ion uptake by root hair cells", "mineral uptake by root hair cells", "sodium potassium atpase pump", "na k atpase pump"],
    confirmedIncorrect: ["osmosis", "diffusion"], sourceNote: "The CXC June 2005 subject report specifically gives the Na+/K+ ATPase pump as an example and notes that naming only a location is not sufficient. The other accepted answers name active uptake processes.",
  }),
  "hsb-2005-mj-p2-q1-p6": Object.freeze({
    paperId: "hsb-2005-mj-p2", accepted: ["diffusion"], confirmedIncorrect: ["osmosis", "active transport"],
    sourceNote: "Ink spreads through water by diffusion from higher to lower concentration.",
  }),
  "hsb-2005-mj-p2-q3-p2": Object.freeze({
    paperId: "hsb-2005-mj-p2", accepted: ["pupil"], confirmedIncorrect: ["iris", "retina"],
    sourceNote: "The pupil becomes smaller in bright light as iris muscles constrict it.",
  }),
  "hsb-2006-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2006-mj-p2", accepted: ["controls movement of substances into and out of the cell", "selectively permeable boundary", "selectively permeable membrane"],
    confirmedIncorrect: ["produces energy for the cell"], sourceNote: "The cell-surface membrane controls movement of substances into and out of the cell.",
  }),
  "hsb-2006-mj-p2-q1-p3": Object.freeze({
    paperId: "hsb-2006-mj-p2", accepted: ["aerobic respiration", "atp production", "energy release in respiration"],
    confirmedIncorrect: ["photosynthesis", "protein synthesis"], sourceNote: "Mitochondria are a site of aerobic respiration and ATP production.",
  }),
  "hsb-2006-mj-p2-q2-p2": Object.freeze({
    paperId: "hsb-2006-mj-p2", accepted: ["parasympathetic", "parasympathetic nervous system"],
    confirmedIncorrect: ["somatic nervous system", "central nervous system"], sourceNote: "The parasympathetic and sympathetic divisions are parts of the autonomic nervous system.",
  }),
  "hsb-2006-mj-p2-q2-p3": Object.freeze({
    paperId: "hsb-2006-mj-p2", accepted: ["spinal cord", "thoracolumbar spinal cord"], confirmedIncorrect: ["brain", "cerebrum"],
    sourceNote: "Sympathetic outflow originates from the thoracolumbar spinal cord.",
  }),
  "hsb-2007-mj-p2-q4-p2": Object.freeze({
    paperId: "hsb-2007-mj-p2",
    accepted: ["reversible reaction", "the reaction is reversible", "reversible"],
    confirmedIncorrect: ["irreversible reaction"],
    sourceNote: "Carbon dioxide hydration in red blood cells is reversible; the historical item asks for the reaction type, not the full transport pathway.",
  }),
  "hsb-2007-mj-p2-q4-p3": Object.freeze({
    paperId: "hsb-2007-mj-p2", accepted: ["bicarbonate ions", "bicarbonate", "hydrogencarbonate ions"],
    confirmedIncorrect: ["carbon dioxide dissolved in plasma", "oxygen"], sourceNote: "Most carbon dioxide is carried in blood as bicarbonate ions in plasma.",
  }),
  "hsb-2007-jan-p2-q3-p4": Object.freeze({
    paperId: "hsb-2007-jan-p2", accepted: ["tolerance", "drug tolerance", "opioid tolerance"],
    confirmedIncorrect: ["immunity", "photosynthesis"], sourceNote: "Tolerance can reduce the effect of the same opioid dose after repeated use.",
  }),
  "hsb-2008-jan-p2-q1-p2": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["contract", "contracts", "muscle contracts"], confirmedIncorrect: ["relax", "relaxes"],
    sourceNote: "The arm muscle contracts to pull away from the thorn.",
  }),
  "hsb-2008-jan-p2-q2-p2": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["sexual reproduction", "sexual"], confirmedIncorrect: ["asexual reproduction", "asexual"],
    sourceNote: "Fertilisation occurs during sexual reproduction.",
  }),
  "hsb-2008-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2008-mj-p2", accepted: ["light", "carbon dioxide", "suitable temperature", "warmth"],
    confirmedIncorrect: ["darkness", "no light"], sourceNote: "Photosynthesis also requires light; suitable temperature and carbon dioxide availability are conditions too.",
  }),
  "hsb-2009-jan-p2-q2-p3": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["no", "normally no", "not normally"], confirmedIncorrect: ["yes", "normally yes"],
    sourceNote: "Healthy kidneys normally reabsorb filtered glucose, leaving little to no glucose in urine; this answer alone is not a diagnosis.",
  }),
  "hsb-2009-jan-p2-q2-p5": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["active transport"], confirmedIncorrect: ["diffusion", "osmosis"],
    sourceNote: "Glucose is reabsorbed by active transport in the proximal convoluted tubule.",
  }),
  "hsb-2009-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["alveoli", "air sacs", "alveolar sacs"], confirmedIncorrect: ["bronchi", "trachea"],
    sourceNote: "Gaseous exchange occurs across alveoli in the lungs.",
  }),
  "hsb-2009-mj-p2-q2-p3": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["insulin"], confirmedIncorrect: ["glucagon", "adrenaline"],
    sourceNote: "The expected hormone is insulin; diabetes mellitus is not always simply an absence of insulin.",
  }),
  "hsb-2009-mj-p2-q7-p2": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["water pollution", "land pollution", "soil pollution", "noise pollution", "thermal pollution", "light pollution"], confirmedIncorrect: ["air pollution"],
    sourceNote: "The prompt asks for a type of pollution other than air pollution; these are standard distinct examples.",
  }),
  "hsb-2009-mj-p2-q8-p1": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["not broken down by microorganisms", "cannot be broken down by microorganisms", "does not decompose naturally", "does not readily decompose", "persists in the environment"], confirmedIncorrect: ["readily decomposes", "readily broken down by microorganisms"],
    sourceNote: "The definition distinguishes material that does not readily decompose through biological action; the accepted phrases are concise equivalents.",
  }),
  "hsb-2009-mj-p2-q8-p3": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["recycle", "recycling"], confirmedIncorrect: ["reuse", "reduce"],
    sourceNote: "Sorting used bottles and newspapers for processing into materials/products is recycling.",
  }),
  "hsb-2009-mj-p2-q8-p4": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["reuse", "reusing"], confirmedIncorrect: ["recycle", "reduce"],
    sourceNote: "Refilling and using the same bottle again is reuse.",
  }),
  "hsb-2009-mj-p2-q8-p5": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["reduce", "reducing"], confirmedIncorrect: ["reuse", "recycle"],
    sourceNote: "Carrying a basket to avoid single-use packaging reduces waste at source.",
  }),
  "hsb-2009-mj-p2-q9-p4": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["vomiting", "dehydration", "muscle cramps", "abdominal cramps"], confirmedIncorrect: ["diarrhoea", "diarrhea"],
    sourceNote: "The prompt asks for one cholera sign or symptom other than diarrhoea; these are recognized additional symptoms or consequences.",
  }),
  "hsb-2009-mj-p2-q9-p6": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["weakens the immune system", "reduces immunity", "lowers immune defence", "destroys t lymphocytes", "destroys cd4 t cells", "increases susceptibility to infection"], confirmedIncorrect: ["strengthens the immune system", "increases immunity"],
    sourceNote: "HIV damages T lymphocytes and weakens immune defence, increasing susceptibility to infection.",
  }),
  "hsb-2009-mj-p2-q9-p7": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["use condoms", "condom use", "do not share needles", "avoid sharing needles", "use sterile needles", "take antiretroviral treatment to prevent transmission"], confirmedIncorrect: ["share needles", "unprotected sex"],
    sourceNote: "These are recognized HIV prevention methods; the prompt requests one method.",
  }),
  "hsb-2009-mj-p2-q10-p1": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["movement of the whole organism from one place to another", "movement from place to place", "moving the whole body from one place to another"], confirmedIncorrect: ["movement of a body part only", "movement within one place"],
    sourceNote: "Locomotion is movement of the whole organism from one place to another.",
  }),
  "hsb-2009-mj-p2-q10-p4": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["attach muscles to bones", "connect muscles to bones", "transmit force from muscle to bone"], confirmedIncorrect: ["attach bone to bone", "connect bone to bone"],
    sourceNote: "Tendons attach muscle to bone and transmit force to move the skeleton.",
  }),
  "hsb-2009-mj-p2-q10-p5": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["connect bones to each other", "attach bone to bone", "hold bones together at a joint", "stabilise joints", "stabilize joints"], confirmedIncorrect: ["attach muscle to bone", "connect muscle to bone"],
    sourceNote: "Ligaments connect bone to bone and help stabilise joints.",
  }),
  "hsb-2009-mj-p2-q10-p6": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["cushions the ends of bones", "reduces friction at joints", "provides a smooth surface at joints", "absorbs shock at joints"], confirmedIncorrect: ["connects muscle to bone", "connects bone to bone"],
    sourceNote: "Articular cartilage cushions bone ends and provides a low-friction joint surface.",
  }),
  "hsb-2014-jan-p2-q4-p5": Object.freeze({
    paperId: "hsb-2014-jan-p2", accepted: ["primary sedimentation tank", "primary settling tank", "primary sedimentation", "primary clarification tank", "primary clarifier"], confirmedIncorrect: ["screening chamber", "grit chamber", "secondary sedimentation tank"],
    sourceNote: "In the conventional sewage-treatment sequence, primary settling/clarification precedes the activated-sludge tank.",
  }),
  "hsb-2019-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2019-mj-p2", accepted: ["miscarriage", "spontaneous abortion"], confirmedIncorrect: ["induced abortion", "elective abortion"],
    sourceNote: "A naturally occurring abortion is termed a miscarriage or spontaneous abortion.",
  }),
  "hsb-2019-mj-p2-q2-p3": Object.freeze({
    paperId: "hsb-2019-mj-p2", accepted: ["active transport"], confirmedIncorrect: ["osmosis", "simple diffusion"],
    sourceNote: "The three-process item asks for the transport process that uses a carrier protein; the intended answer is active transport. Carrier-mediated facilitated diffusion is a distinct concept but is not one of the listed processes.",
  }),
  "hsb-2019-mj-p2-q2-p8": Object.freeze({
    paperId: "hsb-2019-mj-p2", accepted: ["diffusion", "active transport"], confirmedIncorrect: ["egestion", "excretion"],
    sourceNote: "Nutrients may be absorbed into blood by diffusion or active transport, depending on the nutrient and concentration gradient.",
  }),
  "hsb-2019-mj-p2-q3-p6": Object.freeze({
    paperId: "hsb-2019-mj-p2", accepted: ["long-sightedness", "long sightedness", "hyperopia", "hypermetropia"], confirmedIncorrect: ["short-sightedness", "short sightedness", "myopia"],
    sourceNote: "Difficulty seeing nearby objects clearly is consistent with long-sightedness (hyperopia).",
  }),
  "hsb-2019-mj-p2-q3-p8": Object.freeze({
    paperId: "hsb-2019-mj-p2", accepted: ["convex lens", "converging lens"], confirmedIncorrect: ["concave lens", "diverging lens"],
    sourceNote: "A convex/converging lens corrects long-sightedness by moving the focus onto the retina.",
  }),
  "hsb-2020-mj-p2-q1-p1": Object.freeze({
    paperId: "hsb-2020-mj-p2", accepted: ["atherosclerosis", "arteriosclerosis"], confirmedIncorrect: ["hypertension", "hypotension", "stroke"],
    sourceNote: "Figure 1 shows atherosclerotic plaque narrowing an artery; hypertension is a possible consequence, not the depicted condition.",
  }),
  "hsb-2020-mj-p2-q1-p3": Object.freeze({
    paperId: "hsb-2020-mj-p2", accepted: ["heart attack", "myocardial infarction", "stroke"],
    confirmedIncorrect: ["hypertension", "atherosclerosis"], sourceNote: "Atherosclerosis may lead to a myocardial infarction or stroke, depending on the artery affected.",
  }),
  "hsb-2020-mj-p2-q4-p3": Object.freeze({
    paperId: "hsb-2020-mj-p2", accepted: ["crossing over", "independent assortment"],
    confirmedIncorrect: ["mitosis", "binary fission", "random fertilisation", "random fertilization"], sourceNote: "Crossing over and independent assortment contribute to variation among meiotic daughter cells; random fertilisation occurs after meiosis.",
  }),
  "hsb-2020-jan-p2-q1-p4": Object.freeze({
    paperId: "hsb-2020-jan-p2", accepted: ["fourth trophic level", "fourth level", "top trophic level", "highest trophic level", "4"],
    confirmedIncorrect: ["first trophic level", "producer level"], sourceNote: "The least energy is available at the highest (fourth) trophic level shown.",
  }),
  "hsb-2020-jan-p2-q2-p2": Object.freeze({
    paperId: "hsb-2020-jan-p2", accepted: ["small continuous partial contraction of resting muscles", "low level continuous contraction of resting muscles", "partial contraction that helps maintain posture"],
    confirmedIncorrect: ["complete contraction of a muscle"], sourceNote: "Muscle tone is the small continuous partial contraction of resting muscles.",
  }),
  "hsb-2020-jan-p2-q3-p2": Object.freeze({
    paperId: "hsb-2020-jan-p2", accepted: ["increased metabolic rate", "rapid heartbeat", "heat intolerance", "sweating", "weight loss"],
    confirmedIncorrect: ["decreased metabolic rate", "weight gain"], sourceNote: "Excess thyroid hormone may raise metabolic activity and cause effects such as heat intolerance or rapid heartbeat.",
  }),
  "hsb-2020-jan-p2-q4-p2": Object.freeze({
    paperId: "hsb-2020-jan-p2", accepted: ["convex lens", "converging lens"], confirmedIncorrect: ["concave lens", "diverging lens"],
    sourceNote: "The source's identified focusing defect is corrected by a convex (converging) lens.",
  }),
  "hsb-2020-jan-p2-q4-p3": Object.freeze({
    paperId: "hsb-2020-jan-p2", accepted: ["distant objects appear blurred", "distant objects are difficult to see clearly", "blurred distance vision", "distant objects are out of focus"], confirmedIncorrect: ["distant objects appear clear"],
    sourceNote: "In short-sightedness (myopia), distant images focus in front of the retina and appear blurred.",
  }),
  "hsb-2020-jan-p2-q4-p4": Object.freeze({
    paperId: "hsb-2020-jan-p2", accepted: ["near objects appear clear", "near objects are seen more clearly", "clear near vision"], confirmedIncorrect: ["near objects appear blurred"],
    sourceNote: "People with short-sightedness usually see near objects more clearly than distant ones.",
  }),
  "hsb-2020-jan-p2-q2-p4": Object.freeze({
    paperId: "hsb-2020-jan-p2", accepted: ["improves cardiovascular fitness", "strengthens the heart and lungs", "supports bone health", "helps maintain a healthy weight", "improves mood", "supports healthy metabolism"], confirmedIncorrect: ["exercise is unnecessary for health"],
    sourceNote: "Regular physical activity benefits cardiovascular/respiratory fitness, bones, mood and metabolism; the response must name a reason other than muscle tone.",
  }),
  "hsb-2020-jan-p2-q3-p6": Object.freeze({
    paperId: "hsb-2020-jan-p2", accepted: ["frequent urination", "excessive thirst", "fatigue", "blurred vision", "slow wound healing", "unexplained weight loss"], confirmedIncorrect: ["low blood glucose is a defining sign of diabetes"],
    sourceNote: "Common signs of diabetes mellitus include frequent urination, excessive thirst, fatigue, blurred vision and slow wound healing; symptoms require clinical testing for diagnosis.",
  }),
  "hsb-2020-jan-p2-q4-p7": Object.freeze({
    paperId: "hsb-2020-jan-p2", accepted: ["cataract surgery", "surgery to replace the cloudy lens", "remove the cloudy lens and implant an artificial lens"],
    confirmedIncorrect: ["antibiotics", "glasses remove the cataract"], sourceNote: "Cataract surgery can remove the cloudy lens and replace it with an artificial intraocular lens.",
  }),
  "hsb-2020-jan-p2-q4-p8": Object.freeze({
    paperId: "hsb-2020-jan-p2", accepted: ["less light reaches the retina", "reduced light enters the eye", "dim objects are harder to see"],
    confirmedIncorrect: ["more light reaches the retina"], sourceNote: "If pupils cannot dilate, less light enters in dim conditions, making night vision more difficult.",
  }),
  "hsb-2023-jan-p2-q1-p1": Object.freeze({
    paperId: "hsb-2023-jan-p2", accepted: ["carbon dioxide", "methane", "nitrous oxide", "water vapour", "water vapor"],
    confirmedIncorrect: ["oxygen", "nitrogen"], sourceNote: "Carbon dioxide, methane, nitrous oxide and water vapour are greenhouse gases.",
  }),
  "hsb-2023-jan-p2-q1-p3": Object.freeze({
    paperId: "hsb-2023-jan-p2", accepted: ["insect infestation", "insect infestations"],
    confirmedIncorrect: ["flood", "drought"], sourceNote: "The graph shows the largest 2000–2020 increase for insect infestation (about 500 to 1500).",
  }),
  "hsb-2023-jan-p2-q1-p4": Object.freeze({
    paperId: "hsb-2023-jan-p2", accepted: ["extreme temperatures", "extreme temperature"],
    confirmedIncorrect: ["insect infestation", "flood"], sourceNote: "Extreme temperatures have the highest frequency in 2000 in the source graph.",
  }),
  "hsb-2023-jan-p2-q2-p1": Object.freeze({
    paperId: "hsb-2023-jan-p2", accepted: ["b", "label b"], confirmedIncorrect: ["a", "c", "d"],
    sourceNote: "In Figure 2, label B points to a testis, where sperm are produced.",
  }),
  "hsb-2023-jan-p2-q2-p2": Object.freeze({
    paperId: "hsb-2023-jan-p2", accepted: ["d", "label d"], confirmedIncorrect: ["a", "b", "c"],
    sourceNote: "In Figure 2, label D points to the prostate gland.",
  }),
  "hsb-2023-jan-p2-q2-p3": Object.freeze({
    paperId: "hsb-2023-jan-p2", accepted: ["a", "label a"], confirmedIncorrect: ["b", "c", "d"],
    sourceNote: "In Figure 2, label A points to the seminal vesicle.",
  }),
  "hsb-2023-jan-p2-q2-p6": Object.freeze({
    paperId: "hsb-2023-jan-p2", accepted: ["progesterone"], confirmedIncorrect: ["follicle-stimulating hormone", "fsh", "luteinizing hormone", "lh"],
    sourceNote: "Progesterone from the corpus luteum supports the endometrium during the luteal phase.",
  }),
  "hsb-2023-jan-p2-q2-p8": Object.freeze({
    paperId: "hsb-2023-jan-p2", accepted: ["stimulates growth and maturation of ovarian follicles", "stimulates ovarian follicle development", "promotes follicle maturation"],
    confirmedIncorrect: ["triggers ovulation", "causes the endometrium to shed"], sourceNote: "FSH stimulates ovarian follicle growth and maturation.",
  }),
  "hsb-2021-jan-p2-q1-p4": Object.freeze({
    paperId: "hsb-2021-jan-p2", accepted: ["2", "2 minutes", "two minutes"], confirmedIncorrect: ["9", "9 minutes"],
    sourceNote: "Figure 4 marks the start of strenuous exercise and oxygen deficit at two minutes.",
  }),
  "hsb-2021-jan-p2-q1-p6": Object.freeze({
    paperId: "hsb-2021-jan-p2", accepted: ["anaerobic respiration", "anaerobic respiration in muscles", "increased breathing and heart rate"],
    confirmedIncorrect: ["aerobic respiration only", "photosynthesis"], sourceNote: "The body can partly meet the oxygen shortfall through anaerobic respiration and faster oxygen delivery.",
  }),
  "hsb-2021-jan-p2-q1-p7": Object.freeze({
    paperId: "hsb-2021-jan-p2", accepted: ["30", "30 minutes", "30 min"], confirmedIncorrect: ["9", "9 minutes"],
    sourceNote: "Figure 4 labels the post-exercise recovery curve and shows oxygen uptake returning to its resting level at 30 minutes; the broken x-axis means intermediate time is not to scale.",
  }),
  "hsb-2021-jan-p2-q2-p2": Object.freeze({
    paperId: "hsb-2021-jan-p2", accepted: ["filters the blood", "removes old red blood cells", "supports immune responses", "stores blood cells"],
    confirmedIncorrect: ["produces bile", "produces insulin"], sourceNote: "The spleen filters blood, removes aged red cells, stores some blood cells and supports immune responses.",
  }),
  "hsb-2021-jan-p2-q2-p5": Object.freeze({
    paperId: "hsb-2021-jan-p2", accepted: ["artificially acquired active immunity", "artificial active immunity", "active immunity from vaccination"],
    confirmedIncorrect: ["natural passive immunity", "artificial passive immunity"], sourceNote: "Vaccination stimulates the person's own immune response and memory, producing artificially acquired active immunity.",
  }),
  "hsb-2021-jan-p2-q4-p1": Object.freeze({
    paperId: "hsb-2021-jan-p2", accepted: ["hiv", "human immunodeficiency virus"], confirmedIncorrect: ["aids", "human immunodeficiency syndrome"],
    sourceNote: "HIV is the virus that causes AIDS; AIDS is the advanced clinical stage of HIV infection.",
  }),
  "hsb-2021-jan-p2-q4-p2": Object.freeze({
    paperId: "hsb-2021-jan-p2", accepted: ["use condoms correctly and consistently", "do not share needles", "hiv testing and treatment", "prevent parent to child transmission"],
    confirmedIncorrect: ["share needles", "avoid all physical contact with people who have hiv"], sourceNote: "Condoms, avoiding shared needles, testing/treatment and perinatal care can limit HIV transmission.",
  }),
  "hsb-2021-jan-p2-q4-p8": Object.freeze({
    paperId: "hsb-2021-jan-p2", accepted: ["reduces the risk of sexually transmitted infections", "prevents many sexually transmitted infections", "reduces sti transmission"],
    confirmedIncorrect: ["increases sexually transmitted infections"], sourceNote: "Correct and consistent condom use reduces the risk of many sexually transmitted infections.",
  }),
  "hsb-2011-jan-p2-q2-p5": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["increased metabolic rate", "weight loss", "heat intolerance", "sweating", "tremor", "anxiety", "rapid heartbeat"],
    confirmedIncorrect: ["reduced metabolic rate", "weight gain"], sourceNote: "An overactive thyroid may raise metabolism and cause effects such as heat intolerance or rapid heartbeat.",
  }),
  "hsb-2011-jan-p2-q3-p4": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["small cell fragments", "no nucleus", "irregular shape", "much smaller than blood cells"],
    confirmedIncorrect: ["large cells with a nucleus", "contain haemoglobin"], sourceNote: "Platelets are small anucleate cell fragments, often with an irregular shape.",
  }),
  "hsb-2011-jan-p2-q3-p7": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["stop smoking", "do not smoke", "regular physical activity", "exercise regularly", "balanced diet low in saturated fat"],
    confirmedIncorrect: ["smoke more", "eat more saturated fat"], sourceNote: "Not smoking, regular activity and a balanced diet can reduce atherosclerosis risk.",
  }),
  "hsb-2011-jan-p2-q4-p5": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["respiratory droplets", "infectious respiratory particles", "aerosols", "contaminated hands"],
    confirmedIncorrect: ["mosquito bites", "inherited from parents"], sourceNote: "Influenza spreads mainly through respiratory particles and can also spread via contaminated hands.",
  }),
  "hsb-2011-jan-p2-q5-p5": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["callaloo", "kale", "broccoli", "pak choi", "leafy greens", "beans"],
    confirmedIncorrect: ["candy", "soft drink"], sourceNote: "Callaloo and other leafy greens, pak choi, broccoli and beans can provide calcium.",
  }),
  "hsb-2011-jan-p2-q6-p4": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["fetal alcohol spectrum disorder", "foetal alcohol spectrum disorder", "fetal alcohol syndrome", "foetal alcohol syndrome", "fasd"],
    confirmedIncorrect: ["down syndrome", "sickle cell disease"], sourceNote: "Prenatal alcohol exposure can cause fetal alcohol spectrum disorder; the vignette alone does not determine an individual diagnosis.",
  }),
  "hsb-2011-jan-p2-q6-p5": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["smoking", "nicotine", "tobacco"], confirmedIncorrect: ["insulin", "vitamin c"],
    sourceNote: "Smoking/nicotine exposure during pregnancy is associated with low birth weight; pregnancy medicine questions require clinical advice.",
  }),
  "hsb-2011-jan-p2-q7-p1": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["structure of dna and proteins that carries genes", "dna and associated proteins carrying genes", "structure that carries genes made of dna and proteins"],
    confirmedIncorrect: ["a cell", "a type of tissue"], sourceNote: "A chromosome is DNA with associated proteins that carries genes.",
  }),
  "hsb-2011-jan-p2-q8-p2": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["aedes mosquito", "aedes aegypti", "anopheles", "anopheles mosquito"],
    confirmedIncorrect: ["earthworm", "butterfly"], sourceNote: "Aedes and Anopheles mosquitoes are vectors found in Caribbean disease transmission contexts.",
  }),
  "hsb-2011-jan-p2-q8-p4": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["antibiotics", "antibiotic treatment", "clinician prescribed antibiotics"],
    confirmedIncorrect: ["antiviral medication", "painkillers only"], sourceNote: "Leptospirosis may require clinician-directed antibiotic treatment; do not self-medicate.",
  }),
  "hsb-2011-jan-p2-q9-p1": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["destroys all microorganisms including spores", "removes all forms of microbial life including spores", "free of all viable microorganisms"],
    confirmedIncorrect: ["removes visible dirt", "kills some microorganisms"], sourceNote: "Sterilisation destroys or removes all microbial life, including resistant spores.",
  }),
  "hsb-2011-jan-p2-q9-p3": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["disinfects the water", "inactivates disease causing microorganisms", "kills many pathogens"],
    confirmedIncorrect: ["removes all chemical contaminants", "adds nutrients to the water"], sourceNote: "At an approved dose and contact time, chlorine disinfects water by inactivating many pathogens.",
  }),
  "hsb-2011-jan-p2-q10-p5": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["diffusion"], confirmedIncorrect: ["active transport", "evaporation"],
    sourceNote: "Oxygen and carbon dioxide move across alveolar surfaces by diffusion.",
  }),
  "hsb-2011-jan-p2-q10-p6": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["osmosis is movement of water through a selectively permeable membrane", "osmosis involves water and a selectively permeable membrane", "osmosis is diffusion of water across a selectively permeable membrane"],
    confirmedIncorrect: ["osmosis involves solute moving through any membrane"], sourceNote: "Osmosis concerns water crossing a selectively permeable membrane; diffusion can involve many particles and needs no such membrane.",
  }),
  "hsb-2005-mj-p2-q4-p3": Object.freeze({
    paperId: "hsb-2005-mj-p2", accepted: ["plasma"], confirmedIncorrect: ["serum"], sourceNote: "Plasma is the liquid component of blood; serum lacks clotting factors consumed during clotting.",
  }),
  "hsb-2005-mj-p2-q5-p1": Object.freeze({
    paperId: "hsb-2005-mj-p2", accepted: ["anaerobic respiration"], confirmedIncorrect: ["aerobic respiration"], sourceNote: "The equation's glucose-to-lactate step represents anaerobic respiration in muscle.",
  }),
  "hsb-2005-mj-p2-q5-p2": Object.freeze({
    paperId: "hsb-2005-mj-p2", accepted: ["aerobic respiration"], confirmedIncorrect: ["anaerobic respiration"], sourceNote: "The source identifies the lactate-to-carbon-dioxide-and-water step as aerobic oxidation during recovery.",
  }),
  "hsb-2005-mj-p2-q6-p2": Object.freeze({
    paperId: "hsb-2005-mj-p2", accepted: ["bile"], confirmedIncorrect: ["insulin", "urine"], sourceNote: "The labelled gall bladder stores and concentrates bile made by the liver.",
  }),
  "hsb-2005-mj-p2-q8-p2": Object.freeze({
    paperId: "hsb-2005-mj-p2", accepted: ["having two identical alleles", "two identical alleles of a gene", "homozygous"], confirmedIncorrect: ["two different alleles"], sourceNote: "Homozygous describes two identical alleles at a gene locus.",
  }),
  "hsb-2005-mj-p2-q8-p3": Object.freeze({
    paperId: "hsb-2005-mj-p2", accepted: ["an allele expressed in a heterozygote", "allele whose effect appears in a heterozygote", "dominance"], confirmedIncorrect: ["the most common allele", "the strongest allele"], sourceNote: "Dominance describes expression in a heterozygote in the simplified model, not allele frequency or strength.",
  }),
  "hsb-2005-mj-p2-q8-p5": Object.freeze({
    paperId: "hsb-2005-mj-p2", accepted: ["all brown eyed", "brown eyes", "brown eyed"], confirmedIncorrect: ["all blue eyed", "half brown eyed"], sourceNote: "Under the paper's stated dominant-recessive model, every F1 offspring has brown eyes.",
  }),
  "hsb-2005-mj-p2-q8-p6": Object.freeze({
    paperId: "hsb-2005-mj-p2", accepted: ["zero", "none", "0", "0 percent", "0%"], confirmedIncorrect: ["one quarter", "25 percent", "25%"], sourceNote: "All F1 offspring are heterozygous in the stated cross, so none are homozygous recessive.",
  }),
  "hsb-2005-mj-p2-q9-p2": Object.freeze({
    paperId: "hsb-2005-mj-p2", accepted: ["ethanol", "ethyl alcohol"], confirmedIncorrect: ["methanol", "carbon dioxide"], sourceNote: "Ethanol (ethyl alcohol) is the intoxicating alcohol in alcoholic drinks.",
  }),
  "hsb-2006-mj-p2-q5-p1": Object.freeze({
    paperId: "hsb-2006-mj-p2", accepted: ["energy transferred due to a temperature difference", "energy transferred from a hotter body to a cooler body because of temperature difference"], confirmedIncorrect: ["measure of temperature", "matter"], sourceNote: "Heat is energy transferred because of a temperature difference.",
  }),
  "hsb-2006-mj-p2-q5-p3": Object.freeze({
    paperId: "hsb-2006-mj-p2", accepted: ["cellular respiration", "respiration"], confirmedIncorrect: ["photosynthesis", "digestion"], sourceNote: "Cellular respiration releases energy that supports heat production in the body.",
  }),
  "hsb-2006-mj-p2-q5-p4": Object.freeze({
    paperId: "hsb-2006-mj-p2", accepted: ["37 degrees celsius", "37 c", "37°c", "37 celsius"], confirmedIncorrect: ["0 degrees celsius", "100 degrees celsius"], sourceNote: "Approximately 37°C is a conventional average core temperature; normal values vary by person, time and measurement site.",
  }),
  "hsb-2006-mj-p2-q11-p4": Object.freeze({
    paperId: "hsb-2006-mj-p2", accepted: ["eats both plants and animals", "eats plant and animal material", "omnivore"], confirmedIncorrect: ["eats plants only", "eats animals only"], sourceNote: "An omnivore eats both plant and animal material.",
  }),
  "hsb-2006-mj-p2-q12-p1": Object.freeze({
    paperId: "hsb-2006-mj-p2", accepted: ["stomach", "gastric chief cells", "chief cells of the stomach"], confirmedIncorrect: ["small intestine", "liver"], sourceNote: "Chief cells in the stomach release pepsinogen, which stomach acid activates to pepsin.",
  }),
  "hsb-2006-mj-p2-q12-p2": Object.freeze({
    paperId: "hsb-2006-mj-p2", accepted: ["small intestine", "duodenum"], confirmedIncorrect: ["large intestine", "stomach"], sourceNote: "Most fat digestion occurs in the small intestine, where pancreatic lipase acts after bile emulsifies fat.",
  }),
  "hsb-2007-jan-p2-q10-p3": Object.freeze({
    paperId: "hsb-2007-jan-p2", accepted: ["inactivates microorganisms", "kills many microorganisms", "disinfects clear water"], confirmedIncorrect: ["removes dissolved salts", "removes all chemicals"], sourceNote: "UV treatment can inactivate microorganisms in clear water but does not remove chemicals or particles.",
  }),
  "hsb-2007-jan-p2-q10-p4": Object.freeze({
    paperId: "hsb-2007-jan-p2", accepted: ["reduces tooth decay", "helps prevent dental caries", "strengthens tooth enamel"], confirmedIncorrect: ["disinfects water", "removes suspended solids"], sourceNote: "Regulated fluoride concentrations can reduce dental decay; fluoridation is not a disinfection step.",
  }),
  "hsb-2007-jan-p2-q10-p5": Object.freeze({
    paperId: "hsb-2007-jan-p2", accepted: ["kills many pathogens", "inactivates disease causing microorganisms", "disinfects water"], confirmedIncorrect: ["removes all dissolved chemicals", "removes suspended solids"], sourceNote: "Controlled chlorination inactivates many disease-causing microorganisms; it does not remove every contaminant.",
  }),
  "hsb-2007-mj-p2-q3-p2": Object.freeze({
    paperId: "hsb-2007-mj-p2", accepted: ["withdrawing from heat", "blinking", "knee jerk", "pupil constriction to light"], confirmedIncorrect: ["voluntary walking", "writing a sentence"], sourceNote: "Withdrawing from heat, blinking, the knee jerk and pupil constriction to light are reflex actions.",
  }),
  "hsb-2007-mj-p2-q8-p2": Object.freeze({
    paperId: "hsb-2007-mj-p2", accepted: ["agent used to kill or inactivate microorganisms on non living surfaces", "chemical used to disinfect non living surfaces", "disinfectant"], confirmedIncorrect: ["medicine taken to kill bacteria inside the body", "sterilization"], sourceNote: "A disinfectant is used on non-living surfaces/materials; it is distinct from sterilization and medicines used in the body.",
  }),
  "hsb-2007-mj-p2-q8-p5": Object.freeze({
    paperId: "hsb-2007-mj-p2", accepted: ["recycle plastics", "reuse plastics", "reduce single use plastic", "improve plastic collection and recycling"], confirmedIncorrect: ["burn plastics in the open", "dump plastics in rivers"], sourceNote: "Reducing, reusing, collecting and recycling suitable plastics reduces landfill burden.",
  }),
  "hsb-2007-mj-p2-q13-p2": Object.freeze({
    paperId: "hsb-2007-mj-p2", accepted: ["human immunodeficiency virus", "hiv"], confirmedIncorrect: ["aids", "human immunodeficiency syndrome"], sourceNote: "HIV is the virus that causes AIDS; AIDS is the advanced clinical syndrome.",
  }),
  "hsb-2008-mj-p2-q3-p1": Object.freeze({
    paperId: "hsb-2008-mj-p2", accepted: ["rapid automatic response to a stimulus", "automatic response that occurs without conscious decision", "reflex action"], confirmedIncorrect: ["deliberate voluntary response"], sourceNote: "A reflex action is a rapid, automatic response to a stimulus without conscious decision.",
  }),
  "hsb-2008-mj-p2-q4-p5": Object.freeze({
    paperId: "hsb-2008-mj-p2", accepted: ["prevents backflow from the right ventricle to the right atrium", "prevents blood flowing back into the right atrium", "one way flow from right atrium to right ventricle"], confirmedIncorrect: ["prevents blood flowing from the right atrium to the right ventricle"], sourceNote: "The tricuspid valve prevents backflow from the right ventricle into the right atrium during contraction.",
  }),
  "hsb-2008-mj-p2-q5-p2": Object.freeze({
    paperId: "hsb-2008-mj-p2", accepted: ["release of energy from glucose without oxygen", "breakdown of glucose without oxygen", "anaerobic respiration"], confirmedIncorrect: ["requires oxygen", "photosynthesis"], sourceNote: "Anaerobic respiration releases energy from glucose without oxygen; in human muscle it produces lactate.",
  }),
  "hsb-2008-mj-p2-q6-p1": Object.freeze({
    paperId: "hsb-2008-mj-p2", accepted: ["regulation of internal conditions within limits despite external change", "maintaining a stable internal environment", "homeostasis"], confirmedIncorrect: ["keeping the external environment constant"], sourceNote: "Homeostasis regulates internal conditions within suitable limits despite external changes.",
  }),
  "hsb-2008-mj-p2-q7-p2": Object.freeze({
    paperId: "hsb-2008-mj-p2", accepted: ["condom", "vasectomy"], confirmedIncorrect: ["oral contraceptive pill", "intrauterine device"], sourceNote: "A condom or vasectomy is a male birth-control method.",
  }),
  "hsb-2008-mj-p2-q10-p2": Object.freeze({
    paperId: "hsb-2008-mj-p2", accepted: ["can be broken down by microorganisms", "broken down into simpler substances by microorganisms", "biodegradable"], confirmedIncorrect: ["cannot be broken down by microorganisms"], sourceNote: "Biodegradable material can be broken down by microorganisms into simpler substances.",
  }),
  "hsb-2008-mj-p2-q10-p4": Object.freeze({
    paperId: "hsb-2008-mj-p2", accepted: ["can kill beneficial microorganisms used to break down sewage", "harms microbes used in biological treatment", "disrupts sewage treatment microorganisms"], confirmedIncorrect: ["removes all pollutants", "improves biological decomposition"], sourceNote: "Excess disinfectant can kill beneficial microbes used to break down organic matter in sewage treatment.",
  }),
  "hsb-2025-jan-p2-q4-p2": Object.freeze({
    paperId: "hsb-2025-jan-p2", accepted: ["converts light energy into chemical energy stored in glucose", "stores light energy as chemical energy in glucose"], confirmedIncorrect: ["releases light energy from glucose", "converts glucose into sunlight"], sourceNote: "Photosynthesis stores light energy as chemical energy in glucose.",
  }),
  "hsb-2025-jan-p2-q4-p8": Object.freeze({
    paperId: "hsb-2025-jan-p2", accepted: ["iodine test for starch", "iodine solution turns blue black if starch is present"], confirmedIncorrect: ["biuret test for protein", "benedict test for reducing sugar"], sourceNote: "Iodine solution gives a blue-black colour when starch is present.",
  }),
  "hsb-2025-jan-p2-q5-p2": Object.freeze({
    paperId: "hsb-2025-jan-p2", accepted: ["dengue", "malaria", "chikungunya", "zika", "yellow fever"], confirmedIncorrect: ["tuberculosis", "sickle cell disease"], sourceNote: "Dengue, malaria, chikungunya, Zika and yellow fever are mosquito-borne diseases present in the Caribbean region.",
  }),
  "hsb-2024-mj-p2-q1-p5": Object.freeze({
    paperId: "hsb-2024-mj-p2", accepted: ["country x", "x"], confirmedIncorrect: ["country y", "y"], sourceNote: "Country X has the higher displayed values for both marasmus and kwashiorkor.",
  }),
  "hsb-2024-mj-p2-q1-p6": Object.freeze({
    paperId: "hsb-2024-mj-p2", accepted: ["country y", "y"], confirmedIncorrect: ["country x", "x"], sourceNote: "Summing the four displayed disease counts gives 155 for Country Y and 190 for Country X; these are counts, not population rates.",
  }),
  "hsb-2024-mj-p2-q1-p8": Object.freeze({
    paperId: "hsb-2024-mj-p2", accepted: ["obesity", "type 2 diabetes", "cardiovascular disease", "heart disease"], confirmedIncorrect: ["common cold", "malaria"], sourceNote: "Overeating can contribute to obesity and increase risk for conditions such as type 2 diabetes and cardiovascular disease; it does not determine an individual's diagnosis.",
  }),
  "hsb-2024-mj-p2-q3-p6": Object.freeze({
    paperId: "hsb-2024-mj-p2", accepted: ["hiv is a virus and antibiotics treat bacteria", "antibiotics act against bacteria not viruses", "antibiotics do not kill hiv because it is a virus"], confirmedIncorrect: ["hiv is a bacterium", "antibiotics kill hiv"], sourceNote: "HIV is a virus; antibiotics target bacteria and do not treat HIV itself.",
  }),
  "hsb-2024-mj-p2-q6-p2": Object.freeze({
    paperId: "hsb-2024-mj-p2", accepted: ["water", "mineral salts", "salts", "urea"], confirmedIncorrect: ["bile", "faeces"], sourceNote: "The skin excretes water and mineral salts in sweat, with a small amount of urea.",
  }),
  "hsb-2024-mj-p2-q6-p3": Object.freeze({
    paperId: "hsb-2024-mj-p2", accepted: ["urea", "excess water", "mineral ions", "mineral salts"], confirmedIncorrect: ["bile", "undigested food"], sourceNote: "The kidney excretes urea, excess water and mineral ions in urine.",
  }),
  "hsb-2024-jan-p2-q1-p4": Object.freeze({
    paperId: "hsb-2024-jan-p2", accepted: ["accommodation", "the lens changes shape to focus the image on the retina"], confirmedIncorrect: ["pupil reflex", "dark adaptation"], sourceNote: "Accommodation changes lens shape/focusing power so the image is focused on the retina.",
  }),
  "hsb-2024-jan-p2-q6-p2": Object.freeze({
    paperId: "hsb-2024-jan-p2", accepted: ["immunity is the ability to resist or control infection", "ability to resist a particular infection", "resistance to disease"], confirmedIncorrect: ["ability to digest food", "ability to make hormones"], sourceNote: "Immunity is the capacity to resist or control infection through immune defences.",
  }),
  "hsb-2024-jan-p2-q6-p3": Object.freeze({
    paperId: "hsb-2024-jan-p2", accepted: ["immunization is the process of making a person immune", "process of acquiring protection against infection", "vaccination to produce protection"], confirmedIncorrect: ["treatment that cures every infection", "the disease itself"], sourceNote: "Immunization is the process by which a person acquires protection, commonly through vaccination.",
  }),
  "hsb-2023-mj-p2-q2-p3": Object.freeze({
    paperId: "hsb-2023-mj-p2", accepted: ["cell b", "b"], confirmedIncorrect: ["cell a", "a"], sourceNote: "Figure 2 identifies Cell B as the sperm cell, a gamete produced by meiosis.",
  }),
  "hsb-2023-mj-p2-q6-p3": Object.freeze({
    paperId: "hsb-2023-mj-p2", accepted: ["smoking", "high salt diet", "physical inactivity", "excess alcohol", "diet high in saturated fat"], confirmedIncorrect: ["regular physical activity", "low salt diet"], sourceNote: "Smoking, excess salt, inactivity, excess alcohol and diets high in saturated fat can contribute to hypertension risk.",
  }),
  "hsb-2022-mj-p2-q3-p2": Object.freeze({
    paperId: "hsb-2022-mj-p2", accepted: ["stage b", "b"], confirmedIncorrect: ["stage a", "a"], sourceNote: "Stage B is labelled telophase in the supplied Figure 3.",
  }),
  "hsb-2022-mj-p2-q5-p1": Object.freeze({
    paperId: "hsb-2022-mj-p2", accepted: ["liquid water changes into water vapour", "water evaporates into water vapour"], confirmedIncorrect: ["water vapour changes into liquid droplets", "water falls from clouds"], sourceNote: "Evaporation is the change from liquid water to water vapour.",
  }),
  "hsb-2022-mj-p2-q5-p2": Object.freeze({
    paperId: "hsb-2022-mj-p2", accepted: ["water vapour cools and changes into liquid droplets", "condensation forms liquid water droplets"], confirmedIncorrect: ["liquid water changes into water vapour", "water falls from clouds"], sourceNote: "Condensation occurs when water vapour cools and forms liquid droplets.",
  }),
  "hsb-2022-mj-p2-q5-p3": Object.freeze({
    paperId: "hsb-2022-mj-p2", accepted: ["water falls from clouds to earth", "water falls as rain or other precipitation"], confirmedIncorrect: ["liquid water changes into water vapour", "water vapour condenses into droplets"], sourceNote: "Precipitation is water falling from clouds to Earth's surface as rain or other forms.",
  }),
  "hsb-2022-mj-p2-q5-p4": Object.freeze({
    paperId: "hsb-2022-mj-p2", accepted: ["water moves down through soil or porous rock", "water passes through soil and porous rock"], confirmedIncorrect: ["water vapour condenses into droplets", "water falls from clouds"], sourceNote: "Filtration/percolation is water moving down through soil or porous rock.",
  }),
  "hsb-2022-jan-p2-q1-p7": Object.freeze({
    paperId: "hsb-2022-jan-p2", accepted: ["cannot be determined from the table", "the table does not provide enough information to calculate landfill life"], confirmedIncorrect: ["the landfill lasts as long as plastic takes to degrade", "500 years"], sourceNote: "The table gives material degradation times, not landfill capacity or incoming waste volume, so it cannot determine service life.",
  }),
  "hsb-2008-jan-p2-q2-p5": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["feeding the baby", "protecting the baby", "carrying the baby", "warming the baby", "teaching the child"], confirmedIncorrect: ["leaving the newborn unattended", "withholding food"], sourceNote: "Parental care after birth includes feeding, protecting, carrying, warming or teaching the newborn.",
  }),
  "hsb-2008-jan-p2-q3-p1": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["plasma"], confirmedIncorrect: ["serum", "lymph"], sourceNote: "Plasma is the liquid component of whole blood.",
  }),
  "hsb-2008-jan-p2-q3-p2": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["haemoglobin", "hemoglobin"], confirmedIncorrect: ["insulin", "fibrin"], sourceNote: "Haemoglobin in red blood cells carries oxygen.",
  }),
  "hsb-2008-jan-p2-q3-p3": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["white blood cells", "leucocytes", "leukocytes"], confirmedIncorrect: ["red blood cells", "platelets"], sourceNote: "Leucocytes/white blood cells help defend the body against infection.",
  }),
  "hsb-2008-jan-p2-q4-p1": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["ill health caused by insufficient excessive or imbalanced nutrients", "poor health due to too little too much or unbalanced nutrient intake", "malnutrition"], confirmedIncorrect: ["lack of protein only", "eating too much only"], sourceNote: "Malnutrition includes ill health from insufficient, excessive or imbalanced nutrient intake/absorption.",
  }),
  "hsb-2008-jan-p2-q4-p2": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["their diet is low in fibre", "too little fibre makes stools hard and difficult to pass", "low fibre slows bowel movement"], confirmedIncorrect: ["too much fibre always causes constipation", "constipation is caused by eating vegetables"], sourceNote: "A very low-fibre diet can contribute to hard stools and constipation; it is not the only possible cause.",
  }),
  "hsb-2008-jan-p2-q4-p3": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["beans", "peas", "fruit", "vegetables", "oats", "whole grain bread", "whole grains"], confirmedIncorrect: ["candy", "soft drink"], sourceNote: "Beans, peas, fruit, vegetables, oats and whole grains provide dietary fibre.",
  }),
  "hsb-2008-jan-p2-q6-p3": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["removes large debris such as leaves and rubbish", "screens out large solid objects before treatment", "removes sticks leaves and rubbish"], confirmedIncorrect: ["kills all microorganisms", "removes dissolved salts"], sourceNote: "Screening removes large debris before later water-treatment steps; it does not disinfect water.",
  }),
  "hsb-2008-jan-p2-q7-p1": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["nuclear division that produces genetically similar daughter nuclei", "cell division producing genetically similar daughter cells", "mitosis"], confirmedIncorrect: ["two divisions producing haploid gametes", "meiosis"], sourceNote: "Mitosis produces genetically similar daughter nuclei/cells and supports growth and repair.",
  }),
  "hsb-2008-jan-p2-q7-p2": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["two nuclear divisions that produce haploid gametes", "cell division producing genetically varied sex cells", "meiosis"], confirmedIncorrect: ["one division producing identical body cells", "mitosis"], sourceNote: "Meiosis involves two nuclear divisions and produces haploid, genetically varied gametes.",
  }),
  "hsb-2008-jan-p2-q7-p3": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["transmission of genetic information from parents to offspring", "passing alleles from parents to offspring", "genetic inheritance"], confirmedIncorrect: ["acquired traits passed through blood", "digestion of dna"], sourceNote: "Genetic inheritance is the transmission of genetic information/alleles from parents to offspring.",
  }),
  "hsb-2008-jan-p2-q7-p7": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["tissue repair", "wound healing", "replacement of damaged cells", "growth of cells for research"], confirmedIncorrect: ["production of gametes by mitosis", "curing every disease"], sourceNote: "Mitosis is used in tissue growth/repair and in growing cells for study; do not overstate experimental therapies as routine cures.",
  }),
  "hsb-2008-jan-p2-q8-p2": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["reduces friction between bones at a joint", "cushions the ends of bones", "supports flexible structures"], confirmedIncorrect: ["produces red blood cells", "joins muscle to bone"], sourceNote: "Cartilage cushions joint surfaces and reduces friction; it also supports some flexible body structures.",
  }),
  "hsb-2008-jan-p2-q9-p1": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["harmful substance introduced into the environment", "substance or energy that causes harmful environmental effects", "pollutant"], confirmedIncorrect: ["harmless substance in a laboratory", "a natural resource only"], sourceNote: "A pollutant is a harmful substance or form of energy introduced into the environment at a level that causes adverse effects.",
  }),
  "hsb-2008-jan-p2-q9-p3": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["incomplete combustion of fuel", "burning charcoal", "faulty fuel burning heater", "generator exhaust", "a fire"], confirmedIncorrect: ["complete combustion", "photosynthesis"], sourceNote: "Carbon monoxide is produced by incomplete combustion, including from fires and faulty fuel-burning equipment; never use fuel-burning devices indoors.",
  }),
  "hsb-2008-jan-p2-q10-p1": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["human immunodeficiency virus", "hiv"], confirmedIncorrect: ["aids", "human immunodeficiency syndrome"], sourceNote: "HIV is the virus that causes AIDS; AIDS is the advanced clinical syndrome.",
  }),
  "hsb-2008-jan-p2-q10-p4": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["hiv weakens the immune system", "hiv damages cd4 t cells and weakens immune defence", "reduced immunity makes infections more likely"], confirmedIncorrect: ["aids strengthens immunity", "tuberculosis causes hiv"], sourceNote: "HIV damages immune defences, increasing risk of active TB and other infections; TB is a separate disease.",
  }),
  "hsb-2008-jan-p2-q12-p1": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["beginning", "producers", "producer level"], confirmedIncorrect: ["end", "highest trophic level"], sourceNote: "The greatest energy is generally at the producer/beginning level of a food chain.",
  }),
  "hsb-2008-jan-p2-q12-p2": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["beginning of the food chain", "producers", "plants or algae"], confirmedIncorrect: ["consumers", "decomposers only"], sourceNote: "Photosynthesis occurs in producers such as plants and algae at the beginning of a food chain.",
  }),
  "hsb-2008-jan-p2-q13-p1": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["destroys or removes all forms of microbial life including spores", "free of all viable microorganisms including spores", "sterilization"], confirmedIncorrect: ["kills some microorganisms", "removes visible dirt"], sourceNote: "Sterilization destroys/removes all viable microorganisms, including resistant spores.",
  }),
  "hsb-2008-jan-p2-q13-p3": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["pasteurization", "uht treatment", "ultra high temperature processing"], confirmedIncorrect: ["canning", "refrigeration"], sourceNote: "Pasteurization and UHT processing use high temperature as food-preservation methods other than canning.",
  }),
  "hsb-2008-jan-p2-q13-p5": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["amoxicillin", "penicillin", "tetracycline", "erythromycin"], confirmedIncorrect: ["paracetamol", "insulin"], sourceNote: "Amoxicillin, penicillin, tetracycline and erythromycin are antibiotics; they should be used only when clinically indicated.",
  }),
  "hsb-2009-jan-p2-q2-p2": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["water moves across the intestinal lining by osmosis", "water is absorbed across intestinal cells by osmosis", "water is reabsorbed from kidney tubules by osmosis"], confirmedIncorrect: ["glucose crosses by osmosis", "osmosis is movement of solute"], sourceNote: "Osmosis is water crossing a selectively permeable membrane; water absorption in intestine or kidney can involve osmosis.",
  }),
  "hsb-2009-jan-p2-q5-p2": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["greatest volume of air breathed out after the deepest inhalation", "maximum volume of air exhaled after a full inspiration", "vital capacity"], confirmedIncorrect: ["volume remaining after maximum exhalation", "tidal volume during quiet breathing"], sourceNote: "Vital capacity is the greatest volume of air breathed out after the deepest possible inhalation.",
  }),
  "hsb-2009-jan-p2-q6-p2": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["vitamin a", "vitamin a deficiency"], confirmedIncorrect: ["vitamin c", "vitamin d"], sourceNote: "Vitamin A deficiency can cause night blindness; the source vignette does not prove an individual diagnosis.",
  }),
  "hsb-2009-jan-p2-q6-p3": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["glucose", "simple sugars", "monosaccharides"], confirmedIncorrect: ["starch", "protein"], sourceNote: "Carbohydrate digestion breaks complex carbohydrates into simple sugars, chiefly glucose from starch.",
  }),
  "hsb-2009-jan-p2-q6-p5": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["obesity", "type 2 diabetes", "type ii diabetes mellitus"], confirmedIncorrect: ["malaria", "scurvy"], sourceNote: "Excess energy intake and inactivity can contribute to obesity and type 2 diabetes risk, but neither outcome is inevitable.",
  }),
  "hsb-2009-jan-p2-q9-p2": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["aedes aegypti mosquito", "aedes aegypti", "infected female aedes mosquito"], confirmedIncorrect: ["anopheles mosquito", "housefly"], sourceNote: "Dengue is spread mainly by infected female Aedes aegypti mosquitoes in the Caribbean.",
  }),
  "hsb-2009-jan-p2-q9-p3": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["dengue virus", "dengue virus serotype"], confirmedIncorrect: ["plasmodium", "vibrio cholerae"], sourceNote: "Dengue is caused by dengue virus.",
  }),
  "hsb-2009-jan-p2-q9-p4": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["dengue haemorrhagic fever", "dengue hemorrhagic fever", "severe dengue"], confirmedIncorrect: ["common cold", "malaria"], sourceNote: "The historical ‘bleeding dengue’ term refers to severe dengue; urgent assessment is needed for warning signs or bleeding.",
  }),
  "hsb-2009-jan-p2-q10-p3": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["burning sulfur containing coal", "burning sulphur containing coal", "burning oil", "power station emissions", "industrial combustion"], confirmedIncorrect: ["photosynthesis", "evaporation"], sourceNote: "Burning sulfur-containing coal/oil and some industrial processes release sulphur dioxide.",
  }),
  "hsb-2009-jan-p2-q13-p1": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["leptospira bacteria", "leptospira", "pathogenic leptospira"], confirmedIncorrect: ["plasmodium", "vibrio cholerae"], sourceNote: "Leptospirosis is caused by pathogenic Leptospira bacteria.",
  }),
  "hsb-2009-jan-p2-q13-p2": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["rats", "rodents", "infected rodents"], confirmedIncorrect: ["mosquitoes", "snails"], sourceNote: "Rodents, especially rats, are important reservoir animals; infected animals shed Leptospira in urine.",
  }),
  "hsb-2009-jan-p2-q13-p5": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["clinician prescribed antibiotics", "antibiotics prescribed by a doctor", "antibiotic treatment"], confirmedIncorrect: ["antiviral medication", "painkillers only"], sourceNote: "Leptospirosis may be treated with clinician-prescribed antibiotics; severe illness can require hospital care.",
  }),
  "hsb-2026-mj-p2-q1-p1": Object.freeze({
    paperId: "hsb-2026-mj-p2", accepted: ["a substance that changes or affects chemical processes in the body", "a substance that changes body processes", "a substance that alters chemical reactions in the body"], confirmedIncorrect: ["a substance that only provides energy", "a substance that cannot affect the body"],
    sourceNote: "A drug is a substance that changes or affects chemical processes in the body; this includes prescribed medicines as well as other substances.",
  }),
  "hsb-2026-mj-p2-q4-p7": Object.freeze({
    paperId: "hsb-2026-mj-p2", accepted: ["haploid"], confirmedIncorrect: ["diploid"],
    sourceNote: "After meiosis I, the cells have one chromosome from each homologous pair and are haploid, even though each chromosome still has two chromatids.",
  }),
  "hsb-2026-mj-p2-q4-p6": Object.freeze({
    paperId: "hsb-2026-mj-p2", accepted: ["meiosis i", "meiosis 1", "first meiotic division"], confirmedIncorrect: ["meiosis ii", "meiosis 2", "second meiotic division"],
    sourceNote: "The visually checked Figure 3 sequence consists of Anaphase I, Prophase I, Metaphase I and Telophase I, so the pictures depict Meiosis I.",
  }),
  "hsb-2023-jan-p2-q5-p2": Object.freeze({
    paperId: "hsb-2023-jan-p2", accepted: ["the body's ability to resist infection", "the body's ability to resist or control disease", "protection against a specific infection", "the body's ability to fight pathogens"], confirmedIncorrect: ["the ability to cause disease"],
    sourceNote: "Immunity is the body's ability to resist or control infection through immune defences.",
  }),
  "hsb-2023-mj-p2-q2-p1": Object.freeze({
    paperId: "hsb-2023-mj-p2", accepted: ["both replicate dna before cell division", "both use spindle fibres to separate chromosomes", "both involve chromosomes being separated into daughter cells", "both are forms of cell division"], confirmedIncorrect: ["both produce four genetically different cells", "both produce haploid cells"],
    sourceNote: "Mitosis and meiosis both involve DNA replication before the divisions and chromosome separation; they differ in number of divisions and daughter-cell outcomes.",
  }),
  "hsb-2023-mj-p2-q3-p4": Object.freeze({
    paperId: "hsb-2023-mj-p2", accepted: ["brick red", "orange", "yellow", "green", "red"],
    confirmedIncorrect: ["blue"], sourceNote: "A positive heated Benedict's test can produce green, yellow, orange or brick-red precipitate depending on reducing-sugar concentration; blue indicates a negative result.",
  }),
  "hsb-2022-jan-p2-q3-p4": Object.freeze({
    paperId: "hsb-2022-jan-p2", accepted: ["tooth decay", "a cavity", "dental caries", "demineralisation of enamel", "demineralization of enamel"], confirmedIncorrect: ["stronger enamel", "tooth growth"],
    sourceNote: "Acid demineralises tooth enamel and can lead to dental caries (a cavity).",
  }),
  "hsb-2022-mj-p2-q1-p4": Object.freeze({
    paperId: "hsb-2022-mj-p2", accepted: ["18 to 25", "18–25", "18-25", "18 to 25 years", "18–25 years"], confirmedIncorrect: ["26 to 35", "36 to 45", "46 to 50"],
    sourceNote: "The largest male count shown for HSV-2 positive tests is 190 in the 18–25 age group; this is a count, not a population incidence rate.",
  }),
  "hsb-2024-jan-p2-q2-p5": Object.freeze({
    paperId: "hsb-2024-jan-p2", accepted: ["hypertension", "high blood pressure"], confirmedIncorrect: ["low blood pressure"],
    sourceNote: "High sodium intake is associated with higher blood pressure; the paper's vignette supports hypertension as its likely intended answer but cannot diagnose an individual.",
  }),
  "hsb-2022-jan-p2-q1-p4": Object.freeze({
    paperId: "hsb-2022-jan-p2", accepted: ["solid waste", "solid trash", "discarded solid materials"], confirmedIncorrect: ["all are liquids", "all are biodegradable"],
    sourceNote: "The listed landfill items are solid discarded materials. Their degradation times differ, so biodegradability is not a shared characteristic.",
  }),
  "hsb-2008-jan-p2-q5-p4": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["cover water storage containers", "cover water containers", "empty containers that collect water", "remove stagnant water", "remove mosquito breeding sites"], confirmedIncorrect: ["leave standing water uncovered", "keep containers of stagnant water"],
    sourceNote: "The question asks for one additional household action to reduce dengue mosquito breeding; removing standing water or covering stored water is appropriate.",
  }),
  "hsb-2009-mj-p2-q3-p3": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["beans", "peas", "lentils", "oats", "whole grain bread", "wholegrain bread", "whole grain cereal", "wholegrain cereal", "broccoli", "spinach", "carrot", "apple", "pear", "guava"], confirmedIncorrect: ["white sugar", "butter"],
    sourceNote: "Each listed food is a recognised dietary fibre source; this one-mark item asks for one food.",
  }),
  "hsb-2009-mj-p2-q3-p4": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["helps prevent constipation", "prevents constipation", "adds bulk to faeces", "adds bulk to feces", "helps bowel movement", "supports regular bowel movements"], confirmedIncorrect: ["causes constipation", "is digested into amino acids"],
    sourceNote: "Dietary fibre adds bulk and supports normal bowel movement, helping prevent constipation.",
  }),
  "hsb-2009-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["abstinence", "fertility awareness", "fertility-awareness method", "rhythm method", "calendar method", "lactational amenorrhoea", "lactational amenorrhea"], confirmedIncorrect: ["condom", "oral contraceptive pill"],
    sourceNote: "The accepted answers are natural birth-control methods. Their effectiveness varies; a calendar estimate does not guarantee prevention of pregnancy or STIs.",
  }),
  "hsb-2009-mj-p2-q6-p7": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["natural passive immunity", "passive immunity", "maternal antibodies", "antibodies from breast milk", "secretory iga"], confirmedIncorrect: ["active immunity", "natural active immunity", "vaccination"],
    sourceNote: "Breast milk transfers maternal antibodies and gives natural passive immunity; it is not complete or permanent protection.",
  }),
  "hsb-2013-mj-p2-q3-p5": Object.freeze({
    paperId: "hsb-2013-mj-p2", accepted: ["the enzyme is denatured", "enzymes are denatured", "the active site changes shape", "the active site is changed", "the enzyme loses its shape"], confirmedIncorrect: ["the enzyme is produced faster", "the enzyme becomes a substrate"],
    sourceNote: "Temperatures above the enzyme's suitable range can denature it by changing the active-site shape, reducing activity.",
  }),
  "hsb-2013-mj-p2-q3-p3": Object.freeze({
    paperId: "hsb-2013-mj-p2", accepted: ["molars", "molar teeth", "premolars", "premolar teeth"], confirmedIncorrect: ["incisors", "canines", "cuspids"],
    sourceNote: "The prior part identifies physical digestion. Molars grind food; premolars also assist grinding and are accepted where justified.",
  }),
  "hsb-2014-mj-p2-q4-p5": Object.freeze({
    paperId: "hsb-2014-mj-p2", accepted: ["days 1 to 5", "day 1 to day 5", "1 to 5", "1-5", "1–5", "the first five days"], confirmedIncorrect: ["day 14", "days 14 to 16"],
    sourceNote: "In the paper's simplified 28-day diagram menstruation occurs around days 1–5; real cycle and bleeding lengths vary.",
  }),
  "hsb-2017-mj-p2-q3-p8": Object.freeze({
    paperId: "hsb-2017-mj-p2", accepted: ["back pain", "muscle strain", "back injury", "poor posture can strain the back", "joint strain"], confirmedIncorrect: ["stronger back muscles", "improved posture"],
    sourceNote: "Poor lifting posture can strain back muscles or joints and may cause injury.",
  }),
  "hsb-2008-jan-p2-q1-p5": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["aerobic respiration", "aerobic"], confirmedIncorrect: ["anaerobic respiration", "anaerobic"],
    sourceNote: "The preceding part describes cellular respiration producing energy for muscle movement; where oxygen is available, this is aerobic respiration.",
  }),
  "hsb-2021-mj-p2-q1-p4": Object.freeze({
    paperId: "hsb-2021-mj-p2", accepted: ["Trinidad and Tobago", "Trinidad & Tobago", "Republic of Trinidad and Tobago"], confirmedIncorrect: ["Suriname", "Guyana"],
    sourceNote: "The source table shows Trinidad and Tobago with the highest live-birth rate among antenatal-clinic attendees (85 per 100 women).",
  }),
  "hsb-2014-jan-p2-q6-p4": Object.freeze({
    paperId: "hsb-2014-jan-p2", accepted: ["radiofrequency radiation", "radio frequency radiation", "electromagnetic radiation", "electromagnetic pollution", "non-ionising radiation", "non-ionizing radiation"], confirmedIncorrect: ["water pollution"],
    sourceNote: "The concern named in the question is radiofrequency electromagnetic emissions from cell-phone towers, a form of non-ionising radiation.",
  }),
  "hsb-2007-mj-p2-q7-p4": Object.freeze({
    paperId: "hsb-2007-mj-p2", accepted: ["alcohol dependence", "alcohol use disorder", "alcoholism", "alcohol addiction"], confirmedIncorrect: ["asthma"],
    sourceNote: "Alcohol dependence/alcoholism is the paper's intended condition. This historical exam inference is not a clinical diagnosis; the feedback should recommend compassionate professional assessment.",
  }),
  "hsb-2008-jan-p2-q8-p3": Object.freeze({
    paperId: "hsb-2008-jan-p2", accepted: ["diffusion"], confirmedIncorrect: ["osmosis", "active transport"],
    sourceNote: "The paper's forced-choice answer is diffusion. Its wording conflates ventilation (air moving into the lungs) with diffusion across alveolar membranes; explain that distinction in feedback.",
  }),
  "hsb-2009-mj-p2-q5-p2": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["antibiotics", "antibiotic treatment", "clinician-prescribed antibiotics", "doctor-prescribed antibiotics"], confirmedIncorrect: ["mosquito nets"],
    sourceNote: "Typhoid requires clinical assessment and appropriately prescribed antibiotics selected with current local susceptibility guidance; do not encourage self-medication.",
  }),
  "hsb-2009-mj-p2-q6-p5": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["through breast milk", "breastfeeding", "nicotine passes in breast milk", "nicotine is transferred through breast milk"], confirmedIncorrect: ["through the placenta"],
    sourceNote: "The item asks for a route other than placental transfer; nicotine can reach an infant through breast milk. Household second-hand smoke is a separate exposure route.",
  }),
  "hsb-2011-jan-p2-q7-p5": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["Nadia"], confirmedIncorrect: ["Nigel", "Nisha", "Nick"],
    sourceNote: "In Figure 4, Nadia inherits C from both heterozygous parents (CC), making her homozygous dominant.",
  }),
  "hsb-2011-jan-p2-q10-p2": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["from A to B", "A to B", "water moves from A into B", "A toward B"], confirmedIncorrect: ["from B to A", "B to A", "water moves from B into A"],
    sourceNote: "Figure 5 shows dilute water in A and sugar solution in B, separated by a selectively permeable membrane; water moves from A to B by osmosis. The prompt permits a typed direction as an alternative to drawing the arrow.",
  }),
  "hsb-2011-jan-p2-q10-p3": Object.freeze({
    paperId: "hsb-2011-jan-p2", accepted: ["A", "part A", "container A"], confirmedIncorrect: ["B", "part B", "container B"],
    sourceNote: "The Figure 5 container labels show more water molecules in A than in the sugar solution in B.",
  }),
  "hsb-2012-mj-p2-q2-p3": Object.freeze({
    paperId: "hsb-2012-mj-p2", accepted: ["first trophic level", "first level", "producers", "producer level"], confirmedIncorrect: ["second trophic level", "third trophic level", "second level", "third level"],
    sourceNote: "The source's simplified model expects the first trophic level/producers. Explain that species richness is not universally greatest at this level in every real ecosystem.",
  }),
  "hsb-2022-mj-p2-q1-p6": Object.freeze({
    paperId: "hsb-2022-mj-p2", accepted: ["females", "female"], confirmedIncorrect: ["males", "male"],
    sourceNote: "The printed Table 2 counts sum to 515 females and 465 males. Credit the intended female answer, while noting in feedback that these raw positive-test counts do not establish population prevalence without denominators.",
  }),
  "hsb-2009-jan-p2-q2-p6": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["diabetes mellitus", "diabetes"], confirmedIncorrect: ["diabetes insipidus"],
    sourceNote: "The paper's intended possible diagnosis from glycosuria is diabetes mellitus. Glycosuria can have other causes; responses outside the keyed answer remain provisional and the item is not a clinical diagnosis.",
  }),
  "hsb-2009-mj-p2-q6-p1": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["harmful or inappropriate use of a substance", "use of a substance in a way that causes harm", "use contrary to medical direction"],
    confirmedIncorrect: ["properly prescribed use as directed"],
    sourceNote: "The SPARK-authored key defines drug abuse as harmful or inappropriate substance use, including use contrary to medical direction or in a way that causes harm. Avoid stigmatizing language; unfamiliar wording remains provisional.",
  }),
  "hsb-2024-jan-p2-q1-p3": Object.freeze({
    paperId: "hsb-2024-jan-p2", accepted: ["figure 2", "2"], confirmedIncorrect: ["figure 1", "1"],
    sourceNote: "In the supplied ray diagrams, Figure 2 focuses the light on the retina; Figure 1 focuses behind it.",
  }),
  "hsb-2009-jan-p2-q3-p4": Object.freeze({
    paperId: "hsb-2009-jan-p2", accepted: ["signal transmission between neurones is disrupted", "nerve impulses are not transmitted across the synapse", "synaptic transmission is disrupted", "communication between neurones is altered"],
    confirmedIncorrect: ["nerve impulses are transmitted faster"],
    sourceNote: "The source states that interference with neurotransmitter release/action alters signal transmission between neurones, slowing or preventing an appropriate response. Unlisted explanations stay provisional.",
  }),
  "hsb-2009-mj-p2-q6-p4": Object.freeze({
    paperId: "hsb-2009-mj-p2", accepted: ["low birth weight", "reduced birth weight", "restricted fetal growth", "poor fetal growth"],
    confirmedIncorrect: ["increased birth weight"],
    sourceNote: "Credit an adverse effect on fetal growth such as low birth weight. The question's wording is source-era and should not be used to imply that every exposed infant has the same outcome.",
  }),
  "hsb-2020-mj-p2-q3-p4": Object.freeze({
    paperId: "hsb-2020-mj-p2", accepted: ["hypothyroidism", "underactive thyroid", "underactive thyroid gland"],
    confirmedIncorrect: ["hyperthyroidism", "overactive thyroid"],
    sourceNote: "The intended reading of the supplied low-thyroxine table is hypothyroidism. The source's reference intervals are not universal clinical ranges, so this is an exam answer, not a diagnosis.",
  }),
  "hsb-2012-mj-p2-q4-p4": Object.freeze({
    paperId: "hsb-2012-mj-p2",
    accepted: ["fat builds up on artery walls", "fatty deposits build up inside arteries", "fat deposits narrow the arteries", "fat accumulates on the inner walls of arteries", "build up in artery walls", "accumulate in artery walls", "form plaques in artery walls"],
    confirmedIncorrect: ["fat builds up in veins", "fat is deposited in the heart chambers", "dissolve in the blood"],
    sourceNote: "Atherosclerosis involves fatty plaque build-up within arterial walls, narrowing the arteries; this is a source-grounded one-mark completion.",
  }),
});

// Narrow multi-mark rules for identification tasks. Answers are counted only
// when they are distinct, explicitly listed items. Unmatched wording remains
// provisional for human review.
const HSB_P2_ENUMERATED_RULES_MANUAL = Object.freeze({
  "hsb-2008-jan-p2-q8-p4": Object.freeze({
    paperId: "hsb-2008-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "oxygen-diffusion-gradient", aliases: Object.freeze(["oxygen diffuses down its concentration gradient from the alveoli into the blood", "oxygen moves from higher concentration in alveolar air to lower concentration in blood by diffusion"]) }),
      Object.freeze({ id: "oxygen-thin-surface", aliases: Object.freeze(["oxygen crosses the thin moist alveolar and capillary walls", "oxygen diffuses across the thin walls of the alveolus and capillary"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "Oxygen enters blood by diffusion down its concentration gradient across the thin moist alveolar-capillary surface. Other scientifically accurate explanations remain provisional.",
  }),
  "hsb-2008-jan-p2-q9-p4": Object.freeze({
    paperId: "hsb-2008-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "carbon-monoxide-haemoglobin", aliases: Object.freeze(["carbon monoxide binds strongly to haemoglobin forming carboxyhaemoglobin", "carbon monoxide occupies haemoglobin and prevents it carrying oxygen"]) }),
      Object.freeze({ id: "carbon-monoxide-hypoxia", aliases: Object.freeze(["less oxygen reaches body tissues causing oxygen deprivation", "reduced oxygen transport can cause hypoxia and impair cell respiration"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "Carbon monoxide binds haemoglobin and reduces oxygen delivery to tissues. Unlisted accurate effects remain for human review.",
  }),
  "hsb-2008-jan-p2-q10-p3": Object.freeze({
    paperId: "hsb-2008-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "hiv-art", aliases: Object.freeze(["take prescribed antiretroviral therapy consistently", "use antiretroviral treatment under medical care"]) }),
      Object.freeze({ id: "hiv-ongoing-care", aliases: Object.freeze(["attend regular health care and get prompt treatment for infections", "seek regular medical monitoring and treatment of opportunistic infections"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "Accept treatment/management measures such as clinician-prescribed antiretroviral therapy and continuing medical care. Advice must remain respectful and current; unlisted valid options go to human review.",
  }),
  "hsb-2008-mj-p2-q4-p2": Object.freeze({
    paperId: "hsb-2008-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "lymph-from-tissue-fluid", aliases: Object.freeze(["some blood plasma filters out of capillaries and forms tissue fluid", "fluid leaves blood capillaries into the spaces between cells"]) }),
      Object.freeze({ id: "lymph-enters-vessels", aliases: Object.freeze(["excess tissue fluid enters lymph capillaries and is called lymph", "tissue fluid drains into lymph vessels and becomes lymph"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "Lymph originates as fluid filtered from blood capillaries into tissues; excess tissue fluid enters lymph capillaries. Other valid phrasing remains provisional.",
  }),
  "hsb-2008-mj-p2-q4-p7": Object.freeze({
    paperId: "hsb-2008-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "tricuspid-backflow", aliases: Object.freeze(["a weak tricuspid valve allows blood to flow back into the right atrium", "the valve leaks and permits regurgitation into the atrium"]) }),
      Object.freeze({ id: "tricuspid-reduced-output", aliases: Object.freeze(["less blood is pumped to the lungs and oxygen delivery to tissues falls", "reduced forward blood flow lowers oxygen supply and causes fatigue"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "A leaking tricuspid valve can cause backflow and reduce effective forward output to the lungs, contributing to fatigue. Unlisted clinically accurate explanations remain for human review.",
  }),
  "hsb-2009-jan-p2-q3-p3": Object.freeze({
    paperId: "hsb-2009-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "transmitter-released", aliases: Object.freeze(["the presynaptic neurone releases neurotransmitter into the synaptic cleft", "neurotransmitter is released from the end of the first neurone"]) }),
      Object.freeze({ id: "transmitter-receptor", aliases: Object.freeze(["it diffuses across the cleft and binds receptors on the next cell", "the neurotransmitter crosses the gap and attaches to receptors on the postsynaptic membrane"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The two checked steps are release from the presynaptic ending and diffusion/binding at receptors on the next cell. Other accurate accounts remain provisional.",
  }),
  "hsb-2009-jan-p2-q5-p4": Object.freeze({
    paperId: "hsb-2009-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "anaerobic-demand", aliases: Object.freeze(["during intense exercise oxygen delivery may not meet the immediate energy demand", "working muscles need atp faster than oxygen can be supplied for aerobic respiration"]) }),
      Object.freeze({ id: "anaerobic-glycolysis", aliases: Object.freeze(["anaerobic glycolysis contributes atp without requiring oxygen", "muscle cells also release energy from glucose anaerobically when oxygen is limited"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The response should explain that high exercise demand can outpace oxygen delivery so anaerobic glycolysis contributes ATP. Aerobic and anaerobic respiration can overlap; claims that one only starts after the other stops remain provisional.",
  }),
  "hsb-2009-mj-p2-q6-p6": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "fetal-alcohol-growth", aliases: Object.freeze(["prenatal alcohol exposure can restrict fetal growth and cause low birth weight", "alcohol can impair fetal growth"]) }),
      Object.freeze({ id: "fetal-alcohol-brain", aliases: Object.freeze(["alcohol can damage brain development and cause fetal alcohol spectrum disorders", "prenatal alcohol can affect the baby's brain and nervous system"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "Accept effects on fetal growth and brain development. Risk varies and the mark scheme does not diagnose an individual pregnancy; unfamiliar accurate effects remain for human review.",
  }),
  "hsb-2010-mj-p2-q5-p6": Object.freeze({
    paperId: "hsb-2010-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "atp-hydrolysis", aliases: Object.freeze(["hydrolysis of atp to adp and phosphate makes usable energy available for cell processes", "atp loses a phosphate group and releases usable energy for cellular work"]) }),
      Object.freeze({ id: "atp-regeneration", aliases: Object.freeze(["energy from respiration adds phosphate to adp to regenerate atp", "adp is rephosphorylated using energy from respiration to form atp again"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "ATP transfers energy through hydrolysis to ADP and phosphate; respiration supplies energy to regenerate ATP from ADP. The explanation avoids claiming that bond breaking alone releases energy.",
  }),
  "hsb-2007-mj-p2-q5-p2": Object.freeze({
    paperId: "hsb-2007-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "fat-vitamin-micelles", aliases: Object.freeze(["fat soluble vitamins are carried in micelles with bile salts to the intestinal lining", "bile salts help form micelles that carry fat soluble vitamins to the intestine"]) }),
      Object.freeze({ id: "fat-vitamin-lymph", aliases: Object.freeze(["they enter intestinal cells and travel in chylomicrons through the lacteals to the blood", "they pass into lymph in the lacteals before entering the bloodstream"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The two checked steps are micelle-assisted uptake at the small intestine and transport via chylomicrons through lacteals/lymph into blood. Other accurate phrasing stays provisional.",
  }),
  "hsb-2007-mj-p2-q5-p3": Object.freeze({
    paperId: "hsb-2007-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "vitamin-c-quick-heating", aliases: Object.freeze(["plunging vegetables into boiling water quickly inactivates enzymes", "rapid heating inactivates enzymes that break down vitamin c"]) }),
      Object.freeze({ id: "vitamin-c-less-leaching", aliases: Object.freeze(["short cooking in little water reduces vitamin c leaching into the water", "less time in water means less vitamin c dissolves into the cooking water"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The answer links brief blanching with enzyme inactivation and reduced loss of water-soluble vitamin C into cooking water. Unlisted scientifically sound detail remains provisional.",
  }),
  "hsb-2007-mj-p2-q12-p4": Object.freeze({
    paperId: "hsb-2007-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "hyperopia-short-eye", aliases: Object.freeze(["the eyeball is too short from front to back", "a short eyeball causes the image to focus behind the retina"]) }),
      Object.freeze({ id: "hyperopia-low-optical-power", aliases: Object.freeze(["the lens has insufficient converging power", "the lens cannot become sufficiently convex to focus near objects on the retina"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "Long-sightedness can result from a short eyeball or insufficient optical power, placing near focus behind the retina. Other accepted physiology remains for human review.",
  }),
  "hsb-2009-jan-p2-q14-p2": Object.freeze({
    paperId: "hsb-2009-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "dump-organic-decay", aliases: Object.freeze(["organic waste decomposes and produces foul smelling gases", "rotting organic waste releases odorous gases"]) }),
      Object.freeze({ id: "dump-anaerobic-gas", aliases: Object.freeze(["decomposition without oxygen can produce hydrogen sulfide and other foul smelling gases", "anaerobic decay produces gases such as hydrogen sulfide that smell bad"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The smell comes from decomposing organic waste and odorous gases formed during decay, especially in low-oxygen conditions. Other source-supported explanations remain provisional.",
  }),
  "hsb-2009-jan-p2-q14-p5": Object.freeze({
    paperId: "hsb-2009-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "landfill-lining-leachate", aliases: Object.freeze(["a landfill is lined and collects leachate to reduce groundwater contamination", "landfills use a liner and leachate control to protect soil and groundwater"]) }),
      Object.freeze({ id: "landfill-cover-management", aliases: Object.freeze(["waste is compacted and covered under managed conditions", "a managed landfill covers waste and controls pests and gases"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "A managed landfill uses engineered containment and controlled covering/operations that an open dump lacks. It reduces environmental risk but does not remove it.",
  }),
  "hsb-2009-mj-p2-q4-p4": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "pill-inhibits-ovulation", aliases: Object.freeze(["hormones in the pill suppress ovulation", "the pill prevents release of an egg by inhibiting ovulation"]) }),
      Object.freeze({ id: "pill-other-effects", aliases: Object.freeze(["it thickens cervical mucus and may alter the uterine lining", "hormones also thicken cervical mucus and change the endometrium"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The primary mechanism is suppression of ovulation, with cervical mucus and endometrial effects also contributing. This describes a general mechanism, not an individual guarantee.",
  }),
  "hsb-2009-mj-p2-q6-p3": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "smoking-carbon-monoxide", aliases: Object.freeze(["carbon monoxide reduces the oxygen carried in the mother's blood to the fetus", "carbon monoxide binds haemoglobin and lowers oxygen supply to the fetus"]) }),
      Object.freeze({ id: "smoking-placental-flow", aliases: Object.freeze(["nicotine narrows blood vessels and reduces blood flow through the placenta", "nicotine constricts uterine and placental vessels and limits fetal oxygen and nutrients"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The mechanisms are reduced oxygen carriage from carbon monoxide and reduced placental blood flow from nicotine; they raise low-birth-weight risk but do not establish an individual cause.",
  }),
  "hsb-2009-mj-p2-q9-p5": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "cholera-fecal-oral", aliases: Object.freeze(["people ingest floodwater or food contaminated with faeces", "faecal contamination enters drinking water or food and is swallowed"]) }),
      Object.freeze({ id: "cholera-vibrio", aliases: Object.freeze(["the contamination contains vibrio cholerae bacteria", "vibrio cholerae causes the infection after contaminated water is ingested"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "Cholera spreads mainly through ingestion of food or water contaminated by faeces containing Vibrio cholerae. Ordinary person-to-person contact is not the transmission route.",
  }),
  "hsb-2011-jan-p2-q8-p7": Object.freeze({
    paperId: "hsb-2011-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "hiv-sexual", aliases: Object.freeze(["hiv can spread through unprotected sexual contact", "sexual transmission through infected bodily fluids"]) }),
      Object.freeze({ id: "hiv-blood-parent-child", aliases: Object.freeze(["hiv can spread through shared needles or infected blood", "hiv can pass from parent to child during pregnancy birth or breastfeeding"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "Credit two different established HIV transmission routes, including sexual, blood exposure/shared injecting equipment or perinatal transmission. Casual contact is not transmission.",
  }),
  "hsb-2007-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2007-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "gas-exchange-diffusion", aliases: Object.freeze(["oxygen and carbon dioxide diffuse between air and blood", "diffusion of gases between alveoli and blood"]) }),
      Object.freeze({ id: "gas-exchange-directions", aliases: Object.freeze(["oxygen diffuses into blood and carbon dioxide diffuses into alveoli", "oxygen enters blood while carbon dioxide leaves blood"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The answer must describe diffusion between respiratory air and blood and the opposite directions of oxygen and carbon-dioxide movement. Other scientifically valid wording remains for human review.",
  }),
  "hsb-2009-jan-p2-q10-p1": Object.freeze({
    paperId: "hsb-2009-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "sewage-water", aliases: Object.freeze(["water", "wastewater"]) }),
      Object.freeze({ id: "sewage-excreta", aliases: Object.freeze(["human excreta", "urine and faeces", "urine and feces", "faeces and urine", "feces and urine"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The two main constituents in the source paper's school-level answer are water and human excreta. Unlisted descriptions remain for human review.",
  }),
  "hsb-2009-mj-p2-q1-p4": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "denitrification", aliases: Object.freeze(["denitrification", "denitrifying bacteria carry out denitrification"]) }),
      Object.freeze({ id: "nitrate-to-nitrogen", aliases: Object.freeze(["denitrifying bacteria convert nitrates to nitrogen gas", "soil nitrates are converted into nitrogen gas"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "Denitrifying bacteria convert soil nitrates to nitrogen gas, returning nitrogen to the atmosphere. Score the named process and its correctly stated transformation once each.",
  }),
  "hsb-2009-mj-p2-q5-p3": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "pathogen-definition", aliases: Object.freeze(["a pathogen causes disease", "a disease-causing organism is a pathogen"]) }),
      Object.freeze({ id: "vector-definition", aliases: Object.freeze(["a vector carries and transmits a pathogen between hosts", "a vector transmits pathogens from one host to another"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The distinction is between a disease-causing agent and a living carrier that transmits it. Descriptions confusing HIV/dengue viruses with vectors remain incorrect; other wording stays provisional.",
  }),
  "hsb-2011-jan-p2-q9-p4": Object.freeze({
    paperId: "hsb-2011-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "chlorination-pathogens", aliases: Object.freeze(["chlorine kills or inactivates pathogens", "chlorination disinfects water by killing disease-causing microorganisms"]) }),
      Object.freeze({ id: "chlorination-residual", aliases: Object.freeze(["a chlorine residual continues to protect the water", "residual chlorine helps prevent recontamination"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "Chlorination disinfects treated water by inactivating pathogens; a controlled residual can protect it from recontamination. Other explanations remain for human review.",
  }),
  "hsb-2010-mj-p2-q6-p5": Object.freeze({
    paperId: "hsb-2010-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "stomach-acid", aliases: Object.freeze(["the stomach is acidic", "hydrochloric acid lowers the stomach pH"]) }),
      Object.freeze({ id: "amylase-denatured", aliases: Object.freeze(["the acidic conditions denature salivary amylase", "low pH changes the enzyme's shape so it cannot function"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The source expects stomach acidity to inactivate salivary amylase. Accepted explanations state both the acidic condition and its effect on enzyme activity; other accurate wording remains provisional.",
  }),
  "hsb-2009-jan-p2-q14-p4": Object.freeze({
    paperId: "hsb-2009-jan-p2", expectedCount: 6,
    accepted: Object.freeze([
      Object.freeze({ id: "flies-and-rodents", aliases: Object.freeze(["flies and rodents spread pathogens", "attracts flies and rodents that carry disease"]) }),
      Object.freeze({ id: "leachate-water-soil", aliases: Object.freeze(["leachate contaminates groundwater and soil", "chemicals from waste pollute soil and water through leachate"]) }),
      Object.freeze({ id: "smoke-air", aliases: Object.freeze(["smoke causes air pollution", "burning waste releases harmful smoke into the air"]) }),
      Object.freeze({ id: "injury", aliases: Object.freeze(["sharp waste can injure people", "people may be cut or injured by discarded materials"]) }),
      Object.freeze({ id: "fire", aliases: Object.freeze(["fires can start at the dump", "open burning creates fire risk"]) }),
      Object.freeze({ id: "pathogen-exposure", aliases: Object.freeze(["nearby residents may be exposed to pathogens", "pathogens from waste can expose people to infection"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "Award six distinct health or environmental pathways associated with an uncontrolled dump. The listed effects do not automatically apply to a properly engineered landfill.",
  }),
  "hsb-2009-mj-p2-q12-p3": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 5,
    accepted: Object.freeze([
      Object.freeze({ id: "feeding-regurgitation", aliases: Object.freeze(["when feeding the fly regurgitates contaminated fluid onto food", "flies regurgitate contaminated fluid onto food while feeding"]) }),
      Object.freeze({ id: "walking-transfer", aliases: Object.freeze(["when walking pathogens on the fly feet transfer to food", "the fly carries bacteria on its feet and contaminates food as it walks"]) }),
      Object.freeze({ id: "faeces-contamination", aliases: Object.freeze(["the fly passes swallowed pathogens in faeces onto food", "fly droppings contaminate food with bacteria"]) }),
      Object.freeze({ id: "covered-food-and-waste", aliases: Object.freeze(["keep food and waste covered to prevent flies reaching it", "cover food and rubbish to reduce fly contact"]) }),
      Object.freeze({ id: "screens-sanitation-control", aliases: Object.freeze(["use screens and maintain sanitation to control flies", "install screens and use safe pest control to reduce houseflies"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The five-mark item covers three described transfer routes and two fly-control measures. Only exact checked source points score automatically; unfamiliar accurate wording remains for human review.",
  }),
  "hsb-2010-mj-p2-q11-p1": Object.freeze({
    paperId: "hsb-2010-mj-p2", expectedCount: 5,
    groupLimits: Object.freeze({ conditions: 3, therapies: 2 }),
    accepted: Object.freeze([
      Object.freeze({ id: "asthma", group: "conditions", aliases: Object.freeze(["asthma"]) }),
      Object.freeze({ id: "coronary-heart-disease", group: "conditions", aliases: Object.freeze(["coronary heart disease", "heart disease"]) }),
      Object.freeze({ id: "cancer", group: "conditions", aliases: Object.freeze(["cancer"]) }),
      Object.freeze({ id: "hypertension", group: "conditions", aliases: Object.freeze(["hypertension", "high blood pressure"]) }),
      Object.freeze({ id: "arthritis", group: "conditions", aliases: Object.freeze(["arthritis"]) }),
      Object.freeze({ id: "copd", group: "conditions", aliases: Object.freeze(["copd", "chronic obstructive pulmonary disease"]) }),
      Object.freeze({ id: "supervised-exercise", group: "therapies", aliases: Object.freeze(["supervised exercise", "exercise rehabilitation", "supervised exercise rehabilitation"]) }),
      Object.freeze({ id: "nutrition-support", group: "therapies", aliases: Object.freeze(["nutrition support", "nutrition counselling", "nutrition counseling"]) }),
      Object.freeze({ id: "counselling", group: "therapies", aliases: Object.freeze(["counselling", "counseling"]) }),
      Object.freeze({ id: "physiotherapy", group: "therapies", aliases: Object.freeze(["physiotherapy", "physical therapy"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The five marks require three distinct non-diabetes chronic conditions and two distinct non-drug therapies. Each accepted item earns one mark, with the source's category counts enforced; unlisted items remain for human review.",
  }),
  "hsb-2008-jan-p2-q11-p3": Object.freeze({
    paperId: "hsb-2008-jan-p2", expectedCount: 5,
    accepted: Object.freeze([
      Object.freeze({ id: "excessive-thirst", aliases: Object.freeze(["excessive thirst", "increased thirst"]) }),
      Object.freeze({ id: "frequent-urination", aliases: Object.freeze(["frequent urination", "excessive urination", "passing urine frequently"]) }),
      Object.freeze({ id: "fatigue", aliases: Object.freeze(["fatigue", "tiredness", "feeling tired"]) }),
      Object.freeze({ id: "blurred-vision", aliases: Object.freeze(["blurred vision", "blurry vision"]) }),
      Object.freeze({ id: "dehydration", aliases: Object.freeze(["dehydration", "becoming dehydrated"]) }),
      Object.freeze({ id: "recurrent-infections", aliases: Object.freeze(["recurrent infections", "frequent infections", "repeated infections"]) }),
      Object.freeze({ id: "poor-wound-healing", aliases: Object.freeze(["poor wound healing", "slow wound healing", "wounds heal slowly"]) }),
      Object.freeze({ id: "blood-vessel-damage", aliases: Object.freeze(["blood vessel damage", "damage to blood vessels"]) }),
      Object.freeze({ id: "nerve-damage", aliases: Object.freeze(["nerve damage", "damage to nerves", "neuropathy"]) }),
      Object.freeze({ id: "kidney-damage", aliases: Object.freeze(["kidney damage", "damage to the kidneys"]) }),
      Object.freeze({ id: "eye-damage", aliases: Object.freeze(["eye damage", "damage to the eyes", "diabetic retinopathy"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The question asks for five distinct problems associated with poor glucose control. Only the checked, source-listed consequences receive automatic credit; unfamiliar or clinically nuanced responses remain for human review.",
  }),
  "hsb-2009-jan-p2-q14-p3": Object.freeze({
    paperId: "hsb-2009-jan-p2", expectedCount: 5,
    accepted: Object.freeze([
      Object.freeze({ id: "food-waste", aliases: Object.freeze(["food scraps", "food waste", "food leftovers"]) }),
      Object.freeze({ id: "paper", aliases: Object.freeze(["paper", "cardboard", "paper and cardboard"]) }),
      Object.freeze({ id: "plastic", aliases: Object.freeze(["plastic", "plastics", "plastic waste"]) }),
      Object.freeze({ id: "glass", aliases: Object.freeze(["glass", "glass waste"]) }),
      Object.freeze({ id: "metal", aliases: Object.freeze(["metal", "metals", "scrap metal"]) }),
      Object.freeze({ id: "textile", aliases: Object.freeze(["textiles", "fabric", "clothing waste"]) }),
      Object.freeze({ id: "yard-waste", aliases: Object.freeze(["yard waste", "garden waste", "green waste"]) }),
      Object.freeze({ id: "wood", aliases: Object.freeze(["wood", "wood waste"]) }),
      Object.freeze({ id: "construction-debris", aliases: Object.freeze(["construction debris", "construction waste", "building rubble"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The source guide requests five distinct types of solid waste and lists these examples. Unlisted types remain for human review rather than being rejected.",
  }),
  "hsb-2011-jan-p2-q8-p3": Object.freeze({
    paperId: "hsb-2011-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "rodent-control", aliases: Object.freeze(["control rodents", "rodent control", "reduce the rodent population safely"]) }),
      Object.freeze({ id: "protect-food-water", aliases: Object.freeze(["protect food and water", "store food and water securely", "cover food and drinking water"]) }),
      Object.freeze({ id: "avoid-floodwater", aliases: Object.freeze(["avoid contaminated floodwater", "avoid wading in floodwater that may be contaminated", "avoid contact with contaminated water"]) }),
      Object.freeze({ id: "cover-cuts", aliases: Object.freeze(["cover cuts", "cover wounds", "protect cuts from contaminated water"]) }),
      Object.freeze({ id: "protective-footwear", aliases: Object.freeze(["wear protective footwear", "wear boots", "wear boots in floodwater"]) }),
      Object.freeze({ id: "protective-gloves", aliases: Object.freeze(["wear protective gloves", "wear gloves during clean-up", "use gloves when cleaning contaminated areas"]) }),
      Object.freeze({ id: "sanitation-drainage", aliases: Object.freeze(["improve drainage", "improve sanitation", "maintain good drainage and sanitation"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "Accept two distinct practical measures that reduce exposure to urine from infected animals or contaminated floodwater. Unlisted or context-dependent measures remain for human review.",
  }),
  "hsb-2011-jan-p2-q9-p6": Object.freeze({
    paperId: "hsb-2011-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "speed-of-protection", aliases: Object.freeze(["passive immunity acts immediately whereas active immunity takes time", "passive is immediate active takes time", "passive acts quickly active develops after vaccination"]) }),
      Object.freeze({ id: "duration-and-memory", aliases: Object.freeze(["passive immunity is temporary with no memory cells whereas active immunity forms memory cells and lasts longer", "passive is short lived active produces long term immune memory", "passive has no immune memory active creates memory cells"]) }),
      Object.freeze({ id: "source-of-antibodies", aliases: Object.freeze(["passive immunity supplies ready made antibodies whereas active immunity stimulates the body to make its own antibodies", "passive receives antibodies active makes its own", "passive antibodies come from another source active antibodies are produced by the person's immune system"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "Credit two distinct contrasts between artificial passive and artificial active immunity. The listed contrasts must correctly describe antibody source, speed or immune memory/duration; other accurate contrasts remain for human review.",
  }),
  "hsb-2008-jan-p2-q5-p3": Object.freeze({
    paperId: "hsb-2008-jan-p2", expectedCount: 4,
    accepted: Object.freeze([
      Object.freeze({ id: "remove-standing-water", marks: 2, aliases: Object.freeze(["remove or cover standing water containers to interrupt egg and larval development", "empty containers that hold water so mosquito eggs and larvae cannot develop"]) }),
      Object.freeze({ id: "clean-gutters", marks: 2, aliases: Object.freeze(["clean gutters to remove mosquito breeding water", "keep gutters clear so stagnant water cannot support mosquito larvae"]) }),
      Object.freeze({ id: "discard-containers", marks: 2, aliases: Object.freeze(["dispose of discarded containers that collect water to remove mosquito breeding sites", "discard containers that hold stagnant water and become mosquito breeding sites"]) }),
      Object.freeze({ id: "public-health-larval-control", marks: 2, aliases: Object.freeze(["approved public health larval control kills mosquito larvae before they become adults", "trained public health teams apply larvicide to kill mosquito larvae"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The four-mark item asks for two mosquito-control activities and the link for each. Each checked action earns two marks only when its breeding-site or larval-control reason is included; other proposals remain for human review.",
  }),
  "hsb-2008-mj-p2-q14-p3": Object.freeze({
    paperId: "hsb-2008-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "interception-and-transpiration", aliases: Object.freeze(["deforestation reduces interception and transpiration so less water returns to the atmosphere", "fewer trees intercept rain and transpire water vapour"]) }),
      Object.freeze({ id: "runoff-and-erosion", aliases: Object.freeze(["deforestation increases surface runoff and soil erosion", "less vegetation allows more water to run off and carry soil away"]) }),
      Object.freeze({ id: "infiltration-and-recharge", aliases: Object.freeze(["deforestation reduces infiltration and groundwater recharge", "less water soaks into the soil to replenish groundwater"]) }),
      Object.freeze({ id: "local-rainfall", aliases: Object.freeze(["deforestation can change local humidity and rainfall patterns", "less transpiration may reduce local atmospheric moisture and rainfall"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "Credit three distinct cause-and-effect links from deforestation to the water cycle. A term without its checked link is not automatically credited.",
  }),
  "hsb-2008-mj-p2-q9-p3": Object.freeze({
    paperId: "hsb-2008-mj-p2", expectedCount: 4,
    accepted: Object.freeze([
      Object.freeze({ id: "remove-standing-water", marks: 2, aliases: Object.freeze(["remove standing water from containers so aedes mosquitoes cannot breed", "empty water containers to remove mosquito breeding sites"]) }),
      Object.freeze({ id: "cover-storage", marks: 2, aliases: Object.freeze(["cover stored water to prevent mosquitoes laying eggs in it", "keep water storage covered so mosquitoes cannot breed"]) }),
      Object.freeze({ id: "clear-gutters", marks: 2, aliases: Object.freeze(["clear gutters to remove stagnant water where mosquitoes breed", "clean gutters so mosquito larvae cannot develop"]) }),
      Object.freeze({ id: "safe-larviciding", marks: 2, aliases: Object.freeze(["trained public health teams use approved larvicide to kill mosquito larvae", "public health larval control prevents larvae becoming adult mosquitoes"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The source requests two control methods with explanations. Each narrow checked method earns two marks only when its link to removing breeding water or larvae is stated; alternatives remain for human review.",
  }),
  "hsb-2011-jan-p2-q12-p3": Object.freeze({
    paperId: "hsb-2011-jan-p2", expectedCount: 6,
    accepted: Object.freeze([
      Object.freeze({ id: "sewage-treatment", marks: 2, aliases: Object.freeze(["treat sewage before discharge so pathogens and pollutants are reduced", "treat wastewater to remove harmful microbes before it reaches rivers"]) }),
      Object.freeze({ id: "prevent-drain-dumping", marks: 2, aliases: Object.freeze(["keep oil chemicals and rubbish out of drains and rivers to prevent contamination", "dispose of chemicals and rubbish safely so they do not pollute waterways"]) }),
      Object.freeze({ id: "septic-maintenance", marks: 2, aliases: Object.freeze(["maintain septic systems so sewage does not leak into groundwater", "repair septic tanks to stop wastewater contaminating water sources"]) }),
      Object.freeze({ id: "farm-buffer", marks: 2, aliases: Object.freeze(["plant buffer vegetation to reduce fertiliser and pesticide runoff into rivers", "use vegetated buffer strips to trap farm runoff before it reaches waterways"]) }),
      Object.freeze({ id: "industrial-discharge", marks: 2, aliases: Object.freeze(["control industrial discharge so chemicals do not enter rivers", "treat factory wastewater before releasing it to waterways"]) }),
      Object.freeze({ id: "watershed-protection", marks: 2, aliases: Object.freeze(["protect watersheds to reduce erosion and contamination of water supplies", "protect catchment areas from development and pollution"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The six-mark source asks for three explained water-pollution prevention methods. Each listed method earns two marks only when the action and its pollution-prevention link are both stated; other sound responses remain for human review.",
  }),
  "hsb-2010-mj-p2-q13-p2": Object.freeze({
    paperId: "hsb-2010-mj-p2", expectedCount: 6,
    accepted: Object.freeze([
      Object.freeze({ id: "damaged-sanitation", marks: 2, aliases: Object.freeze(["hurricane damage to sanitation systems can let sewage contaminate drinking water", "damaged sewage systems may contaminate water supplies after a hurricane"]) }),
      Object.freeze({ id: "unsafe-water", marks: 2, aliases: Object.freeze(["flooding can contaminate wells and surface water with sewage or chemicals", "floodwater may carry sewage into drinking-water sources"]) }),
      Object.freeze({ id: "unsafe-food", marks: 2, aliases: Object.freeze(["power loss or flooding can make stored food unsafe and increase foodborne illness", "damaged refrigeration and contaminated food can cause illness after a hurricane"]) }),
      Object.freeze({ id: "waste-accumulation", marks: 2, aliases: Object.freeze(["blocked waste collection can cause rubbish to accumulate and attract disease vectors", "accumulated waste after a hurricane can attract flies and rodents"]) }),
      Object.freeze({ id: "healthcare-disruption", marks: 2, aliases: Object.freeze(["damaged roads and facilities can disrupt access to healthcare", "hurricane damage can interrupt healthcare services and medicine access"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["xylophone"]),
    sourceNote: "The source asks for three explained ways a hurricane can affect health. Each accepted response names a supported mechanism and its health consequence; the specific historical event sequence is not presumed.",
  }),
  "hsb-2026-mj-p2-q1-p8": Object.freeze({
    paperId: "hsb-2026-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "household-conflict-or-stress", aliases: Object.freeze(["drug misuse can cause conflict and stress at home", "misusing drugs creates stress and conflict in a household", "family conflict caused by drug misuse"]) }),
      Object.freeze({ id: "reduced-household-income", aliases: Object.freeze(["drug misuse reduces household income", "money needed for household expenses is spent on drugs", "drug misuse leaves less money for family needs"]) }),
      Object.freeze({ id: "neglected-responsibilities", aliases: Object.freeze(["drug misuse can lead to neglect of household responsibilities", "family responsibilities may be neglected because of drug misuse"]) }),
      Object.freeze({ id: "unsafe-driving-risk", aliases: Object.freeze(["drug misuse may lead to unsafe driving and put family members at risk", "driving under the influence can endanger the household"]) }),
      Object.freeze({ id: "violence-at-home", aliases: Object.freeze(["drug misuse may increase the risk of violence at home", "substance misuse can contribute to family violence"]) }),
      Object.freeze({ id: "child-wellbeing-harm", aliases: Object.freeze(["drug misuse can harm a child's wellbeing and safety", "a child may be neglected or harmed because of drug misuse"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "Award up to three distinct negative effects on Ethan's household that are clearly linked to drug misuse. The accepted list is deliberately narrow; unfamiliar or context-dependent wording remains for human review.",
  }),
  "hsb-2026-mj-p2-q3-p5": Object.freeze({
    paperId: "hsb-2026-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "proper-waste-disposal", aliases: Object.freeze(["dispose of household waste properly so it does not enter waterways", "use proper rubbish disposal instead of dumping waste near rivers", "put waste into collection and recycling rather than drains or streams"]) }),
      Object.freeze({ id: "reduce-chemical-use", aliases: Object.freeze(["reduce the use of fertilizers and other chemicals near waterways", "apply fertilizers carefully to reduce runoff", "limit pesticides and cleaning chemicals entering drains"]) }),
      Object.freeze({ id: "maintain-septic-systems", aliases: Object.freeze(["maintain septic tanks to prevent leakage into groundwater", "service septic systems so sewage does not enter rivers", "repair leaking septic tanks"]) }),
      Object.freeze({ id: "conserve-water", aliases: Object.freeze(["conserve water to reduce wastewater", "use water efficiently to reduce wastewater entering waterways"]) }),
      Object.freeze({ id: "keep-grease-and-medicines-out-of-drains", aliases: Object.freeze(["keep grease and medicines out of sinks and drains", "do not pour oil or medicines down drains"]) }),
      Object.freeze({ id: "community-cleanup-and-reporting", aliases: Object.freeze(["join community cleanups and report illegal dumping", "organise cleanups and report pollution to the authorities"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The current-paper guide lists these practical actions to reduce water contamination in Caribbean communities. Award distinct actions only; generic slogans and unlisted strategies remain for human review.",
  }),
  "hsb-2026-mj-p2-q6-p6": Object.freeze({
    paperId: "hsb-2026-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "prescribed-antihypertensive-treatment", aliases: Object.freeze(["take prescribed antihypertensive medicine as directed", "follow the doctor's prescription for blood pressure medicine", "adhere to prescribed hypertension treatment"]) }),
      Object.freeze({ id: "reduce-excess-salt", aliases: Object.freeze(["reduce excess salt in the diet", "limit salty processed foods", "lower sodium intake"]) }),
      Object.freeze({ id: "limit-alcohol", aliases: Object.freeze(["limit alcohol consumption", "reduce alcohol intake"]) }),
      Object.freeze({ id: "stop-smoking", aliases: Object.freeze(["stop smoking", "quit smoking", "avoid tobacco use"]) }),
      Object.freeze({ id: "maintain-healthy-weight", aliases: Object.freeze(["maintain a healthy body weight", "lose excess weight with professional guidance"]) }),
      Object.freeze({ id: "manage-stress", aliases: Object.freeze(["manage stress", "use healthy stress-management strategies"]) }),
      Object.freeze({ id: "clinical-follow-up", aliases: Object.freeze(["attend regular medical follow-up", "have blood pressure monitored by a health professional", "follow up with her doctor"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The guide accepts evidence-based management approaches including prescribed care, reducing excess salt, limiting alcohol, not smoking, healthy weight, stress management and follow-up. These are general educational examples, not individualized medical advice.",
  }),
  "hsb-2025-jan-p2-q6-p1": Object.freeze({
    paperId: "hsb-2025-jan-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "water-cycle-a-evaporation", aliases: Object.freeze(["a evaporation", "a evaporation from the sea", "label a evaporation from the sea"]) }),
      Object.freeze({ id: "water-cycle-b-transpiration", aliases: Object.freeze(["b transpiration", "b transpiration from the plant", "label b transpiration from the plant"]) }),
      Object.freeze({ id: "water-cycle-c-animal-respiration", aliases: Object.freeze(["c animal respiration", "c water vapour released by animal respiration", "label c water vapour from animals"]) }),
      Object.freeze({ id: "water-cycle-d-condensation", aliases: Object.freeze(["d condensation", "d cloud formation", "label d condensation cloud formation"]) }),
      Object.freeze({ id: "water-cycle-e-precipitation", aliases: Object.freeze(["e precipitation", "e rainfall", "label e precipitation rain"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The supplied Figure 7 labels A evaporation from the sea, B transpiration from the plant, C water vapour released by animal respiration, D condensation/cloud formation, and E precipitation. Award only distinct correct letter/process pairs; responses without a matching label or with unlisted wording remain for human review.",
  }),
  "hsb-2019-jan-p2-q4-p1": Object.freeze({
    paperId: "hsb-2019-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "conrad-genotype-xy", aliases: Object.freeze(["conrad is xy", "conrad has xy chromosomes", "conrad's genotype is xy"]) }),
      Object.freeze({ id: "april-genotype-xx", aliases: Object.freeze(["april is xx", "april has xx chromosomes", "april's genotype is xx"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "Use the simplified XX/XY model specified in the source: Conrad is XY and April is XX. The key is limited to the paper's model and does not define every person's sex characteristics.",
  }),
  "hsb-2019-mj-p2-q1-p3": Object.freeze({
    paperId: "hsb-2019-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "contraception-prevents-pregnancy", aliases: Object.freeze(["contraception prevents conception", "contraception prevents pregnancy from beginning", "contraceptives prevent fertilisation or implantation"]) }),
      Object.freeze({ id: "abortion-ends-established-pregnancy", aliases: Object.freeze(["abortion ends an established pregnancy", "abortion terminates an existing pregnancy", "abortion occurs after pregnancy has begun"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The distinction is that contraception prevents conception/pregnancy, whereas abortion ends an established pregnancy. This is a neutral definition for the historical item, not personal medical guidance.",
  }),
  "hsb-2015-mj-p2-q4-p6": Object.freeze({
    paperId: "hsb-2015-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "insulin-gene-in-microorganism", aliases: Object.freeze(["human insulin gene is inserted into a microorganism", "the insulin gene is transferred into bacteria using recombinant dna", "microorganisms are genetically modified with the human insulin gene"]) }),
      Object.freeze({ id: "microorganism-produces-insulin", aliases: Object.freeze(["the cultured microorganisms produce human insulin", "bacteria manufacture insulin which can be purified for treatment", "the cells are grown to make insulin for medicine"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "Genetic engineering allows microorganisms carrying the human insulin gene to be cultured to produce human insulin, which is purified for treatment. The two distinct stages earn one mark each.",
  }),
  "hsb-2017-mj-p2-q4-p3": Object.freeze({
    paperId: "hsb-2017-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "high-glucose-insulin-release", aliases: Object.freeze(["high blood glucose stimulates the pancreas to release insulin", "pancreatic beta cells release insulin when blood glucose rises", "insulin is secreted after a meal raises blood glucose"]) }),
      Object.freeze({ id: "insulin-lowers-blood-glucose", aliases: Object.freeze(["insulin promotes glucose uptake by cells and storage as glycogen", "insulin causes cells to take up glucose", "the liver stores glucose as glycogen"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "After a meal raises blood glucose, pancreatic beta cells release insulin; insulin promotes glucose uptake and storage (including glycogen formation), lowering blood glucose. Award one mark for release and one for its action.",
  }),
  "hsb-2017-mj-p2-q4-p4": Object.freeze({
    paperId: "hsb-2017-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "low-glucose-glucagon-release", aliases: Object.freeze(["low blood glucose stimulates the pancreas to release glucagon", "pancreatic alpha cells release glucagon when blood glucose falls", "glucagon is secreted when blood sugar is low"]) }),
      Object.freeze({ id: "glucagon-liver-releases-glucose", aliases: Object.freeze(["glucagon makes the liver break down glycogen and release glucose", "the liver converts glycogen to glucose", "glucagon increases blood glucose by glycogen breakdown in the liver"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "Low blood glucose stimulates glucagon release; glucagon acts mainly on the liver to break glycogen down and release glucose. Award one mark for the hormone response and one for the liver action.",
  }),
  "hsb-2016-mj-p2-q1-p8": Object.freeze({
    paperId: "hsb-2016-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "night-blindness-vitamin-a", aliases: Object.freeze(["vitamin a", "vitamin a deficiency"]) }),
      Object.freeze({ id: "vitamin-a-food-source", aliases: Object.freeze(["carrots", "orange vegetables", "dark green leafy vegetables", "liver", "eggs", "fortified foods containing vitamin a"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "Night blindness can result from vitamin A deficiency. The item also requests a dietary source; accept examples such as carrots, orange vegetables or dark-green leafy vegetables. No individual diagnosis is inferred.",
  }),
  "hsb-2016-mj-p2-q2-p5": Object.freeze({
    paperId: "hsb-2016-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "osmosis-beaker-level-falls", aliases: Object.freeze(["the water level in the beaker falls", "the level of water outside the tubing decreases", "less water remains in the beaker"]) }),
      Object.freeze({ id: "osmosis-into-sugar-solution", aliases: Object.freeze(["water moves through the selectively permeable tubing into the more concentrated sugar solution", "water moves by osmosis into the concentrated sugar solution", "water crosses the partially permeable membrane into the sugar solution"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The beaker level falls because water moves by osmosis through the selectively permeable tubing into the more concentrated sugar solution. One mark is for the observation and one for the direction/reason.",
  }),
  "hsb-2019-mj-p2-q4-p3": Object.freeze({
    paperId: "hsb-2019-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "heat-energy-transfer", aliases: Object.freeze(["heat is thermal energy transferred from a warmer body to a cooler body", "heat is energy transferred because of a temperature difference", "heat is a form of energy transferred between objects"]) }),
      Object.freeze({ id: "temperature-measure", aliases: Object.freeze(["body temperature measures the thermal state of the body", "temperature measures how hot or cold the body is", "temperature is a measure of the average kinetic energy of particles"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The question distinguishes heat from body temperature: heat is thermal energy transferred because of a temperature difference; temperature measures the body's thermal state. Credit one mark for each distinct definition.",
  }),
  "hsb-2019-mj-p2-q4-p6": Object.freeze({
    paperId: "hsb-2019-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "cold-signal-triggers-shivering", aliases: Object.freeze(["cold receptors signal the hypothalamus which triggers shivering", "the hypothalamus responds to cold by starting shivering", "cold receptors stimulate shivering through the hypothalamus"]) }),
      Object.freeze({ id: "shivering-muscle-contractions-make-heat", aliases: Object.freeze(["muscle contractions generate heat", "rapid involuntary contractions produce heat", "shivering increases heat production in skeletal muscles"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "Cold receptors signal the hypothalamus, which triggers shivering; repeated skeletal-muscle contractions generate heat and help restore body temperature. Each part of the response is one mark.",
  }),
  "hsb-2019-jan-p2-q1-p3": Object.freeze({
    paperId: "hsb-2019-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "biceps-contracts", aliases: Object.freeze(["biceps contracts and shortens", "biceps contracts to bend the elbow", "biceps shortens to raise the forearm"]) }),
      Object.freeze({ id: "triceps-relaxes", aliases: Object.freeze(["triceps relaxes and lengthens", "triceps relaxes as the biceps contracts", "triceps lengthens while the forearm is raised"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "For elbow flexion in Figure 1, the biceps contracts/shortens while the triceps relaxes/lengthens. These opposing actions show the muscles working as an antagonistic pair.",
  }),
  "hsb-2018-mj-p2-q1-p5": Object.freeze({
    paperId: "hsb-2018-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "exercise-increases-breathing-rate", aliases: Object.freeze(["breathing rate rises during exercise", "exercise increases breathing rate", "both breathing rates increase when exercise begins"]) }),
      Object.freeze({ id: "unfit-rate-higher-or-recovers-slower", aliases: Object.freeze(["the unfit person's breathing rate is higher than the fit person's", "the unfit person takes longer to return to the resting rate", "the fit person's breathing rate returns to normal sooner"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The source graph shows breathing rate increasing during exercise and a larger/slower-recovering response for the unfit person. Credit two distinct conclusions; do not add values the graph does not show.",
  }),
  "hsb-2018-jan-p2-q2-p5": Object.freeze({
    paperId: "hsb-2018-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "physical-dependence-body-adaptation", aliases: Object.freeze(["physical dependence involves bodily adaptation to the drug", "the body adapts and needs the drug", "stopping causes physical withdrawal symptoms"]) }),
      Object.freeze({ id: "psychological-dependence-craving", aliases: Object.freeze(["psychological dependence involves craving or a felt need for the drug", "the person feels unable to cope without the drug", "a strong mental desire to continue using the drug"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "Distinguish physical dependence (bodily adaptation/withdrawal) from psychological dependence (craving or perceived need). The response is educational and does not diagnose any individual.",
  }),
  "hsb-2020-jan-p2-q4-p1": Object.freeze({
    paperId: "hsb-2020-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "eye-defect-hyperopia", aliases: Object.freeze(["long sightedness", "long sighted", "hyperopia", "hypermetropia"]) }),
      Object.freeze({ id: "eye-defect-focus-behind-retina", aliases: Object.freeze(["rays focus behind the retina", "image forms behind the retina", "light is focused behind the retina"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The ray diagram shows convergence behind the retina, indicating long-sightedness (hyperopia). Credit one mark for the defect and one for the focus position; do not infer a personal diagnosis from the figure.",
  }),
  "hsb-2019-jan-p2-q3-p1": Object.freeze({
    paperId: "hsb-2019-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "central-nervous-system", aliases: Object.freeze(["central nervous system", "cns"]) }),
      Object.freeze({ id: "peripheral-nervous-system", aliases: Object.freeze(["peripheral nervous system", "pns"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The two subdivisions requested are the central nervous system (CNS) and peripheral nervous system (PNS). Each distinct subdivision is one mark.",
  }),
  "hsb-2018-mj-p2-q3-p5": Object.freeze({
    paperId: "hsb-2018-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "catalase-observation", aliases: Object.freeze(["bubbles are produced", "foaming occurs", "effervescence is seen", "bubbling occurs"]) }),
      Object.freeze({ id: "catalase-oxygen-explanation", aliases: Object.freeze(["catalase breaks hydrogen peroxide into water and oxygen", "oxygen gas is released when catalase decomposes hydrogen peroxide", "oxygen forms the bubbles"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The source item asks for an observation and its explanation: bubbles/foam form because catalase decomposes hydrogen peroxide and releases oxygen. One mark is assigned to each point.",
  }),
  "hsb-2017-mj-p2-q2-p5": Object.freeze({
    paperId: "hsb-2017-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "plasma-clotting-factors", aliases: Object.freeze(["plasma contains fibrinogen and other clotting factors", "plasma contains clotting proteins", "clotting factors are present in plasma"]) }),
      Object.freeze({ id: "serum-after-clotting-without-factors", aliases: Object.freeze(["serum is plasma after clotting", "serum lacks fibrinogen and most clotting factors", "serum is the fluid remaining after a blood clot forms"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The key distinction is that plasma includes clotting proteins such as fibrinogen; serum is the fluid remaining after clotting and lacks most clotting factors. Unmatched wording remains for review.",
  }),
  "hsb-2015-mj-p2-q2-p6": Object.freeze({
    paperId: "hsb-2015-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "energy-lost-as-heat-respiration", aliases: Object.freeze(["energy is lost as heat during respiration", "organisms use energy for respiration and release heat", "heat is released during metabolic activities"]) }),
      Object.freeze({ id: "energy-not-transferred-in-biomass", aliases: Object.freeze(["some biomass is not eaten or digested", "energy is lost in waste and uneaten material", "energy leaves in faeces excretory waste and uneaten parts"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "Energy available to each successive trophic level falls because organisms release energy as heat through respiration/metabolism and some biomass is not eaten, digested or transferred. Credit these two distinct loss routes.",
  }),
  "hsb-2013-mj-p2-q4-p5": Object.freeze({
    paperId: "hsb-2013-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "homologues-from-parents", aliases: Object.freeze(["one homologous chromosome comes from each parent", "one chromosome of each pair is inherited from the mother and one from the father", "homologous chromosomes are inherited one from each parent"]) }),
      Object.freeze({ id: "crossing-over-variation", aliases: Object.freeze(["crossing over creates new allele combinations", "crossing over increases genetic variation in gametes", "exchange of chromosome segments increases variation"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "One homologous chromosome in a pair is inherited from each parent. Crossing over exchanges segments and creates new allele combinations, increasing genetic variation. These are the two requested ideas.",
  }),
  "hsb-2012-mj-p2-q3-p1": Object.freeze({
    paperId: "hsb-2012-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "central-nervous-system", aliases: Object.freeze(["central nervous system", "cns"]) }),
      Object.freeze({ id: "peripheral-nervous-system", aliases: Object.freeze(["peripheral nervous system", "pns"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The nervous system subdivisions are the central nervous system and peripheral nervous system; each earns one mark. Brain and spinal cord are examples within the CNS, not a separate subdivision.",
  }),
  "hsb-2012-mj-p2-q3-p6": Object.freeze({
    paperId: "hsb-2012-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "voluntary-action-example", aliases: Object.freeze(["walking", "writing", "raising an arm", "speaking", "running"]) }),
      Object.freeze({ id: "involuntary-action-example", aliases: Object.freeze(["heartbeat", "heart beating", "digestion", "pupil reflex", "breathing at rest"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "Give one example of each class: a consciously controlled voluntary action and an automatic involuntary action other than blinking. Each category is marked separately; unlisted examples remain for review.",
  }),
  "hsb-2012-mj-p2-q3-p8": Object.freeze({
    paperId: "hsb-2012-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "neurotransmitter-crosses-cleft", aliases: Object.freeze(["neurotransmitter diffuses across the synaptic cleft", "chemical messenger crosses the synaptic gap", "released neurotransmitter passes across the synapse"]) }),
      Object.freeze({ id: "neurotransmitter-signals-next-cell", aliases: Object.freeze(["binds to receptors on the next cell and transmits the impulse", "stimulates the next neurone to continue the nerve impulse", "passes the signal to another cell across the synapse"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "Neurotransmitters are released from a presynaptic ending, cross the synaptic cleft and bind receptors on the next cell, transmitting the signal. The two marked ideas are crossing the gap and signalling to the next cell.",
  }),
  "hsb-2011-mj-p2-q1-p1": Object.freeze({
    paperId: "hsb-2011-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "dengue-aedes-vector", aliases: Object.freeze(["aedes aegypti mosquito transmits dengue", "female aedes aegypti mosquito", "aedes aegypti is the dengue vector"]) }),
      Object.freeze({ id: "malaria-anopheles-vector", aliases: Object.freeze(["female anopheles mosquito transmits malaria", "anopheles mosquito is the malaria vector", "infected female anopheles mosquito"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The vector pair requested is Aedes aegypti for dengue and Anopheles for malaria. The mosquito transmits the pathogen; it is not the pathogen itself.",
  }),
  "hsb-2011-mj-p2-q4-p4": Object.freeze({
    paperId: "hsb-2011-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "heart-rate-delivers-oxygen-nutrients", aliases: Object.freeze(["delivers more oxygen and glucose to working muscles", "increases oxygen and nutrient supply to active muscles", "pumps more oxygenated blood to the muscles"]) }),
      Object.freeze({ id: "heart-rate-removes-waste", aliases: Object.freeze(["carries away carbon dioxide and heat", "removes carbon dioxide from working muscles", "transports metabolic waste away from the muscles"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "During a sprint, increased heart rate supplies working muscles with more oxygen/glucose and helps carry carbon dioxide/heat away. Award one mark for each distinct circulatory need.",
  }),
  "hsb-2021-mj-p2-q2-p3": Object.freeze({
    paperId: "hsb-2021-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "food-chain-primary-consumer", aliases: Object.freeze(["organism y is the primary consumer", "y is the primary consumer", "organism y feeds on the producer"]) }),
      Object.freeze({ id: "food-chain-producer", aliases: Object.freeze(["organism x is the producer", "x is the producer", "organism x makes its own food"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The source food chain identifies Organism X as the producer and Organism Y as the primary consumer. Each named role is one mark; unmatched organism labels remain for review.",
  }),
  "hsb-2024-jan-p2-q2-p4": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "high-salt-lower-water-potential", aliases: Object.freeze(["high solute concentration lowers the water potential of the blood", "blood has a lower water potential because of its high salt concentration", "high salt makes the blood more concentrated"]) }),
      Object.freeze({ id: "water-moves-out-by-osmosis", aliases: Object.freeze(["water moves out of tissue cells into the blood by osmosis", "water moves from cells to the blood by osmosis", "water leaves the cells by osmosis toward the blood"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored two-point osmosis explanation: high blood solute concentration lowers water potential; water then moves from tissue cells toward the blood by osmosis. This simplifies the scenario and is not personal medical guidance.",
  }),
  "hsb-2024-jan-p2-q2-p6": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "blood-volume-increases", aliases: Object.freeze(["increases the volume of circulating blood", "raises blood volume", "more water in the circulation increases blood volume"]) }),
      Object.freeze({ id: "blood-pressure-rises", aliases: Object.freeze(["increases pressure on artery walls", "raises blood pressure", "increases cardiac workload as pressure rises"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The authored guide awards a mark for increased circulating volume and a mark for higher blood pressure/cardiac workload. The water/salt scenario is simplified; other mechanisms remain for review.",
  }),
  "hsb-2024-jan-p2-q3-p6": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "activity-releases-carbon", aliases: Object.freeze(["burning fossil fuels", "burning coal oil or natural gas", "clearing and burning forests", "deforestation by burning"]) }),
      Object.freeze({ id: "carbon-dioxide-added-or-uptake-reduced", aliases: Object.freeze(["combustion releases carbon dioxide into the atmosphere", "burning fuel releases stored carbon as carbon dioxide", "deforestation reduces carbon dioxide uptake by photosynthesis", "fewer trees absorb carbon dioxide from the atmosphere"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The answer requires a named human activity and the link to atmospheric carbon dioxide: combustion releases stored carbon, while deforestation can reduce photosynthetic uptake. Mark the named activity and mechanism separately.",
  }),
  "hsb-2024-jan-p2-q4-p2": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "agricultural-pollutant", aliases: Object.freeze(["fertilizer", "fertiliser", "pesticide", "manure runoff", "animal waste runoff"]) }),
      Object.freeze({ id: "industrial-pollutant", aliases: Object.freeze(["industrial smoke", "factory smoke", "chemical effluent", "industrial oil discharge", "oil from industry"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The source item requests one example in each category. Accept a listed agricultural pollutant (such as fertilizer, pesticide or manure runoff) and a distinct industrial pollutant (such as smoke, chemical effluent or oil discharge).",
  }),
  "hsb-2024-jan-p2-q4-p6": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "acid-deposition-from-air-pollution", aliases: Object.freeze(["sulfur dioxide and nitrogen oxides form acids in the atmosphere", "air pollutants form acid rain", "acid deposition is caused by sulfur and nitrogen oxides"]) }),
      Object.freeze({ id: "acid-water-harms-aquatic-life", aliases: Object.freeze(["acid rain acidifies rivers and harms fish and plants", "acidification of the water harms aquatic organisms", "acidified ponds damage fish and plants"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored causal chain: sulfur/nitrogen air pollutants form acids that acidify waterways and harm aquatic life. Both a plausible pollutant-to-acid link and the aquatic effect are required for two marks.",
  }),
  "hsb-2024-mj-p2-q4-p2": Object.freeze({
    paperId: "hsb-2024-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "mitral-valve-prevents-backflow", aliases: Object.freeze(["prevents blood from flowing backward", "prevents backflow from the left ventricle", "keeps blood from returning to the left atrium"]) }),
      Object.freeze({ id: "mitral-valve-direction", aliases: Object.freeze(["from the left ventricle into the left atrium", "when the left ventricle contracts", "ensures one way blood flow from the atrium to the ventricle"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "Figure 2 labels C as the bicuspid/mitral valve. It prevents backflow from the left ventricle into the left atrium during ventricular contraction; the two requested mark points describe the backflow prevention and its direction/timing.",
  }),
  "hsb-2023-mj-p2-q2-p4": Object.freeze({
    paperId: "hsb-2023-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "halves-chromosome-number", aliases: Object.freeze(["meiosis halves the chromosome number", "reduces the chromosome number from diploid to haploid", "produces haploid gametes so fertilisation restores the diploid number"]) }),
      Object.freeze({ id: "genetic-variation", aliases: Object.freeze(["meiosis produces genetic variation", "creates genetic variation among gametes", "crossing over and independent assortment create variation"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored two-point explanation: meiosis halves chromosome number so fertilisation restores the diploid number, and it creates genetic variation. Each distinct idea earns one mark; unfamiliar wording remains for review.",
  }),
  "hsb-2023-mj-p2-q4-p3": Object.freeze({
    paperId: "hsb-2023-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "missing-fruit-group", aliases: Object.freeze(["fruits", "fruit group", "fruits group"]) }),
      Object.freeze({ id: "missing-vegetable-group", aliases: Object.freeze(["vegetables", "vegetable group", "vegetables group"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The meal already contains staples (rice), legumes/nuts (peas) and foods from animals (chicken). The two missing Caribbean food groups are fruits and vegetables.",
  }),
  "hsb-2023-jan-p2-q2-p4": Object.freeze({
    paperId: "hsb-2023-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "ovum-cytoplasm-reserves", aliases: Object.freeze(["ovum contains abundant cytoplasm and nutrient reserves", "large cytoplasm with stored nutrients", "contains food reserves for the early embryo"]) }),
      Object.freeze({ id: "supports-early-embryo", aliases: Object.freeze(["supports development of the early embryo before implantation", "provides nutrients for early development", "nourishes the embryo before implantation"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The ovum is larger because it contains cytoplasm and nutrient reserves that support early embryonic development before implantation. Sperm is smaller and streamlined for movement and delivery of genetic material.",
  }),
  "hsb-2023-jan-p2-q2-p5": Object.freeze({
    paperId: "hsb-2023-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "luteinizing-hormone", aliases: Object.freeze(["luteinizing hormone", "luteinising hormone", "lh"]) }),
      Object.freeze({ id: "follicle-stimulating-hormone", aliases: Object.freeze(["follicle stimulating hormone", "fsh"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The two hormones identified from Figure 4 are luteinizing/luteinising hormone (LH) and follicle-stimulating hormone (FSH). The graph's LH surge is associated with ovulation; this item scores the two requested hormone names.",
  }),
  "hsb-2022-jan-p2-q1-p5": Object.freeze({
    paperId: "hsb-2022-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "biodegradable-vegetable-matter", aliases: Object.freeze(["vegetable matter", "vegetable waste", "food scraps"]) }),
      Object.freeze({ id: "biodegradable-paper-bag", aliases: Object.freeze(["paper bag", "paper bags"]) }),
      Object.freeze({ id: "biodegradable-cotton-shirt", aliases: Object.freeze(["cotton tee shirt", "cotton t shirt", "cotton clothing"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "From Table 1, vegetable matter, the paper bag and the cotton tee-shirt are biodegradable. Two distinct table entries earn the two marks; answers not named in the table remain for review.",
  }),
  "hsb-2022-jan-p2-q1-p6": Object.freeze({
    paperId: "hsb-2022-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "nonbiodegradable-glass-bottle", aliases: Object.freeze(["glass bottle", "glass bottles"]) }),
      Object.freeze({ id: "nonbiodegradable-nylon-fabric", aliases: Object.freeze(["nylon fabric", "nylon clothing"]) }),
      Object.freeze({ id: "nonbiodegradable-plastic-bag", aliases: Object.freeze(["plastic bag", "plastic bags"]) }),
      Object.freeze({ id: "nonbiodegradable-plastic-ring", aliases: Object.freeze(["plastic ring", "plastic rings"]) }),
      Object.freeze({ id: "nonbiodegradable-styrofoam-cup", aliases: Object.freeze(["styrofoam cup", "polystyrene cup"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "From Table 1, acceptable persistent/non-biodegradable examples include the glass bottle, nylon fabric, plastic bag, plastic ring and Styrofoam cup. Credit two distinct listed items; unfamiliar entries remain for review.",
  }),
  "hsb-2022-jan-p2-q4-p1": Object.freeze({
    paperId: "hsb-2022-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "photosynthesis-reactant", aliases: Object.freeze(["carbon dioxide", "water"]) }),
      Object.freeze({ id: "photosynthesis-product", aliases: Object.freeze(["oxygen", "glucose"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "Name one material reactant (carbon dioxide or water) and one product (oxygen or glucose). Solar energy is required but is not a material reactant. The two requested categories are checked separately.",
  }),
  "hsb-2022-jan-p2-q4-p2": Object.freeze({
    paperId: "hsb-2022-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "photosynthesis-pigment", aliases: Object.freeze(["chlorophyll", "green pigment chlorophyll"]) }),
      Object.freeze({ id: "photosynthesis-organelle", aliases: Object.freeze(["chloroplast", "chloroplasts"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "Chlorophyll traps light energy; the chloroplast is the plant-cell organelle in which photosynthesis occurs. One mark is assigned to each requested name.",
  }),
  "hsb-2022-jan-p2-q4-p3": Object.freeze({
    paperId: "hsb-2022-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "photosynthesis-transport-osmosis", aliases: Object.freeze(["osmosis", "water enters roots by osmosis"]) }),
      Object.freeze({ id: "photosynthesis-transport-active", aliases: Object.freeze(["active transport", "mineral ions enter roots by active transport"]) }),
      Object.freeze({ id: "photosynthesis-transport-diffusion", aliases: Object.freeze(["diffusion", "carbon dioxide diffuses into leaves"]) }),
      Object.freeze({ id: "photosynthesis-transport-phloem", aliases: Object.freeze(["translocation in the phloem", "sugars are transported in phloem", "phloem translocation"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "Accept two distinct transport processes needed for photosynthesis, such as osmosis of water, active transport of mineral ions, diffusion of carbon dioxide, or translocation of sugars in phloem. Repeated or unlisted processes remain for review.",
  }),
  "hsb-2021-mj-p2-q6-p1": Object.freeze({
    paperId: "hsb-2021-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "continuous-variation-example", aliases: Object.freeze(["height", "body mass", "mass", "skin colour", "length of a leaf"]) }),
      Object.freeze({ id: "discontinuous-variation-example", aliases: Object.freeze(["abo blood group", "blood group", "attached or free earlobes", "earlobe attachment"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "Give one continuous example (such as height or body mass) and one discontinuous example (such as ABO blood group). Each response must match its named variation type; other examples remain for review.",
  }),
  "hsb-2021-jan-p2-q5-p1": Object.freeze({
    paperId: "hsb-2021-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "balanced-diet-energy", aliases: Object.freeze(["appropriate amount of energy", "suitable amount of energy", "energy in the amount needed by the person", "energy needs of the individual"]) }),
      Object.freeze({ id: "balanced-diet-nutrients", aliases: Object.freeze(["all essential nutrients in appropriate amounts", "essential nutrients in suitable proportions", "nutrients needed for health growth and activity", "energy and nutrients for the person's needs"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored two-point definition: a balanced diet supplies appropriate energy and essential nutrients in amounts suited to the person's needs. Responses naming only food variety or only energy remain incomplete.",
  }),
  "hsb-2015-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2015-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "balanced-diet-energy", aliases: Object.freeze(["appropriate amounts of energy", "energy in the amount needed by the person", "energy needs of the individual"]) }),
      Object.freeze({ id: "balanced-diet-nutrients", aliases: Object.freeze(["essential nutrients in appropriate proportions", "appropriate amounts of essential nutrients", "nutrients needed for health growth and activity", "energy and essential nutrients in appropriate amounts"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored two-point definition: a balanced diet supplies suitable energy and essential nutrients for the person's needs, without excess or deficiency. Unlisted wording remains for review.",
  }),
  "hsb-2012-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2012-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "genetic-material-is-deliberately-changed", aliases: Object.freeze(["deliberately changing an organism's genetic material", "deliberate alteration of an organism's dna", "changing the genes of an organism", "modifying an organism's genetic material"]) }),
      Object.freeze({ id: "gene-change-using-biotechnology", aliases: Object.freeze(["inserting removing or modifying genes using biotechnology", "insertion of genes using genetic technology", "genes are deliberately inserted or altered using biotechnology", "changing genes through genetic engineering techniques"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored definition: genetic engineering deliberately changes an organism's genetic material through biotechnology, such as inserting, removing or modifying genes. The two recognized ideas are scored once each.",
  }),
  "hsb-2011-jan-p2-q3-p6": Object.freeze({
    paperId: "hsb-2011-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "atherosclerosis-fatty-plaque", aliases: Object.freeze(["fatty plaques build up in artery walls", "fatty deposits accumulate in the walls of arteries", "atheroma forms in the arterial wall", "cholesterol-rich plaque builds up in an artery wall"]) }),
      Object.freeze({ id: "atherosclerosis-narrows-artery", aliases: Object.freeze(["the artery becomes narrowed reducing blood flow", "narrows and stiffens arteries and reduces blood flow", "reduced blood flow through the narrowed artery", "arteries become less elastic and their lumen narrows"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored two-point definition: fatty plaque builds up in an artery wall, narrowing/stiffening the artery and reducing blood flow. Do not accept a blood clot alone as the definition.",
  }),
  "hsb-2015-mj-p2-q3-p3": Object.freeze({
    paperId: "hsb-2015-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "breathing-ventilation", aliases: Object.freeze(["moves air into and out of the lungs", "ventilates the lungs", "brings oxygen rich air to the gas exchange surfaces", "air is drawn into and expelled from the lungs"]) }),
      Object.freeze({ id: "breathing-carbon-dioxide-removal", aliases: Object.freeze(["removes carbon dioxide rich air from the lungs", "removes carbon dioxide from the body", "carbon dioxide is breathed out", "brings oxygen in and removes carbon dioxide"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The item asks for breathing, meaning ventilation: air moves to the gas-exchange surfaces and carbon-dioxide-rich air is removed. Breathing is distinct from cellular respiration.",
  }),
  "hsb-2007-mj-p2-q9-p1": Object.freeze({
    paperId: "hsb-2007-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "carrier-harbours-pathogen", aliases: Object.freeze(["a person who harbours the cholera pathogen", "a person carrying vibrio cholerae", "a person infected with cholera bacteria", "a person who has the pathogen in the body"]) }),
      Object.freeze({ id: "carrier-can-transmit", aliases: Object.freeze(["can transmit cholera to others", "can pass the pathogen to another person", "sheds the bacteria and can infect others", "may spread cholera through contaminated faeces"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored two-point definition: a cholera carrier harbours Vibrio cholerae and can transmit it to others, including through faecal contamination. Do not require a carrier to be symptom-free.",
  }),
  "hsb-2024-mj-p2-q1-p3": Object.freeze({
    paperId: "hsb-2024-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "chicken", aliases: Object.freeze(["chicken"]) }),
      Object.freeze({ id: "lentil-peas", aliases: Object.freeze(["lentil peas", "lentil-peas", "lentils"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The source item asks for the two listed foods that supply protein for muscle growth and repair: chicken and lentil peas. Only those named choices are keyed; any unexpected answer remains for review.",
  }),
  "hsb-2025-jan-p2-q2-p1": Object.freeze({
    paperId: "hsb-2025-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "excretion-metabolic-waste", aliases: Object.freeze(["excretion removes metabolic wastes made by the body", "removes metabolic wastes produced by the body", "removal of metabolic waste", "wastes made by body cells"]) }),
      Object.freeze({ id: "elimination-undigested-food", aliases: Object.freeze(["elimination removes undigested food from the digestive tract", "removes undigested food from the digestive tract", "egestion removes undigested food", "undigested food leaves the digestive tract"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "This comparison awards one point for metabolic waste removed by excretion and one for undigested food removed by elimination/egestion. Responses that do not distinguish both processes remain for review.",
  }),
  "hsb-2025-jan-p2-q2-p5": Object.freeze({
    paperId: "hsb-2025-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "protein-too-large-to-filter", aliases: Object.freeze(["protein molecules are too large to pass through the glomerular filtration barrier", "too large to pass through the glomerular filtration barrier", "too large to pass through the glomerulus", "too large to pass through the glomerular filter", "protein molecules cannot cross the filtration membrane"]) }),
      Object.freeze({ id: "protein-retained-in-blood", aliases: Object.freeze(["remain in the blood", "retained in the bloodstream", "stay in the blood", "absent from the filtrate and urine"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The source guide identifies two linked points: protein molecules are generally too large to cross the glomerular filtration barrier and therefore remain in the blood rather than entering normal filtrate/urine. Unmatched wording remains for review.",
  }),
  "hsb-2024-mj-p2-q2-p5": Object.freeze({
    paperId: "hsb-2024-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "respiration-reactants", aliases: Object.freeze(["glucose and oxygen", "glucose plus oxygen", "oxygen and glucose"]) }),
      Object.freeze({ id: "respiration-products", aliases: Object.freeze(["carbon dioxide and water", "water and carbon dioxide", "carbon dioxide, water and energy", "water, carbon dioxide and energy"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The source item asks for the word equation for aerobic respiration: glucose + oxygen → carbon dioxide + water + energy. This narrow rule checks for the named reactant and product groups; unfamiliar or incomplete equations remain for review.",
  }),
  "hsb-2005-mj-p2-q11-p1": Object.freeze({
    paperId: "hsb-2005-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "chemical-messenger", aliases: Object.freeze(["chemical messenger", "chemical substance released by an endocrine gland", "hormone is a chemical substance secreted by a ductless gland"]) }),
      Object.freeze({ id: "target-effect", aliases: Object.freeze(["acts on target cells to produce a specific effect", "carried in blood to target organs where it has a specific effect", "acts on a target organ to cause a response"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored two-point definition: a hormone is a chemical messenger and acts on target cells/organs to cause a specific effect. Unlisted phrasing remains for review.",
  }),
  "hsb-2007-mj-p2-q6-p1": Object.freeze({
    paperId: "hsb-2007-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "metabolic-waste", aliases: Object.freeze(["metabolic waste", "waste products of metabolism", "metabolic waste products", "wastes made by body cells"]) }),
      Object.freeze({ id: "removal-from-body", aliases: Object.freeze(["removal from the body", "removing waste from the body", "elimination of waste products", "excretion removes waste from the body"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored two-point definition: excretion removes metabolic waste products from the body. This is distinct from egestion of undigested food; unfamiliar wording remains for review.",
  }),
  "hsb-2008-jan-p2-q2-p1": Object.freeze({
    paperId: "hsb-2008-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "gamete-nuclei-fuse", aliases: Object.freeze(["fusion of male and female gamete nuclei", "fusion of the nuclei of male and female gametes", "male and female gamete nuclei fuse", "fusion of male and female gametes"]) }),
      Object.freeze({ id: "zygote-formed", aliases: Object.freeze(["to form a zygote", "forming a zygote", "resulting in a zygote", "produces a zygote"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored definition awards one point for fusion of the gamete nuclei and one for formation of a zygote. Do not confuse fertilisation with implantation or ovulation.",
  }),
  "hsb-2008-jan-p2-q11-p1": Object.freeze({
    paperId: "hsb-2008-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "stable-internal-conditions", aliases: Object.freeze(["maintains stable internal conditions", "keeps internal conditions within suitable limits", "maintains a relatively constant internal environment", "regulates the body's internal environment"]) }),
      Object.freeze({ id: "supports-cell-function", aliases: Object.freeze(["so body cells can function normally", "to support normal cell function", "keeps enzymes working in suitable conditions", "allows normal body processes to continue"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored two-point item: define homeostasis as keeping internal conditions within suitable limits and explain that this supports normal cell/enzyme function. Unlisted phrasing remains for review.",
  }),
  "hsb-2009-jan-p2-q9-p1": Object.freeze({
    paperId: "hsb-2009-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "vector-is-organism", aliases: Object.freeze(["a vector is an organism", "organism that carries a pathogen", "living organism that carries a disease pathogen"]) }),
      Object.freeze({ id: "transmits-between-hosts", aliases: Object.freeze(["transmits the pathogen between hosts", "transmits disease from one host to another", "carries and transmits a pathogen to another host"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored two-point definition: a vector is a living organism that carries and transmits a pathogen between hosts; the vector is not itself the pathogen.",
  }),
  "hsb-2011-jan-p2-q8-p1": Object.freeze({
    paperId: "hsb-2011-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "vector-is-organism", aliases: Object.freeze(["a vector is an organism", "organism that carries a pathogen", "living organism that carries a disease pathogen"]) }),
      Object.freeze({ id: "transmits-between-hosts", aliases: Object.freeze(["transmits the pathogen between hosts", "transmits disease from one host to another", "carries and transmits a pathogen to another host"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored two-point definition: a vector is a living organism that carries and transmits a pathogen between hosts; the vector is not itself the pathogen.",
  }),
  "hsb-2021-jan-p2-q3-p1": Object.freeze({
    paperId: "hsb-2021-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "unspecialised-cell-changes", aliases: Object.freeze(["an unspecialised cell develops specialised structures and functions", "an unspecialized cell develops specialized structures and functions", "process by which an unspecialised cell becomes specialised", "process by which an unspecialized cell becomes specialized"]) }),
      Object.freeze({ id: "particular-role", aliases: Object.freeze(["suited to a particular role", "adapted for a specific function", "to perform a particular function", "for its specialised role"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored definition: an unspecialised cell develops structures/functions suited to a particular role. Accept British/American spelling; other wording remains for review.",
  }),
  "hsb-2022-mj-p2-q3-p1": Object.freeze({
    paperId: "hsb-2022-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "nuclear-division", aliases: Object.freeze(["mitosis is nuclear division that produces", "mitosis is the division of a cell nucleus", "nuclear division"]) }),
      Object.freeze({ id: "identical-same-number", aliases: Object.freeze(["two genetically identical daughter cells with the same chromosome number", "two identical daughter nuclei with the same number of chromosomes", "two genetically identical daughter cells", "same chromosome number as the parent cell"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored definition: mitosis is nuclear division producing daughter nuclei/cells that are genetically identical and keep the parent chromosome number. Unlisted explanations remain for review.",
  }),
  "hsb-2023-jan-p2-q3-p1": Object.freeze({
    paperId: "hsb-2023-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "harmful-substance-or-energy", aliases: Object.freeze(["a harmful substance or form of energy", "substance or form of energy that causes harm", "pollutant is a harmful substance or energy"]) }),
      Object.freeze({ id: "environmental-introduction", aliases: Object.freeze(["introduced into the environment at a harmful level", "introduced into the environment and causes adverse effects", "present in the environment in an amount that causes harm"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored definition: a pollutant is a harmful substance/form of energy introduced into the environment at a level that causes adverse effects. Unlisted phrasing remains for review.",
  }),
  "hsb-2024-jan-p2-q2-p1": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "down-gradient", aliases: Object.freeze(["passive transport moves substances down a concentration gradient", "movement down a concentration gradient", "movement down an electrochemical gradient", "down the concentration gradient"]) }),
      Object.freeze({ id: "no-cellular-energy", aliases: Object.freeze(["does not require cellular energy", "does not require energy", "without cellular energy input", "no atp is needed"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored definition awards one point for movement down a concentration/electrochemical gradient and one for no cellular energy input. Unlisted wording remains for review.",
  }),
  "hsb-2024-jan-p2-q4-p1": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "harmful-substance-or-energy", aliases: Object.freeze(["a pollutant is a substance or form of energy", "substance or form of energy causing harm", "pollutant is a harmful substance or energy"]) }),
      Object.freeze({ id: "environmental-harm", aliases: Object.freeze(["introduced into the environment in a quantity or form that causes harmful change", "causes harmful environmental change", "present in the environment at a level that causes harm"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored definition distinguishes the harmful substance/form of energy from its introduction at an amount or form that harms the environment. Unlisted phrasing remains for review.",
  }),
  "hsb-2024-mj-p2-q3-p1": Object.freeze({
    paperId: "hsb-2024-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "complete-three-dimensions", aliases: Object.freeze(["complete physical mental and social well being", "a state of complete physical mental and social well being", "complete physical social and mental wellbeing"]) }),
      Object.freeze({ id: "more-than-no-disease", aliases: Object.freeze(["not merely the absence of disease or infirmity", "not just the absence of disease", "more than being free from illness"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "SPARK-authored WHO definition: one point for complete physical, mental and social well-being and one for clarifying health is more than the absence of disease/infirmity.",
  }),
  "hsb-2005-mj-p2-q7-p2": Object.freeze({
    paperId: "hsb-2005-mj-p2", expectedCount: 1,
    accepted: Object.freeze([
      Object.freeze({ id: "lower-chance-pregnancy", aliases: Object.freeze(["period of the menstrual cycle when pregnancy is less likely", "part of the cycle when pregnancy is less likely", "time in the menstrual cycle when conception is less likely", "predicted time when pregnancy is less likely"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["pregnancy is impossible throughout every menstrual cycle"]),
    sourceNote: "SPARK's safe wording describes a predicted lower-chance period, not a guarantee. The June 2005 CXC report gives its historical expected definition, but modern feedback must say cycle timing varies, calendar methods can fail, and this is not STI protection.",
  }),
  "hsb-2005-mj-p2-q7-p3": Object.freeze({
    paperId: "hsb-2005-mj-p2", expectedCount: 1,
    accepted: Object.freeze([
      Object.freeze({ id: "days-11-to-17", aliases: Object.freeze(["11th to 17th day after the start of menstruation", "days 11 to 17 after menstruation starts", "days 11-17 of the menstrual cycle", "11th to 17th days of the cycle"]) }),
      Object.freeze({ id: "three-days-around-menstruation", aliases: Object.freeze(["three days before or after menstruation starts", "three days before and after menstruation begins", "3 days before or after menstruation starts"]) }),
      Object.freeze({ id: "three-days-around-ovulation", aliases: Object.freeze(["three days before or after ovulation", "3 days before or after ovulation"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The June 2005 CXC examiner report accepts these historical day ranges for the item. Award the historical mark for a listed range, then explain that ovulation and fertile windows vary, so these calendar estimates are not dependable contraception.",
  }),
  "hsb-2012-mj-p2-q1-p7": Object.freeze({
    paperId: "hsb-2012-mj-p2", expectedCount: 1,
    accepted: Object.freeze([
      Object.freeze({ id: "health-education", aliases: Object.freeze(["health education", "anti-smoking campaign", "smoking risk awareness", "awareness of smoking risks", "health education campaign"]) }),
      Object.freeze({ id: "smoke-free-rules", aliases: Object.freeze(["smoking ban", "smoke-free rules", "smoke free law", "public smoking restrictions", "bans on smoking in public places"]) }),
      Object.freeze({ id: "tobacco-price", aliases: Object.freeze(["higher tobacco taxes", "increased cigarette taxes", "tax increases on cigarettes", "higher cigarette prices", "cigarettes became more expensive"]) }),
      Object.freeze({ id: "advertising-controls", aliases: Object.freeze(["restrictions on tobacco advertising", "tobacco advertising ban", "less cigarette advertising", "cigarette advertising was restricted"]) }),
      Object.freeze({ id: "social-attitudes", aliases: Object.freeze(["smoking became less socially acceptable", "changing social attitudes", "people changed their attitudes to smoking", "social disapproval of smoking"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no answer"]),
    sourceNote: "The source graph shows a trend but cannot establish its cause. Credit one plausible explanation such as health education, smoke-free policies, increased price/tax, advertising controls or changing attitudes; accept only as a suggestion, not as a cause proved by the graph.",
  }),
  "hsb-2005-mj-p2-q9-p3": Object.freeze({
    paperId: "hsb-2005-mj-p2", expectedCount: 1,
    accepted: Object.freeze([
      Object.freeze({ id: "family-conflict", aliases: Object.freeze(["family conflict", "arguments in the family", "conflict at home", "domestic violence"]) }),
      Object.freeze({ id: "financial-strain", aliases: Object.freeze(["financial strain", "financial hardship", "money problems", "financial problems", "alcohol misuse can lead to financial hardship for the family"]) }),
      Object.freeze({ id: "neglect-or-care-disruption", aliases: Object.freeze(["neglect of children", "child neglect", "disrupted family care", "poor caregiving", "failure to care for the family"]) }),
      Object.freeze({ id: "separation-or-breakdown", aliases: Object.freeze(["family separation", "family breakdown", "marriage breakdown", "divorce", "family members may leave"]) }),
      Object.freeze({ id: "fear-or-stress", aliases: Object.freeze(["fear in the family", "stress in the family", "emotional distress", "family members feel unsafe"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["alcohol abuse always improves family relationships"]),
    sourceNote: "Accept one described social impact on family members, such as conflict, financial strain, neglect, separation or fear. Avoid blaming family members or assuming that every household is affected in the same way; unfamiliar wording stays in human review.",
  }),
  "hsb-2010-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2010-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "antibodies", aliases: Object.freeze(["antibodies", "antibody"]) }),
      Object.freeze({ id: "antitoxins", aliases: Object.freeze(["antitoxins", "antitoxin"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["antigens and leucocytes"]),
    sourceNote: "The source's word list calls for antibodies and antitoxins; antitoxins are antibodies that neutralise toxins, not a separate cell type.",
  }),
  "hsb-2010-mj-p2-q5-p8": Object.freeze({
    paperId: "hsb-2010-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "liver", aliases: Object.freeze(["liver", "beef liver", "chicken liver"]) }),
      Object.freeze({ id: "eggs", aliases: Object.freeze(["eggs", "egg"]) }),
      Object.freeze({ id: "dairy", aliases: Object.freeze(["milk", "cheese", "dairy products", "dairy foods"]) }),
      Object.freeze({ id: "carotene-rich-produce", aliases: Object.freeze(["carrots", "carrot", "orange sweet potato", "pumpkin", "dark green leafy vegetables", "spinach"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["table sugar", "table salt"]),
    sourceNote: "Two distinct vitamin A sources earn credit: liver, eggs, dairy or provitamin-A-rich produce. The vignette's milligram values are historically printed and are not safe-dose advice.",
  }),
  "hsb-2010-mj-p2-q7-p3": Object.freeze({
    paperId: "hsb-2010-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "difficulty-urinating", aliases: Object.freeze(["difficulty urinating", "difficulty passing urine", "trouble urinating", "difficulty starting urination"]) }),
      Object.freeze({ id: "weak-flow", aliases: Object.freeze(["weak urine flow", "weak stream", "reduced urine flow"]) }),
      Object.freeze({ id: "frequent-urination", aliases: Object.freeze(["frequent urination", "urinating frequently", "urinary frequency"]) }),
      Object.freeze({ id: "incomplete-emptying", aliases: Object.freeze(["incomplete bladder emptying", "feeling the bladder has not emptied", "urinary retention"]) }),
      Object.freeze({ id: "night-urination", aliases: Object.freeze(["urinating at night", "frequent urination at night", "nocturia"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["improved urine flow without any urinary difficulty"]),
    sourceNote: "The source guidance allows two distinct urinary effects such as difficulty, weak flow, frequency or incomplete emptying; effects vary and this is not a diagnosis of all prostate cancer.",
  }),
  "hsb-2010-mj-p2-q8-p4": Object.freeze({
    paperId: "hsb-2010-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "sickle-shape", aliases: Object.freeze(["sickle-shaped", "crescent-shaped", "curved sickle shape", "crescent shape"]) }),
      Object.freeze({ id: "rigid-cells", aliases: Object.freeze(["rigid cells", "less flexible cells", "cells become rigid", "reduced flexibility"]) }),
      Object.freeze({ id: "abnormal-shape", aliases: Object.freeze(["abnormally shaped red blood cells", "red cells change shape"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["normal flexible biconcave discs only"]),
    sourceNote: "The source asks for red-cell structure. Accept distinct features such as sickle/crescent shape and rigidity/reduced flexibility; sickling varies with genotype and conditions.",
  }),
  "hsb-2010-mj-p2-q8-p5": Object.freeze({
    paperId: "hsb-2010-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "anaemia", aliases: Object.freeze(["anaemia", "anemia", "red cell breakdown causes anaemia", "red cell breakdown causes anemia"]) }),
      Object.freeze({ id: "pain-crises", aliases: Object.freeze(["pain crises", "pain episodes", "episodes of severe pain", "vaso-occlusive pain"]) }),
      Object.freeze({ id: "blocked-vessels", aliases: Object.freeze(["blocked small blood vessels", "small vessels become blocked", "reduced blood flow from blocked vessels"]) }),
      Object.freeze({ id: "organ-complications", aliases: Object.freeze(["organ damage", "organ complications", "damage to organs"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["increased oxygen carrying capacity"]),
    sourceNote: "Accept two distinct possible effects described in the source guide, such as anaemia, pain episodes, blocked small vessels or organ complications; severity varies between people.",
  }),
  "hsb-2016-mj-p2-q3-p7": Object.freeze({
    paperId: "hsb-2016-mj-p2",
    expectedCount: 1,
    accepted: Object.freeze([
      Object.freeze({ id: "nebulized-bronchodilator", aliases: Object.freeze([
        "nebulizer", "nebuliser", "nebulizer treatment", "nebuliser treatment", "nebulized bronchodilator", "nebulised bronchodilator",
      ]) }),
      Object.freeze({ id: "oxygen-therapy", aliases: Object.freeze(["oxygen therapy", "supplemental oxygen", "oxygen treatment"]) }),
      Object.freeze({ id: "inhaled-bronchodilator", aliases: Object.freeze(["bronchodilator inhaler", "inhaled bronchodilator", "reliever inhaler"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["antibiotic" ]),
    sourceNote: "The 2016 source describes an asthma episode requiring hospital care. Accept hospital nebulized bronchodilator treatment or oxygen support; answers outside these source-reviewed options remain provisional.",
  }),
  "hsb-2022-mj-p2-q3-p7": Object.freeze({
    paperId: "hsb-2022-mj-p2",
    expectedCount: 1,
    accepted: Object.freeze([
      Object.freeze({ id: "contraceptive-implant", aliases: Object.freeze(["implant", "contraceptive implant", "the implant method"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["no method"]),
    sourceNote: "The SPARK-authored key follows the figure's intended count comparison and accepts the implant. The chart does not supply group denominators, so it does not prove equal rates of effectiveness.",
  }),
  "hsb-2013-mj-p2-q6-p2": Object.freeze({
    paperId: "hsb-2013-mj-p2",
    expectedCount: 1,
    accepted: Object.freeze([
      Object.freeze({ id: "boiling", aliases: Object.freeze(["boil water", "boiling water", "boiling drinking water"]) }),
      Object.freeze({ id: "chlorination", aliases: Object.freeze(["chlorination", "chlorinating water", "chlorine tablets", "disinfect with chlorine"]) }),
      Object.freeze({ id: "filtration-and-disinfection", aliases: Object.freeze([
        "filter and disinfect", "filter then disinfect", "filtration and disinfection", "filtration followed by disinfection",
        "filter and chlorinate", "filtration and chlorination", "filter then boil",
      ]) }),
      Object.freeze({ id: "ultraviolet-disinfection", aliases: Object.freeze(["ultraviolet disinfection", "ultraviolet light", "uv disinfection", "uv treatment"]) }),
      Object.freeze({ id: "distillation", aliases: Object.freeze(["distillation", "distil water", "distilling water"]) }),
      Object.freeze({ id: "solar-disinfection", aliases: Object.freeze(["solar disinfection", "sodis", "solar water disinfection"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["freezing water"]),
    sourceNote: "The SPARK-authored key accepts safe small-scale purification methods including boiling, chlorination, filtration followed by disinfection, ultraviolet treatment, distillation or solar disinfection. Award one mark for one valid method; unsupported or contaminated responses remain for review.",
  }),
  "hsb-2026-mj-p2-q6-p1": Object.freeze({
    paperId: "hsb-2026-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "fibrinogen", aliases: Object.freeze(["fibrinogen"]) }),
      Object.freeze({ id: "prothrombin", aliases: Object.freeze(["prothrombin"]) }),
      Object.freeze({ id: "factor-viii", aliases: Object.freeze(["factor viii", "factor 8", "factor eight"]) }),
      Object.freeze({ id: "factor-ix", aliases: Object.freeze(["factor ix", "factor 9", "factor nine"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["haemoglobin"]),
    sourceNote: "The SPARK-authored answer guidance accepts fibrinogen, prothrombin and clotting factors VIII or IX; each distinct correct factor earns one mark.",
  }),
  "hsb-2026-mj-p2-q5-p2": Object.freeze({
    paperId: "hsb-2026-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "cell-wall", aliases: Object.freeze(["cell wall"]) }),
      Object.freeze({ id: "chloroplast", aliases: Object.freeze(["chloroplast", "chloroplasts"]) }),
      Object.freeze({ id: "large-permanent-central-vacuole", aliases: Object.freeze([
        "large permanent central vacuole", "large central vacuole", "permanent central vacuole", "large permanent vacuole",
      ]) }),
    ]),
    confirmedIncorrect: Object.freeze(["nucleus"]),
    sourceNote: "The source asks for two plant-cell structures absent from animal cells. Accept a cell wall, chloroplast, or large permanent central vacuole; each distinct structure earns one mark.",
  }),
  "hsb-2026-mj-p2-q2-p3": Object.freeze({
    paperId: "hsb-2026-mj-p2",
    expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "pelvis", aliases: Object.freeze(["pelvis", "pelvic bone", "hip bone"]) }),
      Object.freeze({ id: "sacrum", aliases: Object.freeze(["sacrum", "sacral bone"]) }),
      Object.freeze({ id: "femur", aliases: Object.freeze(["femur", "thigh bone"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["skull"]),
    sourceNote: "Figure 2 label B is the pelvis/hip bone. The printed answer guidance identifies the sacrum and femur as its attachments/articulations; award one mark for each distinct named structure.",
  }),
  "hsb-2026-mj-p2-q3-p1": Object.freeze({
    paperId: "hsb-2026-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "cholera", aliases: Object.freeze(["cholera"]) }),
      Object.freeze({ id: "typhoid", aliases: Object.freeze(["typhoid", "typhoid fever"]) }),
      Object.freeze({ id: "dysentery", aliases: Object.freeze(["dysentery", "amoebic dysentery", "bacillary dysentery"]) }),
      Object.freeze({ id: "hepatitis-a", aliases: Object.freeze(["hepatitis a", "hepatitis a virus"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["malaria"]),
    sourceNote: "The source asks for two water-borne diseases. This key accepts cholera, typhoid, dysentery and hepatitis A; one mark is earned for each distinct named disease.",
  }),
  "hsb-2007-mj-p2-q5-p1": Object.freeze({
    paperId: "hsb-2007-mj-p2",
    expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "vitamin-a", aliases: Object.freeze(["vitamin a"]) }),
      Object.freeze({ id: "vitamin-d", aliases: Object.freeze(["vitamin d"]) }),
      Object.freeze({ id: "vitamin-e", aliases: Object.freeze(["vitamin e"]) }),
      Object.freeze({ id: "vitamin-k", aliases: Object.freeze(["vitamin k"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["vitamin c"]),
    sourceNote: "CXC's May/June 2007 report identifies vitamins A, D, E and K as fat-soluble. Award one mark per distinct vitamin; vitamin C is water-soluble.",
  }),
  "hsb-2007-mj-p2-q5-p4": Object.freeze({
    paperId: "hsb-2007-mj-p2",
    expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "gum-symptom", aliases: Object.freeze(["bleeding gums", "bleeding of gums", "swollen gums", "swelling of gums"]) }),
      Object.freeze({ id: "bruising", aliases: Object.freeze(["easy bruising", "bruising easily", "bruises easily"]) }),
      Object.freeze({ id: "poor-wound-healing", aliases: Object.freeze(["poor wound healing", "wounds heal slowly", "slow wound healing"]) }),
      Object.freeze({ id: "fatigue", aliases: Object.freeze(["fatigue", "tiredness", "weakness"]) }),
      Object.freeze({ id: "joint-pain", aliases: Object.freeze(["joint pain", "painful joints"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["scurvy"]),
    sourceNote: "The CXC examiner report says candidates should give symptoms rather than the disease name. Accept three distinct signs such as bleeding/swollen gums, easy bruising, poor wound healing, fatigue or joint pain.",
  }),
  "hsb-2007-mj-p2-q6-p2": Object.freeze({
    paperId: "hsb-2007-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "lungs", aliases: Object.freeze(["lungs", "lung", "the lungs"]) }),
      Object.freeze({ id: "skin", aliases: Object.freeze(["skin", "the skin"]) }),
      Object.freeze({ id: "liver", aliases: Object.freeze(["liver", "the liver"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["kidneys"]),
    sourceNote: "The prompt excludes kidneys. The CXC report accepts the lungs, skin and liver as other excretory organs; award two distinct organs.",
  }),
  "hsb-2007-mj-p2-q6-p3": Object.freeze({
    paperId: "hsb-2007-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "nitrogenous-waste", aliases: Object.freeze(["urea", "urea removal", "nitrogenous waste", "remove nitrogenous wastes"]) }),
      Object.freeze({ id: "salt-balance", aliases: Object.freeze(["excess salts", "salt balance", "mineral ion balance", "regulate salts", "regulate ions"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["glucose"]),
    sourceNote: "Beyond water balance, the kidneys remove urea/nitrogenous waste and regulate salts/ions. The CXC report notes that claiming removal of glucose was incorrect.",
  }),
  "hsb-2007-mj-p2-q13-p3": Object.freeze({
    paperId: "hsb-2007-mj-p2",
    expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "sexual-exposure", aliases: Object.freeze(["sexual intercourse", "unprotected sex", "sexual contact with infected fluids", "sex with an infected person"]) }),
      Object.freeze({ id: "blood-or-injection", aliases: Object.freeze(["infected blood transfusion", "contaminated blood", "sharing needles", "sharing injection equipment", "contaminated needles"]) }),
      Object.freeze({ id: "parent-to-child", aliases: Object.freeze(["mother to child", "parent to child", "during pregnancy", "during childbirth", "during delivery", "breastfeeding", "breast milk"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["mosquito bites"]),
    sourceNote: "The CXC report lists valid HIV transmission routes and explicitly rejects mosquitoes and shared utensils. Accept distinct sexual-fluid, infected-blood/injection, and parent-to-child routes; do not reinforce stigmatizing misconceptions.",
  }),
  "hsb-2005-mj-p2-q6-p3": Object.freeze({
    paperId: "hsb-2005-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "fat-emulsification", aliases: Object.freeze(["emulsifies fats", "emulsifies fat", "breaks fat into droplets", "breaks fats into small droplets"]) }),
      Object.freeze({ id: "neutralizes-acid", aliases: Object.freeze(["neutralizes stomach acid", "neutralises stomach acid", "neutralizes acidic chyme", "makes the chyme alkaline", "makes the small intestine alkaline"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["digests fats"]),
    sourceNote: "Bile emulsifies fats and helps neutralise acidic chyme in the duodenum; it contains no digestive enzymes and does not chemically digest fat. The CXC June 2005 report notes this misconception.",
  }),
  "hsb-2005-mj-p2-q9-p1": Object.freeze({
    paperId: "hsb-2005-mj-p2",
    expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "alcohol", aliases: Object.freeze(["alcohol", "ethanol", "ethyl alcohol"]) }),
      Object.freeze({ id: "nicotine", aliases: Object.freeze(["nicotine", "tobacco", "cigarettes"]) }),
      Object.freeze({ id: "cannabis", aliases: Object.freeze(["cannabis", "marijuana", "marihuana", "ganja", "ganga"]) }),
      Object.freeze({ id: "cocaine", aliases: Object.freeze(["cocaine", "coke"]) }),
      Object.freeze({ id: "heroin", aliases: Object.freeze(["heroin"]) }),
      Object.freeze({ id: "opioids", aliases: Object.freeze(["opioids", "opium", "morphine"]) }),
      Object.freeze({ id: "inhalants", aliases: Object.freeze(["inhalants", "glue", "solvents"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["water"]),
    sourceNote: "CXC's June 2005 report accepted commonly abused drugs and specified the scientific terms marijuana, cocaine and nicotine while recognizing common street names. Award three distinct substances; do not stigmatize people who use them.",
  }),
  "hsb-2005-mj-p2-q10-p4": Object.freeze({
    paperId: "hsb-2005-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "vehicle-emissions", aliases: Object.freeze(["vehicle exhaust", "motor vehicle emissions", "car exhaust", "traffic emissions"]) }),
      Object.freeze({ id: "industrial-emissions", aliases: Object.freeze(["industrial emissions", "factory smoke", "factory emissions", "industrial smoke"]) }),
      Object.freeze({ id: "power-generation", aliases: Object.freeze(["power station emissions", "power plant emissions", "burning fossil fuels for electricity"]) }),
      Object.freeze({ id: "open-burning", aliases: Object.freeze(["open burning", "burning garbage", "forest fires", "wildfires"]) }),
      Object.freeze({ id: "household-fuels", aliases: Object.freeze(["wood burning indoors", "cooking with solid fuels", "household fuel burning"]) }),
      Object.freeze({ id: "construction-dust", aliases: Object.freeze(["construction dust", "road dust"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["photosynthesis"]),
    sourceNote: "The question asks for emission sources, not pollutants such as carbon dioxide or sulfur dioxide. Accept two distinct source categories, including transport, industry, power generation, burning or dust.",
  }),
  "hsb-2007-mj-p2-q2-p2": Object.freeze({
    paperId: "hsb-2007-mj-p2",
    expectedCount: 4,
    accepted: Object.freeze([
      Object.freeze({ id: "support", aliases: Object.freeze(["support", "supports the body", "provides support"]) }),
      Object.freeze({ id: "protection", aliases: Object.freeze(["protection", "protects internal organs", "protects vital organs"]) }),
      Object.freeze({ id: "movement", aliases: Object.freeze(["movement", "allows movement", "provides attachment for muscles for movement"]) }),
      Object.freeze({ id: "blood-cell-production", aliases: Object.freeze(["blood cell production", "makes blood cells", "produces blood cells", "haematopoiesis", "hematopoiesis"]) }),
      Object.freeze({ id: "mineral-storage", aliases: Object.freeze(["mineral storage", "stores calcium", "stores phosphorus", "stores minerals"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["digestion"]),
    sourceNote: "Accept four distinct skeleton functions: support, protection, movement/leverage, blood-cell production in marrow, or mineral storage. This is the intended syllabus-level list.",
  }),
  "hsb-2007-mj-p2-q4-p4": Object.freeze({
    paperId: "hsb-2007-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "drowning", aliases: Object.freeze(["drowning", "near drowning", "partial drowning"]) }),
      Object.freeze({ id: "airway-obstruction", aliases: Object.freeze(["airway obstruction", "choking", "blocked airway"]) }),
      Object.freeze({ id: "electric-shock", aliases: Object.freeze(["electric shock", "electrocution"]) }),
      Object.freeze({ id: "poisoning-or-overdose", aliases: Object.freeze(["poisoning", "drug overdose", "overdose"]) }),
      Object.freeze({ id: "cardiac-arrest", aliases: Object.freeze(["cardiac arrest", "heart stops"]) }),
      Object.freeze({ id: "severe-injury", aliases: Object.freeze(["severe injury", "head injury", "brain injury"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["high altitude", "smoking"]),
    sourceNote: "The CXC May/June 2007 report distinguishes events that can stop breathing movements (for example partial drowning or electric shock) from high altitude or smoking, which are not themselves breathing-arrest events.",
  }),
  "hsb-2007-mj-p2-q14-p1": Object.freeze({
    paperId: "hsb-2007-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "boiling", aliases: Object.freeze(["boil water", "boiling water", "boiling drinking water"]) }),
      Object.freeze({ id: "chlorination", aliases: Object.freeze(["chlorination", "chlorinating water", "chlorine tablets", "measured bleach", "disinfect with chlorine"]) }),
      Object.freeze({ id: "filtration", aliases: Object.freeze(["filtration", "filter water", "filtering drinking water", "water filter"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["freezing water"]),
    sourceNote: "CXC's report accepts boiling, a small measured amount of bleach, and filtering for household water purification; avoid unsafe bleach dosing and store treated water safely.",
  }),
  "hsb-2007-mj-p2-q14-p2": Object.freeze({
    paperId: "hsb-2007-mj-p2",
    expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "sewage-disposal", aliases: Object.freeze(["sewage disposal", "sewage discharge", "dumping sewage", "discharging sewage into water"]) }),
      Object.freeze({ id: "garbage-disposal", aliases: Object.freeze(["garbage disposal in water", "dumping garbage into water", "littering waterways", "solid waste dumped in water"]) }),
      Object.freeze({ id: "agricultural-runoff", aliases: Object.freeze(["fertilizer runoff", "fertiliser runoff", "pesticide runoff", "agricultural runoff", "farm chemicals washing into water"]) }),
      Object.freeze({ id: "industrial-pollution", aliases: Object.freeze(["industrial pollution", "industrial effluent", "chemical discharge from factories"]) }),
      Object.freeze({ id: "oil-spill", aliases: Object.freeze(["oil spill", "oil spills", "oil leaked into water"]) }),
      Object.freeze({ id: "thermal-pollution", aliases: Object.freeze(["thermal pollution", "hot water discharge from power plants", "heated water from power stations"]) }),
      Object.freeze({ id: "water-wastage", aliases: Object.freeze(["water wastage", "wasting water", "overuse of water"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["boiling water"]),
    sourceNote: "The CXC report accepts water wastage, sewage/garbage disposal, fertilizer/pesticide runoff, oil spills, industrial/nuclear pollution and thermal discharge. List three distinct human activities, not purification methods.",
  }),
  "hsb-2010-mj-p2-q10-p1": Object.freeze({
    paperId: "hsb-2010-mj-p2",
    expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "air-pollution", aliases: Object.freeze(["air pollution", "air pollution type"]) }),
      Object.freeze({ id: "water-pollution", aliases: Object.freeze(["water pollution", "marine pollution", "freshwater pollution"]) }),
      Object.freeze({ id: "land-pollution", aliases: Object.freeze(["land pollution", "soil pollution"]) }),
      Object.freeze({ id: "noise-pollution", aliases: Object.freeze(["noise pollution", "sound pollution"]) }),
      Object.freeze({ id: "light-pollution", aliases: Object.freeze(["light pollution"]) }),
      Object.freeze({ id: "thermal-pollution", aliases: Object.freeze(["thermal pollution", "heat pollution"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["photosynthesis"]),
    sourceNote: "The source asks for pollution categories, and the SPARK-authored key accepts air, water, land/soil, noise, light and thermal pollution. The June 2010 CXC report confirms candidates were expected to list types of pollution.",
  }),
  "hsb-2010-mj-p2-q10-p3": Object.freeze({
    paperId: "hsb-2010-mj-p2",
    expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "detergent-phosphates", aliases: Object.freeze(["phosphates in detergents", "phosphate detergents add nutrients", "detergents add phosphates", "phosphate-containing detergents", "detergents release phosphates"]) }),
      Object.freeze({ id: "sewage-nutrients", aliases: Object.freeze(["nutrients from decomposing sewage", "sewage adds nutrients", "sewage releases nutrients", "nutrients in sewage", "organic matter in sewage decomposes to release nutrients"]) }),
      Object.freeze({ id: "agricultural-fertilizer-runoff", aliases: Object.freeze(["fertilizer runoff", "fertiliser runoff", "fertilizers from agriculture", "fertilisers from agriculture", "fertilizer washes into waterways", "fertiliser washes into waterways", "manure runoff carries nutrients"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["oxygen depletion"]),
    sourceNote: "The June 2010 CXC report states that phosphate in detergents, nutrients released as sewage decomposes and agricultural fertilizers lead to plant growth in water; resulting oxygen depletion is a later effect, not the nutrient source.",
  }),
  "hsb-2010-mj-p2-q10-p4": Object.freeze({
    paperId: "hsb-2010-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "cholera", aliases: Object.freeze(["cholera"]) }),
      Object.freeze({ id: "typhoid", aliases: Object.freeze(["typhoid", "enteric fever"]) }),
      Object.freeze({ id: "hepatitis-a", aliases: Object.freeze(["hepatitis a", "infectious hepatitis"]) }),
      Object.freeze({ id: "gastroenteritis", aliases: Object.freeze(["gastroenteritis", "infectious gastroenteritis"]) }),
      Object.freeze({ id: "dysentery", aliases: Object.freeze(["dysentery", "bacillary dysentery", "amoebic dysentery"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["influenza", "asthma"]),
    sourceNote: "The source asks for diseases associated with untreated sewage contact; the CXC June 2010 report confirms candidates were expected to name diseases. The authored key accepts established faecal-contamination illnesses such as cholera, typhoid, hepatitis A, gastroenteritis and dysentery.",
  }),
  "hsb-2010-mj-p2-q1-p1": Object.freeze({
    paperId: "hsb-2010-mj-p2",
    expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "nutrition", aliases: Object.freeze(["nutrition"]) }),
      Object.freeze({ id: "respiration", aliases: Object.freeze(["respiration", "cellular respiration"]) }),
      Object.freeze({ id: "movement", aliases: Object.freeze(["movement", "locomotion"]) }),
      Object.freeze({ id: "sensitivity", aliases: Object.freeze(["sensitivity", "response to stimuli", "irritability"]) }),
      Object.freeze({ id: "excretion", aliases: Object.freeze(["excretion"]) }),
      Object.freeze({ id: "reproduction", aliases: Object.freeze(["reproduction"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["growth", "breathing", "digestion", "nutrients"]),
    sourceNote: "The June 2010 CXC report confirms candidates were asked to list life processes and notes that 'respiration' is the scientific term, not 'breathing'. Growth is explicitly excluded by the question.",
  }),
  "hsb-2010-mj-p2-q6-p1": Object.freeze({
    paperId: "hsb-2010-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "pepsin", aliases: Object.freeze(["pepsin"]) }),
      Object.freeze({ id: "gastric-lipase", aliases: Object.freeze(["gastric lipase", "stomach lipase"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["salivary amylase", "pancreatic amylase"]),
    sourceNote: "The June 2010 CXC report confirms pepsin as a stomach enzyme and distinguishes salivary/pancreatic amylase from stomach enzymes. The SPARK-authored guide accepts pepsin and gastric lipase.",
  }),
  "hsb-2010-mj-p2-q11-p3": Object.freeze({
    paperId: "hsb-2010-mj-p2",
    expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "slowed-central-nervous-system", aliases: Object.freeze(["slows the central nervous system", "slows central nervous system activity", "slows nerve impulses", "slows the passage of nerve impulses"]) }),
      Object.freeze({ id: "impaired-reaction-time", aliases: Object.freeze(["slow reaction time", "slower reaction time", "delayed reaction time", "impaired reaction time", "slows reaction time"]) }),
      Object.freeze({ id: "impaired-coordination", aliases: Object.freeze(["poor coordination", "impaired coordination", "poor muscle coordination", "impaired muscle coordination"]) }),
      Object.freeze({ id: "slurred-speech", aliases: Object.freeze(["slurred speech", "speech becomes slurred"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["stimulates the central nervous system"]),
    sourceNote: "The June 2010 CXC report states that alcohol slows nerve-impulse transmission, causing slow reaction times, poor muscle coordination and slurred speech. Credit distinct effects only, to the three-mark ceiling.",
  }),
  "hsb-2008-jan-p2-q1-p1": Object.freeze({
    paperId: "hsb-2008-jan-p2",
    expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "nutrition", aliases: Object.freeze(["nutrition"]) }),
      Object.freeze({ id: "respiration", aliases: Object.freeze(["respiration", "cellular respiration"]) }),
      Object.freeze({ id: "movement", aliases: Object.freeze(["movement", "locomotion"]) }),
      Object.freeze({ id: "sensitivity", aliases: Object.freeze(["sensitivity", "response to stimuli", "irritability"]) }),
      Object.freeze({ id: "excretion", aliases: Object.freeze(["excretion"]) }),
      Object.freeze({ id: "reproduction", aliases: Object.freeze(["reproduction"]) }),
      Object.freeze({ id: "growth", aliases: Object.freeze(["growth"]) }),
      Object.freeze({ id: "cellular-organization", aliases: Object.freeze(["cellular organization", "cell organization"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["breathing"]),
    sourceNote: "The January 2008 CXC report confirms the expected characteristics of living things and specifically distinguishes respiration (a cellular chemical process) from breathing (a mechanical process).",
  }),
  "hsb-2008-jan-p2-q4-p6": Object.freeze({
    paperId: "hsb-2008-jan-p2",
    expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "protein", aliases: Object.freeze(["protein", "proteins"]) }),
      Object.freeze({ id: "fat", aliases: Object.freeze(["fat", "fats", "lipid", "lipids"]) }),
      Object.freeze({ id: "minerals", aliases: Object.freeze(["minerals", "mineral salts"]) }),
      Object.freeze({ id: "water", aliases: Object.freeze(["water"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["carbohydrates", "vitamins", "bread"]),
    sourceNote: "The prompt excludes carbohydrates and vitamins. The SPARK-authored key accepts protein, fats and minerals; water is also an essential nutrient. The January 2008 CXC report notes candidates often substituted foods or food groups for nutrients.",
  }),
  "hsb-2008-jan-p2-q6-p2": Object.freeze({
    paperId: "hsb-2008-jan-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "boiling", aliases: Object.freeze(["boiling", "boil the water", "boiling water"]) }),
      Object.freeze({ id: "chlorination", aliases: Object.freeze(["chlorination", "chlorine tablets", "chlorine treatment", "disinfect with chlorine"]) }),
      Object.freeze({ id: "filtration-and-disinfection", aliases: Object.freeze(["filter and boil", "filter then boil", "filter and chlorinate", "filter then disinfect", "filtration and disinfection"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["microscopic observation", "chemical test for bacteria"]),
    sourceNote: "The January 2008 CXC report says candidates generally knew two home water-purification methods. The SPARK-authored key accepts boiling, chlorination, or filtering followed by disinfection; filtration alone may not make water microbiologically safe.",
  }),
  "hsb-2008-jan-p2-q10-p2": Object.freeze({
    paperId: "hsb-2008-jan-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "sexual-transmission", aliases: Object.freeze(["sexual intercourse with an infected person", "unprotected sex", "sexual transmission", "sex with an infected person"]) }),
      Object.freeze({ id: "blood-transmission", aliases: Object.freeze(["infected blood", "sharing needles", "shared injecting equipment", "contaminated blood transfusion", "blood transmission"]) }),
      Object.freeze({ id: "parent-to-child", aliases: Object.freeze(["mother to child", "parent to child", "during pregnancy", "during birth", "during delivery", "through breastfeeding", "breast milk transmission"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["casual contact", "sharing utensils", "mosquito bites"]),
    sourceNote: "The January 2008 CXC report confirms candidates were asked for two routes of HIV transmission. Distinct accepted routes are sexual, blood-borne, and parent-to-child transmission; ordinary casual contact does not transmit HIV.",
  }),
  "hsb-2008-jan-p2-q2-p4": Object.freeze({
    paperId: "hsb-2008-jan-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "maternal-blood-pressure", aliases: Object.freeze(["mother's blood pressure is too high for fetal blood vessels", "maternal blood pressure could damage fetal vessels", "high maternal pressure can harm the fetus's blood vessels"]) }),
      Object.freeze({ id: "maternal-waste-protection", aliases: Object.freeze(["waste in the mother's blood could harm the fetus", "maternal waste products may harm the fetus", "mother's blood may contain wastes harmful to the fetus"]) }),
      Object.freeze({ id: "blood-group-incompatibility", aliases: Object.freeze(["incompatible blood groups", "prevent blood group incompatibility", "avoid an immune reaction between maternal and fetal blood"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["the circulations must mix directly", "the fetus needs the mother's blood pressure"]),
    sourceNote: "The January 2008 CXC report specifies the expected points: maternal blood pressure could damage fetal vessels, and wastes in maternal blood could harm the fetus. It also notes candidates who incorrectly wrote about the umbilical cord instead.",
  }),
  "hsb-2008-jan-p2-q9-p2": Object.freeze({
    paperId: "hsb-2008-jan-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "sewage", aliases: Object.freeze(["sewage", "untreated sewage", "sewage discharge"]) }),
      Object.freeze({ id: "agricultural-runoff", aliases: Object.freeze(["fertilizer runoff", "fertiliser runoff", "pesticide runoff", "agricultural runoff"]) }),
      Object.freeze({ id: "oil", aliases: Object.freeze(["oil spill", "oil spills", "oil leak"]) }),
      Object.freeze({ id: "industrial-chemicals", aliases: Object.freeze(["industrial chemicals", "factory effluent", "industrial waste"]) }),
      Object.freeze({ id: "plastic-and-solid-waste", aliases: Object.freeze(["plastic waste", "plastics", "litter", "solid waste dumped in water"]) }),
      Object.freeze({ id: "sediment", aliases: Object.freeze(["sediment runoff", "soil erosion into water", "siltation"]) }),
      Object.freeze({ id: "heat", aliases: Object.freeze(["thermal pollution", "heated water discharge"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["clean rainwater", "photosynthesis"]),
    sourceNote: "The January 2008 CXC report confirms the prompt expects two water-pollution causes. The SPARK-authored key accepts distinct, established sources such as sewage, agricultural runoff, oil, industrial waste, plastics, sediment and heat.",
  }),
  "hsb-2008-jan-p2-q9-p6": Object.freeze({
    paperId: "hsb-2008-jan-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "fossil-fuel-burning", aliases: Object.freeze(["burning fossil fuels", "burning coal", "burning oil", "burning petrol", "burning gasoline", "vehicle emissions", "power station emissions"]) }),
      Object.freeze({ id: "deforestation", aliases: Object.freeze(["deforestation", "cutting down forests", "clearing forests", "burning forests", "land clearing"]) }),
      Object.freeze({ id: "cement-production", aliases: Object.freeze(["cement production", "cement manufacture"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["photosynthesis", "planting trees"]),
    sourceNote: "The January 2008 CXC report confirms candidates were asked for human activities that raise atmospheric carbon dioxide. The SPARK-authored key accepts fossil-fuel combustion, deforestation/land clearing and cement manufacture.",
  }),
  "hsb-2008-jan-p2-q9-p5": Object.freeze({
    paperId: "hsb-2008-jan-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "vehicle-maintenance", aliases: Object.freeze(["maintain vehicles", "regular vehicle inspection", "repair exhaust leaks", "improve vehicle quality", "maintain car engines and exhaust systems"]) }),
      Object.freeze({ id: "avoid-open-burning", aliases: Object.freeze(["reduce open burning of plastics", "do not burn plastics and rubber openly", "stop open burning", "avoid burning waste outdoors"]) }),
      Object.freeze({ id: "safe-appliance-use", aliases: Object.freeze(["maintain fuel appliances", "service fuel-burning appliances", "do not use charcoal indoors", "never run generators indoors"]) }),
      Object.freeze({ id: "co-alarm", aliases: Object.freeze(["install a carbon monoxide alarm", "install a co alarm", "use a carbon monoxide detector"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["run a generator indoors", "burn charcoal indoors"]),
    sourceNote: "The January 2008 CXC report accepts reducing open burning of plastics/rubber and improving vehicles on public roads. The SPARK-authored key also accepts maintained appliances and approved CO alarms as current prevention measures; fuel-burning appliances must never be used indoors without proper ventilation.",
  }),
  "hsb-2009-mj-p2-q4-p2": Object.freeze({
    paperId: "hsb-2009-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "condom", aliases: Object.freeze(["condom", "male condom", "female condom"]) }),
      Object.freeze({ id: "intrauterine-device", aliases: Object.freeze(["iud", "intrauterine device", "intra uterine device"]) }),
      Object.freeze({ id: "implant", aliases: Object.freeze(["contraceptive implant", "implant"]) }),
      Object.freeze({ id: "injection", aliases: Object.freeze(["contraceptive injection", "injectable contraceptive", "injection"]) }),
      Object.freeze({ id: "sterilisation", aliases: Object.freeze(["sterilisation", "sterilization", "vasectomy", "tubal ligation"]) }),
      Object.freeze({ id: "diaphragm", aliases: Object.freeze(["diaphragm"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["epsom salts", "hot guinness", "pepsi"]),
    sourceNote: "The May/June 2009 CXC report distinguishes natural from artificial contraception and specifically rejects folk remedies such as salt, Pepsi, Epsom salts and hot Guinness. Accepted artificial methods include condoms, IUDs, implants, injections, sterilisation and diaphragms.",
  }),
  "hsb-2009-mj-p2-q6-p2": Object.freeze({
    paperId: "hsb-2009-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "alcohol", aliases: Object.freeze(["alcohol", "ethanol"]) }),
      Object.freeze({ id: "tobacco", aliases: Object.freeze(["tobacco", "nicotine", "cigarettes", "cigarette smoking"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["antibiotics", "insulin"]),
    sourceNote: "The prompt asks for commonly abused legal/social drugs in the Caribbean; the SPARK-authored key accepts alcohol and tobacco/nicotine. Legal status does not mean a drug is harmless.",
  }),
  "hsb-2009-mj-p2-q10-p2": Object.freeze({
    paperId: "hsb-2009-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "support", aliases: Object.freeze(["support", "supports the body", "supports the body and gives shape"]) }),
      Object.freeze({ id: "protection", aliases: Object.freeze(["protection", "protects internal organs", "protects vital organs"]) }),
      Object.freeze({ id: "blood-cell-production", aliases: Object.freeze(["blood cell production", "produces blood cells", "makes blood cells in the bone marrow"]) }),
      Object.freeze({ id: "mineral-storage", aliases: Object.freeze(["mineral storage", "stores calcium", "stores minerals"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["digestion"]),
    sourceNote: "Accept two distinct non-locomotor functions of the skeleton: support, protection, blood-cell production in marrow or mineral storage. Movement has already been tested in the preceding locomotion item.",
  }),
  "hsb-2009-mj-p2-q3-p5": Object.freeze({
    paperId: "hsb-2009-mj-p2",
    expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "transport", aliases: Object.freeze(["transports nutrients", "transports substances", "transports wastes", "transport of nutrients and wastes"]) }),
      Object.freeze({ id: "temperature-regulation", aliases: Object.freeze(["regulates body temperature", "controls body temperature", "temperature regulation"]) }),
      Object.freeze({ id: "solvent-and-reactions", aliases: Object.freeze(["acts as a solvent", "solvent for chemical reactions", "medium for metabolic reactions", "allows chemical reactions to occur"]) }),
      Object.freeze({ id: "lubrication", aliases: Object.freeze(["lubricates joints", "lubricates tissues", "lubrication of joints"]) }),
      Object.freeze({ id: "waste-removal", aliases: Object.freeze(["removes waste in urine", "excretion of waste", "helps remove wastes from the body"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["water provides energy", "water provides nutrients"]),
    sourceNote: "The May/June 2009 CXC report notes students confused water's functions with providing energy or nutrients. The SPARK-authored key accepts three distinct roles such as transport, temperature regulation, solvent/reaction medium, lubrication and waste removal.",
  }),
  "hsb-2009-mj-p2-q10-p3": Object.freeze({
    paperId: "hsb-2009-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "obtain-resources", aliases: Object.freeze(["find food", "find water", "obtain food and water", "reach resources"]) }),
      Object.freeze({ id: "escape-danger", aliases: Object.freeze(["escape danger", "avoid predators", "move away from danger"]) }),
      Object.freeze({ id: "reach-shelter", aliases: Object.freeze(["find shelter", "reach shelter", "move to a safer place"]) }),
      Object.freeze({ id: "social-and-care", aliases: Object.freeze(["care for offspring", "reach family members", "interact with other people"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["digestion", "photosynthesis"]),
    sourceNote: "Locomotion is movement from place to place. The SPARK-authored key accepts distinct practical reasons such as finding food/water, reaching shelter or escaping danger.",
  }),
  "hsb-2009-mj-p2-q10-p7": Object.freeze({
    paperId: "hsb-2009-mj-p2",
    expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "pain", aliases: Object.freeze(["pain", "pain when walking", "joint pain", "pain as bones rub together"]) }),
      Object.freeze({ id: "stiffness", aliases: Object.freeze(["stiffness", "stiff joints"]) }),
      Object.freeze({ id: "difficulty-moving", aliases: Object.freeze(["difficulty walking", "difficulty moving the joint", "harder to walk", "reduced joint movement"]) }),
      Object.freeze({ id: "reduced-smooth-movement", aliases: Object.freeze(["less smooth movement", "reduced smooth movement", "bones rub together"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["bones break", "bones become stronger"]),
    sourceNote: "The May/June 2009 CXC report says thin cartilage can cause pain as bones rub and make walking or joint movement difficult; it explicitly rejects the misconception that cartilage wear makes bones break.",
  }),
  "hsb-2021-mj-p2-q5-p1": Object.freeze({
    paperId: "hsb-2021-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "ribs", aliases: Object.freeze(["ribs", "rib bones", "rib cage"]) }),
      Object.freeze({ id: "sternum", aliases: Object.freeze(["sternum", "breastbone"]) }),
      Object.freeze({ id: "thoracic-vertebrae", aliases: Object.freeze(["thoracic vertebrae", "thoracic vertebra", "chest vertebrae"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["femur"]),
    sourceNote: "The chest region includes the ribs and sternum; thoracic vertebrae are also in the chest region. Credit two distinct bones.",
  }),
  "hsb-2021-mj-p2-q5-p2": Object.freeze({
    paperId: "hsb-2021-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "support", aliases: Object.freeze(["support", "supports the body", "body support"]) }),
      Object.freeze({ id: "protection", aliases: Object.freeze(["protection", "protects organs", "protect internal organs"]) }),
      Object.freeze({ id: "blood-cell-production", aliases: Object.freeze(["blood cell production", "produces blood cells", "makes blood cells in bone marrow"]) }),
      Object.freeze({ id: "mineral-storage", aliases: Object.freeze(["mineral storage", "stores minerals", "stores calcium and phosphate"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["locomotion"]),
    sourceNote: "The item excludes movement. Accept two distinct other skeletal functions: support, organ protection, blood-cell production, or mineral storage.",
  }),
  "hsb-2021-mj-p2-q2-p5": Object.freeze({
    paperId: "hsb-2021-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "bacteria", aliases: Object.freeze(["bacteria", "bacterium"]) }),
      Object.freeze({ id: "fungi", aliases: Object.freeze(["fungi", "fungus", "fungal organisms"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["human beings"]),
    sourceNote: "Bacteria and fungi are the two decomposer groups identified for the decaying snake. Award one mark for each distinct group.",
  }),
  "hsb-2020-mj-p2-q5-p2": Object.freeze({
    paperId: "hsb-2020-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "kidneys", aliases: Object.freeze(["kidneys", "kidney"]) }),
      Object.freeze({ id: "lungs", aliases: Object.freeze(["lungs", "lung"]) }),
      Object.freeze({ id: "skin", aliases: Object.freeze(["skin"]) }),
      Object.freeze({ id: "liver", aliases: Object.freeze(["liver"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["heart"]),
    sourceNote: "The key accepts kidneys and lungs as major excretory organs; skin and liver are also valid organs involved in waste removal. Credit two distinct organs.",
  }),
  "hsb-2020-mj-p2-q5-p3": Object.freeze({
    paperId: "hsb-2020-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "urea", aliases: Object.freeze(["urea"]) }),
      Object.freeze({ id: "carbon-dioxide", aliases: Object.freeze(["carbon dioxide", "co2"]) }),
      Object.freeze({ id: "water", aliases: Object.freeze(["water", "water vapour", "water vapor"]) }),
      Object.freeze({ id: "excess-salts", aliases: Object.freeze(["excess salts", "salts", "mineral salts"]) }),
      Object.freeze({ id: "bile-pigments", aliases: Object.freeze(["bile pigments", "bilirubin"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["oxygen"]),
    sourceNote: "Accept two distinct excretory products such as urea, carbon dioxide, water, excess salts or bile pigments.",
  }),
  "hsb-2020-jan-p2-q1-p3": Object.freeze({
    paperId: "hsb-2020-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "organism-count-decreases", aliases: Object.freeze(["number of organisms decreases", "fewer organisms", "organism numbers decrease", "organisms decrease in number"]) }),
      Object.freeze({ id: "available-energy-decreases", aliases: Object.freeze(["available energy decreases", "energy decreases", "less energy is available", "energy becomes less available"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["energy increases"]),
    sourceNote: "The source pyramid shows both organism numbers and available energy decreasing toward the top. It labels counts and energy rather than measured biomass.",
  }),
  "hsb-2023-jan-p2-q1-p7": Object.freeze({
    paperId: "hsb-2023-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "solar", aliases: Object.freeze(["solar", "solar energy", "solar power"]) }),
      Object.freeze({ id: "wind", aliases: Object.freeze(["wind", "wind energy", "wind power"]) }),
      Object.freeze({ id: "hydroelectric", aliases: Object.freeze(["hydroelectric", "hydroelectricity", "hydro power", "hydropower"]) }),
      Object.freeze({ id: "geothermal", aliases: Object.freeze(["geothermal", "geothermal energy"]) }),
      Object.freeze({ id: "sustainable-biomass", aliases: Object.freeze(["sustainable biomass", "biomass from renewable sources"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["petroleum"]),
    sourceNote: "Accept two distinct renewable energy sources such as solar, wind, hydroelectric, geothermal or sustainably sourced biomass.",
  }),
  "hsb-2023-jan-p2-q3-p3": Object.freeze({
    paperId: "hsb-2023-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "respiratory-harm", aliases: Object.freeze(["respiratory irritation", "breathing problems", "asthma", "respiratory disease", "lung disease"]) }),
      Object.freeze({ id: "cardiovascular-harm", aliases: Object.freeze(["cardiovascular disease", "heart disease", "heart problems"]) }),
      Object.freeze({ id: "reduced-visibility", aliases: Object.freeze(["reduced visibility", "poor visibility", "smog reduces visibility"]) }),
      Object.freeze({ id: "plant-damage", aliases: Object.freeze(["plant damage", "damages plants", "reduced plant growth"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["acid rain"]),
    sourceNote: "The prompt excludes acid rain. Credit two other distinct effects, such as respiratory or cardiovascular harm, reduced visibility, or plant damage.",
  }),
  "hsb-2024-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2024-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "rice", aliases: Object.freeze(["rice"]) }),
      Object.freeze({ id: "bread", aliases: Object.freeze(["bread"]) }),
      Object.freeze({ id: "yam", aliases: Object.freeze(["yam", "yams"]) }),
      Object.freeze({ id: "cornmeal", aliases: Object.freeze(["cornmeal", "maize meal"]) }),
      Object.freeze({ id: "cereal", aliases: Object.freeze(["cereal", "breakfast cereal"]) }),
      Object.freeze({ id: "white-potato", aliases: Object.freeze(["potato", "white potato", "irish potato"]) }),
      Object.freeze({ id: "pasta", aliases: Object.freeze(["pasta", "macaroni", "spaghetti"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["chicken"]),
    sourceNote: "The question excludes sweet potato and cassava. Accept two other starch-rich foods such as rice, bread, yam, cornmeal, cereal, potato or pasta.",
  }),
  "hsb-2024-mj-p2-q5-p1": Object.freeze({
    paperId: "hsb-2024-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "sewage", aliases: Object.freeze(["sewage", "untreated sewage", "wastewater discharge"]) }),
      Object.freeze({ id: "agricultural-runoff", aliases: Object.freeze(["agricultural runoff", "farm runoff", "fertilizer runoff", "pesticide runoff"]) }),
      Object.freeze({ id: "industrial-discharge", aliases: Object.freeze(["industrial waste", "industrial discharge", "chemical discharge from factories"]) }),
      Object.freeze({ id: "oil", aliases: Object.freeze(["oil", "oil spill", "oil spills"]) }),
      Object.freeze({ id: "litter", aliases: Object.freeze(["litter", "plastic litter", "solid waste"]) }),
      Object.freeze({ id: "detergent", aliases: Object.freeze(["detergent", "detergents", "household chemicals"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["solar energy"]),
    sourceNote: "Accept two distinct sources that can contaminate water, including sewage, farm runoff, industrial discharge, oil, litter or detergent.",
  }),
  "hsb-2024-mj-p2-q5-p6": Object.freeze({
    paperId: "hsb-2024-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "cleaner-transport", aliases: Object.freeze(["cleaner public transport", "use cleaner buses", "electric public transport", "improve public transit"]) }),
      Object.freeze({ id: "vehicle-emission-control", aliases: Object.freeze(["enforce vehicle emissions", "vehicle emission testing", "reduce vehicle emissions", "maintain vehicles to reduce emissions"]) }),
      Object.freeze({ id: "reduce-open-burning", aliases: Object.freeze(["reduce open burning", "stop burning rubbish", "ban open burning"]) }),
      Object.freeze({ id: "clean-energy", aliases: Object.freeze(["use clean energy", "renewable energy", "replace fossil fuels with clean energy"]) }),
      Object.freeze({ id: "industrial-controls", aliases: Object.freeze(["control industrial emissions", "install industrial pollution controls", "enforce factory emission standards"]) }),
      Object.freeze({ id: "green-buffers", aliases: Object.freeze(["plant green buffers", "plant trees", "create green belts"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["increase open burning"]),
    sourceNote: "Accept three distinct feasible measures that reduce the city's pollution, such as cleaner transport, vehicle-emission control, less open burning, clean energy, industrial controls or green buffers.",
  }),
  "hsb-2023-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2023-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "urinary-difficulty", aliases: Object.freeze(["difficulty urinating", "difficulty passing urine", "weak urine flow", "weak stream"]) }),
      Object.freeze({ id: "urinary-frequency", aliases: Object.freeze(["frequent urination", "increased urinary frequency", "urinating more often"]) }),
      Object.freeze({ id: "blood", aliases: Object.freeze(["blood in urine", "blood in semen"]) }),
      Object.freeze({ id: "erectile-difficulty", aliases: Object.freeze(["erectile dysfunction", "difficulty getting an erection"]) }),
      Object.freeze({ id: "persistent-pain", aliases: Object.freeze(["persistent pelvic pain", "persistent back pain", "bone pain"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["improved urine flow"]),
    sourceNote: "Accept three distinct possible prostate-cancer signs. Symptoms vary, and their absence does not rule out disease.",
  }),
  "hsb-2023-mj-p2-q1-p3": Object.freeze({
    paperId: "hsb-2023-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "increasing-age", aliases: Object.freeze(["increasing age", "older age", "being older"]) }),
      Object.freeze({ id: "family-history", aliases: Object.freeze(["family history", "family history of prostate cancer", "inherited risk"]) }),
      Object.freeze({ id: "african-ancestry", aliases: Object.freeze(["african ancestry", "being of african descent", "african heritage"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["childhood vaccination"]),
    sourceNote: "The source key accepts increasing age, family history and African ancestry as risk factors. These increase risk but do not determine an individual's outcome.",
  }),
  "hsb-2023-jan-p2-q1-p2": Object.freeze({
    paperId: "hsb-2023-jan-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "fossil-fuel-combustion", aliases: Object.freeze(["burning fossil fuels", "burning coal", "burning oil", "burning petrol", "vehicle fuel combustion"]) }),
      Object.freeze({ id: "deforestation", aliases: Object.freeze(["deforestation", "cutting down trees", "burning forests", "clearing forest land"]) }),
      Object.freeze({ id: "livestock-and-rice", aliases: Object.freeze(["livestock farming", "cattle farming", "rice farming", "methane from livestock"]) }),
      Object.freeze({ id: "fertilizer-use", aliases: Object.freeze(["fertilizer use", "nitrogen fertilizer use", "fertiliser use"]) }),
      Object.freeze({ id: "landfill-emissions", aliases: Object.freeze(["landfill emissions", "methane from landfills", "decomposing waste in landfills"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["planting trees"]),
    sourceNote: "Accept three distinct human practices that increase greenhouse gases, including fossil-fuel combustion, deforestation, livestock/rice production, fertilizer use or landfill emissions.",
  }),
  "hsb-2023-jan-p2-q3-p2": Object.freeze({
    paperId: "hsb-2023-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "vehicle-emissions", aliases: Object.freeze(["vehicle exhaust", "car exhaust", "motor vehicle emissions", "traffic emissions"]) }),
      Object.freeze({ id: "open-burning", aliases: Object.freeze(["open burning", "burning rubbish", "bush fires", "agricultural burning"]) }),
      Object.freeze({ id: "power-generation", aliases: Object.freeze(["power plants", "electricity generation", "burning fuel for electricity"]) }),
      Object.freeze({ id: "construction-dust", aliases: Object.freeze(["construction dust", "dust from construction", "road dust"]) }),
      Object.freeze({ id: "household-fuel", aliases: Object.freeze(["household fuel", "cooking with wood", "cooking with charcoal", "cooking with kerosene"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["photosynthesis"]),
    sourceNote: "The prompt excludes factory exhaust. Credit two other distinct air-pollution sources, such as vehicles, open burning, power generation, dust or household fuels.",
  }),
  "hsb-2023-jan-p2-q3-p6": Object.freeze({
    paperId: "hsb-2023-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "fertilizer-management", aliases: Object.freeze(["apply fertilizer carefully", "reduce fertilizer use", "avoid excess fertilizer", "use fertilizer in recommended amounts"]) }),
      Object.freeze({ id: "buffer-strips", aliases: Object.freeze(["vegetated buffer strips", "plant buffer strips", "keep vegetation beside waterways"]) }),
      Object.freeze({ id: "sewage-treatment", aliases: Object.freeze(["treat sewage", "sewage treatment", "prevent untreated sewage entering water"]) }),
      Object.freeze({ id: "animal-waste-management", aliases: Object.freeze(["manage animal waste", "keep manure out of waterways", "control livestock runoff"]) }),
      Object.freeze({ id: "phosphate-detergents", aliases: Object.freeze(["use phosphate-free detergent", "reduce phosphate in detergents", "phosphate-free detergents"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["add more fertilizer"]),
    sourceNote: "Eutrophication prevention reduces nitrogen or phosphorus entering water. Credit two distinct actions such as careful fertilizer use, buffer strips, sewage treatment, manure control or phosphate-free detergents.",
  }),
  "hsb-2022-mj-p2-q4-p6": Object.freeze({
    paperId: "hsb-2022-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "nicotine-dependence", aliases: Object.freeze(["nicotine dependence", "nicotine addiction", "addiction to nicotine"]) }),
      Object.freeze({ id: "airway-irritation", aliases: Object.freeze(["airway irritation", "lung irritation", "irritation of the lungs"]) }),
      Object.freeze({ id: "cough", aliases: Object.freeze(["persistent cough", "coughing", "respiratory cough"]) }),
      Object.freeze({ id: "cardiovascular-harm", aliases: Object.freeze(["cardiovascular effects", "heart effects", "increased heart rate", "heart and blood vessel harm"]) }),
      Object.freeze({ id: "aerosol-exposure", aliases: Object.freeze(["harmful aerosol exposure", "exposure to harmful chemicals in aerosol", "exposure to metals in aerosol"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["improved lung function"]),
    sourceNote: "Credit two distinct possible adverse effects of vaping. Do not assume that every vape product contains nicotine or that every user experiences the same harm.",
  }),
  "hsb-2021-mj-p2-q6-p2": Object.freeze({
    paperId: "hsb-2021-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "environmental-adaptation", aliases: Object.freeze(["helps populations adapt to environmental change", "some individuals may survive environmental change", "increases chance of survival when environment changes"]) }),
      Object.freeze({ id: "natural-selection", aliases: Object.freeze(["provides variation for natural selection", "natural selection acts on genetic variation"]) }),
      Object.freeze({ id: "evolution", aliases: Object.freeze(["supports evolution", "enables evolution of populations", "allows populations to evolve"]) }),
      Object.freeze({ id: "population-survival", aliases: Object.freeze(["increases population survival", "helps the species survive", "reduces risk of extinction"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["makes all organisms identical"]),
    sourceNote: "Accept two distinct reasons genetic variation benefits organisms or populations, including adaptation, natural selection or long-term evolution.",
  }),
  "hsb-2021-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2021-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "implant", aliases: Object.freeze(["implant", "contraceptive implant"]) }),
      Object.freeze({ id: "iud", aliases: Object.freeze(["iud", "intrauterine device", "coil"]) }),
      Object.freeze({ id: "injection", aliases: Object.freeze(["contraceptive injection", "birth control injection", "injection"]) }),
      Object.freeze({ id: "pill", aliases: Object.freeze(["contraceptive pill", "birth control pill", "pill used correctly"]) }),
      Object.freeze({ id: "condom", aliases: Object.freeze(["condom", "male condom", "female condom"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["unprotected intercourse"]),
    sourceNote: "Accept two distinct reliable birth-control methods named in the SPARK-authored guidance, such as an implant, IUD, injection, correctly used pill or condom. No method is perfect in every use situation.",
  }),
  "hsb-2021-jan-p2-q6-p5": Object.freeze({
    paperId: "hsb-2021-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "primary-treatment", aliases: Object.freeze(["primary treatment", "primary sewage treatment", "screening and sedimentation"]) }),
      Object.freeze({ id: "secondary-treatment", aliases: Object.freeze(["secondary treatment", "secondary biological treatment", "biological sewage treatment using microorganisms"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["open dumping"]),
    sourceNote: "The source asks for the two main sewage-treatment stages: primary physical removal of solids and secondary biological treatment. Tertiary disinfection may be used in some systems but is not one of the two requested stages.",
  }),
  "hsb-2023-mj-p2-q3-p1": Object.freeze({
    paperId: "hsb-2023-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "oxygen", aliases: Object.freeze(["oxygen", "oxygen gas"]) }),
      Object.freeze({ id: "carbon-dioxide", aliases: Object.freeze(["carbon dioxide", "co2"]) }),
      Object.freeze({ id: "nutrients", aliases: Object.freeze(["nutrients", "digested food", "food nutrients"]) }),
      Object.freeze({ id: "hormones", aliases: Object.freeze(["hormones", "chemical hormones"]) }),
      Object.freeze({ id: "wastes", aliases: Object.freeze(["waste products", "wastes", "urea"]) }),
      Object.freeze({ id: "heat", aliases: Object.freeze(["heat", "heat energy"]) }),
      Object.freeze({ id: "immune-components", aliases: Object.freeze(["antibodies", "immune cells", "white blood cells"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["bones"]),
    sourceNote: "Blood transports substances such as oxygen, carbon dioxide, nutrients, hormones, wastes, heat and immune components. Give three distinct transported substances.",
  }),
  "hsb-2023-jan-p2-q1-p5": Object.freeze({
    paperId: "hsb-2023-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "crop-loss", aliases: Object.freeze(["floods destroy crops", "crop loss", "crops are destroyed", "loss of food crops"]) }),
      Object.freeze({ id: "livestock-loss", aliases: Object.freeze(["livestock deaths", "loss of livestock", "farm animals may drown"]) }),
      Object.freeze({ id: "supply-disruption", aliases: Object.freeze(["roads are damaged", "food transport is disrupted", "markets are inaccessible", "food supply is interrupted"]) }),
      Object.freeze({ id: "contamination", aliases: Object.freeze(["food is contaminated", "water contamination affects food", "contaminated food and water"]) }),
      Object.freeze({ id: "price-increase", aliases: Object.freeze(["food prices rise", "food becomes more expensive", "higher food prices"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["floods increase crop production"]),
    sourceNote: "Credit two distinct ways flooding can reduce food availability, access, use or stability, such as crop/livestock loss, disrupted supply, contamination or higher prices.",
  }),
  "hsb-2022-mj-p2-q3-p8": Object.freeze({
    paperId: "hsb-2022-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "missed-doses", aliases: Object.freeze(["missed pills", "missed doses", "not taking the pill every day", "inconsistent pill use"]) }),
      Object.freeze({ id: "gastrointestinal-illness", aliases: Object.freeze(["vomiting", "diarrhoea", "diarrhea", "vomiting or diarrhoea", "vomiting or diarrhea"]) }),
      Object.freeze({ id: "medicine-interaction", aliases: Object.freeze(["interacting medicines", "drug interactions", "some medicines reduce pill effectiveness"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["taking the pill consistently"]),
    sourceNote: "The source asks why typical effectiveness may be lower than expected. Accept two distinct factors such as missed doses, vomiting/diarrhoea affecting absorption, or an interacting medicine.",
  }),
  "hsb-2022-jan-p2-q5-p3": Object.freeze({
    paperId: "hsb-2022-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "sterilization", aliases: Object.freeze(["sterilization", "sterilisation", "sterilize", "sterilise"]) }),
      Object.freeze({ id: "disinfection", aliases: Object.freeze(["disinfection", "disinfectants", "disinfect"]) }),
      Object.freeze({ id: "antisepsis", aliases: Object.freeze(["antisepsis", "antiseptic"]) }),
      Object.freeze({ id: "refrigeration", aliases: Object.freeze(["refrigeration", "keep cold"]) }),
      Object.freeze({ id: "pasteurization", aliases: Object.freeze(["pasteurization", "pasteurisation", "pasteurize", "pasteurise"]) }),
      Object.freeze({ id: "antimicrobial-medicine", aliases: Object.freeze(["antimicrobial medicine", "antibiotics for bacterial infections", "antifungal medicine for fungal infection"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["antibiotics cure viruses"]),
    sourceNote: "Accept two distinct appropriate ways to control microbial growth, such as sterilization, disinfection, antisepsis, refrigeration, pasteurization or suitable antimicrobial treatment for a diagnosed infection.",
  }),
  "hsb-2020-mj-p2-q6-p2": Object.freeze({
    paperId: "hsb-2020-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "nitrogen-oxides", aliases: Object.freeze(["nitrogen oxides", "nitrogen dioxide", "nitrogen monoxide", "nox"]) }),
      Object.freeze({ id: "sulphur-dioxide", aliases: Object.freeze(["sulphur dioxide", "sulfur dioxide", "so2"]) }),
      Object.freeze({ id: "carbon-monoxide", aliases: Object.freeze(["carbon monoxide", "co"]) }),
      Object.freeze({ id: "particulate-matter", aliases: Object.freeze(["particulate matter", "particulates", "soot", "pm2 5", "pm10"]) }),
      Object.freeze({ id: "ground-level-ozone", aliases: Object.freeze(["ground level ozone", "tropospheric ozone", "ozone"]) }),
      Object.freeze({ id: "volatile-organic-compounds", aliases: Object.freeze(["volatile organic compounds", "vocs"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["oxygen"]),
    sourceNote: "The question excludes carbon dioxide. Accept two other air pollutants, including nitrogen oxides, sulphur dioxide, carbon monoxide, particulate matter, ground-level ozone or VOCs.",
  }),
  "hsb-2020-mj-p2-q6-p3": Object.freeze({
    paperId: "hsb-2020-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "transport", aliases: Object.freeze(["vehicles", "vehicle exhaust", "road traffic", "motor vehicles"]) }),
      Object.freeze({ id: "power-generation", aliases: Object.freeze(["power plants", "electricity generation", "power stations"]) }),
      Object.freeze({ id: "industry", aliases: Object.freeze(["industry", "industrial emissions", "factories"]) }),
      Object.freeze({ id: "open-burning", aliases: Object.freeze(["open burning", "burning rubbish", "bush fires", "wildfires"]) }),
      Object.freeze({ id: "construction-dust", aliases: Object.freeze(["construction dust", "building sites", "road dust"]) }),
      Object.freeze({ id: "household-fuel", aliases: Object.freeze(["household fuel", "cooking with wood", "cooking with charcoal", "kerosene stoves"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["photosynthesis"]),
    sourceNote: "Accept two distinct sources of air pollutants, such as transport, power generation, industry, open burning, dust or household fuel combustion.",
  }),
  "hsb-2020-jan-p2-q2-p3": Object.freeze({
    paperId: "hsb-2020-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "posture-and-joint-support", aliases: Object.freeze(["supports posture", "maintains good posture", "supports joints", "stabilizes joints", "stabilises joints"]) }),
      Object.freeze({ id: "strength-and-function", aliases: Object.freeze(["increases strength", "improves strength", "improves physical function", "helps perform daily activities"]) }),
      Object.freeze({ id: "injury-risk-reduction", aliases: Object.freeze(["reduces injury risk", "helps prevent injury", "protects against injury"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["causes muscle weakness"]),
    sourceNote: "Accept two distinct benefits of well-toned muscles, such as postural/joint support, strength and function, or reduced injury risk.",
  }),
  "hsb-2024-jan-p2-q2-p2": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "intestinal-glucose-cotransport", aliases: Object.freeze(["glucose absorption in the small intestine", "sodium glucose cotransport in the small intestine", "active absorption of glucose from the small intestine"]) }),
      Object.freeze({ id: "renal-tubule-reabsorption", aliases: Object.freeze(["glucose reabsorption in kidney tubules", "amino acid reabsorption in kidney tubules", "reabsorption of glucose in the nephron", "active reabsorption in kidney tubules"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["oxygen diffusion into the lungs"]),
    sourceNote: "The source asks for two examples in the human body. Credit glucose uptake by sodium-glucose co-transport in the small intestine and active reabsorption of glucose or amino acids in kidney tubules.",
  }),
  "hsb-2024-jan-p2-q1-p8": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "physical-inactivity", aliases: Object.freeze(["physical inactivity", "lack of exercise", "sedentary lifestyle"]) }),
      Object.freeze({ id: "high-sodium-diet", aliases: Object.freeze(["high sodium diet", "too much salt", "high salt intake"]) }),
      Object.freeze({ id: "unbalanced-diet", aliases: Object.freeze(["unbalanced diet", "unhealthy diet", "diet high in saturated fat and sugar"]) }),
      Object.freeze({ id: "tobacco-use", aliases: Object.freeze(["smoking", "tobacco use", "tobacco smoking"]) }),
      Object.freeze({ id: "alcohol-use", aliases: Object.freeze(["excessive alcohol", "heavy alcohol use", "alcohol misuse"]) }),
      Object.freeze({ id: "family-history", aliases: Object.freeze(["family history", "genetic predisposition"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["age"]),
    sourceNote: "The question excludes age and gender. Accept two distinct recognized risk factors shared by diabetes and hypertension, such as inactivity, high-sodium/unbalanced diet, tobacco, excess alcohol or family history.",
  }),
  "hsb-2024-jan-p2-q1-p7": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "deaths-increase-with-age", aliases: Object.freeze(["deaths increase with age", "deaths rise in older age groups", "older age groups have more deaths"]) }),
      Object.freeze({ id: "diabetes-higher-than-hypertension", aliases: Object.freeze(["diabetes deaths are higher than hypertension deaths", "more deaths from diabetes than hypertension", "diabetes has more deaths in each age group"]) }),
      Object.freeze({ id: "highest-age-band", aliases: Object.freeze(["deaths are highest at ages 55 to 64", "highest deaths occur in the 55 to 64 age group", "55 to 64 has the most deaths"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["deaths decrease steadily with age"]),
    sourceNote: "The graph shows deaths rising across age bands for both diseases, and higher counts for diabetes than hypertension at corresponding ages. Accept two distinct trends other than male/female comparisons.",
  }),
  "hsb-2022-jan-p2-q5-p6": Object.freeze({
    paperId: "hsb-2022-jan-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "remove-standing-water", aliases: Object.freeze(["empty water containers", "remove standing water", "drain containers", "tip out stagnant water"]) }),
      Object.freeze({ id: "cover-water-containers", aliases: Object.freeze(["cover water containers", "cover water tanks", "keep water storage covered"]) }),
      Object.freeze({ id: "clear-drains", aliases: Object.freeze(["clear clogged drains", "unblock drains", "remove debris from drains"]) }),
      Object.freeze({ id: "secure-rubbish", aliases: Object.freeze(["cover rubbish", "cover garbage", "dispose of rubbish properly", "remove food waste"]) }),
      Object.freeze({ id: "cover-bins", aliases: Object.freeze(["keep bins covered", "cover garbage bins", "secure rubbish bins"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["leave standing water uncovered"]),
    sourceNote: "Credit three distinct actions that reduce mosquito or housefly breeding sites after heavy rain, such as emptying/covering containers, clearing drains and securing rubbish or food waste.",
  }),
  "hsb-2021-jan-p2-q5-p5": Object.freeze({
    paperId: "hsb-2021-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "reduce-vitamin-a-deficiency", aliases: Object.freeze(["reduce vitamin a deficiency", "prevent vitamin a deficiency", "reduce night blindness caused by vitamin a deficiency"]) }),
      Object.freeze({ id: "improve-nutritional-value", aliases: Object.freeze(["improve nutritional value", "increase vitamin a in staple food", "make staple foods richer in vitamin a"]) }),
      Object.freeze({ id: "improve-food-availability", aliases: Object.freeze(["improve food availability", "provide vitamin a through widely eaten crops", "reach more people with vitamin a"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["reduce vitamin a in food"]),
    sourceNote: "Accept two distinct potential advantages of biofortifying food with vitamin A, such as reducing deficiency and improving the nutrient content of commonly eaten crops.",
  }),
  "hsb-2021-jan-p2-q5-p6": Object.freeze({
    paperId: "hsb-2021-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "pest-resistance", aliases: Object.freeze(["pest resistance", "resistance to insect pests", "resistance to crop pests"]) }),
      Object.freeze({ id: "disease-resistance", aliases: Object.freeze(["disease resistance", "resistance to plant diseases"]) }),
      Object.freeze({ id: "drought-tolerance", aliases: Object.freeze(["drought tolerance", "drought resistant crops", "tolerance to drought"]) }),
      Object.freeze({ id: "improved-nutrients", aliases: Object.freeze(["improved nutrient content", "higher nutritional value", "improved food quality"]) }),
      Object.freeze({ id: "longer-storage", aliases: Object.freeze(["longer shelf life", "improved storage life", "slower spoilage"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["reduced crop yield by design"]),
    sourceNote: "Accept two distinct applications of genetic engineering that can improve food production, such as pest/disease resistance, drought tolerance, improved nutrient content or longer storage life.",
  }),
  "hsb-2020-jan-p2-q1-p6": Object.freeze({
    paperId: "hsb-2020-jan-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "soya-beans", aliases: Object.freeze(["soya beans", "soybeans", "soy beans", "soya"]) }),
      Object.freeze({ id: "lower-cost", aliases: Object.freeze(["costs less", "cheaper", "lower cost", "less expensive", "0 08 per 100 grams"]) }),
      Object.freeze({ id: "higher-protein", aliases: Object.freeze(["more protein", "higher protein", "greater protein content"]) }),
      Object.freeze({ id: "higher-calcium", aliases: Object.freeze(["more calcium", "higher calcium", "greater calcium content"]) }),
      Object.freeze({ id: "higher-magnesium", aliases: Object.freeze(["more magnesium", "higher magnesium", "greater magnesium content"]) }),
      Object.freeze({ id: "higher-iron", aliases: Object.freeze(["more iron", "higher iron", "greater iron content"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["beef costs less than soya beans"]),
    sourceNote: "The historical chart intends soya beans: they cost less and show more protein/minerals per 100 g. The printed nutrient percentages have an unclear basis, so this is an answer to the source chart, not a current nutrition reference.",
  }),
  "hsb-2020-mj-p2-q1-p4": Object.freeze({
    paperId: "hsb-2020-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "smoking", aliases: Object.freeze(["smoking", "tobacco use"]) }),
      Object.freeze({ id: "physical-inactivity", aliases: Object.freeze(["physical inactivity", "lack of exercise", "sedentary lifestyle"]) }),
      Object.freeze({ id: "hypertension", aliases: Object.freeze(["hypertension", "high blood pressure"]) }),
      Object.freeze({ id: "diabetes", aliases: Object.freeze(["diabetes", "diabetes mellitus"]) }),
      Object.freeze({ id: "age", aliases: Object.freeze(["increasing age", "older age"]) }),
      Object.freeze({ id: "family-history", aliases: Object.freeze(["family history", "genetic predisposition"]) }),
      Object.freeze({ id: "lipid-profile", aliases: Object.freeze(["high cholesterol", "abnormal blood lipids", "high ldl cholesterol"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["regular physical activity"]),
    sourceNote: "The source asks for two cardiovascular-disease risk factors other than diet. Accept two distinct risks such as smoking, inactivity, hypertension, diabetes, age, family history or an adverse lipid profile.",
  }),
  "hsb-2021-mj-p2-q3-p3": Object.freeze({
    paperId: "hsb-2021-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "increased-ventilation", aliases: Object.freeze(["breathing becomes faster", "breathing becomes deeper", "increased breathing rate", "increased ventilation", "faster and deeper breathing"]) }),
      Object.freeze({ id: "blood-ph-falls", aliases: Object.freeze(["blood ph falls", "blood becomes more acidic", "lower blood ph", "increased acidity of blood"]) }),
      Object.freeze({ id: "chemoreceptor-stimulation", aliases: Object.freeze(["chemoreceptors are stimulated", "respiratory centre is stimulated", "respiratory center is stimulated"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["breathing slows down"]),
    sourceNote: "A rise in blood CO2 stimulates ventilation and lowers blood pH; chemoreceptors signal the respiratory centre. Credit two distinct responses described in the source guidance.",
  }),
  "hsb-2023-jan-p2-q3-p5": Object.freeze({
    paperId: "hsb-2023-jan-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "fertilizer", aliases: Object.freeze(["fertilizer", "fertiliser", "fertilizer runoff", "fertiliser runoff"]) }),
      Object.freeze({ id: "manure", aliases: Object.freeze(["manure", "animal manure", "manure runoff", "animal waste runoff"]) }),
      Object.freeze({ id: "sewage", aliases: Object.freeze(["sewage", "septic discharge", "septic system leakage", "wastewater discharge"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["oil spill"]),
    sourceNote: "Visual review of Figure 5 supports fertilizer, animal manure and sewage/septic discharge as three nutrient sources that can cause eutrophication. Oil and plastics pollute water but do not directly add the nutrients asked for.",
  }),
  "hsb-2024-mj-p2-q3-p2": Object.freeze({
    paperId: "hsb-2024-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "cervical-cancer", aliases: Object.freeze(["cervical cancer", "cancer of the cervix"]) }),
      Object.freeze({ id: "hypertension", aliases: Object.freeze(["hypertension", "high blood pressure"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["malaria"]),
    sourceNote: "From the printed list, cervical cancer and hypertension are non-communicable diseases. Malaria, chlamydia and influenza are communicable.",
  }),
  "hsb-2025-jan-p2-q3-p1": Object.freeze({
    paperId: "hsb-2025-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "mutation", aliases: Object.freeze(["mutation", "mutations", "gene mutation"]) }),
      Object.freeze({ id: "crossing-over", aliases: Object.freeze(["crossing over", "crossing-over", "recombination during meiosis"]) }),
      Object.freeze({ id: "independent-assortment", aliases: Object.freeze(["independent assortment", "independent segregation of chromosomes"]) }),
      Object.freeze({ id: "random-fertilisation", aliases: Object.freeze(["random fertilisation", "random fertilization", "random fusion of gametes"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["all offspring are genetically identical"]),
    sourceNote: "Accept two distinct mechanisms of genetic variation, including mutation, crossing over, independent assortment or random fertilisation.",
  }),
  "hsb-2023-jan-p2-q4-p2": Object.freeze({
    paperId: "hsb-2023-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "x-chromosome", aliases: Object.freeze(["x chromosome", "chromosome x", "x-chromosome"]) }),
      Object.freeze({ id: "y-chromosome", aliases: Object.freeze(["y chromosome", "chromosome y", "y-chromosome"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["chromosome 21"]),
    sourceNote: "The source asks for the human sex chromosomes X and Y; it is not asking for the sex-chromosome pair XX or XY.",
  }),
  "hsb-2025-jan-p2-q6-p2": Object.freeze({
    paperId: "hsb-2025-jan-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "boiling", aliases: Object.freeze(["boiling", "boil water", "boiling water"]) }),
      Object.freeze({ id: "chlorination", aliases: Object.freeze(["chlorination", "chlorine treatment", "correctly dosed chlorine"]) }),
      Object.freeze({ id: "solar-disinfection", aliases: Object.freeze(["solar disinfection", "sodis", "solar water disinfection"]) }),
      Object.freeze({ id: "filtration-with-disinfection", aliases: Object.freeze(["filtration with disinfection", "filter then disinfect", "filter and boil", "filter and chlorinate"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["filtering alone kills all pathogens"]),
    sourceNote: "Accept three distinct suitable home-water treatments. Filtration can remove particles, but it should be followed by disinfection when microbial safety is needed.",
  }),
  "hsb-2024-jan-p2-q4-p3": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "respiratory-harm", aliases: Object.freeze(["asthma", "respiratory disease", "breathing problems", "lung disease", "respiratory irritation"]) }),
      Object.freeze({ id: "cardiovascular-harm", aliases: Object.freeze(["heart disease", "cardiovascular disease", "heart problems"]) }),
      Object.freeze({ id: "plant-damage", aliases: Object.freeze(["plant damage", "damages plants", "reduced plant growth"]) }),
      Object.freeze({ id: "visibility-reduction", aliases: Object.freeze(["reduced visibility", "poor visibility"]) }),
      Object.freeze({ id: "acid-deposition", aliases: Object.freeze(["acid rain", "acid deposition"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["improves air quality"]),
    sourceNote: "The 2024 January item permits two distinct harmful effects of air pollution, including respiratory/cardiovascular harm, plant damage, reduced visibility or acid deposition.",
  }),
  "hsb-2024-jan-p2-q4-p5": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "wastewater-regulation", aliases: Object.freeze(["enforce wastewater rules", "regulate sewage discharge", "prevent untreated sewage discharge"]) }),
      Object.freeze({ id: "ship-discharge-control", aliases: Object.freeze(["control ship discharges", "enforce rules on ships", "prevent oil dumping from ships"]) }),
      Object.freeze({ id: "sewage-treatment", aliases: Object.freeze(["improve sewage treatment", "build sewage treatment plants", "treat wastewater before release"]) }),
      Object.freeze({ id: "plastic-reduction", aliases: Object.freeze(["reduce single use plastics", "reduce plastic pollution", "ban some single use plastics"]) }),
      Object.freeze({ id: "habitat-protection", aliases: Object.freeze(["protect mangroves", "protect coral reefs", "marine protected areas"]) }),
      Object.freeze({ id: "regional-monitoring", aliases: Object.freeze(["regional monitoring", "coordinate regional monitoring", "monitor sea pollution across the region"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["dump sewage into the sea"]),
    sourceNote: "Accept three distinct practical government actions, such as enforcing discharge rules, improving sewage treatment, reducing plastic, protecting habitats or coordinating regional monitoring.",
  }),
  "hsb-2026-mj-p2-q1-p6": Object.freeze({
    paperId: "hsb-2026-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "memory-impairment", aliases: Object.freeze(["impaired short term memory", "poor short term memory", "memory problems"]) }),
      Object.freeze({ id: "concentration-difficulty", aliases: Object.freeze(["difficulty concentrating", "poor concentration", "reduced concentration"]) }),
      Object.freeze({ id: "altered-perception", aliases: Object.freeze(["altered perception", "distorted perception", "changes in perception"]) }),
      Object.freeze({ id: "anxiety", aliases: Object.freeze(["anxiety", "increased anxiety"]) }),
      Object.freeze({ id: "low-mood", aliases: Object.freeze(["low mood", "depression", "depressive symptoms"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["improved memory", "improved concentration"]),
    sourceNote: "The source asks for possible psychological effects of regular cannabis use. Credit two distinct listed effects; this does not mean they occur in every person.",
  }),
  "hsb-2026-mj-p2-q1-p7": Object.freeze({
    paperId: "hsb-2026-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "impaired-coordination", aliases: Object.freeze(["impaired coordination", "poor coordination", "loss of coordination"]) }),
      Object.freeze({ id: "slurred-speech", aliases: Object.freeze(["slurred speech", "speech becomes slurred"]) }),
      Object.freeze({ id: "nausea-vomiting", aliases: Object.freeze(["nausea", "vomiting", "nausea and vomiting"]) }),
      Object.freeze({ id: "liver-damage", aliases: Object.freeze(["liver damage", "liver disease", "cirrhosis of the liver"]) }),
      Object.freeze({ id: "raised-blood-pressure", aliases: Object.freeze(["increased blood pressure", "high blood pressure", "hypertension"]) }),
      Object.freeze({ id: "nervous-system-harm", aliases: Object.freeze(["nervous system damage", "damage to the nervous system"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["improved coordination", "improved liver function"]),
    sourceNote: "The source asks for possible physiological effects of heavy alcohol use. Credit three distinct effects; avoid treating these outcomes as inevitable.",
  }),
  "hsb-2026-mj-p2-q3-p3": Object.freeze({
    paperId: "hsb-2026-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "oil-or-chemical-disposal", aliases: Object.freeze(["pour oil into drains", "dump chemicals down drains", "dispose of chemicals in drains", "used oil enters drains"]) }),
      Object.freeze({ id: "litter-runoff", aliases: Object.freeze(["litter enters gullies", "litter washes into waterways", "dump rubbish near waterways", "garbage washes into the sea"]) }),
      Object.freeze({ id: "detergent-runoff", aliases: Object.freeze(["detergent runoff", "wash vehicles near waterways with detergent", "detergents wash into drains"]) }),
      Object.freeze({ id: "septic-leakage", aliases: Object.freeze(["leaking septic tank", "poorly maintained septic system", "sewage leakage from septic systems"]) }),
      Object.freeze({ id: "garden-chemical-runoff", aliases: Object.freeze(["fertilizer runoff", "fertiliser runoff", "pesticide runoff", "garden chemicals wash into waterways"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["properly dispose of household waste", "treat sewage before discharge"]),
    sourceNote: "Accept three distinct household activities that can introduce contaminants into waterways. Proper waste handling and treatment are protective actions, not sources of pollution.",
  }),
  "hsb-2024-jan-p2-q3-p7": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "sea-level-rise", aliases: Object.freeze(["sea level rise", "rising sea levels", "higher sea levels"]) }),
      Object.freeze({ id: "heat-extremes", aliases: Object.freeze(["more heatwaves", "more extreme heat", "increased heat extremes", "higher average temperatures"]) }),
      Object.freeze({ id: "rainfall-change", aliases: Object.freeze(["changing rainfall patterns", "more drought", "increased drought", "heavier rainfall events"]) }),
      Object.freeze({ id: "coastal-flooding", aliases: Object.freeze(["coastal flooding", "increased coastal flood risk"]) }),
      Object.freeze({ id: "coral-stress", aliases: Object.freeze(["coral bleaching", "coral reef stress", "damage to coral reefs"]) }),
      Object.freeze({ id: "species-range-shifts", aliases: Object.freeze(["shifting species ranges", "species move to new areas", "changes in species distribution"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["the earth moves farther from the sun", "the ozone layer disappears"]),
    sourceNote: "Accept three distinct established climate impacts, while recognizing that intensity and regional effects vary by scenario and location.",
  }),
  "hsb-2018-mj-p2-q4-p4": Object.freeze({
    paperId: "hsb-2018-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "watery-diarrhoea", aliases: Object.freeze(["profuse watery diarrhoea", "profuse watery diarrhea", "watery diarrhoea", "watery diarrhea"]) }),
      Object.freeze({ id: "vomiting", aliases: Object.freeze(["vomiting", "vomiting and diarrhoea", "vomiting and diarrhea"]) }),
      Object.freeze({ id: "abdominal-cramps", aliases: Object.freeze(["abdominal cramps", "stomach cramps", "stomach pain"]) }),
      Object.freeze({ id: "dehydration", aliases: Object.freeze(["dehydration", "severe dehydration"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["weight gain", "constipation"]),
    sourceNote: "Credit three distinct possible cholera symptoms shown by the source guidance; severity varies and suspected cholera needs urgent assessment.",
  }),
  "hsb-2022-jan-p2-q1-p1": Object.freeze({
    paperId: "hsb-2022-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "microbial-breakdown", aliases: Object.freeze(["both use microorganisms to break down organic matter", "both use microbes to decompose organic waste", "both use bacteria to break down sewage"]) }),
      Object.freeze({ id: "oxygen-aeration", aliases: Object.freeze(["both require oxygen", "both use aeration", "both are aerobic processes"]) }),
      Object.freeze({ id: "organic-load-reduction", aliases: Object.freeze(["both reduce organic matter in wastewater", "both reduce the organic load", "both remove organic waste from sewage"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["both rely only on chemical precipitation", "neither uses microorganisms"]),
    sourceNote: "Both biological-filter and activated-sludge sewage treatment use microorganisms, aeration/oxygen, and reduction of the organic load; the method keeps biomass in different physical forms.",
  }),
  "hsb-2022-jan-p2-q1-p2": Object.freeze({
    paperId: "hsb-2022-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "open-burning", aliases: Object.freeze(["open burning", "burning refuse in the open", "burning garbage outdoors"]) }),
      Object.freeze({ id: "waterway-dumping", aliases: Object.freeze(["dump refuse in a river", "dumping waste in gullies", "dump waste into waterways", "dump garbage in a river"]) }),
      Object.freeze({ id: "roadside-dumping", aliases: Object.freeze(["roadside dumping", "indiscriminate roadside dumping", "dumping rubbish on the roadside"]) }),
      Object.freeze({ id: "unlined-pit", aliases: Object.freeze(["use an unlined pit", "dumping waste in an unlined pit"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["separate waste for recycling", "use a sanitary landfill"]),
    sourceNote: "The source asks for improper household waste disposal methods. Credit two distinct unsafe practices; recycling and sanitary disposal are not improper methods.",
  }),
  "hsb-2022-jan-p2-q1-p3": Object.freeze({
    paperId: "hsb-2022-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "vectors", aliases: Object.freeze(["attracts disease vectors", "attracts rats and flies", "increases disease carrying pests"]) }),
      Object.freeze({ id: "soil-water-contamination", aliases: Object.freeze(["contaminates soil and water", "pollutes soil and groundwater", "contaminates water supplies"]) }),
      Object.freeze({ id: "blocked-drains", aliases: Object.freeze(["blocks drains", "blocked drains can cause flooding", "increases flooding by blocking drains"]) }),
      Object.freeze({ id: "burning-smoke", aliases: Object.freeze(["burning produces smoke", "smoke causes respiratory irritation", "air pollution can irritate the lungs"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["improves water quality", "reduces disease vectors"]),
    sourceNote: "Credit two distinct harms caused by improper household waste disposal, such as vectors, contamination, blocked drains/flooding or smoke-related irritation.",
  }),
  "hsb-2021-jan-p2-q1-p2": Object.freeze({
    paperId: "hsb-2021-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "thin-wall", aliases: Object.freeze(["very thin wall", "one cell thick", "thin alveolar wall", "thin capillary wall"]) }),
      Object.freeze({ id: "moist-surface", aliases: Object.freeze(["moist surface", "moist lining", "alveolar surface is moist"]) }),
      Object.freeze({ id: "large-surface-area", aliases: Object.freeze(["large surface area", "many alveoli provide a large surface area"]) }),
      Object.freeze({ id: "good-blood-supply", aliases: Object.freeze(["rich blood supply", "many surrounding capillaries", "dense capillary network"]) }),
      Object.freeze({ id: "steep-gradient", aliases: Object.freeze(["steep concentration gradient", "maintains a concentration gradient for diffusion"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["thick walls slow diffusion", "dry surface prevents gas exchange"]),
    sourceNote: "The alveolus and capillary walls are thin and moist; large area, close capillary supply and maintained gradients support diffusion. Credit two distinct structural features.",
  }),
  "hsb-2020-jan-p2-q5-p1": Object.freeze({
    paperId: "hsb-2020-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "cholera", aliases: Object.freeze(["cholera"]) }),
      Object.freeze({ id: "typhoid", aliases: Object.freeze(["typhoid", "typhoid fever"]) }),
      Object.freeze({ id: "dysentery", aliases: Object.freeze(["dysentery", "amoebic dysentery", "bacillary dysentery"]) }),
      Object.freeze({ id: "hepatitis-a", aliases: Object.freeze(["hepatitis a", "hepatitis a infection"]) }),
      Object.freeze({ id: "gastroenteritis", aliases: Object.freeze(["gastroenteritis", "infectious gastroenteritis"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["asthma", "malaria", "influenza"]),
    sourceNote: "Poorly sited pit latrines can contaminate water and contribute to faecal–oral diseases. Credit two distinct plausible infections; no single illness is inevitable.",
  }),
  "hsb-2019-jan-p2-q1-p8": Object.freeze({
    paperId: "hsb-2019-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "mosquito-borne", aliases: Object.freeze(["both are mosquito-borne", "both are spread by mosquitoes", "both are transmitted by mosquitoes"]) }),
      Object.freeze({ id: "fever", aliases: Object.freeze(["both can cause fever", "both may cause fever", "fever is a symptom of both"]) }),
      Object.freeze({ id: "serious-illness", aliases: Object.freeze(["both can cause serious illness", "both may have severe complications"]) }),
      Object.freeze({ id: "similar-symptoms", aliases: Object.freeze(["both can cause flu-like symptoms", "both may cause headache and fever"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["both are caused by viruses", "both are caused by plasmodium parasites"]),
    sourceNote: "Both malaria and dengue are mosquito-borne and may cause fever/serious illness, but they have different causes: Plasmodium parasites versus dengue virus.",
  }),
  "hsb-2022-mj-p2-q2-p6": Object.freeze({
    paperId: "hsb-2022-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "renewable-electricity", aliases: Object.freeze(["use renewable energy", "generate electricity from solar power", "use wind power", "use renewable electricity"]) }),
      Object.freeze({ id: "efficient-transport", aliases: Object.freeze(["use public transport", "walk or cycle instead of driving", "use fuel efficient vehicles", "reduce car use"]) }),
      Object.freeze({ id: "energy-efficiency", aliases: Object.freeze(["improve energy efficiency", "use energy efficient appliances", "conserve electricity", "reduce fossil fuel energy use"]) }),
      Object.freeze({ id: "forest-protection", aliases: Object.freeze(["protect forests", "plant trees", "reforest degraded land", "restore forest cover"]) }),
      Object.freeze({ id: "methane-reduction", aliases: Object.freeze(["reduce methane emissions", "capture landfill methane", "reduce methane from agriculture"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["increase fossil fuel use", "cut down more forests"]),
    sourceNote: "Credit three distinct practical actions that reduce greenhouse-gas emissions or increase carbon storage. Avoid implying any single action completely reverses climate change.",
  }),
  "hsb-2022-mj-p2-q3-p4": Object.freeze({
    paperId: "hsb-2022-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "one-division", aliases: Object.freeze(["one cell division", "one nuclear division", "mitosis has one division"]) }),
      Object.freeze({ id: "two-identical-daughter-cells", aliases: Object.freeze(["produces two genetically identical daughter cells", "forms two identical daughter cells", "two daughter cells are genetically identical"]) }),
      Object.freeze({ id: "chromosome-number-maintained", aliases: Object.freeze(["chromosome number stays the same", "daughter cells have the same chromosome number as the parent", "maintains the chromosome number"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["produces four daughter cells", "halves the chromosome number"]),
    sourceNote: "Credit two distinct features of mitosis: one division, two genetically identical daughter cells and maintenance of chromosome number.",
  }),
  "hsb-2018-jan-p2-q1-p2": Object.freeze({
    paperId: "hsb-2018-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "carbohydrates", aliases: Object.freeze(["carbohydrate", "carbohydrates", "starch", "sugars"]) }),
      Object.freeze({ id: "protein", aliases: Object.freeze(["protein", "proteins"]) }),
      Object.freeze({ id: "fats", aliases: Object.freeze(["fat", "fats", "lipids"]) }),
      Object.freeze({ id: "vitamins", aliases: Object.freeze(["vitamin", "vitamins"]) }),
      Object.freeze({ id: "minerals", aliases: Object.freeze(["mineral", "minerals", "iron", "calcium"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["water"]),
    sourceNote: "The source asks for two nutrients other than water. Accept two distinct nutrient classes from the standard balanced-diet framework; food names alone do not identify nutrients.",
  }),
  "hsb-2021-mj-p2-q4-p2": Object.freeze({
    paperId: "hsb-2021-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "sewage-pollution", aliases: Object.freeze(["sewage contaminates water", "discharge of untreated sewage", "sewage pollution"]) }),
      Object.freeze({ id: "agricultural-runoff", aliases: Object.freeze(["agricultural runoff", "fertilizer runoff", "fertiliser runoff", "pesticides wash into water supplies"]) }),
      Object.freeze({ id: "industrial-pollution", aliases: Object.freeze(["industrial effluent", "industrial waste pollutes water", "chemical discharge from factories"]) }),
      Object.freeze({ id: "oil-or-plastic-pollution", aliases: Object.freeze(["oil spills", "plastic litter in water", "marine debris contaminates water"]) }),
      Object.freeze({ id: "overuse", aliases: Object.freeze(["overuse of water", "withdraw too much water", "excessive water abstraction"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["treat drinking water", "protect watersheds"]),
    sourceNote: "The prompt asks for harmful human impacts on water supplies. Credit two distinct contaminating activities or unsustainable overuse; treatment and watershed protection are protective actions.",
  }),
  "hsb-2016-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2016-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "rice", aliases: Object.freeze(["rice", "cooked rice", "rice grain"]) }),
      Object.freeze({ id: "bread", aliases: Object.freeze(["bread", "wholegrain bread", "white bread"]) }),
      Object.freeze({ id: "yam", aliases: Object.freeze(["yam", "caribbean yam"]) }),
      Object.freeze({ id: "sweet-potato", aliases: Object.freeze(["sweet potato", "sweet potatoes"]) }),
      Object.freeze({ id: "corn", aliases: Object.freeze(["corn", "maize", "cornmeal"]) }),
      Object.freeze({ id: "cereal", aliases: Object.freeze(["cereal", "oats", "cereal grains"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["fish", "cooking oil"]),
    sourceNote: "Credit two distinct starch-rich foods other than potato and cassava. Do not double count alternate names for the same food.",
  }),
  "hsb-2016-mj-p2-q1-p4": Object.freeze({
    paperId: "hsb-2016-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "alkali", aliases: Object.freeze(["sodium hydroxide", "sodium hydroxide solution", "potassium hydroxide", "alkali solution"]) }),
      Object.freeze({ id: "copper-sulfate", aliases: Object.freeze(["copper sulphate", "copper sulfate", "copper(ii) sulphate", "copper(ii) sulfate"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["iodine solution", "benedict's solution"]),
    sourceNote: "The Biuret protein test uses an alkali (commonly sodium hydroxide) and copper(II) sulphate solution. Credit each reagent once; Benedict's and iodine test for other food components.",
  }),
  "hsb-2016-mj-p2-q2-p3": Object.freeze({
    paperId: "hsb-2016-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "particle-type", aliases: Object.freeze(["diffusion can involve solute or gas particles while osmosis is water only", "osmosis moves water but diffusion moves other particles", "water molecules move in osmosis while solutes diffuse"]) }),
      Object.freeze({ id: "selectively-permeable-membrane", aliases: Object.freeze(["osmosis requires a selectively permeable membrane", "osmosis crosses a selectively permeable membrane but diffusion need not", "diffusion does not require a selectively permeable membrane"]) }),
      Object.freeze({ id: "context-of-movement", aliases: Object.freeze(["osmosis is movement of water between solutions", "diffusion can occur in gases or liquids while osmosis is in a solution across a membrane"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["both processes require energy", "osmosis moves dissolved solute only"]),
    sourceNote: "The figure contrasts diffusion and osmosis. Credit two distinct differences such as particle type or the selectively permeable membrane requirement; don't award two marks for rephrasing one difference.",
  }),
  "hsb-2015-mj-p2-q1-p1": Object.freeze({
    paperId: "hsb-2015-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "transport", aliases: Object.freeze(["transports nutrients", "transports dissolved substances", "carries nutrients and wastes", "transports wastes for excretion"]) }),
      Object.freeze({ id: "temperature-regulation", aliases: Object.freeze(["regulates body temperature", "helps control body temperature", "cools the body through sweating"]) }),
      Object.freeze({ id: "lubrication", aliases: Object.freeze(["lubricates joints", "lubricates body tissues", "lubricates joints and tissues"]) }),
      Object.freeze({ id: "blood-volume", aliases: Object.freeze(["maintains blood volume", "helps maintain fluid balance", "supports blood volume and circulation"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["is the medium for body reactions"]),
    sourceNote: "The question excludes water's role as the medium for reactions. Credit two other distinct functions, such as transport, temperature regulation, lubrication or maintaining fluid/blood volume.",
  }),
  "hsb-2015-mj-p2-q3-p2": Object.freeze({
    paperId: "hsb-2015-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "carbon-dioxide", aliases: Object.freeze(["carbon dioxide", "co2"]) }),
      Object.freeze({ id: "methane", aliases: Object.freeze(["methane", "ch4"]) }),
      Object.freeze({ id: "nitrous-oxide", aliases: Object.freeze(["nitrous oxide", "n2o"]) }),
      Object.freeze({ id: "water-vapour", aliases: Object.freeze(["water vapour", "water vapor"]) }),
      Object.freeze({ id: "industrial-gases", aliases: Object.freeze(["cfc", "cfcs", "hydrofluorocarbons", "hfc gases"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["oxygen", "nitrogen gas"]),
    sourceNote: "Accept two distinct greenhouse gases. Carbon dioxide, methane, nitrous oxide, water vapour and certain industrial gases absorb outgoing infrared radiation; ordinary oxygen and nitrogen are not greenhouse gases.",
  }),
  "hsb-2013-mj-p2-q2-p1": Object.freeze({
    paperId: "hsb-2013-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "cell-wall", aliases: Object.freeze(["plant cells have a cellulose cell wall but animal cells do not", "plant cells have a cell wall and animal cells lack one", "cellulose cell wall in plant cells but not animal cells"]) }),
      Object.freeze({ id: "chloroplasts", aliases: Object.freeze(["plant cells have chloroplasts but animal cells do not", "chloroplasts are present in plant cells but absent in animal cells"]) }),
      Object.freeze({ id: "large-vacuole", aliases: Object.freeze(["plant cells usually have a large permanent vacuole", "large permanent vacuole in plant cells but not animal cells"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["animal cells have chloroplasts but plant cells do not", "plant cells lack a cell membrane"]),
    sourceNote: "Credit two distinct structural differences: plant cells typically have a cellulose cell wall, chloroplasts and a large permanent vacuole; animal cells lack the wall and chloroplasts and do not have the same large permanent vacuole.",
  }),
  "hsb-2013-mj-p2-q2-p4": Object.freeze({
    paperId: "hsb-2013-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "movement", aliases: Object.freeze(["movement", "locomotion"]) }),
      Object.freeze({ id: "sensitivity", aliases: Object.freeze(["sensitivity", "respond to stimuli", "response to stimuli"]) }),
      Object.freeze({ id: "growth", aliases: Object.freeze(["growth"]) }),
      Object.freeze({ id: "reproduction", aliases: Object.freeze(["reproduction"]) }),
      Object.freeze({ id: "excretion", aliases: Object.freeze(["excretion"]) }),
      Object.freeze({ id: "homeostasis", aliases: Object.freeze(["homeostasis", "internal regulation"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["feeding", "respiration"]),
    sourceNote: "The question excludes feeding and respiration. Credit three distinct life characteristics such as movement, sensitivity, growth, reproduction, excretion and homeostasis.",
  }),
  "hsb-2012-mj-p2-q5-p2": Object.freeze({
    paperId: "hsb-2012-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "fsh", aliases: Object.freeze(["fsh", "follicle stimulating hormone", "follicle-stimulating hormone"]) }),
      Object.freeze({ id: "lh", aliases: Object.freeze(["lh", "luteinising hormone", "luteinizing hormone"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["adrenaline", "insulin"]),
    sourceNote: "The two pituitary gonadotropins affecting testes and ovaries are FSH and LH. Accept their full names and standard abbreviation.",
  }),
  "hsb-2011-jan-p2-q1-p4": Object.freeze({
    paperId: "hsb-2011-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "cellular-structure", aliases: Object.freeze(["bacteria are cells but viruses are acellular", "bacteria have cellular structure while viruses are not cells", "bacteria are living cells while viruses are acellular particles"]) }),
      Object.freeze({ id: "reproduction", aliases: Object.freeze(["bacteria reproduce by cell division but viruses replicate only inside host cells", "bacteria can divide independently while viruses need a host cell to reproduce", "viruses reproduce only inside a living host cell but bacteria can divide on their own"]) }),
      Object.freeze({ id: "genetic-material", aliases: Object.freeze(["bacteria have dna while viruses may have dna or rna", "bacterial genetic material is dna while a virus has dna or rna"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["viruses are cells with cytoplasm", "bacteria reproduce only inside host cells"]),
    sourceNote: "Credit two distinct biological differences, such as cell structure, reproduction, or the range of viral nucleic acids. Avoid saying all viruses contain both DNA and RNA.",
  }),
  "hsb-2011-jan-p2-q3-p1": Object.freeze({
    paperId: "hsb-2011-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "transport", aliases: Object.freeze(["transports oxygen", "transports carbon dioxide", "transports nutrients", "transports hormones", "transports wastes", "transports substances around the body"]) }),
      Object.freeze({ id: "defence", aliases: Object.freeze(["defends the body against pathogens", "fights infection", "white blood cells defend against infection"]) }),
      Object.freeze({ id: "clotting", aliases: Object.freeze(["helps blood clot", "clotting prevents blood loss", "platelets help stop bleeding"]) }),
      Object.freeze({ id: "temperature", aliases: Object.freeze(["regulates body temperature", "distributes heat around the body"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["produces oxygen", "digests food in the stomach"]),
    sourceNote: "Credit two distinct functions of blood, such as transport, immune defence, clotting and heat distribution/temperature regulation.",
  }),
  "hsb-2008-jan-p2-q8-p1": Object.freeze({
    paperId: "hsb-2008-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "support", aliases: Object.freeze(["supports the body", "provides support", "gives the body shape"]) }),
      Object.freeze({ id: "protection", aliases: Object.freeze(["protects internal organs", "protection of organs", "the skull protects the brain and ribs protect the heart and lungs"]) }),
      Object.freeze({ id: "movement", aliases: Object.freeze(["enables movement with muscles", "muscles pull on bones to cause movement", "provides levers for movement"]) }),
      Object.freeze({ id: "mineral-storage", aliases: Object.freeze(["stores calcium and phosphorus", "stores minerals", "mineral storage"]) }),
      Object.freeze({ id: "blood-cell-production", aliases: Object.freeze(["bone marrow produces blood cells", "produces blood cells", "blood cell formation in marrow"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["produces digestive enzymes", "exchanges gases in the lungs"]),
    sourceNote: "Credit two distinct functions of bones, including support, protection, movement, mineral storage or blood-cell production in bone marrow.",
  }),
  "hsb-2014-jan-p2-q4-p2": Object.freeze({
    paperId: "hsb-2014-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "reuse", aliases: Object.freeze(["reuse containers", "reuse materials", "reuse items instead of throwing them away"]) }),
      Object.freeze({ id: "recycling", aliases: Object.freeze(["recycle paper", "recycle glass", "recycle metals", "recycle plastics", "recycling"]) }),
      Object.freeze({ id: "composting", aliases: Object.freeze(["compost organic waste", "compost food scraps", "composting biodegradable waste"]) }),
      Object.freeze({ id: "less-packaging", aliases: Object.freeze(["choose products with less packaging", "buy items with less packaging", "avoid excess packaging"]) }),
      Object.freeze({ id: "repair", aliases: Object.freeze(["repair broken items", "repair goods instead of discarding them"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["burn all household refuse", "dump garbage in a gully"]),
    sourceNote: "Credit two distinct ways to reduce the volume of refuse after it has been produced, such as reuse, recycling, composting, repair or choosing less packaging.",
  }),
  "hsb-2011-mj-p2-q3-p8": Object.freeze({
    paperId: "hsb-2011-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "fluid-return", aliases: Object.freeze(["returns excess tissue fluid to the blood", "drains excess tissue fluid", "returns lymph to the bloodstream"]) }),
      Object.freeze({ id: "fat-absorption", aliases: Object.freeze(["absorbs fats from the small intestine", "transports absorbed fats", "absorbs dietary fats into lymph"]) }),
      Object.freeze({ id: "immune-defence", aliases: Object.freeze(["helps defend against infection", "transports lymphocytes", "filters pathogens in lymph nodes", "immune defence"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["produces red blood cells in the lungs", "pumps blood around the body"]),
    sourceNote: "Credit two distinct lymphatic-system functions: return of excess tissue fluid, absorption/transport of intestinal fats, or immune defence.",
  }),
  "hsb-2011-jan-p2-q10-p1": Object.freeze({
    paperId: "hsb-2011-jan-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "cell-membrane", aliases: Object.freeze(["cell membrane", "plasma membrane"]) }),
      Object.freeze({ id: "cytoplasm", aliases: Object.freeze(["cytoplasm"]) }),
      Object.freeze({ id: "nucleus", aliases: Object.freeze(["nucleus", "nuclei"]) }),
      Object.freeze({ id: "mitochondrion", aliases: Object.freeze(["mitochondrion", "mitochondria"]) }),
      Object.freeze({ id: "ribosomes", aliases: Object.freeze(["ribosome", "ribosomes"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["cell wall", "chloroplast"]),
    sourceNote: "Credit three distinct structures present in both typical plant and animal cells. Cell walls and chloroplasts are plant-cell structures and are not shared.",
  }),
  "hsb-2008-mj-p2-q3-p2": Object.freeze({
    paperId: "hsb-2008-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "conscious-control", aliases: Object.freeze(["reflex actions are involuntary while voluntary actions are consciously controlled", "a voluntary action is deliberate but a reflex is automatic", "reflexes are automatic and voluntary actions involve conscious choice"]) }),
      Object.freeze({ id: "speed", aliases: Object.freeze(["reflex actions are rapid while voluntary actions may take longer", "reflexes are faster than voluntary responses"]) }),
      Object.freeze({ id: "pathway", aliases: Object.freeze(["a reflex uses a reflex arc while a voluntary action is initiated by the cerebrum", "reflex actions use a spinal pathway while voluntary actions involve the cerebrum"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["reflex actions are always consciously controlled", "voluntary actions never involve the brain"]),
    sourceNote: "Credit two distinct differences. Reflexes are typically rapid/automatic, while voluntary actions involve conscious choice; do not imply reflexes never involve brain pathways.",
  }),
  "hsb-2007-jan-p2-q11-p1": Object.freeze({
    paperId: "hsb-2007-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "proteins", aliases: Object.freeze(["used to make amino acids and proteins", "nitrogen is part of amino acids and proteins", "protein synthesis"]) }),
      Object.freeze({ id: "nucleic-acids", aliases: Object.freeze(["used to make dna", "used to make rna", "nitrogen is part of dna and rna", "nucleic acids"]) }),
      Object.freeze({ id: "atp-chlorophyll", aliases: Object.freeze(["nitrogen is present in atp", "nitrogen is present in chlorophyll", "used to make chlorophyll or atp"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["used as the main energy source", "nitrogen gas is breathed directly into cells for energy"]),
    sourceNote: "Nitrogen is a component of amino acids/proteins and nucleic acids, and is present in molecules such as ATP and chlorophyll. Credit two distinct biological uses.",
  }),
  "hsb-2006-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2006-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "biological-catalyst", aliases: Object.freeze(["biological catalyst", "catalyst made by living cells", "speeds up chemical reactions in living organisms"]) }),
      Object.freeze({ id: "specificity", aliases: Object.freeze(["substrate specific", "specific to a substrate", "each enzyme acts on a particular substrate"]) }),
      Object.freeze({ id: "conditions", aliases: Object.freeze(["activity depends on temperature and ph", "has an optimum temperature and ph", "temperature and ph affect enzyme activity"]) }),
      Object.freeze({ id: "not-consumed", aliases: Object.freeze(["not used up in the reaction", "can be reused after the reaction", "remains unchanged after catalysis"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["enzymes are used up during every reaction", "all enzymes act on every substrate"]),
    sourceNote: "Credit three distinct enzyme characteristics, including catalytic action, substrate specificity, sensitivity to temperature/pH or not being consumed in a reaction.",
  }),
  "hsb-2005-mj-p2-q13-p2": Object.freeze({
    paperId: "hsb-2005-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "division-count", aliases: Object.freeze(["mitosis has one division while meiosis has two", "one division in mitosis and two divisions in meiosis"]) }),
      Object.freeze({ id: "daughter-cells", aliases: Object.freeze(["mitosis produces two cells while meiosis produces four", "two daughter cells from mitosis and four from meiosis"]) }),
      Object.freeze({ id: "chromosome-number", aliases: Object.freeze(["mitosis maintains chromosome number while meiosis halves it", "mitosis keeps the diploid number and meiosis makes haploid cells"]) }),
      Object.freeze({ id: "genetic-variation", aliases: Object.freeze(["mitosis produces genetically similar cells while meiosis produces variation", "meiosis produces genetically varied cells but mitosis usually produces identical cells"]) }),
      Object.freeze({ id: "role", aliases: Object.freeze(["mitosis is for growth and repair while meiosis forms gametes", "mitosis makes body cells and meiosis forms sex cells"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["mitosis produces four haploid gametes", "meiosis produces two identical diploid cells"]),
    sourceNote: "Credit two distinct differences between mitosis and meiosis, such as divisions, daughter-cell number, chromosome number, genetic variation or role.",
  }),
  "hsb-2023-mj-p2-q1-p4": Object.freeze({
    paperId: "hsb-2023-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "risk-cannot-be-reduced", aliases: Object.freeze(["does not believe prostate cancer risk can be reduced", "believes there is nothing one can do to reduce the risk", "thinks prostate cancer cannot be prevented"]) }),
      Object.freeze({ id: "testing-embarrassing", aliases: Object.freeze(["finds testing embarrassing", "is embarrassed to be tested", "prostate cancer testing is embarrassing"]) }),
      Object.freeze({ id: "cancer-not-treatable", aliases: Object.freeze(["believes prostate cancer cannot be treated", "thinks prostate cancer is not treatable", "believes treatment is ineffective"]) }),
      Object.freeze({ id: "only-older-men", aliases: Object.freeze(["believes only elderly men get prostate cancer", "thinks prostate cancer affects only old men", "does not think younger men can get prostate cancer"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["prostate cancer is caused by testing"]),
    sourceNote: "The listed reasons reflect beliefs reported in Table 1, not causes proven by the survey. Accept only distinct responses matching the printed table; do not present respondents' beliefs as established facts.",
  }),
  "hsb-2023-mj-p2-q1-p5": Object.freeze({
    paperId: "hsb-2023-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "grief", aliases: Object.freeze(["grief", "family may grieve", "emotional distress", "sadness and grief"]) }),
      Object.freeze({ id: "loss-parental-support", aliases: Object.freeze(["loss of a father's support", "loss of parental guidance", "sons lose their father's guidance", "loss of emotional support from their father"]) }),
      Object.freeze({ id: "reduced-income", aliases: Object.freeze(["loss of income", "reduced household income", "family loses the father's earnings", "less money to support the household"]) }),
      Object.freeze({ id: "caregiving-disruption", aliases: Object.freeze(["family responsibilities may increase", "another person may need to take over caregiving", "education or daily routines may be disrupted", "sons may need to take on extra responsibilities"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["the family will have no emotional effects"]),
    sourceNote: "Credit three distinct plausible effects on this family. Grief/emotional distress are one point category; do not count synonymous wording twice or infer a guaranteed financial outcome.",
  }),
  "hsb-2023-mj-p2-q2-p6": Object.freeze({
    paperId: "hsb-2023-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "discontinuous-variation", aliases: Object.freeze(["discontinuous variation", "discrete variation", "discontinuous"]) }),
      Object.freeze({ id: "blood-group", aliases: Object.freeze(["blood group", "blood groups", "abo blood group", "abo blood groups"]) }),
      Object.freeze({ id: "biological-sex", aliases: Object.freeze(["biological sex", "sex categories", "sex"])}),
    ]),
    confirmedIncorrect: Object.freeze(["continuous variation"]),
    sourceNote: "The dog-spot categories illustrate discontinuous variation. For the two human examples, this key accepts blood groups and biological sex as categorical examples; other examples remain for review rather than treating simplified single-gene traits as settled science.",
  }),
  "hsb-2023-mj-p2-q4-p5": Object.freeze({
    paperId: "hsb-2023-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "anorexia-nervosa", aliases: Object.freeze(["anorexia nervosa", "anorexia"]) }),
      Object.freeze({ id: "intense-fear-of-weight-gain", aliases: Object.freeze(["intense fear of gaining weight", "fear of weight gain", "fear of becoming fat"]) }),
      Object.freeze({ id: "distorted-body-image", aliases: Object.freeze(["distorted body image", "believes they are overweight despite being underweight", "incorrect perception of body size"]) }),
      Object.freeze({ id: "physical-or-social-effect", aliases: Object.freeze(["fatigue", "feeling cold", "social withdrawal", "dizziness", "difficulty concentrating"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["obesity nervosa"]),
    sourceNote: "The paper vignette suggests anorexia nervosa; the two additional marks are for distinct signs beyond the already stated restricted eating and weight loss. This is an examination response, not a diagnosis of a real person; unfamiliar or clinically nuanced signs remain for review.",
  }),
  "hsb-2024-jan-p2-q6-p5": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "diabetes", aliases: Object.freeze(["diabetes", "diabetes mellitus", "type 1 diabetes", "type 2 diabetes"]) }),
      Object.freeze({ id: "cardiovascular-disease", aliases: Object.freeze(["cardiovascular disease", "heart disease", "coronary heart disease", "hypertension", "high blood pressure"]) }),
      Object.freeze({ id: "chronic-lung-disease", aliases: Object.freeze(["chronic lung disease", "chronic respiratory disease", "copd", "asthma"]) }),
      Object.freeze({ id: "chronic-kidney-disease", aliases: Object.freeze(["chronic kidney disease", "kidney disease", "chronic renal disease"]) }),
      Object.freeze({ id: "cancer", aliases: Object.freeze(["cancer", "malignant disease"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["common cold", "influenza"]),
    sourceNote: "Accept two distinct non-communicable conditions associated with increased risk of severe COVID-19. This is a risk association; it does not mean that a person with an NCD will die if infected.",
  }),
  "hsb-2025-jan-p2-q3-p3": Object.freeze({
    paperId: "hsb-2025-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "height", aliases: Object.freeze(["height", "heights", "variation in height", "different heights"]) }),
      Object.freeze({ id: "skin-shade", aliases: Object.freeze(["skin shade", "skin tone", "skin colour", "skin color", "variation in skin shade", "different skin tones"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["blood group", "eye colour"]),
    sourceNote: "The digitized Figure 4 visibly supports height and skin shade as continuous characteristics. Other responses remain provisional because students must use what can actually be seen in the small source photograph.",
  }),
  "hsb-2022-jan-p2-q1-p8": Object.freeze({
    paperId: "hsb-2022-jan-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "reuse-or-repair", aliases: Object.freeze(["reuse goods", "reuse items", "repair and reuse goods", "repair items instead of discarding them"]) }),
      Object.freeze({ id: "recycling", aliases: Object.freeze(["recycle", "recycling", "separate materials for recycling", "recycle paper glass metal or plastic"]) }),
      Object.freeze({ id: "compost-organic-waste", aliases: Object.freeze(["compost organic waste", "compost food scraps", "compost biodegradable waste"]) }),
      Object.freeze({ id: "reduce-packaging", aliases: Object.freeze(["reduce packaging", "avoid excess packaging", "buy products with less packaging"]) }),
      Object.freeze({ id: "waste-separation", aliases: Object.freeze(["separate waste", "sort waste at source", "separate recyclable and organic waste"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["send all waste to the landfill"]),
    sourceNote: "Credit three distinct feasible ways to reduce landfill waste. The same action expressed twice counts once; unlisted practical methods remain for review.",
  }),
  "hsb-2019-jan-p2-q6-p2": Object.freeze({
    paperId: "hsb-2019-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "open-defecation", aliases: Object.freeze(["open defecation", "defecating in the open", "defecating in bushes"]) }),
      Object.freeze({ id: "direct-discharge", aliases: Object.freeze(["discharge raw sewage into a river", "dispose sewage into a drain", "release untreated sewage into the sea", "direct discharge of untreated sewage"]) }),
      Object.freeze({ id: "unsafe-pit-latrine", aliases: Object.freeze(["poorly constructed pit latrine", "inadequately sited pit latrine", "pit latrine too close to a well", "leaking pit latrine contaminating water"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["properly maintained septic tank", "sewage treatment plant"]),
    sourceNote: "Credit two distinct unsafe household sewage-disposal methods. Safe, well-maintained containment or treatment is not an unsafe method; responses outside the listed examples remain for review.",
  }),
  "hsb-2016-mj-p2-q5-p2": Object.freeze({
    paperId: "hsb-2016-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "fever", aliases: Object.freeze(["fever", "high fever", "raised temperature"]) }),
      Object.freeze({ id: "chills", aliases: Object.freeze(["chills", "shivering", "rigors"]) }),
      Object.freeze({ id: "sweating", aliases: Object.freeze(["sweating", "sweats", "profuse sweating"]) }),
      Object.freeze({ id: "nausea", aliases: Object.freeze(["nausea", "feeling sick", "vomiting"]) }),
      Object.freeze({ id: "fatigue", aliases: Object.freeze(["fatigue", "tiredness", "weakness"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["a healed scar"]),
    sourceNote: "Accept three distinct symptoms commonly associated with malaria. Symptoms vary; this list is not diagnostic guidance, and suspected malaria needs prompt clinical assessment.",
  }),
  "hsb-2026-mj-p2-q3-p4": Object.freeze({
    paperId: "hsb-2026-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "illness-and-medical-costs", aliases: Object.freeze(["illness increases medical costs", "water pollution causes illness and medical expenses", "cost of treating water-related illness"]) }),
      Object.freeze({ id: "fishing-livelihood-loss", aliases: Object.freeze(["loss of fishing income", "fishers lose their livelihood", "fewer fish reduce income for fishing communities"]) }),
      Object.freeze({ id: "tourism-loss", aliases: Object.freeze(["reduced tourism income", "polluted beaches discourage tourists", "loss of jobs in tourism"]) }),
      Object.freeze({ id: "unsafe-water-or-recreation", aliases: Object.freeze(["water becomes unsafe for recreation", "loss of safe water supply", "beaches may close because of contamination"]) }),
      Object.freeze({ id: "cleanup-cost", aliases: Object.freeze(["government must spend money on clean up", "costly water clean up", "cost of treating polluted water"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["water pollution always increases fishing income"]),
    sourceNote: "Credit three distinct socioeconomic impacts. Environmental damage without a social or economic link is not enough; the answer examples do not imply that pollution has only these effects.",
  }),
  "hsb-2022-mj-p2-q5-p7": Object.freeze({
    paperId: "hsb-2022-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "improve-wastewater-handling", aliases: Object.freeze(["improve wastewater treatment", "treat greywater before discharge", "keep greywater out of gutters", "repair leaking sewage pipes"]) }),
      Object.freeze({ id: "maintain-septic-systems", aliases: Object.freeze(["maintain septic tanks", "repair septic systems", "empty septic tanks safely and regularly"]) }),
      Object.freeze({ id: "reduce-reuse-recycle", aliases: Object.freeze(["reduce reuse and recycle waste", "reduce waste and recycle materials", "recycle household waste"]) }),
      Object.freeze({ id: "secure-garbage", aliases: Object.freeze(["store garbage in covered bins", "dispose of rubbish in covered containers", "keep waste in secure bins"]) }),
      Object.freeze({ id: "community-cleanup", aliases: Object.freeze(["organise community cleanups", "organize community cleanups", "clean litter from the village and beach"]) }),
      Object.freeze({ id: "compost-organic-waste", aliases: Object.freeze(["compost organic waste", "compost food scraps"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["dump garbage into the gutter"]),
    sourceNote: "Credit three distinct practical actions that reduce the village's pollution impacts. Maintaining septic systems and treating wastewater address separate sources; repeated or synonymous actions count once.",
  }),
  "hsb-2021-mj-p2-q4-p4": Object.freeze({
    paperId: "hsb-2021-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "cholera", aliases: Object.freeze(["cholera"]) }),
      Object.freeze({ id: "gastroenteritis", aliases: Object.freeze(["gastroenteritis", "infectious diarrhoeal disease", "infectious diarrheal disease"]) }),
      Object.freeze({ id: "typhoid", aliases: Object.freeze(["typhoid", "typhoid fever"]) }),
      Object.freeze({ id: "leptospirosis", aliases: Object.freeze(["leptospirosis", "leptospira infection"]) }),
      Object.freeze({ id: "dengue", aliases: Object.freeze(["dengue", "dengue fever"]) }),
      Object.freeze({ id: "malaria", aliases: Object.freeze(["malaria"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["diabetes", "hypertension"]),
    sourceNote: "Accept three distinct diseases with plausible links to contaminated floodwater or post-flood standing water and vectors. Malaria and dengue are accepted only as separate vector-borne risks; a flood does not guarantee an outbreak.",
  }),
  "hsb-2016-mj-p2-q3-p6": Object.freeze({
    paperId: "hsb-2016-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "pollen", aliases: Object.freeze(["pollen", "pollen allergy"]) }),
      Object.freeze({ id: "dust", aliases: Object.freeze(["dust", "dust mites", "house dust mites"]) }),
      Object.freeze({ id: "mould", aliases: Object.freeze(["mould", "mold", "mould spores", "mold spores"]) }),
      Object.freeze({ id: "infection", aliases: Object.freeze(["respiratory infection", "viral infection", "cold or flu infection"]) }),
      Object.freeze({ id: "exercise", aliases: Object.freeze(["exercise", "physical exertion"]) }),
      Object.freeze({ id: "cold-air", aliases: Object.freeze(["cold air", "cold weather"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["asthma is caused by bacteria"]),
    sourceNote: "Accept two distinct common asthma triggers other than the smoke already excluded by the question. Triggers differ between people; the list is not a substitute for an individual's clinical action plan.",
  }),
  "hsb-2014-mj-p2-q1-p1": Object.freeze({
    paperId: "hsb-2014-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "blood-exposure", aliases: Object.freeze(["sharing contaminated needles", "sharing contaminated syringes", "infected blood transfusion", "exposure to infected blood"]) }),
      Object.freeze({ id: "parent-to-child", aliases: Object.freeze(["transmission from parent to child", "mother to child during pregnancy", "during childbirth", "during delivery", "through breastfeeding"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["sharing food", "hugging", "mosquito bites", "sharing a toilet"]),
    sourceNote: "The question already gives sexual contact as one route and asks for two other routes. Accept blood exposure and parent-to-child transmission; HIV is not spread by ordinary social contact.",
  }),
  "hsb-2011-jan-p2-q4-p6": Object.freeze({
    paperId: "hsb-2011-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "fever", aliases: Object.freeze(["fever", "high temperature", "raised temperature"]) }),
      Object.freeze({ id: "cough", aliases: Object.freeze(["cough", "coughing"]) }),
      Object.freeze({ id: "sore-throat", aliases: Object.freeze(["sore throat", "throat pain"]) }),
      Object.freeze({ id: "runny-nose", aliases: Object.freeze(["runny nose", "nasal congestion"]) }),
      Object.freeze({ id: "muscle-aches", aliases: Object.freeze(["muscle aches", "body aches", "muscle pain"]) }),
      Object.freeze({ id: "fatigue", aliases: Object.freeze(["fatigue", "tiredness", "weakness"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["broken bone"]),
    sourceNote: "Accept two distinct influenza-like symptoms. Symptoms alone do not prove influenza; unfamiliar or overlapping descriptions remain for human review.",
  }),
  "hsb-2024-mj-p2-q4-p7": Object.freeze({
    paperId: "hsb-2024-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "tobacco-control", aliases: Object.freeze(["restrict tobacco advertising", "tobacco control", "increase tobacco taxes", "smoke-free public spaces"]) }),
      Object.freeze({ id: "screening-and-primary-care", aliases: Object.freeze(["provide accessible screening", "improve access to primary care", "fund screening for cardiovascular risk", "early detection and treatment"]) }),
      Object.freeze({ id: "physical-activity-access", aliases: Object.freeze(["provide safe spaces for exercise", "build walking and cycling paths", "support community physical activity programmes", "support community physical activity programs"]) }),
      Object.freeze({ id: "nutrition-policy", aliases: Object.freeze(["nutrition education", "healthier school meals", "clear food labelling", "clear food labeling", "reduce salt in processed foods"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["promote smoking"]),
    sourceNote: "Credit three distinct government approaches that could reduce coronary-heart-disease risk at population level. Avoid suggesting that any one policy guarantees prevention or replaces clinical care.",
  }),
  "hsb-2015-mj-p2-q1-p3": Object.freeze({
    paperId: "hsb-2015-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "carbohydrate", aliases: Object.freeze(["carbohydrate", "carbohydrates", "carbohydrate provides energy"]) }),
      Object.freeze({ id: "fat", aliases: Object.freeze(["fat", "fats", "lipid", "lipids", "fat provides energy"]) }),
      Object.freeze({ id: "protein", aliases: Object.freeze(["protein", "proteins", "protein can provide energy"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["vitamins provide energy", "water provides energy"]),
    sourceNote: "Carbohydrate and fat are the principal energy-yielding nutrients; protein can also provide energy. Vitamins and water do not supply energy. This is about nutrients, not foods or food groups.",
  }),
  "hsb-2015-mj-p2-q4-p3": Object.freeze({
    paperId: "hsb-2015-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "family-history", aliases: Object.freeze(["family history", "genetic predisposition", "heredity", "hereditary risk"]) }),
      Object.freeze({ id: "high-salt-diet", aliases: Object.freeze(["high salt diet", "too much salt", "high sodium intake"]) }),
      Object.freeze({ id: "smoking", aliases: Object.freeze(["smoking", "tobacco use"]) }),
      Object.freeze({ id: "alcohol", aliases: Object.freeze(["excess alcohol", "heavy alcohol use", "drinking too much alcohol"]) }),
      Object.freeze({ id: "inactivity", aliases: Object.freeze(["physical inactivity", "lack of exercise", "sedentary lifestyle"]) }),
      Object.freeze({ id: "higher-body-weight", aliases: Object.freeze(["higher body weight", "overweight", "obesity"]) }),
      Object.freeze({ id: "stress", aliases: Object.freeze(["chronic stress", "stress"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["low salt intake causes hypertension"]),
    sourceNote: "Accept two distinct risk factors associated with hypertension. They alter risk rather than guaranteeing disease; hypertension can also occur without these factors and may have no symptoms.",
  }),
  "hsb-2014-jan-p2-q4-p4": Object.freeze({
    paperId: "hsb-2014-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "mosquito-borne-dengue", aliases: Object.freeze(["dengue", "dengue fever from mosquitoes breeding in rubbish", "mosquitoes breeding in discarded containers can spread dengue"]) }),
      Object.freeze({ id: "leptospirosis", aliases: Object.freeze(["leptospirosis", "rats attracted to refuse can spread leptospirosis"]) }),
      Object.freeze({ id: "faecal-waterborne-disease", aliases: Object.freeze(["cholera from contaminated water", "typhoid from contaminated water", "gastroenteritis from contaminated food or water"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["waste disposal prevents all disease"]),
    sourceNote: "Credit two distinct plausible diseases linked to unsafe refuse disposal, such as vector breeding or contamination of food and water. The source scenario does not establish an outbreak or a diagnosis.",
  }),
  "hsb-2018-mj-p2-q1-p6": Object.freeze({
    paperId: "hsb-2018-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "low-activity", aliases: Object.freeze(["little regular exercise", "physical inactivity", "sedentary lifestyle"]) }),
      Object.freeze({ id: "poor-nutrition", aliases: Object.freeze(["poor nutrition", "unbalanced diet", "inadequate diet"]) }),
      Object.freeze({ id: "smoking", aliases: Object.freeze(["smoking", "tobacco use"]) }),
      Object.freeze({ id: "illness", aliases: Object.freeze(["illness", "chronic illness", "health condition limiting activity"]) }),
      Object.freeze({ id: "inadequate-rest", aliases: Object.freeze(["inadequate rest", "lack of sleep", "insufficient recovery"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["regular exercise always causes poor fitness"]),
    sourceNote: "Accept three distinct plausible contributors to low fitness. Avoid treating a person's health, body size or fitness as a moral failing; individual circumstances vary.",
  }),
  "hsb-2013-mj-p2-q1-p6": Object.freeze({
    paperId: "hsb-2013-mj-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "workforce-loss", aliases: Object.freeze(["loss of workers", "reduced workforce", "fewer skilled workers", "loss of skilled labour", "loss of skilled labor"]) }),
      Object.freeze({ id: "lower-productivity-or-tax", aliases: Object.freeze(["reduced productivity", "lower tax revenue", "less income tax collected", "reduced economic output"]) }),
      Object.freeze({ id: "household-income-loss", aliases: Object.freeze(["households lose income", "loss of family income", "dependants lose financial support"]) }),
      Object.freeze({ id: "care-and-orphanhood", aliases: Object.freeze(["children may be orphaned", "more children need care", "loss of caregivers", "greater demand for social support"]) }),
      Object.freeze({ id: "healthcare-costs", aliases: Object.freeze(["increased health care costs", "higher healthcare costs", "cost of care and support services increases"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["deaths increase the available workforce"]),
    sourceNote: "Credit three distinct social or economic effects at country level. HIV does not inevitably cause illness or death; the historical item concerns the consequences of deaths in the stated age group.",
  }),
  "hsb-2014-mj-p2-q2-p4": Object.freeze({
    paperId: "hsb-2014-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "size", aliases: Object.freeze(["a virus is much smaller than a plant cell", "viruses are smaller while plant cells are larger", "virus is microscopic but plant cell is much larger"]) }),
      Object.freeze({ id: "cellular-structures", aliases: Object.freeze(["a virus has no cytoplasm or organelles but a plant cell has them", "virus is acellular while plant cell has cytoplasm and organelles", "plant cell has a nucleus and organelles but virus does not"]) }),
      Object.freeze({ id: "reproduction", aliases: Object.freeze(["virus reproduces only inside a host cell but plant cell divides by itself", "virus needs a host cell to reproduce while plant cells divide", "virus cannot reproduce independently but plant cell can divide"]) }),
      Object.freeze({ id: "genetic-material", aliases: Object.freeze(["a virus has dna or rna in a protein coat while a plant cell has dna in a nucleus", "virus has a protein coat but plant cell has a cell membrane and cell wall"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["viruses are larger than plant cells and contain many organelles"]),
    sourceNote: "Credit two distinct comparisons between viruses and plant cells. The source's use of 'organism' for a virus is not evidence that viruses are cellular; unfamiliar comparison wording remains for review.",
  }),
  "hsb-2014-mj-p2-q4-p3": Object.freeze({
    paperId: "hsb-2014-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "division-count", aliases: Object.freeze(["mitosis has one division while meiosis has two", "one division in mitosis and two in meiosis"]) }),
      Object.freeze({ id: "daughter-cells", aliases: Object.freeze(["mitosis produces two cells while meiosis produces four", "mitosis forms two daughter cells and meiosis forms four"]) }),
      Object.freeze({ id: "chromosome-number", aliases: Object.freeze(["mitosis maintains chromosome number while meiosis halves it", "mitosis produces diploid cells while meiosis produces haploid cells"]) }),
      Object.freeze({ id: "genetic-variation", aliases: Object.freeze(["mitosis produces genetically similar cells while meiosis produces genetically varied cells", "meiosis produces variation while mitosis produces identical cells"]) }),
      Object.freeze({ id: "role", aliases: Object.freeze(["mitosis is used for growth and repair while meiosis produces gametes", "mitosis makes body cells while meiosis makes sex cells"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["mitosis produces four genetically different haploid gametes"]),
    sourceNote: "Credit two distinct differences, such as number of divisions, daughter-cell number, chromosome number, genetic similarity or biological role. Do not count the same distinction twice using synonyms.",
  }),
  "hsb-2016-mj-p2-q2-p6": Object.freeze({
    paperId: "hsb-2016-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "lungs", aliases: Object.freeze(["lungs", "lung", "alveoli in the lungs"]) }),
      Object.freeze({ id: "kidneys", aliases: Object.freeze(["kidneys", "kidney", "nephrons in the kidneys"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["small intestine"]),
    sourceNote: "The item explicitly excludes the small intestine. Accept lungs (diffusion of respiratory gases) and kidneys (diffusion/exchange across nephron surfaces); two distinct organs are required.",
  }),
  "hsb-2019-mj-p2-q2-p1": Object.freeze({
    paperId: "hsb-2019-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "passive-process", aliases: Object.freeze(["both are passive processes", "neither process directly requires metabolic energy", "both occur without atp input", "no energy is used directly in either process"]) }),
      Object.freeze({ id: "net-gradient-movement", aliases: Object.freeze(["both involve net movement down a concentration gradient", "both move particles from higher to lower concentration", "net movement occurs down a gradient in both processes"]) }),
      Object.freeze({ id: "random-particle-motion", aliases: Object.freeze(["both result from random motion of particles", "particles move randomly in both processes"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["both require atp to move particles against the gradient"]),
    sourceNote: "Credit two distinct similarities: passive net movement down a gradient and no direct metabolic-energy input are related but separately stated marking points only where the response makes both clear. Unlisted explanations remain for review.",
  }),
  "hsb-2019-jan-p2-q1-p4": Object.freeze({
    paperId: "hsb-2019-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "obtain-resources", aliases: Object.freeze(["locomotion helps people obtain food", "movement allows people to reach food and water", "locomotion helps humans find resources", "movement helps people reach shelter"]) }),
      Object.freeze({ id: "escape-danger", aliases: Object.freeze(["locomotion allows people to escape danger", "movement helps a person avoid danger", "locomotion helps humans move away from threats"]) }),
      Object.freeze({ id: "social-interaction", aliases: Object.freeze(["movement enables people to interact socially", "locomotion helps people meet and communicate with others"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["locomotion prevents all illness"]),
    sourceNote: "Credit two distinct benefits of locomotion such as reaching resources, avoiding danger or social interaction. Do not count synonymous wording twice.",
  }),
  "hsb-2019-jan-p2-q6-p6": Object.freeze({
    paperId: "hsb-2019-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "adaptation", aliases: Object.freeze(["genetic variation can help a population adapt to environmental change", "variation may increase the chance that some individuals survive change", "beneficial mutations may help populations adapt"]) }),
      Object.freeze({ id: "selection", aliases: Object.freeze(["variation provides traits on which natural selection can act", "useful mutations may be passed on through reproduction", "variation can support selective breeding"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["every mutation is beneficial", "mutations always improve an individual"]),
    sourceNote: "Credit distinct population-level benefits of genetic variation. Mutations may be neutral, harmful or beneficial; do not present them as inherently useful or directed.",
  }),
  "hsb-2014-jan-p2-q1-p3": Object.freeze({
    paperId: "hsb-2014-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "wheeze", aliases: Object.freeze(["wheezing", "wheeze"]) }),
      Object.freeze({ id: "cough", aliases: Object.freeze(["cough", "coughing"]) }),
      Object.freeze({ id: "shortness-breath", aliases: Object.freeze(["shortness of breath", "difficulty breathing", "breathlessness"]) }),
      Object.freeze({ id: "chest-tightness", aliases: Object.freeze(["chest tightness", "tight chest"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["broken bone"]),
    sourceNote: "Accept two distinct common asthma symptoms. Symptoms vary and do not alone confirm asthma; treatment decisions belong with a qualified health professional.",
  }),
  "hsb-2013-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2013-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "blood-route", aliases: Object.freeze(["sharing contaminated needles", "sharing contaminated syringes", "contaminated blood transfusion", "infected blood exposure"]) }),
      Object.freeze({ id: "parent-child-route", aliases: Object.freeze(["transmission from mother to child", "mother to baby during pregnancy", "during childbirth", "through breastfeeding"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["sharing food", "hugging", "mosquito bites", "sharing a toilet"]),
    sourceNote: "The question excludes unprotected sex. Accept blood exposure and parent-to-child transmission; casual contact, sharing food and mosquito bites do not transmit HIV.",
  }),
  "hsb-2011-jan-p2-q3-p3": Object.freeze({
    paperId: "hsb-2011-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "nucleus", aliases: Object.freeze(["red blood cells have no nucleus but white blood cells have a nucleus", "mature red cells lack a nucleus while white cells contain one"]) }),
      Object.freeze({ id: "shape", aliases: Object.freeze(["red cells are biconcave while white cells have variable shapes", "red blood cells are biconcave but white blood cells can change shape"]) }),
      Object.freeze({ id: "relative-size", aliases: Object.freeze(["red blood cells are smaller than many white blood cells", "white blood cells are generally larger than red blood cells"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["both red and white blood cells have no nucleus"]) ,
    sourceNote: "Credit two distinct observable contrasts between mature red cells and white cells, such as nucleus presence and cell shape. White-cell types vary, so unfamiliar but scientifically accurate differences remain for review.",
  }),
  "hsb-2009-mj-p2-q1-p5": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "composting", aliases: Object.freeze(["composting organic waste", "making compost", "decomposers are used to make compost"]) }),
      Object.freeze({ id: "sewage-treatment", aliases: Object.freeze(["sewage treatment", "decomposers break down sewage", "wastewater treatment"]) }),
      Object.freeze({ id: "food-fermentation", aliases: Object.freeze(["food fermentation", "making fermented foods", "decomposers are used in food production"]) }),
      Object.freeze({ id: "waste-decomposition", aliases: Object.freeze(["break down organic waste", "decompose waste", "decomposers help dispose of organic waste"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["decomposers produce biogas only"]),
    sourceNote: "The item excludes biogas production. Credit two distinct ways decomposers help daily life, such as composting, sewage treatment, decomposition of organic waste or food fermentation.",
  }),
  "hsb-2009-mj-p2-q7-p3": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "carbon-monoxide", aliases: Object.freeze(["carbon monoxide", "co"]) }),
      Object.freeze({ id: "nitrogen-oxides", aliases: Object.freeze(["nitrogen oxides", "nitrogen dioxide", "nitric oxide", "nox"]) }),
      Object.freeze({ id: "particulate-matter", aliases: Object.freeze(["particulate matter", "soot", "fine particles", "particulates"]) }),
      Object.freeze({ id: "hydrocarbons", aliases: Object.freeze(["unburned hydrocarbons", "hydrocarbons", "volatile organic compounds", "vocs"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["oxygen is a vehicle pollutant"]),
    sourceNote: "The source already names carbon dioxide, so the response must give two other vehicle pollutants. Accept carbon monoxide, nitrogen oxides, particulate matter or unburned hydrocarbons.",
  }),
  "hsb-2009-mj-p2-q7-p5": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "sea-level-rise", aliases: Object.freeze(["sea level rises", "sea level rise", "rising sea levels"]) }),
      Object.freeze({ id: "coastal-flooding", aliases: Object.freeze(["coastal flooding", "more flooding in low lying coastal areas", "coastal erosion"]) }),
      Object.freeze({ id: "temperature-change", aliases: Object.freeze(["higher average temperatures", "more heat waves", "increased heat stress", "rising global temperatures"]) }),
      Object.freeze({ id: "rainfall-change", aliases: Object.freeze(["changes in rainfall patterns", "more drought in some regions", "more intense rainfall in some regions"]) }),
      Object.freeze({ id: "ecosystem-change", aliases: Object.freeze(["coral bleaching", "habitats shift", "changes in species distribution"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["global warming lowers all sea levels"]),
    sourceNote: "Accept two distinct possible effects of global warming. The response should describe a plausible effect without claiming that every individual extreme-weather event has one cause.",
  }),
  "hsb-2009-mj-p2-q8-p6": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "leachate", aliases: Object.freeze(["leachate contaminates soil or groundwater", "chemicals from the dump pollute groundwater", "contamination of water by leachate"]) }),
      Object.freeze({ id: "vectors", aliases: Object.freeze(["attracts rats or flies that spread disease", "breeds disease carrying insects", "attracts disease vectors"]) }),
      Object.freeze({ id: "smoke-or-odour", aliases: Object.freeze(["smoke and air pollution", "foul odours affect nearby residents", "bad smells and smoke"]) }),
      Object.freeze({ id: "fire-or-injury", aliases: Object.freeze(["fires may start in the dump", "people can be injured by sharp waste", "risk of fire or injury"]) }),
      Object.freeze({ id: "methane", aliases: Object.freeze(["methane release contributes to climate change", "methane can accumulate and create fire risk"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["dumps make drinking water safer"]),
    sourceNote: "Credit two distinct harmful effects of an uncontrolled dump. Do not apply these impacts automatically to a properly engineered and managed landfill.",
  }),
  "hsb-2009-mj-p2-q8-p7": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "health-protection", aliases: Object.freeze(["reduces the spread of disease", "protects people from disease vectors", "prevents illness from contaminated waste"]) }),
      Object.freeze({ id: "environment-protection", aliases: Object.freeze(["protects soil and water from contamination", "reduces pollution of the environment", "prevents waste from entering rivers and drains"]) }),
      Object.freeze({ id: "resource-recovery", aliases: Object.freeze(["materials can be recycled and reused", "recovers useful materials from waste", "composting returns nutrients to soil"]) }),
      Object.freeze({ id: "cleaner-community", aliases: Object.freeze(["keeps communities clean and safe", "reduces odour and litter", "improves the appearance of the community"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["proper disposal increases contamination"]),
    sourceNote: "Credit two distinct benefits of proper household or industrial waste disposal, such as health protection, environmental protection, resource recovery or a cleaner community.",
  }),
  "hsb-2009-mj-p2-q4-p5": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "resources-per-child", aliases: Object.freeze(["more money and resources are available for each child", "parents can provide better food clothing and education", "more resources for each child's health and schooling"]) }),
      Object.freeze({ id: "parental-time", aliases: Object.freeze(["parents have more time to care for each child", "more parental attention for each child", "parents can spend more time with their children"]) }),
      Object.freeze({ id: "lower-financial-pressure", aliases: Object.freeze(["less financial pressure on the family", "lower household expenses", "easier to plan family finances"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["a small family guarantees success"]),
    sourceNote: "Credit two distinct possible family benefits, such as more time or resources per child and easier financial planning. Family size is a personal choice; do not imply there is one ideal number.",
  }),
  "hsb-2008-mj-p2-q11-p1": Object.freeze({
    paperId: "hsb-2008-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "exercise", aliases: Object.freeze(["exercise", "physical activity", "exercise increases breathing rate"]) }),
      Object.freeze({ id: "carbon-dioxide", aliases: Object.freeze(["blood carbon dioxide level", "increased carbon dioxide", "co2 concentration", "carbon dioxide affects breathing rate"]) }),
      Object.freeze({ id: "emotion", aliases: Object.freeze(["fear", "anxiety", "emotional state", "stress"]) }),
      Object.freeze({ id: "temperature", aliases: Object.freeze(["body temperature", "fever", "temperature"]) }),
      Object.freeze({ id: "altitude", aliases: Object.freeze(["high altitude", "low oxygen at altitude"]) }),
      Object.freeze({ id: "age", aliases: Object.freeze(["age", "a person's age"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["breathing rate is never affected by exercise"]),
    sourceNote: "Accept two distinct factors affecting breathing rate, such as exercise, carbon-dioxide level, emotion, body temperature, altitude or age. Do not count two synonyms for the same factor.",
  }),
  "hsb-2009-mj-p2-q5-p5": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "fever", aliases: Object.freeze(["fever", "high fever", "raised temperature"]) }),
      Object.freeze({ id: "headache", aliases: Object.freeze(["headache", "severe headache"]) }),
      Object.freeze({ id: "eye-pain", aliases: Object.freeze(["pain behind the eyes", "retro-orbital pain"]) }),
      Object.freeze({ id: "muscle-joint-pain", aliases: Object.freeze(["muscle pain", "joint pain", "muscle and joint pain", "body aches"]) }),
      Object.freeze({ id: "rash", aliases: Object.freeze(["rash", "skin rash"]) }),
      Object.freeze({ id: "nausea", aliases: Object.freeze(["nausea", "feeling sick", "vomiting"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["a broken bone"]),
    sourceNote: "Accept two distinct symptoms that can occur with dengue. Symptoms vary and do not by themselves confirm dengue; seek professional care for suspected severe illness.",
  }),
  "hsb-2008-jan-p2-q7-p5": Object.freeze({
    paperId: "hsb-2008-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "growth", aliases: Object.freeze(["mitosis is important for growth", "growth of the body", "increases the number of body cells for growth"]) }),
      Object.freeze({ id: "repair-replacement", aliases: Object.freeze(["replaces worn out or damaged cells", "repair of tissues", "heals wounds by replacing damaged cells", "cell replacement"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["mitosis produces genetically different gametes"]),
    sourceNote: "Credit two distinct reasons for mitosis in the human body: growth and tissue repair/replacement. Synonymous descriptions of repair count once.",
  }),
  "hsb-2008-jan-p2-q7-p6": Object.freeze({
    paperId: "hsb-2008-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "skin-cell-replacement", aliases: Object.freeze(["replacement of skin cells", "new skin cells replace dead skin cells", "skin cells divide by mitosis"]) }),
      Object.freeze({ id: "wound-repair", aliases: Object.freeze(["wound healing", "repair of damaged tissue", "healing a cut"]) }),
      Object.freeze({ id: "growth", aliases: Object.freeze(["growth of the body", "growth of tissues", "growth of bones"]) }),
      Object.freeze({ id: "blood-cell-production", aliases: Object.freeze(["production of new blood cells", "blood cell formation in bone marrow"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["production of sperm by meiosis"]),
    sourceNote: "Accept two distinct human processes involving mitosis, such as tissue growth, skin-cell replacement, wound repair or blood-cell formation. Gamete formation by meiosis is not an example of mitosis.",
  }),
  "hsb-2008-jan-p2-q1-p3": Object.freeze({
    paperId: "hsb-2008-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "excitability", aliases: Object.freeze(["muscle is excitable and responds to nerve impulses", "muscle responds to a nerve impulse", "muscle can be stimulated by a motor neurone"]) }),
      Object.freeze({ id: "contractility", aliases: Object.freeze(["muscle is contractile and shortens to generate force", "muscle contracts to pull the arm", "muscle fibres shorten when stimulated"]) }),
      Object.freeze({ id: "attachment", aliases: Object.freeze(["muscle attaches to bone by tendons", "tendons attach the muscle to bones"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["muscle contracts without any stimulus or control"]),
    sourceNote: "Credit two distinct muscle features that support pulling the arm away, such as responding to motor-neurone stimulation, contracting/shortening or attachment to bones by tendons.",
  }),
  "hsb-2011-jan-p2-q6-p2": Object.freeze({
    paperId: "hsb-2011-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "secondary-sex-characteristics", aliases: Object.freeze(["development of female secondary sexual characteristics", "development of breasts and wider hips", "female secondary sex characteristics"]) }),
      Object.freeze({ id: "uterine-lining", aliases: Object.freeze(["stimulates growth of the uterine lining", "builds up the endometrium", "thickens the lining of the uterus"]) }),
      Object.freeze({ id: "menstrual-cycle", aliases: Object.freeze(["regulates the menstrual cycle", "helps regulate the menstrual cycle", "works with other hormones in the menstrual cycle"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["causes sperm production"]),
    sourceNote: "Credit two distinct roles of oestrogen, such as development of female secondary sexual characteristics, growth of the uterine lining and menstrual-cycle regulation.",
  }),
  "hsb-2006-mj-p2-q9-p4": Object.freeze({
    paperId: "hsb-2006-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "allergens", aliases: Object.freeze(["pollen", "dust mites", "mould", "mold", "animal dander", "allergens"]) }),
      Object.freeze({ id: "respiratory-infection", aliases: Object.freeze(["respiratory infection", "viral infection", "cold or flu"]) }),
      Object.freeze({ id: "air-pollution", aliases: Object.freeze(["air pollution", "smoke", "tobacco smoke", "vehicle exhaust"]) }),
      Object.freeze({ id: "exercise", aliases: Object.freeze(["exercise", "physical exertion"]) }),
      Object.freeze({ id: "cold-air", aliases: Object.freeze(["cold air", "cold weather"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["asthma is caused by bacteria"]),
    sourceNote: "Accept two distinct possible asthma triggers, including allergens, respiratory infections, air pollution, exercise or cold air. Triggers vary by person; unfamiliar possibilities remain for review.",
  }),
  "hsb-2019-jan-p2-q6-p4": Object.freeze({
    paperId: "hsb-2019-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "safe-emptying", aliases: Object.freeze(["arrange safe emptying by trained sanitation workers", "contact the local authority for safe pit emptying", "have the contents removed and treated by a licensed sanitation service"]) }),
      Object.freeze({ id: "safe-replacement", aliases: Object.freeze(["build a new pit latrine in a safe location", "replace it with a properly sited latrine", "install a properly managed septic system or toilet connected to treatment"]) }),
      Object.freeze({ id: "stop-use", aliases: Object.freeze(["stop using the full pit and use a safe alternative", "prevent people from using the overflowing latrine"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["spread the untreated contents on food crops", "empty it by hand without protection"]),
    sourceNote: "Recommend safe sanitation handling by trained services, plus a safe replacement or alternative. Never handle or spread untreated faecal waste; raw waste can carry pathogens and parasite eggs.",
  }),
  "hsb-2016-mj-p2-q1-p9": Object.freeze({
    paperId: "hsb-2016-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "obesity", aliases: Object.freeze(["obesity", "clinical obesity"]) }),
      Object.freeze({ id: "cardiovascular-disease", aliases: Object.freeze(["cardiovascular disease", "coronary heart disease", "heart disease", "stroke"]) }),
      Object.freeze({ id: "type-2-diabetes", aliases: Object.freeze(["type 2 diabetes", "type ii diabetes", "diabetes mellitus type 2"]) }),
      Object.freeze({ id: "hypertension", aliases: Object.freeze(["hypertension", "high blood pressure"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["over-eating prevents cardiovascular disease"]),
    sourceNote: "The paper's SPARK-authored key accepts obesity and cardiovascular disease; Type 2 diabetes and hypertension are also plausible risks linked with overeating and inactivity. These are risk associations, not inevitable outcomes or grounds for blaming an individual.",
  }),
  "hsb-2011-mj-p2-q1-p3": Object.freeze({
    paperId: "hsb-2011-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "fever", aliases: Object.freeze(["fever", "high fever", "raised temperature"]) }),
      Object.freeze({ id: "headache", aliases: Object.freeze(["headache", "severe headache"]) }),
      Object.freeze({ id: "eye-pain", aliases: Object.freeze(["pain behind the eyes", "retro-orbital pain"]) }),
      Object.freeze({ id: "muscle-joint-pain", aliases: Object.freeze(["muscle pain", "joint pain", "muscle and joint pain", "body aches"]) }),
      Object.freeze({ id: "rash", aliases: Object.freeze(["rash", "skin rash"]) }),
      Object.freeze({ id: "nausea", aliases: Object.freeze(["nausea", "feeling sick", "vomiting"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["a broken bone"]),
    sourceNote: "Accept two distinct symptoms that can occur with dengue. Symptoms vary and do not by themselves confirm dengue; suspected severe illness requires professional assessment.",
  }),
  "hsb-2025-jan-p2-q1-p1": Object.freeze({
    paperId: "hsb-2025-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "energy-and-nutrients", aliases: Object.freeze(["provides energy and essential nutrients for health", "supplies the energy and nutrients needed by the body", "provides enough energy and nutrients for a person's needs"]) }),
      Object.freeze({ id: "appropriate-proportions", aliases: Object.freeze(["nutrients are present in suitable amounts and proportions", "includes a variety of foods from all food groups", "contains neither too much nor too little of essential nutrients"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["balanced diet contains only one food group"]),
    sourceNote: "SPARK-authored two-point definition: a balanced diet supplies energy and essential nutrients in appropriate proportions for individual needs and includes dietary variety.",
  }),
  "hsb-2023-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2023-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "energy-and-nutrients", aliases: Object.freeze(["provides energy and essential nutrients for health", "supplies the energy and nutrients needed by the body", "provides enough energy and nutrients for a person's needs"]) }),
      Object.freeze({ id: "appropriate-proportions", aliases: Object.freeze(["nutrients are present in suitable amounts and proportions", "includes a variety of foods from all food groups", "contains neither too much nor too little of essential nutrients"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["balanced diet contains only one food group"]),
    sourceNote: "SPARK-authored two-point definition: a balanced diet supplies energy and essential nutrients in appropriate proportions for individual needs and includes dietary variety.",
  }),
  "hsb-2018-jan-p2-q1-p1": Object.freeze({
    paperId: "hsb-2018-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "energy-and-nutrients", aliases: Object.freeze(["provides energy and essential nutrients for health", "supplies the energy and nutrients needed by the body", "provides enough energy and nutrients for a person's needs"]) }),
      Object.freeze({ id: "appropriate-proportions", aliases: Object.freeze(["nutrients are present in suitable amounts and proportions", "includes a variety of foods from all food groups", "contains neither too much nor too little of essential nutrients"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["balanced diet contains only one food group"]),
    sourceNote: "SPARK-authored two-point definition: a balanced diet supplies energy and essential nutrients in appropriate proportions for individual needs and includes dietary variety.",
  }),
  "hsb-2017-mj-p2-q1-p3": Object.freeze({
    paperId: "hsb-2017-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "energy-and-nutrients", aliases: Object.freeze(["provides energy and essential nutrients for health", "supplies the energy and nutrients needed by the body", "provides enough energy and nutrients for a person's needs"]) }),
      Object.freeze({ id: "appropriate-proportions", aliases: Object.freeze(["nutrients are present in suitable amounts and proportions", "includes a variety of foods from all food groups", "contains neither too much nor too little of essential nutrients"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["balanced diet contains only one food group"]),
    sourceNote: "SPARK-authored two-point definition: a balanced diet supplies energy and essential nutrients in appropriate proportions for individual needs and includes dietary variety.",
  }),
  "hsb-2020-jan-p2-q2-p1": Object.freeze({
    paperId: "hsb-2020-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "opposing-action", aliases: Object.freeze(["antagonistic muscles work in opposite directions", "muscles that produce opposite movements at a joint", "muscle pairs act in opposition"]) }),
      Object.freeze({ id: "contract-relax-pair", aliases: Object.freeze(["when one muscle contracts the other relaxes", "one contracts while its antagonist relaxes", "the muscles take turns contracting and relaxing"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["both muscles always contract together to move the joint in one direction"]),
    sourceNote: "SPARK-authored definition awards one point for the opposing paired action and one for the typical contract/relax relationship at a joint.",
  }),
  "hsb-2007-mj-p2-q3-p1": Object.freeze({
    paperId: "hsb-2007-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "rapid-automatic-response", aliases: Object.freeze(["a rapid automatic response to a stimulus", "a quick involuntary response to a stimulus", "an automatic response to a change in the environment"]) }),
      Object.freeze({ id: "reflex-pathway", aliases: Object.freeze(["carried out through a reflex arc", "occurs without conscious decision through a reflex pathway", "uses sensory and motor neurones in a reflex pathway"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["a planned voluntary movement after conscious thought"]),
    sourceNote: "SPARK-authored two-point definition: a reflex is a rapid, automatic response to a stimulus and occurs through a reflex pathway without conscious decision.",
  }),
  "hsb-2019-jan-p2-q4-p6": Object.freeze({
    paperId: "hsb-2019-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "progressive-deterioration", aliases: Object.freeze(["progressive deterioration of tissues or organs", "gradual worsening of body structures over time", "progressive degeneration of body tissues"]) }),
      Object.freeze({ id: "loss-of-function", aliases: Object.freeze(["loss or decline of normal function", "causes organs or tissues to function less effectively", "gradual loss of function over time"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["a disease that improves all body functions over time"]),
    sourceNote: "SPARK-authored definition: a degenerative disease involves progressive deterioration of structures and a resulting decline or loss of function over time.",
  }),
  "hsb-2009-mj-p2-q3-p1": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "poor-health-from-nutrient-imbalance", aliases: Object.freeze(["poor health caused by inadequate or excessive nutrient intake", "ill health from too little too much or imbalanced nutrients", "poor health due to insufficient or imbalanced nutrition"]) }),
      Object.freeze({ id: "includes-undernutrition-and-overnutrition", aliases: Object.freeze(["includes undernutrition and overnutrition", "may result from deficiency or excess", "can involve undernutrition or overnutrition"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["malnutrition only means hunger"]),
    sourceNote: "SPARK-authored two-point definition: malnutrition is poor health from inadequate, excessive or imbalanced nutrition; it includes both undernutrition and overnutrition.",
  }),
  "hsb-2008-mj-p2-q10-p1": Object.freeze({
    paperId: "hsb-2008-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "wastewater", aliases: Object.freeze(["wastewater from homes or communities", "used water from domestic activities", "waste water containing human excreta"]) }),
      Object.freeze({ id: "human-and-other-wastes", aliases: Object.freeze(["contains human excreta and other wastes", "contains faeces urine and other wastes", "includes human wastes and household or industrial waste"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["clean treated drinking water"]) ,
    sourceNote: "SPARK-authored two-point definition of sewage: wastewater containing human excreta and other domestic/industrial wastes. Unfamiliar wording remains for review.",
  }),
  "hsb-2024-jan-p2-q2-p3": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "plasma-definition", aliases: Object.freeze(["plasma is the liquid part of blood", "plasma is the fluid portion of blood"]) }),
      Object.freeze({ id: "clotting-factor-difference", aliases: Object.freeze(["plasma contains clotting factors but serum does not", "serum is plasma after clotting factors such as fibrinogen have been removed", "serum lacks most clotting proteins present in plasma"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["serum contains more fibrinogen than plasma"]),
    sourceNote: "Credit the definition of plasma as the liquid part of blood and the distinction that serum is left after clotting, with most clotting factors removed/used. Unfamiliar but accurate wording remains for review.",
  }),
  "hsb-2022-jan-p2-q5-p1": Object.freeze({
    paperId: "hsb-2022-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "specific-immune-protein", aliases: Object.freeze(["an antibody is a specific protein", "an immunoglobulin produced by plasma cells", "a protein made by b lymphocytes or plasma cells"]) }),
      Object.freeze({ id: "antigen-binding", aliases: Object.freeze(["binds to a specific matching antigen", "recognises and binds a particular antigen", "helps neutralise or mark a matching antigen for destruction"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["an antibody is a type of pathogen"]),
    sourceNote: "SPARK-authored definition: an antibody is a specific immune protein that binds a matching antigen and helps neutralise or mark it. Simplified wording is accepted; unfamiliar detail remains for review.",
  }),
  "hsb-2020-mj-p2-q5-p1": Object.freeze({
    paperId: "hsb-2020-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "stable-internal-conditions", aliases: Object.freeze(["maintains stable internal conditions", "keeps the internal environment within suitable limits", "maintains a relatively constant internal environment"]) }),
      Object.freeze({ id: "despite-change", aliases: Object.freeze(["despite changes inside or outside the body", "even when external conditions change", "regulates internal conditions in response to change"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["homeostasis means the body never changes at all"]),
    sourceNote: "SPARK-authored two-point definition: regulation of internal conditions within suitable limits despite changes in the body or surroundings.",
  }),
  "hsb-2020-mj-p2-q6-p1": Object.freeze({
    paperId: "hsb-2020-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "harmful-substance-or-energy", aliases: Object.freeze(["a harmful substance or form of energy", "substance or energy that can harm organisms", "a pollutant is a harmful substance or energy"]) }),
      Object.freeze({ id: "environmental-harm", aliases: Object.freeze(["introduced into the environment at a level that causes harm", "causes harmful change to the environment", "present in an amount that damages organisms or ecosystems"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["any substance is a pollutant at any concentration"]),
    sourceNote: "SPARK-authored definition distinguishes a harmful substance/form of energy from the level or effect that causes environmental damage. Presence alone does not make every substance harmful at every concentration.",
  }),
  "hsb-2011-mj-p2-q3-p3": Object.freeze({
    paperId: "hsb-2011-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "against-gradient", aliases: Object.freeze(["movement against a concentration gradient", "moves substances from low concentration to high concentration", "moves substances against their concentration gradient"]) }),
      Object.freeze({ id: "energy-required", aliases: Object.freeze(["requires energy from atp", "uses cellular energy", "requires energy and carrier proteins"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["moves down the gradient without energy"]),
    sourceNote: "SPARK-authored two-point definition: active transport moves substances against a concentration gradient and uses cellular energy (typically ATP).",
  }),
  "hsb-2005-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2005-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "against-gradient", aliases: Object.freeze(["movement against a concentration gradient", "moves substances from low concentration to high concentration", "moves substances against their concentration gradient"]) }),
      Object.freeze({ id: "energy-required", aliases: Object.freeze(["requires energy from atp", "uses cellular energy", "requires energy and carrier proteins"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["moves down the gradient without energy"]),
    sourceNote: "SPARK-authored two-point explanation: active transport moves substances against a concentration gradient and uses cellular energy (typically ATP).",
  }),
  "hsb-2005-mj-p2-q1-p4": Object.freeze({
    paperId: "hsb-2005-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "water-movement", aliases: Object.freeze(["net movement of water molecules", "water moves by osmosis", "movement of water molecules"]) }),
      Object.freeze({ id: "selective-membrane-gradient", aliases: Object.freeze(["through a selectively permeable membrane from higher to lower water potential", "from a dilute solution to a more concentrated solution across a partially permeable membrane", "down a water potential gradient across a selectively permeable membrane"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["movement of solute from high to low concentration without a membrane"]),
    sourceNote: "SPARK-authored definition: osmosis is net movement of water through a selectively permeable membrane down a water-potential gradient. Accept the school-level dilute-to-concentrated description.",
  }),
  "hsb-2007-jan-p2-q13-p1": Object.freeze({
    paperId: "hsb-2007-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "high-blood-glucose", aliases: Object.freeze(["persistent high blood glucose", "blood sugar level remains too high", "raised blood glucose"]) }),
      Object.freeze({ id: "insulin-problem", aliases: Object.freeze(["because there is too little insulin or it does not work effectively", "insulin is insufficient or not used effectively", "the body cannot produce enough insulin or respond to it properly"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["diabetes mellitus is low blood glucose at all times"]),
    sourceNote: "SPARK-authored school-level definition of diabetes mellitus: persistent hyperglycaemia arising from insufficient insulin or reduced response to insulin. Do not imply every person has the same cause or treatment.",
  }),
  "hsb-2008-jan-p2-q13-p4": Object.freeze({
    paperId: "hsb-2008-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "kills-or-inhibits-bacteria", aliases: Object.freeze(["a medicine that kills bacteria", "a drug that inhibits the growth of bacteria", "kills or slows the growth of bacteria"]) }),
      Object.freeze({ id: "not-for-viruses", aliases: Object.freeze(["does not treat viruses", "does not work against the viruses that cause common colds", "antibiotics are ineffective against viruses"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["an antibiotic cures every viral infection"]),
    sourceNote: "SPARK-authored definition: an antibiotic kills bacteria or inhibits their growth; it does not treat viral infections such as the common cold. Do not use this to advise stopping any prescribed treatment.",
  }),
  "hsb-2009-jan-p2-q2-p4": Object.freeze({
    paperId: "hsb-2009-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "pressure-filtration", aliases: Object.freeze(["high blood pressure forces water and small solutes out of the glomerulus", "pressure filters water and small molecules from blood", "blood pressure forces small molecules through the filtration barrier"]) }),
      Object.freeze({ id: "retained-components", aliases: Object.freeze(["blood cells and most plasma proteins remain in the blood", "large proteins and blood cells are retained in the capillaries", "water and small solutes enter bowman's capsule while cells and proteins stay in blood"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["blood cells normally pass into the filtrate"]),
    sourceNote: "The source prompt incorrectly locates ultrafiltration in the tubules. The process occurs at the glomerular filtration barrier: pressure moves water/small solutes into Bowman's capsule while cells and most proteins remain in blood.",
  }),
  "hsb-2024-jan-p2-q3-p1": Object.freeze({
    paperId: "hsb-2024-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "inputs-and-light", aliases: Object.freeze(["uses light energy to convert carbon dioxide and water", "carbon dioxide and water are used in the presence of light", "plants use light energy with carbon dioxide and water"]) }),
      Object.freeze({ id: "products", aliases: Object.freeze(["produces glucose and oxygen", "makes glucose and releases oxygen", "glucose is produced and oxygen is released"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["photosynthesis uses oxygen to make carbon dioxide and water"]) ,
    sourceNote: "SPARK-authored two-point definition: light energy is used with carbon dioxide and water to make glucose and release oxygen. This is the simplified school-level equation, not a complete account of every biochemical stage.",
  }),
  "hsb-2016-mj-p2-q2-p1": Object.freeze({
    paperId: "hsb-2016-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "net-particle-movement", aliases: Object.freeze(["net movement of particles", "particles move overall from one region to another", "diffusion is the net movement of molecules"]) }),
      Object.freeze({ id: "high-to-low-gradient", aliases: Object.freeze(["from higher concentration to lower concentration", "down a concentration gradient", "from a region of high concentration to a region of low concentration"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["particles move from low to high concentration without energy"]),
    sourceNote: "SPARK-authored definition separates net movement from the high-to-low concentration direction. Random motion continues in both directions; diffusion is the net result.",
  }),
  "hsb-2018-jan-p2-q2-p1": Object.freeze({
    paperId: "hsb-2018-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "maximum-inhalation", aliases: Object.freeze(["after taking the deepest possible breath in", "after maximum inhalation", "following the fullest possible inspiration"]) }),
      Object.freeze({ id: "maximum-forced-exhalation", aliases: Object.freeze(["the greatest volume of air that can be forcibly breathed out", "the maximum volume exhaled after a deep breath in", "the greatest amount of air expelled after maximum inspiration"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["the amount breathed out during an ordinary quiet breath"]),
    sourceNote: "SPARK-authored definition of vital capacity: the maximum volume a person can force out after taking the deepest possible breath in. Tidal volume is an ordinary breath and is not vital capacity.",
  }),
  "hsb-2006-mj-p2-q7-p2": Object.freeze({
    paperId: "hsb-2006-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "heterozygote-expression", aliases: Object.freeze(["an allele whose effect is expressed in a heterozygote", "the allele expressed when two different alleles are present", "one allele masks the effect of the other in a heterozygote"]) }),
      Object.freeze({ id: "valid-example", aliases: Object.freeze(["for example if capital t is dominant to lowercase t then capital t lowercase t is tall", "for example capital t is dominant over lowercase t and the heterozygote shows the capital t trait", "for example the dominant allele for tallness makes a heterozygote tall"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["dominant means the allele is more common in the population"]),
    sourceNote: "SPARK-authored definition requires the allele's effect in a heterozygote plus a matching example. Dominance does not mean an allele is more common or universally stronger; unusual genotype notation remains for review.",
  }),
  "hsb-2013-mj-p2-q6-p1": Object.freeze({
    paperId: "hsb-2013-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "harmful-environmental-agent", aliases: Object.freeze(["a substance or form of energy that harms the environment", "a harmful substance or energy introduced into the environment", "an environmental agent causing harm"]) }),
      Object.freeze({ id: "invisible-example", aliases: Object.freeze(["carbon monoxide", "carbon dioxide", "noise pollution", "sewage microbes", "a sound wave that cannot be seen or touched"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["a pollutant is always visible and solid"]),
    sourceNote: "The item requests both a definition and an invisible/untouchable example. Accept one harmful substance/energy definition and one example such as carbon monoxide or noise; multiple examples alone earn one category and remain subject to human review.",
  }),
  "hsb-2018-jan-p2-q2-p3": Object.freeze({
    paperId: "hsb-2018-jan-p2", expectedCount: 3,
    accepted: Object.freeze([
      Object.freeze({ id: "exercise", aliases: Object.freeze(["exercise", "physical activity", "running", "strenuous activity"]) }),
      Object.freeze({ id: "emotion", aliases: Object.freeze(["fear", "anxiety", "stress", "excitement", "strong emotion"]) }),
      Object.freeze({ id: "altitude", aliases: Object.freeze(["high altitude", "low oxygen availability at high altitude"]) }),
      Object.freeze({ id: "carbon-dioxide", aliases: Object.freeze(["increased carbon dioxide in the blood", "higher co2 concentration", "blood carbon dioxide level rises"]) }),
      Object.freeze({ id: "temperature", aliases: Object.freeze(["fever", "raised body temperature", "high body temperature"]) }),
      Object.freeze({ id: "smoking", aliases: Object.freeze(["smoking", "tobacco use"]) }),
      Object.freeze({ id: "obesity", aliases: Object.freeze(["obesity", "excess body weight"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["sleeping always increases breathing rate and depth"]),
    sourceNote: "Credit three distinct factors that can increase breathing rate/depth, such as exercise, emotion, high altitude, increased blood carbon dioxide, fever, smoking or obesity. Do not count synonyms twice.",
  }),
  "hsb-2025-jan-p2-q5-p1": Object.freeze({
    paperId: "hsb-2025-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "living-organism", aliases: Object.freeze(["a vector is a living organism", "an organism that carries a pathogen", "a living organism that transports a disease agent"]) }),
      Object.freeze({ id: "pathogen-transmission", aliases: Object.freeze(["transmits a pathogen from one host to another", "carries and spreads a pathogen between hosts", "transmits the disease-causing agent to another host"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["a vector is the pathogen itself"]),
    sourceNote: "SPARK-authored two-point definition: a vector is a living organism that carries/transmits a pathogen between hosts; it is not itself the pathogen.",
  }),
  "hsb-2022-mj-p2-q5-p5": Object.freeze({
    paperId: "hsb-2022-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "harmful-substance-or-energy", aliases: Object.freeze(["harmful substances or forms of energy", "a harmful substance or form of energy", "harmful material introduced into the environment"]) }),
      Object.freeze({ id: "environmental-damage", aliases: Object.freeze(["causes damage or an undesirable change to the environment", "causes harm to organisms or ecosystems", "changes air water or land in a harmful way"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["pollution is any change with no effect on organisms or the environment"]),
    sourceNote: "SPARK-authored two-point definition of pollution: harmful substances or energy cause an undesirable change to the environment. A natural or harmless change is not automatically pollution.",
  }),
  "hsb-2017-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2017-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "stable-internal-conditions", aliases: Object.freeze(["maintains stable internal conditions", "keeps the internal environment within suitable limits", "maintains a relatively constant internal environment"]) }),
      Object.freeze({ id: "despite-change", aliases: Object.freeze(["despite changes inside or outside the body", "even when conditions change", "regulates internal conditions in response to change"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["homeostasis means nothing in the body ever changes"]),
    sourceNote: "SPARK-authored two-point definition: regulation of internal conditions within suitable limits despite change. Unfamiliar wording remains for human review.",
  }),
  "hsb-2019-jan-p2-q2-p1": Object.freeze({
    paperId: "hsb-2019-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "metabolic-waste", aliases: Object.freeze(["waste products of metabolism", "metabolic waste products made by cells", "waste substances produced by cell activity"]) }),
      Object.freeze({ id: "removal-from-body", aliases: Object.freeze(["removal of these wastes from the body", "elimination of metabolic waste from the body", "the body gets rid of metabolic wastes"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["removal of undigested food from the digestive tract"]),
    sourceNote: "SPARK-authored definition: excretion removes metabolic waste made by cells from the body. This differs from egestion of undigested food.",
  }),
  "hsb-2018-mj-p2-q3-p2": Object.freeze({
    paperId: "hsb-2018-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "soluble-digestion-products-cross-wall", aliases: Object.freeze(["soluble products of digestion pass through the gut wall", "digested soluble nutrients cross the wall of the small intestine", "movement of soluble digested food through the intestinal wall"]) }),
      Object.freeze({ id: "enter-transport-system", aliases: Object.freeze(["into the blood for transport to cells", "into the bloodstream or lymph for transport", "absorbed into blood or lymph to be carried around the body"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["absorption means food is mechanically chewed"]),
    sourceNote: "SPARK-authored two-point definition: soluble products of digestion cross the gut wall into blood (or lymph for some fats) for transport. Do not confuse absorption with ingestion or digestion.",
  }),
  "hsb-2005-mj-p2-q14-p1": Object.freeze({
    paperId: "hsb-2005-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "excess-body-fat", aliases: Object.freeze(["excess body fat", "an excessive accumulation of body fat", "too much body fat"]) }),
      Object.freeze({ id: "health-impact", aliases: Object.freeze(["that can impair health", "which increases health risks", "that may adversely affect health"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["obesity is a moral failure"]),
    sourceNote: "SPARK-authored definition focuses on excess body fat that may impair health. BMI is only a screening measure and is not a complete diagnosis; do not stigmatise a person's body size.",
  }),
  "hsb-2009-mj-p2-q7-p1": Object.freeze({
    paperId: "hsb-2009-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "environmental-agent", aliases: Object.freeze(["substances or forms of energy introduced into the environment", "harmful substances or energy entering the environment", "an environmental contaminant or form of energy"]) }),
      Object.freeze({ id: "harmful-level-or-effect", aliases: Object.freeze(["at levels that cause harm", "causing an unwanted or harmful change", "in a quantity that damages organisms or ecosystems"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["pollution is any harmless change in nature"]),
    sourceNote: "SPARK-authored definition: pollution occurs when substances or energy cause harmful or unwanted environmental change. Unfamiliar wording remains for human review.",
  }),
  "hsb-2019-mj-p2-q1-p1": Object.freeze({
    paperId: "hsb-2019-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "pregnancy-termination", aliases: Object.freeze(["the ending or termination of a pregnancy", "deliberate interruption of an ongoing pregnancy", "the intentional ending of a pregnancy"]) }),
      Object.freeze({ id: "before-birth-or-viability", aliases: Object.freeze(["before the fetus is born", "before the fetus can survive outside the uterus", "before fetal viability"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["abortion always means miscarriage"]),
    sourceNote: "SPARK-authored neutral historical definition. In this question's context of induced abortion, accept termination of an ongoing pregnancy before birth/viability. WHO distinguishes induced abortion from care for pregnancy loss; the definition makes no claim about legality or moral judgement. Reference: https://www.who.int/news-room/fact-sheets/detail/abortion.",
  }),
  "hsb-2006-mj-p2-q6-p2": Object.freeze({
    paperId: "hsb-2006-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "pregnancy-loss", aliases: Object.freeze(["spontaneous loss of a pregnancy", "miscarriage", "pregnancy ends naturally without deliberate induction"]) }),
      Object.freeze({ id: "before-viability", aliases: Object.freeze(["before the fetus is usually viable outside the uterus", "before fetal viability", "before the fetus can survive independently outside the uterus"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["deliberate termination of a viable pregnancy"]),
    sourceNote: "SPARK-authored neutral definition of the historical term: spontaneous abortion means miscarriage, a pregnancy loss before fetal viability. It is not an induced abortion. Reference: WHO Clinical practice handbook for quality abortion care, https://cdn.who.int/media/docs/default-source/reproductive-health/clinical-practice-handbook-for-quality-abortion-care.pdf.",
  }),
  "hsb-2006-mj-p2-q11-p2": Object.freeze({
    paperId: "hsb-2006-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "animal-consumer", aliases: Object.freeze(["an animal", "a consumer organism", "an animal consumer"]) }),
      Object.freeze({ id: "eats-producers", aliases: Object.freeze(["feeds on plants", "eats plants or algae", "feeds on producers such as plants or algae"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["an animal that eats only other animals"]),
    sourceNote: "SPARK-authored two-point definition: a herbivore is an animal/consumer that feeds on plants, algae or other producers.",
  }),
  "hsb-2006-mj-p2-q11-p3": Object.freeze({
    paperId: "hsb-2006-mj-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "animal-consumer", aliases: Object.freeze(["an animal", "a consumer organism", "an animal consumer"]) }),
      Object.freeze({ id: "eats-animals", aliases: Object.freeze(["feeds on other animals", "eats other animals", "obtains food by eating animal material"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["an animal that eats only plants"]),
    sourceNote: "SPARK-authored two-point definition: a carnivore is an animal/consumer that feeds on other animals. Unfamiliar but valid edge cases remain for human review.",
  }),
  "hsb-2022-jan-p2-q2-p7": Object.freeze({
    paperId: "hsb-2022-jan-p2", expectedCount: 2,
    accepted: Object.freeze([
      Object.freeze({ id: "ovulation-or-hormonal-disorder", aliases: Object.freeze(["ovulation disorder", "failure to ovulate", "polycystic ovary syndrome", "pcos", "hormonal imbalance affecting ovulation"]) }),
      Object.freeze({ id: "tubal-factor", aliases: Object.freeze(["blocked fallopian tubes", "damaged fallopian tubes", "tubal disease", "scarring that blocks the fallopian tubes"]) }),
      Object.freeze({ id: "endometriosis", aliases: Object.freeze(["endometriosis"]) }),
      Object.freeze({ id: "uterine-condition", aliases: Object.freeze(["uterine fibroids", "uterine abnormality", "a condition affecting the uterus"]) }),
      Object.freeze({ id: "age-related", aliases: Object.freeze(["age-related decline in fertility", "reduced fertility with increasing age", "advanced reproductive age"]) }),
    ]),
    confirmedIncorrect: Object.freeze(["female infertility is always caused by the woman"]),
    sourceNote: "Accept two distinct medically recognised female-factor causes, such as ovulatory/PCOS conditions, tubal disorders, endometriosis, uterine conditions or age-related fertility decline. Infertility may involve male, female, combined or unexplained factors; do not assign blame. Source: WHO Infertility fact sheet, https://www.who.int/news-room/fact-sheets/detail/infertility.",
  }),
});

const HSB_P2_AUTHORED_ENUMERATED_RULES = Object.fromEntries(
  Object.entries(HSB_P2_AUTHORED_POINT_RULES).filter(([, rule]) => rule.kind === "enumerated"),
);
export const HSB_P2_VERBATIM_RULES = Object.freeze(Object.fromEntries(
  Object.entries(HSB_P2_AUTHORED_POINT_RULES).filter(([, rule]) => rule.kind === "verbatim"),
));
export const HSB_P2_ENUMERATED_RULES = Object.freeze({
  ...HSB_P2_AUTHORED_ENUMERATED_RULES,
  ...HSB_P2_ENUMERATED_RULES_MANUAL,
  ...HSB_P2_BATCH14_RULES,
  ...HSB_P2_BATCH15_RULES,
  ...HSB_P2_BATCH16_RULES,
  ...HSB_P2_BATCH17_RULES,
});

// Positional rules for labelled short-answer fields. A term is credited only
// in the field whose source prompt asks for it. Other listed key terms in a
// field are confirmed wrong for that position; unfamiliar wording abstains.
const HSB_P2_LABELLED_RULES_MANUAL = Object.freeze({
  "hsb-2008-jan-p2-q4-p4": Object.freeze({
    paperId: "hsb-2008-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Vitamin for rickets", accepted: Object.freeze(["vitamin d", "vitamin d deficiency"]) , knownAnswers: Object.freeze(["vitamin a", "vitamin c", "vitamin b"]) }),
      Object.freeze({ label: "Vitamin for night blindness", accepted: Object.freeze(["vitamin a", "vitamin a deficiency"]) , knownAnswers: Object.freeze(["vitamin d", "vitamin c", "vitamin b"]) }),
    ]),
    sourceNote: "Rickets is associated with vitamin D deficiency; night blindness can result from vitamin A deficiency. Each vitamin must match its named condition.",
  }),
  "hsb-2008-jan-p2-q4-p5": Object.freeze({
    paperId: "hsb-2008-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Food for rickets prevention", accepted: Object.freeze(["fortified milk", "vitamin d fortified food", "egg", "eggs", "oily fish", "salmon", "sardines"]) , knownAnswers: Object.freeze(["carrot", "spinach", "orange"]) }),
      Object.freeze({ label: "Food for night-blindness prevention", accepted: Object.freeze(["liver", "carrot", "sweet potato", "pumpkin", "dark green leafy vegetables", "spinach", "egg", "eggs", "milk", "dairy products"]) , knownAnswers: Object.freeze(["oily fish only", "white rice"]) }),
    ]),
    sourceNote: "Name one suitable food source for each deficiency condition. Foods support prevention as part of an adequate diet; they are not presented as treatment for established disease.",
  }),
  "hsb-2008-jan-p2-q10-p5": Object.freeze({
    paperId: "hsb-2008-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Social impact 1", accepted: Object.freeze(["stigma", "discrimination", "social stigma toward people living with hiv"]) , knownAnswers: Object.freeze(["lost wages", "treatment costs"]) }),
      Object.freeze({ label: "Social impact 2", accepted: Object.freeze(["family-care strain", "relationship strain", "social isolation", "reduced community support"]) , knownAnswers: Object.freeze(["lost workforce productivity", "reduced income"]) }),
      Object.freeze({ label: "Economic impact 1", accepted: Object.freeze(["lost income", "lost wages", "reduced household income", "reduced workforce productivity"]) , knownAnswers: Object.freeze(["stigma", "social isolation"]) }),
      Object.freeze({ label: "Economic impact 2", accepted: Object.freeze(["treatment costs", "healthcare costs", "support costs", "cost of care"]) , knownAnswers: Object.freeze(["family-care strain", "social isolation"]) }),
    ]),
    sourceNote: "The source requests two social and two economic impacts. Credit only a distinct impact in its requested category; avoid assumptions about every person or family affected by HIV.",
  }),
  "hsb-2008-jan-p2-q14-p1": Object.freeze({
    paperId: "hsb-2008-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Enamel", accepted: Object.freeze(["protects the crown", "hard outer covering protects the tooth crown"]) , knownAnswers: Object.freeze(["contains nerves and blood vessels", "anchors the tooth in the jaw"]) }),
      Object.freeze({ label: "Dentine", accepted: Object.freeze(["supports enamel and forms most of the tooth", "forms most of the tooth beneath enamel", "supports the enamel layer"]) , knownAnswers: Object.freeze(["contains blood vessels and nerves", "covers the root and attaches it"]) }),
      Object.freeze({ label: "Pulp", accepted: Object.freeze(["contains nerves and blood vessels", "contains nerves and supplies the tooth with blood"]) , knownAnswers: Object.freeze(["protects the crown", "anchors the tooth in the jaw"]) }),
      Object.freeze({ label: "Cementum", accepted: Object.freeze(["covers the root and helps attach the tooth through the periodontal ligament", "covers the root and anchors it by the periodontal ligament", "provides attachment for the periodontal ligament"]) , knownAnswers: Object.freeze(["forms the hard outer crown", "contains the tooth nerves and blood vessels"]) }),
      Object.freeze({ label: "Root", accepted: Object.freeze(["anchors the tooth in the jaw", "holds the tooth in its socket"]) , knownAnswers: Object.freeze(["protects the crown", "contains the enamel layer"]) }),
    ]),
    sourceNote: "The five fields pair each labelled tooth part with its main function: enamel protection, dentine support/bulk, pulp nerves/blood vessels, cementum attachment at the root and root anchorage.",
  }),
  "hsb-2011-jan-p2-q13-p3": Object.freeze({
    paperId: "hsb-2011-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Liver functions", marks: 2, points: Object.freeze([
        Object.freeze({ id: "detoxification", marks: 1, aliases: Object.freeze(["detoxification of harmful substances", "breakdown of alcohol and other substances"]) }),
        Object.freeze({ id: "glycogen", marks: 1, aliases: Object.freeze(["stores glycogen", "stores and releases glucose as glycogen"]) }),
        Object.freeze({ id: "bile", marks: 1, aliases: Object.freeze(["produces bile", "bile production"]) }),
        Object.freeze({ id: "plasma-proteins", marks: 1, aliases: Object.freeze(["synthesises plasma proteins", "makes blood plasma proteins"]) }),
      ]), knownAnswers: Object.freeze(["xylophone"]) }),
      Object.freeze({ label: "Other physiological effects", marks: 3, points: Object.freeze([
        Object.freeze({ id: "coordination", marks: 1, aliases: Object.freeze(["impaired coordination", "poor coordination", "loss of coordination"]) }),
        Object.freeze({ id: "memory", marks: 1, aliases: Object.freeze(["memory problems", "impaired memory"]) }),
        Object.freeze({ id: "sleep", marks: 1, aliases: Object.freeze(["poor sleep", "sleep disturbance"]) }),
        Object.freeze({ id: "neuropathy", marks: 1, aliases: Object.freeze(["nerve damage", "neuropathy", "peripheral nerve damage"]) }),
        Object.freeze({ id: "nutrition", marks: 1, aliases: Object.freeze(["nutritional deficiency", "poor nutrition", "vitamin deficiency"]) }),
      ]), knownAnswers: Object.freeze(["xylophone"]) }),
      Object.freeze({ label: "Social effects", marks: 2, points: Object.freeze([
        Object.freeze({ id: "relationship", marks: 1, aliases: Object.freeze(["relationship conflict", "family conflict", "relationship problems"]) }),
        Object.freeze({ id: "work-study", marks: 1, aliases: Object.freeze(["work problems", "study problems", "difficulty at work or school"]) }),
        Object.freeze({ id: "financial-strain", marks: 1, aliases: Object.freeze(["financial strain", "money problems"]) }),
        Object.freeze({ id: "accidents", marks: 1, aliases: Object.freeze(["accidents", "injuries from accidents"]) }),
        Object.freeze({ id: "neglect", marks: 1, aliases: Object.freeze(["neglected responsibilities", "neglect of family responsibilities"]) }),
      ]), knownAnswers: Object.freeze(["xylophone"]) }),
    ]),
    sourceNote: "The response must give two liver functions, three other physiological effects and two social effects. The category and count are enforced per answer field; unfamiliar or context-dependent effects remain for human review.",
  }),
  "hsb-2011-jan-p2-q14-p1": Object.freeze({
    paperId: "hsb-2011-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Hormones definition", marks: 2, accepted: Object.freeze(["chemical messengers released by endocrine glands into blood and carried to target cells or organs", "chemical messengers transported in the blood to target organs", "substances released by endocrine glands that act on target cells"]) , knownAnswers: Object.freeze(["digestive enzymes released into the stomach", "blood cells that carry oxygen"]) }),
      Object.freeze({ label: "Adrenaline function", accepted: Object.freeze(["increases heart rate", "raises blood glucose", "prepares the body for fight or flight", "increases breathing and heart rate during an emergency"]) , knownAnswers: Object.freeze(["lowers blood glucose", "slows the heart during an emergency"]) }),
      Object.freeze({ label: "Glucagon function", accepted: Object.freeze(["raises blood glucose", "stimulates the liver to break down glycogen and release glucose", "causes liver glycogen breakdown"]) , knownAnswers: Object.freeze(["lowers blood glucose", "increases glucose uptake by cells"]) }),
      Object.freeze({ label: "Adrenaline-producing gland", accepted: Object.freeze(["adrenal medulla", "medulla of the adrenal gland", "adrenal gland"]) , knownAnswers: Object.freeze(["pancreas", "thyroid gland", "pituitary gland"]) }),
    ]),
    sourceNote: "The five marks cover a complete hormone definition, one function for adrenaline and glucagon, and the adrenal medulla as adrenaline's source.",
  }),
  "hsb-2018-mj-p2-q6-p1": Object.freeze({
    paperId: "hsb-2018-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "A: shelter roof", marks: 2, accepted: Object.freeze(["shed or roof covering shelters the latrine", "roof protects the latrine from weather"]) , knownAnswers: Object.freeze(["cover over the pit opening", "fly screen on the vent pipe"]) }),
      Object.freeze({ label: "B: opening cover", marks: 2, accepted: Object.freeze(["cover over the opening limits flies and odour", "lid covers the pit opening to reduce flies and smell"]) , knownAnswers: Object.freeze(["roof shelters the latrine", "screen at the vent pipe"]) }),
      Object.freeze({ label: "C: vent screen", marks: 2, accepted: Object.freeze(["fly screen at the vent allows ventilation while restricting insects", "screen on the vent pipe lets air circulate but keeps flies out"]) , knownAnswers: Object.freeze(["roof covering the latrine", "cover over the opening"]) }),
    ]),
    sourceNote: "The source figure shows a shelter roof at A, the pit-opening cover at B, and a screened vent at C. Each two-mark field needs the component and its function; other valid phrasing remains for human review.",
  }),
  "hsb-2007-mj-p2-q10-p1": Object.freeze({
    paperId: "hsb-2007-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Veins: structure", accepted: Object.freeze(["thin walls and a large lumen", "thinner walls and wider lumen than arteries", "thin walls with valves"]) , knownAnswers: Object.freeze(["thick elastic muscular walls", "small lumen"]) }),
      Object.freeze({ label: "Arteries: structure", accepted: Object.freeze(["thick elastic muscular walls and a smaller lumen", "thicker walls and narrower lumen than veins", "thick muscular walls"]) , knownAnswers: Object.freeze(["thin walls with valves", "large lumen"]) }),
      Object.freeze({ label: "Veins: function", accepted: Object.freeze(["carry blood toward the heart", "return blood to the heart", "carry blood at lower pressure toward the heart"]) , knownAnswers: Object.freeze(["carry blood away from the heart", "carry blood from the heart at high pressure"]) }),
      Object.freeze({ label: "Arteries: function", accepted: Object.freeze(["carry blood away from the heart", "carry blood from the heart at higher pressure"]) , knownAnswers: Object.freeze(["return blood to the heart", "carry blood toward the heart at lower pressure"]) }),
    ]),
    sourceNote: "Four one-mark fields compare vein and artery structure and direction of blood flow. The guide uses ‘generally’ because vessel properties vary by location.",
  }),
  "hsb-2008-jan-p2-q6-p1": Object.freeze({
    paperId: "hsb-2008-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "A: ocean/lake evaporation", accepted: Object.freeze(["evaporation", "evaporation from water", "evaporation from the sea", "water evaporates from oceans lakes and rivers"]), knownAnswers: Object.freeze(["precipitation", "infiltration"]) }),
      Object.freeze({ label: "B: animal water vapour", accepted: Object.freeze(["respiration", "animal respiration", "water vapour released by animal respiration"]), knownAnswers: Object.freeze(["transpiration", "condensation"]) }),
      Object.freeze({ label: "C: tree water vapour", accepted: Object.freeze(["transpiration", "water vapour released by plants", "water vapour loss from leaves"]), knownAnswers: Object.freeze(["animal respiration", "precipitation"]) }),
      Object.freeze({ label: "D: cloud formation", accepted: Object.freeze(["condensation", "water vapour condenses to form clouds"]), knownAnswers: Object.freeze(["evaporation", "infiltration"]) }),
      Object.freeze({ label: "E: groundwater entry", accepted: Object.freeze(["infiltration", "percolation", "water soaking into the ground", "water moving into groundwater"]), knownAnswers: Object.freeze(["runoff", "transpiration"]) }),
    ]),
    sourceNote: "Five one-mark answers follow the original water-cycle arrows: ocean evaporation, animal respiration, tree transpiration, cloud condensation and infiltration/percolation to groundwater. Unknown label interpretations remain for human review.",
  }),
  "hsb-2008-mj-p2-q7-p1": Object.freeze({
    paperId: "hsb-2008-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "X", accepted: Object.freeze(["ovary", "ovaries"]), knownAnswers: Object.freeze(["oviduct", "uterus", "cervix"]) }),
      Object.freeze({ label: "Y", accepted: Object.freeze(["cervix", "neck of the uterus", "cervical opening"]) , knownAnswers: Object.freeze(["vagina", "ovary", "oviduct"]) }),
    ]),
    sourceNote: "Checked against the supplied figure: X points to the ovary and Y to the cervix. Other labels remain uncredited only when they are known positions for different structures; unknown answers go to review.",
  }),
  "hsb-2009-jan-p2-q5-p1": Object.freeze({
    paperId: "hsb-2009-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "X", accepted: Object.freeze(["bronchiole", "bronchioles", "small airway leading to alveoli"]) , knownAnswers: Object.freeze(["alveolus", "alveoli", "capillary"]) }),
      Object.freeze({ label: "Y", accepted: Object.freeze(["alveolus", "alveoli", "air sac", "air sacs"]) , knownAnswers: Object.freeze(["bronchiole", "bronchioles", "capillary"]) }),
    ]),
    sourceNote: "Checked against the original lung and alveolus figure: X labels a bronchiole and Y an alveolus/air sac. Unlisted anatomical alternatives remain for human review.",
  }),
  "hsb-2011-jan-p2-q13-p1": Object.freeze({
    paperId: "hsb-2011-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "A", accepted: Object.freeze(["bowmans capsule", "glomerular capsule"]) , knownAnswers: Object.freeze(["glomerulus", "proximal convoluted tubule"]) }),
      Object.freeze({ label: "B", accepted: Object.freeze(["proximal convoluted tubule", "proximal tubule"]) , knownAnswers: Object.freeze(["bowmans capsule", "glomerulus", "collecting duct"]) }),
      Object.freeze({ label: "C", accepted: Object.freeze(["glomerulus", "glomerular capillary knot"]) , knownAnswers: Object.freeze(["bowmans capsule", "proximal convoluted tubule"]) }),
      Object.freeze({ label: "Function of A", accepted: Object.freeze(["receives filtrate forced from blood across the filtration barrier", "collects the filtrate formed by ultrafiltration", "receives filtrate from the glomerulus"]) , knownAnswers: Object.freeze(["reabsorbs all glucose into blood", "secretes insulin"]) }),
      Object.freeze({ label: "Function of B", accepted: Object.freeze(["selectively reabsorbs all glucose normally and much water and needed ions into nearby capillaries", "reabsorbs glucose water and useful ions into the blood", "selective reabsorption of useful substances"]) , knownAnswers: Object.freeze(["filters blood under pressure", "stores urine before release"]) }),
    ]),
    sourceNote: "The five one-mark fields follow the supplied nephron figure and prompt: three structures, Bowman's-capsule filtrate collection, and proximal-tubule selective reabsorption. Unlisted functional wording remains for human review.",
  }),
  "hsb-2009-jan-p2-q1-p3": Object.freeze({
    paperId: "hsb-2009-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Carnivore", accepted: Object.freeze(["an animal that feeds on other animals", "feeds on animals", "eats other animals"]) , knownAnswers: Object.freeze(["feeds only on plants", "feeds on plants and animals"]) }),
      Object.freeze({ label: "Herbivore", accepted: Object.freeze(["an animal that feeds on plants", "feeds on plants", "eats plants or algae"]) , knownAnswers: Object.freeze(["feeds only on animals", "feeds on plants and animals"]) }),
      Object.freeze({ label: "Omnivore", accepted: Object.freeze(["an animal that feeds on plants and animals", "feeds on both plants and animals", "eats plant and animal material"]) , knownAnswers: Object.freeze(["feeds only on plants", "feeds only on animals"]) }),
    ]),
    sourceNote: "Three one-mark definitions distinguish animals that eat animals, plants, or both. Accepted wording follows the source's school-level definitions.",
  }),
  "hsb-2008-mj-p2-q2-p2": Object.freeze({
    paperId: "hsb-2008-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Cell-wall structure", accepted: Object.freeze(["rigid cellulose layer outside the cell membrane", "cellulose layer outside the membrane", "rigid cellulose wall surrounding the cell"]) , knownAnswers: Object.freeze(["thin selectively permeable phospholipid boundary", "controls substances entering and leaving the cell"]) }),
      Object.freeze({ label: "Cell-wall function", accepted: Object.freeze(["supports and protects the cell and helps maintain its shape", "provides support and maintains cell shape", "strengthens and protects the cell"]) , knownAnswers: Object.freeze(["controls movement of substances through the cell", "selectively permeable boundary"]) }),
      Object.freeze({ label: "Cell-membrane structure", accepted: Object.freeze(["thin selectively permeable phospholipid and protein boundary", "thin membrane made of phospholipids and proteins", "selectively permeable boundary around the cytoplasm"]) , knownAnswers: Object.freeze(["rigid cellulose layer outside the membrane", "supports and protects the cell wall"]) }),
      Object.freeze({ label: "Cell-membrane function", accepted: Object.freeze(["controls movement of substances into and out of the cell", "regulates substances entering and leaving the cell", "selectively controls what enters and leaves"]) , knownAnswers: Object.freeze(["provides a rigid outer support", "maintains cell shape as cellulose wall"]) }),
    ]),
    sourceNote: "The four one-mark fields distinguish the cellulose wall's support/protection from the selectively permeable membrane's control of movement. Unlisted accurate descriptions remain for human review.",
  }),
  "hsb-2008-mj-p2-q13-p1": Object.freeze({
    paperId: "hsb-2008-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Food nutrient", accepted: Object.freeze(["reducing sugar", "reducing sugars", "glucose", "simple sugar"]) , knownAnswers: Object.freeze(["starch", "protein", "fat"]) }),
      Object.freeze({ label: "Positive Benedict's result", accepted: Object.freeze(["green", "yellow", "orange", "brick red", "red"]) , knownAnswers: Object.freeze(["blue", "black", "purple"]) }),
      Object.freeze({ label: "Negative Benedict's result", accepted: Object.freeze(["blue", "remains blue", "stays blue"]) , knownAnswers: Object.freeze(["brick red", "orange", "black"]) }),
    ]),
    sourceNote: "Benedict's test detects reducing sugars after heating: a positive mixture changes from blue to green/yellow/orange/brick-red depending on concentration; a negative mixture remains blue.",
  }),
  "hsb-2009-jan-p2-q10-p4": Object.freeze({
    paperId: "hsb-2009-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Effect of reducing smog", accepted: Object.freeze(["irritates airways", "worsens asthma", "causes breathing difficulty", "can worsen respiratory or cardiovascular illness"]) , knownAnswers: Object.freeze(["improves breathing", "increases oxygen in the blood"]) }),
      Object.freeze({ label: "Effect of photochemical smog", accepted: Object.freeze(["irritates the eyes", "irritates the lungs", "worsens breathing", "can worsen asthma"]) , knownAnswers: Object.freeze(["improves lung function", "prevents asthma"]) }),
    ]),
    sourceNote: "One effect is required for each smog type. Accept airway/respiratory effects for reducing smog and eye or breathing irritation for photochemical smog.",
  }),
  "hsb-2009-jan-p2-q4-p2": Object.freeze({
    paperId: "hsb-2009-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Condition", accepted: Object.freeze(["angina", "coronary heart disease", "coronary artery disease", "myocardial infarction", "heart attack"]), knownAnswers: Object.freeze(["asthma", "stroke", "heart failure"]) }),
      Object.freeze({ label: "Symptom", accepted: Object.freeze(["chest pain", "chest pressure", "pain radiating to the arm or jaw", "shortness of breath", "breathlessness"]) , knownAnswers: Object.freeze(["leg fracture", "skin rash"]) }),
    ]),
    sourceNote: "Blocked coronary blood supply may cause coronary heart disease, angina or myocardial infarction, with symptoms such as chest pain or breathlessness. Symptoms vary and require clinical assessment.",
  }),
  "hsb-2009-jan-p2-q7-p1": Object.freeze({
    paperId: "hsb-2009-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Homeostasis definition", marks: 2, accepted: Object.freeze(["regulation of the internal environment within suitable limits despite external change", "maintenance of a stable internal environment within narrow limits", "keeping internal body conditions relatively constant"]) , knownAnswers: Object.freeze(["the process of removing undigested food", "the release of energy from food"]) }),
      Object.freeze({ label: "Example", accepted: Object.freeze(["blood glucose regulation by insulin and glucagon", "regulation of body temperature by sweating and shivering", "temperature regulation", "blood glucose control"]) , knownAnswers: Object.freeze(["digestion of food", "growth of a bone"]) }),
    ]),
    sourceNote: "Homeostasis regulates internal conditions within suitable limits; blood-glucose and body-temperature regulation are examples. The definition earns two marks and the example one.",
  }),
  "hsb-2009-jan-p2-q7-p3": Object.freeze({
    paperId: "hsb-2009-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Hormone", accepted: Object.freeze(["insulin"]), knownAnswers: Object.freeze(["glucagon", "adrenaline"]) }),
      Object.freeze({ label: "Explanation", marks: 3, accepted: Object.freeze(["insulin promotes glucose uptake by cells and conversion of glucose to glycogen for storage in the liver and muscles, lowering blood glucose", "insulin causes cells to take up glucose and the liver stores excess glucose as glycogen"]) , knownAnswers: Object.freeze(["glucagon converts glycogen to glucose and raises blood glucose", "insulin raises blood glucose"]) }),
    ]),
    sourceNote: "Insulin lowers blood glucose by promoting cellular glucose uptake and glycogen storage. The graph is a teaching example, not an individual's diagnostic test; unfamiliar physiological explanations remain for review.",
  }),
  "hsb-2009-jan-p2-q6-p1": Object.freeze({
    paperId: "hsb-2009-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Water-soluble vitamin", accepted: Object.freeze(["vitamin c", "vitamin b", "vitamin b1", "vitamin b2", "vitamin b3", "vitamin b6", "vitamin b12", "folate"]), knownAnswers: Object.freeze(["vitamin a", "vitamin d", "vitamin e", "vitamin k"]) }),
      Object.freeze({ label: "Fat-soluble vitamin", accepted: Object.freeze(["vitamin a", "vitamin d", "vitamin e", "vitamin k"]), knownAnswers: Object.freeze(["vitamin c", "vitamin b", "vitamin b1", "vitamin b2", "vitamin b3", "vitamin b6", "vitamin b12", "folate"]) }),
    ]),
    sourceNote: "Vitamin C and B vitamins are water-soluble; vitamins A, D, E and K are fat-soluble. Other scientifically valid named B vitamins remain recognized.",
  }),
  "hsb-2009-jan-p2-q11-p1": Object.freeze({
    paperId: "hsb-2009-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Testis", accepted: Object.freeze(["produces sperm", "makes sperm", "secretes testosterone", "produces testosterone"]) , knownAnswers: Object.freeze(["transports sperm to the urethra", "carries urine out of the body"]) }),
      Object.freeze({ label: "Urethra", accepted: Object.freeze(["carries urine out of the body", "carries semen out of the body", "conducts urine and semen to the outside at different times"]) , knownAnswers: Object.freeze(["produces sperm", "transports the egg to the uterus"]) }),
      Object.freeze({ label: "Oviduct", accepted: Object.freeze(["transports the ovum toward the uterus", "carries the egg from the ovary toward the uterus", "usual site of fertilisation", "site where fertilisation usually occurs"]) , knownAnswers: Object.freeze(["produces ova", "carries urine out of the body"]) }),
      Object.freeze({ label: "Ovary", accepted: Object.freeze(["produces ova", "produces eggs", "secretes oestrogen and progesterone", "produces female sex hormones"]) , knownAnswers: Object.freeze(["transports sperm", "carries urine out of the body"]) }),
      Object.freeze({ label: "Vas deferens", accepted: Object.freeze(["transports sperm from the epididymis toward the urethra", "carries sperm from the testes toward the urethra", "conducts sperm from the epididymis"]) , knownAnswers: Object.freeze(["produces sperm", "transports the ovum to the uterus"]) }),
    ]),
    sourceNote: "Accept one function matched to each reproductive structure. Unfamiliar but correct physiological wording remains for human review.",
  }),
  "hsb-2009-jan-p2-q14-p1": Object.freeze({
    paperId: "hsb-2009-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Reuse", accepted: Object.freeze(["use an item again", "use something again instead of throwing it away", "use a product more than once"]) , knownAnswers: Object.freeze(["process materials into new products", "use less material"]) }),
      Object.freeze({ label: "Recycle", accepted: Object.freeze(["process waste materials into new products", "convert used materials into new products", "recover materials for reprocessing"]) , knownAnswers: Object.freeze(["use an item again", "produce less waste at source"]) }),
      Object.freeze({ label: "Reduce", accepted: Object.freeze(["use less and prevent waste from being produced", "lower the amount of waste generated", "avoid or minimize waste at source"]) , knownAnswers: Object.freeze(["process waste into new products", "use an item again"]) }),
      Object.freeze({ label: "Biodegradable", accepted: Object.freeze(["can be broken down by microorganisms", "can be decomposed by bacteria and other organisms", "able to decay naturally through biological action"]) , knownAnswers: Object.freeze(["does not readily decompose", "cannot be broken down by organisms"]) }),
      Object.freeze({ label: "Non-biodegradable", accepted: Object.freeze(["does not readily break down by biological processes", "cannot be decomposed readily by microorganisms", "persists because organisms do not readily break it down"]) , knownAnswers: Object.freeze(["can be broken down by microorganisms", "decays naturally through biological action"]) }),
    ]),
    sourceNote: "Use the standard solid-waste meanings of reuse, recycle, reduce, biodegradable and non-biodegradable. Other scientifically equivalent definitions remain for human review.",
  }),
  "hsb-2009-mj-p2-q9-p1": Object.freeze({
    paperId: "hsb-2009-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "All bacteria are parasites", accepted: Object.freeze(["false"]), knownAnswers: Object.freeze(["true"]) }),
      Object.freeze({ label: "There are harmful and useful bacteria", accepted: Object.freeze(["true"]), knownAnswers: Object.freeze(["false"]) }),
      Object.freeze({ label: "A virus is a non-cellular organism", accepted: Object.freeze(["true"]), knownAnswers: Object.freeze(["false"]) }),
    ]),
    sourceNote: "The paper's school-level key is false, true, true. Viruses are acellular; their classification as organisms is not universal, which is retained as a note in the study content.",
  }),
  "hsb-2009-mj-p2-q11-p2": Object.freeze({
    paperId: "hsb-2009-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Continuous variation example", accepted: Object.freeze(["height", "body mass", "skin shade", "foot length", "hand span"]) , knownAnswers: Object.freeze(["abo blood group", "blood type", "ability to roll the tongue"]) }),
      Object.freeze({ label: "Discontinuous variation example", accepted: Object.freeze(["abo blood group", "blood type", "abo blood type"]) , knownAnswers: Object.freeze(["height", "body mass", "skin shade", "hand span"]) }),
    ]),
    sourceNote: "Examples follow the classroom distinction: height or body mass vary continuously; ABO blood group is discontinuous. Tongue-rolling is omitted because its classification is less straightforward than the source convention suggests.",
  }),
  "hsb-2024-mj-p2-q2-p6": Object.freeze({
    paperId: "hsb-2024-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Likely deficiency disease", accepted: Object.freeze(["iron-deficiency anaemia", "iron deficiency anaemia", "iron-deficiency anemia", "iron deficiency anemia"]), knownAnswers: Object.freeze(["rickets", "scurvy", "goitre", "iodine-deficiency disease"]) }),
      Object.freeze({ label: "Effect in the body", accepted: Object.freeze(["low iron limits haemoglobin production and reduces oxygen-carrying capacity", "reduced haemoglobin means the blood carries less oxygen", "iron deficiency reduces haemoglobin and oxygen transport"]), knownAnswers: Object.freeze(["iron increases blood glucose", "iron deficiency increases oxygen-carrying capacity"]) }),
    ]),
    sourceNote: "The vignette points to iron-deficiency anaemia, which can reduce haemoglobin and oxygen transport. Fatigue alone is not enough to diagnose anaemia.",
  }),
  "hsb-2024-mj-p2-q2-p7": Object.freeze({
    paperId: "hsb-2024-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Organ", accepted: Object.freeze(["pancreas"]), knownAnswers: Object.freeze(["liver", "kidney", "heart"]) }),
      Object.freeze({ label: "First system", accepted: Object.freeze(["digestive system", "digestive"]), knownAnswers: Object.freeze(["endocrine system", "nervous system", "circulatory system"]) }),
      Object.freeze({ label: "Second system", accepted: Object.freeze(["endocrine system", "endocrine"]), knownAnswers: Object.freeze(["digestive system", "nervous system", "circulatory system"]) }),
    ]),
    sourceNote: "The pancreas is part of both the digestive system and endocrine system. The fields require the named organ and both system names; other valid organs/systems not listed remain for human review.",
  }),
  "hsb-2023-mj-p2-q3-p5": Object.freeze({
    paperId: "hsb-2023-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Vitamin", accepted: Object.freeze(["vitamin k"]), knownAnswers: Object.freeze(["vitamin c", "vitamin d", "vitamin a"]) }),
      Object.freeze({ label: "Role in clotting", accepted: Object.freeze(["needed to make or activate several clotting factors", "supports synthesis of blood-clotting factors", "helps activate clotting factors"]), knownAnswers: Object.freeze(["dissolves blood clots", "prevents clotting"]) }),
      Object.freeze({ label: "Effect", accepted: Object.freeze(["supports normal blood clotting and helps limit blood loss", "helps blood clot to reduce bleeding", "supports clot formation"]), knownAnswers: Object.freeze(["increases bleeding", "stops the heart from pumping"]) }),
    ]),
    sourceNote: "Vitamin K supports normal production/activation of clotting factors and helps limit blood loss. It does not seal a wound by itself.",
  }),
  "hsb-2008-jan-p2-q5-p1": Object.freeze({
    paperId: "hsb-2008-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Stage after egg", accepted: Object.freeze(["larva", "larvae"]), knownAnswers: Object.freeze(["egg", "pupa", "adult"]) }),
      Object.freeze({ label: "Next stage", accepted: Object.freeze(["pupa"]), knownAnswers: Object.freeze(["egg", "larva", "larvae", "adult"]) }),
      Object.freeze({ label: "Stage before egg", accepted: Object.freeze(["adult", "mature mosquito"]), knownAnswers: Object.freeze(["egg", "larva", "larvae", "pupa"]) }),
    ]),
    sourceNote: "The source diagram follows egg → larva → pupa → adult. The three response fields map to the right, bottom and left blanks respectively.",
  }),
  "hsb-2008-mj-p2-q1-p1": Object.freeze({
    paperId: "hsb-2008-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "First blank", accepted: Object.freeze(["carbon dioxide", "co2"]), knownAnswers: Object.freeze(["oxygen", "glucose", "water"]) }),
      Object.freeze({ label: "Second blank", accepted: Object.freeze(["oxygen", "oxygen gas"]), knownAnswers: Object.freeze(["carbon dioxide", "glucose", "water"]) }),
    ]),
    sourceNote: "The source word equation is water + carbon dioxide → glucose + oxygen. Light energy and chlorophyll are needed but are not reactants in the blanks.",
  }),
  "hsb-2008-mj-p2-q2-p3": Object.freeze({
    paperId: "hsb-2008-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Cells requiring more energy", accepted: Object.freeze(["muscle cells", "muscle cell"]), knownAnswers: Object.freeze(["nervous cells", "epithelial cells"]) }),
      Object.freeze({ label: "Energy-providing organelles", accepted: Object.freeze(["mitochondria", "mitochondrion"]), knownAnswers: Object.freeze(["ribosomes", "chloroplasts"]) }),
      Object.freeze({ label: "Quantity in high-energy cells", accepted: Object.freeze(["greater", "larger", "more"]), knownAnswers: Object.freeze(["smaller", "less"]) }),
    ]),
    sourceNote: "Muscle cells have high energy demand; mitochondria support aerobic respiration and are found in greater quantities in such cells. Ribosomes make proteins, not ATP.",
  }),
  "hsb-2008-mj-p2-q5-p1": Object.freeze({
    paperId: "hsb-2008-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "First blank", accepted: Object.freeze(["oxygen", "oxygen gas"]), knownAnswers: Object.freeze(["carbon dioxide", "nitrogen", "water"]) }),
      Object.freeze({ label: "Second blank", accepted: Object.freeze(["carbon dioxide", "co2"]), knownAnswers: Object.freeze(["oxygen", "glucose", "water"]) }),
    ]),
    sourceNote: "Aerobic respiration uses oxygen and produces carbon dioxide, water and energy.",
  }),
  "hsb-2024-mj-p2-q1-p1": Object.freeze({
    paperId: "hsb-2024-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Test for starch", accepted: Object.freeze(["iodine test", "test with iodine solution", "iodine solution"]), knownAnswers: Object.freeze(["benedict's test", "biuret test", "ethanol emulsion test"]) }),
      Object.freeze({ label: "Positive colour", accepted: Object.freeze(["blue-black", "blue black"]), knownAnswers: Object.freeze(["brick red", "purple", "milky white"]) }),
    ]),
    sourceNote: "Iodine solution gives a blue-black starch–iodine complex. The paper calls it a precipitate, but it is a colour change rather than a precipitate.",
  }),
  "hsb-2023-mj-p2-q6-p1": Object.freeze({
    paperId: "hsb-2023-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Impulse-generating structure", accepted: Object.freeze(["sinoatrial node", "sino-atrial node", "sa node", "s-a node"]), knownAnswers: Object.freeze(["atrioventricular node", "av node"]) }),
      Object.freeze({ label: "Heart chamber", accepted: Object.freeze(["right atrium", "right auricle"]), knownAnswers: Object.freeze(["left atrium", "left auricle", "right ventricle", "left ventricle"]) }),
    ]),
    sourceNote: "The sinoatrial (SA) node, in the wall of the right atrium, generates the heart's normal rhythm.",
  }),
  "hsb-2009-jan-p2-q12-p2": Object.freeze({
    paperId: "hsb-2009-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Shoulder joint", accepted: Object.freeze(["ball-and-socket", "ball and socket", "ball-and-socket joint"]), knownAnswers: Object.freeze(["hinge", "pivot", "gliding"]) }),
      Object.freeze({ label: "Knee joint", accepted: Object.freeze(["hinge", "hinge joint"]), knownAnswers: Object.freeze(["ball-and-socket", "ball and socket", "pivot", "gliding"]) }),
    ]),
    sourceNote: "The shoulder is a ball-and-socket joint; the knee is a hinge joint. The two positions are marked separately.",
  }),
  "hsb-2009-mj-p2-q4-p3": Object.freeze({
    paperId: "hsb-2009-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "First blank", accepted: Object.freeze(["genetic"]), knownAnswers: Object.freeze(["medical", "natural", "abuse", "rape"]) }),
      Object.freeze({ label: "Second blank", accepted: Object.freeze(["medical"]), knownAnswers: Object.freeze(["natural", "genetic", "abuse", "rape"]) }),
      Object.freeze({ label: "Third blank", accepted: Object.freeze(["rape"]), knownAnswers: Object.freeze(["natural", "genetic", "medical", "abuse"]) }),
    ]),
    sourceNote: "The source word-list answers are genetic, medical and rape in order. This is a historical fill-in item, not current legal or clinical guidance; miscarriage is pregnancy loss and is distinct from an induced abortion.",
  }),
  "hsb-2010-mj-p2-q3-p1": Object.freeze({
    paperId: "hsb-2010-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Function", accepted: Object.freeze(["reduces friction at joints", "cushions the ends of bones", "cushions joints", "supports flexible structures", "supports the nose", "supports the ear", "supports the trachea"]), knownAnswers: Object.freeze(["nose", "ear", "trachea"]) }),
      Object.freeze({ label: "Location", accepted: Object.freeze(["joints", "ends of bones at joints", "nose", "ear", "trachea", "between vertebrae"]), knownAnswers: Object.freeze(["reduces friction", "cushions joints", "supports flexible structures"]) }),
    ]),
    sourceNote: "Accept one valid cartilage function and one anatomical location in their corresponding fields; other scientifically plausible wording remains for human review.",
  }),
  "hsb-2010-mj-p2-q14-p2": Object.freeze({
    paperId: "hsb-2010-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Function of roughage", accepted: Object.freeze(["adds bulk to faeces", "adds bulk to stool", "helps peristalsis", "helps movement through the gut", "helps prevent constipation"]), knownAnswers: Object.freeze(["provides energy", "is absorbed as glucose", "builds muscle"]) }),
      Object.freeze({ label: "High-fibre food", accepted: Object.freeze(["beans", "peas", "vegetables", "whole grains", "wholegrain bread", "fruit with edible skin", "guava", "oats"]), knownAnswers: Object.freeze(["meat", "fish", "eggs", "sugar"]) }),
    ]),
    sourceNote: "Dietary fibre adds bulk and supports movement through the gut. Accept the listed high-fibre food examples; unfamiliar examples remain for review.",
  }),
  "hsb-2009-mj-p2-q8-p2": Object.freeze({
    paperId: "hsb-2009-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Biodegradable", accepted: Object.freeze(["food scraps", "food waste", "leaves", "paper", "untreated wood", "apple core"]), knownAnswers: Object.freeze(["glass", "plastic", "metal", "aluminium can"]) }),
      Object.freeze({ label: "Non-biodegradable", accepted: Object.freeze(["glass", "plastic", "plastic bottle", "metal", "aluminium can", "tin can"]), knownAnswers: Object.freeze(["food scraps", "leaves", "paper", "untreated wood"]) }),
    ]),
    sourceNote: "Credit one biodegradable material and one non-biodegradable material in their respective fields. Unlisted examples remain for human review.",
  }),
  "hsb-2026-mj-p2-q1-p2": Object.freeze({
    paperId: "hsb-2026-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Narcotic", accepted: Object.freeze(["heroin"]), knownAnswers: Object.freeze(["ecstasy"]) }),
      Object.freeze({ label: "Hallucinogen", accepted: Object.freeze(["ecstasy"]), knownAnswers: Object.freeze(["heroin"]) }),
    ]),
    sourceNote: "Figure 1 identifies heroin as the narcotic and ecstasy as the hallucinogen; the two fields are marked separately.",
  }),
  "hsb-2026-mj-p2-q1-p3": Object.freeze({
    paperId: "hsb-2026-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Most used", accepted: Object.freeze(["alcohol"]), knownAnswers: Object.freeze(["ecstasy"]) }),
      Object.freeze({ label: "Least used", accepted: Object.freeze(["ecstasy"]), knownAnswers: Object.freeze(["alcohol"]) }),
    ]),
    sourceNote: "Figure 1 shows alcohol as the most used and ecstasy as the least used category; each labelled field is marked separately.",
  }),
  "hsb-2023-jan-p2-q3-p4": Object.freeze({
    paperId: "hsb-2023-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "(i) Urbanization", accepted: Object.freeze(["b", "B"]), knownAnswers: Object.freeze(["a", "c", "d"]) }),
      Object.freeze({ label: "(ii) Deforestation", accepted: Object.freeze(["c", "C"]), knownAnswers: Object.freeze(["a", "b", "d"]) }),
      Object.freeze({ label: "(iii) Factory exhaust", accepted: Object.freeze(["d", "D"]), knownAnswers: Object.freeze(["a", "b", "c"]) }),
      Object.freeze({ label: "(iv) Dams", accepted: Object.freeze(["a", "A"]), knownAnswers: Object.freeze(["b", "c", "d"]) }),
    ]),
    sourceNote: "The four water-cycle impacts map to B, C, D and A respectively: urbanization increases runoff/reduces groundwater storage; deforestation reduces transpiration and increases erosion; factory exhaust changes cloud formation/precipitation in the source model; dams increase water surface area and evaporation.",
  }),
  "hsb-2023-jan-p2-q4-p1": Object.freeze({
    paperId: "hsb-2023-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Phenotype", accepted: Object.freeze([
        "observable characteristics", "observable traits", "observable characteristics of an organism produced by genotype and environment",
      ]), knownAnswers: Object.freeze(["two identical alleles for a gene"]) }),
      Object.freeze({ label: "Homozygous", accepted: Object.freeze([
        "two identical alleles for a gene", "having two identical alleles", "both alleles are the same",
      ]), knownAnswers: Object.freeze(["observable characteristics of an organism"]) }),
    ]),
    sourceNote: "The digitized source prompt asks for phenotype as observable characteristics and homozygous as having two identical alleles for a gene. Each SPARK-authored definition is marked in its own field.",
  }),
  "hsb-2023-jan-p2-q4-p3": Object.freeze({
    paperId: "hsb-2023-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Ned's genotype", accepted: Object.freeze(["XʰY", "XhY", "X^hY", "Xʰ Y", "Xh Y"]), knownAnswers: Object.freeze(["XᴴY", "XHY", "X^HY"]), caseSensitive: true }),
      Object.freeze({ label: "Brian's genotype", accepted: Object.freeze(["XᴴY", "XHY", "X^HY", "Xᴴ Y", "XH Y"]), knownAnswers: Object.freeze(["XʰY", "XhY", "X^hY"]), caseSensitive: true }),
    ]),
    sourceNote: "For the source's X-linked model, Ned is XʰY and Brian is XᴴY. Accept the printed superscript or plain-text notation; the two genotypes are marked separately.",
  }),
  "hsb-2025-jan-p2-q3-p2": Object.freeze({
    paperId: "hsb-2025-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Favourable traits", accepted: Object.freeze(["favourable", "favorable"]), knownAnswers: Object.freeze(["disadvantageous", "yield"]) }),
      Object.freeze({ label: "Process", accepted: Object.freeze(["natural selection"]), knownAnswers: Object.freeze(["artificial selection", "disadvantageous"]) }),
      Object.freeze({ label: "Next generation", accepted: Object.freeze(["generation", "next generation"]), knownAnswers: Object.freeze(["parents", "yield"]) }),
      Object.freeze({ label: "Adaptation", accepted: Object.freeze(["adapt", "adapt to their environment", "adaptation"]), knownAnswers: Object.freeze(["yield", "parents"]) }),
    ]),
    sourceNote: "The paragraph's four blanks are favourable traits, natural selection, generation and adapt. Each word is marked in its own field.",
  }),
  "hsb-2025-jan-p2-q4-p5": Object.freeze({
    paperId: "hsb-2025-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "First product", accepted: Object.freeze(["glucose", "sugar"]), knownAnswers: Object.freeze(["carbon dioxide", "water"]) }),
      Object.freeze({ label: "Second product", accepted: Object.freeze(["oxygen", "oxygen gas"]), knownAnswers: Object.freeze(["carbon dioxide", "water"]) }),
    ]),
    sourceNote: "The products in the printed photosynthesis equation are glucose and oxygen, matched to their labelled positions.",
  }),
  "hsb-2025-jan-p2-q6-p3": Object.freeze({
    paperId: "hsb-2025-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Location X", accepted: Object.freeze(["agriculture", "agricultural", "agricultural land use", "farming"]), knownAnswers: Object.freeze(["residential", "urban"]) }),
      Object.freeze({ label: "Location Y", accepted: Object.freeze(["residential", "urban", "residential land use", "urban residential"]), knownAnswers: Object.freeze(["agriculture", "farming"]) }),
    ]),
    sourceNote: "The source graphs point to agricultural land use at X (fertilizer is the largest pollutant category) and residential/urban land use at Y (sewage is largest). These are supported inferences from the supplied data.",
  }),
  "hsb-2024-mj-p2-q2-p2": Object.freeze({
    paperId: "hsb-2024-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Movement tissue", accepted: Object.freeze(["c", "muscle tissue", "muscle"]), knownAnswers: Object.freeze(["a", "epithelial tissue"]) }),
      Object.freeze({ label: "Surface-protection tissue", accepted: Object.freeze(["a", "epithelial tissue", "epithelium"]), knownAnswers: Object.freeze(["c", "muscle tissue"]) }),
    ]),
    sourceNote: "Using the source's letter labels, muscle tissue C is responsible for movement and epithelial tissue A protects body surfaces.",
  }),
  "hsb-2024-mj-p2-q3-p3": Object.freeze({
    paperId: "hsb-2024-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Sign", accepted: Object.freeze(["fever", "rash", "visible rash", "measured fever"]), knownAnswers: Object.freeze(["headache", "muscle ache"]) }),
      Object.freeze({ label: "Symptom", accepted: Object.freeze(["headache", "headaches", "muscle ache", "muscle aches", "chills"]), knownAnswers: Object.freeze(["visible rash"]) }),
    ]),
    sourceNote: "In the source's sign/symptom distinction, fever or a visible rash can be observed/measured as a sign; headache, muscle aches or chills are reported symptoms.",
  }),
  "hsb-2024-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2024-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Structure A", accepted: Object.freeze(["aorta"]), knownAnswers: Object.freeze(["pulmonary artery", "vena cava"]) }),
      Object.freeze({ label: "Region B", accepted: Object.freeze(["left atrium", "left atrium of the heart"]), knownAnswers: Object.freeze(["right atrium", "left ventricle"]) }),
    ]),
    sourceNote: "In Figure 3, label A is the aorta and region B is the left atrium. The diagram is shown from the body's front, so anatomical left appears on the viewer's right.",
  }),
  "hsb-2024-mj-p2-q6-p5": Object.freeze({
    paperId: "hsb-2024-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Ultrafiltration", accepted: Object.freeze(["glomerulus", "bowman's capsule", "glomerulus into bowman's capsule"]), knownAnswers: Object.freeze(["proximal convoluted tubule", "collecting duct"]) }),
      Object.freeze({ label: "Reabsorption", accepted: Object.freeze(["proximal convoluted tubule", "kidney tubules", "nephron tubules", "renal tubules"]), knownAnswers: Object.freeze(["glomerulus", "bowman's capsule"]) }),
    ]),
    sourceNote: "Ultrafiltration takes place at the glomerulus into Bowman's capsule; selective reabsorption occurs along nephron tubules, especially the proximal convoluted tubule.",
  }),
  "hsb-2024-jan-p2-q5-p1": Object.freeze({
    paperId: "hsb-2024-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Mitosis daughter cell", accepted: Object.freeze(["46", "forty six"]), knownAnswers: Object.freeze(["23", "twenty three"]) }),
      Object.freeze({ label: "Meiosis gamete", accepted: Object.freeze(["23", "twenty three"]), knownAnswers: Object.freeze(["46", "forty six"]) }),
    ]),
    sourceNote: "A typical human cell has 46 chromosomes after mitosis; a gamete has 23 after meiosis.",
  }),
  "hsb-2023-mj-p2-q3-p2": Object.freeze({
    paperId: "hsb-2023-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "White blood cells", accepted: Object.freeze(["defend against pathogens", "fight infection", "destroy pathogens", "produce antibodies"]) , knownAnswers: Object.freeze(["transport oxygen", "form blood clots"]) }),
      Object.freeze({ label: "Plasma", accepted: Object.freeze(["transports dissolved substances", "transports nutrients and wastes", "transports substances and distributes heat", "liquid transports substances in the blood"]) , knownAnswers: Object.freeze(["forms blood clots", "destroys pathogens"]) }),
      Object.freeze({ label: "Platelets", accepted: Object.freeze(["help blood clot", "blood clotting", "form a clot", "reduce blood loss"]) , knownAnswers: Object.freeze(["transport oxygen", "produce antibodies"]) }),
    ]),
    sourceNote: "Match each blood component to its function: white blood cells defend against pathogens; plasma transports dissolved substances/heat; platelets help form clots.",
  }),
  "hsb-2023-mj-p2-q4-p2": Object.freeze({
    paperId: "hsb-2023-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Protein", accepted: Object.freeze(["growth and repair", "growth", "repair of tissues", "makes enzymes and body structures"]) , knownAnswers: Object.freeze(["vision", "haemoglobin formation"]) }),
      Object.freeze({ label: "Vitamin A", accepted: Object.freeze(["vision", "healthy vision", "maintains epithelial tissues", "healthy epithelial tissues"]) , knownAnswers: Object.freeze(["haemoglobin formation", "bone mineralization"]) }),
      Object.freeze({ label: "Iron", accepted: Object.freeze(["haemoglobin formation", "hemoglobin formation", "forms haemoglobin", "forms hemoglobin"]) , knownAnswers: Object.freeze(["vision", "bone mineralization"]) }),
      Object.freeze({ label: "Calcium", accepted: Object.freeze(["strong bones and teeth", "bone and teeth formation", "muscle contraction", "nerve function"]) , knownAnswers: Object.freeze(["haemoglobin formation", "vision"]) }),
    ]),
    sourceNote: "Match each nutrient to a valid body function: protein supports growth/repair, vitamin A supports vision/epithelia, iron is needed for haemoglobin, and calcium supports bones/teeth and muscle/nerve function.",
  }),
  "hsb-2022-mj-p2-q1-p1": Object.freeze({
    paperId: "hsb-2022-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Blood component A", accepted: Object.freeze(["platelet", "platelets", "thrombocyte", "thrombocytes"]), knownAnswers: Object.freeze(["red blood cell", "white blood cell"]) }),
      Object.freeze({ label: "Function", accepted: Object.freeze(["helps form a clot", "blood clotting", "reduces blood loss", "forms a platelet plug"]) , knownAnswers: Object.freeze(["transports oxygen", "defends against pathogens"]) }),
    ]),
    sourceNote: "Figure 1 label A identifies a platelet (thrombocyte), which helps form a clot and reduce blood loss.",
  }),
  "hsb-2022-mj-p2-q2-p2": Object.freeze({
    paperId: "hsb-2022-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Carbon cycle X", accepted: Object.freeze(["photosynthesis", "carbon fixation by photosynthesis"]) , knownAnswers: Object.freeze(["respiration", "combustion"]) }),
      Object.freeze({ label: "Carbon cycle Y", accepted: Object.freeze(["plant respiration", "respiration by plants", "respiration"]) , knownAnswers: Object.freeze(["photosynthesis", "combustion"]) }),
      Object.freeze({ label: "Carbon cycle Z", accepted: Object.freeze(["fossil fuel combustion", "combustion", "burning fossil fuels"]) , knownAnswers: Object.freeze(["photosynthesis", "respiration"]) }),
    ]),
    sourceNote: "The source diagram labels X as photosynthesis/carbon fixation, Y as plant respiration and Z as factory fossil-fuel combustion. Its caption incorrectly attributes carbon fixation to consumers; do not teach consumers photosynthesize.",
  }),
  "hsb-2021-mj-p2-q3-p2": Object.freeze({
    paperId: "hsb-2021-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Mechanism", accepted: Object.freeze(["negative feedback"]) , knownAnswers: Object.freeze(["positive feedback"]) }),
      Object.freeze({ label: "Example", accepted: Object.freeze(["control of body temperature", "temperature regulation", "thermoregulation"]) , knownAnswers: Object.freeze(["childbirth"]) }),
    ]),
    sourceNote: "The paragraph describes negative feedback; regulation of body temperature is the example from the word list.",
  }),
  "hsb-2021-jan-p2-q1-p1": Object.freeze({
    paperId: "hsb-2021-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Process A", accepted: Object.freeze(["ventilation", "breathing", "movement of air into and out of lungs"]) , knownAnswers: Object.freeze(["gas exchange", "diffusion"]) }),
      Object.freeze({ label: "Process B", accepted: Object.freeze(["gas exchange", "diffusion between alveoli and blood", "gaseous exchange by diffusion"]) , knownAnswers: Object.freeze(["ventilation", "breathing"]) }),
    ]),
    sourceNote: "In the source diagrams, A is ventilation (breathing) and B is gas exchange by diffusion between alveolar air and blood.",
  }),
  "hsb-2020-jan-p2-q1-p1": Object.freeze({
    paperId: "hsb-2020-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Producer", accepted: Object.freeze(["mango tree", "mango plant"]) , knownAnswers: Object.freeze(["mouse", "hawk", "blackbird"]) }),
      Object.freeze({ label: "Herbivore", accepted: Object.freeze(["mouse"]) , knownAnswers: Object.freeze(["mango tree", "hawk", "blackbird"]) }),
      Object.freeze({ label: "Carnivore", accepted: Object.freeze(["hawk"]) , knownAnswers: Object.freeze(["mango tree", "mouse", "blackbird"]) }),
      Object.freeze({ label: "Omnivore", accepted: Object.freeze(["blackbird"]) , knownAnswers: Object.freeze(["mango tree", "mouse", "hawk"]) }),
    ]),
    sourceNote: "The source table identifies the mango tree as producer, mouse as herbivore, hawk as carnivore and blackbird as omnivore.",
  }),
  "hsb-2019-mj-p2-q3-p1": Object.freeze({
    paperId: "hsb-2019-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Structure A", accepted: Object.freeze(["iris"]), knownAnswers: Object.freeze(["retina", "cornea", "lens", "optic nerve"]) }),
      Object.freeze({ label: "Structure B", accepted: Object.freeze(["retina"]), knownAnswers: Object.freeze(["iris", "cornea", "lens", "optic nerve"]) }),
    ]),
    sourceNote: "The supplied cross-section labels A as the iris and B as the retina; those figure-specific positions are separately marked.",
  }),
  "hsb-2019-mj-p2-q3-p3": Object.freeze({
    paperId: "hsb-2019-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Eye disease", accepted: Object.freeze(["night blindness", "nyctalopia"]), knownAnswers: Object.freeze(["scurvy", "rickets", "beriberi"]) }),
      Object.freeze({ label: "Deficient vitamin", accepted: Object.freeze(["vitamin a", "vitamin a deficiency"]), knownAnswers: Object.freeze(["vitamin c", "vitamin d", "vitamin b1", "thiamine"]) }),
    ]),
    sourceNote: "The source guidance identifies night blindness (nyctalopia) with vitamin A deficiency. Each response field earns its own mark; unlisted answers remain for human review.",
  }),
  "hsb-2019-mj-p2-q3-p5": Object.freeze({
    paperId: "hsb-2019-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Ciliary muscles", accepted: Object.freeze(["relax", "the ciliary muscles relax"]), knownAnswers: Object.freeze(["contract", "the ciliary muscles contract"]) }),
      Object.freeze({ label: "Lens", accepted: Object.freeze(["thinner", "less convex", "becomes thinner", "becomes less convex"]), knownAnswers: Object.freeze(["thicker", "more convex", "becomes thicker", "becomes more convex"]) }),
    ]),
    sourceNote: "For distant focus in the source's simplified accommodation model, ciliary muscles relax and the lens becomes thinner/less convex; each structure is marked separately.",
  }),
  "hsb-2022-mj-p2-q4-p3": Object.freeze({
    paperId: "hsb-2022-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Healthy trend", accepted: Object.freeze(["cigarette smoking decreased", "cigarette smoking fell", "smoking decreased", "smoking fell"]), knownAnswers: Object.freeze(["cigarette smoking increased", "vaping increased", "vaping rose"]) }),
      Object.freeze({ label: "Unhealthy trend", accepted: Object.freeze(["vaping increased", "vaping rose", "vaping increased among students"]), knownAnswers: Object.freeze(["vaping decreased", "cigarette smoking decreased", "smoking fell"]) }),
    ]),
    sourceNote: "The source graph shows cigarette smoking falling from 36.5% to 7.6% and vaping rising from 16.3% to 26.7% over the plotted years. Credit only a matching direction for each labelled trend.",
  }),
  "hsb-2022-mj-p2-q6-p2": Object.freeze({
    paperId: "hsb-2022-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Spinal reflex", accepted: Object.freeze(["withdrawing a hand from a hot object", "withdrawal from a hot object", "knee jerk", "knee-jerk reflex"]), knownAnswers: Object.freeze(["blinking", "pupil constriction in bright light"]) }),
      Object.freeze({ label: "Cranial reflex", accepted: Object.freeze(["blinking", "blink reflex", "pupil constriction in bright light", "pupillary reflex"]), knownAnswers: Object.freeze(["withdrawing a hand from a hot object", "knee jerk", "knee-jerk reflex"]) }),
    ]),
    sourceNote: "Examples are matched by pathway: withdrawal and knee-jerk reflexes are spinal; blinking and pupillary light responses are cranial.",
  }),
  "hsb-2018-mj-p2-q2-p2": Object.freeze({
    paperId: "hsb-2018-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Process C", accepted: Object.freeze(["fertilization", "fertilisation"]), knownAnswers: Object.freeze(["implantation", "ovulation"]) }),
      Object.freeze({ label: "Process D", accepted: Object.freeze(["implantation"]), knownAnswers: Object.freeze(["fertilization", "fertilisation", "ovulation"]) }),
    ]),
    sourceNote: "In Figure 6, C marks fertilization in the oviduct and D marks implantation in the uterine lining; the process labels are separately marked.",
  }),
  "hsb-2018-mj-p2-q4-p2": Object.freeze({
    paperId: "hsb-2018-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Protein synthesis", accepted: Object.freeze(["c", "letter c"]), knownAnswers: Object.freeze(["a", "b"]) }),
      Object.freeze({ label: "Energy generation", accepted: Object.freeze(["a", "letter a"]), knownAnswers: Object.freeze(["b", "c"]) }),
      Object.freeze({ label: "Encloses cell contents", accepted: Object.freeze(["b", "letter b"]), knownAnswers: Object.freeze(["a", "c"]) }),
    ]),
    sourceNote: "The source figure labels ribosomes C (protein synthesis), mitochondrion A (energy release) and cell membrane B (encloses contents). The functional matches are marked positionally.",
  }),
  "hsb-2017-mj-p2-q1-p6": Object.freeze({
    paperId: "hsb-2017-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Vitamin C deficiency", accepted: Object.freeze(["scurvy"]), knownAnswers: Object.freeze(["rickets", "night blindness"]) }),
      Object.freeze({ label: "Iron deficiency", accepted: Object.freeze(["iron-deficiency anaemia", "iron deficiency anaemia", "iron-deficiency anemia", "iron deficiency anemia", "anaemia", "anemia"]), knownAnswers: Object.freeze(["scurvy", "rickets", "night blindness"]) }),
      Object.freeze({ label: "Vitamin D deficiency", accepted: Object.freeze(["rickets", "osteomalacia"]), knownAnswers: Object.freeze(["scurvy", "anaemia", "anemia", "night blindness"]) }),
    ]),
    sourceNote: "The source asks for deficiency diseases: vitamin C—scurvy; iron—iron-deficiency anaemia; vitamin D—rickets (or osteomalacia in adults). Each nutrient field is marked separately.",
  }),
  "hsb-2015-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2015-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Chambers contract", accepted: Object.freeze(["systole"]), knownAnswers: Object.freeze(["diastole"]) }),
      Object.freeze({ label: "Chambers relax", accepted: Object.freeze(["diastole"]), knownAnswers: Object.freeze(["systole"]) }),
    ]),
    sourceNote: "The source provides the terms in brackets: chamber contraction is systole and relaxation is diastole.",
  }),
  "hsb-2014-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2014-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Chromosome number after meiosis", accepted: Object.freeze(["halved", "reduced by half", "is halved", "reduced"]), knownAnswers: Object.freeze(["doubled", "unchanged"]) }),
      Object.freeze({ label: "Chromosomes in each human gamete", accepted: Object.freeze(["23", "twenty-three", "twenty three"]), knownAnswers: Object.freeze(["46", "forty-six", "forty six"]) }),
    ]),
    sourceNote: "Meiosis halves the chromosome number; human gametes contain 23 chromosomes. Both source sentence blanks are marked independently.",
  }),
  "hsb-2020-mj-p2-q3-p2": Object.freeze({
    paperId: "hsb-2020-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Missing hormone", accepted: Object.freeze(["follicle-stimulating hormone", "fsh"]), knownAnswers: Object.freeze(["luteinising hormone", "lh", "adrenalin", "insulin"]) }),
      Object.freeze({ label: "Function of adrenalin", accepted: Object.freeze(["increases heart rate", "increases cardiac output", "raises blood glucose", "mobilises energy", "mobilizes energy", "increases breathing rate"]), knownAnswers: Object.freeze(["lowers heart rate", "lowers blood glucose", "stimulates insulin release"]) }),
    ]),
    sourceNote: "The table asks for FSH and one function of adrenalin. Accept common correct acute stress responses; this narrow positional rule leaves other valid formulations for review.",
  }),
  "hsb-2020-jan-p2-q1-p2": Object.freeze({
    paperId: "hsb-2020-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Energy enters food chain", accepted: Object.freeze(["photosynthesis", "light energy captured by photosynthesis", "photosynthesis by producers"]), knownAnswers: Object.freeze(["respiration", "heat loss"]) }),
      Object.freeze({ label: "Energy leaves food chain", accepted: Object.freeze(["heat", "released as heat during respiration", "heat from respiration", "respiration releases heat"]), knownAnswers: Object.freeze(["photosynthesis", "stored in glucose"]) }),
    ]),
    sourceNote: "Energy enters through photosynthesis by producers and leaves usable trophic transfers largely as heat released during respiration/metabolism.",
  }),
  "hsb-2020-jan-p2-q3-p1": Object.freeze({
    paperId: "hsb-2020-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Organ A", accepted: Object.freeze(["pituitary gland", "pituitary"]), knownAnswers: Object.freeze(["thyroid gland", "adrenal gland", "ovary", "testis"]) }),
      Object.freeze({ label: "Organ C", accepted: Object.freeze(["ovaries", "ovary"]), knownAnswers: Object.freeze(["pituitary gland", "pituitary", "thyroid gland", "testis"]) }),
    ]),
    sourceNote: "Figure 6's labelled gland diagram identifies A as the pituitary and C as the ovaries; accept singular/plural naming for the paired organs.",
  }),
  "hsb-2018-mj-p2-q1-p1": Object.freeze({
    paperId: "hsb-2018-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Structure A", accepted: Object.freeze(["larynx", "voice box"]), knownAnswers: Object.freeze(["trachea", "bronchus", "bronchiole"]) }),
      Object.freeze({ label: "Structure B", accepted: Object.freeze(["bronchus", "bronchial tube"]), knownAnswers: Object.freeze(["larynx", "trachea", "bronchiole"]) }),
    ]),
    sourceNote: "The source's leader lines point to the larynx at A and a bronchus at B. Bronchiole is listed as a wrong adjacent structure; any other naming remains provisional.",
  }),
  "hsb-2017-mj-p2-q2-p1": Object.freeze({
    paperId: "hsb-2017-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Heart label X", accepted: Object.freeze(["tricuspid valve", "tricuspid"]), knownAnswers: Object.freeze(["bicuspid valve", "mitral valve", "pulmonary valve", "aortic valve"]) }),
      Object.freeze({ label: "Heart label Y", accepted: Object.freeze(["left atrium", "left atrium of the heart"]), knownAnswers: Object.freeze(["right atrium", "left ventricle", "right ventricle"]) }),
    ]),
    sourceNote: "In Figure 1, X is the tricuspid valve and Y is the left atrium. The diagram is shown from the front, so anatomical left is the viewer's right.",
  }),
  "hsb-2014-mj-p2-q2-p2": Object.freeze({
    paperId: "hsb-2014-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Function of C", accepted: Object.freeze(["photosynthesis", "carries out photosynthesis", "absorbs light for photosynthesis"]), knownAnswers: Object.freeze(["aerobic respiration", "releases energy by respiration"]) }),
      Object.freeze({ label: "Function of D", accepted: Object.freeze(["aerobic respiration", "releases energy by aerobic respiration", "releases usable energy by respiration"]), knownAnswers: Object.freeze(["photosynthesis", "absorbs light energy"]) }),
    ]),
    sourceNote: "Figure 2 labels C as a chloroplast and D as a mitochondrion. Their core functions are photosynthesis and aerobic respiration respectively.",
  }),
  "hsb-2014-jan-p2-q2-p1": Object.freeze({
    paperId: "hsb-2014-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Blood cell A", accepted: Object.freeze(["white blood cell", "white blood cells", "leukocyte", "leucocyte"]), knownAnswers: Object.freeze(["red blood cell", "erythrocyte", "platelet"]) }),
      Object.freeze({ label: "Blood cell B", accepted: Object.freeze(["red blood cell", "red blood cells", "erythrocyte", "erythrocytes"]), knownAnswers: Object.freeze(["white blood cell", "leukocyte", "leucocyte", "platelet"]) }),
    ]),
    sourceNote: "The blood-cell micrograph labels A as a white blood cell and B as a red blood cell; standard cell-name synonyms are accepted in their matching fields.",
  }),
  "hsb-2021-mj-p2-q1-p1": Object.freeze({
    paperId: "hsb-2021-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Order: baby expelled head first", accepted: Object.freeze(["3", "three"]), knownAnswers: Object.freeze(["1", "one", "2", "two", "4", "four"]) }),
      Object.freeze({ label: "Order: release of oxytocin", accepted: Object.freeze(["1", "one"]), knownAnswers: Object.freeze(["2", "two", "3", "three", "4", "four"]) }),
      Object.freeze({ label: "Order: contractions move the baby through cervix and vagina", accepted: Object.freeze(["2", "two"]), knownAnswers: Object.freeze(["1", "one", "3", "three", "4", "four"]) }),
      Object.freeze({ label: "Order: placenta expelled", accepted: Object.freeze(["4", "four"]), knownAnswers: Object.freeze(["1", "one", "2", "two", "3", "three"]) }),
    ]),
    sourceNote: "The source table orders the birth sequence as oxytocin release (1), contractions and passage through the birth canal (2), baby expelled (3), and placenta expelled (4). Each row is checked in its own field.",
  }),
  "hsb-2021-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2021-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Order: air is mixed into tanks", accepted: Object.freeze(["3", "three"]), knownAnswers: Object.freeze(["1", "one", "2", "two", "4", "four", "5", "five"]) }),
      Object.freeze({ label: "Order: disposal of effluent", accepted: Object.freeze(["5", "five"]), knownAnswers: Object.freeze(["1", "one", "2", "two", "3", "three", "4", "four"]) }),
      Object.freeze({ label: "Order: removal of non-biodegradable material", accepted: Object.freeze(["1", "one"]), knownAnswers: Object.freeze(["2", "two", "3", "three", "4", "four", "5", "five"]) }),
      Object.freeze({ label: "Order: microorganisms break down organic material", accepted: Object.freeze(["4", "four"]), knownAnswers: Object.freeze(["1", "one", "2", "two", "3", "three", "5", "five"]) }),
      Object.freeze({ label: "Supplied order: grit and sand settle", marks: 0, accepted: Object.freeze(["2", "two"]), knownAnswers: Object.freeze(["1", "one", "3", "three", "4", "four", "5", "five"]) }),
    ]),
    sourceNote: "The source lists sewage-treatment stages in order: screening (1), grit removal (2, already supplied), aeration (3), microbial treatment (4), and effluent disposal (5). The source's dam-water heading conflicts with its listed sewage stages; this rule follows the printed table sequence and awards no mark for the supplied cell.",
  }),
  "hsb-2024-mj-p2-q2-p1": Object.freeze({
    paperId: "hsb-2024-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Response to a stimulus", accepted: Object.freeze(["sensitivity", "irritability", "responsiveness"]), knownAnswers: Object.freeze(["excretion", "respiration", "egestion"]) }),
      Object.freeze({ label: "Removal of metabolic waste", accepted: Object.freeze(["excretion"]), knownAnswers: Object.freeze(["egestion", "respiration", "sensitivity"]) }),
      Object.freeze({ label: "Release of energy from food", accepted: Object.freeze(["respiration"]), knownAnswers: Object.freeze(["excretion", "egestion", "sensitivity"]) }),
      Object.freeze({ label: "Removal of undigested waste", accepted: Object.freeze(["egestion", "egest"]), knownAnswers: Object.freeze(["excretion", "respiration", "sensitivity"]) }),
    ]),
    sourceNote: "The four definitions correspond to sensitivity, excretion, respiration and egestion. The final field is egestion of undigested food, distinct from excretion of metabolic waste.",
  }),
  "hsb-2009-jan-p2-q8-p1": Object.freeze({
    paperId: "hsb-2009-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "First blank: gene molecule", accepted: Object.freeze(["dna", "deoxyribonucleic acid"]), knownAnswers: Object.freeze(["rna", "chromosome", "ribosome", "cytoplasm", "nucleus"]) }),
      Object.freeze({ label: "Second blank: structure DNA is arranged on", accepted: Object.freeze(["chromosome", "chromosomes"]), knownAnswers: Object.freeze(["rna", "ribosome", "cytoplasm", "nucleus"]) }),
      Object.freeze({ label: "Third blank: location", accepted: Object.freeze(["nucleus"]), knownAnswers: Object.freeze(["cytoplasm", "ribosome", "chromosome", "rna"]) }),
    ]),
    sourceNote: "The source provides a word list. The intended sequence is DNA, chromosome, nucleus; a gene is a segment of DNA on a chromosome in the nucleus.",
  }),
  "hsb-2009-mj-p2-q5-p4": Object.freeze({
    paperId: "hsb-2009-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Dengue pathogen", accepted: Object.freeze(["dengue virus"]), knownAnswers: Object.freeze(["bacterium", "fungus", "parasite", "dengue mosquito"]) }),
      Object.freeze({ label: "Dengue vector", accepted: Object.freeze(["aedes mosquito", "female aedes mosquito", "aedes aegypti mosquito", "infected female aedes mosquito"]), knownAnswers: Object.freeze(["housefly", "rat", "dengue virus", "bacterium"]) }),
    ]),
    sourceNote: "Dengue is caused by dengue virus and transmitted by an infected female Aedes mosquito. Unfamiliar alternatives remain for human review rather than being rejected automatically.",
  }),
  "hsb-2012-mj-p2-q2-p5": Object.freeze({
    paperId: "hsb-2012-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "First blank: organism living in or on another", accepted: Object.freeze(["parasite"]), knownAnswers: Object.freeze(["predator", "host", "prey"]) }),
      Object.freeze({ label: "Second blank: organism that captures, kills and feeds", accepted: Object.freeze(["predator"]), knownAnswers: Object.freeze(["parasite", "host", "prey"]) }),
    ]),
    sourceNote: "The first definition is parasite; the second is predator. The distinction follows the printed definitions, with the usual caveat that host outcomes can vary by parasite.",
  }),
  "hsb-2011-mj-p2-q4-p2": Object.freeze({
    paperId: "hsb-2011-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Ribcage direction one", accepted: Object.freeze(["up", "upward", "upwards"]), knownAnswers: Object.freeze(["down", "downward", "downwards"]) }),
      Object.freeze({ label: "Ribcage direction two", accepted: Object.freeze(["out", "outward", "outwards"]), knownAnswers: Object.freeze(["in", "inward", "inwards"]) }),
      Object.freeze({ label: "Diaphragm action", accepted: Object.freeze(["contracts", "contract", "tightens"]), knownAnswers: Object.freeze(["relaxes", "relax", "loosens"]) }),
    ]),
    sourceNote: "During inspiration the rib cage moves up and out while the diaphragm contracts. These are the source's three separate response fields.",
  }),
  "hsb-2005-mj-p2-q1-p1": Object.freeze({
    paperId: "hsb-2005-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "First blank: factor affecting diffusion rate", accepted: Object.freeze(["concentration gradient", "concentration difference", "steepness of the concentration gradient"]), knownAnswers: Object.freeze(["low concentration", "no concentration gradient"]) }),
      Object.freeze({ label: "Second blank: rate of movement", accepted: Object.freeze(["faster", "greater", "more rapid", "increases"]), knownAnswers: Object.freeze(["slower", "less rapid", "decreases"]) }),
    ]),
    sourceNote: "The source links a steeper concentration gradient with a faster net rate of simple diffusion, assuming other factors are unchanged.",
  }),
  "hsb-2005-mj-p2-q1-p5": Object.freeze({
    paperId: "hsb-2005-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Potato in distilled water", accepted: Object.freeze(["swell", "swells", "expand", "become firm", "gain water"]), knownAnswers: Object.freeze(["shrink", "shrivel", "lose water"]) }),
      Object.freeze({ label: "Potato after salt is added", accepted: Object.freeze(["shrink", "shrinks", "shrivel", "lose water", "become limp"]) , knownAnswers: Object.freeze(["swell", "expand", "gain water"]) }),
    ]),
    sourceNote: "In the source's osmosis setup, the potato gains water and firms up in distilled water; adding salt makes the surrounding solution more concentrated, so the potato loses water and shrinks.",
  }),
  "hsb-2005-mj-p2-q7-p1": Object.freeze({
    paperId: "hsb-2005-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Rhythm method", accepted: Object.freeze(["natural"]), knownAnswers: Object.freeze(["artificial", "surgical"]) }),
      Object.freeze({ label: "Contraceptive pills", accepted: Object.freeze(["artificial", "hormonal"]), knownAnswers: Object.freeze(["natural", "surgical"]) }),
    ]),
    sourceNote: "The rhythm method is natural; contraceptive pills are artificial/hormonal. This is the classification asked by the historical source.",
  }),
  "hsb-2006-mj-p2-q2-p1": Object.freeze({
    paperId: "hsb-2006-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "First blank: system consisting of brain and spinal cord", accepted: Object.freeze(["central"]), knownAnswers: Object.freeze(["peripheral", "autonomic", "motor", "sensory"]) }),
      Object.freeze({ label: "Second blank: system including nerves outside brain and spinal cord", accepted: Object.freeze(["peripheral"]), knownAnswers: Object.freeze(["central", "autonomic", "motor", "sensory"]) }),
    ]),
    sourceNote: "The nervous system is divided into the central nervous system (brain and spinal cord) and peripheral nervous system. ‘Automatic’ in the original option list is not the standard counterpart.",
  }),
  "hsb-2008-mj-p2-q8-p1": Object.freeze({
    paperId: "hsb-2008-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "First blank: purpose of cell division", accepted: Object.freeze(["growth"]), knownAnswers: Object.freeze(["reproduction", "respiration", "digestion"]) }),
      Object.freeze({ label: "Second blank: what new cells do for damaged cells", accepted: Object.freeze(["replace", "replacement"]), knownAnswers: Object.freeze(["reproduce", "remove", "digest"]) }),
      Object.freeze({ label: "Third blank: information passed to daughter cells", accepted: Object.freeze(["genetic information", "genes", "genetic material", "dna"]), knownAnswers: Object.freeze(["food", "energy", "oxygen"]) }),
    ]),
    sourceNote: "The source's intended words are growth, replace and genetic (information/material). The rule accepts the underlying biological term while preserving the three blank positions.",
  }),
  "hsb-2009-jan-p2-q2-p1": Object.freeze({
    paperId: "hsb-2009-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "First blank: particles moving through the membrane", accepted: Object.freeze(["water molecules", "water molecule", "water"]), knownAnswers: Object.freeze(["sugar molecules", "solute", "starch molecules"]) }),
      Object.freeze({ label: "Second blank: particles that do not pass through", accepted: Object.freeze(["sugar molecules", "sugar molecule", "solute", "sugar"]), knownAnswers: Object.freeze(["water molecules", "water molecule", "solvent"]) }),
    ]),
    sourceNote: "In the depicted osmosis setup, water molecules move through the selectively permeable membrane while sugar solute molecules remain in solution.",
  }),
  "hsb-2009-jan-p2-q4-p1": Object.freeze({
    paperId: "hsb-2009-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "First blank: nutrient transported by blood", accepted: Object.freeze(["glucose"]), knownAnswers: Object.freeze(["oxygen", "fats", "lymphocytes", "waste products"]) }),
      Object.freeze({ label: "Second blank: substance transported to cells", accepted: Object.freeze(["oxygen"]), knownAnswers: Object.freeze(["glucose", "fats", "lymphocytes", "waste products"]) }),
      Object.freeze({ label: "Third blank: material removed from cells", accepted: Object.freeze(["waste products", "wastes", "metabolic wastes"]), knownAnswers: Object.freeze(["oxygen", "glucose", "fats", "lymphocytes"]) }),
    ]),
    sourceNote: "The source's word list completes the statement as glucose, oxygen and waste products: blood transports nutrients and oxygen and carries waste away from cells.",
  }),
  "hsb-2009-mj-p2-q7-p4": Object.freeze({
    paperId: "hsb-2009-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "First blank: energy radiated by the Sun", accepted: Object.freeze(["light", "light energy"]), knownAnswers: Object.freeze(["heat", "co2", "carbon dioxide", "radiation"]) }),
      Object.freeze({ label: "Second blank: energy emitted by Earth's surface", accepted: Object.freeze(["heat", "infrared radiation", "infrared energy", "long wave radiation"]), knownAnswers: Object.freeze(["light", "co2", "carbon dioxide"]) }),
      Object.freeze({ label: "Third blank: energy retained in the atmosphere", accepted: Object.freeze(["heat", "infrared radiation", "infrared energy", "long wave radiation"]), knownAnswers: Object.freeze(["light", "co2", "carbon dioxide"]) }),
    ]),
    sourceNote: "The source's intended list answers are light, heat, heat. In current scientific wording, sunlight is mostly short-wave radiation and the surface emits long-wave infrared, part of which greenhouse gases absorb and re-emit; CO2 is not a solid blanket and does not stop all heat escaping.",
  }),
  "hsb-2011-jan-p2-q2-p1": Object.freeze({
    paperId: "hsb-2011-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "First blank: brain and spinal cord", accepted: Object.freeze(["central"]), knownAnswers: Object.freeze(["peripheral", "motor", "sensory", "spinal"]) }),
      Object.freeze({ label: "Second blank: cranial and spinal nerves", accepted: Object.freeze(["peripheral"]), knownAnswers: Object.freeze(["central", "motor", "sensory", "spinal"]) }),
      Object.freeze({ label: "Third blank: nerves paired with cranial nerves", accepted: Object.freeze(["spinal"]), knownAnswers: Object.freeze(["central", "peripheral", "motor", "sensory"]) }),
    ]),
    sourceNote: "The intended word-list answers are central nervous system, peripheral nervous system, and spinal nerves.",
  }),
  "hsb-2007-jan-p2-q5-p1": Object.freeze({
    paperId: "hsb-2007-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Diaphragm muscle action", accepted: Object.freeze(["contracts", "contract"]), knownAnswers: Object.freeze(["relaxes", "relax"]) }),
      Object.freeze({ label: "Supplied diaphragm movement", marks: 0, accepted: Object.freeze(["flattens / moves down", "flattens and moves down"]), knownAnswers: Object.freeze(["moves up", "curves upward"]) }),
      Object.freeze({ label: "External intercostal muscle action", accepted: Object.freeze(["contracts", "contract"]), knownAnswers: Object.freeze(["relaxes", "relax"]) }),
      Object.freeze({ label: "Supplied rib-cage movement", marks: 0, accepted: Object.freeze(["moves upward and outward", "moves up and out"]), knownAnswers: Object.freeze(["moves downward and inward", "moves down and in"]) }),
      Object.freeze({ label: "Thoracic volume change", accepted: Object.freeze(["increases", "increase", "increased"]), knownAnswers: Object.freeze(["decreases", "decrease", "reduced"]) }),
      Object.freeze({ label: "Thoracic pressure change", accepted: Object.freeze(["decreases", "decrease", "falls", "falls below atmospheric pressure"]), knownAnswers: Object.freeze(["increases", "increase", "rises"]) }),
    ]),
    sourceNote: "During inspiration the diaphragm and external intercostal muscles contract, thoracic volume increases, and intrathoracic pressure falls below atmospheric pressure. The two printed movements are supplied and carry zero marks.",
  }),
  "hsb-2017-mj-p2-q2-p3": Object.freeze({
    paperId: "hsb-2017-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "A: missing blood-cell name", accepted: Object.freeze(["red blood cell", "red blood cells", "erythrocyte", "erythrocytes"]), knownAnswers: Object.freeze(["white blood cell", "leukocyte", "platelet", "thrombocyte"]) }),
      Object.freeze({ label: "B: white blood-cell function", accepted: Object.freeze(["defends against pathogens", "defend against pathogens", "protects the body from infection", "produces antibodies", "engulfs pathogens"]), knownAnswers: Object.freeze(["transports oxygen", "clots blood", "carries carbon dioxide"]) }),
      Object.freeze({ label: "C: platelet shape", accepted: Object.freeze(["small cell fragments without a nucleus", "cell fragments without a nucleus", "small fragments without a nucleus", "fragments of cells without a nucleus"]), knownAnswers: Object.freeze(["biconcave disc", "large cell with a nucleus", "transports oxygen"]) }),
    ]),
    sourceNote: "The table describes A as a red blood cell, B as a white blood cell with a defence role, and C as platelets—small cell fragments without a nucleus that aid clotting.",
  }),
  "hsb-2022-mj-p2-q4-p2": Object.freeze({
    paperId: "hsb-2022-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Drug classified as a sedative", accepted: Object.freeze(["barbiturate", "barbiturates", "benzodiazepine", "benzodiazepines"]), knownAnswers: Object.freeze(["cocaine", "heroin", "cannabis"]) }),
      Object.freeze({ label: "Classification of heroin", accepted: Object.freeze(["opioid", "narcotic", "opioid narcotic", "depressant", "central nervous system depressant"]), knownAnswers: Object.freeze(["stimulant", "hallucinogen"]) }),
    ]),
    sourceNote: "A barbiturate or benzodiazepine is a sedative example. Heroin is an opioid/narcotic and a central-nervous-system depressant; the accepted terms reflect the source table's course-framework categories.",
  }),
  "hsb-2014-jan-p2-q4-p1": Object.freeze({
    paperId: "hsb-2014-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "First sewage component", accepted: Object.freeze(["human excreta", "excreta", "urine and faeces", "urine and feces", "faeces and urine", "feces and urine"]), knownAnswers: Object.freeze(["oxygen", "glucose", "sunlight"]) }),
      Object.freeze({ label: "Second sewage component", accepted: Object.freeze(["wastewater", "waste water", "used water", "sewage water"]), knownAnswers: Object.freeze(["oxygen", "glucose", "sunlight"]) }),
      Object.freeze({ label: "Household component", accepted: Object.freeze(["waste", "household waste", "rubbish", "refuse", "garbage", "domestic waste"]), knownAnswers: Object.freeze(["oxygen", "glucose", "sunlight"]) }),
    ]),
    sourceNote: "The intended components are human excreta, wastewater and household refuse/waste. Unlisted scientifically suitable phrasing remains for human review.",
  }),
  "hsb-2018-mj-p2-q2-p1": Object.freeze({
    paperId: "hsb-2018-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "A: organ name", accepted: Object.freeze(["ovary"]), knownAnswers: Object.freeze(["uterus", "oviduct", "fallopian tube", "vagina"]) }),
      Object.freeze({ label: "A: one function", accepted: Object.freeze(["produces ova", "produces eggs", "produces female gametes", "secretes oestrogen", "secretes estrogen", "produces reproductive hormones"]), knownAnswers: Object.freeze(["receives sperm", "forms birth canal", "carries urine"]) }),
      Object.freeze({ label: "B: organ name", accepted: Object.freeze(["vagina"]), knownAnswers: Object.freeze(["uterus", "ovary", "oviduct", "fallopian tube", "cervix"]) }),
      Object.freeze({ label: "B: one function", accepted: Object.freeze(["receives sperm", "birth canal", "forms the birth canal", "passage for menstrual flow", "allows menstrual flow to leave the body"]), knownAnswers: Object.freeze(["produces ova", "secretes oestrogen", "carries urine"]) }),
    ]),
    sourceNote: "Figure 5 label A points to an ovary and B to the vagina. The table awards a mark for each organ name and one matching function; functions must be placed under the correct label.",
  }),
});

const HSB_P2_AUTHORED_LABELLED_RULES = Object.fromEntries(
  Object.entries(HSB_P2_AUTHORED_POINT_RULES).filter(([, rule]) => rule.kind === "labelled"),
);
const HSB_P2_GRID_RULES_MANUAL = Object.freeze({
  "hsb-2008-mj-p2-q2-p1": Object.freeze({
    paperId: "hsb-2008-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Glycogen: plant/animal", accepted: Object.freeze(["absent present", "absent in plant present in animal", "plant absent animal present"]) , knownAnswers: Object.freeze(["present absent"]) }),
      Object.freeze({ label: "Cell wall: plant/animal", accepted: Object.freeze(["present absent", "present in plant absent in animal", "plant present animal absent"]) , knownAnswers: Object.freeze(["absent present"]) }),
      Object.freeze({ label: "Vacuole: plant/animal", accepted: Object.freeze(["large permanent present small temporary in animal", "large permanent vacuole in plant small temporary vacuoles in animal", "plant large permanent animal small temporary or none"]), knownAnswers: Object.freeze(["small temporary present large permanent in animal"]) }),
    ]),
    sourceNote: "Three row-level plant/animal cell comparisons from the source grid. The vacuole row accepts the standard school-level contrast; unfamiliar equivalent wording remains for human review.",
  }),
  "hsb-2018-mj-p2-q3-p1": Object.freeze({
    paperId: "hsb-2018-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "A: digestive organ", accepted: Object.freeze(["mouth", "oral cavity"]), knownAnswers: Object.freeze(["heart"]) }),
      Object.freeze({ label: "B: function of liver", accepted: Object.freeze(["produces bile", "makes bile", "secretes bile"]), knownAnswers: Object.freeze(["produces insulin"]) }),
      Object.freeze({ label: "C: digestive organ", accepted: Object.freeze(["large intestine", "colon"]), knownAnswers: Object.freeze(["small intestine"]) }),
    ]),
    sourceNote: "The three one-mark table blanks are the mouth/oral cavity, a function of the liver, and the large intestine. Preprinted functions are not rescored.",
  }),
  "hsb-2018-mj-p2-q4-p1": Object.freeze({
    paperId: "hsb-2018-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Nucleus: bacteria/animal/plant", accepted: Object.freeze(["absent present present", "no yes yes", "bacteria absent animal present plant present"]) , knownAnswers: Object.freeze(["present absent absent"]) }),
      Object.freeze({ label: "Cell wall: bacteria/animal/plant", accepted: Object.freeze(["present absent present", "yes no yes", "bacteria present animal absent plant present"]) , knownAnswers: Object.freeze(["absent present absent"]) }),
      Object.freeze({ label: "Cell membrane: bacteria/animal/plant", accepted: Object.freeze(["present present present", "yes yes yes", "present in all three"]), knownAnswers: Object.freeze(["present absent absent"]) }),
    ]),
    sourceNote: "Each of the three uncompleted rows is worth one mark. The source's ‘mucus membrane’ is interpreted as the intended cell/plasma membrane, present in all three cell types; no mark is deducted for that source wording.",
  }),
  "hsb-2021-jan-p2-q3-p4": Object.freeze({
    paperId: "hsb-2021-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Wilted plant", accepted: Object.freeze(["vacuole", "plant vacuole"]) , knownAnswers: Object.freeze(["mitochondria", "chloroplast"]) }),
      Object.freeze({ label: "Carbon-dioxide uptake", accepted: Object.freeze(["chloroplast", "chloroplasts"]) , knownAnswers: Object.freeze(["mitochondria", "vacuole"]) }),
    ]),
    sourceNote: "The two blank scenario fields are one mark each. A wilted plant points to loss of vacuole turgor; photosynthetic carbon-dioxide uptake occurs in chloroplasts.",
  }),
  "hsb-2025-jan-p2-q3-p5": Object.freeze({
    paperId: "hsb-2025-jan-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Influenza: antibiotic decision", accepted: Object.freeze(["no", "not indicated", "no antibiotics"]) , knownAnswers: Object.freeze(["yes"]) }),
      Object.freeze({ label: "Influenza: reason", accepted: Object.freeze(["viral infection antibiotics target bacteria", "influenza is caused by a virus antibiotics work against bacteria", "antibiotics do not treat viruses"]), knownAnswers: Object.freeze(["influenza is bacterial", "antibiotics treat viruses"]) }),
      Object.freeze({ label: "Syphilis: antibiotic decision", accepted: Object.freeze(["yes", "yes when prescribed", "yes prescribed antibiotics"]) , knownAnswers: Object.freeze(["no"]) }),
      Object.freeze({ label: "Syphilis: reason", accepted: Object.freeze(["bacterial infection treated with prescribed antibiotics", "syphilis is caused by bacteria and is treated with antibiotics prescribed by a clinician", "caused by treponema pallidum bacteria"]), knownAnswers: Object.freeze(["syphilis is viral", "antibiotics do not treat syphilis"]) }),
    ]),
    sourceNote: "The four one-mark fields match the paper's two antibiotic decisions and their reasons. Unfamiliar medically sound explanations remain for human review.",
  }),
  "hsb-2009-mj-p2-q11-p1": Object.freeze({
    paperId: "hsb-2009-mj-p2",
    fields: Object.freeze([
      Object.freeze({ label: "Meiosis in body or germ-line cells", accepted: Object.freeze(["germ line cells", "germ cells", "cells that form gametes", "reproductive cells"]) , knownAnswers: Object.freeze(["body cells", "normal body cells"]) }),
      Object.freeze({ label: "Meiosis chromosome number", accepted: Object.freeze(["haploid", "haploid number", "half the diploid number"]) , knownAnswers: Object.freeze(["diploid", "diploid number"]) }),
      Object.freeze({ label: "Mitosis genetic result", accepted: Object.freeze(["genetically similar cells", "genetically identical cells", "no genetic variation", "cells with the same genes"]) , knownAnswers: Object.freeze(["genetic variation", "genetically varied cells"]) }),
    ]),
    sourceNote: "The source table has three blanks worth one mark each: meiosis occurs in germ-line cells, produces haploid cells, and mitosis produces genetically similar cells. Answers are scored in their corresponding row only.",
  }),
});
export const HSB_P2_LABELLED_RULES = Object.freeze({
  ...HSB_P2_AUTHORED_LABELLED_RULES,
  ...HSB_P2_LABELLED_RULES_MANUAL,
});
export const HSB_P2_GRID_RULES = HSB_P2_GRID_RULES_MANUAL;

export const HSB_P2_EXACT_RULE_VERSION = "hsb-p2-exact-short-answer-v1";
export const HSB_P2_ENUMERATED_RULE_VERSION = "hsb-p2-enumerated-answer-v1";
export const HSB_P2_LABELLED_RULE_VERSION = "hsb-p2-labelled-answer-v1";
export const HSB_P2_GRID_RULE_VERSION = "hsb-p2-grid-answer-v1";
export const HSB_P2_VERBATIM_RULE_VERSION = "hsb-p2-verbatim-guide-v1";
export const HSB_P2_CREDIT_ALL_RULE_VERSION = "hsb-p2-source-credited-to-all-v1";

export function hsbVerbatimAnswerScore(value, rule) {
  const answer = hsbNormaliseExactAnswer(value);
  if (!answer) return { marks: 0, resolved: true, method: "hsb-blank-response" };
  if (rule.accepted.some(expected => hsbNormaliseExactAnswer(expected) === answer)) {
    return { marks: rule.maxMarks, resolved: true, method: "hsb-exact-complete-guide-answer" };
  }
  if ((rule.confirmedIncorrect || []).some(expected => hsbNormaliseExactAnswer(expected) === answer)) {
    return { marks: 0, resolved: true, method: "hsb-confirmed-source-incorrect" };
  }
  return { marks: 0, resolved: false, method: "hsb-rubric-review-required" };
}

// These source items are explicitly voided by the locally authored HSB
// guidance, which awards every candidate the full item marks regardless of
// what was written. They are not answer keys and must never be used elsewhere.
export const HSB_P2_CREDIT_ALL_RULES = Object.freeze({
  "hsb-2024-mj-p2-q1-p7": Object.freeze({
    paperId: "hsb-2024-mj-p2", marks: 2,
    sourceNote: "The SPARK-authored source scheme voids this underdetermined item and credits both marks to every candidate.",
  }),
  "hsb-2025-jan-p2-q3-p4": Object.freeze({
    paperId: "hsb-2025-jan-p2", marks: 1,
    sourceNote: "The SPARK-authored source scheme voids the ambiguous photograph item and credits the mark to every candidate.",
  }),
  "hsb-2026-mj-p2-q1-p4": Object.freeze({
    paperId: "hsb-2026-mj-p2", marks: 1,
    sourceNote: "The SPARK-authored source scheme voids the graph item because prescription status is not shown and credits every candidate.",
  }),
  "hsb-2026-mj-p2-q1-p5": Object.freeze({
    paperId: "hsb-2026-mj-p2", marks: 1,
    sourceNote: "The SPARK-authored source scheme voids the graph item because category overlap is unknown and credits every candidate.",
  }),
  "hsb-2026-mj-p2-q4-p5": Object.freeze({
    paperId: "hsb-2026-mj-p2", marks: 3,
    sourceNote: "The SPARK-authored source scheme voids the unclear meiosis labels and credits all three marks to every candidate.",
  }),
});

export function hsbNormaliseExactAnswer(value) {
  return String(value ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function hsbNormaliseCaseSensitiveLabel(value) {
  return String(value ?? "")
    .normalize("NFC")
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, "")
    .replace(/[^\p{L}\p{N}^]/gu, "");
}

export function hsbEnumeratedAnswerScore(value, rule) {
  const raw = String(value ?? "");
  const normalized = hsbNormaliseExactAnswer(raw);
  if (!normalized) return { marks: 0, resolved: true, method: "hsb-blank-response" };
  if ((rule.confirmedIncorrect || []).some(answer => hsbNormaliseExactAnswer(answer) === normalized)) {
    return { marks: 0, resolved: true, method: "hsb-enumerated-confirmed-incorrect" };
  }

  const matches = [];
  let remainder = normalized;
  const aliases = rule.accepted.flatMap(item => item.aliases.map(alias => ({ item, alias })))
    .sort((a, b) => b.alias.length - a.alias.length);
  for (const { item, alias } of aliases) {
    const key = hsbNormaliseExactAnswer(alias);
    const pattern = new RegExp(`\\b${key.replace(/ /g, "\\s+")}\\b`, "g");
    if (pattern.test(remainder)) {
      matches.push(item.id);
      pattern.lastIndex = 0;
      remainder = remainder.replace(pattern, " ").replace(/\s+/g, " ").trim();
    }
  }

  const harmless = new Set(["a", "an", "the", "and", "or", "while", "two", "one", "are", "is", "were", "was", "be", "being", "as", "such", "for", "example", "examples", "of", "clotting", "factor", "factors", "identified", "include", "including", "namely", "these", "following", "that", "herbivore", "carnivore"]);
  const unexplained = remainder.split(" ").filter(term => term && !harmless.has(term));
  if (unexplained.length) return { marks: 0, resolved: false, method: "hsb-enumerated-unmatched-wording" };

  const distinct = [...new Set(matches)];
  if (!distinct.length) return { marks: 0, resolved: false, method: "hsb-enumerated-no-recognised-answer" };
  const itemsById = new Map(rule.accepted.map(item => [item.id, item]));
  const groupMarks = new Map();
  let scoredMarks = 0;
  for (const id of distinct) {
    const item = itemsById.get(id);
    const limit = item?.group ? rule.groupLimits?.[item.group] : undefined;
    const already = item?.group ? (groupMarks.get(item.group) ?? 0) : 0;
    const credit = Math.min(item?.marks ?? 1, limit == null ? Infinity : Math.max(0, limit - already));
    if (item?.group) groupMarks.set(item.group, already + credit);
    scoredMarks += credit;
  }
  return {
    marks: Math.min(rule.expectedCount, scoredMarks),
    resolved: true,
    method: "hsb-enumerated-distinct-source-answers",
  };
}

export function hsbLabelledAnswerScore(value, rule) {
  let fields;
  try {
    fields = Array.isArray(value) ? value : JSON.parse(String(value ?? ""));
  } catch {
    return { marks: 0, resolved: false, method: "hsb-labelled-invalid-response" };
  }
  if (!Array.isArray(fields) || fields.length !== (rule.inputLength ?? rule.fields.length)) {
    return { marks: 0, resolved: false, method: "hsb-labelled-field-count-mismatch" };
  }
  let marks = 0;
  let unresolved = false;
  for (let index = 0; index < rule.fields.length; index += 1) {
    const field = rule.fields[index];
    if (Array.isArray(field.points) && field.points.length) {
      const scored = hsbEnumeratedAnswerScore(fields[index], {
        expectedCount: field.marks ?? field.points.reduce((sum, point) => sum + (point.marks ?? 1), 0),
        accepted: field.points,
        confirmedIncorrect: field.knownAnswers || [],
      });
      marks += scored.marks;
      if (!scored.resolved) unresolved = true;
      continue;
    }
    const normalize = field.caseSensitive ? hsbNormaliseCaseSensitiveLabel : hsbNormaliseExactAnswer;
    const response = normalize(fields[index]);
    if (!response) continue;
    if (field.accepted.some(answer => normalize(answer) === response)) {
      marks += field.marks ?? 1;
    } else if (!(field.knownAnswers || []).some(answer => normalize(answer) === response)) {
      unresolved = true;
    }
  }
  return {
    marks,
    resolved: !unresolved,
    method: unresolved ? "hsb-labelled-answer-review-required" : "hsb-labelled-source-fields",
  };
}

export function hsbGridAnswerScore(value, rule) {
  return hsbLabelledAnswerScore(value, rule);
}

export function hsbPaper2ExactAnswerFixtures({ paperId: id, criterion }) {
  if (criterion?.sourceFormat !== sourceFormat) {
    return { blocked: "not-a-calibrated-hsb-paper-2-criterion" };
  }
  const creditAll = HSB_P2_CREDIT_ALL_RULES[criterion?.id];
  if (creditAll?.paperId === id && criterion.maxMarks === creditAll.marks &&
      criterion.sourceMarking?.hsbCreditAll?.version === HSB_P2_CREDIT_ALL_RULE_VERSION) {
    return {
      kind: "written",
      ruleId: `${HSB_P2_CREDIT_ALL_RULE_VERSION}:${criterion.id}`,
      sourceAnswer: "(item credited to all candidates)",
      alternatives: [],
      fixtures: [
        { cls: "full", response: "A reasoned answer", expect: criterion.maxMarks, mustResolve: true, note: creditAll.sourceNote },
        { cls: "equivalent", response: "Another reasonable answer", expect: criterion.maxMarks, mustResolve: true, note: "Any response receives the same full credit." },
        ...(criterion.maxMarks > 1 ? [{ cls: "partial", response: "Part of a possible answer", expect: criterion.maxMarks, mustResolve: true, note: "Partial answers also receive full credit for a voided item." }] : []),
        { cls: "incorrect", response: "An incorrect answer", expect: criterion.maxMarks, mustResolve: true, note: "Voided items receive full credit regardless of response." },
        { cls: "blank", response: "", expect: criterion.maxMarks, mustResolve: true, note: "All candidates receive credit, including a blank response." },
        { cls: "irrelevant", response: "Unrelated response", expect: criterion.maxMarks, mustResolve: true, note: "Voided-item credit is independent of response content." },
        { cls: "ceiling", response: "Repeated unrelated answers", expect: criterion.maxMarks, mustResolve: true, note: "The full source-item credit remains at the mark ceiling." },
        { cls: "contradiction", response: "A contradictory answer", expect: criterion.maxMarks, mustResolve: true, note: "Voided-item credit is independent of response content." },
        { cls: "keyword-list", response: "Unstructured keywords", expect: criterion.maxMarks, mustResolve: true, note: "Voided-item credit is independent of response structure." },
      ],
    };
  }
  const rule = HSB_P2_EXACT_RULES[criterion?.id];
  if (rule?.paperId === id && criterion.maxMarks === 1 && criterion.sourceMarking?.hsbExact?.version === HSB_P2_EXACT_RULE_VERSION) {
    const [full, equivalent] = rule.accepted;
    const incorrect = rule.confirmedIncorrect[0];
    return {
      kind: "written",
      ruleId: `${HSB_P2_EXACT_RULE_VERSION}:${criterion.id}`,
      sourceAnswer: full,
      alternatives: [equivalent].filter(Boolean),
      fixtures: [
        { cls: "full", response: full, expect: 1, mustResolve: true, note: rule.sourceNote },
        { cls: "equivalent", response: equivalent || full.toUpperCase(), expect: 1, mustResolve: true,
          note: "A separately checked accepted form of the exact source answer." },
        { cls: "incorrect", response: incorrect, expect: 0, mustResolve: true,
          note: "A source-discriminating incorrect answer is confirmed as zero." },
        { cls: "blank", response: "", expect: 0, mustResolve: true, note: "No answer earns zero." },
        { cls: "irrelevant", response: "The clouds are above the hills.", expect: 0, mustAbstain: true,
          note: "Unrelated content must remain provisional." },
        { cls: "ceiling", response: `${full}; ${full}`, expect: { min: 0, max: 1 }, mustAbstain: true,
          note: "Repeated wording cannot exceed the one-mark ceiling." },
        { cls: "contradiction", response: `It is not ${full}.`, expect: { min: 0, max: 1 }, mustAbstain: true,
          note: "A negated key answer must remain provisional." },
        { cls: "keyword-list", response: `${full} unrelated terms without explanation`, expect: { min: 0, max: 1 }, mustAbstain: true,
          note: "A key term embedded in an unstructured list must not resolve." },
      ],
    };
  }
  const enumerated = HSB_P2_ENUMERATED_RULES[criterion?.id];
  if (enumerated?.paperId === id && criterion.maxMarks === enumerated.expectedCount &&
      criterion.sourceMarking?.hsbEnumerated?.version === HSB_P2_ENUMERATED_RULE_VERSION && enumerated.confirmedIncorrect?.length) {
    const selected = [];
    const selectedGroups = new Map();
    let selectedMarks = 0;
    for (const item of enumerated.accepted) {
      const limit = item.group ? enumerated.groupLimits?.[item.group] : undefined;
      if (limit != null && (selectedGroups.get(item.group) ?? 0) >= limit) continue;
      selected.push(item);
      const itemMarks = item.marks ?? 1;
      if (item.group) selectedGroups.set(item.group, (selectedGroups.get(item.group) ?? 0) + itemMarks);
      selectedMarks += itemMarks;
      if (selectedMarks >= enumerated.expectedCount) break;
    }
    const full = selected.map(item => item.aliases[0]).join(" and ");
    const equivalent = selected.map(item => item.aliases[1] || item.aliases[0]).join(" and ");
    const partial = selected[0]?.aliases[0] || "";
    const incorrect = enumerated.confirmedIncorrect[0];
    return {
      kind: "written",
      ruleId: `${HSB_P2_ENUMERATED_RULE_VERSION}:${criterion.id}`,
      sourceAnswer: full,
      alternatives: [equivalent].filter(Boolean),
      fixtures: [
        { cls: "full", response: full, expect: criterion.maxMarks, mustResolve: true, note: enumerated.sourceNote },
        { cls: "equivalent", response: equivalent, expect: criterion.maxMarks, mustResolve: true, note: "Distinct listed aliases are accepted." },
        ...(criterion.maxMarks > 1 ? [{ cls: "partial", response: partial, expect: enumerated.accepted[0]?.marks ?? 1, mustResolve: true, note: "One distinct accepted source item earns its specified mark value." }] : []),
        { cls: "incorrect", response: incorrect, expect: 0, mustResolve: true, note: "This source-specific answer is confirmed incorrect." },
        { cls: "blank", response: "", expect: 0, mustResolve: true, note: "No answer earns zero." },
        { cls: "irrelevant", response: "The clouds are above the hills.", expect: 0, mustAbstain: true, note: "Unrecognized content remains provisional." },
        { cls: "ceiling", response: selected.map(item => item.aliases[0]).concat(selected[0].aliases[0]).join(" and "), expect: criterion.maxMarks, note: "Repeated answers cannot exceed the mark ceiling." },
        { cls: "contradiction", response: `not ${full}`, expect: { min: 0, max: criterion.maxMarks }, mustAbstain: true, note: "Negated list answers remain provisional." },
        { cls: "keyword-list", response: `${full} xylophone`, expect: { min: 0, max: criterion.maxMarks }, mustAbstain: true, note: "A valid list mixed with unrelated wording remains provisional." },
      ],
    };
  }
  const labelled = HSB_P2_LABELLED_RULES[criterion?.id];
  const labelledMarks = labelled?.fields.reduce((total, field) => total + (field.marks ?? field.points?.reduce((sum, point) => sum + (point.marks ?? 1), 0) ?? 1), 0);
  if (labelled?.paperId === id && criterion.maxMarks === labelledMarks &&
      criterion.sourceMarking?.hsbLabelled?.version === HSB_P2_LABELLED_RULE_VERSION &&
      labelled.fields.every(field => (field.points?.length
        ? field.points.every(point => point.aliases?.length)
        : field.accepted?.length) && field.knownAnswers?.length)) {
    const fullFields = labelled.fields.map(field => field.points?.length
      ? field.points.map(point => point.aliases[0]).join(" and ")
      : field.accepted[0]);
    const wrongFields = labelled.fields.map(field => field.knownAnswers[0]);
    const partialIndex = labelled.fields.findIndex(field => field.points?.length || (field.marks ?? 1) > 0);
    const partialFields = fullFields.map((value, index) => index === partialIndex
      ? labelled.fields[index].points?.length ? labelled.fields[index].points[0].aliases[0] : value
      : "");
    const partialMarks = labelled.fields[partialIndex]?.points?.[0]?.marks ?? labelled.fields[partialIndex]?.marks ?? 1;
    const full = JSON.stringify(fullFields);
    const equivalent = JSON.stringify(fullFields.map(value => value.toUpperCase()));
    return {
      kind: "written",
      ruleId: `${HSB_P2_LABELLED_RULE_VERSION}:${criterion.id}`,
      sourceAnswer: full,
      alternatives: [equivalent],
      fixtures: [
        { cls: "full", response: full, expect: criterion.maxMarks, mustResolve: true, note: labelled.sourceNote },
        { cls: "equivalent", response: equivalent, expect: criterion.maxMarks, mustResolve: true, note: "The same accepted answers in uppercase normalize identically." },
        ...(criterion.maxMarks > partialMarks ? [{ cls: "partial", response: JSON.stringify(partialFields), expect: partialMarks, mustResolve: true, note: "A filled positional field earns its assigned mark value." }] : []),
        { cls: "incorrect", response: JSON.stringify(wrongFields), expect: 0, mustResolve: true, note: "Known alternatives in the wrong fields earn no marks." },
        { cls: "blank", response: JSON.stringify(fullFields.map(() => "")), expect: 0, mustResolve: true, note: "Empty fields earn zero." },
        { cls: "irrelevant", response: JSON.stringify(fullFields.map(() => "unfamiliar response")), expect: 0, mustAbstain: true, note: "Unknown labels remain provisional." },
        { cls: "ceiling", response: full, expect: criterion.maxMarks, note: "Positional marks cannot exceed the field count." },
        { cls: "contradiction", response: JSON.stringify(fullFields.map(value => `not ${value}`)), expect: { min: 0, max: criterion.maxMarks }, mustAbstain: true, note: "Negated label answers remain provisional." },
        { cls: "keyword-list", response: JSON.stringify(fullFields.map(value => `${value} xylophone`)), expect: { min: 0, max: criterion.maxMarks }, mustAbstain: true, note: "Unrecognized extra wording remains provisional." },
      ],
    };
  }
  const grid = HSB_P2_GRID_RULES[criterion?.id];
  if (grid?.paperId === id && criterion.maxMarks === grid.fields.reduce((sum, field) => sum + (field.marks ?? 1), 0) &&
      criterion.sourceMarking?.hsbGrid?.version === HSB_P2_GRID_RULE_VERSION) {
    const fields = grid.fields.map(field => field.accepted[0]);
    const incorrect = grid.fields.map(field => field.knownAnswers?.[0] ?? "xylophone");
    return {
      kind: "structured",
      ruleId: `${HSB_P2_GRID_RULE_VERSION}:${criterion.id}`,
      sourceAnswer: JSON.stringify(fields),
      alternatives: [],
      fixtures: [
        { cls: "full", response: JSON.stringify(fields), expect: criterion.maxMarks, mustResolve: true, note: grid.sourceNote },
        { cls: "equivalent", response: JSON.stringify(fields.map((value, index) => grid.fields[index].accepted[1] || value.toUpperCase())), expect: criterion.maxMarks, mustResolve: true, note: "Case and checked aliases preserve each positional answer." },
        ...(criterion.maxMarks > 1 ? [{ cls: "partial", response: JSON.stringify(fields.map((value, index) => index === 0 ? value : "")), expect: grid.fields[0].marks ?? 1, mustResolve: true, note: "Only the first checked field is answered." }] : []),
        { cls: "incorrect", response: JSON.stringify(incorrect), expect: 0, mustResolve: true, note: "Known wrong entries in each position receive no credit." },
        { cls: "blank", response: JSON.stringify(fields.map(() => "")), expect: 0, mustResolve: true, note: "Blank fields earn zero." },
        { cls: "irrelevant", response: JSON.stringify(fields.map(() => "clouds over hills")), expect: 0, mustAbstain: true, note: "Unrecognized entries remain provisional." },
        { cls: "ceiling", response: JSON.stringify(fields), expect: criterion.maxMarks, note: "The score cannot exceed the listed field marks." },
        { cls: "competing", response: JSON.stringify(fields.map(value => `${value} or xylophone`)), expect: { min: 0, max: criterion.maxMarks }, mustAbstain: true, note: "Competing answers in a field remain provisional." },
      ],
    };
  }
  return { blocked: "no-registered-exact-source-rule" };
}
