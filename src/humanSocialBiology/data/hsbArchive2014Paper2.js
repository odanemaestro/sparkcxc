import figures from "./hsbArchiveFigures.json";
import { HSB_2014_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2014Paper2AuthoredScheme";

const sitting = "2014-mj-p2";
const art = figures[sitting];
const questions = [
  { prompt: "Human Immunodeficiency Virus (HIV) is commonly transmitted via unprotected sex with an infected person.", parts: [
    ["(a)", "Suggest TWO other ways by which HIV is transmitted.", 2],
    ["(b)(i)", "Acquired Immune Deficiency Syndrome (AIDS) is caused by a human immunodeficiency virus. This virus affects some cells of the circulatory system.\n\nName the cell that is specifically targeted and destroyed by the human immunodeficiency virus.", 1],
    ["(b)(ii)", "State TWO signs or symptoms of AIDS.", 2],
    ["(c)", "Both gonorrhoea and syphilis are transmitted via unprotected sex with an infected person. Why are these diseases referred to as venereal and AIDS is NOT referred to as venereal?", 1],
    ["(d)(i)", "Table 1 shows the estimated prevalence of HIV, and the deaths due to AIDS within the Caribbean, at the end of 2009.\n\nOn the grid provided in Figure 1, construct a bar graph of the number of deaths due to AIDS, using the data in Table 1.", 3, {
      table: { caption: "Table 1: Estimated HIV prevalence and deaths due to AIDS in the Caribbean", rowHeading: "Country", columns: ["Persons Living With HIV/AIDS", "Deaths Due to AIDS"], rows: [
        ["The Bahamas", "660", "50"], ["Barbados", "210", "12"], ["Cuba", "710", "15"], ["The Dominican Republic", "5 700", "230"], ["Haiti", "12 000", "710"], ["Jamaica", "3 200", "120"], ["Trinidad and Tobago", "1 500", "90"],
      ] },
      drawing: true, background: art["graph-grid"], drawingLabel: "Bar graph drawing area for Question 1",
      drawingInstructions: "Draw with a mouse or touch. Use the answer box to add your title, axis labels, scale or a description of the bars.",
    }],
    ["(d)(ii)", "Which country has the HIGHEST number of persons living with HIV/AIDS?", 1],
    ["(d)(iii)", "Which country has the LOWEST number of deaths due to AIDS?", 1],
    ["(d)(iv)", "The Bahamas and Cuba have almost similar numbers of persons living with HIV/AIDS. However, Cuba has 15 deaths while The Bahamas has 50 deaths due to AIDS.\n\nSuggest ONE reason why Cuba has LESS deaths than The Bahamas.", 2],
    ["(e)", "The economy of some countries depends heavily on tourism. Suggest ONE effect that a high incidence of AIDS would have on these countries.", 2],
  ] },
  { prompt: "Figure 2 shows a typical plant cell.", figures: [art["plant-cell"]], parts: [
    ["(a)(i)", "Name the organelles labelled A and B in Figure 2.", 2, { responseLabels: ["A", "B"] }],
    ["(a)(ii)", "State ONE function of EACH of the organelles labelled C and D.", 2, { responseLabels: ["Function of C", "Function of D"] }],
    ["(b)(i)", "You are required to view a virus and a typical plant cell under a microscope.\n\nIdentify ONE feature that is common to both a virus and a typical plant cell.", 1],
    ["(b)(ii)", "Suggest TWO differences that would be observed between the virus and the typical plant cell.", 2],
    ["(c)(i)", "Figure 3 shows three different types of cells found in the human body.\n\nName the cell labelled Y in Figure 3.", 1, { figures: [art["human-cells"]] }],
    ["(c)(ii)", "Are the cells in Figure 3 classified as differentiated or undifferentiated?", 1],
    ["(d)", "Children in a pre-school breathe deeply while running around in a park. They laugh a lot even when they are hurt, and they run to mummy for a snack.\n\nName THREE characteristics of living organisms that these children illustrate while playing in the park.", 3],
    ["(e)", "Bernadette tells Georgiana that a flame is a living organism because it moves, grows and reproduces by sparks. Is Bernadette correct? Explain your answer.", 3],
  ] },
  { parts: [
    ["(a)", "Figure 4 shows a diagram of the human alimentary canal.\n\nName the structures labelled A and B in Figure 4, and state ONE function of EACH structure.", 4, { figures: [art["alimentary-canal"]], responseLabels: ["A", "Function of A", "B", "Function of B"] }],
    ["(b)(i)", "A pancreas becomes diseased and stops producing pancreatic juice.\n\nName ONE food group whose digestion would be affected.", 1],
    ["(b)(ii)", "State ONE effect that a deficiency of the food group named in (i) above would have on the human body.", 1],
    ["(c)(i)", "Figure 5 shows an experiment used to demonstrate the digestion of starch by amylase.\n\nIn which of the three test tubes would the starch be digested?", 1, { figures: [art["amylase-experiment"]] }],
    ["(c)(ii)", "Explain why starch would NOT be digested in the other two test tubes.", 4],
    ["(d)(i)", "Veera does not chew her food properly before swallowing it.\n\nExplain why Veera’s way of briefly chewing her food is bad for the digestion of the food.", 3],
    ["(d)(ii)", "In which region of the digestive system would the final stage of the digestion of starches occur?", 1],
  ] },
  { parts: [
    ["(a)", "Complete the following sentences:\n\nMeiosis is a type of cell division in which the chromosome number is __________.\n\nAt the end of meiosis in humans, each daughter cell contains __________ chromosomes.", 2, { responseLabels: ["Chromosome number is", "Chromosomes in each daughter cell"] }],
    ["(b)(i)", "Both mitosis and meiosis occur in human cells. Meiosis occurs in only one type of cell while mitosis occurs in all other types of cell.\n\nName the type of cell in which meiosis occurs.", 1],
    ["(b)(ii)", "State TWO differences between mitosis and meiosis.", 2],
    ["(c)", "During meiosis, similar chromosomes pair up and exchange genes. During fertilization, the normal chromosome number is attained.\n\nName a genetic disease that results if the zygote receives an extra chromosome.", 1],
    ["(d)(i)", "Nayana is approaching puberty and is curious about the menstrual cycle. Her mother uses the diagram shown in Figure 6 to help her to understand the cycle.\n\nDuring which period does menstruation occur?", 1, { figures: [art["menstrual-cycle"]] }],
    ["(d)(ii)", "What occurs within the ovary as the wall of the uterus starts to thicken, and during which days of the cycle does this occur?", 2],
    ["(d)(iii)", "Between days 14 and 28, what is the pattern seen with the ovarian hormonal levels if pregnancy does NOT occur?", 4],
    ["(d)(iv)", "Nayana’s mother also explains to her that there are hormones produced by her pituitary gland which stimulate her ovaries to produce hormones.\n\na) Which pituitary hormone controls ovulation?\nb) On which day does ovulation occur?", 2, { responseLabels: ["a) Pituitary hormone", "b) Day"] }],
  ] },
  { parts: [
    ["(a)(i)", "Name the mosquito that causes dengue and state TWO symptoms of dengue.", 3],
    ["(a)(ii)", "Explain how a mosquito spreads dengue.", 3],
    ["(b)(i)", "The garbage collectors where Devon lives have been on strike for three weeks and the neighbours are now experiencing vomiting and diarrhoea.\n\nExplain why these signs of diseases (vomiting and diarrhoea) have spread through the neighbourhood.", 3],
    ["(b)(ii)", "Suggest THREE measures that Devon’s community could take to prevent the spread of diseases such as gastroenteritis and leptospirosis. Provide reasons for your suggestions.", 6],
  ] },
  { parts: [
    ["(a)(i)", "Define the term ‘pollution’ and give ONE example of a water pollutant.", 3],
    ["(a)(ii)", "Describe the process of eutrophication.", 3],
    ["(b)(i)", "Heavy rains cause flooding in farmland areas in a Caribbean country.\n\nExplain why members of your community become ill after eating vegetables from the flooded areas, and suggest TWO measures that they should take to prevent the illness.", 5],
    ["(b)(ii)", "Your class is required to test the flood water for bacteria. Describe the test for bacteria, and suggest TWO methods that could be used to sterilize the flood water.", 4],
  ] },
];

const answerGuidance = [
  [
    "HIV can also be transmitted through sharing contaminated needles/syringes, contaminated blood products, or from parent to child during pregnancy, birth or breastfeeding. It is not spread by ordinary contact such as hugging, sharing food or using the same toilet.",
    "HIV targets CD4 T-helper lymphocytes (a type of white blood cell), weakening immune defence.",
    "Possible AIDS-related symptoms or illness include persistent fever, weight loss, prolonged diarrhoea, night sweats or opportunistic infections. These are not specific to HIV; diagnosis requires testing and treatment is available.",
    "The paper's distinction is inaccurate: HIV is sexually transmissible and can be considered an STI, but it also has blood-borne and parent-to-child routes. Gonorrhoea and syphilis also have nonsexual transmission routes in some circumstances. ‘Venereal’ is historical terminology, not a sound basis for separating HIV.",
    "Construct a bar graph of the 2009 AIDS-death counts: Bahamas 50, Barbados 12, Cuba 15, Dominican Republic 230, Haiti 710, Jamaica 120, Trinidad and Tobago 90. Include title, labelled country axis, deaths axis, a suitable even scale and bars of correct relative height. These are historical estimates, not current case counts.",
    "Haiti has the greatest estimated number living with HIV/AIDS in this table (12,000). Compare the supplied 2009 values only.",
    "Barbados has the lowest deaths (12), not Cuba. Read the deaths column and compare every listed country.",
    "Possible explanations include differences in treatment access, diagnosis, prevention, reporting or timing of the estimates. The table cannot establish why Cuba's death count differs; do not attribute a cause as fact.",
    "A high disease burden could affect tourism through workforce illness/absence, healthcare costs, visitor perceptions or reduced productivity. Avoid stigmatising people living with HIV or suggesting visitors can acquire HIV through casual contact.",
  ],
  [
    "A is the nucleus and B is the endoplasmic reticulum (the figure's full leader line is retained).",
    "C is a chloroplast, which carries out photosynthesis; D is a mitochondrion, where aerobic respiration releases usable energy. Give one accurate function for each.",
    "Both contain genetic material (nucleic acid). Viruses have DNA or RNA; plant cells have DNA. Do not claim viruses are cells or have organelles.",
    "A virus is much smaller and acellular, has a protein coat and can reproduce only inside a host cell; a plant cell has membrane-bound cytoplasm and organelles, and can carry out cellular metabolism. Give two distinct observable/structural differences.",
    "Y is a neuron (nerve cell), specialised to transmit electrical impulses.",
    "They are differentiated (specialised) cells with structures suited to different functions.",
    "Examples include respiration (deep breathing), movement, sensitivity (responding to pain/play), nutrition (seeking food), growth or reproduction. Name three characteristics illustrated by the scenario.",
    "No. A flame is not made of cells and has no biological metabolism, homeostasis or heredity. It can spread and change size by combustion, but these superficial similarities do not make it a living organism.",
  ],
  [
    "A is the liver, which produces bile and processes nutrients; B is the oesophagus, which moves swallowed food to the stomach by peristalsis.",
    "Carbohydrate, protein and fat digestion can all be affected because pancreatic juice contains enzymes such as amylase, proteases and lipase. Name one affected food group.",
    "A deficiency of the named nutrient group can reduce energy supply (carbohydrate/fat) or impair growth and tissue repair (protein). Give an effect that matches the answer in (i).",
    "Starch is digested in Test Tube 1, which contains active amylase at 37°C.",
    "Tube 2 contains boiled amylase; heat denatures the enzyme's active site. Tube 3 has water but no amylase. In both, starch is not broken down by amylase; explain the correct condition for enzyme action.",
    "Chewing mechanically breaks food into smaller pieces and mixes it with saliva, increasing surface area and allowing amylase to begin starch digestion. Swallowing large pieces makes digestion less efficient and can pose a choking risk.",
    "The final stages of starch digestion occur in the small intestine, where pancreatic and intestinal enzymes convert starch/dextrins to simple sugars such as glucose.",
  ],
  [
    "In meiosis, chromosome number is halved (reduced); human gametes contain 23 chromosomes.",
    "Meiosis occurs in germ-line/reproductive cells in the gonads to form gametes.",
    "Mitosis has one division and produces two genetically similar diploid cells for growth/repair. Meiosis has two divisions and produces four genetically varied haploid cells for sexual reproduction. Give two differences.",
    "Down syndrome (trisomy 21) is one example. An extra chromosome can cause other trisomies, so accept another valid genetic condition caused by a specific chromosome gain.",
    "In the diagram's 28-day model, menstruation is about days 1–5. Actual cycle length and bleeding duration vary; day 14 is not universal.",
    "A follicle/ovum matures in the ovary while the uterine lining thickens, mainly during the follicular phase shown (approximately days 5–14).",
    "If pregnancy does not occur, the corpus luteum breaks down and progesterone and oestrogen fall; the uterine lining is shed and a new cycle begins. Read the plotted trends, while recognising the figure is a simplified model.",
    "The pituitary hormone is luteinising hormone (LH); the diagram places ovulation at about day 14. Real ovulation timing varies between cycles.",
  ],
  [
    "The main vector is the female Aedes aegypti mosquito. Dengue is caused by a virus, not by the mosquito itself. Symptoms may include high fever, headache, pain behind the eyes, muscle/joint pain, nausea or rash.",
    "A mosquito bites a person with dengue virus, the virus replicates in the mosquito, and an infected mosquito later transmits it while feeding on another person. Dengue is not spread by ordinary person-to-person contact.",
    "Poorly stored rubbish attracts flies and rodents; pathogens can contaminate food, hands, soil and water. Many people then encounter the same contaminated source, causing vomiting/diarrhoea cases to cluster. The symptoms alone do not identify one disease.",
    "Use covered, timely rubbish collection; store and prepare food safely; provide clean water and handwashing; control rodents without unsafe poison use; remove mosquito breeding containers and seek public-health support. Explain three separate measures and their effect on gastroenteritis/leptospirosis transmission.",
  ],
  [
    "Pollution is the introduction of substances or energy into the environment at levels that harm organisms or ecosystems. Water pollutants include sewage, fertilisers, pesticides, oil, plastics or pathogens.",
    "Nutrient-rich runoff (especially nitrates/phosphates) causes rapid algal growth. Algae block light and later die; decomposers use oxygen as they break them down, lowering dissolved oxygen and harming aquatic life.",
    "Floodwater can spread sewage, animal waste and pathogens onto crops. Avoid eating produce contaminated by floodwater; discard unsafe items, wash hands, use safe water and cook food thoroughly. Give two protective actions and explain the contamination risk.",
    "Testing for bacteria should be done by trained staff with sterile sampling and a validated method, such as membrane filtration or a suitable presence/absence test; do not culture unknown floodwater at home. Safe drinking-water treatment may include boiling or an approved chlorine dose with adequate contact time. Boiling/disinfection can kill many microbes but does not remove chemical contamination or guarantee safe water if it is recontaminated.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2014, session: "MJ", title: "May/June 2014 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Use the figures and tables where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2014 MJ.pdf",
    uniqueQuestionPdfPages: [[3, 4, 5], [6, 7, 8], [9, 10, 11], [12, 13, 14], [15, 16, 17], [18, 19, 20]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2014-MJ-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "90eb8d296749cdf0b0e74934912debc211032f1b60b71b8f07e4455e4b48c253",
    scientificReviewSources: [
      { url: "https://www.who.int/news-room/fact-sheets/detail/hiv-aids", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "1(a)-1(c), 1(e)", note: "HIV transmission routes, CD4 target cells, advanced disease, and absence of transmission through casual contact; HIV can be sexually transmitted." },
      { url: "https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "5(a)(i)-5(a)(ii)", note: "Dengue is a viral infection transmitted mainly by infected female Aedes aegypti mosquitoes; symptoms are variable." },
      { url: "https://www.who.int/news-room/fact-sheets/detail/menstrual-health", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "4(d)(i)-4(d)(iv)", note: "Menstrual cycles vary; ovulation occurs around the midpoint on average and menstrual health information should be accurate and stigma-free." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/cholera-outbreaks", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "6(c)-6(d)", note: "Safe household water and food practices; treatment of cloudy/contaminated water and safe storage after disinfection." },
    ],
    editorialNotes: [
      "Question 1(c) preserves a misleading historical distinction. HIV is sexually transmissible and also has nonsexual transmission routes; review guidance must not imply that HIV is excluded from STIs or that gonorrhoea and syphilis have no other routes.",
      "Table 1 is the paper's historical 2009 dataset. Review it as supplied rather than presenting the counts as current prevalence. Question 1(e) must not imply that casual contact with a visitor or a person living with HIV transmits HIV.",
      "Figure 2 label B points to endoplasmic reticulum. Preserve the complete label line and the cell's lower boundary in the crop.",
      "The microscope comparison in question 2(b) does not specify a microscope type. Review must distinguish electron-microscope images of viruses from the resolution of a school light microscope.",
      "Question 4(b) oversimplifies which cells divide. Review guidance should identify germline cells undergoing meiosis without claiming that every other mature human cell divides by mitosis.",
      "Figure 6 retains its original oestrogen/ovulation annotation. Review guidance must explain the pituitary LH surge, the role of oestrogen feedback and the variability of actual menstrual cycles; day 14 is the illustrated model.",
      "Question 5(a)(i) says the mosquito ‘causes’ dengue. Review guidance must distinguish the Aedes vector from the causative dengue virus.",
      "Question 6(b)(ii) uses ‘sterilize’. Before release, review safe teacher-supervised microbiology procedures and distinguish disinfection from complete sterilisation. Never direct students to culture unknown floodwater at home.",
      "SPARK-authored per-mark criteria cover all 40 response parts and 90 marks. The key corrects the HIV classification error, keeps Caribbean HIV counts historical, explains the menstrual-cycle figure as a 28-day model, distinguishes dengue virus from its mosquito vector, and restricts floodwater testing to safe supervised methods. It is not an official CXC scheme; written grading remains disabled pending V2 calibration.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks,
      guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2014_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(description => ({
        marks: 1, description, authoredBySpark: true, sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
