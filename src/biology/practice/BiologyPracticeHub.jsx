import React, { useMemo } from "react";
import BackArrowIcon from "../../components/ui/BackArrowIcon";
import ForwardArrowIcon from "../../components/ui/ForwardArrowIcon";
import HistoryExam from "../../caribbeanHistory/practice/HistoryExam";
import GeographySketch from "../../geography/practice/GeographySketch";
import { usePracticeRouteState } from "../../routing/usePracticeRouteState";
import { writeSparkNestedRoute } from "../../routing/sparkRoutingV270";
import { BIOLOGY_ID, BIOLOGY_SYLLABUS, BIOLOGY_TOPICS } from "../data/biologyCourse";
import { BIOLOGY_PAPER_1, BIOLOGY_PRACTICE_PAPERS } from "../data/biologyPracticePapers";
import { BIOLOGY_2025_MJ_P1_DIGITIZATION_DRAFT } from "../data/biologyHistorical2025P1Draft";
import { BIOLOGY_2026_MJ_P1_DIGITIZATION_DRAFT } from "../data/biologyHistorical2026P1Draft";
import { BIOLOGY_2026_MJ_P2_DIGITIZATION_DRAFT } from "../data/biologyHistorical2026P2Draft";
import { BIOLOGY_2025_JAN_P2_DIGITIZATION } from "../data/biologyHistorical2025JanP2";
import { BIOLOGY_2025_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2025MJP2";
import { BIOLOGY_2018_JAN_P2_DIGITIZATION } from "../data/biologyHistorical2018JanP2";
import { BIOLOGY_2010_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2010MJP2";
import { BIOLOGY_2009_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2009MJP2";
import { BIOLOGY_2024_JAN_P2_DIGITIZATION } from "../data/biologyHistorical2024JanP2";
import { BIOLOGY_2024_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2024MJP2";
import { BIOLOGY_2023_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2023MJP2";
import { BIOLOGY_2023_JAN_P2_DIGITIZATION } from "../data/biologyHistorical2023JanP2";
import { BIOLOGY_2022_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2022MJP2";
import { BIOLOGY_2021_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2021MJP2";
import { BIOLOGY_2021_JAN_P2_DIGITIZATION } from "../data/biologyHistorical2021JanP2";
import { BIOLOGY_2020_JAN_P2_DIGITIZATION } from "../data/biologyHistorical2020JanP2";
import { BIOLOGY_2019_JAN_P2_DIGITIZATION } from "../data/biologyHistorical2019JanP2";
import { BIOLOGY_2019_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2019MJP2";
import { BIOLOGY_2018_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2018MJP2";
import { BIOLOGY_2017_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2017MJP2";
import { BIOLOGY_2017_JAN_P2_DIGITIZATION } from "../data/biologyHistorical2017JanP2";
import { BIOLOGY_2016_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2016MJP2";
import { BIOLOGY_2015_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2015MJP2";
import { BIOLOGY_2015_JAN_P2_DIGITIZATION } from "../data/biologyHistorical2015JanP2";
import { BIOLOGY_2014_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2014MJP2";
import { BIOLOGY_2013_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2013MJP2";
import { BIOLOGY_2012_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2012MJP2";
import { BIOLOGY_2011_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2011MJP2";
import { BIOLOGY_2005_MJ_P2_DIGITIZATION, BIOLOGY_2006_MJ_P2_DIGITIZATION, BIOLOGY_2007_JAN_P2_DIGITIZATION, BIOLOGY_2007_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2005to2007P2";
import { BIOLOGY_2008_JAN_P2_DIGITIZATION, BIOLOGY_2008_MJ_P2_DIGITIZATION } from "../data/biologyHistorical2008P2";
import { BIOLOGY_2024_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2024P1";
  import { BIOLOGY_2022_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2022P1";
import { BIOLOGY_2022_JAN_P1_DIGITIZATION } from "../data/biologyHistorical2022JanP1";
  import { BIOLOGY_2021_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2021P1";
import { BIOLOGY_2021_JAN_P1_DIGITIZATION } from "../data/biologyHistorical2021JanP1";
import { BIOLOGY_2002_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2002P1";
import { BIOLOGY_2003_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2003P1";
import { BIOLOGY_2004_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2004P1";
import { BIOLOGY_2005_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2005P1";
import { BIOLOGY_2006_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2006P1";
import { BIOLOGY_2007_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2007P1";
import { BIOLOGY_2008_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2008P1";
import { BIOLOGY_2009_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2009P1";
import { BIOLOGY_2010_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2010P1";
import { BIOLOGY_2011_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2011P1";
import { BIOLOGY_HISTORICAL_P032_ARCHIVE } from "../data/biologyHistoricalP032Archive";
import { BIOLOGY_HISTORICAL_LEGACY_P03 } from "../data/biologyHistoricalLegacyP03";
import { BIOLOGY_2018_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2018P1";
import { BIOLOGY_2019_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2019P1";
import { BIOLOGY_2020_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2020P1";
import { BIOLOGY_2017_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2017P1";
import { BIOLOGY_2016_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2016P1";
import { BIOLOGY_2015_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2015P1";
import { BIOLOGY_2014_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2014P1";
import { BIOLOGY_2013_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2013MJ_P1";
import { BIOLOGY_2013_JAN_P1_DIGITIZATION } from "../data/biologyHistorical2013JanP1";
import { BIOLOGY_2012_MJ_P1_DIGITIZATION } from "../data/biologyHistorical2012P1";
import "../../principlesOfAccounts/practice/poaPractice.css";
import "../../principlesOfAccounts/practice/poaLayout.css";
import "../../officeAdministration/practice/oaPractice.css";
import "../../caribbeanHistory/practice/historyPractice.css";
import "../../geography/practice/geographyPractice.css";
import "./biologyPractice.css";

const path = "/practice/biology";
const historicalPapers = [
  BIOLOGY_2026_MJ_P1_DIGITIZATION_DRAFT,
  BIOLOGY_2025_MJ_P1_DIGITIZATION_DRAFT,
  BIOLOGY_2024_MJ_P1_DIGITIZATION,
  BIOLOGY_2022_MJ_P1_DIGITIZATION,
  BIOLOGY_2022_JAN_P1_DIGITIZATION,
  BIOLOGY_2021_MJ_P1_DIGITIZATION,
  BIOLOGY_2021_JAN_P1_DIGITIZATION,
  BIOLOGY_2020_MJ_P1_DIGITIZATION,
  BIOLOGY_2019_MJ_P1_DIGITIZATION,
  BIOLOGY_2018_MJ_P1_DIGITIZATION,
  BIOLOGY_2017_MJ_P1_DIGITIZATION,
  BIOLOGY_2016_MJ_P1_DIGITIZATION,
  BIOLOGY_2015_MJ_P1_DIGITIZATION,
  BIOLOGY_2014_MJ_P1_DIGITIZATION,
  BIOLOGY_2013_MJ_P1_DIGITIZATION,
  BIOLOGY_2013_JAN_P1_DIGITIZATION,
  BIOLOGY_2012_MJ_P1_DIGITIZATION,
  BIOLOGY_2011_MJ_P1_DIGITIZATION,
  ...BIOLOGY_HISTORICAL_P032_ARCHIVE,
  ...BIOLOGY_HISTORICAL_LEGACY_P03,
  BIOLOGY_2010_MJ_P1_DIGITIZATION,
  BIOLOGY_2009_MJ_P1_DIGITIZATION,
  BIOLOGY_2008_MJ_P1_DIGITIZATION,
  BIOLOGY_2007_MJ_P1_DIGITIZATION,
  BIOLOGY_2006_MJ_P1_DIGITIZATION,
  BIOLOGY_2005_MJ_P1_DIGITIZATION,
  BIOLOGY_2004_MJ_P1_DIGITIZATION,
  BIOLOGY_2003_MJ_P1_DIGITIZATION,
  BIOLOGY_2002_MJ_P1_DIGITIZATION,
  BIOLOGY_2025_JAN_P2_DIGITIZATION,
  BIOLOGY_2025_MJ_P2_DIGITIZATION,
  BIOLOGY_2018_JAN_P2_DIGITIZATION,
  BIOLOGY_2010_MJ_P2_DIGITIZATION,
  BIOLOGY_2009_MJ_P2_DIGITIZATION,
  BIOLOGY_2024_JAN_P2_DIGITIZATION,
  BIOLOGY_2024_MJ_P2_DIGITIZATION,
  BIOLOGY_2023_MJ_P2_DIGITIZATION,
  BIOLOGY_2023_JAN_P2_DIGITIZATION,
  BIOLOGY_2022_MJ_P2_DIGITIZATION,
  BIOLOGY_2021_MJ_P2_DIGITIZATION,
  BIOLOGY_2021_JAN_P2_DIGITIZATION,
  BIOLOGY_2020_JAN_P2_DIGITIZATION,
  BIOLOGY_2019_JAN_P2_DIGITIZATION,
  BIOLOGY_2019_MJ_P2_DIGITIZATION,
  BIOLOGY_2018_MJ_P2_DIGITIZATION,
  BIOLOGY_2017_MJ_P2_DIGITIZATION,
  BIOLOGY_2017_JAN_P2_DIGITIZATION,
  BIOLOGY_2016_MJ_P2_DIGITIZATION,
  BIOLOGY_2015_MJ_P2_DIGITIZATION,
  BIOLOGY_2015_JAN_P2_DIGITIZATION,
  BIOLOGY_2014_MJ_P2_DIGITIZATION,
  BIOLOGY_2013_MJ_P2_DIGITIZATION,
  BIOLOGY_2012_MJ_P2_DIGITIZATION,
  BIOLOGY_2011_MJ_P2_DIGITIZATION,
  BIOLOGY_2008_MJ_P2_DIGITIZATION,
  BIOLOGY_2008_JAN_P2_DIGITIZATION,
  BIOLOGY_2007_MJ_P2_DIGITIZATION,
  BIOLOGY_2007_JAN_P2_DIGITIZATION,
  BIOLOGY_2006_MJ_P2_DIGITIZATION,
  BIOLOGY_2005_MJ_P2_DIGITIZATION,
  BIOLOGY_2026_MJ_P2_DIGITIZATION_DRAFT,
];
const papersById = new Map([...BIOLOGY_PRACTICE_PAPERS, ...historicalPapers].map(paper => [paper.id,paper]));
const paperChoices = [
  {paper:1,id:"bio-practice-01",title:"Paper 1",subtitle:"Multiple choice",detail:"60 questions · 75 minutes"},
  {paper:2,id:"bio-practice-02",title:"Paper 2",subtitle:"Data analysis, structured and extended responses",detail:"6 questions · 150 minutes · 100 marks"},
  {paper:3,id:"bio-practice-032",title:"Paper 032",subtitle:"Practical skills",detail:"130 minutes · 40 marks"},
];
const codec = values => ({decode:value=>values.includes(value)?value:values[0],replace:true});
const renderDrawing = ({ part, ...props }) => <GeographySketch key={part.id} background={part.background} ariaLabel={part.drawingLabel || `Diagram response for ${part.label || "this question"}`} instructions={part.drawingInstructions} {...props} />;

export default function BiologyPracticeHub({userId,supabase,onBack}) {
  const [view] = usePracticeRouteState(BIOLOGY_ID,"view","home",codec(["home","library","exam","topic"]));
  const [paperNumber] = usePracticeRouteState(BIOLOGY_ID,"paper","1",codec(["1","2","3"]));
  const [paperId] = usePracticeRouteState(BIOLOGY_ID,"source","",{decode:value=>papersById.has(value)?value:""});
  const [topicId] = usePracticeRouteState(BIOLOGY_ID,"topic","",{decode:value=>BIOLOGY_TOPICS.some(topic=>topic.id===value)?value:""});
  const go = params => writeSparkNestedRoute(path,params);
  const paper = papersById.get(paperId);
  const topic = BIOLOGY_TOPICS.find(item=>item.id===topicId);
  const topicPaper = useMemo(()=>{
    if(!topic)return null;
    const questions=BIOLOGY_PAPER_1.questions.filter(question=>question.topicId===topic.id);
    return questions.length?{...BIOLOGY_PAPER_1,id:`bio-topic-${topic.id}`,topicId:topic.id,sectionId:topic.sectionId,title:`${topic.title} practice`,duration:Math.max(5,Math.ceil(questions.length*1.25)),totalMarks:questions.length,questions,allQuestions:true}:null;
  },[topic]);
  const resolvedView=(view==="exam"&&!paper)||(view==="topic"&&!topicPaper)?"library":view;
  const selected = useMemo(()=>paperChoices.find(option=>String(option.paper)===paperNumber)||paperChoices[0],[paperNumber]);
  const backToLibrary = () => go({view:"library",paper:paper.paper});

  if (view === "exam" && paper) return <HistoryExam key={`${userId||"guest"}:${paper.id}`} paper={paper}
    userId={userId} supabase={supabase} subjectId={BIOLOGY_ID} subjectName="Biology" onBack={backToLibrary} renderDrawing={renderDrawing} />;
  if (view === "topic" && topic && topicPaper) return <HistoryExam key={`${userId||"guest"}:${topicPaper.id}`} paper={topicPaper}
    userId={userId} supabase={supabase} subjectId={BIOLOGY_ID} subjectName="Biology" onBack={()=>go({view:"library",paper:"1"})} renderDrawing={renderDrawing} />;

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
          <p>Work through a digitized CSEC paper, with its original figures and answer choices.</p></div>
        <div className="bio-historical-list">
          {historicalPapers.map(item=><article className="bio-historical-card" key={item.id}>
            <div><strong>{item.title}</strong><span>{item.paper === 1 ? "Multiple choice" : item.paper === 3 ? "Practical skills" : "Structured responses"} · {item.questions.length} questions · {item.duration} minutes · {item.totalMarks} marks</span></div>
            <button className="oa-primary" type="button" onClick={()=>go({view:"exam",paper:item.paper,source:item.id})}>Open paper</button>
          </article>)}
        </div>
      </section>
      <section className="bio-practical-tip"><strong>Practical reminder</strong><p>State what you will change, what you will measure and what you will keep the same. Record observations first; explain what they mean afterwards.</p></section>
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



