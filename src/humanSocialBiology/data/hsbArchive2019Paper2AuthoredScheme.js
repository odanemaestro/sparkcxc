// SPARK-authored source-specific marking guide for May/June 2019 Paper 2.
// This is not an official CXC scheme and does not release student scores.
const rows = [
  ["q1-p1", ["Defines abortion as ending/termination of an established pregnancy, using neutral language.", "Clarifies that this is distinct from contraception and avoids an imposed legal/moral judgment."]],
  ["q1-p2", ["Names miscarriage/spontaneous abortion."]],
  ["q1-p3", ["Explains that contraception prevents pregnancy/conception.", "Explains abortion ends an established pregnancy, so it is not contraception."]],
  ["q1-p4", ["States one possible disadvantage of a medical abortion, such as cramping, bleeding or follow-up.", "States one clinically/contextually plausible circumstance it may be considered, without asserting a universal rule or false severe effect."]],
  ["q1-p5", ["States one visible difference between the with-AIDS and without-AIDS projected population bars.", "States a distinct visible difference and bases it on the historical model rather than current country data."]],
  ["q1-p6", ["Gives one plausible explanation for one stated difference in the model.", "Gives a distinct plausible explanation for the other difference without treating the projection as observed proof."]],
  ["q1-p7", ["Explains one socioeconomic effect of deaths in working/reproductive ages.", "Explains a distinct effect on households, children or care.", "Explains a distinct effect on health services, productivity or the wider economy without stigma."]],
  ["q1-p8", ["Reads the earliest age band where the two plotted populations are approximately equal from the source scale."]],
  ["q2-p1", ["States that both are passive processes/net movement down a gradient.", "States that neither directly requires metabolic energy."]],
  ["q2-p2", ["Explains one correct difference between osmosis and active transport.", "Explains the contrasting membrane/energy/gradient mechanism accurately."]],
  ["q2-p3", ["Identifies active transport as the process using a carrier protein/pump; does not confuse it with facilitated diffusion."]],
  ["q2-p4", ["Identifies osmosis as movement of distilled water into the potato cavity through selectively permeable tissue."]],
  ["q2-p5", ["Explains water movement toward the more concentrated sugar solution under the figure's interpretation.", "Explains that boiling damages membrane selectivity, while accepting a reasoned reading of the contradictory prose/figure labels.", "Does not penalise a student for explicitly following either source statement consistently."]],
  ["q2-p6", ["Predicts no substantial level change when cavity and trough both contain distilled water.", "Explains that without a concentration/water-potential difference there is no net osmosis."]],
  ["q2-p7", ["Links large surface area and thin epithelium to faster uptake/diffusion.", "Links capillaries/lacteal or another correct villus feature to nutrient transport.", "Explains how one or more structures support absorption."]],
  ["q2-p8", ["Names diffusion or active transport as one valid route for a nutrient into blood, depending on substance/gradient."]],
  ["q3-p1", ["Identifies A as iris.", "Identifies B as retina."]],
  ["q3-p2", ["Gives one correct function for C (cornea).", "Gives one correct function for D (aqueous humour)."]],
  ["q3-p3", ["Names night blindness as a vitamin-A-deficiency eye disease.", "Identifies vitamin A as the vitamin reducing deficiency incidence."]],
  ["q3-p4", ["Places cornea first.", "Places aqueous humour and pupil in the correct order.", "Places lens and vitreous humour in the correct order on the route to the retina."]],
  ["q3-p5", ["States ciliary muscles relax for distant focus.", "States lens becomes thinner/less convex and links this to reduced refraction."]],
  ["q3-p6", ["Identifies long-sightedness/hyperopia as a likely explanation for difficulty seeing close objects."]],
  ["q3-p7", ["Gives one plausible cause, such as a short eyeball or insufficient refractive power.", "States the image from a close object would form behind the retina in the simplified model."]],
  ["q3-p8", ["Recommends a convex/converging lens."]],
  ["q4-p1", ["Identifies kidneys as the organ regulating body-water volume."]],
  ["q4-p2", ["Names one other water-excreting organ and its water-containing product correctly.", "Names a distinct second organ and correctly matches its product.", "Keeps the organ/product pairs distinct.", "Uses lungs/water vapour and skin/sweat or another valid excretory pairing."]],
  ["q4-p3", ["Defines body heat as thermal energy transfer/quantity and body temperature as a measure of thermal state.", "Clearly states the distinction rather than treating the terms as synonyms."]],
  ["q4-p4", ["Names hypothalamus as the body's temperature-regulating centre/thermostat."]],
  ["q4-p5", ["Explains skin vasodilation increases heat loss.", "Explains sweat secretion and evaporative cooling.", "Gives one further correct response to heat, such as flatter hairs/reduced heat production.", "Links responses to lowering temperature toward the regulated range.", "Explains negative feedback as counteracting the initial rise."]],
  ["q4-p6", ["Explains that cold detection triggers shivering/heat production.", "Links the response to reducing the original temperature change and returning toward the set range."]],
  ["q5-p1", ["Names one valid drug category and matching example.", "Names a distinct category and matching example.", "Keeps examples correctly classified.", "Uses two categories from the taught framework, such as stimulant, depressant, opioid or hallucinogen."]],
  ["q5-p2", ["Defines physiological dependence by bodily adaptation/withdrawal.", "Distinguishes psychological dependence by craving or perceived mental/emotional need."]],
  ["q5-p3", ["Explains why patients should follow the prescriber's directions/course for the specific infection.", "Links unsupervised stopping to inadequate treatment or return of infection.", "Avoids claiming that longer antibiotic courses always prevent resistance."]],
  ["q5-p4", ["Explains one negative societal effect of drug misuse.", "Explains a distinct second effect.", "Explains a distinct third effect.", "Links an effect to family/community/work/health services or safety.", "Avoids stereotyping people with substance-use disorders.", "Provides a further distinct supported explanation within the three requested effects."]],
  ["q6-p1", ["Names reduce and gives a suitable example.", "Names reuse and gives a suitable example.", "Names recycle and gives a suitable example.", "Keeps the examples distinct and matched to the conservation method.", "States a further relevant detail about conserving resources.", "Uses an accurate example rather than repeating the same action for all methods."]],
  ["q6-p2", ["Explains one plausible landfill-related environmental impact.", "Links it to a valid pathway such as leachate, methane, pests, litter or habitat change.", "Explains a distinct second impact.", "Links the second impact to a plausible pathway.", "Explains a distinct third impact.", "Recognises engineering/management can reduce risks; avoids claiming all landfills inevitably cause every impact."]],
  ["q6-p3", ["States one way persistent plastics harm organisms/environment.", "States a distinct second impact.", "States a distinct third impact, such as ingestion, entanglement, microplastics or blocked drains."]],
];

