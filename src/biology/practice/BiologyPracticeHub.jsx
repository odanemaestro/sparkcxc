import React, { Suspense, useEffect, useMemo, useState } from "react";
import BackArrowIcon from "../../components/ui/BackArrowIcon";
import ForwardArrowIcon from "../../components/ui/ForwardArrowIcon";
import { usePracticeRouteState } from "../../routing/usePracticeRouteState";
import { writeSparkNestedRoute } from "../../routing/sparkRoutingV270";
import { BIOLOGY_ID, BIOLOGY_SYLLABUS, BIOLOGY_TOPICS } from "../data/biologyCourse";
import { BIOLOGY_PAPER_1, BIOLOGY_PRACTICE_PAPERS } from "../data/biologyPracticePapers";
import "../../principlesOfAccounts/practice/poaPractice.css";
import "../../principlesOfAccounts/practice/poaLayout.css";
import "../../officeAdministration/practice/oaPractice.css";
import "../../caribbeanHistory/practice/historyPractice.css";
import "../../geography/practice/geographyPractice.css";
import "./biologyPractice.css";

const path = "/practice/biology";
const go = (params, options) => writeSparkNestedRoute(path, params, options);

const HistoryExam = React.lazy(() => import("../../caribbeanHistory/practice/HistoryExam"));
const GeographySketch = React.lazy(() => import("../../geography/practice/GeographySketch"));
const practicePapersById = new Map(BIOLOGY_PRACTICE_PAPERS.map(paper => [paper.id,paper]));
const paperChoices = [
  {paper:1,id:"bio-practice-01",title:"Paper 1",subtitle:"Multiple choice",detail:"60 questions · 75 minutes"},
  {paper:2,id:"bio-practice-02",title:"Paper 2",subtitle:"Data analysis, structured and extended responses",detail:"6 questions · 150 minutes · 100 marks"},
  {paper:3,id:"bio-practice-032",title:"Paper 032",subtitle:"Practical skills",detail:"130 minutes · 40 marks"},
];
const codec = values => ({decode:value=>values.includes(value)?value:values[0],replace:true});
const renderDrawing = ({ part, ...props }) => <Suspense fallback={<p role="status">Loading drawing tool…</p>}><GeographySketch key={part.id} background={part.background} ariaLabel={part.drawingLabel || `Diagram response for ${part.label || "this question"}`} instructions={part.drawingInstructions} {...props} /></Suspense>;

