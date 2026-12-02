// Digital transcription of the supplied January 2017 Paper 2.
// SPARK-authored answer guidance is used because no official CXC marking scheme was supplied.
const sourceId = "bio-2017-jan-p2";
const figure = (name, alt) => ({ src: `biology/historical/2017-jan-p2/${name}`, alt });

const questions = [
  {
    id: `${sourceId}-q01`, number: 1, group: 1, title: "Enzyme activity and plant nutrition",
    prompt: "Answer all parts about Enzyme X, protein digestion and nitrogen-fixing bacteria in peanut plants.",
    parts: [
      { id: `${sourceId}-q01-a-i`, label: "(a)(i)", prompt: "Plot the data in Table 1 on the graph grid.", marks: 4, table: { caption: "Rate of reaction of Enzyme X at different temperatures", columns: ["Temperature (°C)", "0", "5", "15", "25", "30", "40", "50"], rows: [["Rate of reaction (mg product per min)", "0", "3", "9", "15", "24", "8", "0"]] }, figures: [figure("q01-enzyme-graph-grid.jpg", "Blank graph grid from the historical paper for plotting enzyme activity.")], drawing: true, background: { src: "biology/historical/2017-jan-p2/q01-enzyme-graph-grid.jpg", alt: "Blank graph grid for temperature and enzyme reaction rate", width: 675, height: 485 }, drawingLabel: "Plot the enzyme reaction data", drawingInstructions: "Label temperature (°C) on the horizontal axis and reaction rate (mg product per min) on the vertical axis. Choose even scales, plot all seven points and draw a smooth curve.", guidance: "Award suitable labelled axes and scales (1); accurate plotting of the seven values (2); and a suitable smooth curve (1). Points: (0,0), (5,3), (15,9), (25,15), (30,24), (40,8), (50,0)." },
      { id: `${sourceId}-q01-a-ii`, label: "(a)(ii)", prompt: "Use the graph to identify the optimum temperature for Enzyme X.", marks: 1, guidance: "30 °C, the temperature at which the reaction rate is highest." },
      { id: `${sourceId}-q01-a-iii-a`, label: "(a)(iii) 5–30 °C", prompt: "Account for the shape of the graph between 5 °C and 30 °C.", marks: 2, guidance: "Increasing temperature gives enzyme and substrate molecules more kinetic energy (1), increasing successful collisions and enzyme-substrate complexes so reaction rate rises (1)." },
      { id: `${sourceId}-q01-a-iii-b`, label: "(a)(iii) Above 40 °C", prompt: "Account for the shape of the graph above 40 °C.", marks: 2, guidance: "High temperature denatures the enzyme (1); its active site changes shape so substrate no longer fits and the rate falls sharply (1)." },
      { id: `${sourceId}-q01-a-iv`, label: "(a)(iv)", prompt: "State ONE precaution the students should take during the experiment.", marks: 1, guidance: "Keep pH, enzyme/substrate concentration and volume constant; use a water bath to control temperature; use equal reaction times; or repeat readings and calculate a mean. One valid precaution." },
      { id: `${sourceId}-q01-b-i`, label: "(b)(i)", prompt: "Name TWO enzymes that break down protein.", marks: 2, guidance: "Any two: pepsin, trypsin, chymotrypsin, peptidase/erepsin. One each." },
      { id: `${sourceId}-q01-b-ii`, label: "(b)(ii)", prompt: "Name TWO parts of the human alimentary canal where protein-digesting enzymes are found.", marks: 2, guidance: "Any two suitable sites: stomach, duodenum/small intestine, pancreas (if the student identifies the source of enzymes); one each." },
      { id: `${sourceId}-q01-b-iii`, label: "(b)(iii)", prompt: "Suggest TWO reasons different protein-digesting enzymes are located in two parts of the alimentary canal.", marks: 2, guidance: "Any two: different enzymes work best at different pH values; protein digestion is completed in stages; enzymes are secreted where substrate is available; acidic stomach conditions and alkaline small-intestine conditions require different enzymes. One each." },
      { id: `${sourceId}-q01-c-i`, label: "(c)(i)", prompt: "Peanuts have nitrogen-fixing bacteria in root nodules. Identify the relationship between the plant and the bacteria.", marks: 1, guidance: "Mutualism or mutualistic symbiosis." },
      { id: `${sourceId}-q01-c-ii`, label: "(c)(ii)", prompt: "Explain your answer to (c)(i).", marks: 3, guidance: "Bacteria fix atmospheric nitrogen into usable nitrogen compounds for the plant (1); the plant provides carbohydrates/food (1); and a suitable habitat in its root nodules (1). Both benefit." },
      { id: `${sourceId}-q01-c-iii`, label: "(c)(iii)", prompt: "Describe a suitable procedure for testing peanuts for protein.", marks: 3, guidance: "Crush a small peanut sample with water and filter/make an extract (1); add Biuret reagent, or sodium hydroxide followed by copper sulfate (1); a lilac/purple/violet colour indicates protein (1)." },
      { id: `${sourceId}-q01-c-iv`, label: "(c)(iv)", prompt: "Suggest TWO reasons plants need protein.", marks: 2, guidance: "Any two, one each: growth and tissue formation; making enzymes; repair and replacement of cells; formation of cell structures and other proteins." },
    ],
  },
  {
    id: `${sourceId}-q02`, number: 2, group: 2, title: "Cell structure and osmosis",
    prompt: "Answer all parts about plant, animal and prokaryotic cells in different solutions.",
    parts: [
      { id: `${sourceId}-q02-a-i`, label: "(a)(i)", prompt: "State THREE differences between a plant cell and an animal cell.", marks: 3, guidance: "Any three paired differences, one each: plant cells have a cellulose cell wall and animal cells do not; plant cells may contain chloroplasts and animal cells do not; plant cells have a large permanent vacuole while animal cells have small temporary vacuoles or none; plant cells often have a regular shape while animal cells are more irregular." },
      { id: `${sourceId}-q02-a-ii`, label: "(a)(ii)", prompt: "State TWO differences between a prokaryotic cell and a eukaryotic cell.", marks: 2, guidance: "Any two paired differences: prokaryotes lack a membrane-bound nucleus, eukaryotes have one; prokaryotes lack membrane-bound organelles; prokaryotic DNA is circular and free in cytoplasm, eukaryotic chromosomes are linear and nuclear; prokaryotes are generally smaller. One each." },
      { id: `${sourceId}-q02-b-i`, label: "(b)(i)", prompt: "State the function of the cell wall.", marks: 1, guidance: "Supports and protects the cell, maintains shape, or prevents it bursting when water enters." },
      { id: `${sourceId}-q02-b-ii`, label: "(b)(ii)", prompt: "State the function of the cell membrane.", marks: 1, guidance: "Controls movement of substances into and out of the cell; it is selectively permeable." },
      { id: `${sourceId}-q02-c-i`, label: "(c)(i)", prompt: "Explain what happens to an animal cell placed in concentrated sucrose solution.", marks: 2, guidance: "Water moves out of the cell by osmosis (1) because the solution has lower water potential; the cell shrinks/becomes crenated (1)." },
      { id: `${sourceId}-q02-c-ii`, label: "(c)(ii)", prompt: "Explain what happens to an animal cell placed in distilled water.", marks: 2, guidance: "Water enters the cell by osmosis from the higher water potential outside (1); it swells and may burst because it has no cell wall (1)." },
      { id: `${sourceId}-q02-c-iii`, label: "(c)(iii)", prompt: "Describe how the results differ for a plant cell in concentrated sucrose solution and in distilled water.", marks: 4, table: { caption: "Plant-cell responses to solutions", columns: ["Solution", "What happens to the plant cell"], rows: [["Concentrated sucrose", ""], ["Distilled water", ""]] }, guidance: "Concentrated sucrose: water leaves by osmosis and the cell becomes plasmolysed; membrane/cytoplasm pulls away from the wall (2). Distilled water: water enters and the cell becomes turgid; the rigid cell wall prevents bursting (2)." },
    ],
  },
  {
    id: `${sourceId}-q03`, number: 3, group: 3, title: "Blood clotting and haemophilia",
    prompt: "Figure 1 shows blood components, and Figure 2 shows steps in blood clotting.",
    parts: [
      { id: `${sourceId}-q03-a-i`, label: "(a)(i)", prompt: "Identify blood components A, B and C in Figure 1.", marks: 3, figures: [figure("q03-blood-components.jpg", "Blood components labelled A, B and C; platelets, a white blood cell and red blood cells are shown.")], guidance: "A—platelets; B—white blood cell/leucocyte; C—red blood cell/erythrocyte. One each." },
      { id: `${sourceId}-q03-a-ii`, label: "(a)(ii)", prompt: "Name the component of blood responsible for clotting.", marks: 1, guidance: "Platelets (thrombocytes)." },
      { id: `${sourceId}-q03-b`, label: "(b)", prompt: "Complete the flow diagram by filling in D, E and F.", marks: 3, figures: [figure("q03-clotting-flowchart.jpg", "Blood clotting flow chart with missing entries D, E and F.")], table: { caption: "Steps in blood clotting", columns: ["Label", "Missing term"], rows: [["D", ""], ["E", ""], ["F", ""]] }, guidance: "D—damaged tissue/platelets release clotting factors (accept thromboplastin); E—thrombin; F—fibrin. One each." },
      { id: `${sourceId}-q03-c-i`, label: "(c)(i)", prompt: "Complete the genetics diagram for a normal-clotting male and a normal-clotting female whose genotype is XᴴXʰ.", marks: 3, table: { caption: "Inheritance of haemophilia", columns: ["Parent or offspring", "Genotype"], rows: [["Father", ""], ["Mother", "XᴴXʰ"], ["Daughter 1", ""], ["Daughter 2", ""], ["Son 1", ""], ["Son 2", ""]] }, guidance: "Father XᴴY (1); gametes Xᴴ and Y crossed with mother's Xᴴ and Xʰ (1); offspring XᴴXᴴ, XᴴXʰ, XᴴY and XʰY (1)." },
      { id: `${sourceId}-q03-c-ii`, label: "(c)(ii)", prompt: "State the probability of the couple having a child with haemophilia.", marks: 1, guidance: "25% or one quarter of all children." },
      { id: `${sourceId}-q03-c-iii`, label: "(c)(iii)", prompt: "What is the likely sex of the child with haemophilia? Give ONE reason.", marks: 3, guidance: "Male (1), because the affected genotype XʰY occurs in a son who inherits Xʰ from the carrier mother and Y from the father (2). Daughters receive the father's normal Xᴴ and are not affected." },
      { id: `${sourceId}-q03-d`, label: "(d)", prompt: "Suggest ONE reason people with haemophilia may be more susceptible to infectious disease.", marks: 1, guidance: "Accept a reason linked to treatment/medical exposure, such as infection risk from repeated blood-product transfusions if products are contaminated or unscreened. Do not imply haemophilia itself directly weakens immunity." },
    ],
  },
  {
    id: `${sourceId}-q04`, number: 4, group: 4, title: "Oxygen transport and the effects of smoking",
    prompt: "Answer all parts about how oxygen reaches human blood and cells, and how smoking affects oxygen supply.",
    parts: [
      { id: `${sourceId}-q04-a`, label: "(a)", prompt: "Describe how oxygen in the atmosphere becomes available to human blood for delivery to cells, and explain how this differs from the way plant cells obtain oxygen for respiration.", marks: 9, guidance: "Human pathway: ventilation brings air to alveoli (1); alveoli have a large surface, thin moist walls and good blood supply (up to 2); oxygen diffuses down its concentration gradient into capillary blood (1); binds to haemoglobin in red cells (1); is carried through pulmonary veins/left heart/aorta and systemic circulation (1); dissociates and diffuses into tissue cells (1). Plants: oxygen diffuses through stomata/lenticels into intercellular spaces and directly into cells (1); plants have no lungs or blood transport system for oxygen (1). Award scientifically accurate equivalents." },
      { id: `${sourceId}-q04-b`, label: "(b)", prompt: "Suggest SIX reasons people who smoke heavily have less oxygen available to their cells for respiration.", marks: 6, guidance: "Any six, one each: carbon monoxide binds haemoglobin, reducing oxygen transport; tar damages cilia so mucus accumulates; airways narrow/inflame; alveoli are damaged and surface area falls; elastic recoil/lung ventilation is reduced; mucus blocks airways; lung cancer or chronic bronchitis impairs gas exchange; reduced oxygen diffuses into blood; blood vessels constrict or circulation is impaired." },
    ],
  },
  {
    id: `${sourceId}-q05`, number: 5, group: 5, title: "The heart, immunity and antiserum",
    prompt: "Answer all parts about blood flow through the heart and immune defence.",
    parts: [
      { id: `${sourceId}-q05-a-i`, label: "(a)(i)", prompt: "Describe the pathway oxygenated blood takes from the lungs, through the heart, and out to the rest of the body.", marks: 4, guidance: "Pulmonary veins carry blood from lungs to left atrium (1); it passes through the bicuspid/mitral valve to left ventricle (1); the ventricle contracts and blood passes through the aortic semilunar valve into the aorta (1); aorta distributes it to the body (1)." },
      { id: `${sourceId}-q05-a-ii`, label: "(a)(ii)", prompt: "Identify TWO physiological diseases that affect the circulatory system.", marks: 2, guidance: "Any two: hypertension, atherosclerosis, coronary heart disease, heart attack, stroke, varicose veins or anaemia. One each." },
      { id: `${sourceId}-q05-b`, label: "(b)", prompt: "Chemotherapy can destroy healthy as well as cancerous cells. Explain why a person receiving chemotherapy may have decreased natural immunity.", marks: 4, guidance: "Chemotherapy may destroy rapidly dividing white blood cells/lymphocytes (1); fewer phagocytes and lymphocytes are available to engulf pathogens or make antibodies (1); antibody production and immune responses fall (1); the person becomes more vulnerable to infection (1)." },
      { id: `${sourceId}-q05-c`, label: "(c)", prompt: "Peter has not had a tetanus vaccine and has a puncture wound. Suggest why he receives an antiserum injection instead of a vaccine.", marks: 5, guidance: "Antiserum contains ready-made antibodies against tetanus toxin (1); these act immediately (1), important because infection may already be present and a vaccine takes time to stimulate antibody production (1). Antiserum gives passive, short-lived protection (1), while a vaccine produces active immunity and memory cells later (1)." },
    ],
  },
  {
    id: `${sourceId}-q06`, number: 6, group: 6, title: "Genetic engineering and insulin production",
    prompt: "Answer all parts about producing human insulin with bacteria and improving crop plants.",
    parts: [
      { id: `${sourceId}-q06-a`, label: "(a)", prompt: "Describe how genetic engineering is used to produce human insulin using E. coli bacteria.", marks: 6, guidance: "Identify/isolate the human insulin gene (1); remove a bacterial plasmid and cut it with a restriction enzyme (1); cut the human gene with the same enzyme to form matching ends (1); join the gene into the plasmid using DNA ligase (1); insert recombinant plasmid into E. coli and grow bacteria in fermenters (1); harvest and purify the insulin produced (1)." },
      { id: `${sourceId}-q06-b-i`, label: "(b)(i)", prompt: "Discuss THREE differences between genetic engineering and artificial selection used by farmers to improve crop varieties.", marks: 6, table: { caption: "Genetic engineering and artificial selection", columns: ["Feature", "Genetic engineering", "Artificial selection"], rows: [["How traits are introduced", "", ""], ["Organisms used", "", ""], ["Time or precision", "", ""]] }, guidance: "Three paired differences, two marks each: genetic engineering directly transfers/modifies a chosen gene, while artificial selection chooses parents with desired traits; genetic engineering can transfer genes across species, while selection uses existing variation within a breeding population; genetic engineering can produce a trait more directly/in fewer generations, while artificial selection takes many generations and combines many genes. Credit equivalent accurate contrasts." },
      { id: `${sourceId}-q06-b-ii`, label: "(b)(ii)", prompt: "Suggest THREE advantages of using genetic engineering to produce insulin.", marks: 3, guidance: "Any three, one each: produces large reliable quantities; human insulin is identical to natural human insulin and causes fewer allergic reactions than animal insulin; reduces dependence on slaughtering animals; consistent purity; can be produced year-round at scale." },
    ],
  },
];

export const BIOLOGY_2017_JAN_P2_DIGITIZATION = Object.freeze({
  id: sourceId, subjectId: "biology", paper: 2, year: 2017, sitting: "JAN",
  title: "January 2017 · Paper 2", duration: 150, totalMarks: 100, allQuestions: true,
  status: "digitized-internal-review-complete",
  source: {
    filename: "CSEC Biology P2 2017 JAN.pdf", sourcePages: [4, 20],
    answerKeySource: "SPARK-authored grading guidance; no official CXC marking scheme supplied",
    notes: "Historical questions and the table/response prompts are digitized as text; the graph grid, blood-components illustration and clotting flow chart are cropped from the supplied scan. Printed question totals are preserved: 25 marks for Question 1 and 15 marks for Questions 2–6.",
    reviewNotes: [],
  },
  questions,
  digitization: { completeThroughQuestion: 6, requiredQuestions: 6, reviewedFigures: [1, 2] },
});
