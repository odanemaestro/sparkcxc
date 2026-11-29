import figures from "./hsbArchiveFigures.json";
import { HSB_2020_JAN_P2_MARKING_CRITERIA } from "./hsbArchive2020JanuaryPaper2AuthoredScheme";

const sitting = "2020-jan-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)", "The table below shows the sources of energy of several organisms.\n\nFrom the table above, identify the organism which is a\n\n(i) producer\n(ii) herbivore\n(iii) carnivore\n(iv) omnivore", 4, {
      table: { rowHeading: "Organism", columns: ["Source of Energy"], rows: [["Blackbird", "Seeds, fruits, insects"], ["Mango tree", "Solar energy converted to simple sugars"], ["Mouse", "Seeds, grass"], ["Hawk", "Mice, birds"]] }, responseLabels: ["(i) producer", "(ii) herbivore", "(iii) carnivore", "(iv) omnivore"],
    }],
    ["(b)", "State the process by which energy\n\n(i) enters the food chain\n(ii) leaves the food chain.", 2, { responseLabels: ["(i) enters the food chain", "(ii) leaves the food chain"] }],
    ["(c)(i)", "Figure 1 is a biomass pyramid which shows the availability of energy and the number of organisms at EACH trophic level in a food chain.\n\nState TWO trends that are observed when moving from the base of the biomass pyramid to the top.", 2, { figures: [art.pyramid] }],
    ["(c)(ii)", "At which trophic level is the LEAST amount of energy available?", 1],
    ["(c)(iii)", "Suggest ONE reason why this food chain has four trophic levels only.", 2],
    ["(d)(i)", "Figure 2 illustrates the percentage of nutrients in 100 grams of beef versus 100 grams of soya beans.\n\nCost of soya beans ~ $0.08 per 100 grams\nCost of beef ~ $1.00 per 100 grams\n\nWorld hunger is on the increase with millions of people not having enough food to eat.\n\nIdentify which food, soya beans or beef, would be MORE suitable to meet the needs of millions of hungry people. State TWO reasons for your answer.", 3, { figures: [art.nutrients] }],
    ["(d)(ii)", "Suggest ONE reason why beef has significantly lower levels of calcium and protein as compared to soya beans.", 1],
  ] },
  { prompt: "Figure 3 shows the muscles in the arm.", figures: [art.arm], parts: [
    ["(a)", "Muscles A and B are referred to as antagonistic muscles. Define the term ‘antagonistic muscles’.", 2],
    ["(b)(i)", "Suzie hates to exercise because she does not like to feel sweaty. As a result, Suzie’s muscles have now become very soft and are lacking in tone.\n\nDefine the term ‘muscle tone’.", 1],
    ["(b)(ii)", "State TWO benefits of having well-toned muscles.", 2],
    ["(b)(iii)", "State ONE reason, other than improved muscle tone, why exercise is necessary for good health.", 1],
    ["(c)(i)", "Roger likes to have a cup of tea as soon as he arrives at the office. After preparing the tea, Roger lifts the cup to his mouth.\n\nExplain what happens to the muscles in Roger’s upper arm as he lifts the cup of tea to his mouth.", 2],
    ["(c)(ii)", "Roger’s tea is too hot and he quickly releases his hold on the cup. Identify the type of action that takes place and state which part of the central nervous system processes the action.", 2],
    ["(d)", "Figure 4 and Figure 5 show X-ray images of the bones in a normal foot and a damaged foot with a bunion (a painful swelling on the joint of the first toe).\n\nSuggest TWO likely causes for the misalignment of the bones in the foot in Figure 5.", 2, { figures: [art.feet] }],
    ["(e)", "Poor posture could cause compression of the organs in the thorax and abdomen. Suggest THREE other effects that poor posture could have on the body.", 3],
  ] },
  { parts: [
    ["(a)(i)", "Figure 6 shows some organs of the endocrine system.\n\nIdentify Organ A and Organ C.", 2, { figures: [art.endocrine], responseLabels: ["Organ A", "Organ C"] }],
    ["(a)(ii)", "State the effect on the body, if there is an excessive amount of the hormone produced by Organ B.", 1],
    ["(b)(i)", "The pancreas produces two hormones whose actions on the body oppose each other.\n\nName the TWO hormones whose actions oppose each other.", 2],
    ["(b)(ii)", "Both of these hormones, produced by the pancreas, target the liver cells. Describe the action of ONE named hormone on the liver cells and its effects on blood glucose levels.", 2],
    ["(c)(i)", "The table below shows the diets and levels of activity of two groups of individuals, Group A and Group B.\n\nIdentify which of the two groups, A or B, is MORE likely to develop diabetes mellitus. State TWO reasons for your answer.", 3, { table: {
      rowHeading: "", columns: ["Content of Meal", "Level of Activity"], rows: [["Group A", "Carbonated drink\nPasta with cheese\nFrench fries\nFried chicken", "Sedentary lifestyle\nNo form of exercise"], ["Group B", "Steamed vegetables\nBaked chicken\nPigeon peas and rice", "Jogs 4 times a week\nSwims twice a week"]],
    } }],
    ["(c)(ii)", "State ONE sign or symptom of diabetes mellitus.", 1],
    ["(c)(iii)", "Diabetes is often a complication associated with obesity. Suggest ONE other complication associated with obesity and explain why diet and exercise are important for reducing the risk of developing diabetes mellitus.", 4],
  ] },
  { parts: [
    ["(a)(i)", "Figure 7 shows a diagram of light rays passing through an eye that has a defect.\n\nIdentify the eye defect shown in Figure 7. State ONE reason for your answer.", 2, { figures: [art["eye-defect"]] }],
    ["(a)(ii)", "Name the type of lens that could correct the eye defect identified in (a) (i).", 1],
    ["(b)(i)", "Describe how EACH of the following images would appear to an individual with short-sightedness.\n\n(i) Distant objects", 1],
    ["(b)(ii)", "(ii) Near objects", 1],
    ["(c)", "Errol has been reading for hours. He hears a noise in the distance and looks up to see what is making the noise.\n\nExplain the changes that need to take place in the ciliary muscles, suspensory ligaments and lens during the process of accommodation, in order for Errol to see the distant object clearly.", 5],
    ["(d)(i)", "Erica is 70 years old and has blurry vision in her left eye because of a cataract. Figure 8 shows the movement of light through her left eye.\n\nExplain why a cataract causes Erica to have blurry vision.", 3, { figures: [art.cataract] }],
    ["(d)(ii)", "State ONE way in which Erica’s cataract could be corrected.", 1],
    ["(d)(iii)", "As Erica got older, it became more difficult for her pupils to dilate. State why this condition would affect her ability to drive at night.", 1],
  ] },
  { parts: [
    ["(a)(i)", "Name TWO diseases that could be transmitted as a result of poorly situated pit latrines.", 2],
    ["(a)(ii)", "State TWO factors that must be considered when building a pit latrine. Give ONE reason for EACH factor.", 4],
    ["(b)", "Robert’s household has used a pit latrine for years. David is now encouraging his father, Robert, to switch to a septic tank for sewage disposal.\n\nExplain TWO benefits of using a septic tank rather than a pit latrine.", 4],
    ["(c)", "Crude sewage may be discharged into the sea. Care is taken to ensure that it is discharged well out to sea with the outgoing tide to prevent contact with humans. However, it has been recommended that this practice be stopped.\n\nDiscuss ONE potential impact of the present practice of sewage disposal on the environment if this recommendation is NOT implemented.", 5],
  ] },
  { parts: [
    ["(a)(i)", "Distinguish between HIV and AIDS.", 2],
    ["(a)(ii)", "Identify the immune cell in the body that is destroyed in an untreated HIV patient and state how the patient is affected as a result.", 2],
    ["(a)(iii)", "State TWO symptoms that an AIDS patient is likely to exhibit.", 2],
    ["(b)(i)", "The following is a quotation from Dr Helen Singer Kaplan.\n\n‘Counting on condoms is flirting with death.’\n\nComment on the truthfulness of this statement.", 4],
    ["(b)(ii)", "Thirteen to fifteen per cent of women whose partners use condoms as the only method of contraception become pregnant within a year. Recommend TWO other reliable contraceptive methods that can be used along with a condom.", 2],
    ["(b)(iii)", "Kim is in a monogamous sexual relationship with Branden. She does not use illegal intravenous drugs (drugs injected into the blood stream); however, Branden does. Kim feels confident that her lifestyle choices mean that her risk of contracting HIV is low.\n\nShould Kim feel confident that her risk of contracting HIV is low? State TWO reasons for your answer.", 3],
  ] },
];

