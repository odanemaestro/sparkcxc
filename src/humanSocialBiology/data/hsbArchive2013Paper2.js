import figures from "./hsbArchiveFigures.json";
import { HSB_2013_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2013Paper2AuthoredScheme";

const sitting = "2013-mj-p2";
const art = figures[sitting];
const questions = [
  { prompt: "During Carnival, Vishnu got drunk and had unprotected sex with a female. One year later, he starts losing weight rapidly, and is diagnosed with HIV/AIDS.", parts: [
    ["(a)(i)", "What do the acronyms ‘HIV’ and ‘AIDS’ mean?", 2, { responseLabels: ["HIV", "AIDS"] }],
    ["(a)(ii)", "State TWO ways in which HIV can be spread within a population, other than by having unprotected sex.", 2],
    ["(a)(iii)", "State TWO symptoms of AIDS, other than weight loss.", 2],
    ["(b)(i)", "A study was carried out to compare the incidence of HIV/AIDS within various age groups. Table 1 shows the number of AIDS-related deaths in 2010 in various age groups.\n\nOn the grid provided below, construct a bar graph of the data in Table 1.", 3, {
      table: { caption: "TABLE 1: AIDS-RELATED DEATHS IN VARIOUS AGE GROUPS", rowHeading: "Age Group", columns: ["Number of Deaths"], rows: [["15–24", "321"], ["25–34", "750"], ["35–44", "240"], ["45–54", "125"]] },
      drawing: true, background: art["graph-grid"], drawingLabel: "Bar graph drawing area for Question 1", drawingInstructions: "Draw your bar graph on the supplied grid. You may describe your title, axes, scale and bar heights in the answer box.",
    }],
    ["(b)(ii)", "Compare the number of deaths in the various age groups.", 3],
    ["(b)(iii)", "Suggest THREE socio-economic effects that deaths within the 25–44 age group would have on a country.", 3],
  ] },
  { parts: [
    ["(a)", "State TWO ways in which the structure of a plant cell differs from that of an animal cell.", 2],
    ["(b)(i)", "Figure 1 shows a diagram of a specialized cell.\n\nIdentify the type of cell shown in Figure 1.", 1, { figures: [art["specialized-cell"]] }],
    ["(b)(ii)", "Explain how the structure of the cell shown in Figure 1 makes it suitable for its function.", 4],
    ["(c)(i)", "List THREE characteristics of living organisms, other than respiration and feeding.", 3],
    ["(c)(ii)", "Whodat tells his teacher that a car is more alive than a plant because it takes in oxygen and gives out carbon dioxide, and because it moves.\n\nExplain why respiration and feeding are characteristics that CANNOT be applied to a car.", 5, { responseLabels: ["Respiration", "Feeding"] }],
  ] },
  { prompt: "Enzymes are biological compounds which speed up the rate of chemical reactions.", parts: [
    ["(a)(i)", "Give the names of TWO enzymes associated with digestion in humans, and state ONE function of EACH enzyme named.", 4, { responseLabels: ["First enzyme and function", "Second enzyme and function"] }],
    ["(a)(ii)", "The breakdown of food takes place in the mouth, stomach and small intestine. Name the type of digestion for which the teeth in the mouth are responsible.", 1],
    ["(a)(iii)", "Humans have four types of teeth. State which type of tooth is MAINLY responsible for the digestion named in (a)(ii) above.", 1],
    ["(b)(i)", "Both temperature and pH affect the manner in which enzymes function. Figures 2 and 3 are graphs showing the rate of reaction of amylase over a range of temperatures and pH.\n\nAt approximately which temperature and pH does amylase function the BEST?", 2, { figures: [art["enzyme-graphs"]], responseLabels: ["Temperature", "pH"] }],
    ["(b)(ii)", "Suggest what effect temperatures GREATER than 55 °C would have on enzymes.", 1],
    ["(c)(i)", "Consumption of excessive amounts of carbohydrates and fats may contribute to the development of diabetes mellitus. Explain the role of the pancreas in the development of this disease.", 4],
    ["(c)(ii)", "Suggest TWO methods, other than the use of medication, which could be used to manage diabetes mellitus.", 2],
  ] },
  { prompt: "Mitosis and meiosis are two types of cell division which take place in humans.", parts: [
    ["(a)(i)", "Which type of cell division results in identical offspring?", 1],
    ["(a)(ii)", "State the number of chromosomes that will be found in the daughter cells of the cell division named in (a)(i) above.", 1],
    ["(a)(iii)", "In which type of cell does mitosis take place?", 1],
    ["(b)(i)", "During meiosis, an event occurs in which there is the exchange of small parts of DNA between homologous chromosomes.\n\nState the name of this event.", 1],
    ["(b)(ii)", "State the source of the homologous chromosomes and the importance of the event named in (b)(i) above.", 2, { responseLabels: ["Source", "Importance"] }],
    ["(c)(i)", "Figure 4 shows the menstrual cycle of a human female, highlighting changes which occur in hormonal levels, the uterus and the ovary.\n\nDescribe the changes occurring in the menstrual cycle from\n\nDay 0 – Day 5\nDay 6 – Day 14.", 4, { figures: [art["menstrual-cycle"]], responseLabels: ["Day 0 – Day 5", "Day 6 – Day 14"] }],
    ["(c)(ii)", "Describe the changes that take place with progesterone levels AFTER ovulation, if pregnancy occurs, and if pregnancy does NOT occur.", 3, { responseLabels: ["After ovulation", "If pregnancy occurs", "If pregnancy does not occur"] }],
    ["(d)", "Outline how follicle-stimulating hormone (FSH) controls the production of oestrogen.", 2],
  ] },
  { parts: [
    ["(a)", "Name the vector for leptospirosis and the vector for gastroenteritis.", 2, { responseLabels: ["Leptospirosis", "Gastroenteritis"] }],
    ["(b)", "You are asked to educate your community about BOTH leptospirosis and gastroenteritis. Write the information that must be provided for EACH disease, using the following headings:\n\n– Name of disease\n– Signs and symptoms\n– Ways to prevent pathogens from entering the body\n– Prevention and control of the vectors", 13, { responseLabels: ["Leptospirosis", "Gastroenteritis"] }],
  ] },
  { prompt: "Citizens are advised to avoid contact with polluted waters after a hurricane.", parts: [
    ["(a)(i)", "Define the term ‘pollutant’, and give an example of a pollutant that CANNOT be seen or touched.", 2],
    ["(a)(ii)", "Outline ONE way in which water can be purified on a small scale.", 1],
    ["(a)(iii)", "Explain how water can become polluted after a hurricane.", 5],
    ["(b)", "After drinking water at school, some students become ill.\n\nDescribe a test for determining if your school's water supply is contaminated with bacteria, and explain how the results of the test are to be interpreted.", 7],
  ] },
];

const answerGuidance = [
  [
    "HIV means human immunodeficiency virus; AIDS means acquired immunodeficiency syndrome. HIV is the virus; AIDS is the most advanced stage of HIV infection, not a synonym for HIV.",
    "Other routes include sharing contaminated needles/syringes or receiving contaminated blood products, and transmission from parent to baby during pregnancy, birth or breastfeeding. HIV is not spread by ordinary contact such as sharing food, hugging or shaking hands.",
    "AIDS-related illness can include persistent fever, prolonged diarrhoea, night sweats, recurrent/opportunistic infections or oral thrush. These symptoms are not diagnostic on their own; HIV testing is needed and effective treatment is available.",
    "Draw a titled bar graph of deaths by age group: 15–24: 321; 25–34: 750; 35–44: 240; 45–54: 125. Label both axes, use an even scale and plot bars accurately. The table is historical 2010 data, not current HIV statistics.",
    "Deaths are highest among ages 25–34 (750), then 15–24 (321), 35–44 (240), and lowest among 45–54 (125). State the comparisons with the correct values/order.",
    "Deaths among people aged 25–44 can reduce the workforce, household income, caregiving and skilled labour; increase orphanhood and health/social-service costs; and affect tax revenue and productivity. Give three distinct country-level effects without implying all people living with HIV become ill or die.",
  ],
  [
    "Plant cells have a cellulose cell wall and chloroplasts; they usually have a large permanent vacuole. Animal cells lack a cell wall and chloroplasts. State two accurate differences.",
    "The specialised cell is a sperm cell.",
    "Its flagellum propels it towards the ovum; many mitochondria provide energy for movement; the acrosome contains enzymes that help it penetrate the egg coverings; its haploid nucleus carries paternal genetic material. Link structure to function.",
    "Examples include movement, sensitivity, growth, reproduction, excretion and homeostasis. Give three other than respiration/feeding.",
    "A car does not respire biologically: fuel combustion uses oxygen but is not cellular enzyme-controlled respiration releasing energy from food in living cells. A car also does not feed or assimilate nutrients; fuel is not food. Movement or exhaust alone do not make it alive.",
  ],
  [
    "Examples: amylase breaks starch into sugars; protease/pepsin breaks proteins into peptides/amino acids; lipase breaks fats into fatty acids and glycerol. Name two enzymes and pair each with a correct function.",
    "Teeth carry out mechanical (physical) digestion by cutting and grinding food.",
    "Incisors mainly cut/ bite food; molars and premolars grind it. The question's intended answer for mechanical digestion is molars (accept premolars where justified).",
    "From the plotted curves, amylase works best at about 37–40 °C and around pH 7–7.5. Read approximate peaks; do not claim more precision than the graph supports.",
    "Above about 55 °C, the enzyme's structure/active site becomes denatured and reaction rate falls sharply; denaturation is often irreversible.",
    "The source's causal wording is too simple. Type 1 diabetes involves autoimmune destruction of pancreatic beta cells and insulin deficiency; it is not caused by eating too much carbohydrate/fat. Type 2 involves insulin resistance and relative beta-cell dysfunction, with multiple interacting risk factors. Explain the pancreas/insulin role without blaming a person or equating diet with all diabetes.",
    "Management may include balanced meals and portion planning, regular physical activity, monitoring and clinical follow-up. Do not suggest these replace prescribed medication/insulin; advice is individual.",
  ],
  [
    "Mitosis produces genetically similar/identical daughter cells (apart from mutations).",
    "Human somatic-cell mitosis produces daughter cells with 46 chromosomes, the same number as the parent cell.",
    "Mitosis occurs in somatic/body cells used for growth and repair. Germ-line cells undergo meiosis to make gametes.",
    "The exchange of DNA between homologous chromosomes is crossing over (recombination).",
    "One homologous chromosome comes from each parent. Crossing over creates new allele combinations and increases genetic variation in gametes.",
    "In the source's 28-day model, menstruation is around days 0/1–5 as the uterine lining sheds. From days 6–14, an ovarian follicle/ovum matures, oestrogen rises and the uterine lining rebuilds; ovulation is shown near day 14. Actual cycle timing varies.",
    "After ovulation, progesterone rises as the corpus luteum forms. If pregnancy occurs, it remains elevated to support the uterine lining; if not, the corpus luteum degenerates and progesterone falls, allowing the lining to break down. Follow the plotted model while avoiding a universal day-by-day claim.",
    "FSH from the pituitary stimulates ovarian follicles to grow and mature; follicle cells then produce oestrogen. Explain the hormone-to-ovary link.",
  ],
  [
    "Rats and other infected mammals are important reservoirs for Leptospira; infection comes from contact with infected urine or urine-contaminated water/soil, not usually a vector bite. A housefly can mechanically carry some pathogens that cause gastroenteritis, but gastroenteritis has many causes and routes.",
    "Leptospirosis is caused by Leptospira bacteria. Possible symptoms include fever, headache, muscle pain, nausea/vomiting and red eyes; severe disease can affect kidneys/liver. Prevent exposure by avoiding floodwater/urine-contaminated water, covering cuts, wearing protective boots/gloves and controlling rodents through safe sanitation. Gastroenteritis is a group of illnesses (viral, bacterial, parasitic or toxin-related) causing diarrhoea, vomiting and cramps; prevent it with safe water, handwashing, safe food handling/cooking and sanitation. Flies may mechanically transfer contamination, so cover food and manage waste. Do not teach rats or flies as necessary causes of every case.",
  ],
  [
    "A pollutant is a substance or form of energy introduced into the environment at a level that causes harm. An invisible/untouchable example is carbon monoxide, carbon dioxide, sewage microbes or noise.",
    "A small-scale method is boiling water, or filtering followed by approved disinfection. For the single mark, name one appropriate treatment.",
    "A hurricane can overwhelm sewers and latrines, wash animal/human waste, chemicals, fuel and rubbish into wells/rivers, damage pipes and cause sediment runoff. Explain how contamination reaches water and can expose people.",
    "Use a validated, teacher-supervised indicator test (such as a prepared coliform presence/absence kit or membrane filtration). Collect a sterile labelled sample and an appropriate control, follow the kit/incubation instructions, and interpret a positive indicator result as evidence of faecal contamination requiring treatment/investigation. A negative single sample does not prove water is absolutely safe. Do not culture unknown school water unsupervised; use a certified laboratory for drinking-water decisions.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2013, session: "MJ", title: "May/June 2013 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Each question is worth 15 marks. Use the figures and table where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2013 MJ.pdf",
    uniqueQuestionPdfPages: [[2, 3, 4], [4, 5], [6, 7], [8, 9, 10], [11], [14]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2013-MJ-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "d1de516d2e9ca97ef13a1104f5dd7e4d9cee7851ca437c53ad10dd1026190d61",
    scientificReviewSources: [
      { url: "https://www.who.int/news-room/fact-sheets/detail/hiv-aids", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "1(a)-1(b)(iii)", note: "HIV is the virus; AIDS is advanced HIV disease; transmission routes and symptoms vary, and ordinary casual contact is not a route." },
      { url: "https://www.cdc.gov/leptospirosis/about/", publisher: "U.S. Centers for Disease Control and Prevention", reviewed: "2026-11-28", appliesTo: "5(a)-5(b)", note: "Leptospira spreads through urine from infected animals and contaminated water/soil; rodents are reservoirs, but many mammals can carry it." },
      { url: "https://www.who.int/teams/environment-climate-change-and-health/water-sanitation-and-health/environmental-health-in-emergencies/humanitarian-emergencies", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "6(a)-6(b)", note: "Hurricanes/emergencies can contaminate water; investigate and use safe water treatment and sanitation." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/diabetes", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "3(c)", note: "Type 1 diabetes is autoimmune and insulin-dependent; Type 2 involves insulin resistance and multiple factors, not simply excessive carbohydrate consumption." },
      { url: "https://cdn.who.int/media/docs/default-source/wash-documents/water-safety-and-quality/dwq-guidelines-4/gdwq_4ed_with_third-addenda_water-safety-plans.pdf", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "6(b)", note: "Microbial water testing is indicator-based and a single negative sample does not establish absolute safety." },
    ],
    editorialNotes: [
      "Question pages were visually checked against the rendered source. Pages 12–13 and 15–16 contain only continuation answer lines. Table 1's values are 321, 750, 240 and 125; they remain digital, while the original blank grid is a figure-only drawing background.",
      "Figures 2 and 3 are in one figure-only crop for comparison. The temperature and pH scales, labels and curves remain complete. Figure 4 retains its original integrated diagram labels; its caption and question text are digital.",
      "The native-text extractor missed the opening parenthesis in the four-mark allocation for 4(c)(i). The rendered source confirms four marks, making Question 4 total fifteen.",
      "Question 1's historical scenario does not establish a universal HIV-to-AIDS timeline. HIV and AIDS are distinct; review must not suggest that weight loss alone diagnoses either, or stigmatise the character.",
      "Question 3(c) needs feedback distinguishing insulin deficiency from insulin resistance and avoiding the claim that eating carbohydrate directly causes all diabetes. Treatment advice must not imply that lifestyle measures replace prescribed care.",
      "Question 4(a)(i) refers to identical offspring in a cell-division context; accept the intended mitosis answer while explaining daughter cells. Figure 4 depicts an idealised 28-day cycle, not a universal personal calendar.",
      "Question 5 calls a rat a vector for leptospirosis; review must explain the reservoir host and urine-contaminated water route. Gastroenteritis has several causes and routes: a housefly is a possible mechanical carrier, not a necessary cause of every case.",
      "Question 6(b) calls for an examination description of safe water testing, not instructions for unsupervised cultivation of unknown pathogens. Grading should recognise appropriate indicator tests, controls and interpretation without treating a negative single test as proof of absolute safety.",
      "SPARK-authored per-mark criteria cover all 32 response parts and 90 marks. The key corrects the source's Type 1 diabetes claim, distinguishes leptospirosis reservoirs from vectors, handles HIV without stigma, and keeps school-water testing supervised and indicator-based. This is not an official CXC scheme; written scores remain disabled pending V2 calibration.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks,
      guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2013_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(description => ({
        marks: 1, description, authoredBySpark: true, sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
