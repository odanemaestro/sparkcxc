import figures from "./hsbArchiveFigures.json";
import { HSB_2011_MJ_P2_MARKING_CRITERIA } from "./hsbArchive2011Paper2AuthoredScheme";

const sitting = "2011-mj-p2";
const art = figures[sitting];
const questions = [
  { parts: [
    ["(a)(i)", "The Caribbean region often experiences outbreaks of dengue, and sometimes malaria.\n\nName the vector that transmits\n\na) dengue\nb) malaria.", 2, { responseLabels: ["a) Dengue", "b) Malaria"] }],
    ["(a)(ii)", "The organism that causes malaria is plasmodium.\n\nName the organism that causes dengue.", 1],
    ["(a)(iii)", "State TWO signs or symptoms of dengue.", 2],
    ["(a)(iv)", "Identify ONE method of preventing the spread of dengue.", 1],
    ["(b)(i)", "Figure 1 shows the trend in tourist arrivals for two Caribbean countries, and Table 1 shows the data for the outbreak of the flu in Country X and Country Y.\n\nThe data for Country Y in Table 1 has been plotted on Figure 2 on page 5. Plot the data for Country X on the same grid in Figure 2.", 4, {
      figures: [art["tourist-arrivals"]], table: {
        caption: "Table 1: Number of persons affected by the flu each month", rowHeading: "Month",
        columns: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sept", "Oct", "Nov"], rows: [
          ["Country X", "300", "600", "1200", "900", "600", "300", "100", "50", "50", "400", "100", "50"],
          ["Country Y", "200", "400", "800", "1600", "1200", "700", "400", "100", "50", "50", "50", "50"],
        ],
      }, drawing: true, background: art["flu-graph"], drawingLabel: "Country X flu graph drawing area for Question 1",
      drawingInstructions: "Plot Country X on the given grid with a mouse or touch. Keep the given Country Y line. Use the answer box for notes or to describe your plotted points and line.",
    }],
    ["(b)(ii)", "Describe the trend in the population contracting the flu virus in Country X and Country Y.", 3, { responseLabels: ["Country X", "Country Y"] }],
    ["(b)(iii)", "Examine the graphs in Figure 1 and Figure 2. Describe the relationship between tourist arrivals and the spread of the flu virus in both countries.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Peggy has been eating three meals a day and still feels weak and tired. She goes to the clinic and her doctor tells her that she could be lacking some vitamins and minerals.\n\nList TWO vitamins other than vitamin A, and ONE mineral that could be lacking in Peggy’s diet.", 3, { responseLabels: ["Vitamins", "Mineral"] }],
    ["(a)(ii)", "Name a water-soluble vitamin.", 1],
    ["(a)(iii)", "Name ONE nutrient other than a vitamin or mineral that could be lacking in Peggy’s diet which could cause her to feel weak and tired.", 1],
    ["(a)(iv)", "Identify the end-product of the digestion of the nutrient named in (a) (iii) above.", 1],
    ["(b)(i)", "Figure 3 is a diagram of part of the human alimentary tract.\n\nState ONE function of EACH of the parts labelled A and B in Figure 3.", 2, { figures: [art["alimentary-tract"]], responseLabels: ["A", "B"] }],
    ["(b)(ii)", "Peggy’s pharmacist suggests that she may need some amino acids in her diet so she adopts a protein-rich diet.\n\nDescribe the digestion of proteins in the stomach and the small intestine.", 5, { responseLabels: ["Stomach", "Small intestine"] }],
    ["(b)(iii)", "Suggest TWO benefits of amino acids to Peggy’s body.", 2],
  ] },
  { parts: [
    ["(a)(i)", "Mary and Suresh are playing with mummy’s perfume in the bedroom. Mummy smells the perfume as she is preparing dinner in the kitchen.\n\nName the process that allows the scent of the perfume to travel from the bedroom to the kichen.", 1],
    ["(a)(ii)", "How does the process in (a) (i) above differ from osmosis?", 2],
    ["(b)(i)", "Define the term ‘active transport’.", 2],
    ["(b)(ii)", "State ONE part of the body where active transport occurs.", 1],
    ["(b)(iii)", "Name the part of the cell where active transport takes place.", 1],
    ["(c)(i)", "Anna-Nicole has difficulty breathing after running long distances. She has been told that she may have problems with her circulation.\n\nSuggest how problems with her pulmonary circulation could account for her symptoms.", 3],
    ["(c)(ii)", "The heart is a four-chambered organ whose walls are made up almost entirely of muscles.\n\nHow would a problem associated with the walls of the heart affect the systemic circulation?", 3],
    ["(c)(iii)", "Another component of the circulatory system is the lymphatic system.\n\nState TWO functions of the lymphatic system.", 2],
  ] },
  { prompt: "Figure 4 shows part of the respiratory system of a human being.", figures: [art["respiratory-system"]], parts: [
    ["(a)(i)", "Label the diagram at the points marked A, B and C.", 3, { responseLabels: ["A", "B", "C"] }],
    ["(a)(ii)", "Fill in the blank spaces in the following sentence.\n\nOn breathing in, the ribcage moves __________ and __________ while the diaphragm __________.", 3, { responseLabels: ["First blank", "Second blank", "Third blank"] }],
    ["(b)(i)", "Mr Speedy, a middle-aged man, decides to train for a sprint competition. Since retiring from sports, Mr Speedy has become a heavy smoker. He sets off on a 100 m sprint but by the halfway mark he experiences pain in his legs and sides. He cannot complete the sprint. He remains bent over, breathing through his mouth for several minutes.\n\nSuggest how the changes in the process of respiration (aerobic and anaerobic) might be responsible for Mr Speedy being unable to complete the sprint.", 2],
    ["(b)(ii)", "Explain why his heart rate increases during the sprint.", 2],
    ["(b)(iii)", "Account for the pain in his leg muscles.", 2],
    ["(b)(iv)", "Explain why Mr Speedy has to breathe through his mouth.", 2],
    ["(b)(v)", "How does Mr Speedy’s smoking contribute to his inability to complete the sprint?", 1],
  ] },
  { prompt: "Figure 5 shows part of the human female reproductive system, and Figure 6 shows part of the human male reproductive system.", parts: [
    ["(a)", "(i) Label the oviduct and vagina on Figure 5.\n\n(ii) Label the prostate gland and the urethra on Figure 6.\n\n(iii) Concerning the passage of gametes and urine, state ONE major difference between the male and female reproductive systems.", 6, {
      drawing: true, background: art["reproductive-systems"], drawingLabel: "Reproductive system labelling area for Question 5",
      drawingInstructions: "Label the two diagrams with a mouse or touch. You can also describe the label positions below. Give the difference requested in part (iii) in its answer field.",
      responseLabels: ["(i) Oviduct and vagina — label positions", "(ii) Prostate gland and urethra — label positions", "(iii) Difference"],
    }],
    ["(b)", "Vishana is nine months pregnant and has been told that it is almost time for her to deliver her baby. Describe the THREE stages of the birth process.", 5],
    ["(c)", "Vishana is fearful of becoming pregnant again too soon but is undecided about using contraceptives because she believes her baby may be harmed.\n\n(i) Suggest ONE natural method of birth control and give ONE disadvantage of using this method.\n\n(ii) State TWO benefits of family planning to a country.", 4, { responseLabels: ["(i) Method and disadvantage", "(ii) Benefits"] }],
  ] },
  { parts: [
    ["(a)", "(i) State what is meant by EACH of the following terms:\n\n– Biodegradable\n– Landfill\n– Sewage\n– Pollutant\n\n(ii) Identify TWO ways of decreasing the volume of solid waste, other than by reducing the production of such waste.", 6, { responseLabels: ["Biodegradable", "Landfill", "Sewage", "Pollutant", "(ii) Two ways of decreasing volume"] }],
    ["(b)", "Explain how the proper construction and location of pit latrines contribute to improved health in communities without pipe-borne water supplies.", 4],
    ["(c)", "Persons in a remote community have heard about an outbreak of cholera and they need information. Write the information that should be put in a brochure to advise this community about\n\n– how the disease is caused\n– signs and symptoms of the disease\n– ways to avoid contracting the disease.", 5],
  ] },
];

