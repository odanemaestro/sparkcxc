import { HSB_SIMULATION_P2_AUTHORED_SCHEME_ID, HSB_SIMULATION_P2_MARKING_CRITERIA } from "./hsbSimulationPaper2AuthoredScheme";

const questions = [
  {
    id: "hsb-spark-p2-01-q1", number: 1, topicId: "hsb-energy-environment",
    prompt: "A community group compares water quality at three stream sites in a Caribbean watershed. The results below are from one sampling morning.",
    table: {
      caption: "Water-quality readings at three stream sites",
      rowHeading: "Site",
      columns: ["Dissolved oxygen (mg/L)", "Nitrate (mg/L)", "Number of small fish seen in 10 minutes"],
      rows: [["Upstream", "8.1", "0.4", "18"], ["Near farms", "5.2", "3.1", "9"], ["Below settlement", "3.8", "5.6", "3"]],
    },
    parts: [
      { id: "hsb-spark-p2-01-q1-p1", label: "(a)", marks: 2, prompt: "State TWO patterns in the readings as the sites move downstream.", guidance: "Award one mark for each distinct comparison supported by the table. For example, nitrate rises from 0.4 to 5.6 mg/L, while dissolved oxygen falls from 8.1 to 3.8 mg/L; the fish count also falls." },
      { id: "hsb-spark-p2-01-q1-p2", label: "(b)", marks: 4, prompt: "Explain how untreated sewage entering the stream could lower its dissolved oxygen level.", guidance: "Look for linked ideas: sewage adds organic matter; decomposer microorganisms feed on it; their respiration uses oxygen dissolved in the water; oxygen levels can fall enough to stress or kill aquatic organisms." },
      { id: "hsb-spark-p2-01-q1-p3", label: "(c)", marks: 3, prompt: "Suggest THREE ways farming near the stream could increase nitrate in the water.", guidance: "Accept distinct, plausible routes such as fertilizer washed from fields by rain, animal manure entering drains or the stream, and runoff from poorly managed livestock areas. Each response should identify a route into the water." },
      { id: "hsb-spark-p2-01-q1-p4", label: "(d)", marks: 3, prompt: "Recommend THREE actions that residents and local agencies could take to protect the stream.", guidance: "Award a mark for each practical action, such as treating sewage before discharge, planting or restoring vegetated stream buffers, applying fertilizer at suitable rates and times, preventing dumping, and monitoring water quality." },
      { id: "hsb-spark-p2-01-q1-p5", label: "(e)", marks: 3, prompt: "Give THREE reasons why these readings alone cannot prove that one source caused the fish numbers to fall.", guidance: "Accept limits such as only one sampling morning, no repeated measurements, other differences between sites, no direct test of pathogens or other pollutants, and fish counts varying with observer, weather or time of day." },
    ],
  },
  {
    id: "hsb-spark-p2-01-q2", number: 2, topicId: "hsb-human-digestion",
    prompt: "A student investigates a balanced breakfast and the digestion of its nutrients.",
    parts: [
      { id: "hsb-spark-p2-01-q2-p1", label: "(a)", marks: 3, prompt: "State THREE functions of carbohydrates in the human diet.", guidance: "Accept energy supply, energy storage, and dietary fibre from carbohydrate foods supporting normal movement of material through the gut. Award only distinct functions." },
      { id: "hsb-spark-p2-01-q2-p2", label: "(b)", marks: 4, prompt: "Describe a food test for starch, including the reagent and a positive result.", guidance: "A clear procedure should say to add iodine solution to the sample and identify a blue-black colour as a positive result. Award marks for reagent, adding it to the sample, the positive colour, and correct interpretation." },
      { id: "hsb-spark-p2-01-q2-p3", label: "(c)", marks: 4, prompt: "Explain how the small intestine is adapted for absorption of digested nutrients.", guidance: "Accept adaptations linked to function: many villi and microvilli increase surface area; a thin epithelial surface shortens the diffusion path; a rich capillary supply carries absorbed nutrients away; lacteals absorb many products of fat digestion." },
      { id: "hsb-spark-p2-01-q2-p4", label: "(d)", marks: 4, prompt: "A person has the gall bladder removed. Explain why a balanced diet can still be digested, while a very fatty meal may be harder to manage.", guidance: "The liver continues to make bile, which is released into the small intestine; the gall bladder normally stores and concentrates bile; without it, bile is not stored for release in a large meal-time supply; bile emulsifies fats but does not itself digest them." },
    ],
  },
  {
    id: "hsb-spark-p2-01-q3", number: 3, topicId: "hsb-breathing-mechanism",
    prompt: "A student records breathing rate and pulse rate before and after a short, comfortable step-up activity. A seated observation or supplied data may be used instead of physical activity.",
    table: {
      caption: "Illustrative readings from one participant",
      rowHeading: "Time",
      columns: ["Breaths per minute", "Pulse beats per minute"],
      rows: [["Resting", "14", "72"], ["Immediately after activity", "26", "112"], ["Three minutes later", "17", "84"]],
    },
    parts: [
      { id: "hsb-spark-p2-01-q3-p1", label: "(a)", marks: 3, prompt: "Identify the independent variable and the TWO dependent variables in this investigation.", guidance: "The activity/time condition is the independent variable. Breathing rate and pulse rate are the two dependent variables." },
      { id: "hsb-spark-p2-01-q3-p2", label: "(b)", marks: 4, prompt: "Use the readings to describe how the participant’s body responded to activity and recovery.", guidance: "Award up to four marks for accurate comparisons: both rates rose immediately after activity; breathing rose from 14 to 26; pulse rose from 72 to 112; both fell toward their resting values after three minutes but had not fully returned to baseline." },
      { id: "hsb-spark-p2-01-q3-p3", label: "(c)", marks: 4, prompt: "Explain why breathing and pulse rates rise during exercise.", guidance: "Look for linked points: working muscles need more energy; respiration rate increases; more oxygen and glucose must be delivered; more carbon dioxide must be removed; faster breathing and circulation support these demands." },
      { id: "hsb-spark-p2-01-q3-p4", label: "(d)", marks: 4, prompt: "State FOUR steps that would make repeated measurements fair and safer.", guidance: "Accept suitable measures such as using the same activity or seated method, duration and step height, the same rest period, consistent instructions and counting interval, repeating trials, recording anonymously, and stopping if the participant feels unwell. No fitness judgement should be made." },
    ],
  },
  {
    id: "hsb-spark-p2-01-q4", number: 4, topicId: "hsb-kidneys-water-balance-and-feedback",
    prompt: "A hiker spends a hot afternoon outdoors with limited drinking water.",
    parts: [
      { id: "hsb-spark-p2-01-q4-p1", label: "(a)", marks: 2, prompt: "Name the hormone that helps regulate water reabsorption by the kidneys and identify the gland that releases it.", guidance: "The hormone is antidiuretic hormone (ADH). It is made in the hypothalamus and released from the posterior pituitary gland. Award the hormone and release site separately." },
      { id: "hsb-spark-p2-01-q4-p2", label: "(b)", marks: 3, prompt: "Describe THREE signs that would be consistent with dehydration.", guidance: "Accept thirst, dry mouth, passing a small volume of darker urine, dizziness, fatigue or headache. These are possible signs, not a diagnosis." },
      { id: "hsb-spark-p2-01-q4-p3", label: "(c)", marks: 4, prompt: "Explain how the kidneys help conserve water when the body is dehydrated.", guidance: "Dehydration raises the blood’s concentration; more ADH is released; kidney tubules/collecting ducts become more permeable to water; more water returns to the blood, so urine volume falls and becomes more concentrated." },
      { id: "hsb-spark-p2-01-q4-p4", label: "(d)", marks: 3, prompt: "State THREE safe actions the hiker should take to reduce the risk of dehydration.", guidance: "Accept moving to shade or a cooler place, resting, drinking safe water in small regular amounts, and seeking help if symptoms are severe or worsening. Avoid presenting dehydration as a condition to self-diagnose from one sign." },
      { id: "hsb-spark-p2-01-q4-p5", label: "(e)", marks: 3, prompt: "State THREE functions of the kidneys besides water balance.", guidance: "Accept removing urea and other metabolic wastes, regulating mineral-ion levels, helping regulate blood pH, and excreting some medicines or toxins." },
    ],
  },
  {
    id: "hsb-spark-p2-01-q5", number: 5, topicId: "hsb-monohybrid-inheritance-and-punnett-squares",
    prompt: "In a simple inheritance model, an allele T for a characteristic is dominant to allele t. A parent with genotype Tt has a child with a parent whose genotype is tt.",
    parts: [
      { id: "hsb-spark-p2-01-q5-p1", label: "(a)", marks: 3, prompt: "State the gamete genotype that each parent can produce.", guidance: "The Tt parent can produce T and t gametes. The tt parent can produce only t gametes." },
      { id: "hsb-spark-p2-01-q5-p2", label: "(b)", marks: 3, prompt: "List the possible offspring genotypes and state their expected proportions.", guidance: "A cross Tt × tt gives Tt and tt in equal expected proportions: 50% each. A Punnett square earns credit when it shows the same outcomes." },
      { id: "hsb-spark-p2-01-q5-p3", label: "(c)", marks: 4, prompt: "Explain why the probability for one child does not guarantee the outcome for the next child.", guidance: "Each fertilisation is a separate event; which gametes fuse is chance; each child therefore has the same probability, but a small family may not match the predicted ratio exactly." },
      { id: "hsb-spark-p2-01-q5-p4", label: "(d)", marks: 5, prompt: "Describe FIVE ways a pregnant person can support their health and attend to the developing foetus.", guidance: "Accept suitable measures such as attending antenatal appointments, seeking qualified advice about medicines, avoiding alcohol and tobacco, eating a balanced diet, taking recommended supplements under professional guidance, avoiding infection risks, and seeking care for concerning symptoms. Do not credit unsupported claims that any action guarantees an outcome." },
    ],
  },
  {
    id: "hsb-spark-p2-01-q6", number: 6, topicId: "hsb-health-and-disease",
    prompt: "A school health club is planning a respectful campaign about preventing communicable diseases in its community.",
    parts: [
      { id: "hsb-spark-p2-01-q6-p1", label: "(a)", marks: 3, prompt: "Distinguish a sign of disease from a symptom and give one example of each.", guidance: "A sign can be observed or measured by another person, such as a measured fever or rash. A symptom is experienced and reported by the person, such as pain or nausea." },
      { id: "hsb-spark-p2-01-q6-p2", label: "(b)", marks: 4, prompt: "Describe FOUR ways communicable diseases can spread between people or through the environment.", guidance: "Accept distinct routes such as respiratory droplets or aerosols, contaminated food or water, direct contact, blood or shared injecting equipment, sexual contact, and vectors. Match examples to a valid route." },
      { id: "hsb-spark-p2-01-q6-p3", label: "(c)", marks: 4, prompt: "Recommend FOUR practical measures that can reduce transmission in a school or community.", guidance: "Accept actions appropriate to the route, such as hand hygiene, safe food and water, ventilation, staying home when acutely ill where possible, covering coughs, recommended vaccination, vector control, and testing or treatment by health professionals." },
      { id: "hsb-spark-p2-01-q6-p4", label: "(d)", marks: 4, prompt: "Explain why the campaign should protect privacy and avoid blaming people who are ill.", guidance: "Look for points that illness is not proof of irresponsible behaviour; stigma can discourage testing, treatment and honest discussion; private health information should not be exposed; respectful, accurate language supports trust and effective prevention." },
    ],
  },
];

export default {
  id: "hsb-spark-practice-p2-01",
  paper: 2,
  title: "SPARK Practice Paper 2 · Set 1",
  duration: 120,
  totalMarks: 90,
  allQuestions: true,
  instructions: "Answer all six questions. Use the supplied data and answer every part.",
  sectionNames: ["", "Section A", "Section A", "Section A", "Section A", "Section B", "Section B"],
  source: { gradingVerified: false, answerKeyAuthored: true, authoredSchemeId: HSB_SIMULATION_P2_AUTHORED_SCHEME_ID, sourceType: "spark-original-simulation", reviewNotes: "Original SPARK-authored written-response paper and mark-by-mark teaching key. Guidance is shown after submission; no automated score is published until V2 rubrics are calibrated." },
  questions: questions.map(question => ({
    ...question,
    parts: question.parts.map(part => ({
      ...part,
      authoredMarkingCriteria: (HSB_SIMULATION_P2_MARKING_CRITERIA[part.id.replace("hsb-spark-p2-01-", "")] || []).map(description => ({
        marks: 1, description, authoredBySpark: true, sourceSchemeVerified: false,
      })),
    })),
  })),
};
