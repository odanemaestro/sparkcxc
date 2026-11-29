import figures from "./hsbArchiveFigures.json";
import { HSB_2007_JAN_P2_MARKING_CRITERIA } from "./hsbArchive2007JanuaryPaper2AuthoredScheme";

const sitting = "2007-jan-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)(i)", "Write a balanced chemical equation to summarise the process of photosynthesis.", 3],
    ["(a)(ii)", "Briefly explain how photosynthesis occurs. Your answer should include the location and stages of the process and the organelles involved.", 5],
    ["(b)", "Construct a food chain for man. Begin with cabbage.", 2, { drawing: true, drawingLabel: "Cabbage food chain drawing area for Question 1", drawingInstructions: "Draw the food chain, or type the organisms and arrow directions in the answer box." }],
  ] },
  { prompt: "Figure 1 below shows a diagram of the upper arm.", figures: [art.arm], parts: [
    ["(a)", "Name the two muscles labelled X and Y.", 2, { responseLabels: ["X", "Y"] }],
    ["(b)", "Explain what happens to Muscles X and Y to raise the bones of the lower arm.", 4],
    ["(c)", "What types of joints are labelled W and Z in Figure 1?", 2, { responseLabels: ["W", "Z"] }],
    ["(d)", "Explain how the joints W and Z differ.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Figure 2 is a simplified diagram of parts of the nervous system.\n\nOn Figure 2, draw the THREE neurones which make up the simple spinal reflex arc.", 3, { drawing: true, background: art["reflex-outline"], drawingLabel: "Spinal reflex drawing area for Question 3", drawingInstructions: "Complete the outline with the three neurones. Use this same drawing to add the label requested in part (a)(ii). You may describe the paths and label positions in your answer boxes." }],
    ["(a)(ii)", "Label the motor neurone as M.", 1, { drawingResponseFrom: `hsb-${sitting}-q3-p1`, responseType: "diagram-labels" }],
    ["(b)(i)", "Why is it considered dangerous to try one dose of heroin?", 1],
    ["(b)(ii)", "Why does a person taking heroin steadily increase the quantity taken?", 1],
    ["(c)", "Excessive use of alcohol is dangerous to the body. Explain how TWO named regions of the body are affected by alcohol consumption.", 4],
  ] },
  { prompt: "Figure 3 is a sketch of the human body showing two glands.", figures: [art.glands], parts: [
    ["(a)", "Name one hormone associated with EACH of the glands labelled in Figure 3.", 2, { responseLabels: ["A", "B"] }],
    ["(b)", "Some hormones are slow-acting, while others act very rapidly. Name ONE hormone that acts rapidly and ONE that acts over a period of hours.", 2, { responseLabels: ["Rapid", "Slow acting"] }],
    ["(c)(i)", "Give the name and location of the gland responsible for the production of thyroxin.", 2, { responseLabels: ["Name", "Location"] }],
    ["(c)(ii)", "Describe TWO effects of thyroxin on the human body when present at\n\na) normal levels\nb) abnormal levels.", 4, { responseLabels: ["a) normal levels", "b) abnormal levels"] }],
  ] },
  { parts: [
    ["(a)", "Complete Table 1 below to show what happens during inspiration.", 4, { responseGrid: {
      caption: "TABLE 1", rowHeading: "Structure", columns: ["Function / Action"], rows: [
        { label: "Diaphragm muscles (i)", cells: [null] },
        { label: "Diaphragm", cells: ["Flattens / moves down"] },
        { label: "External intercostal muscle (ii)", cells: [null] },
        { label: "Rib cage", cells: ["Moves upward and outward"] },
        { label: "Thorax (volume) (iii)", cells: [null] },
        { label: "Thorax (pressure) (iv)", cells: [null] },
      ],
    } }],
    ["(b)", "Explain why it is more difficult to breathe at high altitudes.", 2],
    ["(c)", "Which muscles contract to force air out of the thorax during deep breathing?", 1],
    ["(d)", "Briefly describe the control of breathing rate by the nervous system.", 3],
  ] },
  { prompt: "Figure 4 shows the external structure of the heart.", figures: [art.heart], parts: [
    ["(a)", "Name the structures labelled X and Y in Figure 4.", 2, { responseLabels: ["X", "Y"] }],
    ["(b)", "Explain how the structure of the left ventricle assists with its function.", 2],
    ["(c)", "Relate the structure of the arteries and veins to their respective functions.", 6],
  ] },
  { prompt: "Figure 5 represents a section through a mammalian kidney.", figures: [art.kidney], parts: [
    ["(a)", "Name the parts labelled A and B in Figure 5.", 2, { responseLabels: ["A", "B"] }],
    ["(b)", "Describe the functions of the medulla and ureter.", 6, { responseLabels: ["Medulla", "Ureter"] }],
    ["(c)", "Explain why death occurs within ten days of kidney failure.", 2],
  ] },
  { parts: [
    ["(a)(i)", "What is meant by EACH of the following genetic terms?\n\n(i) Sex-linked genes", 1],
    ["(a)(ii)", "(ii) Heterozygous", 1],
    ["(a)(iii)", "(iii) Genotype", 1],
    ["(b)", "Why is colour blindness much more common in males than in females?", 2],
    ["(c)", "By means of a genetic diagram, show the genotype and phenotype of the possible offspring produced by a father with normal vision and a mother who is heterozygous for colour vision.", 5, { drawing: true, drawingLabel: "Colour-vision genetic cross drawing area for Question 8", drawingInstructions: "Draw the genetic cross, or type the parental genotypes, gametes, offspring genotypes and phenotypes in the answer box." }],
  ] },
  { parts: [
    ["(a)(i)", "State TWO symptoms of dengue fever and explain how the disease is spread.", 3, { responseLabels: ["Symptoms", "Method of spread"] }],
    ["(a)(ii)", "Your neighbour, Mavis, is afraid of contracting dengue fever. Explain to her how the spread of dengue fever may be prevented in the community.", 5],
    ["(b)", "State how leptospirosis is spread and the organ in the body which is most affected by the disease.", 2, { responseLabels: ["Method of spread", "Organ affected"] }],
  ] },
  { parts: [
    ["(a)(i)", "Explain TWO ways in which EACH of the following affects water resources.\n\n(i) Heavy industry", 2],
    ["(a)(ii)", "(ii) Agricultural activity", 2],
    ["(b)(i)", "State ONE benefit of EACH of the following processes in the purification of water.\n\n(i) Exposure to ultraviolet light", 1],
    ["(b)(ii)", "(ii) Fluoridation", 1],
    ["(b)(iii)", "(iii) Chlorination", 1],
    ["(c)", "Aerification is an important step in water purification. Describe the process of aerification and give TWO benefits of the process.", 3],
  ] },
  { parts: [
    ["(a)", "State TWO uses of nitrogen in living organisms.", 2],
    ["(b)(i)", "Figure 6 shows a part of the nitrogen cycle.\n\nIdentify the factors labelled A, B and C.", 3, { figures: [art["nitrogen-cycle"]], responseLabels: ["A", "B", "C"] }],
    ["(b)(ii)", "Use the nitrogen cycle to explain why it would be unwise for man to destroy all bacteria on earth.", 15],
  ] },
  { parts: [
    ["(a)", "State THREE uses of water in the human body.", 3],
    ["(b)", "Write, in correct sequence, the structures through which water passes on the way from the mouth to the circulation of the blood.", 5],
    ["(c)", "Explain why prolonged diarrhoea can be dangerous.", 4],
    ["(d)(i)", "Draw a diagram of a section through a villus. On the diagram label FOUR of the following parts:\n\na) Blood vessels\nb) Lymph vessels\nc) Epithelial cells\nd) Lacteal\ne) Blood capillaries", 6, { drawing: true, drawingLabel: "Villus section drawing area for Question 12", drawingInstructions: "Draw the section and add four labels. You may describe the arrangement and label positions in the answer box." }],
    ["(d)(ii)", "State TWO functions of the epithelial cells of the villus.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Define the term ‘diabetes mellitus’.", 2],
    ["(a)(ii)", "State THREE symptoms of diabetes mellitus.", 3],
    ["(b)", "Differentiate between Type I and Type II diabetes mellitus.", 5],
    ["(c)", "Explain how Type II diabetes mellitus can be brought on by obesity.", 5],
    ["(d)", "Suggest how TWO named forms of therapy, OTHER THAN drugs, can be used to manage diabetes mellitus.", 5],
  ] },
  { parts: [
    ["(a)(i)", "Name THREE materials that are commonly recycled.", 3],
    ["(a)(ii)", "For ONE of the materials named in (a) (i) above, explain how the recycling process reduces pollution, OTHER THAN by direct reduction.", 2],
    ["(b)", "As a Health Inspector, you visit a remote village not serviced by running water or a garbage collection system. There is garbage all over the village. What advice would you give the villagers about the proper handling and disposal of refuse?", 15],
  ] },
];

