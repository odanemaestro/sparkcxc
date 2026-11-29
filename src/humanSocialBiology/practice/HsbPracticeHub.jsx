import React from "react";
import BackArrowIcon from "../../components/ui/BackArrowIcon";
import ForwardArrowIcon from "../../components/ui/ForwardArrowIcon";
import HistoryExam from "../../caribbeanHistory/practice/HistoryExam";
import GeographySketch from "../../geography/practice/GeographySketch";
import { usePracticeRouteState } from "../../routing/usePracticeRouteState";
import { buildSparkHash, writeSparkNestedRoute } from "../../routing/sparkRoutingV270";
import { HSB_ID, HSB_TOPICS } from "../data/hsbCourse";
import { HSB_ARCHIVE } from "../data/hsbArchive";
import hsbSimulationPaper1 from "../data/hsbSimulationPaper1";
import hsbSimulationPaper2 from "../data/hsbSimulationPaper2";
import HsbPartResponse from "./HsbPartResponse";
import HsbTopicPractice from "./HsbTopicPractice";
import HsbWorkspace, { HSB_TOOLS } from "./HsbWorkspace";
import "../../principlesOfAccounts/practice/poaPractice.css";
import "../../principlesOfAccounts/practice/poaLayout.css";
import "../../officeAdministration/practice/oaPractice.css";
import "../../caribbeanHistory/practice/historyPractice.css";
import "../../geography/practice/geographyPractice.css";
import "./hsbPractice.css";

const path = `/practice/${HSB_ID}`;
const paperMap = new Map(HSB_ARCHIVE.map(paper => [paper.id, paper]));
const simulations = [hsbSimulationPaper1, hsbSimulationPaper2];
const options = (values, fallback) => ({ decode: value => values.includes(value) ? value : fallback, replace: true });
const paperNames = { 1: ["Paper 1", "Multiple choice", "60 questions · 75 minutes"], 2: ["Paper 2", "Structured questions and essays", "6 questions · 120 minutes"], 3: ["Paper 032", "Research and investigation skills", "75 minutes"] };
const renderResponse = props => <HsbPartResponse {...props} />;
const renderDrawing = ({ part, ...props }) => <figure className="hsb-drawing-response" key={part.id}>
  <GeographySketch background={part.background} ariaLabel={part.drawingLabel || `Diagram labelling area for part ${part.label}`}
    instructions={part.drawingInstructions} {...props} />
  {part.background?.caption && <figcaption>{part.background.caption}</figcaption>}
</figure>;
const renderReference = ({ part, answers }) => part.responseReference ? <HsbPartResponse
  part={{ id: `${part.id}-reference`, promptId: `${part.id}-prompt`, responseGrid: part.responseReference.grid }}
  value={answers[part.responseReference.id] || ""} readOnly /> : null;
const topicMap = new Map(HSB_TOPICS.map(topic => [topic.id, topic]));
const renderQuestionReview = ({ question }) => {
  const topic = topicMap.get(question.topicId);
  return topic ? <p><a href={buildSparkHash(`/study/${HSB_ID}`, { topic: topic.id })}>Study {topic.title}</a></p> : null;
};

