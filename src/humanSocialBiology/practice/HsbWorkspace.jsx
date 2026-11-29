import React from "react";
import { useSavedPracticeState } from "../../routing/usePracticeRouteState";
import GeographySketch from "../../geography/practice/GeographySketch";
import HsbSbaPlanner from "./HsbSbaPlanner";
import { ABO_GENOTYPES, SIMPLE_GENOTYPES, geneticCross, measurementSummary, percentageChange } from "./hsbToolModels";

export const HSB_TOOLS = [["genetics", "Genetic crosses"], ["data", "Data calculations"], ["investigation", "Investigation planner"], ["drawing", "Biological drawing"], ["sba", "SBA report planner"]];
const display = value => new Intl.NumberFormat("en", { maximumFractionDigits: 3 }).format(value);
const phenotypeLabels = { AA: "AA · Group A", AO: "AO · Group A", BB: "BB · Group B", BO: "BO · Group B", AB: "AB · Group AB", OO: "OO · Group O" };

function Genetics({ storageKey }) {
  const [draft, setDraft] = useSavedPracticeState(storageKey, { model: "simple", first: "Aa", second: "Aa" });
  const model = draft.model === "abo" ? "abo" : "simple";
  const genotypes = model === "abo" ? ABO_GENOTYPES : SIMPLE_GENOTYPES;
  const first = genotypes.includes(draft.first) ? draft.first : genotypes[0];
  const second = genotypes.includes(draft.second) ? draft.second : genotypes[0];
  const cross = geneticCross(first, second, model);
  return <>
    <p>Choose two parental genotypes, then follow one allele from each parent into every box.</p>
    <div className="hsb-tool-fields">
      <label>Inheritance model<select value={model} onChange={event => setDraft(event.target.value === "abo" ? { model: "abo", first: "AO", second: "BO" } : { model: "simple", first: "Aa", second: "Aa" })}>
        <option value="simple">One gene with complete dominance</option><option value="abo">ABO blood groups</option>
      </select></label>
      {["first", "second"].map((key, index) => <label key={key}>Parent {index + 1}<select value={index ? second : first} onChange={event => setDraft(previous => ({ ...previous, [key]: event.target.value }))}>
        {genotypes.map(genotype => <option key={genotype} value={genotype}>{model === "abo" ? phenotypeLabels[genotype] : genotype}</option>)}
      </select></label>)}
    </div>
    <div className="hsb-cross-scroll" role="region" tabIndex={0} aria-label="Punnett square">
      <table className="hsb-cross"><caption>{first} × {second}</caption><thead><tr><th scope="col">Parent 1 ↓ / Parent 2 →</th>{cross.gametes2.map((allele, i) => <th scope="col" key={i}>{allele}</th>)}</tr></thead>
        <tbody>{cross.cells.map((row, index) => <tr key={index}><th scope="row">{cross.gametes1[index]}</th>{row.map((genotype, i) => <td key={i}>{genotype}</td>)}</tr>)}</tbody>
      </table>
    </div>
    <div className="hsb-tool-results" aria-live="polite"><section><h3>Genotypes</h3><ul>{Object.entries(cross.counts).map(([name, count]) => <li key={name}>{name} · {count} out of 4 · {count * 25}%</li>)}</ul></section>
      <section><h3>Phenotypes</h3><ul>{Object.entries(cross.phenotypeCounts).map(([name, count]) => <li key={name}>{name} · {count * 25}%</li>)}</ul></section></div>
    <p>{model === "abo" ? "Here A means Iᴬ, B means Iᴮ and O means i. A and B are codominant; both are dominant to O. This model covers ABO inheritance only." : "A is dominant to a in this teaching model. AA and Aa show the dominant characteristic; aa shows the recessive characteristic."} Each child’s result is an independent event. A 25% probability does not mean exactly one child in every family of four.</p>
  </>;
}

