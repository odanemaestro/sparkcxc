import figures from "./hsbArchiveFigures.json";
import { HSB_2021_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2021Paper2AuthoredScheme";

const sitting = "2021-mj-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)", "Table 1 shows some of the steps involved in the birth process. Complete the table by correctly numbering EACH step to show the correct order in the birth process.", 4, { responseGrid: {
      caption: "TABLE 1: THE BIRTH PROCESS", rowHeading: "Step in Birth Process", rowHeadingPosition: "last", columns: ["Order of Step"], rows: [
        { label: "Baby is expelled head first", cells: [null] },
        { label: "Release of oxytocin", cells: [null] },
        { label: "Rhythmic contractions resulting in baby being pushed through the cervix and then the vagina", cells: [null] },
        { label: "Expulsion of placenta", cells: [null] },
      ],
    } }],
    ["(b)", "State TWO reliable methods of birth control.", 2],
    ["(c)(i)", "Table 2 shows data collected in five Caribbean countries comparing the number of live births of women who attended antenatal clinics versus those women who did not attend antenatal clinics.\n\nOn the grid provided on page 7, plot a bar graph to show the live birth rates of the number of women who attended antenatal clinics and the women who did not attend antenatal clinics for EACH country shown in Table 1.", 5, {
      table: { caption: "TABLE 2: DATA ON LIVE BIRTH RATES PER 100 WOMEN", columnGroup: "Live Birth Rates/per 100 Women", rowHeading: "Country", columns: ["Women Who Attended Antenatal Clinics", "Women Who Did Not Attend Antenatal Clinics"], rows: [["Grenada", "60", "46"], ["Guyana", "45", "35"], ["Jamaica", "75", "55"], ["Trinidad and Tobago", "85", "62"], ["Suriname", "26", "46"]] },
      drawing: true, background: art["graph-grid"], drawingLabel: "Antenatal-care bar graph drawing area for Question 1", drawingInstructions: "Plot both groups for each country on the supplied grid. You may describe your title, axes, scale, key and bar heights in the answer box.",
    }],
    ["(c)(ii)", "State which country had the HIGHEST number of live births as a result of their women attending antenatal clinics.", 1],
    ["(c)(iii)", "Suggest ONE reason why some countries had low live birth rates even though their women attended antenatal clinics.", 1],
    ["(c)(iv)", "A follow-up study was conducted on the women who attended antenatal clinics to determine the health of the mothers and their babies. The study showed that the mothers who breastfed their babies were healthier and so were their babies.\n\nSuggest ONE reason for good health in the breastfeeding mothers and ONE reason for good health in the breastfed babies.", 2, { responseLabels: ["Mothers", "Babies"] }],
  ] },
  { parts: [
    ["(a)(i)", "Figure 1 shows a diagram of part of a food chain.\n\nState what the arrows labelled A represent in Figure 1.", 1, { figures: [art["food-chain"]] }],
    ["(a)(ii)", "State what is occurring at the arrow labelled B in Figure 1.", 1],
    ["(a)(iii)", "Identify the organism that is the primary consumer and the organism that is the producer in the food chain above.", 2, { responseLabels: ["Primary consumer", "Producer"] }],
    ["(b)(i)", "Stacy walks into her garden and sees mealy bugs feeding on the leaves of her Croton plant. To protect the plant, she introduces ladybugs to eat the mealy bugs. Stacy becomes upset when she notices a frog eating her recently purchased ladybugs. Later that day, Stacy sees a garden snake eating the frog.\n\nConstruct a food chain to represent the information provided in the scenario above.", 5, { drawing: true, drawingLabel: "Food chain drawing area for Question 2", drawingInstructions: "Draw the chain with arrows or type the organisms and arrow directions in the answer box." }],
    ["(b)(ii)", "A month later, Stacy finds the garden snake dead and decomposing in her yard. Name TWO types of organisms that would be responsible for the snake’s decay.", 2],
    ["(b)(iii)", "Stacy removes the dead snake from her yard and instead of throwing it in the bush, buries it near the roots of the Croton plant. Explain how Stacy’s actions would be beneficial to the Croton plant.", 3],
    ["(b)(iv)", "State whether or not Stacy would have the same number of snakes in her yard as frogs.", 1],
  ] },
  { prompt: "Figure 2 shows a cross-section of the skin.", figures: [art.skin], parts: [
    ["(a)", "Identify EACH structure labelled A and B.", 2, { responseLabels: ["Structure A", "Structure B"] }],
    ["(b)", "Complete the paragraph below by selecting the TWO correct responses from the words and phrases provided in the box below.\n\nnegative feedback, positive feedback, control of body temperature, childbirth\n\nHomeostasis is the way in which constant conditions are maintained in the body, despite changes in the environment. When the body detects changes within its environment and produces a response to bring it back to normal, this describes a __________ mechanism. An example of this mechanism is __________.", 2, { responseLabels: ["Mechanism", "Example"] }],
    ["(c)", "State TWO responses which occur in the body when carbon dioxide levels in the blood increase.", 2],
    ["(d)(i)", "A group of friends go to a party and drink excessive amounts of alcoholic beverages which are rich in carbohydrates. After drinking, they experienced frequent urination and the following day, suffered from extreme thirst.\n\nExplain why the friends experienced EACH of the following signs/symptoms:\n\n(i) Frequent urination", 2],
    ["(d)(ii)", "Extreme thirst", 2],
    ["(e)(i)", "In addition to frequent urination and extreme thirst, one of the friends, Pedro, experienced dizzy spells and lethargy the next day.\n\nState the effect that drinking alcoholic beverages would have on Pedro’s blood glucose levels.", 1],
    ["(e)(ii)", "Explain how Pedro’s body would respond to eliminate the effect stated in (i).", 2],
    ["(e)(iii)", "Suggest the disease that Pedro is MOST likely suffering from and state why he would have experienced dizzy spells and lethargy.", 2],
  ] },
  { parts: [
    ["(a)", "Table 3 shows the steps involved in the large-scale purification of water from a dam. Complete Table 3 by numbering EACH step in the process, in the correct order. One step has been numbered for you.", 4, { responseGrid: {
      caption: "TABLE 3: STEPS IN LARGE-SCALE WATER PURIFICATION", rowHeading: "Step in Large-Scale Water Purification", rowHeadingPosition: "last", columns: ["Order in Process"], rows: [
        { label: "Air is mixed vigorously into tanks with waste water", cells: [null] },
        { label: "Disposal of effluent", cells: [null] },
        { label: "Removal of non-biodegradable material", cells: [null] },
        { label: "Breakdown of organic materials by microorganisms", cells: [null] },
        { label: "Large particles of grit or sand settle", cells: ["2"] },
      ],
    } }],
    ["(b)", "State TWO ways in which human activity could negatively impact water supplies.", 2],
    ["(c)(i)", "Leah lives in a rural village where most residents make their living by raising animals and growing crops. Recent rains have left the village flooded and Leah plays in the flood water from early in the morning to late in the evening.\n\nState the TWO contaminants that Leah and her community could be exposed to after the flood.", 2],
    ["(c)(ii)", "Suggest THREE diseases that Leah and her community are likley to contract as a result of the flooding.", 3],
    ["(c)(iii)", "Recommend FOUR precautions that the residents could take during the flooding crisis to prevent the spread of diseases.", 4],
  ] },
  { parts: [
    ["(a)(i)", "The human skeleton is made up of approximately 206 bones.\n\nIdentify TWO bones located in the chest region of the skeleton.", 2],
    ["(a)(ii)", "State TWO functions of the skeleton, other than movement.", 2],
    ["(a)(iii)", "Compare the movement of a hinge joint with the movement of a ball and socket joint.", 2],
    ["(b)", "After class, Tina was having an argument about ligaments and tendons. She believed that ligaments and tendons are the same because both are made up of connective tissue and are attached to bones.\n\nExplain why Tina’s belief was not entirely accurate.", 5],
    ["(c)", "A middle-aged man goes to the clinic complaining of stiff, painful joints and a decrease in mobility.\n\nSuggest the condition from which he MOST likely suffers and explain how he may have developed this condition.", 4],
  ] },
  { parts: [
    ["(a)(i)", "State ONE example of continuous variation and ONE example of discontinuous variation.", 2, { responseLabels: ["Continuous variation", "Discontinuous variation"] }],
    ["(a)(ii)", "State TWO reasons why genetic variation is important to organisms.", 2],
    ["(b)(i)", "The Aedes aegypti mosquito lives in warm climates and lays its eggs in stagnant water. Meteorologists predict that the Caribbean will have longer dry seasons but when it rains, it would often result in flooding. Surprisingly, scientists predict that there could be an increase in the spread of mosquito-borne diseases during the long dry seasons.\n\nName the disease that the Aedes aegypti mosquito carries and identify ONE other mosquito-borne disease.", 2],
    ["(b)(ii)", "Explain why scientists are predicting that long dry seasons could increase levels of mosquito-borne diseases.", 3],
    ["(c)", "Brendon is a 10-year-old boy who does not like to bathe or change his dirty clothes. Aside from an awful body odour, explain to Brendon THREE health challenges he may experience as a result of these practices.", 6],
  ] },
];