// SPARK-authored post-exam teaching key. It is not an official CXC mark
// scheme; historical, clinical and source-specific limitations are noted.
const answerGuidance = [
  [
    "Producer: mango tree. Herbivore: mouse. Carnivore: hawk. Omnivore: blackbird. Match each organism to its listed food/energy source.",
    "Energy enters the food chain as light captured by producers during photosynthesis. Energy leaves usable trophic transfers largely as heat released during respiration and other metabolic processes.",
    "Moving up the pyramid, the number of organisms and available energy decrease. The question calls this a biomass pyramid, but it supplies counts and energy values rather than biomass units; state trends from the drawing without relabelling the data as measured biomass.",
    "The least energy is available at the highest trophic level (the fourth/top level shown).",
    "Energy is lost at each transfer, so too little remains to support another stable trophic level; the exact number depends on the ecosystem and is not universally four.",
    "Soya beans are the stronger option in the supplied comparison: they cost about $0.08 versus $1.00 per 100 g and the chart shows more protein (72 vs 52), calcium (27 vs 1), magnesium (70 vs 7) and iron (87 vs 14) in 100 g. These are historical source figures with an unclear percentage basis, not verified current nutrient data.",
    "The source does not establish a reason for beef's lower calcium/protein solely from trophic level. Accept a qualified explanation that the source values may reflect food composition or chart methodology, while noting they should not be generalized as current nutrient facts.",
  ],
  [
    "Antagonistic muscles work in opposing pairs: when one contracts to move a joint, the opposing muscle relaxes (and vice versa).",
    "Muscle tone is the small, continuous partial contraction of resting muscles that helps maintain posture and readiness for movement.",
    "Benefits include supporting posture and joints, improving strength/function and helping reduce injury risk. Give two distinct benefits.",
    "Exercise supports cardiovascular and respiratory fitness, bone health, mood, healthy metabolism or weight management. State one benefit other than muscle tone.",
    "As the cup is lifted by elbow flexion, the biceps contracts/shortens and the triceps relaxes/lengthens. They act as an antagonistic pair.",
    "The rapid withdrawal is a reflex action. The spinal cord coordinates the protective response; the brain is informed after or during the response.",
    "Possible causes of bunion development include tight/narrow footwear, inherited foot structure, abnormal foot mechanics or joint/arthritis factors. It is multifactorial; the X-rays alone do not prove one cause.",
    "Possible effects include neck/back pain, altered balance or gait, muscle strain/fatigue, reduced joint mobility or breathing discomfort in some circumstances. Give three plausible effects without claiming posture inevitably compresses organs.",
  ],
  [
    "Organ A is the pituitary gland; Organ C is the ovaries.",
    "Organ B is the thyroid gland. Excess thyroid hormone can raise metabolic activity and may cause symptoms such as heat intolerance, sweating, rapid heartbeat or weight loss. Name a plausible effect.",
    "The opposing pancreatic hormones are insulin and glucagon.",
    "Insulin promotes liver uptake of glucose and storage as glycogen, lowering blood glucose; glucagon promotes glycogen breakdown and glucose release, raising blood glucose. Describe one named hormone and its effect.",
    "Group A is more likely to have increased type 2 diabetes risk because the listed meal is energy-dense and the group is sedentary; Group B's activity and meal pattern are comparatively protective. This is a risk comparison, not a diagnosis or a claim about all diabetes.",
    "Possible signs include frequent urination, excessive thirst, fatigue, blurred vision or slow wound healing. One sign/symptom is sufficient.",
    "Obesity is associated with conditions such as hypertension, cardiovascular disease or sleep apnoea. A balanced eating pattern and physical activity support insulin sensitivity and healthy weight, reducing type 2 diabetes risk; they do not guarantee prevention or replace care.",
  ],
  [
    "The rays converge beyond the retina, indicating long-sightedness (hyperopia). The focus lies behind the retina for near vision.",
    "A converging (convex) lens moves the focal point forward onto the retina.",
    "With short-sightedness (myopia), distant objects appear blurred because their image is focused in front of the retina. Near objects are usually seen more clearly.",
    "Near objects are usually seen clearly by someone with short-sightedness; distant vision is the part that is blurred.",
    "For distant focus, ciliary muscles relax, suspensory ligaments become taut and the lens becomes thinner/less convex, reducing its refractive power.",
    "A cataract clouds the lens, scattering or blocking light so a sharp image is not focused on the retina; vision becomes blurred.",
    "Cataracts can be treated by surgery to remove the cloudy lens and replace it with an artificial intraocular lens, where clinically appropriate.",
    "Dilated pupils admit more light. If pupils cannot widen well, less light reaches the retina at night, making dim scenes harder to see and driving more hazardous.",
  ],
  [
    "Poorly sited pit latrines can contribute to cholera, typhoid, dysentery or other faecal–oral infections. Name two plausible diseases.",
    "Consider separation from wells/streams and groundwater flow, soil permeability, flood level, household distance and stable construction. For each factor, state how it reduces contamination or structural risk.",
    "A properly designed and maintained septic system contains and partially treats waste, reducing direct exposure, odour, flies and groundwater contamination compared with an unsafe pit latrine. Septic tanks still need safe siting and effluent management.",
    "Untreated sewage can add pathogens and organic matter/nutrients to marine water, causing illness risks, eutrophication and oxygen depletion, harming fish and habitats. Explain one environmental pathway; discharging with an outgoing tide does not guarantee safety.",
  ],
  [
    "HIV is the virus that infects and damages immune cells; AIDS is an advanced clinical syndrome caused by untreated/advanced HIV infection. HIV infection does not mean a person automatically has AIDS.",
    "HIV targets CD4 helper T cells. Their loss weakens immune coordination and increases vulnerability to opportunistic infections and some cancers.",
    "Possible AIDS-related symptoms include persistent fever, weight loss, chronic diarrhoea, night sweats, swollen lymph nodes or recurrent infections. These symptoms are not specific and cannot diagnose HIV/AIDS.",
    "The quotation is misleading and alarmist. Correct, consistent condom use greatly reduces HIV and STI transmission and unintended pregnancy, though no method is perfect. Condoms should be used correctly and consistently; the statement should not discourage them.",
    "Reliable additional contraception includes an implant, IUD, injectable or oral contraceptive pill, depending on medical suitability. A condom plus another method offers extra pregnancy prevention while the condom also reduces STI risk; do not use two condoms together.",
    "Kim should not assume her risk is low. Injection drug use raises risk if equipment is shared; sexual exposure depends on Branden’s HIV status and prevention/treatment. Monogamy alone does not establish either partner's status. Testing, PrEP where appropriate, condoms and not sharing equipment reduce risk; avoid stigma or diagnosis from the vignette.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2020, session: "JAN", title: "January 2020 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Each question is worth 15 marks. Use the figures and tables where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2020 JAN.pdf",
    uniqueQuestionPdfPages: [[2, 3, 4], [5, 6, 7], [8, 9, 10, 11], [12, 13, 14], [15, 16, 17], [18, 19, 20]],
    omittedNonQuestionPdfPages: [1, 21, 22, 23, 24], transcriptionVerified: true, figuresVerified: true, gradingVerified: true,
    answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2020-JAN-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "f896000feaa7f3cac5f1787e77dcbb74ebea13cb0b01daf084ed1e007bba1508",
    scientificReviewSources: [
      { url: "https://www.who.int/news-room/fact-sheets/detail/condoms", checkedOn: "2026-11-28", supports: "Correct, consistent condom use reduces the risk of HIV/STI transmission and unintended pregnancy; typical-use protection depends on use." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/HIV-AIDS", checkedOn: "2026-11-28", supports: "HIV transmission routes, prevention options and the role of testing; behavior alone cannot establish HIV status." },
      { url: "https://www.niddk.nih.gov/health-information/diabetes/overview/what-is-diabetes/type-2-diabetes", checkedOn: "2026-11-28", supports: "Physical inactivity and other risk factors affect type 2 diabetes risk; risk factors do not diagnose an individual." },
      { url: "https://www.niddk.nih.gov/health-information/diabetes/overview/tests-diagnosis", checkedOn: "2026-11-28", supports: "Diabetes diagnosis relies on blood tests, not a single vignette or symptom." },
      { url: "https://www.nhs.uk/conditions/cataracts/", checkedOn: "2026-11-28", supports: "A cataract is lens clouding that can cause blurred vision; surgery replaces the cloudy lens when indicated." },
    ],
    editorialNotes: [
      "All 24 supplied pages were visually checked. The nineteen question pages are complete. Seven figure-only crops cover the eight printed figures; the paired foot X-rays share one crop with digital left/right captions. Both source tables and the food-price notes remain digital. All source numerical labels and chart keys are retained.",
      "Question 1 calls Figure 1 a biomass pyramid but supplies organism counts and energy values, not biomass units; explain the distinction rather than silently relabelling it. The exact 10% energy transfers are this model's values, not a universal ecological constant. Figure 2's nutrient percentages and prices are historical supplied data with an unclear percentage basis, not verified contemporary food composition or market prices. Do not infer that beef loses calcium/protein solely because it occupies a higher trophic level; accept qualified discussion and identify the source limitation.",
      "Question 2's muscle-tone and posture descriptions are simplified historical premises. Do not diagnose a condition from the story or claim poor posture necessarily compresses organs in every person. Bunion development is multifactorial; the X-rays alone do not establish a patient's cause. The hot-cup action is a reflex scenario, not a reason to test responses with hot liquids.",
      "Question 3's simplified two-hormone comparison concerns insulin and glucagon, not all hormones made by the pancreas. The meal/activity comparison relates to type 2 diabetes risk, not proof of an individual's diagnosis and not an explanation for all forms of diabetes. Avoid blaming a person or treating a single meal as a complete account of their long-term diet.",
      "Question 4 preserves the supplied ray diagrams and cataract scenario. Feedback must distinguish clouding of the lens from a refractive error or a retinal disorder. A schematic ray crossing beyond the retina supports the intended long-sight model without being a full clinical examination.",
      "Question 5's outgoing-tide sewage premise does not establish that untreated discharge prevents human exposure. Septic tanks also need suitable siting, maintenance and appropriate treatment/disposal; they do not automatically make all effluent safe. Mark mechanisms and contamination routes rather than recommending one design for every location.",
      "Question 6(b)(i) is a historical quotation students are asked to evaluate, not SPARK's advice. Correct, consistent condom use reduces HIV transmission risk; do not endorse the quote as fact or suggest using two condoms together. The source's 13–15% figure is retained as given historical context. Injection-drug use itself does not establish HIV infection: shared contaminated equipment and partner infection/testing/treatment are relevant. Monogamy alone does not remove risk, and no vignette justifies stigma or a definitive diagnosis. The SPARK key has been internally reviewed; automated scoring remains disabled until V2 calibration and release.",
      "SPARK-authored post-exam guidance is present for all 40 response parts. It is not an official CXC scheme. Internal review checked the complete paper and criteria against the 40 parts, including figure/table interpretation, nutrition and endocrine caveats, and the outdated condom quotation. Current review references support the clinical limits: correct, consistent condom use reduces HIV/STI/pregnancy risk; HIV status requires testing; type 2 diabetes risk is not diagnosis; and cataracts cloud the lens. Automated written scoring remains disabled pending separate V2 calibration and release.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks, guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2020_JAN_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(rule => ({
        marks: 1, rule, authoredBySpark: true, sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