const answerGuidance = [
  [
    "Dengue is transmitted mainly by infected female Aedes aegypti mosquitoes; malaria by infected female Anopheles mosquitoes. The mosquito is a vector, not the organism that causes the disease.",
    "Malaria is caused by Plasmodium parasites. Dengue is caused by dengue virus.",
    "Dengue symptoms can include fever, severe headache, pain behind the eyes, muscle/joint pain, nausea or rash. Give two plausible symptoms; symptoms alone do not diagnose dengue.",
    "Remove/cover standing-water containers where Aedes mosquitoes breed, use approved vector-control measures, or prevent bites with screens/repellent/protective clothing. One appropriate method is sufficient.",
    "Plot Country X from December through November. The table gives people, but Figure 2's vertical axis is in hundreds, so plot 3, 6, 12, 9, 6, 3, 1, 0.5, 0.5, 4, 1, 0.5 respectively. Use the existing Country Y curve as shown; retain the axis unit and Country X key. This unit conversion is essential.",
    "Country X rises from December to a March peak, then falls to low levels by July, rises again in October, and falls by November. Country Y rises sharply to a March peak, then declines through the year to very low values. Compare the overall peaks and subsequent decline.",
    "Tourist arrivals peak before or around some increases in flu cases, and cases later decline; the patterns may be associated, but the graphs do not prove tourism caused transmission. Other transmission, reporting, population and timing factors are not controlled.",
  ],
  [
    "Examples include vitamins C and B-group, plus a mineral such as iron, calcium or iodine. The vignette cannot identify a specific deficiency without assessment.",
    "Vitamin C is water-soluble; B vitamins are also water-soluble.",
    "Protein is a plausible nutrient that can be lacking and may contribute to weakness; accept carbohydrate or another suitable nutrient if explained.",
    "If protein was named, its digestion produces amino acids. If carbohydrate was named, the end product is a simple sugar such as glucose. Keep the answer linked to part (iii).",
    "A is the stomach, which churns food and begins protein digestion using acid and pepsin. B is the small intestine, where digestion is completed and nutrients are absorbed through villi.",
    "In the stomach, hydrochloric acid creates acidic conditions and pepsin breaks proteins into shorter peptides. In the small intestine, pancreatic proteases and intestinal peptidases continue digestion to amino acids, which are absorbed through villi into blood.",
    "Amino acids build and repair body proteins, enzymes, hormones and other molecules. Give two valid roles.",
  ],
  [
    "The scent spreads by diffusion: perfume molecules move from a region of higher concentration near the bottle to lower concentration through air.",
    "Diffusion is movement of particles down their concentration gradient and does not require a partially permeable membrane. Osmosis is net movement of water through a selectively permeable membrane from higher water potential/dilute solution to lower water potential/more concentrated solution.",
    "Active transport is movement of substances across a membrane against a concentration gradient using energy (ATP) and carrier proteins.",
    "Examples include absorption of glucose or mineral ions in the small intestine, or mineral-ion uptake by root hair cells. Name one real body location.",
    "Active transport uses carrier proteins in the cell-surface/plasma membrane; it is not a process that occurs in one organelle only.",
    "Pulmonary circulation carries blood from the right side of the heart to the lungs for gas exchange and returns oxygenated blood to the left side. Poor lung blood flow or oxygenation can reduce oxygen delivery to tissues and cause breathlessness/fatigue.",
    "If heart muscle cannot contract effectively, less oxygenated blood is pumped through systemic circulation to organs and muscles; blood pressure/perfusion may fall and exertion can cause fatigue or breathlessness.",
    "The lymphatic system returns excess tissue fluid/proteins to blood, absorbs dietary fats from the intestine, and supports immune defence by transporting lymphocytes/filtering pathogens. Give two functions.",
  ],
  [
    "A is the trachea, B is a bronchus, and C is the alveolar region/air sacs shown in the lungs. Follow the figure's leader lines.",
    "During inhalation the ribcage moves up and out, and the diaphragm contracts and flattens/moves down. This increases thoracic volume and draws air in.",
    "During a short sprint the muscles need more ATP. Aerobic respiration may not supply it quickly enough, so anaerobic glycolysis contributes less ATP and produces lactate; fatigue and oxygen debt may limit performance. Smoking can further impair oxygen delivery.",
    "Heart rate rises to deliver more oxygen and glucose to working muscles and carry away carbon dioxide and heat.",
    "Intense exercise can cause temporary burning/fatigue associated with high metabolic demand and metabolite accumulation. Lactate is cleared after exercise; it is not the sole cause of delayed-onset muscle soreness.",
    "Mouth breathing increases airflow during exertion when demand is high; nasal breathing also filters, warms and humidifies air. Persistent difficulty breathing needs medical assessment.",
    "Smoking can impair gas exchange and oxygen transport: carbon monoxide binds haemoglobin, while smoke damages airways/lung tissue. This can reduce exercise capacity.",
  ],
  [
    "On the female diagram, label the oviduct (fallopian tube) and vagina. On the male diagram, label the prostate gland below the bladder around the urethra, and the urethra as the tube carrying urine/semen out through the penis. State a clear difference: in males the urethra carries urine and semen at different times; in females the urethra and reproductive passage are separate.",
    "The three stages are cervical dilation, expulsion/delivery of the baby, and delivery of the placenta (afterbirth). Describe the key event in each stage.",
    "A natural method could be fertility-awareness/rhythm or lactational amenorrhoea when strict criteria are met. A disadvantage is that it can be less reliable and requires correct, consistent use; fertility can return and breastfeeding is not automatically contraceptive. Family planning can support maternal/infant health and help households/countries plan education, resources and services. Use neutral, informed-choice language and do not imply all contraception harms a breastfed baby.",
  ],
  [
    "Biodegradable material can be broken down by microorganisms; a landfill is a managed site for waste disposal; sewage is wastewater containing human excreta and other wastes; a pollutant is a harmful substance/energy in the environment. Reduce volume after production through recycling, composting or reuse; give two methods.",
    "A well-designed pit latrine is safely sited away from wells/watercourses and flood zones, has a stable slab and cover, protects groundwater, limits flies/odour and is emptied/managed safely. Explain how each feature reduces faecal contamination and disease.",
    "Cholera is caused by ingesting food or water contaminated with Vibrio cholerae. It can cause profuse watery diarrhoea, vomiting and rapid dehydration. Advise safe drinking water (boiling/approved disinfection), handwashing with soap, sanitation, safe food preparation and prompt medical care/rehydration. Give prevention measures without implying casual person-to-person spread.",
  ],
];

