import { HSB_ADDITIONAL_LESSONS } from "../../humanSocialBiology/data/hsbAdditionalLessons";
import { HSB_TOPICS } from "../../humanSocialBiology/data/hsbCourse";

export const BIOLOGY_ID = "biology";
export const BIOLOGY_SYLLABUS = "https://www.cxc.org/wp-content/uploads/2018/11/CSEC-BIOLOGY-SYLLABUS-Amended-2017.pdf";

export const BIOLOGY_UNITS = [
  ["living-world", "Living Organisms in the Environment"],
  ["life-processes", "Life Processes and Disease"],
  ["continuity", "Continuity and Variation"],
];

// Short, plain-language lessons follow the amended CSEC Biology syllabus.
// The retrieval checks and examples are written for Caribbean learners.
const lessons = [
  ["living-world","living-things","What makes something living?","A1.1",
    "Living things share a group of processes. A single feature, such as movement, is not enough to decide whether something is alive.",
    [["The life processes","Living organisms obtain nutrients, respire to release energy, remove wastes, respond to changes, move, grow and reproduce. Remember them as MRS GREN: movement, respiration, sensitivity, growth, reproduction, excretion and nutrition."],["Use more than one clue","A plant may not walk from place to place, but it moves by growing towards light. A seed may look inactive, yet it can respire and grow when conditions are suitable. A flame moves and grows, but it does not reproduce biologically or carry out the other life processes."],["Caribbean examples","A mangrove seedling grows, responds to light and water, and makes new plants. A hummingbird feeds, respires, responds to its surroundings and reproduces. Both are living, although their ways of moving are different."]],
    ["A student says a parked car is alive because it moves and uses fuel. What is missing from that argument?","Movement alone does not establish life. A car does not carry out the full set of life processes, such as biological growth, reproduction and sensitivity."],
    ["Name two life processes that a growing seed carries out.","Respiration and growth. The seed releases energy from its stored food as the first root and shoot grow."]],
  ["living-world","classification","Classification and the five kingdoms","A1.2",
    "Classification groups organisms so that similarities and differences are easier to study. Scientists use evidence from cell structure, nutrition and reproduction.",
    [["From kingdom to species","A common order is kingdom, phylum, class, order, family, genus and species. The groups become smaller and more specific as you move down. A species is a group of organisms that can reproduce with one another and produce fertile offspring."],["Five kingdoms","Animals are multicellular and feed on other organisms. Plants photosynthesise. Fungi absorb nutrients and often have hyphae. Protoctists are mostly single-celled organisms with a nucleus. Prokaryotes, including bacteria, have no membrane-bound nucleus."],["Identification keys","A dichotomous key gives two contrasting choices at each step. Look carefully at the stated feature, choose the option that fits, and follow its instruction. Do not guess from an organism's name or habitat."]],
    ["A key asks whether a leaf has parallel or branching veins. What should you do?","Inspect the veins, choose the matching description and follow the next step indicated by the key."],
    ["What is the most specific level in the usual classification sequence?","Species."]],
  ["living-world","habitats-ecosystems","Habitats, ecosystems and niches","A2.2–2.3",
    "An organism's surroundings include living things and physical conditions. Ecologists study how these parts affect one another.",
    [["Keep the terms clear","A habitat is where an organism lives. A population is members of one species in an area. A community is all the populations living there. An ecosystem includes that community and its non-living surroundings. A niche is the organism's role and way of life in its ecosystem."],["Biotic and abiotic factors","Predators, food, parasites and competition are biotic factors. Light, temperature, rainfall, salinity, pH and soil are abiotic factors. A change in one factor can affect survival, distribution and population size."],["Caribbean habitats","A mangrove swamp has salty, waterlogged soil, changing tides and nursery areas for young fish. A coral reef needs suitable light, warm water and low sediment. These conditions help explain which organisms live in each habitat."]],
    ["A crab lives among mangrove roots, feeds on detritus and is eaten by fish. Which term describes its role and way of life?","Its niche."],
    ["What two components must be included when describing an ecosystem?","The living community and the non-living environment with which it interacts."]],
  ["living-world","sampling-fieldwork","Sampling organisms in the field","A2.1",
    "Field sampling lets us estimate what is present without counting every organism. A fair method uses a clear question and a repeatable procedure.",
    [["Quadrats","Place quadrats randomly to estimate abundance or percentage cover for organisms that do not move much, such as plants and barnacles. Use several samples, calculate a mean and state the sampled area. Avoid choosing only places where the organisms are easy to see."],["Transects","A line transect records which organisms occur along a line. A belt transect samples a strip beside the line, often using quadrats at regular intervals. These methods show how distribution changes across a gradient such as distance from the high-water mark."],["Mark–release–recapture","For mobile animals, capture a first sample, mark them safely, release them and allow them to mix. Capture a second sample. Estimate population size as first sample × second sample ÷ marked animals recaptured. The estimate depends on marks staying visible, mixing and no major population change."]],
    ["A first catch contains 40 snails. Later, 50 are caught and 10 are marked. Estimate the population.","40 × 50 ÷ 10 = 200 snails. The result is an estimate and depends on the method's assumptions."],
    ["Which sampling tool is suitable for estimating grass cover in a field?","A quadrat, placed at several random positions."]],
  ["living-world","feeding-relationships","Food chains, food webs and energy","A3.1–3.6, A4.1",
    "Feeding relationships show how matter and energy move through a community. Arrows have a specific meaning: they point from the food to the organism that eats it.",
    [["Build a food chain","Green plants and algae are producers. They make organic food by photosynthesis. A herbivore is a primary consumer. A predator that eats it may be a secondary consumer. Decomposers break down dead material and waste."],["Read the arrow","In grass → grasshopper → lizard, the arrow means energy and food pass from the grass to the grasshopper. It does not point towards the organism being eaten. Include a producer and use organism names rather than vague labels when possible."],["Why energy decreases","Organisms use energy for movement, respiration and keeping warm. Not all parts are eaten or digested. Less energy is therefore available at each next feeding level. A food web links several chains and is usually more realistic than a single chain."]],
    ["In a food chain, what should the arrow between a caterpillar and a bird show?","Caterpillar → bird, because food and energy move from the caterpillar to the bird."],
    ["Why is less energy available to a hawk than to the plants at the start of a food chain?","Energy is used in life processes or lost in waste and uneaten material at every transfer."]],
  ["living-world","interactions-symbiosis","Competition, predation and symbiosis","A3.4, A3.7",
    "Organisms interact as they obtain food, shelter, space and mates. These relationships can affect the size and health of populations.",
    [["Competition and predation","Competition occurs when organisms need the same limited resource. Members of one species may compete for mates or territory; different species may compete for food. Predators capture and eat prey, so changes in either population can affect the other."],["Three symbiotic relationships","Mutualism benefits both partners, as in a pollinator and flowering plant. Commensalism benefits one partner without a clear effect on the other. Parasitism benefits a parasite while harming its host. Use evidence about each partner's effect before naming the relationship."],["An island example","Lionfish are invasive predators in parts of the Caribbean. They can eat native reef fish and compete with native predators for food. A careful answer explains the interaction and its likely consequence rather than simply calling the lionfish harmful."]],
    ["A small fish gains shelter among coral branches while the coral is not clearly helped or harmed. Which relationship may this be?","Commensalism, if the evidence supports a benefit to the fish and little effect on the coral."],
    ["In parasitism, which organism benefits and which is harmed?","The parasite benefits; its host is harmed."]],
  ["living-world","cycles-conservation","Nutrient cycles and conservation","A5.1–5.2, A6.1–6.5, A7.1",
    "Matter is recycled through ecosystems, while energy flows through them. Human choices can protect or damage the systems that support Caribbean communities.",
    [["Carbon cycle","Plants take in carbon dioxide during photosynthesis and build carbon compounds. Respiration, decomposition and combustion return carbon dioxide to the atmosphere. Burning fossil fuels adds carbon that had been stored underground."],["Resources and pollution","Forests, reefs, soils and freshwater provide resources and services. Sewage, plastics, oil, sediment and excess nutrients can damage rivers, coasts and reefs. On small islands, pollution and climate change can affect fisheries, tourism, homes and freshwater supplies."],["Conservation that can work","Examples include protecting mangroves and watersheds, reducing single-use plastics, treating sewage, restoring reefs and enforcing sustainable fishing rules. Explain how a proposed action reduces the cause of a problem and how its success could be measured."]],
    ["How does photosynthesis move carbon from the air into living matter?","Plants take in carbon dioxide and use its carbon to make organic compounds such as glucose."],
    ["Give one practical way a Caribbean community can reduce plastic entering a reef.","Install refill stations near the beach. People can reuse bottles, so fewer disposable bottles end up in drains that lead to the sea."]],
  ["life-processes","cells-and-microscopes","Cells, tissues and specialised structures","B1.1–1.5",
    "Cells are the basic units of life. Their structures help them carry out particular jobs, and groups of cells build tissues and organs.",
    [["Plant and animal cells","Both have a cell membrane, cytoplasm, nucleus and mitochondria. Plant cells also have a cellulose cell wall, a large permanent vacuole and, in photosynthetic tissues, chloroplasts. Bacteria have no true nucleus; their genetic material lies in the cytoplasm."],["Structure suits function","Root hair cells have a long extension that increases the area for absorbing water and minerals. Red blood cells carry oxygen and have a shape that supports this job. A palisade cell contains many chloroplasts to absorb light."],["Organisation","Similar cells form a tissue; tissues work together in an organ; organs work together in an organ system. A labelled biological drawing uses clear single lines, no shading, and labels that touch the structure being named."]],
    ["Why do root hair cells have a long projection?","It increases surface area for absorbing water and mineral ions from soil."],
    ["Which structure is present in a typical plant cell but absent in an animal cell?","Any of: cellulose cell wall, chloroplast (in photosynthetic cells) or large permanent vacuole."]],
  ["life-processes","membrane-transport","Diffusion, osmosis and active transport","B1.6–1.7",
    "Substances cross cell membranes in different ways. The direction of movement and whether energy is needed help you tell the processes apart.",
    [["Diffusion","Particles spread from a region of higher concentration to lower concentration, down a concentration gradient. The particles move randomly; there is a net movement until they are more evenly spread. Oxygen diffuses from air sacs into blood in the lungs."],["Osmosis","Water moves through a partially permeable membrane from a more dilute solution (higher water concentration) to a more concentrated solution (lower water concentration). Plant cells become firm when water enters; they become flaccid when water leaves. Use the water gradient and membrane in your explanation."],["Active transport","Cells move substances against a concentration gradient, from lower to higher concentration, using energy from respiration and carrier proteins. Root hair cells can absorb mineral ions from dilute soil when their concentration is higher inside the cell. Explore the shared membrane-transport model below to compare all three processes."]],
    ["A plant cell is placed in a dilute solution. Which way does water move by osmosis?","Into the cell, from the more dilute solution outside to the more concentrated cell sap through the partially permeable membrane."],
    ["Which transport process needs energy to move particles against their concentration gradient?","Active transport."]],
  ["life-processes","food-and-enzymes","Nutrition, food tests and enzymes","B2.1, B2.6–2.11",
    "Food supplies energy and raw materials. Digestion breaks large, insoluble molecules into smaller soluble ones that can be absorbed.",
    [["Nutrients","Carbohydrates provide energy; proteins are needed for growth and repair; lipids store energy and form cell membranes. Vitamins and minerals are needed in small amounts, water is a solvent and fibre supports movement through the gut. A balanced diet depends on age, activity and health."],["Digestive enzymes","Amylase breaks starch into sugars; proteases break proteins into amino acids; lipases break lipids into fatty acids and glycerol. Enzymes work best at a suitable temperature and pH. Very high temperatures change an enzyme's shape so its substrate no longer fits its active site."],["Food tests","Iodine solution tests for starch (blue-black if present); Benedict's solution with heat tests for reducing sugar (green to brick-red); Biuret reagent tests protein (purple); ethanol emulsion tests lipid (milky). Use a small amount, follow safety steps and report the observation before the conclusion."]],
    ["A sample turns iodine blue-black. What does that show?","Starch is present."],
    ["Why does a high temperature stop an enzyme working properly?","The enzyme denatures: its active site changes shape so the substrate no longer fits well."]],
  ["life-processes","photosynthesis-plants","Photosynthesis and plant nutrition","B2.2–2.5",
    "Green plants make glucose using light energy. This process supports most food chains and helps regulate carbon dioxide in the atmosphere.",
    [["The word equation","Carbon dioxide + water → glucose + oxygen, in the presence of light and chlorophyll. Light supplies energy; chlorophyll absorbs it. A balanced equation is 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂."],["What limits the rate?","Light intensity, carbon dioxide concentration and temperature can limit photosynthesis. If one factor is in short supply, adding more of another may have little effect. Very high temperatures damage the enzymes involved."],["Test a leaf for starch","Destarch the plant in darkness, expose part of a leaf to light, then decolourise the leaf in hot ethanol using a water bath. Rinse it and add iodine. Blue-black areas show starch formed. Ethanol is flammable, so never heat it directly over a flame."]],
    ["Why is a plant kept in darkness before a starch test?","To use up stored starch, so starch found afterwards can be linked to the experimental conditions."],
    ["Name the raw materials plants use in photosynthesis.","Carbon dioxide and water."]],
  ["life-processes","respiration-and-gas-exchange","Respiration, breathing and gas exchange","B3.1–3.5",
    "Respiration releases energy inside cells. Breathing moves air, while gas exchange moves oxygen and carbon dioxide across a surface.",
    [["Aerobic and anaerobic","Aerobic respiration uses oxygen: glucose + oxygen → carbon dioxide + water + energy. Anaerobic respiration releases less energy. In human muscles it produces lactic acid; in yeast it produces ethanol and carbon dioxide."],["Ventilation is not respiration","Breathing or ventilation moves air into and out of the lungs. Gas exchange occurs across thin, moist alveolar walls: oxygen enters the blood and carbon dioxide leaves it. Blood transports the gases between lungs and tissues."],["Caribbean health context","Cigarette smoke and air pollution can damage cilia and alveoli, making gas exchange less effective. When explaining effects, connect the damage to reduced oxygen uptake or impaired removal of carbon dioxide."]],
    ["State one difference between breathing and respiration.","Breathing moves air in and out of lungs; respiration is a chemical process in cells that releases energy."],
    ["What two products are made by aerobic respiration?","Carbon dioxide and water, with energy released."]],
  ["life-processes","transport-in-plants-and-humans","Transport in plants and humans","B4.1–4.13",
    "Transport systems move useful substances to cells and carry wastes away. Plants and humans use different structures suited to their needs.",
    [["Blood and the heart","Blood transports oxygen, nutrients, hormones, heat and wastes. Red cells carry oxygen; white cells defend against pathogens; platelets help clotting; plasma carries dissolved materials. The heart pumps blood through the lungs and the rest of the body."],["Blood vessels","Arteries carry blood away from the heart and have thick elastic walls. Veins return blood and have valves. Capillaries have very thin walls for exchange. Most arteries carry oxygen-rich blood, but the pulmonary artery is an important exception."],["Xylem and phloem","Xylem carries water and mineral ions from roots through the plant; transpiration helps pull water upward. Phloem transports dissolved sugars between sources and sinks. Translocation can move in different directions depending on where sugars are made or used."]],
    ["Which blood vessel returns blood to the heart and usually contains valves?","A vein."],
    ["What does xylem transport?","Water and dissolved mineral ions, mainly from roots towards the rest of the plant."]],
  ["life-processes","excretion-and-homeostasis","Excretion, the kidney and homeostasis","B5.1–5.4",
    "Excretion removes metabolic wastes made by the body. It is different from egestion, which removes undigested food from the gut.",
    [["Wastes and organs","The lungs excrete carbon dioxide; the kidneys remove urea, excess salts and water in urine; the skin loses water and salts in sweat. The liver makes urea from excess amino acids and helps process toxins."],["Kidney function","In each nephron, pressure forces water and small dissolved substances out of a knot of capillaries called the glomerulus. Blood cells and most proteins stay in the blood. The tubule normally returns all the filtered glucose and much of the water to the blood. Urea, excess salts and water leave in urine. The kidneys help regulate water and salt balance."],["Keep terms precise","Excretion removes products of metabolism. Egestion removes undigested food as faeces. Sweating can cool the body as water evaporates, while kidneys adjust the water content of urine."]],
    ["Why is faeces not usually called an excretory product?","It is mainly undigested food removed from the gut by egestion, not a metabolic waste made by cells."],
    ["Which nitrogenous waste is removed from blood by the kidneys?","Urea."]],
  ["life-processes","movement-and-support","Support and movement","B6.1–6.4",
    "Skeletons support the body, protect organs and work with muscles to produce movement. Plants also support themselves using tissues and water pressure.",
    [["The human skeleton","Bones protect organs, support the body and provide attachment points for muscles. At a joint, antagonistic muscle pairs work in opposite directions: one contracts while the other relaxes. Tendons attach muscle to bone; ligaments connect bone to bone."],["Plant support","Cell walls and xylem strengthen plant tissues. Turgid cells press against their walls and help keep soft stems and leaves firm. Water loss can reduce turgor, causing wilting."],["Explain movement clearly","Name the joint or structure, state which muscle contracts and what it pulls, then describe the movement. Do not say a muscle pushes a bone: muscles pull when they contract."]],
    ["What does a tendon connect?","A muscle to a bone."],
    ["Why does a plant wilt when many cells lose water?","Cells lose turgor pressure and become flaccid, so soft tissues lose support."]],
  ["life-processes","coordination-and-senses","Coordination, nerves and the senses","B7.1–7.11",
    "The nervous system detects changes and coordinates quick responses. A response can help an organism avoid harm or maintain suitable internal conditions.",
    [["Stimulus to response","A receptor detects a stimulus. Sensory neurones carry impulses to the central nervous system; relay neurones connect pathways; motor neurones carry impulses to an effector such as a muscle or gland. The response is the action of the effector."],["Reflex action","A reflex is a rapid, automatic response. A simple pathway is receptor → sensory neurone → relay neurone in the spinal cord → motor neurone → effector. Reflexes reduce delay in protective actions, such as pulling away from a hot object."],["Sense organs","The eye focuses light onto the retina. The pupil changes size to regulate light entry; the lens changes shape to focus near or distant objects. Skin receptors detect touch, temperature, pressure and pain. Alcohol and drugs can affect coordination and reaction time."]],
    ["Put the main parts of a reflex pathway in order, starting with detection.","Receptor → sensory neurone → relay neurone/CNS → motor neurone → effector."],
    ["What is an effector?","A muscle or gland that carries out a response."]],
  ["life-processes","growth-and-reproduction","Growth and reproduction in plants and humans","B8.1–8.3, B9.1–9.11",
    "Growth adds living material and increases size. Reproduction makes new organisms and passes genetic information to the next generation.",
    [["Growth and development","In humans, growth involves cell division and the increase in cell size. Germinating seeds use stored food until a seedling can photosynthesise. Suitable water, oxygen and temperature help seeds germinate."],["Human reproduction","Fertilisation joins a sperm and an egg to form a zygote. The embryo develops and implants in the uterus. The placenta allows exchange between maternal and fetal blood without normally mixing them. Hormones regulate the menstrual cycle and pregnancy."],["Flowering plants","Anthers produce pollen and the stigma receives it. Pollination transfers pollen to a stigma. A pollen tube grows towards the ovule, where the male nucleus can fuse with the egg nucleus. After fertilisation, the ovule forms a seed and the ovary may form a fruit."]],
    ["What is the difference between pollination and fertilisation?","Pollination is transfer of pollen to a stigma. Fertilisation is fusion of the male and female nuclei."],
    ["What does a seed need to germinate?","Water, oxygen and a suitable temperature; light is not required by all seeds to germinate."]],
  ["life-processes","disease-and-immunity","Disease, pathogens and health","B10.1–10.6",
    "Disease can be caused by pathogens, inherited conditions, lifestyle and environmental factors. Understanding transmission helps people choose effective prevention.",
    [["Pathogens and transmission","Bacteria, viruses, fungi and some protoctists cause infectious diseases. Pathogens can spread through droplets, contaminated food or water, body fluids, or vectors such as mosquitoes. The route of transmission suggests which prevention method will help."],["Defence and immunity","Skin and mucus form barriers. White blood cells can engulf pathogens or make antibodies. Vaccination exposes the immune system to a safe form or part of a pathogen so it can respond more quickly later. Antibiotics act against bacteria, not viruses."],["Caribbean public health","Mosquito control, safe water, sanitation, vaccination and health education can reduce disease. For dengue, remove standing water where mosquitoes breed and reduce bites. Explain how the measure interrupts transmission; do not claim it guarantees that nobody will become ill."]],
    ["Why do antibiotics not cure influenza?","Influenza is caused by a virus, while antibiotics target bacteria."],
    ["Name one way a community can reduce mosquito-borne disease transmission.","Cover water storage drums tightly. This keeps mosquitoes from laying eggs inside and reduces the number that can develop there."]],
  ["continuity","dna-and-inheritance","DNA, genes and chromosomes","C1.1, C2.7–2.9",
    "DNA stores instructions that influence inherited characteristics. It is organised into genes and chromosomes inside cells.",
    [["The information pathway","A gene is a section of DNA that contains information for a characteristic or for making a protein. Chromosomes are long DNA molecules with many genes. Humans usually have 46 chromosomes in most body cells, arranged in 23 pairs."],["Alleles","Different forms of the same gene are alleles. An individual inherits one allele from each parent for many genes. A dominant allele can affect the phenotype when one copy is present; a recessive allele is expressed in the phenotype when no dominant allele masks it."],["Genotype and phenotype","Genotype describes the alleles an organism carries. Phenotype is the observable characteristic produced through the interaction of genotype and environment. Avoid saying that every difference is inherited: nutrition, climate and experience can also affect phenotype."]],
    ["What is the difference between genotype and phenotype?","Genotype is the allele combination; phenotype is the observable characteristic resulting from genotype and environmental influences."],
    ["Where in a typical human cell are chromosomes found?","In the nucleus."]],
  ["continuity","cell-division-and-inheritance","Mitosis, meiosis and inheritance","C2.1–2.10",
    "Cell division supports growth and reproduction. Mitosis and meiosis produce cells with different chromosome patterns and purposes.",
    [["Mitosis","Mitosis makes two genetically identical daughter cells with the same chromosome number as the parent cell. It is used for growth, repair and asexual reproduction. DNA is copied before division."],["Meiosis","Meiosis makes gametes with half the usual chromosome number. Fertilisation restores the diploid number. Crossing over and the random distribution of chromosomes create genetic variation in gametes."],["Predicting inheritance","A Punnett square shows possible allele combinations. Write the parents' genotypes, place one parent's alleles across the top and the other's down the side, then combine them. State whether the question asks for genotype ratio, phenotype ratio or probability."]],
    ["If T is dominant to t, what phenotypes may result from Tt × tt?","Half the offspring are expected to show the dominant phenotype (Tt) and half the recessive phenotype (tt), assuming equal probabilities."],
    ["How many chromosomes are in a human gamete?","23, half the usual number in a body cell."]],
  ["continuity","variation-and-natural-selection","Variation, selection and evolution","C3.1–3.3, C5.1–5.2",
    "Individuals in a population differ. Some differences are inherited, and changing conditions can affect which individuals survive and reproduce.",
    [["Sources of variation","Genetic variation comes from different alleles and combinations of alleles. Environmental variation can result from diet, climate, lifestyle and experience. Many characteristics are influenced by both genes and environment."],["Natural selection","Individuals with inherited variations that improve survival and reproduction in a particular environment tend to leave more offspring. Over many generations, helpful alleles can become more common. Populations evolve; individuals do not evolve during their lifetime."],["Island examples","A changing climate, a new predator or a disease can alter selection pressures in island populations. To explain a case, identify the inherited variation, the pressure, the differential survival/reproduction and the change in allele frequency over generations."]],
    ["A drought favours plants whose inherited roots reach deeper water. What changes over generations?","Those plants are more likely to survive and reproduce, so alleles associated with deeper roots may become more common in the population."],
    ["Does an individual animal evolve because it needs to adapt?","No. Natural selection changes populations across generations; individuals may acclimatise but do not evolve in response to need."]],
  ["continuity","species-and-biotechnology","Species, speciation and genetic engineering","C4.1–4.2, C6.1–6.2",
    "Populations can become so different that they no longer interbreed successfully. People also use genetic technology to change organisms for particular purposes.",
    [["Species and speciation","A species is commonly defined as organisms that can interbreed to produce fertile offspring. If populations become isolated, mutations, natural selection and genetic drift may cause differences to build up. Eventually they may no longer interbreed successfully."],["Genetic engineering","Genetic engineering transfers selected genetic material to give an organism a desired feature. Uses include producing medicines and improving some crops. The method can offer benefits, but assessment should also consider safety, ecological effects, fairness and informed choice."],["Make balanced judgements","Separate evidence from opinion. Name a benefit, a possible risk, who may be affected and what monitoring or safeguards would help. Avoid claiming that all genetically modified organisms have the same effects."]],
    ["Why can geographical isolation contribute to speciation?","It reduces gene flow between populations, allowing differences to accumulate over generations."],
    ["Name one benefit and one concern that can be considered for a genetically engineered crop.","A pest-resistant crop may lose fewer leaves to insects. One concern is that pollen could carry the new gene to a related wild plant."]],
];

