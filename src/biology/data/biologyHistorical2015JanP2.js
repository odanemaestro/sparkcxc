// Digital transcription of the supplied January 2015 Paper 2.
// SPARK-authored answer guidance is used because no official CXC marking scheme was supplied.
const sourceId = "bio-2015-jan-p2";
const figure = (name, alt) => ({ src: `biology/historical/2015-jan-p2/${name}`, alt });

const questions = [
  {
    id: `${sourceId}-q01`, number: 1, group: 1, title: "Plant reproduction and germination",
    prompt: "Answer all parts about reproduction in flowering plants and seedling growth.",
    parts: [
      { id: `${sourceId}-q01-a-i`, label: "(a)(i)", prompt: "Identify the type of reproduction carried out by each plant organ in Figure 1.", marks: 2, figures: [figure("q01-plant-organs.jpg", "A potato tuber with buds and a flower showing anther and ovary.")], guidance: "A (potato with buds)—asexual/vegetative reproduction; B (flower)—sexual reproduction. One each." },
      { id: `${sourceId}-q01-a-ii`, label: "(a)(ii)", prompt: "Outline the sequence of events from pollination to formation of a seed and fruit in the flower shown in Figure 1B.", marks: 3, guidance: "Pollen lands on the stigma and germinates (1); pollen tube grows down the style to an ovule and a male nucleus fuses with the egg nucleus (fertilization) (1); the fertilized ovule develops into a seed and the ovary develops into a fruit (1)." },
      { id: `${sourceId}-q01-b`, label: "(b)", prompt: "Describe TWO differences between the outcomes of cell division by mitosis and by meiosis in a flowering plant.", marks: 4, table: { caption: "Mitosis and meiosis", columns: ["Feature", "Mitosis", "Meiosis"], rows: [["Number and chromosome content of cells", "", ""], ["Genetic similarity", "", ""]] }, guidance: "Two paired differences, two marks each: mitosis produces two diploid cells with the same chromosome number while meiosis produces four haploid cells with half the number; mitosis produces genetically identical cells while meiosis produces genetically varied cells. Credit correct equivalent contrasts." },
      { id: `${sourceId}-q01-c`, label: "(c)", prompt: "Blue-flowered plants crossed with one another produce about 74 blue-flowered and 26 white-flowered offspring. Deduce the parents' genotypes and explain using a genetic diagram.", marks: 3, table: { caption: "Inheritance of flower colour", columns: ["Stage", "Answer"], rows: [["Alleles", ""], ["Parents", ""], ["Offspring genotypes", ""], ["Expected ratio", ""]] }, guidance: "Blue is dominant and white recessive (1); each blue parent is heterozygous (Bb × Bb) (1); the cross predicts a 3 blue:1 white ratio, matching approximately 74:26 (1)." },
      { id: `${sourceId}-q01-d-i`, label: "(d)(i)", prompt: "Measure the radicle length of the seedling on EACH day in Figure 2 and record the measurements in Table 1.", marks: 1, figures: [figure("q01-seedling-growth.jpg", "Eight stages of seedling growth with radicles shown below the soil line and a table for recording measurements.")], table: { caption: "Radicle length after germination", columns: ["Day", "Radicle length (cm)"], rows: [["1", ""], ["2", ""], ["3", ""], ["4", ""], ["5", ""], ["6", ""], ["7", ""], ["8", ""]] }, guidance: "Award for recording sensible measurements for the eight radicles in Figure 2 in increasing order overall. The paper provides a one-mark total; accept small measurement differences caused by display scaling." },
      { id: `${sourceId}-q01-d-ii`, label: "(d)(ii)", prompt: "Plot the data in Table 1 on the graph grid. Put days on the horizontal axis.", marks: 4, figures: [figure("q01-radicle-graph-grid.jpg", "Blank graph grid from the paper for plotting seedling radicle length over eight days.")], drawing: true, background: { src: "biology/historical/2015-jan-p2/q01-radicle-graph-grid.jpg", alt: "Blank grid for plotting radicle growth", width: 780, height: 540 }, drawingLabel: "Plot radicle length over eight days", drawingInstructions: "Put day after germination on the horizontal axis, label the vertical axis radicle length (cm), select an even scale, plot your eight measurements and draw a suitable line or curve.", guidance: "Award labelled axes and a suitable scale (1); accurate plotting of the eight measured values (2); and a suitable line/curve showing overall growth (1)." },
      { id: `${sourceId}-q01-d-iii`, label: "(d)(iii)", prompt: "State TWO factors other than water needed for the germination of the seeds.", marks: 2, guidance: "Oxygen and a suitable temperature/warmth. One each." },
      { id: `${sourceId}-q01-d-iv`, label: "(d)(iv)", prompt: "Describe an investigation to test the hypothesis that water is needed for seed germination.", marks: 4, guidance: "Place equal numbers of similar viable seeds on moist cotton wool/filter paper in one container and on dry material in a second (1); keep temperature, light, seed type and oxygen access the same (1); add water only to the first setup (1); compare/count germination after the same period and repeat for reliability (1)." },
      { id: `${sourceId}-q01-e`, label: "(e)", prompt: "Suggest why cotyledons become smaller as the primary leaves increase in size.", marks: 2, guidance: "Stored food in the cotyledons is mobilized and used for respiration and growth (1); the growing seedling uses these reserves until the primary leaves can photosynthesize and make food (1)." },
    ],
  },
  {
    id: `${sourceId}-q02`, number: 2, group: 2, title: "Protein digestion and nitrogen cycling",
    prompt: "Figure 3 shows the human alimentary canal.",
    parts: [
      { id: `${sourceId}-q02-a-i`, label: "(a)(i)", prompt: "Identify structures I, II, III, IV and V in Figure 3.", marks: 5, figures: [figure("q02-alimentary-canal.jpg", "Human alimentary canal diagram labelled I–V.")], guidance: "I—liver; II—stomach; III—pancreas; IV—large intestine/colon; V—small intestine/ileum. One each." },
      { id: `${sourceId}-q02-a-ii`, label: "(a)(ii)", prompt: "Mark TWO places on Figure 3 where protein digestion takes place.", marks: 2, guidance: "Stomach and small intestine/duodenum. One each." },
      { id: `${sourceId}-q02-a-iii`, label: "(a)(iii)", prompt: "Suggest TWO reasons these locations are suitable for protein digestion.", marks: 2, guidance: "Any two: protein-digesting enzymes are secreted there; stomach has acidic pH suited to pepsin; small intestine has alkaline conditions suited to trypsin/peptidases; food is mixed with digestive juices. One each." },
      { id: `${sourceId}-q02-a-iv`, label: "(a)(iv)", prompt: "Give TWO reasons living organisms need protein.", marks: 2, guidance: "Any two: growth and tissue repair; making enzymes, antibodies or hormones; building cell structures; producing muscle and other body proteins. One each." },
      { id: `${sourceId}-q02-b-i`, label: "(b)(i)", prompt: "Describe ONE route by which nitrogen excreted as urea becomes available to plants.", marks: 2, guidance: "Urea is decomposed by soil bacteria (1), producing ammonium compounds that nitrifying bacteria convert to nitrates, which roots absorb (1). Accept equivalent nitrogen-cycle descriptions." },
      { id: `${sourceId}-q02-b-ii`, label: "(b)(ii)", prompt: "Suggest TWO signs of nitrogen deficiency in plants.", marks: 2, guidance: "Any two, one each: stunted growth; yellowing/chlorosis of older leaves; poor protein formation; reduced yield; premature leaf loss." },
    ],
  },
  {
    id: `${sourceId}-q03`, number: 3, group: 3, title: "Disease, immunity and prevention",
    prompt: "Figure 4 is a concept map about diseases.",
    parts: [
      { id: `${sourceId}-q03-a`, label: "(a)", prompt: "Complete the concept map using terms from the supplied list: Active, Artificial, Hereditary, Damaged organs, Natural, Microorganisms, Pathogenic.", marks: 5, figures: [figure("q03-disease-concept-map.jpg", "Disease concept map with five blank spaces and the supplied word list.")], table: { caption: "Disease concept map", columns: ["Space", "Term"], rows: [["1", ""], ["2", ""], ["3", ""], ["4", ""], ["5", ""]] }, guidance: "1—pathogenic; 2—hereditary; 3—microorganisms; 4—damaged organs; 5—active. One each." },
      { id: `${sourceId}-q03-b`, label: "(b)", prompt: "Suggest THREE ways physiological diseases may be managed.", marks: 3, guidance: "Any three, one each: medication; surgery; diet or exercise changes; physiotherapy; regular monitoring; avoiding risk factors; counseling/support." },
      { id: `${sourceId}-q03-c-i`, label: "(c)(i)", prompt: "For which category of disease would gene therapy be appropriate?", marks: 1, guidance: "Hereditary/genetic diseases." },
      { id: `${sourceId}-q03-c-ii`, label: "(c)(ii)", prompt: "Suggest TWO uses of genetic engineering, other than gene therapy, in the prevention or treatment of diseases.", marks: 2, guidance: "Any two: produce human insulin; manufacture vaccines; produce clotting factors or other therapeutic proteins; produce diagnostic tests/antibodies. One each." },
      { id: `${sourceId}-q03-d-i`, label: "(d)(i)", prompt: "Name TWO diseases transmitted by a named insect vector.", marks: 2, table: { caption: "Vector-borne diseases", columns: ["Insect vector", "Disease"], rows: [["Mosquito", ""], ["Mosquito or tsetse fly", ""]] }, guidance: "Any two valid vector-disease pairs: mosquito—malaria, dengue, chikungunya, Zika or yellow fever; tsetse fly—sleeping sickness; flea—plague. One each." },
      { id: `${sourceId}-q03-d-ii`, label: "(d)(ii)", prompt: "Suggest TWO measures to control the population of the insect vector named in (d)(i).", marks: 2, guidance: "Any two, one each: remove standing water; use insecticide/larvicide or biological control; use bed nets/screens; drain or cover water containers; clear breeding sites; community spraying where appropriate." },
    ],
  },
  {
    id: `${sourceId}-q04`, number: 4, group: 4, title: "Leaf structure and adaptations to dry conditions",
    prompt: "Figure 5 shows the internal structures of leaves from plants A and B growing in different environments.",
    parts: [
      { id: `${sourceId}-q04-a`, label: "(a)", prompt: "Identify structures P, Q and R and state the role of EACH in photosynthesis.", marks: 6, figures: [figure("q04-leaf-sections.jpg", "Leaf cross-sections from plants A and B, with structures P, Q and R marked in plant A.")], guidance: "P—palisade mesophyll, contains many chloroplasts and absorbs light for photosynthesis (2); Q—xylem, transports water/mineral salts to photosynthetic cells (2); R—phloem, transports sugars made in photosynthesis away from the leaf (2). Accept vascular bundle tissue where the role is clear." },
      { id: `${sourceId}-q04-b`, label: "(b)", prompt: "Describe ONE difference in the cuticles and ONE difference in the lower epidermis of the two plants, and explain why each difference matters.", marks: 4, guidance: "Plant B has a thicker/waxier cuticle than Plant A (1), reducing water loss by evaporation (1). Plant B has sunken stomata/epidermal hairs compared with the ordinary lower epidermis of Plant A (1), trapping humid air and reducing transpiration (1)." },
      { id: `${sourceId}-q04-c`, label: "(c)", prompt: "Suggest the environments where plants A and B grow and THREE further adaptations expected in Plant B.", marks: 5, table: { caption: "Leaf adaptations", columns: ["Plant", "Environment or adaptations"], rows: [["Plant A", ""], ["Plant B", ""], ["Plant B adaptation 1", ""], ["Plant B adaptation 2", ""], ["Plant B adaptation 3", ""]] }, guidance: "Plant A—moist/mesic environment (1); Plant B—dry/arid/desert environment (1). Any three further xerophytic adaptations, one each: reduced/small leaves or spines; succulent water-storage tissues; extensive roots; thick stem/cuticle; stomata close during day or open at night; fewer stomata; leaf rolling." },
    ],
  },
  {
    id: `${sourceId}-q05`, number: 5, group: 5, title: "Skin, thermoregulation and homeostasis",
    prompt: "Answer all parts about skin structure and temperature regulation in the desert.",
    parts: [
      { id: `${sourceId}-q05-a`, label: "(a)", prompt: "Draw a clearly labelled diagram showing the internal structure of human skin.", marks: 5, drawing: true, drawingLabel: "Draw and label a section through human skin", drawingInstructions: "Show epidermis, dermis, subcutaneous fat, hair and follicle, sweat gland and duct, blood vessels, and an erector muscle. Use clear label lines.", guidance: "Award up to five for a recognisable skin section and accurate labels, including epidermis, dermis, hair/follicle, sweat gland/duct, blood vessel, and subcutaneous fat or erector muscle." },
      { id: `${sourceId}-q05-b-i`, label: "(b)(i)", prompt: "Explain how the biologist's skin maintained a relatively normal body temperature during a hot day and a cold night in the Sahara. State the name for maintaining a constant body temperature.", marks: 7, guidance: "The process is thermoregulation (1). Hot day: skin blood vessels dilate, increasing heat loss (1); sweat glands produce sweat and evaporation cools the body (1); hairs lie flat so less insulating air is trapped (1). Cold night: blood vessels constrict to reduce heat loss (1); sweating decreases (1); hairs may rise to trap insulating air (1)." },
      { id: `${sourceId}-q05-b-ii`, label: "(b)(ii)", prompt: "Suggest TWO daytime behaviours and ONE night-time behaviour that would help regulate body temperature in the desert.", marks: 3, guidance: "Day: wear light/loose clothing; seek shade; reduce strenuous activity; drink water; avoid direct midday sun. Night: wear warm layers/use a shelter or blanket. Award any three matching day/night context." },
    ],
  },
  {
    id: `${sourceId}-q06`, number: 6, group: 6, title: "Habitats, plant competition and mangrove ecosystems",
    prompt: "Answer all parts about habitats, tomato growth and the effects of human activity on oysters.",
    parts: [
      { id: `${sourceId}-q06-a-i`, label: "(a)(i)", prompt: "Complete the table by matching each organism with its natural habitat.", marks: 4, table: { caption: "Organisms and natural habitats", columns: ["Organism", "Natural habitat"], rows: [["Cactus", ""], ["Mora", "Forest"], ["King fish", ""], ["Pond organism of your choice", "Pond"], ["Red mangrove", ""]] }, guidance: "Cactus—desert/dry land; mora—forest; kingfish—sea/ocean; any suitable pond organism such as frog, freshwater fish, water lily or tadpole; red mangrove—mangrove swamp/coastal wetland. One mark per correct match." },
      { id: `${sourceId}-q06-a-ii`, label: "(a)(ii)", prompt: "Describe briefly a technique for sampling organisms in a pond.", marks: 2, guidance: "Use a pond net/transect or quadrat at fixed positions (1); collect/count and identify organisms consistently, repeat at several locations and record the results (1)." },
      { id: `${sourceId}-q06-b`, label: "(b)", prompt: "Tomato plants spaced 10 cm apart yield less than the same variety spaced 30 cm apart. Explain THREE factors that may have caused the lower yield in the closer plot.", marks: 6, guidance: "Any three explained factors, two marks each: competition for light causes shading and less photosynthesis; competition for water; competition for mineral nutrients; competition for space/root growth; closer spacing increases spread of pests/disease; poor airflow can increase fungal disease. Link each factor to smaller, fewer or less healthy fruit." },
      { id: `${sourceId}-q06-c`, label: "(c)", prompt: "Suggest THREE ways human activity could harm an oyster population in a mangrove swamp.", marks: 3, guidance: "Any three, one each: overharvesting; mangrove clearing/coastal development; sewage or chemical pollution; oil spills; sediment runoff that smothers oysters; destructive fishing; climate-related habitat damage." },
    ],
  },
];

export const BIOLOGY_2015_JAN_P2_DIGITIZATION = Object.freeze({
  id: sourceId, subjectId: "biology", paper: 2, year: 2015, sitting: "JAN",
  title: "January 2015 · Paper 2", duration: 150, totalMarks: 100, allQuestions: true,
  status: "digitized-internal-review-complete",
  source: {
    filename: "CSEC Biology P2 2015 JAN.pdf", sourcePages: [3, 18],
    answerKeySource: "SPARK-authored grading guidance; no official CXC marking scheme was supplied",
    notes: "Historical question wording, measured-response tables and concept-map terms are digitized as text. Figures are cropped from the supplied scan. Student-created diagrams and the radicle-growth graph use the response workspace. The habitat table's blank pond-organism row accepts any valid pond example.",
    reviewNotes: [],
  },
  questions,
  digitization: { completeThroughQuestion: 6, requiredQuestions: 6, reviewedFigures: [1, 2, 3, 4, 5] },
});
