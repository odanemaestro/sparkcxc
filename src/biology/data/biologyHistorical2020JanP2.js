// Digital transcription of the supplied January 2020 Paper 2.
// Grading guidance is authored by SPARK; no official CXC marking scheme was supplied.
const sourceId = "bio-2020-jan-p2";
const figure = (name, alt) => ({ src: `biology/historical/2020-jan-p2/${name}`, alt });

const questions = [
  {
    id: `${sourceId}-q01`, number: 1, group: 1, title: "Transpiration and transport",
    prompt: "Answer all parts about transpiration, plant and animal transport systems, and food storage.",
    parts: [
      { id: `${sourceId}-q01-a-i`, label: "(a)(i)", prompt: "Briefly describe the process of transpiration in plants. Your description must include the names of TWO organs involved in transpiration.", marks: 4, guidance: "Water evaporates from moist mesophyll cell surfaces inside leaves (1); water vapour diffuses out through stomata (1); roots absorb replacement water from soil (1); water moves through xylem in the stem to the leaves in the transpiration stream (1). Include two named organs such as roots, stem and leaves. Award accurate linked steps." },
      { id: `${sourceId}-q01-a-ii`, label: "(a)(ii)", prompt: "The experiment investigated the effect of relative humidity (RH) on the rate of transpiration. Use the data in Table 1 to draw a graph of the results on the grid.", marks: 9, table: { caption: "The effect of relative humidity on the rate of transpiration", columns: ["Relative humidity (%)", "Rate of transpiration (mg/cm²/h)"], rows: [["10", "25"], ["20", "25"], ["30", "25"], ["40", "20"], ["50", "15"], ["60", "12"], ["70", "10"], ["80", "8"], ["90", "5"], ["100", "5"]] }, drawing: true, background: { src: "biology/historical/2020-jan-p2/q01-transpiration-graph-grid.jpg", alt: "Blank graph grid from the exam booklet with a title line", width: 600, height: 800 }, drawingLabel: "Graph relative humidity against transpiration rate", drawingInstructions: "Plot relative humidity (%) on the horizontal axis and rate of transpiration (mg/cm²/h) on the vertical axis. Use a suitable even scale, plot all ten points accurately, draw a suitable line/curve of best fit and give the graph a title.", guidance: "Award title (1); correct x- and y-axis labels with units (2); suitable, even scales using most of the grid (2); accurate plotting of the ten paired values (3; allow small plotting tolerance); suitable smooth line/curve joining or fitting the points (1)." },
      { id: `${sourceId}-q01-a-iii`, label: "(a)(iii)", prompt: "Using the results from Table 1, state how the rate of transpiration changes as relative humidity changes.", marks: 1, guidance: "The rate generally decreases as relative humidity increases; it remains at 25 mg/cm²/h from 10–30% and falls to 5 mg/cm²/h by 90–100%." },
      { id: `${sourceId}-q01-a-iv`, label: "(a)(iv)", prompt: "Suggest TWO ways in which the results in Table 1 support your answer in (a)(iii).", marks: 2, guidance: "Any two valid data comparisons, one each: 25 at 10–30% versus 5 at 90–100%; rate falls from 25 to 20 by 40%; successive readings decline as humidity rises after 30%. Quote correct figures/trends." },
      { id: `${sourceId}-q01-a-v`, label: "(a)(v)", prompt: "A farmer observed that plants wilted during the day but recovered at night. Suggest ONE reason for this occurrence.", marks: 1, guidance: "During the day, transpiration/evaporation may exceed water uptake, causing cells to lose turgor and wilt; at night stomata close/lower temperature reduces water loss and roots replace water, restoring turgor." },
      { id: `${sourceId}-q01-b-i`, label: "(b)(i)", prompt: "Suggest TWO ways in which the animal transport system and the plant transport system are different.", marks: 4, guidance: "Two contrasts, two marks each: animals transport materials in blood pumped by a heart through vessels, while plants use xylem and phloem and have no central pump; animal circulation commonly transports gases, nutrients and wastes, while xylem carries water/minerals and phloem carries sugars; animals may have single/double circulation while plant transport is through separate vascular tissues. State both sides of each contrast." },
      { id: `${sourceId}-q01-b-ii`, label: "(b)(ii)", prompt: "Differentiate between the transport needs of a unicellular animal and a multicellular animal.", marks: 2, guidance: "A unicellular animal exchanges substances directly across its cell membrane by diffusion because distances are short (1); a multicellular animal needs specialised transport systems to move substances over longer distances to/from many cells (1)." },
      { id: `${sourceId}-q01-b-iii`, label: "(b)(iii)", prompt: "Both plants and animals need to store food. With reference to ONE storage site in animals, explain why food storage is important.", marks: 2, guidance: "Name a valid storage site (1), e.g. liver or muscles storing glycogen, or adipose tissue storing fat; explain that the reserve is used in respiration/when food is unavailable, for energy, growth or maintaining blood glucose (1)." },
    ],
  },
  {
    id: `${sourceId}-q02`, number: 2, group: 2, title: "Plant cells and osmosis",
    prompt: "Figure 1 shows the internal structures of a generalized plant cell.",
    parts: [
      { id: `${sourceId}-q02-a-i`, label: "(a)(i)", prompt: "Name EACH of the structures labelled A, B, C, D, E and F in Figure 1.", marks: 6, figures: [figure("q02-plant-cell.jpg", "Generalized plant cell diagram with labels A–F.")], guidance: "A—cell wall; B—cell membrane; C—cytoplasm; D—vacuole; E—nucleus; F—chloroplast. One each." },
      { id: `${sourceId}-q02-a-ii`, label: "(a)(ii)", prompt: "Differentiate between plant cells and animal cells by identifying TWO differences. Explain how EACH difference is important to the plant's existence.", marks: 4, guidance: "Two structure/function contrasts, two marks each: plant cells have a cellulose wall that supports/protects and prevents bursting; plant cells often have chloroplasts for photosynthesis; plant cells have a large permanent vacuole to store cell sap and maintain turgor. Contrast with animal cells and link each structure to its importance." },
      { id: `${sourceId}-q02-b-i`, label: "(b)(i)", prompt: "State the expected observation if EACH cell type (a plant cell and an animal cell) is placed in distilled water for 15 minutes. Suggest ONE reason for EACH observation.", marks: 4, table: { caption: "Cells placed in distilled water", columns: ["Cell type", "Expected observation and reason"], rows: [["Plant cell", ""], ["Animal cell", ""]] }, guidance: "Plant cell becomes turgid (1) as water enters by osmosis through the partially permeable membrane; the wall resists expansion and prevents bursting (1). Animal cell swells and may burst/lyse (1) because water enters by osmosis and there is no rigid cell wall (1)." },
      { id: `${sourceId}-q02-b-ii`, label: "(b)(ii)", prompt: "Name the process responsible for the observations in (b)(i).", marks: 1, guidance: "Osmosis." },
    ],
  },
  {
    id: `${sourceId}-q03`, number: 3, group: 3, title: "The eye and accommodation",
    prompt: "Figure 2 shows a boy reading a book under a tree while his friends play in the distance.",
    parts: [
      { id: `${sourceId}-q03-a-i`, label: "(a)(i)", prompt: "Describe the process by which the structure of the boy's eye allows him to read the book.", marks: 3, figures: [figure("q03-boy-reading-scene.jpg", "A boy reads a book beneath a tree while friends play in the distance.")], guidance: "For near vision, ciliary muscles contract (1); suspensory ligaments slacken (1); the lens becomes thicker/more convex and refracts light more strongly so the image focuses on the retina (1)." },
      { id: `${sourceId}-q03-a-ii`, label: "(a)(ii)", prompt: "Describe the process by which the structure of the boy's eye allows him to observe his friends playing in the distance.", marks: 3, guidance: "For distant vision, ciliary muscles relax (1); suspensory ligaments become taut (1); the lens becomes thinner/less convex and refracts light less so the image focuses on the retina (1)." },
      { id: `${sourceId}-q03-b-i`, label: "(b)(i)", prompt: "Name the type of corrective lens which would help the boy see distant objects clearly if he is nearsighted.", marks: 1, guidance: "Concave/diverging lens." },
      { id: `${sourceId}-q03-b-ii`, label: "(b)(ii)", prompt: "John is nearsighted but his sister Mary has normal vision. What would cause John's sight to be different from Mary's?", marks: 2, guidance: "The eyeball may be too long or the lens/cornea too powerful/too convex (1), causing light from distant objects to focus in front of the retina rather than on it (1)." },
      { id: `${sourceId}-q03-b-iii`, label: "(b)(iii)", prompt: "How would wearing corrective lenses/glasses allow John to see objects as clearly as Mary?", marks: 2, guidance: "A concave lens diverges incoming rays before they enter the eye (1), moving the focal point back onto the retina (1)." },
      { id: `${sourceId}-q03-c`, label: "(c)", prompt: "Explain why the appearance of the boy's eyes while seated under the shade of the tree would be different if he were seated in the sun.", marks: 4, guidance: "In bright sunlight the pupil constricts/becomes smaller to reduce light entering the eye (1); circular iris muscles contract (1) and radial muscles relax (1). In shade/dim light the pupil dilates/becomes larger so more light enters; radial muscles contract and circular muscles relax (1). Award the clear bright-vs-shade comparison and muscle actions." },
    ],
  },
  {
    id: `${sourceId}-q04`, number: 4, group: 4, title: "The carbon cycle and climate",
    prompt: "Figure 3 is a simplified diagram of the carbon cycle.",
    parts: [
      { id: `${sourceId}-q04-a`, label: "(a)", prompt: "Name the processes labelled A, B, C and D in Figure 3.", marks: 4, figures: [figure("q04-carbon-cycle.jpg", "Simplified carbon cycle with processes A–D labelled, showing organisms, fossil fuels, a factory and the atmosphere.")], guidance: "A—respiration; B—photosynthesis/carbon dioxide uptake by plants; C—decomposition/decay of dead organisms; D—combustion/burning of fossil fuels. One each; accept accurate descriptions matching the arrows." },
      { id: `${sourceId}-q04-b`, label: "(b)", prompt: "Human activities have increased atmospheric carbon dioxide. Suggest THREE human activities that could have contributed to the increasing carbon levels in the ecosystem and, for EACH activity, state ONE way it increases carbon levels.", marks: 6, guidance: "Three activity-and-effect pairs, two marks each: burning fossil fuels in vehicles/power stations releases stored carbon as CO₂; deforestation/forest burning releases carbon and reduces photosynthetic uptake; cement manufacture releases CO₂; burning wood/biomass releases carbon; livestock/rice farming increases methane. Award one for activity and one linked carbon mechanism for each." },
      { id: `${sourceId}-q04-c`, label: "(c)", prompt: "Suggest THREE practices that can be adopted to reduce the impact of human activities on the carbon cycle.", marks: 3, guidance: "Any three, one each: use renewable energy/public transport and improve energy efficiency; protect forests/reforest; reduce burning of fossil fuels/wood; use sustainable land management; reduce waste and consumption; restore mangroves or other carbon-storing habitats." },
      { id: `${sourceId}-q04-d`, label: "(d)", prompt: "Name TWO greenhouse gases other than carbon dioxide.", marks: 2, guidance: "Any two: methane, nitrous oxide, water vapour, ozone, chlorofluorocarbons/HFCs. One each." },
    ],
  },
  {
    id: `${sourceId}-q05`, number: 5, group: 5, title: "Hypertension and yellow fever",
    prompt: "Answer all parts comparing hypertension and yellow fever and their prevention or management.",
    parts: [
      { id: `${sourceId}-q05-a`, label: "(a)", prompt: "Complete the table to compare hypertension and yellow fever for each characteristic: disease category, disease cause, and one sign or symptom.", marks: 6, table: { caption: "Comparison of hypertension and yellow fever", columns: ["Characteristic", "Hypertension", "Yellow fever"], rows: [["Disease category", "", ""], ["Disease cause", "", ""], ["One sign or symptom", "", ""]] }, guidance: "Award one for each correct cell: hypertension—non-communicable/chronic disease; yellow fever—communicable/infectious disease; hypertension—persistently raised arterial blood pressure (multifactorial, e.g. vascular resistance, genetics, lifestyle); yellow fever—yellow fever virus transmitted by infected Aedes mosquitoes; hypertension symptom—often no symptoms, or headache/dizziness; yellow fever symptom—fever, jaundice, muscle pain, nausea or bleeding. Six cells, one each." },
      { id: `${sourceId}-q05-b`, label: "(b)", prompt: "Explain how vaccination works to prevent persons from becoming ill with yellow fever.", marks: 3, guidance: "Vaccine introduces safe yellow-fever antigens/attenuated virus (1); lymphocytes make specific antibodies and memory cells (1); on later exposure, a faster stronger response destroys the pathogen before serious illness develops (1)." },
      { id: `${sourceId}-q05-c`, label: "(c)", prompt: "Discuss THREE strategies that can be used by hypertensive patients to control their signs and symptoms.", marks: 6, guidance: "Three strategies with explanation, two marks each: take prescribed antihypertensive medicine and attend monitoring; reduce dietary salt and follow a balanced diet; exercise regularly and manage weight; stop smoking/limit alcohol; manage stress. Explain how each can lower/control blood pressure or cardiovascular risk." },
    ],
  },
  {
    id: `${sourceId}-q06`, number: 6, group: 6, title: "Temperature regulation and inheritance",
    prompt: "Answer all parts about cooling the body and inheritance of albinism.",
    parts: [
      { id: `${sourceId}-q06-a`, label: "(a)", prompt: "Describe how human skin helps the body to keep cool on a hot, sunny day.", marks: 6, guidance: "Sweat glands produce more sweat (1), whose evaporation removes heat from skin (1); skin arterioles dilate (1), bringing more warm blood near the surface (1), increasing heat loss by radiation/convection (1); hairs lie flat/reduced insulation and heat loss is promoted (1). Award six correct mechanisms and effects." },
      { id: `${sourceId}-q06-b`, label: "(b)", prompt: "State ONE similarity and ONE difference between human beings and invertebrates in the ways they cool their bodies on hot days.", marks: 3, guidance: "Similarity (1): both can move to shade/cooler surroundings or water and lose heat to the environment. Difference (up to 2): humans actively regulate internal temperature using sweating and skin vasodilation, while many invertebrates rely more on behaviour/environment and do not sweat; credit a clear, accurate contrast. Avoid claiming all invertebrates use one identical mechanism." },
      { id: `${sourceId}-q06-c-i`, label: "(c)(i)", prompt: "People with albinism do not produce the pigment melanin that gives skin its dark colour. Using A for the normal allele and a for the albino allele, draw a genetic diagram to show how two heterozygous parents could produce an albino child.", marks: 4, table: { caption: "Genetic cross for two heterozygous parents", columns: ["", "A", "a"], rows: [["A", "", ""], ["a", "", ""]] }, guidance: "Parental genotypes Aa × Aa (1); gametes A and a from each parent (1); correct Punnett outcomes AA, Aa, Aa and aa (1); identify aa as the possible albino genotype (1)." },
      { id: `${sourceId}-q06-c-ii`, label: "(c)(ii)", prompt: "Identify the genotype of the albino child.", marks: 1, guidance: "aa." },
      { id: `${sourceId}-q06-c-iii`, label: "(c)(iii)", prompt: "State the probability of an albino child being produced by two heterozygous parents.", marks: 1, guidance: "1/4, one in four, or 25%." },
    ],
  },
];

export const BIOLOGY_2020_JAN_P2_DIGITIZATION = Object.freeze({
  id: sourceId, subjectId: "biology", paper: 2, year: 2020, sitting: "JAN",
  title: "January 2020 · Paper 2", duration: 150, totalMarks: 100, allQuestions: true,
  status: "digitized-internal-review-complete",
  source: {
    filename: "CSEC Biology P2 2020 JAN.pdf", sourcePages: [4, 22],
    answerKeySource: "SPARK-authored grading guidance; no official marking scheme supplied",
    notes: "Digital transcription from the supplied scan. The blank graph grid and original plant-cell, eye-scene and carbon-cycle figures are cropped from the source; question text, data and response tables are digital. Printed totals are preserved at 25 marks for Question 1 and 15 marks each for Questions 2–6. The graph uses all ten values printed in Table 1. No official CXC marking scheme was supplied.",
    reviewNotes: [],
  },
  questions,
  digitization: { completeThroughQuestion: 6, requiredQuestions: 6, reviewedFigures: [1, 2, 3] },
});