const sharedDiagram = (lessonSlug, newId) => {
  const diagram = HSB_ADDITIONAL_LESSONS.find(lesson=>lesson.slug===lessonSlug)?.interactiveDiagrams?.[0];
  return diagram ? { ...diagram, id:newId } : null;
};
const sharedCourseDiagram = (template,newId) => {
  const diagram=HSB_TOPICS.flatMap(topic=>topic.metadata?.lesson?.interactiveDiagrams||[]).find(item=>item.template===template);
  return diagram?{...diagram,id:newId}:null;
};

// Keep these sections after the original notes so saved section cards retain their IDs.
const applicationNotes = {
  "living-things": [
    ["Grouping animals in a school garden", "Look at an adult butterfly, an ant and a spider. Count their legs. The butterfly and ant each have six, while the spider has eight. Using one visible feature puts the two insects together. Now compare the insects using a second feature, such as the shape of their antennae."],
  ],
  "feeding-relationships": [
    ["From a chain to a web", "Grass → grasshopper → lizard → hawk is a four-level food chain. Add grass → mouse → hawk to show a second route for energy. If grasshoppers decline, the lizard loses a food source. The hawk may still find mice. A food web helps explain why the effect on a predator can be hard to predict."],
  ],
  "cycles-conservation": [
    ["Recycling on an island", "Recycling aluminium cans reduces demand for new metal. Collecting, sorting and shipping small loads from different islands can be expensive. A deposit returned when a can is brought back gives people a reason to collect it."],
    ["Climate and reefs", "More carbon dioxide in the atmosphere slows the loss of heat to space. As oceans warm, prolonged heat can cause corals to lose the algae that supply much of their food. This is bleaching. A bleached coral is alive and may recover if the stress ends, but prolonged stress can kill it."],
  ],
  "cells-and-microscopes": [
    ["Microbes under the microscope", "A bacterial cell has a membrane, cytoplasm and ribosomes, but its DNA is not enclosed in a nucleus. A yeast cell is a fungus and has a nucleus. A virus has genetic material inside a protein coat. It has no cell structure and can reproduce only inside a host cell."],
  ],
  "food-and-enzymes": [
    ["Three ways to obtain nutrients", "An autotroph such as a cane plant makes organic food from simple inorganic substances. A heterotroph obtains organic substances from other organisms. Fungi that feed on dead leaves are saprotrophic heterotrophs. They release enzymes onto the leaves and absorb the soluble products. This is also called saprophytic nutrition."],
    ["From a meal to your cells", "Chewing breaks food into smaller pieces. Muscles squeeze it along the oesophagus to the stomach, where acid provides suitable conditions for a protein-digesting enzyme. Digestion continues in the small intestine. Its many tiny projections, called villi, give a large surface area for absorption. The large intestine absorbs much of the remaining water."],
    ["Absorption and assimilation", "Glucose and amino acids enter blood capillaries in the villi. This is absorption. When cells use the amino acids to make proteins, that is assimilation. The liver and muscles can store glucose as glycogen. Most absorbed fats enter tiny lymph vessels called lacteals before reaching the blood."],
    ["Building a balanced meal", "Rice supplies starch, peas contribute protein and fibre, and callaloo adds vitamins and minerals. A balanced diet supplies enough energy and the right mix of nutrients, water and fibre over time. A growing teenager and a less active adult may need different portions."],
    ["Interpreting enzyme results", "Suppose amylase breaks down the same amount of starch in 120 seconds at 20 °C and 60 seconds at 35 °C. The second reaction is twice as fast. Keep pH and the amounts of enzyme and starch constant to compare temperatures fairly. Two temperatures alone cannot establish the optimum."],
  ],
  "photosynthesis-plants": [
    ["How a leaf collects light and gases", "A broad leaf intercepts light. Palisade cells near the upper surface contain many chloroplasts. Carbon dioxide enters through pores called stomata and moves through air spaces in the spongy layer. A thin leaf gives the gas a short distance to diffuse."],
    ["Why roots need mineral ions", "Plants use nitrogen from nitrate ions to build amino acids and proteins. Too little nitrogen can slow growth. Magnesium is part of chlorophyll. A plant short of magnesium may develop yellow patches between the veins of older leaves."],
  ],
  "respiration-and-gas-exchange": [
    ["Why air enters the lungs", "As you breathe in, the diaphragm contracts and flattens. The external intercostal muscles lift the ribs up and out. Chest volume increases, pressure inside the lungs falls below atmospheric pressure and air flows in. During quiet breathing out, these muscles relax and the lungs recoil."],
  ],
  "transport-in-plants-and-humans": [
    ["Why a windy day matters", "Water evaporates from moist cell walls inside a leaf. Water vapour diffuses out through open stomata. Wind removes humid air around the leaf, so the concentration difference stays steep. Warm, dry conditions usually speed up transpiration, provided the stomata remain open."],
    ["Moving water and sugar", "Mature xylem vessels are hollow, with strong walls reinforced by lignin. They resist collapse as water is pulled upwards. In phloem, living sieve tube elements carry dissolved sugars through pores in their end walls. Companion cells supply energy for processes such as loading sugar."],
    ["Saving water and storing food", "A thick waxy cuticle limits evaporation. Closing stomata also limits water loss, but less carbon dioxide can enter for photosynthesis. A cassava plant stores starch in swollen roots. It can use these reserves to support new growth when leaves are scarce."],
  ],
  "excretion-and-homeostasis": [
    ["Waste removal in plants", "Oxygen produced during photosynthesis can diffuse out through stomata. Some wastes accumulate in leaves or bark and leave the plant when those parts are shed."],
  ],
  "coordination-and-senses": [
    ["A seedling on a windowsill", "A shoot bends towards light because cells on the shaded side grow longer than those on the lit side. This growth response is positive phototropism. It helps the leaves receive light for photosynthesis."],
    ["Three parts of the brain", "When you catch a ball, the cerebrum helps you recognise it and decide to reach. The cerebellum helps coordinate your muscles and maintain balance. The medulla regulates involuntary activities such as breathing."],
    ["Focusing on a page and a distant sign", "To see a nearby page clearly, the ciliary muscles contract, the suspensory ligaments slacken and the lens becomes rounder. It bends light more strongly. For a distant sign, the muscles relax, the ligaments tighten and the lens flattens. This adjustment is accommodation."],
    ["Correcting blurred vision", "In short-sightedness, light from a distant object comes to a focus in front of the retina. A diverging lens moves the focus back. In long-sightedness, light from a nearby object would focus behind the retina. A converging lens helps bring the focus forward."],
    ["Skin and temperature", "After a run, sweat evaporates and takes heat away. Small arteries supplying the skin widen, increasing blood flow near the surface and helping heat escape to cooler air. In the cold they narrow, reducing heat loss. The outer layer of skin also provides a barrier against pathogens and water loss."],
  ],
  "growth-and-reproduction": [
    ["Inside a germinating bean", "The seed coat protects the embryo. Two seed leaves, called cotyledons, hold food reserves. As water enters, enzymes help release soluble nutrients. The radicle grows into the first root and the plumule develops into the shoot. An early increase in fresh mass may simply reflect water uptake. Measure the root over several days to track growth in length."],
    ["How pollen travels", "Insect-pollinated flowers often have bright petals, nectar and sticky pollen. In many grasses, exposed anthers release large amounts of light pollen into the wind. Feathery stigmas help catch it."],
    ["How seeds leave the parent", "A coconut has a fibrous husk that helps the fruit float. A bird can eat a fleshy fruit and carry the seeds away. A dry pod may split and scatter seeds. Dispersal reduces competition with the parent plant for light, space and water."],
  ],
  "disease-and-immunity": [
    ["Tracing the mosquito life cycle", "An Aedes mosquito lays eggs on the inner wall of a container just above the water. When water covers the eggs, larvae may hatch. Larvae feed in water, become pupae and emerge as flying adults. Emptying and scrubbing containers helps remove eggs as well as the aquatic stages."],
    ["Different causes need different responses", "Dengue is infectious because a virus causes it. Iron deficiency can cause anaemia. Sickle cell disease is inherited. A disorder such as diabetes affects normal body functions, including control of blood glucose. These differences help explain why a single prevention measure cannot work for every disease."],
  ],
  "cell-division-and-inheritance": [
    ["Codominance in blood groups", "Someone who inherits the A and B alleles of the ABO gene has blood group AB. Both A and B markers are present on the red blood cells. Both alleles are expressed, an example of codominance."],
    ["An X-linked example", "In the usual XX and XY pattern, an egg carries an X chromosome and a sperm carries X or Y. A son receives his X from his mother. If she carries one copy of a recessive allele for red–green colour vision deficiency on an X chromosome, each son has a one-in-two chance of inheriting that allele. This probability applies to each son separately."],
  ],
  "variation-and-natural-selection": [
    ["Patterns in a class survey", "Height varies across a range, so it shows continuous variation. ABO blood groups fall into distinct categories, so they show discontinuous variation. A mutation can create a new allele. Sexual reproduction reshuffles existing alleles."],
    ["Who selects the parents?", "If a farmer saves seeds only from the sweetest peppers, the farmer chooses which plants contribute to the next generation. This is artificial selection. With natural selection, inherited differences affect survival and reproduction in the local environment."],
  ],
};

