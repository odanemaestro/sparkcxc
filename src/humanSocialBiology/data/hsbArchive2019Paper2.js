import figures from "./hsbArchiveFigures.json";
import { HSB_2019_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2019Paper2AuthoredScheme";

const sitting = "2019-mj-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)(i)", "Whether abortions should be legal or not is a controversial topic. Abortions are legal in some countries but illegal in others.\n\nDefine the term ‘abortion’.", 2],
    ["(a)(ii)", "State the term used for a ‘naturally occurring abortion’.", 1],
    ["(a)(iii)", "Explain why abortion is NOT a method of contraception.", 2],
    ["(a)(iv)", "State ONE disadvantage of having a medical abortion and give ONE instance when a medical abortion may be considered necessary.", 2],
    ["(b)(i)", "Figure 1 shows the predicted population pyramid for Country X. It shows the population of males and females from 0 to 80 years with and without AIDS for the year 2020.\n\nState the TWO differences between the projected growth for the population with AIDS and the population without AIDS.", 2, { figures: [art.population] }],
    ["(b)(ii)", "Suggest ONE reason for EACH difference stated in (b) (i).", 2],
    ["(b)(iii)", "Suggest THREE socioeconomic effects that may occur as a result of significant death rates due to AIDS in the 25–40 age range.", 3],
    ["(b)(iv)", "State the earliest age at which the predicted population without AIDS is approximately the same as the predicted population with AIDS.", 1],
  ] },
  { parts: [
    ["(a)(i)", "Osmosis, diffusion and active transport are all important processes that occur in living systems.\n\nState TWO similarities between osmosis and diffusion.", 2],
    ["(a)(ii)", "Outline ONE difference between osmosis and active transport.", 2],
    ["(a)(iii)", "In which of the three processes, osmosis, diffusion or active transport, is a protein carrier used?", 1],
    ["(b)(i)", "A student performed an experiment to investigate the movement of distilled water through potato tissue using the apparatus shown in Figure 2. Potato A was boiled while Potato B was NOT boiled. Each potato cavity was filled with an equal level of sugar solution and left to stand for 24 hours.\n\nIdentify the process by which distilled water moves from the trough into the cavities of the potatoes.", 1, { figures: [art.potatoes] }],
    ["(b)(ii)", "Explain why the level of sugar solution in Potato A is higher than the level of sugar solution in Potato B after 24 hours.", 3],
    ["(b)(iii)", "The experiment is repeated using distilled water in the cavities of EACH potato. Suggest what would happen to the level of water in potato A. Give ONE reason for your answer.", 2],
    ["(c)(i)", "Figure 3 shows a diagram of a villus. Villi are located in the small intestine and are necessary for the absorption of nutrients.\n\nUsing the diagram, explain how villi are well adapted for absorption.", 3, { figures: [art.villus] }],
    ["(c)(ii)", "State ONE process by which nutrients are absorbed into the blood stream.", 1],
  ] },
  { parts: [
    ["(a)(i)", "Figure 4 shows a diagram of the cross-section of the eye.\n\nName EACH of the structures labelled A and B.", 2, { figures: [art.eye], responseLabels: ["Name of structure A", "Name of structure B"] }],
    ["(a)(ii)", "State the main function of EACH of the structures labelled C and D.", 2, { responseLabels: ["Function of C", "Function of D"] }],
    ["(b)", "Name the eye disease caused by a vitamin deficiency and identify the vitamin that can reduce its incidence.", 2, { responseLabels: ["Name of eye disease", "Deficient vitamin"] }],
    ["(c)", "Figure 5 shows an image of a tree being formed on the retina.\n\nList the FIVE structures, in the correct order, to show the path through the eye in which the light rays pass as they leave the tree to focus the image on the retina.", 3, { figures: [art["retinal-image"]] }],
    ["(d)", "Accommodation is referred to as the changes that occur in the eye when we focus on far and near objects.\n\nDescribe what happens to EACH of the following structures as the eye focuses on a distant object.\n\n(i) The ciliary muscles\n(ii) The lens", 2, { responseLabels: ["(i) The ciliary muscles", "(ii) The lens"] }],
    ["(e)(i)", "Carolyn is unable to see close objects clearly.\n\nName the sight defect that Carolyn may be experiencing.", 1],
    ["(e)(ii)", "Suggest ONE possible cause of Carolyn’s sight problem and state where in the eye the image of a close object that she views is formed.", 2],
    ["(e)(iii)", "Recommend a type of lens that could be used to correct Carolyn’s sight problem.", 1],
  ] },
  { parts: [
    ["(a)(i)", "Water is necessary for life. However, too much or too little water in the diet can cause problems to develop within the body.\n\nName the excretory organ responsible for regulating the volume of water in the body.", 1],
    ["(a)(ii)", "Identify TWO other excretory organs which remove water from the body and state EACH of their excretory products that contain water.", 4, { responseLabels: ["Organ 1", "Excretory product 1", "Organ 2", "Excretory product 2"] }],
    ["(b)(i)", "Alex and Anna love to play during breaktime at school. As a result, their bodies generate large amounts of heat and their body temperatures rise.\n\nExplain the difference between ‘body heat’ and ‘body temperature’.", 2],
    ["(b)(ii)", "Name the structure in their bodies which acts as a thermostat to keep their body temperatures constant.", 1],
    ["(b)(iii)", "Explain the process by which the body temperatures of Alex and Anna return to normal after they have played during recess.", 5],
    ["(c)", "The human body functions best at 37 °C. Alex becomes very cold in his air-conditioned classroom and begins to shiver. Explain how his body’s response is an example of negative feedback.", 2],
  ] },
  { prompt: "A drug is a substance which changes the way in which the body works. It changes the chemical reactions in the body.", parts: [
    ["(a)", "Name TWO categories of drugs and state ONE example of a drug from EACH named category.", 4, { responseLabels: ["Category of drug 1", "Example 1", "Category of drug 2", "Example 2"] }],
    ["(b)", "Medical doctors advise their patients to use medicinal drugs only as prescribed because they may cause various physiological and/or psychological effects.\n\nOutline the difference between ‘physiological dependence’ and ‘psychological dependence’ on drugs.", 2],
    ["(c)", "Antibiotics are used to treat bacterial infections. Most individuals discontinue taking antibiotics as soon as they get some relief from their symptoms.\n\nExplain why doctors advise patients to complete the entire course of prescribed antibiotics.", 3],
    ["(d)", "Explain THREE negative effects the misuse of drugs could have on society.", 6],
  ] },
  { parts: [
    ["(a)", "Governments are trying to find new ways of replacing resources that will eventually become scarce. As a result, methods are being developed to conserve existing sources.\n\nList the THREE methods by which resources can be conserved and state ONE example of EACH method.", 6],
    ["(b)", "The growth of populations has led to increased waste production. Various Caribbean countries have created landfills to deal with this challenge.\n\nOutline THREE ways in which the environment may be negatively affected by the activities occurring at a landfill.", 6],
    ["(c)", "The common use of non-biodegradable plastics has led to an increase in the volume of waste in the environment.\n\nSuggest THREE ways in which non-biodegradable plastics could negatively impact living organisms and the environment.", 3],
  ] },
];

