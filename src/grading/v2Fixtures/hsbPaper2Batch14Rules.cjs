// Narrow, source-bound answer points for calibration batch 14. Unknown wording
// stays provisional for human review; the list is not a claim to be exhaustive.
const item = (id, ...aliases) => ({ id, aliases });
const rule = (paperId, expectedCount, accepted, sourceNote) => ({
  paperId, expectedCount, accepted, confirmedIncorrect: ["xylophone"], sourceNote,
});

module.exports = Object.freeze({
  // Two-mark short responses (18 criteria)
  "hsb-2011-jan-p2-q2-p2": rule("hsb-2011-jan-p2", 2, [
    item("melissa-cerebrum", "Melissa's memory difficulty points to the cerebrum", "cerebrum"),
    item("father-cerebellum", "her father's balance difficulty points to the cerebellum", "cerebellum"),
  ], "The source vignette maps memory to the cerebrum and balance to the cerebellum; answers must match the correct person."),
  "hsb-2011-jan-p2-q2-p4": rule("hsb-2011-jan-p2", 2, [
    item("thyroxine-slow-growth", "low thyroxine can slow physical growth", "slower physical growth", "short stature from reduced growth"),
    item("thyroxine-development", "low thyroxine can delay normal mental development", "slower mental development", "delayed cognitive development"),
  ], "The two requested comparisons are slower physical growth and delayed mental development from insufficient childhood thyroxine."),
  "hsb-2011-jan-p2-q4-p2": rule("hsb-2011-jan-p2", 2, [
    item("resuscitation-open-airway", "head tilt and chin lift open the airway by moving the tongue forward", "tilting the head and lifting the jaw keeps the airway open"),
    item("resuscitation-chest-compressions", "chest compressions circulate blood when the heart is not pumping effectively", "pressing the chest helps move blood around the body"),
  ], "Head tilt/chin lift opens the airway; chest compressions support circulation. This scoring rule does not replace current first-aid guidance."),
  "hsb-2011-jan-p2-q5-p2": rule("hsb-2011-jan-p2", 2, [
    item("balanced-nutrients", "a balanced diet provides all essential nutrients", "provides energy and essential nutrients"),
    item("balanced-proportions", "the nutrients are supplied in appropriate proportions for the person's needs", "nutrients are in the right proportions for the person's needs"),
  ], "The response must state that a balanced diet supplies essential nutrients/energy in suitable proportions for the person's needs."),
  "hsb-2011-jan-p2-q9-p2": rule("hsb-2011-jan-p2", 2, [
    item("sterilisation-autoclave", "autoclaving", "steam under pressure", "moist heat under pressure"),
    item("sterilisation-dry-heat", "dry heat sterilisation", "dry heat sterilization", "hot-air oven"),
    item("sterilisation-irradiation", "irradiation", "gamma irradiation"),
    item("sterilisation-filtration", "filtration of a heat-sensitive liquid", "membrane filtration"),
  ], "Accept two distinct appropriate sterilisation methods listed in the authored source guidance; food-specific and context-dependent answers stay provisional."),
  "hsb-2007-mj-p2-q1-p1": rule("hsb-2007-mj-p2", 2, [
    item("food-chain-feeding", "a food chain shows feeding relationships between organisms", "shows which organisms eat other organisms"),
    item("food-chain-flow", "arrows show transfer from the organism eaten to the consumer", "arrows point from food to the organism that eats it", "shows energy transfer from food to consumer"),
  ], "The source defines a food chain through feeding relationships and correctly directed transfer arrows."),
  "hsb-2007-mj-p2-q1-p3": rule("hsb-2007-mj-p2", 2, [
    { ...item("aquatic-chain", "phytoplankton to zooplankton to small fish", "phytoplankton → zooplankton → small fish"), marks: 2 },
  ], "One checked aquatic food chain earns the two marks; other scientifically valid chains remain for human review."),
  "hsb-2007-mj-p2-q7-p6": rule("hsb-2007-mj-p2", 2, [
    item("pregnancy-avoid-alcohol", "avoid alcohol throughout pregnancy", "do not drink alcohol during pregnancy"),
    item("pregnancy-fetal-risk", "alcohol can harm fetal growth and brain development", "prenatal alcohol can harm the developing baby"),
  ], "Advise avoiding alcohol during pregnancy because it can harm fetal development; use nonjudgmental, supportive language."),
  "hsb-2007-mj-p2-q11-p1": rule("hsb-2007-mj-p2", 2, [
    item("shared-living-feature", "both plants and animals carry out cellular respiration", "cellular respiration is common to plants and animals"),
    item("distinct-living-feature", "plants photosynthesise whereas animals do not", "photosynthesis is a plant feature not shared by animals"),
  ], "This checked pair gives one shared feature and one school-level distinguishing feature; other correct pairs remain for human review."),
  "hsb-2007-jan-p2-q1-p3": rule("hsb-2007-jan-p2", 2, [
    { ...item("cabbage-food-chain", "cabbage to caterpillar to chicken to human", "cabbage → caterpillar → chicken → human"), marks: 2 },
  ], "The exact four-level example starts with cabbage and ends with a human, with arrows from food to consumer. Other valid chains remain for human review."),
  "hsb-2008-jan-p2-q5-p2": rule("hsb-2008-jan-p2", 2, [
    item("dengue-acquisition", "an infected female aedes mosquito acquires dengue virus while feeding on an infected person", "female aedes mosquito picks up dengue virus from an infected person"),
    item("dengue-transmission", "the infected mosquito passes virus to another person during a later bite", "the mosquito transmits dengue virus when it bites another person"),
  ], "Transmission requires an infected female Aedes mosquito and a subsequent bite that transfers dengue virus; other medically sound wording remains provisional."),
  "hsb-2008-mj-p2-q4-p4": rule("hsb-2008-mj-p2", 2, [
    item("tonsil-immune-cells", "tonsils contain immune cells that detect pathogens entering through the mouth or nose", "tonsils contain lymphocytes that encounter pathogens"),
    item("tonsil-immune-response", "they help initiate an immune response", "they help the body respond to infection"),
  ], "The source answer identifies immune cells in the tonsils and their role in initiating a response; tonsil removal does not eliminate immunity."),
  "hsb-2008-mj-p2-q6-p2": rule("hsb-2008-mj-p2", 2, [
    item("co2-detection", "rising carbon dioxide lowers blood ph and chemoreceptors detect the change", "chemoreceptors detect increased carbon dioxide or lower blood ph"),
    item("co2-response", "respiratory centres increase breathing to remove more carbon dioxide", "breathing rate and depth increase to exhale more carbon dioxide"),
  ], "The negative feedback response detects rising CO₂/lower pH and increases ventilation to restore levels toward normal."),
  "hsb-2008-mj-p2-q7-p4": rule("hsb-2008-mj-p2", 2, [
    { ...item("first-intercourse-pregnancy", "pregnancy can occur the first time if sperm reach an egg during the fertile window", "a female can become pregnant during first intercourse if it coincides with ovulation"), marks: 2 },
  ], "A first sexual encounter can result in pregnancy if sperm reach an egg during the fertile window; prior intercourse is not required."),
  "hsb-2009-jan-p2-q3-p2": rule("hsb-2009-jan-p2", 2, [
    item("synapse-gap", "neurones are separated by a small synaptic cleft", "there is a small gap between adjacent neurones"),
    item("synapse-chemical", "neurotransmitters carry the signal chemically across the cleft", "a neurotransmitter crosses the gap to pass the signal"),
  ], "A synapse has a cleft between cells and uses neurotransmitters to pass the signal across that gap."),
  "hsb-2009-jan-p2-q3-p5": rule("hsb-2009-jan-p2", 2, [
    item("spontaneous-signal", "spontaneous release can trigger an unintended nerve signal", "it may cause an impulse when no stimulus was intended"),
    item("spontaneous-response", "this can produce an abnormal or inappropriate response", "the next cell may be stimulated or inhibited inappropriately"),
  ], "The effect depends on transmitter and receptor; only unintended signalling and its resulting inappropriate response are keyed."),
  "hsb-2009-jan-p2-q6-p4": rule("hsb-2009-jan-p2", 2, [
    item("excess-glucose-glycogen", "excess glucose is stored as glycogen in the liver or muscles", "the liver and muscles store excess glucose as glycogen"),
    item("excess-glucose-fat", "surplus energy from glucose can be converted to fat", "excess glucose may be converted to fat"),
  ], "Accept the distinct fates of excess glucose: glycogen storage and conversion of surplus energy to fat."),

  // Three-mark items with source-separated points (32 criteria)
  "hsb-2011-jan-p2-q5-p1": rule("hsb-2011-jan-p2", 3, [
    item("nutrient-carbohydrate", "carbohydrates provide energy for respiration", "carbohydrates are an energy source"),
    item("nutrient-fat", "fats store energy and help insulate the body", "fat stores energy and provides insulation"),
    item("nutrient-protein", "proteins are needed for growth and repair of tissues", "protein supports growth and tissue repair"),
  ], "The three field-matched functions are carbohydrate for energy, fat for energy storage/insulation and protein for growth/repair. Misplaced fields are not inferred."),
  "hsb-2011-jan-p2-q10-p4": rule("hsb-2011-jan-p2", 3, [
    item("osmosis-water", "osmosis is movement of water molecules", "water moves by osmosis"),
    item("osmosis-membrane", "through a partially permeable membrane", "across a selectively permeable membrane"),
    item("osmosis-gradient", "from a dilute solution with higher water potential to a more concentrated solution with lower water potential", "from higher to lower water potential"),
  ], "The answer must include water, a partially permeable membrane and movement down a water-potential gradient."),
  "hsb-2005-mj-p2-q8-p4": rule("hsb-2005-mj-p2", 3, [
    item("eye-colour-parents", "the homozygous brown-eyed male is BB", "male genotype BB"),
    item("eye-colour-cross", "the homozygous blue-eyed female is bb", "female genotype bb"),
    item("eye-colour-offspring", "all offspring are Bb and have the dominant brown-eye phenotype", "all offspring have genotype Bb and the dominant brown phenotype"),
  ], "The exam uses a simplified dominance model; score only the genotype cross and resulting phenotype supported by the stated assumptions."),
  "hsb-2007-mj-p2-q1-p2": rule("hsb-2007-mj-p2", 3, [
    item("energy-respiration", "organisms use much of the energy in respiration", "energy is used in respiration"),
    item("energy-heat", "energy is lost as heat to the surroundings", "heat is lost to the environment"),
    item("energy-waste", "some biomass is uneaten or lost in waste", "energy remains in uneaten parts or waste"),
  ], "The three distinct energy losses are respiration, heat and uneaten/waste material; unlisted valid pathways remain for human review."),
  "hsb-2007-mj-p2-q1-p4": rule("hsb-2007-mj-p2", 3, [
    item("pesticide-lion", "the lion has the highest pesticide accumulation", "lion"),
    item("pesticide-biomagnification", "persistent pesticide concentration increases at higher trophic levels", "pesticide biomagnifies up the food chain"),
    item("pesticide-prey", "the lion eats contaminated foxes that accumulated pesticide from chickens", "the lion accumulates pesticide from its contaminated prey"),
  ], "For the stated chain, the lion is the highest consumer and receives accumulated pesticide through prey; other scientifically correct accounts remain provisional."),
  "hsb-2007-mj-p2-q2-p3": rule("hsb-2007-mj-p2", 3, [
    item("bone-cells", "bone contains living cells", "bone has living cells"),
    item("bone-blood", "bone has a blood supply", "blood vessels supply bone tissue"),
    item("bone-repair", "living bone can grow and repair itself", "bone can heal after injury"),
  ], "Bone is living tissue because it contains living cells, receives blood and can grow/repair."),
  "hsb-2007-mj-p2-q6-p5": rule("hsb-2007-mj-p2", 3, [
    item("sweat-temperature", "the hypothalamus detects a rise in body temperature", "the brain detects that the body is too warm"),
    item("sweat-secretion", "sweat glands secrete sweat into ducts", "sweat is produced by sweat glands and enters a duct"),
    item("sweat-pore", "sweat travels along the duct and leaves through a skin pore", "the duct carries sweat to a pore on the skin surface"),
  ], "The source pathway is temperature detection, sweat-gland secretion and movement through ducts to a skin pore."),
  "hsb-2007-mj-p2-q7-p5": rule("hsb-2007-mj-p2", 3, [
    item("alcohol-driving-judgement", "alcohol impairs judgement and decision making", "poor judgement after drinking"),
    item("alcohol-driving-coordination", "alcohol impairs coordination and balance", "poor coordination after drinking"),
    item("alcohol-driving-reaction", "alcohol slows reaction time and reflexes", "slower reactions after drinking"),
  ], "Award the three distinct effects on judgement, coordination and reaction time; avoid diagnosing the individual in the vignette."),
  "hsb-2007-mj-p2-q12-p3": rule("hsb-2007-mj-p2", 3, [
    item("near-point-age", "younger students generally have more flexible lenses than an older adult", "a younger lens is more elastic"),
    item("near-point-accommodation", "their ciliary muscles can increase lens curvature more for near vision", "they accommodate more strongly for close objects"),
    item("near-point-focus", "this allows near objects to focus on the retina at a shorter distance", "their near point is closer"),
  ], "The comparison is age-related accommodation: greater lens flexibility allows a closer near point; this is a general explanation, not an individual diagnosis."),
  "hsb-2007-mj-p2-q13-p4": rule("hsb-2007-mj-p2", 3, [
    item("hiv-entry-sex", "hiv can enter through mucous membranes during sexual contact", "infected sexual fluids can expose mucous membranes to hiv"),
    item("hiv-entry-blood", "hiv can enter directly through infected blood or shared injecting equipment", "infected blood entering the bloodstream can transmit hiv"),
    item("hiv-entry-cuts", "the virus can enter through an open cut or broken skin exposed to infected blood", "broken skin exposed to infected blood can allow entry"),
  ], "The source answer concerns entry through mucous membranes or direct blood exposure; casual contact is not transmission."),
  "hsb-2008-jan-p2-q1-p4": rule("hsb-2008-jan-p2", 3, [
    item("respiration-glucose", "glucose is broken down during cellular respiration", "cells break down glucose"),
    item("respiration-oxygen", "aerobic respiration uses oxygen", "oxygen is used in aerobic respiration"),
    item("respiration-energy", "energy is released for muscle contraction", "respiration releases energy for movement"),
  ], "The answer must identify cellular respiration, oxygen use for aerobic respiration and energy release for movement."),
  "hsb-2008-jan-p2-q3-p5": rule("hsb-2008-jan-p2", 3, [
    item("wound-clot", "blood clotting seals the wound and limits entry of microbes", "a clot closes the wound"),
    item("wound-phagocyte", "white blood cells engulf and destroy microbes", "phagocytes destroy invading microorganisms"),
    item("wound-antibodies", "antibodies or other immune responses help remove pathogens", "the immune system attacks pathogens"),
  ], "The credited defences are clotting, phagocytosis and immune response; unfamiliar correct mechanisms remain for human review."),
  "hsb-2008-jan-p2-q11-p2": rule("hsb-2008-jan-p2", 3, [
    item("homeothermy-definition", "homeothermy is maintaining a relatively constant internal body temperature", "keeping internal body temperature stable"),
    item("homeothermy-organ", "the hypothalamus is the main control centre", "hypothalamus"),
    item("homeothermy-feedback", "it coordinates negative feedback responses to temperature change", "it coordinates cooling and warming responses"),
  ], "The response defines temperature regulation and identifies the hypothalamus; the control role is stated as the third point."),
  "hsb-2008-jan-p2-q12-p3": rule("hsb-2008-jan-p2", 3, [
    { ...item("food-chain-order", "water weed to tadpole to small fish to big fish", "water weed → tadpole → small fish → big fish"), marks: 3 },
  ], "The supplied organisms form one correct sequence from producer to top consumer; alternate orders are not accepted for this fixed set."),
  "hsb-2008-jan-p2-q12-p6": rule("hsb-2008-jan-p2", 3, [
    item("river-fertilizer", "fertiliser from crops washes into the river", "fertilizer runoff enters the river"),
    item("river-algae", "nutrients cause rapid algal growth or an algal bloom", "excess nutrients cause eutrophication and algal growth"),
    item("river-oxygen", "decomposers use dissolved oxygen and fish and other organisms may die", "decomposition reduces oxygen and aquatic life dies"),
  ], "The source pathway is nutrient runoff, algal bloom/eutrophication and oxygen depletion that harms aquatic life."),
  "hsb-2008-jan-p2-q13-p2": rule("hsb-2008-jan-p2", 3, [
    item("canning-heat", "heat destroys spoilage microorganisms in the tuna", "heating kills bacteria and other spoilage microbes"),
    item("canning-seal", "the can is sealed to prevent microorganisms entering again", "an airtight seal prevents recontamination"),
    item("canning-storage", "the sealed product remains protected during storage", "the sealed can keeps the food sterile until opened"),
  ], "Canning preserves food by heat treatment and a sealed container that prevents recontamination; exact process details remain provisional."),
  "hsb-2008-mj-p2-q3-p4": rule("hsb-2008-mj-p2", 3, [
    item("blink-detection", "light or an approaching object is detected by receptors in the eye", "the retina detects the stimulus"),
    item("blink-cns", "a sensory signal is processed by the central nervous system", "the signal reaches the brain"),
    item("blink-motor", "a motor signal makes the eyelid muscles close the eye", "motor neurones activate the eyelid muscles"),
  ], "The response sequence is stimulus detection, central processing and motor activation of the eyelid muscles."),
  "hsb-2008-mj-p2-q5-p4": rule("hsb-2008-mj-p2", 3, [
    item("asthma-inflammation", "airway lining becomes inflamed and swollen", "inflammation narrows the airways"),
    item("asthma-muscle", "smooth muscle around the bronchi contracts", "bronchial muscles constrict"),
    item("asthma-mucus", "extra mucus and narrowing restrict airflow", "mucus and narrowed airways make breathing difficult"),
  ], "The source mechanism is inflammation, bronchial muscle constriction and mucus/narrowed airflow; medically accurate alternatives remain provisional."),
  "hsb-2008-mj-p2-q6-p4": rule("hsb-2008-mj-p2", 3, [
    item("urine-sweat-water", "sweating causes water loss from the body", "the athlete loses water through sweat"),
    item("urine-adh", "the pituitary releases more antidiuretic hormone", "adh secretion increases"),
    item("urine-reabsorb", "kidneys reabsorb more water and produce less urine", "more water is reabsorbed so urine volume falls"),
  ], "The response links sweat-related water loss to increased ADH and greater kidney water reabsorption, reducing urine volume."),
  "hsb-2008-mj-p2-q8-p3": rule("hsb-2008-mj-p2", 3, [
    item("dimples-autosomal", "the dimples gene is on an autosome rather than a sex chromosome", "dimples are controlled by an autosomal gene"),
    item("dimples-sex", "sex is determined by the sex chromosomes", "gender in the simplified genetics model depends on x and y chromosomes"),
    item("dimples-independent", "the two traits are inherited independently in this model", "the dimples allele does not determine whether a person is male or female"),
  ], "The school-level answer distinguishes an autosomal trait from sex-chromosome inheritance; the wording avoids conflating biological sex with gender."),
  "hsb-2008-mj-p2-q9-p1": rule("hsb-2008-mj-p2", 3, [
    item("aids-prevention-sex", "use condoms correctly to reduce sexual transmission of hiv", "condom use reduces hiv transmission"),
    item("aids-prevention-blood", "do not share needles or injecting equipment", "use sterile injecting equipment"),
    item("tb-prevention", "identify and treat tuberculosis cases and follow public health advice", "screening and treatment help control tuberculosis"),
  ], "Two HIV-prevention measures and one TB-control measure are required. Other appropriate public-health measures remain for human review."),
  "hsb-2008-mj-p2-q9-p2": rule("hsb-2008-mj-p2", 3, [
    item("hiv-immunity", "hiv damages immune cells and weakens immune defence", "hiv weakens the immune system"),
    item("tb-reactivation", "weakened immunity can allow latent tuberculosis to become active", "latent tb may reactivate when immunity is low"),
    item("tb-opportunistic", "people with hiv are more vulnerable to tuberculosis infection and disease", "tuberculosis is an opportunistic infection in people with hiv"),
  ], "HIV-related immune suppression increases susceptibility to TB and can permit latent TB reactivation."),
  "hsb-2009-jan-p2-q6-p6": rule("hsb-2009-jan-p2", 3, [
    item("calcium-rickets", "calcium deficiency in childhood can cause weak bones or rickets", "poor mineralisation can cause rickets in children"),
    item("calcium-osteoporosis", "long-term inadequate calcium can contribute to low bone density and osteoporosis", "bones may become weak and brittle"),
    item("calcium-teeth", "teeth may be affected because calcium is needed for mineralised tissues", "poor calcium intake can weaken developing teeth"),
  ], "The response should describe long-term skeletal effects. Unlisted physiologically valid effects remain for human review."),
  "hsb-2009-jan-p2-q12-p1": rule("hsb-2009-jan-p2", 3, [
    item("bone-support", "bones support the body", "support"),
    item("bone-protection", "bones protect internal organs", "protection of organs"),
    item("cartilage-joints", "cartilage cushions joints and reduces friction between bones", "cartilage reduces friction at joints"),
  ], "The requested points are two valid bone functions and one cartilage function; other correct bone functions remain for human review."),
  "hsb-2009-jan-p2-q12-p3": rule("hsb-2009-jan-p2", 3, [
    item("cartilage-friction", "without cartilage the bones rub together", "bone surfaces rub without cartilage"),
    item("cartilage-pain", "friction and inflammation cause pain", "the joint becomes painful"),
    item("cartilage-movement", "pain and damage restrict knee movement", "movement becomes difficult or limited"),
  ], "The consequences are bone-on-bone friction, pain and restricted movement; alternative clinically accurate wording remains provisional."),
  "hsb-2009-jan-p2-q12-p5": rule("hsb-2009-jan-p2", 3, [
    item("shoulder-muscle", "muscles that move the lower arm attach to bones at the shoulder", "upper-arm muscles attach near the shoulder"),
    item("shoulder-contraction", "muscle contraction pulls on bones to move the arm", "muscles pull on bones to produce movement"),
    item("shoulder-break", "a broken shoulder bone disrupts attachment or leverage and limits lower-arm movement", "the fracture interferes with the movement chain of the arm"),
  ], "The answer links muscle attachment and contraction through the shoulder/arm bones to reduced movement after fracture."),
  "hsb-2009-jan-p2-q13-p3": rule("hsb-2009-jan-p2", 3, [
    item("lepto-fever", "fever", "high temperature"),
    item("lepto-headache", "headache", "head pain"),
    item("lepto-muscle", "muscle aches or muscle pain", "muscle tenderness"),
    item("lepto-chills", "chills", "chills or shivering"),
    item("lepto-nausea", "nausea or vomiting", "vomiting"),
  ], "Accept three distinct mild symptoms listed in the authored guide; clinical diagnosis requires a health professional."),
  "hsb-2009-mj-p2-q1-p3": rule("hsb-2009-mj-p2", 3, [
    item("nitrification-ammonia", "nitrifying bacteria convert ammonia or ammonium into nitrite", "ammonia is oxidised to nitrite"),
    item("nitrification-nitrate", "other nitrifying bacteria convert nitrite into nitrate", "nitrite is oxidised to nitrate"),
    item("nitrification-uptake", "plants absorb nitrate ions from the soil", "plant roots take up nitrates"),
  ], "The source pathway is ammonia/ammonium to nitrite to nitrate, followed by plant uptake; unfamiliar valid details remain provisional."),
  "hsb-2009-mj-p2-q2-p2": rule("hsb-2009-mj-p2", 3, [
    item("pancreas-endocrine", "the pancreas releases hormones such as insulin directly into the blood", "insulin enters the bloodstream"),
    item("pancreas-exocrine", "the pancreas secretes digestive enzymes through a duct", "digestive enzymes pass through the pancreatic duct"),
    item("pancreas-dual", "it performs both endocrine and exocrine functions", "it is both an endocrine and an exocrine gland"),
  ], "The pancreas has endocrine secretion into blood and exocrine secretion of digestive enzymes through a duct."),
  "hsb-2009-mj-p2-q2-p4": rule("hsb-2009-mj-p2", 3, [
    item("insulin-uptake", "insulin causes body cells to take up more glucose", "insulin increases cellular glucose uptake"),
    item("insulin-glycogen", "insulin stimulates the liver and muscles to store glucose as glycogen", "insulin promotes glycogen formation"),
    item("insulin-lower", "blood glucose concentration falls toward normal", "blood sugar decreases"),
  ], "The keyed sequence is increased glucose uptake/storage as glycogen followed by a fall in blood glucose."),
  "hsb-2009-mj-p2-q11-p6": rule("hsb-2009-mj-p2", 3, [
    item("albinism-recessive", "albinism is caused by recessive alleles", "the albinism allele is recessive"),
    item("albinism-melanin", "the condition results in little or no melanin production", "melanin is absent or greatly reduced"),
    item("albinism-feature", "reduced melanin can cause very pale skin hair and eyes", "light skin and hair are characteristic"),
  ], "The question's simple inheritance model is recessive and the condition involves reduced melanin; additional valid features remain for human review."),
  "hsb-2009-mj-p2-q14-p4": rule("hsb-2009-mj-p2", 3, [
    item("atherosclerosis-cause", "a diet high in saturated fat can contribute to atherosclerosis", "smoking can increase atherosclerosis risk"),
    item("atherosclerosis-plaque", "fatty plaques build up within artery walls", "atheroma forms inside arterial walls"),
    item("atherosclerosis-narrow", "the artery lumen narrows and blood flow is restricted", "narrowed arteries restrict blood flow"),
  ], "The figure item asks for a plausible cause and the effect of atherosclerotic plaque on an artery; other supported causes remain for review."),
  "hsb-2010-mj-p2-q14-p1": rule("hsb-2010-mj-p2", 3, [
    item("definition-digestion", "digestion is the breakdown of large insoluble food molecules into small soluble molecules", "breaking food into small soluble molecules"),
    item("definition-excretion", "excretion is removal of metabolic waste produced by the body", "removing metabolic wastes from the body"),
    item("definition-egestion", "egestion is removal of undigested food from the alimentary canal", "passing undigested food out of the body"),
  ], "The three terms are distinguished as food breakdown, metabolic waste removal and undigested-food removal."),
});
