import figures from "./hsbArchiveFigures.json";
import { HSB_2018_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2018Paper2AuthoredScheme";

const sitting = "2018-mj-p2";
const art = figures[sitting];

const questions = [
  {
    group: 1,
    parts: [
      ["(a)(i)", "Figure 1 shows a diagram of the human respiratory system.\n\nName the structures labelled A and B.", 2, {
        figures: [art["respiratory-system"]], responseLabels: ["Name of Structure A", "Name of Structure B"],
      }],
      ["(a)(ii)", "State the function of the structure labelled C.", 1],
      ["(a)(iii)", "Figure 2 shows two X-ray images of the chest. The X-ray images show the positioning of the organs during breathing.\n\nState which X-ray image shows inspiration. Give TWO reasons for your response.", 3, { figures: [art["chest-x-rays"]] }],
      ["(b)", "Figure 3 shows a graph of the volume of air children inhale during different activities.\n\nUse the graph to determine the activity that involves the MOST intake of air and the activity that involves the LEAST intake of air. Suggest ONE reason for the difference in the intake of air for the two activities.", 4, { figures: [art["air-intake"]] }],
      ["(c)(i)", "Figure 4 shows a graph of the breathing rate response to exercise of fit and unfit persons.\n\nState TWO conclusions which can be made from the graph concerning the breathing rates of fit and unfit persons.", 2, { figures: [art["breathing-rate"]] }],
      ["(c)(ii)", "Suggest THREE factors that can contribute to an individual being unfit.", 3],
    ],
  },
  {
    group: 1,
    parts: [
      ["(a)", "Figure 5 shows the front view of the female reproductive system.\n\nComplete the following table by inserting the name and ONE function of EACH labelled organ, A and B.", 4, {
        figures: [art["female-reproductive-system"]],
        responseGrid: {
          rowHeading: "Label", columns: ["Name of Organ", "Function of Organ"],
          rows: [{ label: "A", cells: [null, null] }, { label: "B", cells: [null, null] }],
        },
      }],
      ["(b)", "Figure 6 shows a diagram of part of the female reproductive system during ovulation.\n\nName the processes that are occurring at the areas labelled C and D.", 2, {
        figures: [art.ovulation], responseLabels: ["Process at C", "Process at D"],
      }],
      ["(c)", "Mary has been having miscarriages during the first month of her pregnancies. Her doctor informed her that her ovarian hormonal levels which maintain pregnancy are too low.\n\nSuggest to Mary which hormone is being referred to and explain how low levels of this hormone resulted in her miscarriages.", 3],
      ["(d)", "After being treated for low hormonal levels, Mary becomes pregnant. Her doctor advises her to stop smoking immediately, as women who smoke have more miscarriages than women who do not smoke. Suggest THREE effects that smoking could have on her baby.", 3],
      ["(e)(i)", "Mary considers having an abortion because of the incidence of the Zika virus in the Caribbean and its associated risks. Her doctor explains that a medical abortion can only be done in circumstances where her life is in danger.\n\nSuggest TWO other reasons why an abortion may be considered.", 2],
      ["(e)(ii)", "Explain why a spontaneous abortion could be considered a positive occurrence.", 1],
    ],
  },
  {
    group: 1,
    parts: [
      ["(a)(i)", "The digestive system consists of organs which are responsible for the breaking down of ingested food into simple substances that can be assimilated by body cells.\n\nComplete the following table by inserting either the name or ONE function of the digestive organs at A, B and C.", 3, {
        responseGrid: {
          rowHeading: "", columns: ["Digestive Organ", "Function of Digestive Organ"],
          rows: [
            { label: "A", cells: [null, "Mechanical digestion of food; begins the digestion of starch"] },
            { label: "B", cells: ["Liver", null] },
            { label: "C", cells: [null, "Absorbs water and salts only"] },
          ],
        },
      }],
      ["(a)(ii)", "Define the term ‘absorption’ as it relates to the process of digestion.", 2],
      ["(a)(iii)", "State ONE end product of digestion.", 1],
      ["(b)(i)", "A piece of liver and a piece of bread are both crushed and mixed with water. A sample of both is added to THREE test tubes, A, B and C.\n\nSalivary amylase is added to Test tube A and pepsin is added to Test tube B.\n\nDescribe what would happen to the liver and the bread in EACH test tube, A and B.", 3, { responseLabels: ["Test tube A", "Test tube B"] }],
      ["(b)(ii)", "If hydrogen peroxide is added to Test tube C, state the expected observation and explain why the reaction occurs.", 2],
      ["(c)(i)", "Diabetes mellitus type I is an inheritable disease which is treatable by insulin. Genetic engineering is now being utilized to produce insulin. This involves the use of bacteria and human cells.\n\nDescribe the process by which insulin is produced by genetic engineering.", 3],
      ["(c)(ii)", "Suggest ONE advantage of using insulin produced by genetic engineering rather than insulin obtained from animals.", 1],
    ],
  },
  {
    group: 1,
    parts: [
      ["(a)", "Complete the following table by marking an “X” to indicate which structures are present in EACH cell. The first row has been done for you.", 3, {
        responseGrid: {
          rowHeading: "Structure", columns: ["Bacteria Cell", "Animal Cell", "Plant Cell"], input: "checkbox",
          rows: [
            { label: "Mitochondria", cells: ["", "X", "X"] },
            { label: "Nucleus", cells: [null, null, null] },
            { label: "Cell wall", cells: [null, null, null] },
            { label: "Mucus membrane", cells: [null, null, null] },
          ],
        },
      }],
      ["(b)", "Figure 7 shows a diagram of the cross-section of an animal cell.\n\nMatch the labelled structures above with their functions below by placing the correct letter, A, B or C, on the line next to the function.", 3, {
        figures: [art["animal-cell"]], responseLabels: ["(i) Involved in protein synthesis", "(ii) Generates energy for the cell", "(iii) Encloses the contents of the cell"],
      }],
      ["(c)(i)", "Chen, Shiv and Dale purchase similar lunches from a vendor. While eating, the boys notice mosquito larvae swimming in a vase of flowers on a nearby table. A friend joins them and while greeting them sneezes into his hand before shaking Chen’s hand. The boys finish lunch and Shiv washes his mouth in a nearby spring.\n\nOne week later all of the boys are sick. Chen has the flu, Shiv has contracted cholera and Dale has malaria. Suggest how EACH boy could have contracted his disease.", 3, { responseLabels: ["Chen", "Shiv", "Dale"] }],
      ["(c)(ii)", "List THREE possible symptoms that Shiv may experience.", 3],
      ["(c)(iii)", "Suggest THREE preventative actions that could have been taken to reduce the possibility of Dale contracting malaria.", 3],
    ],
  },
  {
    group: 2,
    parts: [
      ["(a)(i)", "State ONE advantage and ONE disadvantage of using an antiserum and name ONE situation in which an antiserum should be used.", 3, { responseLabels: ["Advantage", "Disadvantage", "When it is used"] }],
      ["(a)(ii)", "Define the term ‘vaccine’ and explain how a vaccine differs from an antiserum.", 3],
      ["(b)(i)", "There is an outbreak of chicken pox and although exposed to this virus, Mia does not contract it. The flu season is approaching so she decides that since she is still breastfeeding her baby, she will get vaccinated for the flu virus.\n\nIdentify the THREE types of immunity described in the scenario above and state which type will NOT be long-lasting.", 4],
      ["(b)(ii)", "Suggest ONE short-term benefit and ONE long-term benefit of Mia’s baby being vaccinated.", 2],
      ["(b)(iii)", "Mia has developed athlete’s foot. Her neighbour says she has some antibiotics that she used for a previous infection and suggests that Mia use some of it. Should Mia use the neighbour’s antibiotics? Explain your answer.", 3],
    ],
  },
  {
    group: 2,
    parts: [
      ["(a)", "Pit latrines are still commonly used in rural areas within the Caribbean. They provide a means by which sewage is disposed. Figure 8 shows a pit latrine.\n\nIdentify the labelled parts, A, B and C, and state the function of EACH part.", 6, {
        figures: [art["pit-latrine"]], responseLabels: ["A", "B", "C"],
      }],
      ["(b)", "A group of students visited the homes of several villagers in a remote part of a particular Caribbean island. While on tour, the students inspected the pit latrines and became very concerned about the siting and construction of the pit latrines at the villagers’ homes.\n\nSuggest THREE observations made by the students that may have caused them to become concerned.", 3],
      ["(c)", "The students are also concerned that as the population of the village increases, the volume of sewage produced will also increase. Explain to the villagers ONE advantage and TWO disadvantages of continuing the use of pit latrines, given the students’ concerns.", 6, { responseLabels: ["Advantage", "Disadvantages"] }],
    ],
  },
];

const answerGuidance = [
  [
    "A points to the larynx; B points to a bronchus. Accept the exact structure shown by each leader line.",
    "Alveoli (air sacs) provide a large, moist surface where oxygen diffuses into surrounding blood and carbon dioxide diffuses into the air spaces.",
    "The image with a larger chest cavity, raised ribs and a flattened/lowered diaphragm shows inspiration. Explain using two visible differences; these changes increase thoracic volume and lower pressure so air enters.",
    "Most: running (about 33 L per minute). Least: sitting (about 5 L per minute). Running uses more energy and muscles need more oxygen for respiration, so ventilation rises.",
    "The graph shows breathing rate rises during exercise and the unfit person's rate is higher or takes longer to return towards resting rate than the fit person's. Use two trends visible in the plotted lines.",
    "Possible factors include little regular exercise, poor nutrition, illness, smoking, inadequate rest or a sedentary routine. Give three distinct plausible contributors.",
  ],
  [
    "A is the ovary, which produces ova and reproductive hormones. B is the vagina, which receives sperm and forms the birth canal/menstrual passage. Give one accurate function for each.",
    "C marks fertilization in the oviduct; D marks implantation of the developing embryo into the uterine lining.",
    "The hormone is progesterone. It maintains the uterine lining; low levels may cause the lining to break down, so an embryo cannot remain implanted. This is an educational explanation, not an individual diagnosis.",
    "Examples include reduced fetal growth/low birth weight, premature birth, miscarriage, impaired oxygen supply, or increased risk of respiratory problems. Give three plausible effects without claiming every pregnancy is affected.",
    "This is a historical question about personal circumstances. Suitable answers may include serious fetal anomaly or risk to the pregnant person's health; do not present the paper's legal statement as current law or make a moral judgement. Laws and clinical options depend on place and time.",
    "A spontaneous miscarriage can end a pregnancy that is not developing normally and may protect the pregnant person's health. This describes a possible medical outcome, not that pregnancy loss is desirable or emotionally easy.",
  ],
  [
    "A is the mouth (oral cavity): it mechanically breaks food and salivary amylase begins starch digestion. B is the liver, which produces bile. C is the large intestine, which absorbs water and some salts.",
    "Absorption is movement of soluble products of digestion through the gut wall into the blood (or lymph, for some fats) for transport to cells.",
    "Any one correct end product: glucose, amino acids, fatty acids or glycerol.",
    "Tube A: salivary amylase digests starch in bread to smaller sugars; it does not digest liver protein. Tube B: pepsin digests protein in liver; it does not digest bread starch. Enzyme action is substrate-specific.",
    "Bubbles/foaming occur because catalase in liver breaks hydrogen peroxide into water and oxygen; oxygen gas forms the bubbles. Award the observation and explanation.",
    "Isolate the human insulin gene (or its coding DNA), insert it into a bacterial plasmid, put the recombinant plasmid into bacteria, then grow the bacteria and collect/purify the insulin they produce. Any three clear linked stages.",
    "Human insulin is identical or very similar to the insulin needed by people, can be produced consistently in large quantities, and avoids reliance on animal pancreases and related immune reactions. One advantage is enough.",
  ],
  [
    "Nucleus: absent from bacteria, present in animal and plant cells. Cell wall: present in bacteria and plants, absent in animal cells. ‘Mucus membrane’ is not a cell structure; the intended term appears to be cell/plasma membrane, present in all three cell types. Do not mark this source wording as a biology misconception by the student.",
    "A is a mitochondrion (energy release by aerobic respiration); B is the cell/plasma membrane (encloses the cell and controls exchange); C is ribosomes (protein synthesis). Match each function to the labelled structure.",
    "Chen could catch influenza through infectious respiratory droplets/aerosols or contaminated hands; Shiv could ingest cholera bacteria in contaminated spring water; Dale could be bitten by an infected female Anopheles mosquito. Do not attribute malaria to the larvae themselves.",
    "Possible cholera symptoms include profuse watery diarrhoea, vomiting, abdominal cramps and dehydration. Give three; severity varies and suspected cholera requires urgent care.",
    "Use insecticide-treated bed nets, repellents or protective clothing; remove standing water and mosquito breeding sites; install screens or support local vector control. Give three distinct actions.",
  ],
  [
    "Antiserum can provide immediate, short-term passive antibodies; disadvantages include temporary protection and possible allergic reaction. It may be used after a dangerous exposure, such as snakebite, under urgent professional care.",
    "A vaccine contains antigen(s) that safely stimulate an immune response and memory. Vaccination usually creates active immunity over time; antiserum supplies ready-made antibodies for immediate but temporary passive immunity.",
    "Mia's exposure without illness suggests naturally acquired active immunity; antibodies passed to her baby in breast milk are naturally acquired passive immunity; her flu vaccine produces artificially acquired active immunity. Passive immunity is the least long-lasting because no lasting memory is made by the recipient.",
    "A short-term benefit is protection after the vaccine response develops; a long-term benefit is immune memory and reduced risk of severe disease. For a baby, name the specific vaccine/age-appropriate schedule carefully; breastfeeding itself does not replace vaccination.",
    "No. Athlete's foot is fungal, and antibiotics treat bacterial infections, not fungi. Do not take another person's prescription; seek appropriate advice and use an antifungal treatment if recommended.",
  ],
  [
    "A is the shed/roof covering, which shelters the latrine; B is the cover over the opening, which helps limit flies and odour; C is the fly screen at the top of the vent pipe, which allows ventilation while restricting insects. Explain each function.",
    "Concerns include a pit too close to a well, stream or flood area; a cracked/unlined or leaking pit; no fly screen or cover; poor handwashing; or an unstable/inadequate shelter. Give three observations that could create a health or safety risk.",
    "Advantage: relatively low-cost, simple sanitation where sewer connections are unavailable. Disadvantages: pits can overflow as use grows and contaminate soil/groundwater; pathogens, flies and odour may spread disease; safe emptying is needed. Explain one advantage and two distinct disadvantages.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2018, session: "MJ",
  title: "May/June 2018 · Paper 2", duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Use the figures and tables where indicated.",
  sectionNames: ["", "Section A", "Section B"],
  source: {
    filename: "CSEC Human and Social Biology P2 2018 MJ.pdf",
    uniqueQuestionPdfPages: [[2, 3, 4, 5], [6, 7, 8], [9, 10, 11], [12, 13, 14], [15, 16, 17], [18, 19, 20]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2018-MJ-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "f4434017e7120fee72ae8441c027c2d582a2b785a03a8b9c1c221a1f699ce1a0",
    scientificReviewSources: [
      { url: "https://www.who.int/publications/i/item/9789240104204", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "2(e)", note: "Reproductive-health and abortion care context; the historical exam's legal statement is not current universal law." },
      { url: "https://www.who.int/news/item/09-09-2025-who-warns-that-tobacco-use-is-linked-to-child-stunting", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "2(d)", note: "Maternal smoking is linked with preterm birth, low birth weight and restricted fetal growth; these are risks, not guaranteed outcomes." },
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/cholera", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "4(c)", note: "Cholera transmission, symptoms and variable severity; suspected disease requires prompt clinical care." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/malaria", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "4(c)(i), 4(c)(iii)", note: "Malaria is spread by infected female Anopheles mosquitoes; bite-prevention measures lower risk." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization-what-is-vaccination", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "5(a-b)", note: "Vaccination stimulates the recipient's immune response; vaccine protection is not immediate or guaranteed." },
    ],
    editorialNotes: [
      "Preserve the printed ‘Mucus membrane’ wording in question 4(a); grading must distinguish the intended bacterial outer covering from a human mucous membrane.",
      "Question 3(c) uses an oversimplified description of type 1 diabetes. Review guidance must explain genetic susceptibility and autoimmune beta-cell destruction rather than imply simple Mendelian inheritance.",
      "Question 2(e) is historical wording. Do not present its unspecified jurisdiction's abortion restriction as current law or frame pregnancy loss as a moral judgement. Add sensitive, factual review guidance before release.",
      "SPARK-authored teaching guidance is present for all 32 response parts. It is not an official CXC marking scheme. The guide corrects the likely ‘mucus membrane’/cell membrane typo, explains the historical reproductive-health item without asserting current law, and uses the cropped diagram labels. Automated written-response scoring remains disabled pending calibration.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks,
      guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2018_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1, rule, authoredBySpark: true, sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
