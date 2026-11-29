// SPARK-authored, source-bound teaching rubric for May/June 2021 Paper 2.
// It is not an official CXC mark scheme and does not approve score publication.
const rows = [
  ["q1-p1", ["Baby expelled head first: 3.", "Oxytocin release: 1.", "Contractions move baby through cervix and vagina: 2.", "Placenta expelled: 4."]],
  ["q1-p2", ["Gives one reliable birth-control method (for example, condom, implant, IUD, injection or correctly used pill).", "Gives a second distinct reliable method."]],
  ["q1-p3", ["Uses a suitable title identifying live-birth rates by country and clinic attendance.", "Labels the country/category axis.", "Labels the vertical axis with live births per 100 women.", "Uses an even scale and a clear key distinguishing the two groups.", "Plots paired bars accurately for Grenada (60, 46), Guyana (45, 35), Jamaica (75, 55), Trinidad and Tobago (85, 62), and Suriname (26, 46)."]],
  ["q1-p4", ["Identifies Trinidad and Tobago (85 live births per 100 women attending clinics)."]],
  ["q1-p5", ["Gives one plausible reason, such as underlying health complications, access or quality of care, or factors outside clinic attendance; does not claim the table proves a cause."]],
  ["q1-p6", ["Gives a plausible health benefit of breastfeeding for the mother, such as helping the uterus contract after birth.", "Gives a plausible benefit for the baby, such as suitable nutrition or protective antibodies."]],
  ["q2-p1", ["States that the arrows show the direction of energy transfer from food to consumer."]],
  ["q2-p2", ["Identifies cellular respiration at organism Y: oxygen is used and carbon dioxide is released."]],
  ["q2-p3", ["Identifies organism Y as the primary consumer.", "Identifies organism X as the producer."]],
  ["q2-p4", ["Includes Croton plant as the first organism.", "Places mealy bugs after Croton plant.", "Places ladybugs after mealy bugs.", "Places frog after ladybugs.", "Places garden snake after frog, with arrows pointing from food to consumer."]],
  ["q2-p5", ["Names bacteria as one decomposer type.", "Names fungi as a second decomposer type."]],
  ["q2-p6", ["Explains that decomposition releases mineral nutrients into the soil.", "Links uptake of these nutrients by Croton roots to plant growth.", "Does not imply the dead snake should be handled unsafely."]],
  ["q2-p7", ["States no; a simplified food chain would usually support fewer snakes than frogs because less energy is available at higher trophic levels."]],
  ["q3-p1", ["Identifies B as the coiled sweat gland.", "For A, accepts a correct skin structure at the source pointer; the scan does not show the pointer clearly enough to require one unique label."]],
  ["q3-p2", ["Selects negative feedback.", "Selects control of body temperature."]],
  ["q3-p3", ["States that increased carbon dioxide lowers blood pH / is detected by chemoreceptors.", "States that breathing rate increases."]],
  ["q3-p4", ["Explains that alcohol inhibits antidiuretic hormone release.", "Links reduced kidney water reabsorption to production of more dilute urine."]],
  ["q3-p5", ["Links water loss/dehydration or increased blood concentration to the thirst response.", "Explains that the body signals a need to replace water."]],
  ["q3-p6", ["Recognises the vignette does not establish one glucose direction; accepts a justified conditional response rather than forcing an unsupported rise or fall."]],
  ["q3-p7", ["For high blood glucose, identifies insulin and increased uptake/storage; for low glucose, identifies glucagon and release/production of glucose.", "Matches the stated hormone response to the direction the student reasonably identifies, while recognising the prompt is underdetermined."]],
  ["q3-p8", ["Does not diagnose diabetes from the vignette alone; identifies a plausible cause such as dehydration, disrupted sleep or altered glucose for dizziness/lethargy.", "Links the symptoms to the proposed cause without treating the scenario as sufficient clinical evidence."]],
  ["q4-p1", ["Numbers removal of non-biodegradable material as 1.", "Retains grit/sand settling as 2, as supplied.", "Numbers aeration as 3.", "Numbers microbial breakdown as 4."]],
  ["q4-p2", ["States one human activity that can harm water supplies.", "States a distinct second activity."]],
  ["q4-p3", ["Identifies pathogens from human/animal waste or a comparable biological contaminant.", "Identifies a second plausible contaminant, such as pesticides, fertilizer or fuel."]],
  ["q4-p4", ["Names one plausible flood-associated disease and a plausible route.", "Names a distinct second disease.", "Names a distinct third disease."]],
  ["q4-p5", ["Recommends one practical disease-prevention precaution.", "Recommends a distinct second precaution.", "Recommends a distinct third precaution.", "Recommends a distinct fourth precaution."]],
  ["q5-p1", ["Identifies ribs as one chest-region bone.", "Identifies sternum or another correctly named chest-region bone."]],
  ["q5-p2", ["Gives one skeleton function other than movement.", "Gives a distinct second function."]],
  ["q5-p3", ["Describes hinge movement mainly in one plane (for example, flexion and extension).", "Describes ball-and-socket movement in multiple directions and/or rotation."]],
  ["q5-p4", ["States that ligaments connect bone to bone.", "States that tendons connect muscle to bone.", "Explains ligament stabilisation of a joint or tendon transmission of muscle force.", "Explains a further accurate difference in role or attachment.", "Recognises that sharing connective-tissue composition does not make the structures functionally identical."]],
  ["q5-p5", ["Suggests osteoarthritis or another plausible joint condition.", "Explains a relevant mechanism, such as cartilage wear/damage reducing cushioning and smooth movement.", "Gives a plausible contributing factor without claiming certainty from the limited case.", "Links the mechanism to pain, stiffness or reduced mobility."]],
  ["q6-p1", ["Gives a valid continuous-variation example, such as height.", "Gives a valid discontinuous-variation example, such as ABO blood group."]],
  ["q6-p2", ["Explains one importance of genetic variation to survival/adaptation or natural selection.", "Gives a distinct importance or explains its contribution to population change over generations."]],
  ["q6-p3", ["Names dengue as a disease transmitted by Aedes aegypti.", "Names a distinct mosquito-borne disease with a suitable vector (for example, Zika, chikungunya or yellow fever)."]],
  ["q6-p4", ["Explains that water storage during dry periods can create breeding sites for Aedes mosquitoes.", "Links infected mosquito bites to disease spread and treats the source's forecast as a scenario, not verified current evidence.", "Gives a distinct valid link, such as eggs surviving in suitable containers or later rains supporting breeding."]],
  ["q6-p5", ["Explains one plausible hygiene-related health risk without shaming the child.", "Explains a distinct second plausible health risk.", "Explains a distinct third plausible health risk.", "Links each risk to a sensible mechanism and avoids claiming poor hygiene causes every infection.", "Provides a further relevant, non-stigmatizing explanation.", "Provides a distinct relevant explanation or health consequence."]],
];

export const HSB_2021_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "996b5873b6884fd18a60474a269776d3ade47dbfa48f1e63ed49e3df1f8d73ec";

export function verifyHsb2021MjP2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-2021-mj-p2" || paper?.source?.filename !== "CSEC Human and Social Biology P2 2021 MJ.pdf" || paper?.source?.authoredSchemeId !== "HSB-P2-2021-MJ-SPARK-AUTHORED") issues.push("Source identity mismatch.");
  if (parts.length !== 36 || paper.questions.length !== 6) issues.push("Expected all six questions and 36 source response parts.");
  for (const part of parts) {
    const key = HSB_2021_MJ_P2_MARKING_CRITERIA[part.id.replace("hsb-2021-mj-p2-", "")];
    if (!key || key.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or model guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.authoredBySpark !== true || item.sourceSchemeVerified !== false || item.marks !== 1)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || paper?.source?.authoredSchemeSourceSha256 !== sourceSha256) issues.push("Incorrect paper total or source fingerprint.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
