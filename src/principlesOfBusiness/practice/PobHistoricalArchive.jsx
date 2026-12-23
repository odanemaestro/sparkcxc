import BackArrowIcon from "../../components/ui/BackArrowIcon";
import ForwardArrowIcon from "../../components/ui/ForwardArrowIcon";
import React,{useEffect} from "react";
import {usePracticeRouteState} from "../../routing/usePracticeRouteState";
import {POB_ARCHIVE_CATALOG} from "../data/pobArchiveCatalog";
import PobPracticeResource from "./PobPracticeResource";
import "./pobHistoricalArchive.css";

const loadPaper1=()=>import("./PobHistoricalPaper1");
const loadPaper2=()=>import("./PobHistoricalPaper2");
const sortPapers=(a,b)=>b.source.year-a.source.year||a.paper-b.paper||
 (a.source.sitting==="JAN"?-1:1)-(b.source.sitting==="JAN"?-1:1);
const records=POB_ARCHIVE_CATALOG.slice().sort(sortPapers);
const findRecord=id=>records.find(row=>row.id===id);

export default function PobHistoricalArchive({onBack,onOpenJanuary2026,supabase,userId}){
 const [kind,setKind]=usePracticeRouteState("principles-of-business","kind","all",{
   decode:raw=>["all","1","2"].includes(raw)?raw:"all",replace:true,
 });
 const [query,setQuery]=usePracticeRouteState("principles-of-business","search","",{decode:raw=>raw.slice(0,120),replace:true});
 const filtered=records.filter(record=>(kind==="all"||record.paper===Number(kind))&&
   (record.label.toLowerCase().includes(query.toLowerCase())||record.id.toLowerCase().includes(query.toLowerCase())));
 const [selected,setSelected]=usePracticeRouteState("principles-of-business","source",null,{
   decode:raw=>findRecord(raw)?raw:null,
 });
 const record=findRecord(selected);
 useEffect(()=>{try{window.scrollTo?.({top:0,behavior:"instant"})}catch{}},[selected]);
 return <main className="pob-exam"><div className="pob-exam-shell pob-archive">
  <div className="pob-exam-nav"><button type="button" onClick={record?()=>setSelected(null):onBack}><BackArrowIcon/> {record?"All historical papers":"Practice home"}</button><span>PRINCIPLES OF BUSINESS · HISTORICAL ARCHIVE</span></div>
  <header className="pob-exam-card pob-exam-intro"><span className="pob-exam-kicker">CSEC PRINCIPLES OF BUSINESS</span>
   <h1>{record?record.label:"Historical past papers"}</h1>
   <p>{record?"Use the SPARK answer guidance to review your work.":"Find a sitting by year, then choose Paper 1 for multiple choice or Paper 2 for written responses."}</p>
  </header>
  {record?<><div className="pob-archive-source"><strong>{record.source.filename}</strong><span>{record.source.pages} source pages · {record.source.year}</span>
   {record.source.reclassifiedFromPaper1&&<p>This original is Paper 2 although the supplied filename says Paper 1.</p>}
   {record.id==="POB-P1-2018-MJ"&&<p>The supplied scan omits original questions 53–57. SPARK does not invent these questions.</p>}
   {record.id==="POB-P2-2024-JAN"&&<p>Only a two-page typed transcription was supplied for this sitting; it is not the full original printed booklet.</p>}
  </div>
  {record.id==="POB-P2-2026-JAN"?<div className="pob-archive-exam">
   <h3>January 2026 Paper 2 · Full timed examination</h3>
   <p>Answer five questions in two hours, then use the marking guidance to review your work.</p>
   <button type="button" className="pob-primary" onClick={onOpenJanuary2026}>Open timed January 2026 Paper 2</button>
  </div>:<PobPracticeResource key={`${userId||"guest"}:${record.id}`} load={record.paper===1?loadPaper1:loadPaper2}
   label={record.label} paperId={record.id} userId={userId} supabase={supabase}/>}
  <button type="button" className="secondary pob-archive-return" onClick={()=>setSelected(null)}>Back to all 46 historical papers</button>
  </>:<>
    <div className="pob-archive-toolbar"><label htmlFor="pob-archive-search">Find a historical sitting
      <input id="pob-archive-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by year or paper…"/>
    </label><label htmlFor="pob-archive-kind">Paper type
      <select id="pob-archive-kind" value={kind} onChange={e=>setKind(e.target.value)}>
       <option value="all">All 46 historical sources</option><option value="1">Paper 1 · 20 sources</option><option value="2">Paper 2 · 26 sources</option>
      </select>
    </label></div>
    {filtered.length?<p className="pob-archive-small" role="status">{filtered.length} source {filtered.length===1?"paper":"papers"} shown.</p>:
     <div><p role="status">No papers match your search.</p>
      <button type="button" className="pob-primary" onClick={()=>{setQuery("");setKind("all")}}>Clear filters</button></div>}
    <div className="pob-archive-list">{filtered.map(record=><button key={record.id} className="pob-archive-tile" type="button" onClick={()=>setSelected(record.id)}>
      <span><strong>{record.label}</strong><small>{record.source.pages} pages · {record.hasPaper1Text?(record.id==="POB-P1-2023-JAN"?"Full 60-question source paper":"60-question text practice · review pending"):record.id==="POB-P2-2009-MJ"?"Complete source-written Paper 2":record.paper===1?"Answer-key reference · source text incomplete":"Written answers and mark schemes"}</small></span>
      <span className="pob-archive-arrow" aria-hidden="true"><ForwardArrowIcon/></span>
    </button>)}</div>
  </>}
 </div></main>;
}
