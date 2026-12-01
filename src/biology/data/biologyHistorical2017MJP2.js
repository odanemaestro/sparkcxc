// Digital transcription of the supplied May/June 2017 Paper 2.
// SPARK-authored answer guidance is used because no official CXC marking scheme was supplied.
const sourceId = "bio-2017-mj-p2";
const figure = (name, alt) => ({ src: `biology/historical/2017-mj-p2/${name}`, alt });

const questions = [
  {
    id: `${sourceId}-q01`, number: 1, group: 1, title: "Germination, plant growth and photosynthesis",
    prompt: "Answer all parts about the germination and growth of corn seedlings.",
    parts: [
      { id: `${sourceId}-q01-a-i`, label: "(a)(i)", prompt: "Write a suitable aim for the experiment shown in Figure 1.", marks: 2, figures: [figure("q01-germination-apparatus.jpg", "Two test tubes containing corn seeds on moist cotton wool, kept at 20 °C and 10 °C.")], guidance: "State that the experiment investigates the effect of temperature on corn-seed germination (1), with germination compared at 20 °C and 10 °C (1). Accept a clear equivalent aim." },
      { id: `${sourceId}-q01-a-ii`, label: "(a)(ii)", prompt: "In which tube, A or B, would germination most likely occur? Give ONE reason.", marks: 2, guidance: "Tube A (1), because 20 °C is a more suitable/warm temperature for the enzyme-controlled processes of germination than 10 °C (1)." },
      { id: `${sourceId}-q01-a-iii`, label: "(a)(iii)", prompt: "State TWO roles that moisture from the cotton wool plays in germination.", marks: 2, guidance: "Any two, one each: water activates enzymes; softens the seed coat so the radicle can emerge; enables hydrolysis and movement of stored food; is a raw material in growth/metabolic reactions." },
      { id: `${sourceId}-q01-b-i`, label: "(b)(i)", prompt: "What type of movement is shown by the plants in Figure 2?", marks: 1, figures: [figure("q01-phototropism-apparatus.jpg", "Corn seedlings bending towards light from a desk lamp outside a cardboard box.")], guidance: "Positive phototropism." },
      { id: `${sourceId}-q01-b-ii`, label: "(b)(ii)", prompt: "State a hypothesis the students could test using the apparatus and materials in Figure 2.", marks: 2, guidance: "A testable statement linking direction of light to shoot growth, for example: corn shoots exposed to light from one side grow/bend towards the light. Award a prediction and its relevant variables." },
      { id: `${sourceId}-q01-b-iii`, label: "(b)(iii)", prompt: "The students want the seedlings to grow straight towards the ceiling. Suggest how they could manipulate the apparatus to get this result.", marks: 1, guidance: "Place the light source directly above the seedlings so light comes from overhead." },
      { id: `${sourceId}-q01-b-iv`, label: "(b)(iv)", prompt: "When stored nutrients in the cotyledons are used up, discuss how the plants can make more nutrients.", marks: 4, guidance: "The green leaves carry out photosynthesis (1); chlorophyll absorbs light energy (1); carbon dioxide and water are used to produce glucose/carbohydrate (1); oxygen is released, and glucose may be converted to starch or used for growth and respiration (1)." },
      { id: `${sourceId}-q01-b-v`, label: "(b)(v)", prompt: "Discuss how the raw materials needed to make nutrients reach the leaves.", marks: 4, guidance: "Water enters root-hair cells by osmosis (1) and is transported upward through xylem in the transpiration stream (1); carbon dioxide diffuses from the air through stomata into leaf air spaces (1); both reach mesophyll cells where photosynthesis occurs (1)." },
      { id: `${sourceId}-q01-c-i`, label: "(c)(i)", prompt: "Describe a laboratory test to find out whether starch is present in the seedlings' leaves.", marks: 4, guidance: "Boil the leaf in water to kill it/stop reactions (1); heat it in ethanol using a hot-water bath to remove chlorophyll (1); rinse/soften the leaf in warm water (1); add iodine solution—blue-black indicates starch, while brown/orange indicates no starch (1)." },
      { id: `${sourceId}-q01-c-ii`, label: "(c)(ii)", prompt: "Name ONE plant organ, other than leaves, where starch may be found.", marks: 1, guidance: "Any suitable storage organ, such as a root, stem/tuber, rhizome, bulb, fruit or seed." },
      { id: `${sourceId}-q01-c-iii`, label: "(c)(iii)", prompt: "Name TWO organs in an animal's body that store glycogen.", marks: 2, guidance: "Liver and skeletal muscles. One each." },
    ],
  },
  {
    id: `${sourceId}-q02`, number: 2, group: 2, title: "Classification and the meaning of species",
    prompt: "Figure 3 shows the Whittaker Five-Kingdom classification of living organisms.",
    parts: [
      { id: `${sourceId}-q02-a`, label: "(a)", prompt: "Complete the classification by writing the correct answers at (i), (ii), (iii), (iv) and (v) in Figure 3.", marks: 5, figures: [figure("q02-five-kingdom-classification.jpg", "Whittaker classification diagram with five answer spaces to complete.")], table: { caption: "Five-Kingdom classification", columns: ["Label", "Answer"], rows: [["(i) Cell type in Monera", ""], ["(ii) Number of cells in kingdoms above Protista", ""], ["(iii) Example of a protist", ""], ["(iv) Kingdom of autotrophs with cell walls", ""], ["(v) Kingdom that includes fish", ""]] }, guidance: "(i) prokaryote; (ii) multicellular; (iii) amoeba, paramecium or another protist; (iv) Plantae; (v) Animalia. One each." },
      { id: `${sourceId}-q02-b-i`, label: "(b)(i)", prompt: "Define the term species.", marks: 2, guidance: "A group of organisms that can interbreed (1) and produce fertile offspring (1)." },
      { id: `${sourceId}-q02-b-ii`, label: "(b)(ii)", prompt: "Using humans as an example, explain why physical appearance is not always useful for identifying organisms belonging to the same species.", marks: 2, guidance: "Members of one species can look very different because of variation in traits such as height, skin colour or hair (1), yet humans can still interbreed and produce fertile offspring (1)." },
      { id: `${sourceId}-q02-b-iii`, label: "(b)(iii)", prompt: "Suggest ONE reason biologists use the biological concept of species instead of physical characteristics to classify organisms.", marks: 2, guidance: "The ability to interbreed and produce fertile offspring gives a more reliable measure of reproductive compatibility/relatedness than appearance alone, which can vary within a species. Award the criterion and why it is useful." },
      { id: `${sourceId}-q02-c-i`, label: "(c)(i)", prompt: "Lizards isolated on a remote island were later classified as a new species. Using the biological concept of a species, state TWO reasons for reclassifying them.", marks: 2, guidance: "They became reproductively isolated from the original population (1) and could no longer interbreed with it to produce fertile offspring (1). Accept accumulated differences that result in reproductive isolation." },
      { id: `${sourceId}-q02-c-ii`, label: "(c)(ii)", prompt: "The island lizards in mountainous areas are smaller than those in lowlands. Suggest TWO reasons for this variation.", marks: 2, guidance: "Any two: inherited genetic differences/mutations; different food availability; temperature or climate differences; habitat or predator pressures; natural selection favouring smaller size in the mountain environment. One each." },
    ],
  },
  {
    id: `${sourceId}-q03`, number: 3, group: 3, title: "The menstrual cycle and contraception",
    prompt: "Figure 4 illustrates events during the human menstrual cycle.",
    parts: [
      { id: `${sourceId}-q03-a-i`, label: "(a)(i)", prompt: "Identify hormones X and Y and the event occurring at Z.", marks: 3, figures: [figure("q03-menstrual-cycle.jpg", "Menstrual-cycle graph of hormone levels and uterine lining, with X, Y and Z labelled.")], guidance: "X—oestrogen; Y—progesterone; Z—ovulation/release of an ovum from the ovary. One each." },
      { id: `${sourceId}-q03-a-ii`, label: "(a)(ii)", prompt: "State the role of EACH hormone in the menstrual cycle.", marks: 2, guidance: "Oestrogen repairs/thickens the uterine lining after menstruation (1); progesterone maintains the uterine lining after ovulation for possible implantation (1)." },
      { id: `${sourceId}-q03-a-iii`, label: "(a)(iii)", prompt: "Name the organ that produces hormones X and Y.", marks: 2, guidance: "The ovary (1). Accept ovarian follicles/corpus luteum within the ovary for the other mark, or one mark only if the response states only ovary and the second point is not otherwise identified." },
      { id: `${sourceId}-q03-a-iv`, label: "(a)(iv)", prompt: "Discuss what happens to the corpus luteum and uterus lining if fertilization occurs.", marks: 4, table: { caption: "Changes after fertilization", columns: ["Structure", "What happens"], rows: [["Corpus luteum", ""], ["Uterus lining", ""]] }, guidance: "Corpus luteum persists rather than degenerating (1) and continues secreting progesterone (1). The uterine lining is maintained/thickens (1) so the embryo can implant and receive support/nutrients (1)." },
      { id: `${sourceId}-q03-b`, label: "(b)", prompt: "Some contraceptive pills contain hormones. Suggest how these may prevent pregnancy.", marks: 1, guidance: "They suppress ovulation by inhibiting the hormones needed for egg release; accept thickening cervical mucus or changing the uterine lining." },
      { id: `${sourceId}-q03-c`, label: "(c)", prompt: "A drug company is developing a male contraceptive pill. Suggest THREE ways it could prevent pregnancy.", marks: 3, guidance: "Any three: inhibit sperm production; reduce sperm number or motility; prevent sperm maturation; block sperm transport/ejaculation; alter hormones needed for spermatogenesis. One each." },
    ],
  },
  {
    id: `${sourceId}-q04`, number: 4, group: 4, title: "Vision and sex-linked inheritance",
    prompt: "Answer all parts about vision in bright and dim light and the inheritance of colour blindness.",
    parts: [
      { id: `${sourceId}-q04-a-i`, label: "(a)(i)", prompt: "Explain how structures in the human eye control the amount of light that enters the eye.", marks: 4, guidance: "In bright light the circular muscles of the iris contract and radial muscles relax, making the pupil smaller (2); in dim light the radial muscles contract and circular muscles relax, making the pupil larger (2). Accept equivalent antagonistic muscle explanations." },
      { id: `${sourceId}-q04-a-ii`, label: "(a)(ii)", prompt: "Jenny enters a dim room and can see objects but cannot see their colours until the lights are switched on. Explain why.", marks: 5, guidance: "Rod cells are very sensitive and function in dim light (1), allowing shapes/outlines to be seen (1); rods do not detect colour (1). Cone cells detect colour (1) but need brighter light (1), so colours become clear after the lights are switched on." },
      { id: `${sourceId}-q04-b`, label: "(b)", prompt: "Colour blindness is caused by a recessive allele on the X chromosome. A woman with normal vision whose father is colour-blind has children with a colour-blind man. Use a genetic diagram to find the chance of colour-blind children. Use B for normal vision and b for colour blindness.", marks: 6, table: { caption: "X-linked inheritance of colour blindness", columns: ["Stage", "Answer"], rows: [["Mother's genotype", ""], ["Father's genotype", ""], ["Gametes", ""], ["Offspring genotypes", ""], ["Chance of a colour-blind son", ""], ["Chance of a colour-blind daughter", ""]] }, guidance: "Mother is XᴮXᵇ because her colour-blind father passed Xᵇ to her; father is XᵇY. Gametes are Xᴮ/Xᵇ and Xᵇ/Y (2). Offspring: XᴮXᵇ normal carrier daughters, XᵇXᵇ colour-blind daughters, XᴮY normal sons, XᵇY colour-blind sons (2). Half of all children are expected to be colour-blind (1); 50% of sons and 50% of daughters (or one quarter of all births for each affected sex) (1)." },
    ],
  },
  {
    id: `${sourceId}-q05`, number: 5, group: 5, title: "Digestion and glucose assimilation",
    prompt: "Answer all parts about digestion and how glucose is absorbed and used by the body.",
    parts: [
      { id: `${sourceId}-q05-a`, label: "(a)", prompt: "Describe the chemical digestion of carbohydrates, fats and proteins from the mouth until they are absorbed in the small intestine.", marks: 6, guidance: "Carbohydrates: salivary amylase begins starch digestion in the mouth; pancreatic/intestinal amylase and maltase produce glucose (2). Proteins: proteases such as pepsin in the stomach and trypsin/peptidases in the small intestine produce amino acids (2). Fats: bile emulsifies fat in the small intestine; lipase breaks it into fatty acids and glycerol (2). Include correct sites, enzymes and products." },
      { id: `${sourceId}-q05-b-i`, label: "(b)(i)", prompt: "Describe how body systems work together to assimilate glucose molecules.", marks: 4, guidance: "Glucose is absorbed through the villi of the small intestine into blood capillaries (1); the circulatory system carries it to the liver and body tissues (1); insulin helps body cells take up glucose (1); it is used in respiration or excess is converted to glycogen in liver/muscles for storage (1)." },
      { id: `${sourceId}-q05-b-ii`, label: "(b)(ii)", prompt: "Explain how glucose assimilation in a non-diabetic person differs from that in a person with diabetes.", marks: 5, guidance: "In a non-diabetic person, rising blood glucose stimulates insulin release from the pancreas (1); insulin promotes uptake by cells and conversion of excess glucose to glycogen (1), returning blood glucose toward normal (1). In diabetes, little/no insulin is produced or cells respond poorly to it (1), so glucose is not assimilated/removed effectively and blood glucose stays high or appears in urine (1)." },
    ],
  },
  {
    id: `${sourceId}-q06`, number: 6, group: 6, title: "Ecological relationships and biological control",
    prompt: "Answer all parts about predators, parasites, pest control and natural selection.",
    parts: [
      { id: `${sourceId}-q06-a`, label: "(a)", prompt: "Using a suitable example of EACH, distinguish between a predator–prey relationship and parasitism.", marks: 6, guidance: "Predation: predator captures, kills and eats prey (2); give a valid example such as hawk and rat (1). Parasitism: parasite lives on or in a host and obtains food, harming it but usually not killing it immediately (2); give a valid example such as tapeworm and human (1). Award distinction and relevant example for each." },
      { id: `${sourceId}-q06-b-i`, label: "(b)(i)", prompt: "Outline THREE advantages and THREE disadvantages of biological control compared with agricultural chemicals.", marks: 6, table: { caption: "Biological pest control", columns: ["Advantages", "Disadvantages"], rows: [["", ""], ["", ""], ["", ""]] }, guidance: "One mark each for three advantages and three disadvantages. Advantages: less chemical pollution/residue; can be species-specific; may provide long-term control; reduces repeated pesticide costs; avoids chemical resistance. Disadvantages: introduced predator may attack non-target species; may become invasive; acts more slowly; difficult to control or remove; may not eliminate pest populations." },
      { id: `${sourceId}-q06-b-ii`, label: "(b)(ii)", prompt: "Explain how biological control may contribute to biological evolution through natural selection.", marks: 3, guidance: "Variation exists in pest populations, including some individuals more resistant/able to avoid the introduced predator (1); predators remove more vulnerable individuals (1); resistant individuals survive, reproduce and pass their traits on, so the population changes over generations (1)." },
    ],
  },
];

export const BIOLOGY_2017_MJ_P2_DIGITIZATION = Object.freeze({
  id: sourceId, subjectId: "biology", paper: 2, year: 2017, sitting: "MJ",
  title: "May/June 2017 · Paper 2", duration: 150, totalMarks: 100, allQuestions: true,
  status: "digitized-internal-review-complete",
  source: {
    filename: "CSEC Biology P2 2017 MJ.pdf", sourcePages: [4, 25],
    answerKeySource: "SPARK-authored grading guidance; no official CXC marking scheme supplied",
    notes: "Historical questions and response tables are digitized as text. Figures 1–4 are cropped from the supplied scan and included with the related questions. Printed question totals are preserved: 25 marks for Question 1 and 15 marks for Questions 2–6.",
    reviewNotes: [],
  },
  questions,
  digitization: { completeThroughQuestion: 6, requiredQuestions: 6, reviewedFigures: [1, 2, 3, 4] },
});