export const BIOLOGY_TOPICS = lessons.map(([unit,slug,title,objectives,introduction,sections,[prompt,answer],[question,checkAnswer]], index) => {
  const id = `bio-${slug}`;
  const lesson = {
    introduction,
    objectives: [`Explain ${title.toLowerCase()} using accurate biological terms.`, `Apply the idea to a familiar Caribbean or everyday example.`],
    sections: sections.map(([sectionTitle, paragraph]) => ({ title: sectionTitle, paragraphs: [paragraph] })),
    workedExample: { title: "Worked example", prompt, answer },
    check: { question, answer: checkAnswer },
    flashcards: [
      { id: `${id}-check`, front: question, back: checkAnswer },
      { id: `${id}-example`, front: prompt, back: answer },
    ],
  };
  if (slug === "cycles-conservation") lesson.sections.push({
    title:"Populations under pressure",
    paragraphs:[
      "A population may grow when food, space and suitable conditions are available. Growth is limited by factors such as competition, predators, disease, drought and storms. A carrying capacity is the population size an environment can support over time; it can change when resources or conditions change.",
      "Hurricanes can damage habitats and temporarily alter food and shelter. Invasive species can compete with or prey on native organisms. For example, lionfish in Caribbean reefs may reduce native fish populations. Describe the factor, identify which organisms are affected and explain the likely effect on survival or reproduction.",
    ],
  });
  if (slug === "cycles-conservation") lesson.sections.push({
    title:"Nitrogen is recycled too",
    paragraphs:[
      "Plants need nitrogen to make amino acids and proteins, but most cannot use nitrogen gas directly from the air. Nitrogen-fixing bacteria change nitrogen gas into compounds that can enter the soil. Other bacteria help form nitrates, which plants absorb through their roots.",
      "Animals obtain nitrogen by eating plants or other animals. Decomposers return nitrogen compounds to the soil from waste and dead organisms. Denitrifying bacteria return some nitrogen to the atmosphere. Fertilisers can replace nutrients, but excess nitrates may wash into rivers and encourage harmful algal growth.",
    ],
  });
  if (slug === "feeding-relationships") lesson.sections.push({
    title:"Food webs and ecological pyramids",
    paragraphs:[
      "A feeding level, or trophic level, describes an organism's position in a food chain. Producers form the first level, followed by primary consumers and then higher-level consumers. A pyramid of numbers counts organisms; a pyramid of energy compares energy available at each level and is always upright.",
      "If one species becomes scarce, predators may have less food while the organisms it ate may increase. Food webs help predict these connected effects. In a Caribbean mangrove, algae and leaf litter support small animals, which in turn feed fish and birds; many species may use more than one food source.",
    ],
  });
  if (slug === "growth-and-reproduction") lesson.sections.push({
    title:"Hormones, pregnancy and family planning",
    paragraphs:[
      "Hormones help coordinate the menstrual cycle. Oestrogen helps rebuild the uterine lining; progesterone helps maintain it after ovulation. If fertilisation and implantation do not occur, hormone levels fall and the lining is shed. The cycle varies among individuals, so a calendar alone is not a reliable guarantee against pregnancy.",
      "Contraceptive methods reduce the chance of pregnancy in different ways. Barrier methods such as condoms also reduce the risk of many sexually transmitted infections when used correctly and consistently. No method is perfect. Reliable health services can explain available choices, consent, testing and prevention without stigma.",
      "Sexually transmitted infections may spread through sexual contact; some can also pass from parent to child during pregnancy or birth. Testing, treatment, condoms, vaccination where available and honest communication help reduce transmission. HIV is a virus that attacks the immune system. Without treatment, HIV infection can lead to AIDS. Sharing a classroom does not spread HIV. Gonorrhoea is a different infection caused by bacteria.",
    ],
  });
  if (slug === "disease-and-immunity") lesson.sections.push({
    title:"A closer look at Caribbean disease prevention",
    paragraphs:[
      "Malaria and dengue are different mosquito-borne diseases. Anopheles mosquitoes transmit malaria parasites; Aedes mosquitoes can transmit dengue viruses. Vector control reduces opportunities for bites or breeding, but it does not replace diagnosis and care from qualified health professionals.",
      "A sound prevention plan matches the action to the route of transmission. Safe water and sanitation reduce some water-borne diseases; vaccination can prevent particular infections; food hygiene reduces contamination; and mosquito-control measures target vectors. In an exam answer, name the route and explain how the proposed action interrupts it.",
    ],
  });
  if (slug === "transport-in-plants-and-humans") lesson.sections.push({
    title:"The heart and double circulation",
    paragraphs:[
      "The right side of the heart pumps blood to the lungs for gas exchange. The left side pumps oxygen-rich blood to the rest of the body. Blood passes through the heart twice in one complete circuit: heart → lungs → heart → body → heart. Valves help keep blood flowing in one direction.",
      "The pulmonary artery carries blood from the heart to the lungs and is usually low in oxygen; the pulmonary vein returns oxygen-rich blood. These are important exceptions to the usual oxygen-content pattern for arteries and veins. Arteries are named by the direction blood travels, not by how much oxygen it carries.",
    ],
  });
  if (slug === "dna-and-inheritance") lesson.sections.push({
    title:"Use a genetic diagram",
    paragraphs:[
      "For a simple monohybrid cross, write the parents' genotypes and list the allele each can pass on in a gamete. Combine the gametes in a Punnett square. Count the possible genotypes, then translate them into phenotypes using the dominance information supplied. A ratio is a prediction, not a guarantee for a small family.",
      "Some alleles are codominant: both can affect the phenotype when present together. In the ABO blood-group example, A and B alleles are codominant, while O is recessive to each. This is a teaching model; real blood compatibility decisions require clinical testing.",
    ],
  });
  const modelsByTopic = {
    "habitats-ecosystems": ["population-growth"],
    "cycles-conservation": ["soil-erosion-food-production", "environment-energy"],
    "membrane-transport": ["membrane-transport"],
    "photosynthesis-plants": ["photosynthesis-energy", "plant-growth-investigation"],
    "respiration-and-gas-exchange": ["respiration-importance", "gaseous-exchange"],
    "transport-in-plants-and-humans": ["transport-structures"],
    "excretion-and-homeostasis": ["human-excretion-mechanisms"],
    "coordination-and-senses": ["nervous-system", "sense-organs", "endocrine-system"],
    "growth-and-reproduction": ["menstrual-cycle", "pregnancy-stages"],
    "disease-and-immunity": ["infectious-disease", "immunisation"],
    "classification": ["microbes"],
    "feeding-relationships": ["environment-energy"],
  };
  if (modelsByTopic[slug]) lesson.interactiveModels = modelsByTopic[slug].map((type,index) => ({ id:`biology-${slug}-${index+1}`, type }));
  for (const [sectionTitle, paragraph] of applicationNotes[slug] || []) {
    lesson.sections.push({ title: sectionTitle, paragraphs: [paragraph] });
  }
  const diagramsByTopic = {
    "living-things": [sharedDiagram("living-organisms-and-specialised-cells", "biology-living-cells")],
    "classification": [sharedCourseDiagram("light-microscope", "biology-classification-microscope")],
    "cells-and-microscopes": [sharedDiagram("living-organisms-and-specialised-cells","biology-specialised-cells"),sharedCourseDiagram("plant-cell","biology-plant-cell"),sharedCourseDiagram("animal-cell","biology-animal-cell"),sharedCourseDiagram("light-microscope","biology-light-microscope")],
    "food-and-enzymes": [sharedDiagram("villi-absorption-and-assimilation","biology-intestinal-villus"),sharedCourseDiagram("human-digestive-system","biology-digestive-system"),sharedCourseDiagram("human-tooth","biology-tooth")],
    "photosynthesis-plants": [sharedCourseDiagram("plant-cell","biology-photosynthesis-cell")],
    "respiration-and-gas-exchange": [sharedCourseDiagram("human-respiratory-system","biology-respiratory-system")],
    "transport-in-plants-and-humans": [sharedCourseDiagram("human-heart","biology-heart"),sharedCourseDiagram("human-respiratory-system","biology-circulation-lungs")],
    "excretion-and-homeostasis": [],
    "movement-and-support": [sharedDiagram("long-bones-joints-and-muscle-types","biology-long-bone")],
    "coordination-and-senses": [sharedCourseDiagram("human-brain","biology-brain"),sharedCourseDiagram("mammalian-eye","biology-eye"),sharedCourseDiagram("mammalian-ear","biology-ear"),sharedCourseDiagram("endocrine-system","biology-endocrine-glands")],
    "growth-and-reproduction": [sharedCourseDiagram("female-reproductive-system","biology-female-reproductive-system"),sharedCourseDiagram("male-reproductive-system","biology-male-reproductive-system"),sharedCourseDiagram("pregnancy-uterus","biology-pregnancy")],
    "disease-and-immunity": [sharedDiagram("lymphatic-system-and-immunity","biology-immune-system")],
    "dna-and-inheritance": [sharedDiagram("dna-genes-chromosomes-and-mitosis","biology-dna-chromosomes")],
    "cell-division-and-inheritance": [sharedDiagram("dna-genes-chromosomes-and-mitosis","biology-mitosis-sequence"),sharedDiagram("meiosis-gametes-and-sex-inheritance","biology-meiosis-sequence")],
  };
  const diagrams = diagramsByTopic[slug] || [];
  if (diagrams.length) lesson.interactiveDiagrams = diagrams.filter(Boolean);
  return {
    id, title, description: introduction, sortOrder: index,
    subjectId: BIOLOGY_ID, sectionId: `bio-${unit}`,
    metadata: { syllabus: { objectives: objectives.split(", "), sourceUrl: BIOLOGY_SYLLABUS }, lesson },
  };
});

export function biologyLocalStructure() {
  const sections = BIOLOGY_UNITS.map(([slug,title], sortOrder) => {
    const id = `bio-${slug}`;
    return { id, title, sortOrder, subjectId: BIOLOGY_ID, topics: BIOLOGY_TOPICS.filter(topic => topic.sectionId === id) };
  });
  return { sections, topics: BIOLOGY_TOPICS, activities: [], unassignedTopics: [], sectionCount: sections.length, topicCount: BIOLOGY_TOPICS.length };
}
