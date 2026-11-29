const syllabus = { title: "CXC: Human and Social Biology syllabus", url: "https://www.cxc.org/wp-content/uploads/2018/11/CSEC-HUMAN-AND-SOCIAL-BIOLOGY-SYLLABUS-Updated-July-2025.pdf" };

export const HSB_PRACTICAL_LESSONS = [
  {
    slug: "investigating-osmosis-and-diffusion", unit: "cells-and-ecology",
    title: "Investigating Osmosis and Diffusion", syllabusObjectiveCodes: ["A6", "A7"],
    introduction: "A potato becoming softer is an observation. Explaining which substance moved, across which membrane and in which direction turns that observation into biological evidence. A fair investigation lets you connect a measured change to one chosen variable.",
    objectives: ["Plan and interpret a potato osmosis investigation", "Distinguish diffusion evidence from movement caused by stirring", "Calculate percentage change and identify controls and limitations"],
    sections: [
      { title: "Plan the potato investigation", paragraphs: [
        "Ask how the concentration of a sugar solution affects the mass of potato tissue. The independent variable is solution concentration. The dependent variable is percentage change in mass after a fixed time. Prepare labelled concentrations including distilled water. Use several concentrations rather than only ‘strong’ and ‘weak’, and record their units.",
        "Use equal-sized cylinders from the same potato where possible. A teacher should supervise cutting with a blade or cork borer. Blot each cylinder gently in the same way, measure its initial mass and place it in a measured volume of solution. Keep cylinder dimensions, solution volume, temperature and immersion time constant. Use at least three separate cylinders per concentration. Repeat measurements reveal variation; they are not a reason to erase an inconvenient result.",
        "After the chosen time, remove each cylinder, blot its surface consistently and measure its final mass. Surface solution left on a cylinder adds to the reading, so inconsistent blotting can disguise the tissue's change. Keep each cylinder's initial and final readings paired. Record the method before collecting results and do not eat laboratory samples.",
      ] },
      { title: "Turn the measurements into an explanation", paragraphs: [
        "Percentage change in mass = (final mass − initial mass) ÷ initial mass × 100. A positive result means a gain; a negative result means a loss. Calculate each replicate's percentage change and then the mean for that concentration. A table should identify concentration, initial mass, final mass and percentage change, with units in the headings. Plot concentration on the horizontal axis and mean percentage change on the vertical axis.",
        "In a sufficiently dilute solution, water enters living potato cells through their selectively permeable membranes by osmosis. In a sufficiently concentrated solution, water leaves them. Explain the direction using the water-concentration difference. The cell wall provides support; the cell membrane supplies selective permeability. An approximately zero change suggests no net water transfer under those conditions, not that individual water molecules have stopped moving.",
        "Estimate the zero-change concentration from the graph only within the tested range. Potato tissue contains several dissolved substances, so do not claim to have identified a particular sugar inside its cells. Unequal cylinders, damaged tissue, changing temperature and inconsistent blotting are limitations that can affect the interpretation.",
      ] },
      { title: "Observe diffusion without stirring", paragraphs: [
        "For a simple observation, place one small drop of food colouring carefully into still water and record how the coloured region changes over time. Keep the container still. The colouring spreads from its initially concentrated region. Stirring moves the water as a whole and can mix the colour rapidly; that is not a fair measurement of diffusion alone.",
        "A temperature comparison needs equal volumes, identical containers, equal drops and the same observation time. Warm water can also develop convection currents, so rapid spreading does not by itself prove a change caused only by diffusion. A teacher-prepared gel can reduce bulk fluid movement, but the gel type and concentration must then be controlled. Describe what the setup can demonstrate and which alternative explanations remain.",
      ] },
      { title: "Read a membrane experiment carefully", paragraphs: [
        "For dialysis or Visking tubing, record what is inside, what is outside and which substances the membrane allows through. An iodine colour change inside starch-filled tubing can show that iodine crossed the membrane. It does not show that starch crossed. Test the outside liquid for starch if that is the question being investigated.",
        "Before interpreting a mass or liquid-level change, check for leaks and tie the tubing securely. Explain osmosis using water movement, while explaining an iodine result using movement of iodine. A model membrane is useful evidence about selective passage, but it does not reproduce all the proteins and energy-dependent transport of a living cell.",
      ] },
    ],
    example: ["A potato cylinder changes from 2.50 g to 2.25 g. Calculate its percentage change and explain a likely cause in concentrated sugar solution.", "Change = 2.25 − 2.50 = −0.25 g. Percentage change = −0.25 ÷ 2.50 × 100 = −10%. Water left the cells by osmosis through selectively permeable membranes because the surrounding solution had a lower water concentration. This explanation assumes the method controlled surface liquid and other variables."],
    checks: [
      ["Why is percentage change useful when initial cylinder masses differ slightly?", "It expresses the change relative to each cylinder's starting mass. Equal dimensions and other controls are still needed."],
      ["Does zero net mass change mean that water molecules stopped crossing the membrane?", "No. Water can continue crossing in both directions at equal rates, giving no net movement."],
      ["Why should a diffusion observation not be stirred?", "Stirring causes bulk movement and mixing, so the observed spreading would not be attributable to diffusion alone."],
    ],
    sources: [syllabus, { title: "OpenStax: Passive transport", url: "https://openstax.org/books/biology-2e/pages/5-2-passive-transport" }],
  },
  {
    slug: "testing-light-and-chlorophyll", unit: "cells-and-ecology",
    title: "Testing the Need for Light and Chlorophyll", syllabusObjectiveCodes: ["A8", "A9"],
    introduction: "A starch test can reveal where a leaf made and stored carbohydrate. To use it as evidence for photosynthesis, begin with a plant whose old starch has been used up, change one condition and compare the regions of the same leaf.",
    objectives: ["Plan covered-leaf and variegated-leaf investigations", "Explain destarching and each stage of the starch test", "Link regional colour changes to a supported conclusion"],
    sections: [
      { title: "Start with a fair comparison", paragraphs: [
        "Keep a healthy plant in darkness long enough to use its previously stored leaf starch. The time needed depends on the plant and conditions; check a sample leaf rather than assuming that darkness for an arbitrary period guarantees destarching. An initial negative starch test helps establish the starting condition.",
        "To test light, cover a region of a leaf on both sides with opaque material, leaving another region exposed. Keep the leaf attached to the plant and provide light for an appropriate period. Both regions share the plant, water supply and much of their environment; the intended difference is whether light reaches them. Avoid injuring the leaf or overheating it.",
        "To investigate chlorophyll, use a destarched plant with a variegated leaf containing green and non-green regions. Draw or photograph the positions of the regions before removing the pigment. Expose the leaf to light. Later, compare the starch-test pattern with this original map. Comparing the same leaf helps control differences between unrelated plants.",
      ] },
      { title: "Understand the starch-test sequence", paragraphs: [
        "Boil the removed leaf briefly in water to kill it and disrupt its tissues. Then use ethanol to remove the chlorophyll so the test colour can be seen. Ethanol is flammable: a teacher must supervise, use a hot-water bath and keep all flames away. Do not heat ethanol directly over a burner. Wear the required eye protection and use suitable tools to handle hot glassware.",
        "Rinse the decolourised leaf in water to soften it, spread it on a pale surface and add iodine solution. Blue-black indicates starch; yellow-brown indicates that starch was not detected. Follow the school's laboratory procedure for quantities, heating and disposal. Removing green pigment is preparation for reading the test, not proof that photosynthesis happened.",
      ] },
      { title: "Match each result to its conclusion", paragraphs: [
        "If the uncovered part of a properly destarched leaf becomes blue-black while the covered region stays yellow-brown, the pattern supports a requirement for light to make starch under the tested conditions. If a variegated leaf's originally green regions turn blue-black while its non-green regions do not, the pattern supports the role of chlorophyll. Use the original green-region map, because ethanol removed that colour.",
        "Starch is a stored product derived from photosynthesis; iodine does not test directly for light, chlorophyll or oxygen. A leaf already containing starch, a loose cover that admits light, a poorly lit plant or an incomplete test can make conclusions uncertain. Repeat the investigation with a valid comparison rather than inventing the expected result. Green tissue can respire in light and darkness; making starch in light does not mean respiration has stopped.",
      ] },
    ],
    example: ["After iodine testing, both the covered and uncovered parts of a leaf turn blue-black. Can you conclude that light is unnecessary?", "No. Check whether the plant was fully destarched and whether light leaked under the cover. Previously stored starch could remain in both regions. Without a valid starting condition and treatment, this result does not establish that light is unnecessary."],
    checks: [
      ["Why record a variegated leaf's green regions before the test?", "Ethanol removes the chlorophyll, so the original map is needed to compare pigment location with the later starch pattern."],
      ["What is the comparison in a covered-leaf experiment?", "The uncovered region of the same destarched leaf, exposed to the same conditions except for the intended light difference."],
      ["Why is a blue-black region evidence of starch rather than a direct oxygen test?", "Iodine reacts with starch. Oxygen requires a different test; it cannot be identified from the iodine colour alone."],
    ],
    sources: [syllabus, { title: "OpenStax: Overview of photosynthesis", url: "https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis" }],
  },
  {
    slug: "observing-cells-and-tissues", unit: "cells-and-ecology",
    title: "Observing Cells and Tissues",
    syllabusObjectiveCodes: ["A2", "A5"],
    introduction: "Microscope work begins with careful observation. A clear biological drawing records the structures you can actually see, with labels that help another student understand the specimen.",
    objectives: ["Use a prepared slide or micrograph to compare cells and tissues", "Make a simple, accurate biological drawing", "Label visible structures and record magnification when it is supplied"],
    sections: [
      { title: "Set up a safe observation", paragraphs: [
        "Use a teacher-prepared slide or a clear micrograph of plant cells, animal cells or a tissue such as blood, muscle or nerve. Carry a microscope with two hands and follow the teacher's instructions for slides and lenses. Do not prepare a blood sample or another human tissue yourself.",
        "For a prepared slide, begin with the lowest-power objective. Centre the specimen and use the coarse focus only at low power; use fine focus as you increase magnification. Do not let the objective lens touch the slide. If a slide is cracked or a specimen leaks, stop and tell the teacher rather than handling it.",
        "For a micrograph, identify the scale bar or stated magnification before comparing sizes. A micrograph may show much more detail than a classroom microscope. Do not label a structure unless the image supports that identification.",
      ] },
      { title: "Draw what the specimen shows", paragraphs: [
        "Use a sharp pencil and clear continuous outlines. Make the drawing large enough to label, keep the proportions similar to the specimen, and leave out shading and artistic decoration. Add a title and label lines that touch the structure being named without crossing one another.",
        "Record the specimen, stain or image source and total magnification when supplied. If a scale bar is given, use it to estimate size only when its length can be read reliably. Do not invent a magnification for an unscaled image.",
        "Compare specimens by naming visible differences and similarities. A single prepared slide shows a small sample; it cannot represent every cell in a tissue or prove that all individuals have the same structure.",
      ] },
    ],
    example: ["A micrograph shows several long muscle fibres with dark bands. What should a careful drawing include?", "A large, clean outline of the visible fibres, any clearly visible bands, a title and labels for structures that can be identified from the image. It should not add nuclei or other details that are not visible."],
    checks: [
      ["Why begin with the lowest-power objective?", "It makes it easier to locate and centre the specimen before viewing a smaller field at higher power."],
      ["Should you add a label just because a structure is expected in that tissue?", "No. Label only structures supported by what the specimen or micrograph actually shows."],
      ["What should you do if the slide is cracked?", "Stop and tell the teacher; do not handle a damaged slide."],
    ],
    sources: [syllabus],
  },
  {
    slug: "breathing-model-and-exercise-investigation", unit: "respiration",
    title: "Modelling Breathing and Measuring Recovery",
    syllabusObjectiveCodes: ["B2.3", "B2.4"],
    introduction: "A simple model can show how changes in chest volume move air. A separate breathing-rate investigation helps you collect and interpret evidence about the body's response to activity.",
    objectives: ["Use a model to represent inhalation and exhalation", "Plan a fair breathing-rate comparison before and after light activity", "Record repeat readings, display them and state limits of the evidence"],
    sections: [
      { title: "Build and interpret a breathing model", paragraphs: [
        "A teacher may demonstrate a bottle-and-balloons model: two small balloons represent lungs, a Y-shaped tube represents the airway branches, and a flexible sheet over the open base represents the diaphragm. Pulling the sheet down increases the space inside the bottle and the lung balloons inflate; pushing it up reduces the space and they deflate.",
        "The model helps show a relationship between volume and air movement, but it is not a complete chest. The bottle is rigid, the sheet is not a contracting muscle, and the model does not show rib movement, pleural membranes or gas exchange. Describe both what it represents and what it leaves out. Use teacher-prepared equipment and do not stretch balloons over your face.",
      ] },
      { title: "Measure breathing rate safely", paragraphs: [
        "With teacher approval, a student who feels well and freely agrees can count breaths for one full minute while resting quietly. Repeat the resting measurement after a short pause. If the activity is suitable under school policy, use a brief, gentle activity such as walking on the spot, then count breaths for one minute at the same time points during recovery.",
        "Do not compete, push through discomfort or use strenuous exercise. A student may choose a seated observation role or analyse a supplied dataset instead. Stop if anyone feels unwell, dizzy, unusually breathless or distressed, and follow the school's established response. This class activity is not a health test.",
        "Keep the counting method, activity length, posture and timing consistent. Record every reading, including values that do not match the expected pattern. A table can show the resting rate and the recovery readings with time after activity. Repeats help reveal variation between trials and people.",
      ] },
      { title: "Graph and explain the pattern", paragraphs: [
        "Plot time after activity on the horizontal axis and breathing rate in breaths per minute on the vertical axis. Give the graph a descriptive title and use an even scale. Describe what happened in the measurements before explaining that active muscles need more oxygen and produce more carbon dioxide, which changes ventilation.",
        "Use the data collected by this group only. A small class sample does not establish a universal recovery time, and one person's readings do not diagnose fitness or disease. State differences between students, measurement uncertainty and any activity that was not completed.",
      ] },
    ],
    example: ["A student's rate is 14 breaths per minute at rest, 25 immediately after gentle activity and 16 three minutes later. Describe the result.", "The measured rate increased from 14 to 25 breaths per minute after activity, then decreased to 16 over three minutes. It was moving towards the resting value, but this short set of readings does not show when it fully returned or how another student would respond."],
    checks: [
      ["What does pulling the model's lower sheet down represent?", "An increase in chest volume during inhalation, which helps draw air into the lungs."],
      ["Why use the same activity and counting interval for each reading?", "To make comparisons fair and reduce changes caused by different methods."],
      ["Does a class breathing-rate activity diagnose a health condition?", "No. It is a learning investigation, not a medical test."],
    ],
    sources: [syllabus],
  },
  {
    slug: "reflex-and-reaction-time-investigation", unit: "coordination",
    title: "Investigating Reflexes and Reaction Time",
    syllabusObjectiveCodes: ["B6.5"],
    introduction: "A reflex is a rapid, automatic response to a stimulus. A ruler-drop activity measures a different response: a person notices a visual cue and chooses to catch the ruler.",
    objectives: ["Trace the pathway of a simple reflex", "Collect repeated ruler-drop measurements fairly", "Explain why reaction-time results differ and what they cannot prove"],
    sections: [
      { title: "Observe a reflex respectfully", paragraphs: [
        "A reflex action is a rapid, automatic response. A knee-jerk is a spinal reflex and the pupil's response to bright light is a cranial reflex. Use a labelled reflex-arc diagram to trace receptor, sensory neurone, central connection, motor neurone and effector where these are included in the example.",
        "A knee-jerk demonstration is optional and must be performed gently by a teacher who knows the school procedure, with the student's agreement. Never strike hard, repeat a painful stimulus or use a classroom demonstration to assess a person's health. If no supervised demonstration is available, study a supplied diagram or video instead.",
      ] },
      { title: "Use a falling ruler to compare responses", paragraphs: [
        "Work in pairs. One student holds a ruler vertically with the zero mark level with the catching student's open thumb and finger. Without warning the exact moment, the holder releases it. The catcher closes their fingers as soon as they see the ruler fall. Record the centimetre mark at the top of the fingers, then reset the ruler.",
        "Agree on a fixed number of practice and measured trials. Keep the same hand, starting position, ruler and instructions. Give every student the option to observe, record or use a simulated dataset instead of being tested. Do not publish names or rank students; reaction-time results vary and should not be used to label anyone as slow or unsafe.",
        "Compare repeated distances using a mean or median and describe the spread. A smaller distance means the ruler travelled less before it was caught in this setup. The activity includes seeing, attention, decision and movement, so it does not isolate a single nerve or measure an exact clinical reaction time.",
      ] },
    ],
    example: ["One student catches the ruler after drops of 12 cm, 9 cm and 15 cm. Why should all three readings be kept?", "Keeping every reading shows the student's variation across trials. The results can be summarised with a mean or median; removing an inconvenient value without a reason would distort the evidence."],
    checks: [
      ["Is catching a falling ruler the same as a knee-jerk reflex?", "No. Catching the ruler involves noticing a visual cue and choosing a movement; the knee-jerk is an automatic spinal reflex."],
      ["Why keep repeated measurements?", "They show natural variation and make a summary more dependable than a single trial."],
      ["Can ruler-drop distances diagnose a student's fitness or nervous-system health?", "No. This simple classroom activity is affected by attention, practice and movement as well as reaction time."],
    ],
    sources: [syllabus],
  },
  {
    slug: "modelling-dna-chromosomes-and-cell-division", unit: "heredity",
    title: "Modelling DNA, Chromosomes and Cell Division",
    syllabusObjectiveCodes: ["C1", "C2", "C4"],
    introduction: "A simple model can make chromosome movement easier to follow. Keep track of what each material represents, and remember that a classroom model shows selected features rather than every molecular detail.",
    objectives: ["Build a simple DNA and chromosome representation", "Model the chromosome movements in mitosis and meiosis", "Compare what the models show with the real processes"],
    sections: [
      { title: "Represent DNA and chromosomes", paragraphs: [
        "Use paper strips, coloured beads or another clean, low-cost classroom material. Make two long strips to represent the sugar-phosphate sides of DNA and paired coloured pieces to represent bases. Use a consistent colour key for the complementary base pairs, and label the key so another student can read the model.",
        "Twist or fold the paired strips gently to represent a DNA double helix. Use a second simple representation to show a long DNA molecule packed into a chromosome. A gene is a section of DNA; an allele is one version of a gene. A chromosome model should not suggest that each gene is a separate bead or that DNA itself is shaped like a rod.",
        "State that the model is not to scale and leaves out chemical bonds, proteins and the full three-dimensional structure. The purpose is to trace organisation and movement, not to reproduce molecular dimensions.",
      ] },
      { title: "Model mitosis and meiosis", paragraphs: [
        "For mitosis, begin with a replicated chromosome made of two identical sister chromatids joined at a centromere. Place the chromosome at the cell equator, then move sister chromatids to opposite poles. Show the two resulting nuclei with matching chromosome sets. This model follows one chromosome pair; it does not show all chromosomes in a human cell.",
        "For meiosis, use two colours to distinguish a homologous pair. In the first division, move homologous chromosomes into different cells. In the second division, separate sister chromatids. Show four haploid products, each with one chromosome from the homologous pair. If modelling crossing over, swap matching sections between non-sister chromatids and explain that the model illustrates an exchange of genetic material.",
        "Keep the model's starting chromosome number consistent and count centromeres when comparing chromosome number. DNA is copied before both processes; mitosis produces two nuclei with the same chromosome number, while meiosis produces haploid products after two divisions. Do not use the model to imply that every gamete is genetically identical.",
      ] },
    ],
    example: ["A student separates sister chromatids during the first meiotic division. What needs correcting?", "Homologous chromosomes separate during meiosis I. Sister chromatids stay together until meiosis II, when they move apart."],
    checks: [
      ["What joins two sister chromatids in the classroom chromosome model?", "The centromere."],
      ["What separates in meiosis I?", "Homologous chromosomes separate into different cells."],
      ["Name one limitation of a bead or paper model.", "It is not to scale and cannot show the real chemical structure or all of the molecular interactions."],
    ],
    sources: [syllabus,
      { title: "OpenStax Biology 2e: DNA structure and sequencing", url: "https://openstax.org/books/biology-2e/pages/14-2-dna-structure-and-sequencing" },
      { title: "OpenStax Biology 2e: The process of meiosis", url: "https://openstax.org/books/biology-2e/pages/11-1-the-process-of-meiosis" },
    ],
  },
  {
    slug: "field-study-and-variation-data", unit: "investigations",
    title: "Field Studies and Variation Data",
    syllabusObjectiveCodes: ["A12", "C8"],
    introduction: "Sampling gives students a manageable way to study a habitat or compare biological measurements. A clear sampling plan, respectful observation and honest record keeping matter more than collecting a large amount of data.",
    objectives: ["Plan a simple study of a local terrestrial or aquatic habitat", "Compare categories and continuous measurements without exposing personal information", "Use a suitable table or graph and qualify conclusions"],
    sections: [
      { title: "Study a Caribbean habitat", paragraphs: [
        "Choose a safe area approved by the teacher, such as a school garden, roadside verge set back from traffic or a permitted section of a mangrove boardwalk. State the question and the part of the habitat being sampled. A quadrat can help estimate plant frequency in small ground plots; a marked transect can support observations across a visible habitat change.",
        "Use the same quadrat size, sampling rule and organism categories at each location. Record what you observe, where and when, and note conditions that might affect the pattern. Do not enter water, climb, handle wildlife, remove plants or disturb nests. Check weather, tides and access with the teacher, stay with the group and follow local site rules. If the location is unsafe, use a provided dataset or photographs.",
        "A sample describes the places and times actually observed. Convenience sampling may miss less accessible parts of the habitat. Counts can vary with season, observer and identification skill, so explain those limits instead of claiming the sample describes every Caribbean ecosystem.",
      ] },
      { title: "Compare variation using respectful data", paragraphs: [
        "Discontinuous data fall into distinct categories, such as blood group in a suitable published dataset. Continuous data form a measured range, such as hand span or finger length. For a class activity, use a non-sensitive measurement such as hand span, explain the measuring method, obtain agreement and record anonymous values only. Students may decline without giving a reason.",
        "Keep the instrument, body position, units and measurement points consistent. A frequency table and bar chart suit categories; grouped continuous measurements can be shown in a histogram. Do not infer that a trait is controlled by one gene just because the measurements form categories. Height, for example, is influenced by both inherited and environmental factors.",
        "Do not collect diagnoses, blood groups, genetic information or photographs of students for this exercise. A published or teacher-supplied anonymous dataset is an appropriate alternative. Report the sample size and avoid identifying individuals in tables or graphs.",
      ] },
    ],
    example: ["A sample has 12 plants in one garden quadrat and 3 in another. What can you conclude?", "The observed plant count was higher in the first sampled quadrat than in the second. More randomly or systematically selected quadrats would be needed before describing the wider garden, and the counts do not by themselves explain why the plants differed."],
    checks: [
      ["Why use the same quadrat size at every sample point?", "So the areas and counts are comparable."],
      ["What graph can compare named categories such as handedness?", "A bar chart, with a clear title and labelled categories."],
      ["Why should students be able to decline a class measurement?", "Participation should be voluntary, and a student can use a supplied dataset or take a recording role instead."],
    ],
    sources: [syllabus],
  },
];