export default {
  id: `hsb-${sitting}`, paper: 2, year: 2011, session: "MJ", title: "May/June 2011 · Paper 2",
  duration: 120, totalMarks: 90, allQuestions: true,
  instructions: "Answer all six questions in the two sections. Each question is worth 15 marks. Use the figures and table where indicated.",
  source: {
    filename: "CSEC Human and Social Biology P2 2011 MJ.pdf",
    uniqueQuestionPdfPages: [[3, 4, 5], [6, 7], [8, 9], [10, 11], [12, 13, 14], [15, 16, 17]],
    transcriptionVerified: true, figuresVerified: true, gradingVerified: true, answerKeyAuthored: true,
    authoredSchemeId: "HSB-P2-2011-MJ-SPARK-AUTHORED",
    authoredSchemeSourceSha256: "6a5f832283b21b4ba09d7ebf4103ce93169f6693cb6e835ae5a0272d1baddd06",
    scientificReviewSources: [
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/dengue-and-severe-dengue", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "1(a)-1(a)(iv)", note: "Dengue is caused by a virus and is transmitted mainly by infected female Aedes mosquitoes; symptoms vary." },
      { url: "https://www.who.int/news-room/questions-and-answers/item/q-a-on-rts-s-malaria-vaccine", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "1(a)(i), 6(c)", note: "WHO malaria vaccine recommendations and vector/disease distinctions; vaccines are part of endemic-area control rather than a universal guarantee." },
      { url: "https://www.who.int/en/news-room/fact-sheets/detail/cholera", publisher: "World Health Organization", reviewed: "2026-11-21", appliesTo: "6(c)", note: "Cholera is caused by contaminated food/water; safe water, sanitation and hygiene prevent transmission." },
    ],
    editorialNotes: [
      "The cover explicitly specifies six compulsory 15-mark questions. Do not apply the older January 2011 choice rule to this May/June sitting.",
      "The flu table gives counts of people, while Figure 2's vertical axis is in hundreds. Country Y is already plotted; only Country X should be added by the student.",
      "Question 1(b)(iii) supports a description of the supplied relationship, not proof that tourist arrivals alone caused the flu outbreak.",
      "Question 3(a)(i) prints ‘kichen’; preserve this source spelling. The school model concerns diffusion of perfume vapour, although bulk air movement can contribute in a real house.",
      "Question 4(b)(iii) needs reviewed guidance about acute exercise-related muscle discomfort and anaerobic metabolism, without teaching that lactate explains all exercise pain or delayed-onset muscle soreness.",
      "The source prints combined allocations for 5(a), 5(c) and 6(a). Keep the sub-items together under their printed marks; do not invent separate sub-item allocations.",
      "Figures 5 and 6 share one figure-only crop for the joint labelling response. Both original captions stay digital. No marks or neighbouring question text are included in the crop.",
      "Question 5(c) preserves the character's concern rather than asserting that all contraceptives harm a baby. Review must distinguish methods, breastfeeding context and current individual clinical advice.",
      "SPARK-authored per-mark criteria cover all 35 response parts and 90 marks. Country X's raw flu counts are correctly divided by 100 for the graph axis; travel/flu patterns remain observational. Respiratory and digestive labels and current dengue, malaria and cholera facts are reviewed. This is not an official CXC scheme; written grading remains disabled pending V2 calibration.",
      "Internal archive review checked all 35 prompts against the digitized source, the 90-mark structure, the source figures and graph instructions, and each SPARK-authored criterion. No official CXC key was supplied; this is an internally reviewed teaching guide, not an official mark scheme.",
    ],
  },
  questions: questions.map(({ parts, ...question }, index) => ({
    ...question, id: `hsb-${sitting}-q${index + 1}`, number: index + 1, group: index < 4 ? 1 : 2,
    parts: parts.map(([label, prompt, marks, response], partIndex) => ({
      id: `hsb-${sitting}-q${index + 1}-p${partIndex + 1}`, label, prompt, marks,
      guidance: answerGuidance[index][partIndex],
      authoredMarkingCriteria: (HSB_2011_MJ_P2_MARKING_CRITERIA[`q${index + 1}-p${partIndex + 1}`] || []).map(description => ({
        marks: 1, description, authoredBySpark: true, sourceSchemeVerified: false,
      })),
      ...response,
    })),
  })),
};
