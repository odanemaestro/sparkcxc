import figures from "./hsbArchiveFigures.json";
import { HSB_2023_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2023Paper2AuthoredScheme";

const sitting = "2023-mj-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)(i)", "Prostate cancer is one of the main cancers that affects the male reproductive system.\n\nName ONE other cancer that affects the male reproductive system.", 1],
    ["(a)(ii)", "List THREE signs or symptoms of prostate cancer.", 3],
    ["(a)(iii)", "Identify TWO risk factors for developing prostate cancer.", 2],
    ["(b)(i)", "Table 1 shows the responses of men in the Caribbean to a survey about their beliefs concerning prostate cancer.\n\nUsing the data in Table 1, state THREE reasons why the mortality rates for prostate cancer in the Caribbean are high.", 3, { table: {
      caption: "TABLE 1: RESULTS OF SURVEY", rowHeading: "Variable (Belief)", columns: ["Strongly Agree (%)", "Agree (%)", "Disagree (%)", "Strongly Disagree (%)"], rows: [
        ["I can reduce my risk of getting prostate cancer.", "7", "17", "60", "16"],
        ["Prostate cancer testing is embarrassing for me.", "28", "49", "14", "9"],
        ["Prostate cancer cannot be treated once it is discovered.", "19", "50", "21", "10"],
        ["Only elderly men get prostate cancer.", "61", "15", "16", "4"],
      ],
    } }],
    ["(b)(ii)", "At the age of 43, Paul, a husband and father of three teenaged sons, was diagnosed with late-stage prostate cancer. He was treated for two years but eventually died.\n\nSuggest THREE ways in which Paul’s early death could have impacted his family.", 3],
    ["(b)(iii)", "Recommend THREE strategies that governments can utilize to help Caribbean men overcome their fears and misbeliefs about prostate cancer.", 3],
  ] },
  { parts: [
    ["(a)(i)", "Figure 1 shows the processes of meiosis and mitosis.\n\nFrom Figure 1, state ONE similarity between meiosis and mitosis.", 1, { figures: [art.division] }],
    ["(a)(ii)", "From Figure 1, outline ONE difference between meiosis and mitosis.", 2],
    ["(b)(i)", "Figure 2 shows two types of cells, A and B, that are found in the human body.\n\nIdentify the cell in Figure 2 which is produced as a result of meiosis.", 1, { figures: [art["human-cells"]] }],
    ["(b)(ii)", "Explain why meiosis is important in the production of the cell identified in b (i).", 2],
    ["(c)(i)", "Figure 3 shows images of a homozygous female and a heterozygous male Dalmatian dog who have mated to produce offspring.\n\nUsing the information below, draw a Punnett square to determine the possible genotypes of the offspring which would be produced from the Dalmatian parents in Figure 3.\n\nDominant allele for black spot colour = B\nRecessive allele for brown spot colour = b", 4, {
      figures: [art["dalmatian-parents"]], drawing: true, drawingLabel: "Dalmatian Punnett square drawing area for Question 2", drawingInstructions: "Draw the Punnett square, or type the parents’ genotypes, their gametes and the possible offspring genotypes in the answer box.",
    }],
    ["(c)(ii)", "In Dalmatian dogs, there are only two colours for their spots, black or brown.\n\nIdentify this type of variation and state TWO examples of this type of variation seen in humans.", 3, { responseLabels: ["Type of variation", "Examples"] }],
    ["(c)(iii)", "One of the offspring of the Dalmatians was completely white. Explain what caused this absence of colour to occur.", 2],
  ] },
  { parts: [
    ["(a)", "List THREE substances transported by blood.", 3],
    ["(b)", "State ONE function of EACH of the following components of blood.\n\n(i) White blood cells\n(ii) Plasma\n(iii) Platelets", 3, { responseLabels: ["(i) White blood cells", "(ii) Plasma", "(iii) Platelets"] }],
    ["(c)(i)", "Tanisha is carrying out a blood test in a medical laboratory.\n\nIdentify the reagent she should use to test for glucose in the blood.", 1],
    ["(c)(ii)", "If there is glucose present, state the colour of the precipitate that would be observed.", 1],
    ["(d)(i)", "Leon has a deficiency in a particular vitamin. He cut his arm in an accident and his wound would not stop bleeding.\n\nIdentify the vitamin that Leon is lacking and explain its role in preventing excessive blood loss.", 3, { responseLabels: ["Vitamin", "Role in clotting", "Effect"] }],
    ["(d)(ii)", "Figure 4 shows the blood cells found in Leon’s twin sister Deon, who is often very tired.\n\nSuggest the disease that Deon is suffering from and explain why she often feels very tired.", 4, { figures: [art["blood-cells"]] }],
  ] },
  { parts: [
    ["(a)", "Define the term ‘balanced diet’.", 2],
    ["(b)", "Macronutrients and micronutrients are required for good health. State ONE function of EACH of the following nutrients in the body.\n\n(i) Proteins\n(ii) Vitamin A\n(iii) Iron\n(iv) Calcium", 4, { responseLabels: ["(i) Proteins", "(ii) Vitamin A", "(iii) Iron", "(iv) Calcium"] }],
    ["(c)(i)", "Mrs Barton prepared a meal of peas and rice and fried chicken for her family’s dinner. Identify the TWO Caribbean food groups missing from the meal.", 2],
    ["(c)(ii)", "Mrs Barton has 16-year-old twin girls, Kelly and Mandy. Kelly is very active and trains daily as she is on the track team. Mandy spends all her free time sitting at the computer playing games.\n\nRecommend TWO ways in which the twins’ diets should differ, stating ONE reason for EACH recommendation.", 4],
    ["(c)(iii)", "Kelly and Mandy are very worried about their friend Brian. Even though he is quite slender, Brian believes that he is too fat. He eats very small amounts of food and keeps losing weight.\n\nSuggest the disease that Brian is suffering from and state TWO other signs or symptoms he may exhibit.", 3],
  ] },
  { parts: [
    ["(a)(i)", "Dominic’s class visited a landfill to observe its operation. He was pleasantly surprised to see how different the landfill was, compared to the dump near his house.\n\nOutline ONE difference between a dump and a landfill.", 2],
    ["(a)(ii)", "State TWO processes that occur in a landfill, giving ONE reason why EACH process is carried out.", 4],
    ["(b)(i)", "The garbage collection from Dominic’s village is very unreliable. As a result, the villagers dispose of their garbage in a nearby dump. Dominic and his relatives plan to set an example by reducing the amount of garbage thrown away in their households.\n\nRecommend FIVE ways in which Dominic’s family could reduce the amount of garbage thrown away.", 5],
    ["(b)(ii)", "Suggest TWO social benefits and TWO economic benefits that could be gained from reducing the amount of garbage thrown away.", 4, { responseLabels: ["Social benefits", "Economic benefits"] }],
  ] },
  { parts: [
    ["(a)", "The circulatory system is made up of the heart, blood vessels and blood. It does not depend on the nervous system for its impulses but instead generates its own impulses.\n\nIdentify the structure in the heart which is responsible for the generation of impulses and state in which chamber of the heart it is located.", 2, { responseLabels: ["Impulse-generating structure", "Heart chamber"] }],
    ["(b)(i)", "Poor lifestyle practices can contribute to the development of atherosclerosis, which can lead to high blood pressure.\n\nDescribe how atherosclerosis causes an increase in an individual’s blood pressure.", 3],
    ["(b)(ii)", "Identify ONE poor lifestyle practice that can contribute to the development of high blood pressure.", 1],
    ["(c)", "It is often said that ‘an obese child results in an obese adult’.\n\nDiscuss the link between obesity in children and hypertension in adults, and suggest ONE way in which the incidence of both of these lifestyle diseases can be reduced.", 5],
    ["(d)", "A consistently elevated blood pressure is as a result of the heart working much harder than usual to pump blood throughout the body.\n\nExplain the changes that occur in the heart due to a consistently elevated blood pressure.", 4],
  ] },
];