const answerGuidance = [
  [
    "Balanced equation: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, using light energy and chlorophyll. Accept equivalent coefficients and correct formulas.",
    "Photosynthesis occurs in chloroplasts. In the light-dependent reactions, chlorophyll captures light energy and water is split, releasing oxygen; the Calvin cycle uses carbon dioxide and energy carriers to build sugars. It is a sequence, not a single reaction.",
    "A valid chain begins with cabbage and arrows from food to consumer, e.g. cabbage → caterpillar → chicken → human. Accept other plausible organisms and a correct chain ending with people.",
  ],
  [
    "Use the arm figure leader lines: the two antagonistic muscles are biceps and triceps. Match X/Y to the actual crop; do not assume labels without checking the original figure.",
    "To raise/flex the forearm, the biceps contracts and shortens, pulling on the forearm through its tendon, while the triceps relaxes. For extension they reverse. Muscles pull, not push.",
    "W and Z indicate the shoulder and elbow joints. The shoulder is a ball-and-socket joint; the elbow is a hinge joint. Match each label to the drawing.",
    "A ball-and-socket permits movement in many directions/rotation; a hinge mainly permits flexion and extension in one plane. Give a clear movement contrast.",
  ],
  [
    "Draw a sensory neurone from receptor to spinal cord, a relay neurone within the spinal cord and a motor neurone to the effector muscle. Show impulse direction and synapses on the supplied outline.",
    "Label M on the neurone carrying an impulse from the spinal cord to the effector muscle. The referenced saved drawing is the same one used in part (a)(i).",
    "One dose of heroin can cause unpredictable respiratory depression, overdose or death, particularly with unknown strength, contaminants or other sedatives. Do not imply every first use has the same outcome.",
    "Repeated opioid use can lead to tolerance, so the same dose has less effect and a person may take more; dependence can also develop. Increasing dose raises overdose risk and is not inevitable for every person.",
    "Alcohol can affect the brain/nervous system (impaired coordination/memory), liver (fatty liver/hepatitis/cirrhosis), heart or digestive tract. Name two regions and explain effects without diagnosing from the vignette.",
  ],
  [
    "Identify each gland in Figure 3 using its body location and label; give one hormone produced by each. Check the crop rather than relying on an assumed A/B order.",
    "Adrenaline acts rapidly in the short-term fight-or-flight response; thyroxine generally has slower, longer-term effects on metabolic rate and growth. Accept a hormone paired with a reasonable response timescale.",
    "The thyroid gland lies in the front of the neck, below the larynx and around the trachea; it produces thyroxine (T4).",
    "At normal levels thyroxine supports metabolic rate, growth and development. Abnormally high levels can cause a raised metabolic rate, heat intolerance, weight loss or rapid heartbeat; low levels may slow metabolism and growth. Distinguish excess from deficiency when explaining ‘abnormal’ levels.",
  ],
  [
    "During inspiration the diaphragm contracts; it flattens and moves down. External intercostal muscles contract; the rib cage moves up and out. Thoracic volume increases and pressure falls below atmospheric pressure, drawing air in. Complete the four blank rows.",
    "At high altitude atmospheric pressure and oxygen partial pressure are lower, so less oxygen diffuses into blood with each breath; exertion can cause breathlessness. Oxygen remains about 21% of air, but its partial pressure is lower.",
    "During forced expiration, internal intercostal and abdominal muscles contract to reduce thoracic volume. Quiet expiration is usually passive due to elastic recoil.",
    "Chemoreceptors monitor CO₂/pH and oxygen; medulla/pons respiratory centres adjust impulses to diaphragm and intercostal muscles. Rising CO₂/low pH increases ventilation; as levels normalise, the response falls through negative feedback.",
  ],
  [
    "X and Y identify structures on the heart crop; use the leader lines and accept the names that match the supplied orientation.",
    "The left ventricle has a thick muscular wall to generate high pressure and pump oxygenated blood through systemic circulation.",
    "Arteries carry blood away from the heart under higher pressure and have thick elastic/muscular walls; veins return blood at lower pressure and have thinner walls, wider lumens and valves to limit backflow. Relate structure to function.",
  ],
  [
    "Use Figure 5's leader lines to identify A and B; match each to the source crop. The kidney cortex/medulla labels are not interchangeable with ureter/pelvis labels.",
    "The medulla contains loops of Henle/collecting ducts and helps concentrate urine by water/salt gradients. The ureter carries urine from the kidney to the bladder by peristalsis. Describe both functions.",
    "Kidney failure can cause accumulation of urea/toxins, dangerous fluid and electrolyte imbalance and acid-base disturbance. Survival is not a fixed ten-day timeline; dialysis/transplant and remaining function change outcomes. Explain a life-threatening consequence without predicting an individual timeline.",
  ],
  [
    "A sex-linked gene is a gene located on a sex chromosome, often the X chromosome in the school example.",
    "Heterozygous means having two different alleles of a gene, for example XᴴXʰ.",
    "Genotype is the allele combination an individual carries for a gene/trait.",
    "In the common X-linked recessive red-green model, males have one X chromosome and express a recessive allele on it, while females usually need two copies to be affected. Other colour-vision conditions exist; do not generalise this model to all colour blindness.",
    "Use a normal-vision father XᴺY and heterozygous mother XᴺXⁿ. Daughters: XᴺXᴺ or XᴺXⁿ; sons: XᴺY or XⁿY. The affected outcome in this model is XⁿY; each outcome is a probability, not a guarantee for a particular child.",
  ],
  [
    "Dengue symptoms may include fever, headache, pain behind the eyes, muscle/joint pain, nausea or rash; spread is mainly by infected female Aedes mosquitoes. Give two symptoms and explain vector transmission.",
    "Remove/cover standing-water containers, clean gutters, dispose of discarded containers, use approved public-health larval control and prevent bites with screens/repellent/protective clothing. Give community actions and explain that Aedes breed in water containers and bites transmit virus.",
    "Leptospirosis spreads when urine from infected animals contaminates water/soil and bacteria enter through cuts or mucous membranes. It can affect kidneys, liver, lungs and other organs; kidney/liver answers are both reasonable, not one universally exclusive organ.",
  ],
  [
    "Heavy industry can release chemicals/metals into water and use/discharge large volumes, reducing availability or quality. State two effects.",
    "Agriculture can pollute water through fertiliser/pesticide runoff, animal waste and erosion/sediment. State two effects.",
    "Ultraviolet treatment inactivates many microorganisms in clear water, reducing pathogen risk; it does not remove chemicals or particles.",
    "Fluoridation at regulated concentrations can reduce dental decay; it does not disinfect water.",
    "Chlorination inactivates many disease-causing microorganisms at controlled dose/contact time; it does not remove all contaminants.",
    "Aerification exposes water to air by spraying/agitating or bubbling air through it. It can add dissolved oxygen and help remove gases/odours or oxidise some dissolved substances. Describe the process and two benefits.",
  ],
  [
    "Nitrogen is used to make amino acids/proteins and nucleic acids (DNA/RNA); it is also present in ATP/chlorophyll. State two uses.",
    "Identify A, B and C in the nitrogen-cycle figure by following their arrows/leader lines. Accept only processes or nitrogen compounds visible in the supplied crop; do not invent missing labels.",
    "Bacteria perform essential nitrogen-cycle roles: fixation converts atmospheric N₂ to usable compounds; decomposers/ammonification return ammonium; nitrifiers form nitrates; denitrifiers return N₂ to air. Destroying all bacteria would disrupt these cycles, soil fertility, decomposition and ecosystems, while also eliminating beneficial microbiomes and industrial/food uses. Explain several connected effects; bacteria are not uniformly harmful.",
  ],
  [
    "Water transports nutrients/wastes, supports chemical reactions, regulates temperature, lubricates tissues and maintains cell volume. Give three functions.",
    "From mouth to blood: mouth → oesophagus → stomach → small intestine (especially ileum) → villus epithelium → blood capillary/circulation. Water is absorbed mainly in the small intestine and also in the colon.",
    "Prolonged diarrhoea causes loss of water and electrolytes, leading to dehydration, weakness, shock and potentially death if severe/untreated. Oral rehydration and timely medical care are important.",
    "Draw a villus with thin epithelial lining, blood capillary network and central lacteal/lymph vessel. Label four distinct structures in correct positions; broad ‘blood vessels’ and specific ‘blood capillaries’ overlap, so accept clearly distinct labels fairly.",
    "Villus epithelial cells provide a thin absorptive surface and microvilli increase surface area; they absorb digested nutrients and transport them into blood/lymph. State two functions.",
  ],
  [
    "Diabetes mellitus is a chronic disorder in which blood glucose is persistently high because insulin is insufficient or not used effectively.",
    "Symptoms may include increased thirst, frequent urination, fatigue, blurred vision, slow-healing wounds or unexplained weight change. Give three; symptoms alone do not diagnose diabetes.",
    "Type 1 usually involves autoimmune destruction of pancreatic beta cells and little/no insulin; type 2 involves insulin resistance and relative insulin deficiency. Distinguish causes/insulin status without implying type 2 is simply a lifestyle choice.",
    "Obesity is associated with increased insulin resistance through altered metabolic signalling and fat distribution; this raises type 2 risk but does not make diabetes inevitable or reflect personal blame.",
    "Non-drug support can include nutrition counselling and regular physical activity; these complement, and do not replace, prescribed insulin or other medicines when needed. Give two therapies with safe caveats.",
  ],
  [
    "Common recyclable materials include paper/cardboard, glass, aluminium/other metals and some plastics. Name three.",
    "Recycling can reduce pollution by lowering extraction/processing of virgin materials, conserving energy, reducing landfill leachate/litter or lowering emissions. Explain one benefit other than direct reduction of the named material.",
    "Recommend separating compostable organics, reusing containers, recycling suitable materials, using covered bins, safe collection/communal managed disposal, protecting wells/streams and arranging approved waste collection. Do not recommend open burning of plastics or dumping into waterways. Address remote water/sanitation constraints with practical community steps.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2007, session: "JAN", title: "January 2007 · Paper 2",
  duration: 120, totalMarks: 140, sectionRequirements: { 1: 10, 2: 2 },
  selectionInstructions: "Answer all ten questions in Section A and any two questions in Section B.",
  sectionNames: ["", "Compulsory questions", "Essay questions"],
  source: {
    filename: "CSEC Human and Social Biology P2 2007 JAN.pdf",
    uniqueQuestionPdfPages: [[2], [3, 4], [4, 5], [6, 7], [7, 8], [8, 9], [10, 11], [11, 12], [12, 13], [14, 15], [15], [16], [16], [16]],
    omittedNonQuestionPdfPages: [1, 17, 18, 19, 20], transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2007-JAN-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "42d8c132e218c4f39a8020d3de14b786e02283f7916c87fafff87b71ab2f7f07",
    scientificReviewSources: [
      { url: "https://www.cxc.org/SiteAssets/2007SchoolReports/2007JanHSB.pdf", publisher: "Caribbean Examinations Council", reviewed: "2026-11-27", appliesTo: "Paper 2 questions 1–14", note: "January 2007 examiner report informs answer expectations and common errors; this SPARK-authored guide is not an official CXC marking scheme." },
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/dengue-and-severe-dengue", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "9", note: "Dengue virus, Aedes transmission and prevention." },
      { url: "https://www.cdc.gov/leptospirosis/about/index.html", publisher: "Centers for Disease Control and Prevention", reviewed: "2026-11-21", appliesTo: "9(b)", note: "Leptospira exposure pathways and multi-organ disease." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/hiv-aids", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "3, 13", note: "HIV transmission, treatment and stigma-free health information." },
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/cholera", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "12(c)", note: "Diarrhoeal fluid loss and urgent cholera care." },
    ],
    editorialNotes: [
      "All twenty supplied pages were compared visually. The fifteen question pages contain all fourteen questions; ten compulsory short questions and two selected essays total 140 marks. Six figure-only RGB crops retain every required label and exclude source captions and answer lines. The inspiration response table is digital and retains both printed given answers.",
      "Question 3(a)(ii)'s M label belongs on the same completed outline as (a)(i). The drawing instructions direct the student to use that saved drawing; the second part also accepts typed label-position notes. Its pending marker must inspect the referenced first-part drawing rather than require a second independent sketch.",
      "Question 3's drug scenarios are historical examination questions, not practical activities. Feedback should distinguish acute overdose risk, tolerance, dependence and addiction; avoid asserting that every first exposure produces addiction or that every person necessarily increases a dose.",
      "Question 4's rapid/slow hormone distinction depends on the response being described, not an absolute property of every action of a hormone. Preserve the combined four-mark allocation for normal and abnormal thyroxin levels. Question 5's forced expiration differs from quiet passive expiration; the source's high-altitude difficulty concerns lower oxygen partial pressure, not a lower oxygen percentage.",
      "Question 7(c)'s claim of death within ten days is not a universal clinical timeline and does not account for treatment or remaining renal function. Keep the historical question but explain waste/electrolyte/fluid disruption without predicting a fixed survival time. The medulla/ureter functions retain their combined six marks.",
      "Question 8 uses the simplified X-linked recessive red–green colour-vision model; do not generalise it to every form of colour-vision deficiency. In Question 9, leptospirosis may affect multiple organs; recognise justified kidney/liver responses instead of asserting that one organ is always most affected.",
      "Question 10's printed aerification wording is retained. Fluoridation can support dental health; it is not removal of pathogens or dirt. Question 11's incomplete nitrogen-cycle model is intentionally retained; accept appropriate nitrogen fixation routes and explain denitrification without inventing unseen species.",
      "Question 12's diagram label list contains overlapping broad/specific terms (blood vessels/capillaries and lymph vessels/lacteal); marking must handle distinct correctly located labels fairly. Question 13's management answers must distinguish type 1 insulin need from supportive diet/activity and avoid presenting non-drug measures as a universal replacement for prescribed treatment. Question 14's refuse advice must not recommend open burning of plastics or disposal that contaminates water.",
      "SPARK-authored teaching guidance covers all 56 response parts. It is not an official CXC mark scheme; written grading remains disabled pending calibration. The guide handles source-specific kidney, nitrogen-cycle, colour-vision and diabetes limitations without turning historical scenarios into current clinical advice.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, group: index < 10 ? 1 : 2, compulsory: index < 10,
    id: `hsb-${sitting}-q${index + 1}`, number: index + 1,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks, guidance: answerGuidance[index][partIndex], ...response,
      authoredMarkingCriteria: (HSB_2007_JAN_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(description => ({
        marks: 1, description, authoredBySpark: true, sourceSchemeVerified: false,
      })),
    })),
  })),
};
