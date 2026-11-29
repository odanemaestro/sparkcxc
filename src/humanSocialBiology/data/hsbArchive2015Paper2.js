import figures from "./hsbArchiveFigures.json";
import { HSB_2015_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2015Paper2AuthoredScheme";

const sitting = "2015-mj-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)", "The human body is composed of about 70% water. All of our body reactions take place in a fluid medium.\n\nState TWO functions of water OTHER THAN it is the medium in which reactions occur.", 2],
    ["(b)(i)", "Apart from water, the human body needs a balanced diet in order for it to perform at its best.\n\nWhat is meant by the term ‘balanced diet’?", 2],
    ["(b)(ii)", "Name TWO nutrients which must be present in a balanced diet to provide the energy for a person’s activities.", 2],
    ["(c)(i)", "Amari visits the National Science Centre and sees the following experiment being conducted.\n\nA sample of a substance is divided into two parts, one part placed in Test Tube 1 and the other part in Test Tube 2. Benedict’s solution is added to both test tubes and the test tubes are shaken. Test Tube 1 is then heated.\n\nThe colour changes from blue to orange-red in Test Tube 1. Name the nutrient that is MOST likely present in the sample.", 1],
    ["(c)(ii)", "Would there be a colour change in Test Tube 2? Give a reason for your answer.", 3],
    ["(d)(i)", "A survey is conducted on four groups of secondary school students on the number of servings of carbohydrates, fats and proteins that they eat during a one-week period. Table 1 shows these results. Study the information in Table 1 and answer the questions that follow.\n\nWhich group of students had the MOST balanced diet? Give a reason for your answer.", 2, { table: {
      caption: "Table 1: Results of a survey among four groups of students", rowHeading: "Group of Students",
      columns: ["Number of Servings of Carbohydrate", "Number of Servings of Fat", "Number of Servings of Protein"],
      rows: [["A", "125", "115", "60"], ["B", "100", "80", "81"], ["C", "60", "7", "30"], ["D", "60", "50", "140"]],
    } }],
    ["(d)(ii)", "Which group of students would be MOST prone to becoming obese? Give a reason for your answer.", 2],
    ["(d)(iii)", "Other than diet and exercise, suggest ONE factor that could contribute to obesity.", 1],
  ] },
  { parts: [
    ["(a)(i)", "Figure 1 shows a diagram of a long bone.\n\nIdentify the parts labelled A and B. Write your answers on Figure 1.", 2, { figures: [art["long-bone"]], responseLabels: ["A", "B"] }],
    ["(a)(ii)", "State ONE benefit of bones being hollow rather than solid.", 1],
    ["(b)", "Name TWO raw materials required for the process of photosynthesis and ONE product of photosynthesis.", 3, { responseLabels: ["Raw materials", "Product"] }],
    ["(c)", "Cindy de-starches (starch removed from the leaf) a variegated leaf and then exposes it to light for several hours. She then tests the leaf for starch using iodine.\n\nWhat are the expected results of her experiment? Explain your answer.", 4],
    ["(d)(i)", "Figure 2 shows a food web.\n\nIdentify the group of organisms that possesses the GREATEST amount of biomass, and suggest the role that they play in the food web.", 2, { figures: [art["food-web"]], responseLabels: ["Organism", "Role"] }],
    ["(d)(ii)", "Explain why each subsequent trophic level possesses LESS energy than the previous level.", 2],
    ["(d)(iii)", "Suggest ONE consequence of the parrots being removed from the food web shown in Figure 2.", 1],
  ] },
  { parts: [
    ["(a)(i)", "Identify the LARGEST source of air pollutants in the world today.", 1],
    ["(a)(ii)", "Name TWO gases that contribute to global warming.", 2],
    ["(b)", "What is the function of breathing in humans?", 2],
    ["(c)(i)", "Fredrick is training for a track and field event at school. His coach tells him he needs to increase his vital capacity.\n\nState what is meant by the term ‘vital capacity’.", 1],
    ["(c)(ii)", "To increase his vital capacity, the coach recommends that Fredrick increases his exercise regime and avoid smoking. Explain the effects of exercise and smoking on his vital capacity.", 4, { responseLabels: ["Exercise", "Smoking"] }],
    ["(c)(iii)", "Fredrick’s team-mate advises him to start training at higher altitudes in preparation for his next race. Would training at a higher altitude improve his performance? Explain your answer.", 3],
    ["(c)(iv)", "Fredrick trains in a city that has polluted air. Will this adversely affect his performance? Give a reason for your answer.", 2],
  ] },
  { parts: [
    ["(a)", "Complete the following sentences by choosing the correct words from the list provided in brackets.\n\n(blood pressure, systole, ventricles, atria, diastole)\n\nWhen the chambers of the heart contract, this is called __________. When they relax, this is called __________. These alternating contractions and relaxations are necessary to force the blood through the blood vessels.", 2, { responseLabels: ["When the chambers contract", "When they relax"] }],
    ["(b)(i)", "Plaque on the walls of arteries causes the hardening of the arteries.\n\nName the disease that describes the condition of hardening of the arteries and state ONE symptom of this disease.", 2, { responseLabels: ["Disease", "Symptom"] }],
    ["(b)(ii)", "As a result of the disease named in (b) (i) above, the internal diameter of the artery is reduced and this could lead to the development of hypertension. Name TWO factors that may contribuute to hypertension.", 2],
    ["(c)", "The arteries leading to Brian’s brain are becoming clogged. Briefly describe the effects that these clogged arteries would have on Brian’s brain, and hence on Brian.", 4],
    ["(d)(i)", "Hypertension is often linked to diabetes mellitus. Figure 3 shows the relationship between blood glucose levels and meals, of two persons, Axel and Golda.\n\nWhich person, Axel or Golda, is MOST likely suffering from diabetes mellitus? Explain your answer.", 3, { figures: [art["blood-glucose"]] }],
    ["(d)(ii)", "Explain ONE way in which genetic engineering has assisted in the treatment of diabetes mellitus.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Name the process by which eggs and sperms are made and state the importance of this process to fertilization.", 3, { responseLabels: ["Process", "Importance"] }],
    ["(a)(ii)", "Name TWO processes by which genetic variation occurs in humans and state ONE advantage of genetic variation.", 3, { responseLabels: ["Processes", "Advantage"] }],
    ["(b)(i)", "Hosé and Maria are a young married couple. Hosé is just starting a new job in which there are many opportunities for promotion but for the time being is not making very much money. Maria is returning to school to study nursing. Maria’s parents advise the young couple to seek family planning counselling.\n\nSuggest THREE advantages to Hosé and Maria of practising family planning.", 3],
    ["(b)(ii)", "Discuss THREE ways in which family planning benefits a country at large and not just the nuclear family.", 6],
  ] },
  { prompt: "The housefly is an insect which transmits pathogens from waste or faecal matter to foods thus causing diseases. Figure 4 shows the life cycle of the housefly.", figures: [art["housefly-cycle"]], parts: [
    ["(a)", "Name the stages labelled A and B and identify the duration of the processes labelled I, II, III and IV in Figure 4. Write your answers on Figure 4.", 6, { responseLabels: ["A", "B", "I — duration", "II — duration", "III — duration", "IV — duration"] }],
    ["(b)", "After Betty Bob’s graduation dinner, she becomes ill and the doctor suggests that she is suffering from gastroenteritis. Suggest THREE signs/symptoms that Betty Bob may have and advise her of the causative agent for gastroenteritis.", 4, { responseLabels: ["Signs/symptoms", "Causative agent"] }],
    ["(c)", "Typhoid is a disease that can also cause gastroenteritis. Suggest ONE OTHER disease that can cause gastroenteritis and explain TWO measures that could be used to prevent the occurrence of gastroenteritis.", 5, { responseLabels: ["Disease", "Measures"] }],
  ] },
];