export default function HsbPracticeHub({ userId, supabase, onBack }) {
  const [view] = usePracticeRouteState(HSB_ID, "view", "home", options(["home", "library", "simulations", "exam", "workshop", "topic"], "home"));
  const [paperNumber] = usePracticeRouteState(HSB_ID, "paper", "1", options(["1", "2", "3"], "1"));
  const [source] = usePracticeRouteState(HSB_ID, "source", "", { decode: value => paperMap.has(value) ? value : "" });
  const [simulation] = usePracticeRouteState(HSB_ID, "simulation", "", { decode: value => simulations.some(item => item.id === value) ? value : "" });
  const [topicId] = usePracticeRouteState(HSB_ID, "topic", "", { decode:value => topicMap.has(value) ? value : "" });
  const [year, setYear] = usePracticeRouteState(HSB_ID, "year", "all", { decode: value => /^\d{4}$/.test(value) ? value : "all", replace: true });
  const [tool, setTool] = usePracticeRouteState(HSB_ID, "tool", "genetics", options(HSB_TOOLS.map(([id]) => id), "genetics"));
  const go = params => writeSparkNestedRoute(path, params);
  const paper = paperMap.get(source);
  const selectedSimulation = simulations.find(item => item.id === simulation) || null;
  const topic = topicMap.get(topicId);
  const papers = HSB_ARCHIVE.filter(item => item.paper === Number(paperNumber)).sort((a, b) => b.year - a.year);
  const years = [...new Set(papers.map(item => item.year))];
  const [name, detail] = paperNames[paperNumber];
  if (view === "exam" && (paper || selectedSimulation)) {
    const examPaper = paper || selectedSimulation;
    return <HistoryExam key={`${userId || "guest"}:${examPaper.id}`} paper={examPaper} userId={userId} supabase={supabase}
      subjectId={HSB_ID} subjectName="Human and Social Biology"
      onBack={() => paper ? go({ view: "library", paper: paper.paper }) : go({ view: "simulations" })}
      renderDrawing={renderDrawing} renderPartResponse={renderResponse} renderPartReference={renderReference} renderQuestionReview={renderQuestionReview} />;
  }
  return <main className="poa-practice poa-practice-shell oa-practice hsb-practice">
    <button className="poa-back" type="button" onClick={() => view === "home" ? onBack?.() : go({})}><BackArrowIcon />{view === "home" ? "Choose another subject" : "Back to HSB practice"}</button>
    {view === "topic" && topic ? <HsbTopicPractice topic={topic} userId={userId} supabase={supabase} /> : view === "workshop" ? <HsbWorkspace tool={tool} setTool={setTool} userId={userId} /> : view === "home" ? <>
      <header className="poa-library-header"><h1>Human and Social Biology practice</h1><p>Practise with digital papers, work through genetic crosses and build your investigation skills.</p></header>
      <div className="poa-paper-choices">{Object.entries(paperNames).map(([number, [label, description, timing]]) => <button type="button" className="poa-paper-choice" key={number} onClick={() => go({ view: "library", paper: number })}>
        <span className="poa-paper-choice-number">{number === "3" ? "032" : `0${number}`}</span><span className="poa-paper-choice-copy"><strong>{label}</strong><span>{description}</span><small>{timing}</small></span><ForwardArrowIcon />
      </button>)}</div>
      <section className="poa-workspace-entry"><div><h2>Timed practice</h2><p>Try a fresh multiple-choice or structured paper under exam timing.</p></div><button type="button" className="oa-primary" onClick={() => go({ view: "simulations" })}>View timed practice</button></section>
      <section className="poa-workspace-entry"><div><h2>Biology workshop</h2><p>Explore inheritance, analyse measurements, plan an investigation, organise your SBA report or practise a biological drawing.</p></div><button type="button" className="oa-primary" onClick={() => go({ view: "workshop" })}>Open workshop</button></section>
    </> : view === "simulations" ? <>
      <header className="poa-library-header"><h1>Timed practice</h1><p>Set aside time, then work through the questions at your own pace.</p></header>
      <div className="oa-library-list">{simulations.map(item => <section className="poa-library-card" key={item.id}>
        <div><h2>{item.title}</h2><p>{item.duration} minutes · {item.totalMarks} marks · {item.paper === 1 ? `${item.questions.length} questions` : "6 structured questions"}</p></div>
        <button type="button" className="oa-primary" onClick={() => go({ view: "exam", paper: item.paper, simulation: item.id })}>Start practice paper</button>
      </section>)}</div>
    </> : <>
      <header className="poa-library-header"><h1>Human and Social Biology {name}</h1><p>{detail}</p></header>
      {years.length > 1 && <label className="oa-library-filter">Year<select value={years.includes(Number(year)) ? year : "all"} onChange={event => setYear(event.target.value)}><option value="all">All years</option>{years.map(value => <option value={value} key={value}>{value}</option>)}</select></label>}
      <div className="oa-library-list">{papers.filter(item => !years.includes(Number(year)) || item.year === Number(year)).map(item => <section className="poa-library-card" key={item.id}>
        <div><h2>{item.title}</h2><p>{item.duration} minutes · {item.totalMarks} marks</p></div><button type="button" className="oa-primary" onClick={() => go({ view: "exam", paper: item.paper, source: item.id })}>Open digital paper</button>
      </section>)}</div>
      {!papers.length && <p>Choose another paper or work on your investigation in the Biology workshop.</p>}
    </>}
  </main>;
}