// SPARK-authored post-exam teaching key. It is not an official CXC mark
// scheme; the source-specific health and data limitations are kept explicit.
const answerGuidance = [
  [
    "Birth sequence: oxytocin release (1), rhythmic contractions and cervical/vaginal passage (2), baby is expelled (3), placenta is expelled (4). Enter the corresponding order beside each printed step.",
    "Accept two reliable methods such as an implant, IUD, injection, pill used correctly, or condoms. Condoms also reduce STI transmission; no method is perfect in every use situation.",
    "Include an appropriate title, labelled axes and units, a consistent scale, a key for the two groups, and correctly plotted paired bars for all five countries. Plot Suriname as 26 with antenatal attendance and 46 without; do not reverse the source values.",
    "Trinidad and Tobago has the highest rate among women attending antenatal clinics (85 per 100 women) in the supplied table.",
    "Possible reasons include complications or underlying health conditions, differences in access/quality of care, or outcomes unrelated to clinic attendance. The table does not identify a cause; do not blame mothers or imply antenatal visits guarantee a live birth.",
    "For mothers, breastfeeding can support uterine contraction after birth and is associated with some health benefits. For babies, breast milk provides nutrition and immune factors such as antibodies. Accept one valid reason for each, without implying breastfeeding is possible or appropriate for everyone.",
  ],
  [
    "Arrows A show the direction of energy transfer from one organism to the next in the food chain.",
    "At B, oxygen is used and carbon dioxide is released: cellular respiration is occurring in Organism Y.",
    "Organism X is the producer; Organism Y is the primary consumer (it feeds on the producer).",
    "Croton plant → mealy bugs → ladybugs → frog → garden snake. Arrows point from food to the organism that eats it.",
    "Bacteria and fungi are decomposers. Give two types of organism.",
    "Decay returns mineral nutrients to the soil; Croton roots can absorb some of these nutrients for growth. Do not recommend handling or burying unknown dead animals in real life.",
    "No. In a simplified food chain, less energy is available at higher trophic levels, so fewer snakes than frogs would generally be supported. The story alone does not prove exact animal counts.",
  ],
  [
    "B is the coiled sweat gland. Identify A from the pointer on the supplied source figure; the printed pointer is not clear enough to key that structure uniquely, so an anatomically correct structure at the pointer should be accepted.",
    "The mechanism is negative feedback; the example is control of body temperature.",
    "As blood carbon dioxide rises, breathing becomes faster/deeper to remove more CO₂; blood pH falls and chemoreceptors stimulate the respiratory centre. State two valid responses.",
    "Alcohol can inhibit antidiuretic hormone release, so less water is reabsorbed by the kidneys and a larger volume of dilute urine is produced. This can cause dehydration.",
    "Thirst is a response to dehydration and increased blood concentration after water loss. Explain the water-balance link.",
    "The vignette does not establish one blood-glucose direction: alcohol and carbohydrate intake can affect glucose differently depending on timing, food intake and other factors. Accept a justified conditional answer; do not force a unique increase/decrease.",
    "The body uses hormonal regulation: insulin promotes glucose uptake/storage when blood glucose is high; glucagon promotes release/production of glucose when it is low. Name the response appropriate to the direction stated, noting the vignette is underdetermined.",
    "The information is insufficient to diagnose diabetes. Dizziness and lethargy may follow dehydration, disrupted sleep or altered glucose, among other causes. A real person would need assessment; do not diagnose from the party scenario.",
  ],
  [
    "Order the listed sewage-treatment steps: remove non-biodegradable material (screening, 1); grit/sand settles (2, given); air is mixed into tanks (aeration, 3); microorganisms break down organic material (4); treated effluent is disposed/released (5). The prompt calls this dam-water purification, but these are sewage-treatment steps.",
    "Examples include sewage discharge, agricultural runoff, industrial waste, litter/plastics, oil spills or overuse of water. State two distinct human impacts.",
    "Floodwater may carry pathogens from animal/human waste and chemicals such as pesticides/fertilizers or fuel. Name two plausible contaminants consistent with the farming/flood scenario.",
    "Accept three water/flood-associated diseases such as gastroenteritis, cholera, leptospirosis or typhoid; malaria/dengue may be accepted where standing water supports vectors. Match disease to a plausible route.",
    "Precautions include avoiding floodwater, using safe treated/boiled water, washing hands, safe food handling, covering wounds, protecting drinking-water stores and improving sanitation/waste removal. Give four distinct practical actions.",
  ],
  [
    "Two chest bones include ribs and sternum. Accept other correctly identified chest-region bones such as thoracic vertebrae.",
    "Functions other than movement include supporting the body, protecting organs, producing blood cells in marrow and storing minerals such as calcium and phosphate. Give two distinct functions.",
    "A hinge joint moves mainly in one plane (flexion/extension); a ball-and-socket joint permits movement in several directions and rotation. Compare both accurately.",
    "Ligaments connect bone to bone and stabilise joints; tendons connect muscle to bone and transmit muscle force. Both are connective tissue, but they have different attachment points and functions.",
    "Osteoarthritis is a possible cause of stiff, painful joints as cartilage wears or is damaged, reducing smooth movement and cushioning. Age, previous injury and other factors may contribute; the vignette cannot identify the exact arthritis type or cause.",
  ],
  [
    "Continuous variation examples include height or body mass; discontinuous examples include ABO blood group. Name one example of each category.",
    "Genetic variation gives populations a wider range of traits, increasing the chance that some individuals survive environmental change; it supplies variation on which natural selection acts and supports long-term evolution. Give two distinct reasons.",
    "Aedes aegypti can transmit dengue. Another mosquito-borne disease may be chikungunya, Zika, yellow fever or malaria (through an appropriate mosquito vector).",
    "During long dry periods, residents may store water in uncovered containers. These provide breeding sites for Aedes; when infected mosquitoes feed, they can transmit viruses. The figure describes a forecast scenario, not a verified current forecast.",
    "Possible challenges include fungal skin infections in persistently damp/dirty clothing, bacterial skin infections, lice/scabies infestation, or gastrointestinal infection from poor hand hygiene. Explain three plausible risks without stigmatizing the child or claiming poor hygiene causes every infection.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2021, session: "MJ", title: "May/June 2021 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Each question is worth 15 marks. Use the figures and tables where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2021 MJ.pdf",
    uniqueQuestionPdfPages: [[4, 5, 6, 7], [8, 9], [10, 11, 12], [13, 14], [15, 16, 17], [18, 19]],
    omittedNonQuestionPdfPages: [1, 2, 3, 20, 21],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true,
    answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2021-MJ-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "996b5873b6884fd18a60474a269776d3ade47dbfa48f1e63ed49e3df1f8d73ec",
    editorialNotes: [
      "All source question pages were visually checked. PDF page 3 is explicitly blank; PDF page 6 is the full question graph grid; pages 20–21 are extra answer space and a candidate receipt. Three figure-only crops omit marginal notices, page furniture and the source scan's added footer.",
      "Question 1(c)(i) incorrectly refers to Table 1; preserve that printed reference while showing Table 2's data. Suriname's given values are 26 for clinic attendance and 46 for non-attendance. Do not reverse those values to force the anticipated pattern. The table gives rates per 100, not absolute totals or proof of a causal effect of clinic attendance. Feedback must not invent national health statistics or blame mothers for outcomes.",
      "Question 1's table describes a simplified birth sequence; do not imply all births are head-first or reduce labour onset to a single hormone event. The breastfeeding comparison suggests possible benefits but does not prove a universal causal result or justify shaming families using another feeding method.",
      "Question 2's food-chain construction is digital drawing with a typed alternative. Its snake-burial story is historical examination context, not an instruction to handle a dead animal. Food-chain energy transfer suggests fewer predators in a simplified model; an actual count cannot be proved from the scenario alone.",
      "Question 3's alcohol case does not supply enough evidence to diagnose diabetes or determine one blood-glucose direction in all circumstances. Alcohol can impair glucose regulation; meal composition, timing and other factors matter. Review must distinguish ADH-related diuresis and dehydration from glucose-related symptoms, and recognise justified conditional answers rather than diagnose Pedro from a party vignette.",
      "Question 4(a) says dam-water purification, but its listed steps describe sewage treatment: screening, grit removal, aeration, microbial breakdown and effluent disposal. Keep the source table and fixed grit-removal order 2; explain the source mismatch in feedback rather than teaching sewage effluent disposal as drinking-water purification. The source spelling ‘likley’ in 4(c)(ii) is retained.",
      "Question 5's symptoms can suggest arthritis, but the vignette cannot identify every cause or distinguish all types. Explain an appropriate conditional mechanism without claiming all painful joints are simple wear and tear.",
      "Question 6's phrase ‘the disease’ must not force a single exclusive Aedes-transmitted infection. Multiple appropriate examples exist. Aedes eggs are generally laid at or above the waterline of suitable containers, and stored water can increase breeding during drought. Climate wording is historical source context, not a freshly verified forecast. Feedback on hygiene must avoid portraying uncleanliness as the cause of every infection.",
      "SPARK-authored guidance is present for every response part. This is a teaching key, not an official CXC mark scheme. Question 3(a) figure label A is not clear enough for a unique structure key; the alcohol vignette does not establish a single glucose direction or diagnosis; the dam-water prompt lists sewage treatment; and climate/health claims are qualified. Score publication remains disabled pending V2 calibration.",
      "Internal review checked all six questions, 36 response parts and 90 marks against the source, including the unclear skin pointer, underdetermined blood-glucose direction, sewage-treatment mismatch, chart values and health-related caveats. Ambiguous items remain review-only; automated scoring remains disabled pending separate V2 calibration and release.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks, guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2021_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1, rule, authoredBySpark: true, sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