const answerGuidance = [
  [
    "Water transports dissolved nutrients and wastes, helps regulate body temperature, lubricates joints and tissues, and supports blood volume. Give two functions other than serving as a reaction medium.",
    "A balanced diet supplies appropriate amounts of energy and essential nutrients, fibre and water for the person's needs, without excess or deficiency.",
    "Carbohydrate and fat are the main energy-yielding nutrients. Protein can also provide energy if needed, but its main roles include growth and tissue repair.",
    "The positive heated Benedict's test indicates a reducing sugar, such as glucose.",
    "No visible positive colour change is expected without heating because Benedict's test requires heat for a reliable result. In Tube 1, blue changed to orange-red, indicating reducing sugar.",
    "Group B is the closest to a varied balance across carbohydrate, fat and protein servings. The table gives counts only, not serving sizes, energy needs or food quality, so describe the comparison without claiming this proves nutritional adequacy.",
    "Group A has the greatest combined number of carbohydrate and fat servings and may be the intended choice. However, serving sizes, total energy, activity and individual needs are not supplied; this table alone cannot predict obesity for any group.",
    "Possible contributors include genetics, some medicines, inadequate sleep, stress, endocrine conditions, age or environmental factors that limit activity and access to nutritious food. Name one plausible factor without blaming individuals.",
  ],
  [
    "A is the marrow cavity (medullary cavity); B is spongy/cancellous bone in the epiphysis.",
    "A hollow shaft reduces bone mass while retaining strength, making the skeleton lighter and movement more energy-efficient.",
    "Photosynthesis uses carbon dioxide and water, with light energy; it produces glucose (often stored as starch) and oxygen. Name two raw materials and one product.",
    "After iodine, only the green parts should turn blue-black because they contain chlorophyll and can photosynthesise to make starch. Non-green parts remain yellow-brown; covered/unlit controls would not make starch. Explain the role of chlorophyll/light.",
    "The banana plant and coconut plant are producers and form the base of the food web; they make organic food by photosynthesis and support consumers. Identify the producer level shown.",
    "Energy is lost at each transfer through respiration and heat, movement, waste, and uneaten/undigested material, so less is available to the next trophic level.",
    "Removing parrots could reduce food for predators that eat them, change competition for fruits/seeds, or allow some foods they consume to increase. Give one consequence supported by the arrows. This is a simplified historical web, not a Caribbean habitat map.",
  ],
  [
    "The source expects motor-vehicle exhaust/road transport as a major source. The question does not define region, pollutant or measurement, so treat this as the 2015 paper's expected response rather than a timeless global ranking.",
    "Carbon dioxide and methane are two greenhouse gases; water vapour, nitrous oxide and some industrial gases also contribute.",
    "Breathing ventilates the lungs, bringing oxygen-rich air to the gas-exchange surfaces and removing carbon dioxide-rich air.",
    "Vital capacity is the maximum volume of air that can be expelled from the lungs after the deepest possible inhalation.",
    "Regular exercise can improve cardiovascular and respiratory fitness and the ability to use oxygen; it may improve measured performance, though adult lung capacity does not necessarily grow substantially. Smoking damages airways/alveoli, increases mucus and inflammation, and reduces gas exchange and exercise capacity.",
    "At altitude, lower oxygen availability can stimulate acclimatisation (including increased red-cell production over time), which may help endurance at altitude. It takes time and does not automatically improve sea-level performance; poorly planned altitude training can impair health/performance.",
    "Yes. Pollutants can irritate or damage airways and reduce effective oxygen uptake; carbon monoxide also reduces oxygen transport. The effect depends on exposure and pollutant.",
  ],
  [
    "Chamber contraction is systole; relaxation is diastole.",
    "Atherosclerosis is plaque buildup and narrowing/hardening of arteries. It may have no obvious early symptoms; possible consequences include angina, breathlessness or stroke symptoms if blood flow is reduced. Do not require a symptom in every person.",
    "Risk factors include family history, high-salt diet, excess alcohol, smoking, physical inactivity, higher body weight, stress and some medical conditions. Name two; hypertension often has no symptoms and needs measurement.",
    "Narrowed or blocked arteries can reduce oxygenated blood to parts of the brain, causing impaired function, confusion, weakness, speech/vision problems or stroke. Effects depend on vessel and severity; this vignette is not a diagnosis.",
    "Golda is more likely to have diabetes in the figure: her glucose stays elevated after meals and is labelled uncontrolled, while Axel's levels rise and return towards baseline. The graph illustrates a model and is not a diagnostic test.",
    "Genetic engineering enables human insulin production: the human insulin gene is placed in a microorganism using recombinant DNA, and the cultured cells produce insulin that is collected and purified. One correct benefit is sufficient.",
  ],
  [
    "The process is gametogenesis, involving meiosis to make haploid eggs and sperm. Haploid gametes fuse at fertilization to restore the diploid chromosome number.",
    "Crossing over and independent assortment during meiosis create variation; random fertilization also contributes. Genetic variation can help populations adapt to changing environments and supports natural selection.",
    "Family planning can help the couple choose the timing and number of children, protect health, plan costs and continue education/career goals. Give three relevant advantages without assuming a single ideal family size.",
    "At population level, voluntary family planning can improve maternal/child health, help people complete education and participate in work, support household/community resources and reduce pressure on health/education services. Explain three distinct benefits; access and informed choice matter.",
  ],
  [
    "A is the egg stage and B is the pupa. The figure's intervals vary with temperature, moisture and food; a common warm-condition teaching estimate is roughly egg 1 day, larva 4–6 days, pupa 3–6 days, with adult maturation/egg laying within days. Accept justified ranges and do not treat them as fixed constants; the paper supplies no environmental conditions.",
    "Possible symptoms include diarrhoea, vomiting, abdominal cramps, nausea, fever and dehydration. Gastroenteritis is inflammation/infection of the stomach and intestines caused by different viruses, bacteria, parasites or toxins; do not name one agent as universal.",
    "Other causes include norovirus, rotavirus, Salmonella or pathogenic E. coli. Prevention includes handwashing with soap, safe water, thorough cooking, clean food preparation, refrigeration and safe disposal of faeces. Name another disease/cause and explain two distinct preventive measures.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2015, session: "MJ", title: "May/June 2015 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Use the figures and tables where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2015 MJ.pdf",
    uniqueQuestionPdfPages: [[2, 3, 4], [5, 6, 7], [8, 9], [10, 11], [12, 13], [14, 15]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2015-MJ-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "c194ee00a9be7b1764882d4548238053c6d7d7c4db320169cacaef19bfb6fc87",
    scientificReviewSources: [
      { url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "1(d)", note: "Weight-related health links should not be reduced to serving counts; individual nutritional and health needs vary." },
      { url: "https://www.who.int/publications/i/item/B09461", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "3(d)", note: "Air-pollutant exposure affects respiratory and cardiovascular systems; exposure context matters." },
      { url: "https://www.epa.gov/co-pollution/basic-information-about-carbon-monoxide-co-outdoor-air-pollution", publisher: "U.S. Environmental Protection Agency", reviewed: "2026-11-28", appliesTo: "3(d)", note: "Carbon monoxide reduces oxygen transport in blood." },
      { url: "https://edis.ifas.ufl.edu/publication/IN205/pdf", publisher: "University of Florida IFAS Extension", reviewed: "2026-11-28", appliesTo: "6(a)", note: "Housefly development speed varies with temperature and conditions; stage durations are not fixed constants." },
      { url: "https://www.cdc.gov/food-safety/signs-symptoms/", publisher: "U.S. Centers for Disease Control and Prevention", reviewed: "2026-11-28", appliesTo: "6(b-c)", note: "Foodborne illness symptoms and shellfish/contaminated-water transmission risks; a vignette does not determine a unique causative agent." },
    ],
    editorialNotes: [
      "Question 1(a) preserves the source's approximate 70% body-water figure. Actual body-water proportion varies with age and body composition.",
      "Question 1(d) gives numbers of servings without serving sizes or food composition. Review the source's expected comparison without implying that this alone establishes an individual's nutritional status or future weight.",
      "Figure 2 is the historical food-web model, not a geographically accurate Caribbean community. Retain its original names, including Chimpanzee; do not teach it as a local field example.",
      "Question 3(a)(i)'s ‘world today’ refers to the 2015 source and does not define a pollutant or measurement. Do not present a single historical ranking as a timeless scientific fact.",
      "Question 4(b)(ii) prints ‘contribuute’; this spelling is retained in the digital transcription.",
      "Question 6(a)'s life-cycle intervals vary with environmental conditions, so the rubric must accept justified ranges. Gastroenteritis in 6(b) can have different causative agents; do not present one pathogen as the sole cause.",
      "SPARK-authored teaching guidance is available for all 35 parts. It qualifies the historical pollution and diet comparisons, checks the long-bone and food-web crops, and accepts context-dependent housefly timing. This is not an official CXC scheme; written scoring remains disabled pending calibration.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks,
      guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2015_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1, rule, authoredBySpark: true, sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