export default function BiologyPracticeHub({userId,supabase,onBack}) {
  const [view] = usePracticeRouteState(BIOLOGY_ID,"view","home",codec(["home","library","archive","exam","topic"]));
  const [paperNumber] = usePracticeRouteState(BIOLOGY_ID,"paper","1",codec(["1","2","3"]));
  const [paperId] = usePracticeRouteState(BIOLOGY_ID,"source","",{decode:value=>/^[a-z0-9][a-z0-9_-]{0,100}$/i.test(value)?value:"",replace:true});
  const [topicId] = usePracticeRouteState(BIOLOGY_ID,"topic","",{decode:value=>BIOLOGY_TOPICS.some(topic=>topic.id===value)?value:""});
  const [historicalPapers,setHistoricalPapers] = useState(null);
  const [archiveError,setArchiveError] = useState(false);
  const [archiveAttempt,setArchiveAttempt] = useState(0);
  const needsArchive = view === "archive" || (view === "exam" && paperId && !practicePapersById.has(paperId));
  useEffect(() => {
    if (!needsArchive || historicalPapers) return undefined;
    let active = true;
    setArchiveError(false);
    import("../data/biologyHistoricalPapers").then(module => {
      if (active) setHistoricalPapers(module.BIOLOGY_HISTORICAL_PAPERS);
    }).catch(() => {
      if (active) setArchiveError(true);
    });
    return () => { active = false; };
  }, [needsArchive,historicalPapers,archiveAttempt]);
  const papersById = useMemo(() => new Map([...BIOLOGY_PRACTICE_PAPERS,...(historicalPapers || [])].map(paper => [paper.id,paper])),[historicalPapers]);
  const paper = papersById.get(paperId);
  const topic = BIOLOGY_TOPICS.find(item=>item.id===topicId);
  const topicPaper = useMemo(()=>{
    if(!topic)return null;
    const questions=BIOLOGY_PAPER_1.questions.filter(question=>question.topicId===topic.id);
    return questions.length?{...BIOLOGY_PAPER_1,id:`bio-topic-${topic.id}`,topicId:topic.id,sectionId:topic.sectionId,title:`${topic.title} practice`,duration:Math.max(5,Math.ceil(questions.length*1.25)),totalMarks:questions.length,questions,allQuestions:true}:null;
  },[topic]);
  const missingPaper = view === "exam" && !paper && (!needsArchive || Boolean(historicalPapers));
  const resolvedView = missingPaper || (view === "topic" && !topicPaper) ? "library" : view;
  useEffect(() => {
    if (resolvedView !== view) go({view:resolvedView, paper:paperNumber}, {replace:true});
  }, [view, resolvedView, paperNumber]);
  const selected = useMemo(()=>paperChoices.find(option=>String(option.paper)===paperNumber)||paperChoices[0],[paperNumber]);
  const backToLibrary = () => go(practicePapersById.has(paperId)
    ? {view:"library", paper:paper.paper}
    : {view:"archive"});

  if (needsArchive && archiveError) return <main className="poa-practice poa-practice-shell oa-practice bio-practice"><button className="poa-back" type="button" onClick={()=>go({})}><BackArrowIcon />Back to Biology practice</button><p role="alert">Biology historical papers could not be loaded.</p><button className="oa-primary" type="button" onClick={()=>{setArchiveError(false);setArchiveAttempt(value=>value+1);}}>Try again</button></main>;
  if (needsArchive && !historicalPapers) return <main className="poa-practice poa-practice-shell oa-practice bio-practice"><div role="status" aria-live="polite">Loading Biology historical papers…</div></main>;
  if (view === "exam" && paper) return <Suspense fallback={<main className="poa-practice poa-practice-shell oa-practice bio-practice"><div role="status">Opening Biology examination…</div></main>}><HistoryExam key={`${userId||"guest"}:${paper.id}`} paper={paper}
    userId={userId} supabase={supabase} subjectId={BIOLOGY_ID} subjectName="Biology" onBack={backToLibrary} renderDrawing={renderDrawing} /></Suspense>;
  if (view === "topic" && topic && topicPaper) return <Suspense fallback={<main className="poa-practice poa-practice-shell oa-practice bio-practice"><div role="status">Opening Biology practice…</div></main>}><HistoryExam key={`${userId||"guest"}:${topicPaper.id}`} paper={topicPaper}
    userId={userId} supabase={supabase} subjectId={BIOLOGY_ID} subjectName="Biology" onBack={()=>go({view:"library",paper:"1"})} renderDrawing={renderDrawing} /></Suspense>;

  return <main className="poa-practice poa-practice-shell oa-practice bio-practice">
    <button className="poa-back" type="button" onClick={()=>resolvedView==="home"?onBack?.():go({})}>
      <BackArrowIcon />{resolvedView==="home"?"Choose another subject":"Back to Biology practice"}
    </button>
    {resolvedView === "home" && <>
      <header className="poa-library-header"><p className="bio-eyebrow">CSEC Biology</p><h1>Practice</h1>
        <p>Choose a paper to practise what you know. Use the practical paper to plan a fair investigation, collect evidence and explain your findings.</p>
        <a href={BIOLOGY_SYLLABUS} target="_blank" rel="noreferrer">CXC Biology syllabus</a>
      </header>
      <div className="poa-paper-choices">
        {paperChoices.map(item=><button type="button" key={item.id} className="poa-paper-choice" onClick={()=>go({view:"library",paper:item.paper})}>
          <span className="poa-paper-choice-number">{item.paper===3?"032":`0${item.paper}`}</span>
          <span className="poa-paper-choice-copy"><strong>{item.title}</strong><span>{item.subtitle}</span><small>{item.detail}</small></span>
          <ForwardArrowIcon />
        </button>)}
      </div>
      <section className="bio-historical-papers" aria-labelledby="bio-historical-heading">
        <div><p className="bio-eyebrow">PAST PAPERS</p><h2 id="bio-historical-heading">Historical papers</h2>
          <p>Browse digitized CSEC papers, with their original figures and answer choices.</p></div>
        <button className="oa-primary" type="button" onClick={()=>go({view:"archive"})}>Browse historical papers</button>
      </section>
      <section className="bio-practical-tip"><strong>Practical reminder</strong><p>State what you will change, what you will measure and what you will keep the same. Record observations first; explain what they mean afterwards.</p></section>
    </>}
    {resolvedView === "archive" && <>
      <header className="poa-library-header"><p className="bio-eyebrow">PAST PAPERS</p><h1>Biology historical papers</h1><p>Choose a digitized CSEC paper with its original figures and answer choices.</p></header>
      <div className="bio-historical-list">
        {(historicalPapers || []).map(item=><article className="bio-historical-card" key={item.id}>
          <div><strong>{item.title}</strong><span>{item.paper === 1 ? "Multiple choice" : item.paper === 3 ? "Practical skills" : "Structured responses"} · {item.questions.length} questions · {item.duration} minutes · {item.totalMarks} marks</span></div>
          <button className="oa-primary" type="button" onClick={()=>go({view:"exam",paper:item.paper,source:item.id})}>Open paper</button>
        </article>)}
      </div>
    </>}
    {resolvedView === "library" && <>
      <header className="poa-library-header"><p className="bio-eyebrow">PRACTICE PAPERS</p><h1>Biology {selected.title}</h1><p>{selected.subtitle} · {selected.detail}</p></header>
      <label className="bio-paper-filter">Choose a paper
        <select value={paperNumber} onChange={event=>go({view:"library",paper:event.target.value})}>
          {paperChoices.map(item=><option key={item.id} value={item.paper}>{item.title} — {item.subtitle}</option>)}
        </select>
      </label>
      <section className="poa-library-card bio-practice-card"><div><span className="bio-card-kicker">SPARK PRACTICE</span><h2>{selected.title} practice paper</h2>
        <p>{selected.paper===1?"Answer all 60 multiple-choice questions.":selected.paper===2?"Answer all six questions: a data-analysis question, two structured questions and three extended-response questions.":"Show your practical reasoning clearly, including variables, method, observations and evaluation."}</p>
        <small>{selected.detail}</small></div>
        <button className="oa-primary" type="button" onClick={()=>go({view:"exam",paper:selected.paper,source:selected.id})}>Start practice</button>
      </section>
    </>}
  </main>;
}