export const HSB_2019_MJ_P2_MARKING_CRITERIA = Object.freeze(Object.fromEntries(rows));
const sourceSha256 = "c1235a7815b7233a1e6bf98c2757a0cadb42ec4aae752d95f06aeff87ada0bbb";

export function verifyHsb2019MjP2AuthoredScheme(paper) {
  const issues = [];
  const parts = paper?.questions.flatMap(question => question.parts) || [];
  if (paper?.id !== "hsb-2019-mj-p2" || paper?.source?.filename !== "CSEC Human and Social Biology P2 2019 MJ.pdf" || paper?.source?.authoredSchemeId !== "HSB-P2-2019-MJ-SPARK-AUTHORED") issues.push("Source identity mismatch.");
  if (parts.length !== 37 || paper.questions.length !== 6) issues.push("Expected all six questions and 37 source response parts.");
  for (const part of parts) {
    const criteria = HSB_2019_MJ_P2_MARKING_CRITERIA[part.id.replace("hsb-2019-mj-p2-", "")];
    if (!criteria || criteria.length !== part.marks || part.authoredMarkingCriteria?.length !== part.marks || !part.guidance?.trim()) issues.push(`Incomplete criteria or model guidance for ${part.id}.`);
    if ((part.authoredMarkingCriteria || []).some(item => item.authoredBySpark !== true || item.sourceSchemeVerified !== false || item.marks !== 1)) issues.push(`Invalid authorship or mark allocation for ${part.id}.`);
  }
  if (parts.reduce((sum, part) => sum + part.marks, 0) !== 90 || paper?.source?.authoredSchemeSourceSha256 !== sourceSha256) issues.push("Incorrect paper total or source fingerprint.");
  return { valid: issues.length === 0, issues, questionCount: paper?.questions.length || 0, partCount: parts.length, offeredMarks: parts.reduce((sum, part) => sum + part.marks, 0) };
}