// SPARK-authored post-exam teaching key. It is not an official CXC scheme;
// conflicting source wording and historical health/legal claims are qualified.
const answerGuidance = [
  [
    "Abortion is the ending of a pregnancy before the foetus can survive independently outside the uterus. Keep this neutral and do not assume one legal or moral position.",
    "A naturally occurring abortion is a miscarriage (spontaneous abortion).",
    "Contraception prevents conception/pregnancy; abortion ends an established pregnancy. Therefore abortion is not contraception.",
    "A medical abortion may involve cramping, bleeding, nausea or the need for follow-up; give one possible disadvantage. It may be considered where continuing a pregnancy poses a serious health risk or under the applicable clinical/legal circumstances. Avoid asserting that it invariably causes infertility or other severe harm.",
    "The model with AIDS shows a smaller population in several adult age groups, especially around ages 25–40, and a changed age structure compared with the model without AIDS. State two visible differences from the bars; this is a historical projection for Country X, not current population data.",
    "A smaller 25–40 population may reflect illness/deaths in working and reproductive ages; broader age differences may also reflect survival and birth-rate effects. These are plausible explanations of a model, not proof of actual outcomes for all people with HIV.",
    "Possible effects include loss of working-age earners, more children needing care, reduced household income, pressure on health services, lower productivity and increased orphan-care costs. Give three distinct effects without stigma.",
    "Read the first age band from the base where the two plotted populations are approximately equal. The key should follow the printed scale and bars; do not turn the model into a current demographic estimate.",
  ],
  [
    "Both are passive processes that produce net movement down a concentration/water-potential gradient and do not directly require metabolic energy. Give two accurate shared features.",
    "Osmosis is passive movement of water through a selectively permeable membrane; active transport moves substances against a concentration gradient using energy and membrane proteins. State one difference.",
    "Active transport uses carrier proteins/pumps in the membrane. Carrier proteins can also assist facilitated diffusion, but that is not active transport.",
    "The process is osmosis: water moves through selectively permeable living potato-cell membranes toward the more concentrated sugar solution.",
    "The source is inconsistent: the prose says A was boiled and B was living, while Figure 2 labels A living and B boiled/dead. Under the figure's labels, living Potato A has intact selectively permeable membranes and gains more water into its cavity than boiled Potato B, whose membranes are damaged. Accept clear reasoning that follows either stated interpretation.",
    "If both cavities and the surrounding trough contain distilled water, there is no concentration gradient for net osmosis into the cavity, so the level in Potato A should remain approximately unchanged. Give this reason.",
    "Villi increase surface area; their epithelium is thin for a short diffusion distance; many capillaries carry absorbed glucose/amino acids away; and a lacteal absorbs many fat-digestion products. Link adaptations to absorption.",
    "Nutrients can enter the bloodstream by diffusion or active transport, depending on the nutrient and gradient. State one valid process.",
  ],
  [
    "A is the iris; B is the retina.",
    "C is the cornea, which protects the eye and refracts incoming light. D is the aqueous humour, which helps nourish the cornea/lens and maintain pressure in the front of the eye.",
    "Vitamin A deficiency can cause night blindness; adequate vitamin A helps prevent deficiency. Do not recommend unsupervised high-dose supplementation.",
    "Light passes through the cornea, aqueous humour, pupil, lens and vitreous humour before reaching the retina. The retina is where the image is focused; accept a correct ordered route including five relevant structures.",
    "For distant focus, ciliary muscles relax and suspensory ligaments tighten, making the lens thinner/less convex so it refracts light less strongly.",
    "The likely defect is long-sightedness (hyperopia).",
    "The eyeball may be too short or the refractive power too weak, so light from a near object focuses behind the retina. The vignette alone cannot diagnose a real person.",
    "A converging (convex) lens corrects long-sightedness by bringing the focus forward onto the retina.",
  ],
  [
    "The kidneys regulate water balance by adjusting water reabsorption and urine concentration.",
    "Lungs excrete water vapour; skin excretes water in sweat. Give two other organs and match each to a water-containing excretory product.",
    "Body heat is thermal energy transferred to/from the body; body temperature is a measure of the body's thermal state. They are related but not interchangeable.",
    "The hypothalamus acts as the body's thermostat by monitoring and coordinating temperature responses.",
    "When hot, skin blood vessels dilate to increase heat loss, sweat secretion increases and evaporation cools the body; hairs lie flatter and activity-related heat production falls. Negative feedback returns temperature toward its regulated range.",
    "Cold receptors signal the hypothalamus, which triggers shivering. Muscle contractions generate heat and help raise body temperature toward its normal range, reducing the original cold-related deviation: this is negative feedback.",
  ],
  [
    "Drug categories include stimulants (caffeine), depressants (alcohol), opioids/narcotics (morphine) or hallucinogens (LSD). Name two different categories and one example for each.",
    "Physiological dependence involves bodily adaptation and withdrawal symptoms when a drug is stopped; psychological dependence involves craving or a perceived need to use it for emotional/mental effects.",
    "Take antibiotics exactly as prescribed and follow the current prescriber's duration/directions. Stopping without advice may leave infection inadequately treated or allow it to return; avoid the overclaim that longer courses always prevent resistance.",
    "Possible societal effects include road/workplace accidents, family harm, violence or exploitation, health-care costs, reduced productivity and pressure on social services. Explain three distinct effects without stereotyping people with substance-use disorders.",
  ],
  [
    "The three methods are reduce, reuse and recycle. Examples: buy less packaging (reduce); refill a container (reuse); sort paper or metal for processing (recycle). Match one distinct example to each.",
    "Landfills can cause leachate contamination if controls fail, methane emissions/fire risk, odour/pests, habitat loss or litter. Explain three plausible impacts while recognizing that engineered controls can reduce risk.",
    "Plastic can be swallowed by or entangle wildlife, persist and fragment into microplastics, and block drains or waterways causing flooding. Give three distinct impacts.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2019, session: "MJ", title: "May/June 2019 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Each question is worth 15 marks. Use the figures where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2019 MJ.pdf",
    uniqueQuestionPdfPages: [[5, 6, 7], [8, 9, 10, 11], [12, 13, 14], [15, 16], [17, 18], [19, 20]],
    omittedNonQuestionPdfPages: [1, 2, 3, 4, 21, 22, 23, 24], transcriptionVerified: true, figuresVerified: true, gradingVerified: true,
    answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2019-MJ-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "c1235a7815b7233a1e6bf98c2757a0cadb42ec4aae752d95f06aeff87ada0bbb",
    scientificReviewSources: [
      { url: "https://www.who.int/publications/i/item/9789240104204", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "1(a)", note: "Evidence-based abortion care; clinical and legal contexts vary. The exam item is presented neutrally as historical content." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/HIV-AIDS", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "1(b)", note: "HIV and AIDS distinction, treatment, and limits on interpreting a historical population projection." },
      { url: "https://www.who.int/data/nutrition/nlis/info/vitamin-a-deficiency", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "3(b)", note: "Vitamin A deficiency can cause night blindness; avoid recommending unsupervised high-dose supplements." },
      { url: "https://www.who.int/docs/librariesprovider2/default-document-library/what-you-need-to-know-about-antibiotic-resistance-eng-%281%29.pdf", publisher: "World Health Organization", reviewed: "2026-11-28", appliesTo: "5(c)", note: "Use antibiotics only when prescribed; answer guidance avoids claims that longer courses always prevent resistance." },
      { url: "https://www.unep.org/en/what-we-do/ocean-seas-and-coasts/ecosystem-degradation-pollution/plastic-pollution-and-marine", publisher: "United Nations Environment Programme", reviewed: "2026-11-28", appliesTo: "6(c)", note: "Plastic litter can harm marine organisms through ingestion, entanglement and ecosystem disruption." },
    ],
    editorialNotes: [
      "All 24 source pages were visually reviewed. The sixteen question pages contain all six 15-mark questions. Five figure-only crops retain the population-pyramid key and scales, all potato/villus labels, eye pointer lines and the complete retinal ray diagram. Printed captions are digital.",
      "Question 1's legal framing is historical examination context, not current jurisdiction-specific legal advice. Do not invent claims that a medically supervised abortion invariably causes infertility or other severe outcomes. The AIDS pyramid is a historical model for unnamed Country X and year 2020, not current Caribbean surveillance or a prediction that every person with HIV develops AIDS or dies. Compare the supplied bars without stigma.",
      "Question 2(b)'s text says Potato A was boiled and B was not; Figure 2 explicitly shows the opposite, labelling A living and B boiled/dead, and the later higher-level comparison follows the figure. Retain both source statements exactly and recognise this inconsistency in feedback. Accept justified reasoning tied to a clearly stated interpretation rather than penalising a student for following the printed prose. Boiling compromises selective permeability; osmosis does not depend on a cell being alive as an abstract definition. Part (a)(iii)'s intended active-transport answer does not imply carrier proteins never participate in facilitated diffusion.",
      "Question 3's ray path ends at the retina, but the requested five intervening structures are assessed as an ordered sequence. Accommodation and the illustrative near-vision defect use a simplified model; inability to see nearby objects alone does not establish every clinical cause. Source vitamin-deficiency wording is not a reason to recommend unsupervised supplement doses.",
      "Question 4's 37 °C is an approximate core-temperature reference, not an exact value for everyone at every time or measurement site. Distinguish heat transfer from temperature and explain evaporation of sweat and skin blood flow as parts of negative feedback.",
      "Question 5(c) preserves the printed historical antibiotic-course wording. Feedback should say to follow the current prescriber's duration and directions; do not independently shorten, lengthen or share a prescription. Do not teach that longer courses always prevent resistance, or confuse physiological dependence with addiction. Social explanations should avoid stereotypes about people with substance-use disorders.",
      "Question 6's THREE conservation methods refer to the taught reduce/reuse/recycle framework, with distinct valid examples. Do not claim every engineered landfill inevitably causes each possible impact; distinguish risks of leakage, gas and habitat disturbance from functioning controls.",
      "SPARK-authored answer guidance is present for every part. This is not an official CXC mark scheme. It preserves the source's population-pyramid and nutrition data as historical models, accepts justified readings of the contradictory potato prose/figure, provides the figure-checked eye labels, and qualifies medical/legal, antibiotic and HIV statements. Automated written-response scoring remains disabled pending internal V2 calibration.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks, guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2019_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1, rule, authoredBySpark: true, sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