function DataCalculations({ storageKey }) {
  const [draft, setDraft] = useSavedPracticeState(storageKey, { measurements: "", unit: "", start: "", end: "" });
  const change = (key, value) => setDraft(previous => ({ ...previous, [key]: value }));
  const summary = measurementSummary(draft.measurements);
  const percent = percentageChange(draft.start, draft.end);
  const unit = typeof draft.unit === "string" ? draft.unit.slice(0, 40) : "";
  return <>
    <p>Calculate summaries for an investigation. Keep all measurements in the same unit.</p>
    <div className="hsb-tool-fields"><label className="hsb-full-field">Measurements<textarea rows={4} maxLength={4000} value={draft.measurements || ""} placeholder="For example, 12, 15, 13, 16" onChange={event => change("measurements", event.target.value)} /></label>
      <label>Unit<input value={unit} maxLength={40} placeholder="For example, cm" onChange={event => change("unit", event.target.value)} /></label></div>
    <div aria-live="polite">{summary.error ? <p>{summary.error}</p> : <dl className="hsb-summary">
      {[["Number of measurements", summary.count, ""], ["Mean", summary.mean, unit], ["Median", summary.median, unit], ["Minimum", summary.min, unit], ["Maximum", summary.max, unit], ["Range", summary.range, unit]].map(([label, value, suffix]) => <div key={label}><dt>{label}</dt><dd>{display(value)} {suffix}</dd></div>)}
    </dl>}</div>
    <h3>Percentage change</h3><p>Subtract the starting value from the final value, divide by the starting value, then multiply by 100.</p>
    <div className="hsb-tool-fields"><label>Starting value<input inputMode="decimal" type="number" min="0" step="any" value={draft.start || ""} onChange={event => change("start", event.target.value)} /></label>
      <label>Final value<input inputMode="decimal" type="number" min="0" step="any" value={draft.end || ""} onChange={event => change("end", event.target.value)} /></label></div>
    <output aria-live="polite">{percent === null ? "Enter a positive starting value and a final value of zero or more." : `${display(Math.abs(percent))}% ${percent > 0 ? "increase" : percent < 0 ? "decrease" : "change"}`}</output>
    <p>For percentages themselves, subtract to find the change in percentage points. For example, a rise from 20% to 30% is 10 percentage points, or a 50% relative increase.</p>
  </>;
}

const planFields = [
  ["question", "Research question", "Name the population, place and issue you can investigate."],
  ["aim", "Aim and objectives", "State the purpose and the specific tasks your data will address."],
  ["method", "Method and sample", "Explain how participants or sites will be selected and how data will be collected."],
  ["ethics", "Consent, privacy and safety", "Plan permissions, voluntary participation, anonymous records and safe methods."],
  ["variables", "Variables and fair comparisons", "Identify what changes, what is measured and what needs to stay consistent."],
  ["analysis", "Tables, graphs and calculations", "Choose displays and calculations that can answer the research question."],
  ["limitations", "Limitations and improvements", "Consider sample bias, missing responses and measurement uncertainty."],
];
function InvestigationPlanner({ storageKey }) {
  const [plan, setPlan] = useSavedPracticeState(storageKey, {});
  return <><p>Plan the investigation before collecting data. Keep names and personal medical information out of this practice draft. Your plan is saved in this browser.</p>
    <div className="hsb-planner">{planFields.map(([key, label, hint]) => <label key={key}>{label}<span>{hint}</span><textarea rows={3} maxLength={6000} value={typeof plan[key] === "string" ? plan[key] : ""} onChange={event => setPlan(previous => ({ ...previous, [key]: event.target.value }))} /></label>)}</div>
  </>;
}

function DrawingTool({ storageKey }) {
  const [draft, setDraft] = useSavedPracticeState(storageKey, { drawing: "", notes: "" });
  return <><p>Practise clear outlines and straight label lines. Add a title and use the full drawing area. Where required, include a scale or magnification.</p>
    <GeographySketch value={draft.drawing || ""} onChange={drawing => setDraft(previous => ({ ...previous, drawing }))} ariaLabel="Biological drawing grid" instructions="Draw with a mouse or touch. Add your title and labels in the box below." />
    <label>Title and labels<textarea rows={4} maxLength={12000} value={draft.notes || ""} onChange={event => setDraft(previous => ({ ...previous, notes: event.target.value }))} /></label>
  </>;
}

export default function HsbWorkspace({ tool = "genetics", setTool, userId }) {
  const selected = HSB_TOOLS.some(([id]) => id === tool) ? tool : "genetics";
  const title = HSB_TOOLS.find(([id]) => id === selected)[1];
  const key = `spark:hsb:tools:v1:${userId || "guest"}:${selected}`;
  return <section className="hsb-workspace">
    <h1>Biology workshop</h1><p>Explore inheritance, analyse measurements, plan an investigation or organise your SBA report.</p>
    <label className="hsb-tool-picker">Choose a tool<select value={selected} onChange={event => setTool?.(event.target.value)}>{HSB_TOOLS.map(([id, name]) => <option value={id} key={id}>{name}</option>)}</select></label>
    <h2>{title}</h2>
    {selected === "genetics" && <Genetics key={key} storageKey={key} />}
    {selected === "data" && <DataCalculations key={key} storageKey={key} />}
    {selected === "investigation" && <InvestigationPlanner key={key} storageKey={key} />}
    {selected === "drawing" && <DrawingTool key={key} storageKey={key} />}
    {selected === "sba" && <HsbSbaPlanner key={key} storageKey={key} />}
  </section>;
}
