import React, { useMemo } from "react";
import { useSavedPracticeState } from "../../routing/usePracticeRouteState";

const syllabusUrl = "https://www.cxc.org/wp-content/uploads/2018/11/CSEC-HUMAN-AND-SOCIAL-BIOLOGY-SYLLABUS-Updated-July-2025.pdf";

const reportSections = [
  { id: "cover", title: "Cover page", hint: "Plan for the required subject, project title, date and candidate details. Add your name and candidate number to the final report, not to this practice draft.", excludeFromWordCount: true },
  { id: "contents", title: "Table of contents", hint: "List each report section and its page number.", excludeFromWordCount: true },
  { id: "background", title: "Introduction: background", hint: "Explain the current health or environmental issue and why it matters in your territory." },
  { id: "problem", title: "Introduction: problem statement", hint: "State the issue as a clear research question or observation." },
  { id: "objective", title: "Introduction: research objective", hint: "Say what you intend to find out. Keep it linked to the problem and realistic." },
  { id: "methodology", title: "Methodology", hint: "Describe your sample, data-collection instrument and procedure. Explain why the method suits the question and note one limitation." },
  { id: "data", title: "Presentation of data", hint: "Present your own findings in at least two appropriate forms. Label each form and check that values match your source records. The actual table, graph or chart does not count toward the word limit; explanatory report text does.", excludeFromWordCount: false },
  { id: "analysis", title: "Analysis and interpretation", hint: "Use suitable calculations or themes. State at least two findings and connect them to the data and issue." },
  { id: "conclusion", title: "Conclusion", hint: "Summarize what the findings show and answer your research question without going beyond the evidence." },
  { id: "recommendations", title: "Recommendations", hint: "Give at least two realistic actions that follow from your findings." },
  { id: "reflection", title: "Reflection", hint: "Record two lessons, one personal application, one project improvement, and one social and one economic impact if the issue is not addressed." },
  { id: "bibliography", title: "Bibliography", hint: "Record author, publication date, title and publisher or site for each source.", excludeFromWordCount: true },
  { id: "appendices", title: "Appendices", hint: "Attach supporting instruments or material that helps explain the report. Remove names and identifying details.", excludeFromWordCount: true },
];

const criteria = [
  ["Background / overview", 2], ["Problem statement", 2], ["Research objective", 2],
  ["Methodology", 8], ["Presentation of data", 5], ["Analysis and interpretation", 5],
  ["Conclusion", 2], ["Recommendations", 4], ["Reflection", 6], ["Overall presentation", 4],
];

const countWords = text => String(text || "").trim().match(/\S+/g)?.length || 0;

export default function HsbSbaPlanner({ storageKey }) {
  const [draft, setDraft] = useSavedPracticeState(storageKey, { title: "", sections: {} });
  const sections = draft.sections && typeof draft.sections === "object" ? draft.sections : {};
  const reportText = reportSections.filter(section => !section.excludeFromWordCount).map(section => sections[section.id] || "").join(" ");
  const wordCount = countWords(reportText);
  const draftedCount = useMemo(() => reportSections.filter(section => String(sections[section.id] || "").trim()).length, [sections]);
  const updateSection = (id, value) => setDraft(previous => ({
    ...previous,
    sections: { ...(previous.sections && typeof previous.sections === "object" ? previous.sections : {}), [id]: value },
  }));

  return <section className="hsb-sba-planner" aria-labelledby="hsb-sba-title">
    <header className="hsb-sba-intro">
      <p className="hsb-sba-eyebrow">CSEC Human and Social Biology · current syllabus</p>
      <h2 id="hsb-sba-title">Plan your SBA report</h2>
      <p>The school-based assessment is a guided research project about a current health or environmental issue and its social and economic effects in your territory. Use this planner to shape your own work and discuss it with your teacher.</p>
      <p className="hsb-sba-privacy"><strong>Your draft stays in this browser.</strong> Do not enter names, contact details or identifiable health information. Use anonymous, voluntary responses and follow your teacher’s permission and safety guidance.</p>
      <a href={syllabusUrl} target="_blank" rel="noreferrer">Read the official CXC syllabus and SBA guidance</a>
    </header>

    <div className="hsb-sba-status" role="status" aria-live="polite">
      <div><strong>{draftedCount} of {reportSections.length}</strong><span>report sections have draft notes</span></div>
      <div><strong>{wordCount} / 1,000</strong><span>report words counted</span></div>
      {wordCount > 1000 && <p className="hsb-sba-word-warning">Your draft is over the 1,000-word report limit. The syllabus excludes the bibliography, charts, graphs, tables, pictures, references and appendices from this limit. Your teacher applies any official penalty; this tool does not calculate marks.</p>}
    </div>

    <label className="hsb-sba-title-field">Working project title
      <input maxLength={160} value={typeof draft.title === "string" ? draft.title : ""} onChange={event => setDraft(previous => ({ ...previous, title: event.target.value }))} placeholder="For example, Access to safe drinking water in…" />
    </label>

    <div className="hsb-sba-sections">
      {reportSections.map((section, index) => <article className="hsb-sba-section" key={section.id}>
        <div className="hsb-sba-section-heading"><span>{String(index + 1).padStart(2, "0")}</span><h3>{section.title}</h3>{section.excludeFromWordCount && <small>excluded from word count</small>}</div>
        <p>{section.hint}</p>
        <label className="hsb-sr-only" htmlFor={`hsb-sba-${section.id}`}>{section.title} working notes</label>
        <textarea id={`hsb-sba-${section.id}`} rows={section.id === "data" ? 2 : 4} maxLength={section.id === "data" ? 3000 : 6000}
          value={typeof sections[section.id] === "string" ? sections[section.id] : ""}
          onChange={event => updateSection(section.id, event.target.value)}
          placeholder={section.id === "data" ? "Describe the two data displays you plan to prepare; build the charts and tables in your own document." : "Add your own notes. This planner will not write the assessed report for you."} />
      </article>)}
    </div>

    <details className="hsb-sba-criteria">
      <summary>View the CXC assessment criteria</summary>
      <p>The syllabus allocates 40 marks across these report areas. This checklist is for planning only; SPARK does not score the project.</p>
      <ul>{criteria.map(([name, marks]) => <li key={name}><span>{name}</span><strong>{marks} {marks === 1 ? "mark" : "marks"}</strong></li>)}</ul>
      <p>Reports should not exceed 1,000 words, excluding the bibliography, charts, graphs, tables, pictures, references and appendices. A teacher applies the syllabus rules and verifies the work.</p>
    </details>
  </section>;
}