// SPARK-authored post-exam teaching key. It is not an official CXC scheme;
// ambiguities and clinical cautions remain visible to students after review.
const answerGuidance = [
  [
    "Accept testicular cancer as another cancer of the male reproductive system.",
    "Possible signs include difficulty or increased frequency urinating, weak urine flow, blood in urine or semen, erectile difficulty, or persistent pelvic/back/bone pain. Give three distinct possible signs; absence of symptoms does not rule out disease.",
    "Risk factors include increasing age, family history and African ancestry. Other evidence-based factors may be discussed with suitable qualification; do not imply an individual outcome is certain.",
    "The survey suggests possible barriers: many respondents do not believe risk can be reduced, find testing embarrassing, believe the cancer cannot be treated, or think it affects only elderly men. These are reported beliefs, not proven causes of regional mortality.",
    "Possible impacts include emotional distress, loss of parental support, reduced household income, disrupted education or caregiving, and grief. State three distinct effects linked to the death.",
    "Governments can provide culturally respectful public education, confidential and affordable assessment, trained health workers, community outreach and clear information about symptoms and treatment. Give three distinct strategies that address fear or misinformation.",
  ],
  [
    "Both processes replicate DNA before division and use chromosomes/spindle structures to separate genetic material into daughter cells. State one accurate similarity.",
    "The figure shows meiosis I producing two haploid cells after homologous chromosomes separate; the mitosis row produces two diploid daughter cells. Explain a difference such as chromosome number, genetic similarity or number of divisions.",
    "Cell B is the sperm cell, a gamete produced by meiosis.",
    "Meiosis halves the chromosome number so fertilisation restores the normal diploid number; it also contributes to genetic variation. Explain why the reduction is necessary for the identified sperm cell.",
    "The described cross is bb (homozygous brown-spotted female) × Bb (heterozygous black-spotted male). Gametes are b and B/b; offspring are 50% Bb black-spotted and 50% bb brown-spotted. A correct labelled Punnett square earns the same result.",
    "The spot-colour categories are discontinuous variation. Human examples include blood groups and biological sex; accept other clearly categorical examples with no continuous range. Avoid implying that complex traits such as tongue rolling follow a simple single-gene pattern.",
    "The single-locus B/b cross predicts black or brown spots and cannot explain a completely white coat by itself. A different gene affecting pigment production/distribution, a mutation or other missing genetic information could be involved; the source does not establish one cause, so accept a justified limitation rather than asserting a specific diagnosis.",
  ],
  [
    "Blood transports oxygen, carbon dioxide, nutrients, hormones, wastes, heat and immune components. Name three substances, not blood-cell types.",
    "White blood cells defend against pathogens; plasma transports dissolved substances and distributes heat; platelets help form a clot. Match each component to one valid function.",
    "Benedict’s solution/reagent is the classroom reagent for detecting reducing sugar such as glucose. This is a historical practical question, not a current clinical blood-test instruction.",
    "A positive heated Benedict’s test can produce a green, yellow, orange or brick-red precipitate depending on the reducing-sugar amount and test conditions. Credit the expected red/orange precipitate while explaining that colour is not fixed.",
    "Vitamin K is needed for normal synthesis/activation of several clotting factors and supports blood clotting. It helps limit blood loss; it does not physically seal the wound by itself.",
    "The crescent-shaped red cells suggest sickle-cell disease. Their shape can obstruct small vessels and their reduced flexibility/shortened survival can lower oxygen delivery, contributing to anaemia and tiredness. A real diagnosis requires medical testing.",
  ],
  [
    "A balanced diet supplies energy and essential nutrients in appropriate proportions for a person’s needs and includes variety from food groups.",
    "Protein supports growth and repair (and is used to make enzymes); vitamin A supports vision and healthy epithelial tissues; iron is needed for haemoglobin; calcium supports bones and teeth and also has roles in muscle/nerve function. Match each nutrient to one function.",
    "The meal includes staples (rice), legumes/nuts (peas) and foods from animals (chicken). The missing Caribbean groups are fruits and vegetables; do not treat fried chicken as a vegetable or fruit.",
    "Kelly’s training may require more energy, particularly carbohydrate from staple foods, plus adequate fluid and a balanced diet for recovery. Mandy may need less energy if less active, but still needs a balanced diet and appropriate portions; do not prescribe restrictive dieting. Give two differences with a matching reason for each.",
    "The vignette suggests anorexia nervosa, with possible additional signs such as continued weight loss, intense fear of weight gain, distorted body image, fatigue, feeling cold or social withdrawal. This cannot diagnose a real person; recommend supportive help from a trusted adult and qualified health professional.",
  ],
  [
    "A landfill is an engineered, managed waste-disposal site with controlled placement, covering and pollution management; an open dump is generally uncontrolled and exposed. State one clear difference.",
    "Processes can include compacting waste to reduce volume and cover it with soil to reduce odour, pests and litter; collecting/treating leachate to limit groundwater contamination; and capturing/venting methane to reduce fire/explosion risk. Give two processes and their purpose.",
    "Accept five waste-prevention actions such as refuse unnecessary packaging, reduce consumption, reuse containers, repair items, recycle suitable materials, compost food/yard waste, donate usable goods and choose durable products. Each should reduce what is discarded.",
    "Social benefits include cleaner surroundings and fewer pests/illness risks. Economic benefits include reduced collection/disposal costs, recovered materials, recycling/composting jobs or lower cleanup expenses. Give two distinct examples in each category.",
  ],
  [
    "The sinoatrial (SA) node generates the heart’s normal rhythm and is located in the wall of the right atrium.",
    "Atherosclerotic plaques narrow and stiffen artery walls, reducing lumen diameter and elasticity; resistance to flow rises, so the heart must generate greater pressure to move blood through the vessels.",
    "Accept smoking, high-salt diet, physical inactivity, excess alcohol, or a diet high in saturated/trans fats as one poor lifestyle practice linked to raised blood pressure.",
    "Childhood obesity is associated with a higher chance of adult obesity and hypertension, but does not determine an individual’s future. Explain a plausible risk pathway and recommend a population-level measure such as healthy food access and regular activity opportunities; avoid stigma or blame.",
    "Chronic pressure overload makes the ventricular muscle work harder and can lead to left-ventricular hypertrophy (thickened muscle). Over time the heart may become stiffer and less efficient, raising risk of heart failure. Describe the long-term adaptation and its possible consequence.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2023, session: "MJ", title: "May/June 2023 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Each question is worth 15 marks. Use the figures and tables where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2023 MJ.pdf",
    uniqueQuestionPdfPages: [[2, 3, 4], [5, 6, 7, 8], [9, 10], [11, 12, 13], [14, 15, 16], [17, 18, 19]],
    omittedNonQuestionPdfPages: [1], transcriptionVerified: true, figuresVerified: true, gradingVerified: true,
    answerKeyAuthored: true, authoredSchemeId: "HSB-P2-2023-MJ-SPARK-AUTHORED",
    editorialNotes: [
      "Every question page was visually checked. Four figure-only crops preserve all diagram labels and exclude printed captions and answer wording. Figure 3 and Figure 4 retain source colour. Figure 3's left photograph has brown spots and is labelled homozygous female; the black-spotted male is heterozygous. A grayscale render hid this distinction and must not replace the reviewed RGB crop. Printed parent descriptions remain digital in the caption.",
      "The final row of Table 1 sums to 96%, exactly as printed. Do not normalize it or invent a missing category. The beliefs survey suggests possible barriers; it does not by itself prove reasons for regional mortality rates. Feedback should distinguish a plausible interpretation from established causation, and should not present a survey belief as medical fact.",
      "Figure 1 illustrates meiosis I, not a completed two-division meiosis yielding four haploid cells. Retain its labels and explain this limited scope when comparing it with mitosis. In the simplified spot-colour model, the photographed parents support bb × Bb. A completely white offspring cannot be conclusively explained from this single-locus cross alone; do not claim that this establishes albinism or one particular mutation. Recognise justified discussion of other genes or missing information.",
      "Question 3's qualitative glucose reagent is historical classroom-test context, not current clinical blood-testing guidance or an instruction to handle blood. Benedict's precipitate colour varies with reducing-sugar concentration and the conditions of the test. Figure 4 shows sickle-shaped cells; the intended disease inference must be qualified as an examination interpretation, not a diagnosis from fatigue alone.",
      "Question 4 uses the Caribbean six-food-group framework. Preserve the original meal and individual details. Both adolescents need adequate balanced nutrition; avoid prescribing weight-loss diets or implying less-active teenagers should omit essential nutrients. The eating-disorder vignette suggests an intended answer but cannot establish a real diagnosis. Explain supportive care without stigma or harmful restriction advice.",
      "Question 6's heart is myogenic, but nerves and hormones still modulate its rate. Childhood obesity can increase future risk without inevitably causing adult obesity or hypertension; hypertension is multifactorial. Explain sustained pressure load and ventricular hypertrophy without presenting the source's simplified causal statements as universal facts.",
      "SPARK-authored answer guidance is present for every part. This is an original teaching key, not an official CXC mark scheme. It preserves the 96% survey total, limits claims from the prostate-belief survey, does not overclaim the white Dalmatian's genotype, qualifies the blood-test colours and clinical interpretations, and avoids deterministic or stigmatizing claims about eating disorders, obesity and hypertension. V2 score calibration remains incomplete.",
      "Internal review checked all six questions, 33 response parts and 90 marks against the source, including the colour-preserved parent images and figure-dependent responses. The authored key is internally reviewed; automated score publication remains disabled until V2 calibration and release.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`,
      label,
      prompt,
      marks,
      guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2023_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1,
        rule,
        authoredBySpark: true,
        sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
