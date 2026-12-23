import React,{Suspense,useEffect,useState} from 'react';
import BackArrowIcon from '../../components/ui/BackArrowIcon';
import ForwardArrowIcon from '../../components/ui/ForwardArrowIcon';
import {writeSparkNestedRoute} from '../../routing/sparkRoutingV270';
import {usePracticeRouteState} from '../../routing/usePracticeRouteState';
import {recordSubjectActivity} from '../../subjects/subjectProgress';
import {oaAttemptKey,readOaAttempt} from './oaAttempts';
import '../../principlesOfAccounts/practice/poaPractice.css';
import '../../principlesOfAccounts/practice/poaLayout.css';
import './oaPractice.css';
const SUBJECT='office-administration';
const OfficeWorkspace=React.lazy(()=>import('../components/OfficeWorkspace'));
const OaExam=React.lazy(()=>import('./OaExam'));
const OaSourcePages=React.lazy(()=>import('./OaSourcePages'));
const WorkspaceFallback=()=> <div className="oa-library-loading" role="status" aria-live="polite">Opening Office Administration practice…</div>;
const selection=(allowed,fallback)=>({decode:raw=>allowed.includes(raw)?raw:fallback,replace:true});
const route='/practice/'+SUBJECT;
const go=(params,options)=>writeSparkNestedRoute(route,params,options);

// Older exam bookmarks sometimes contain only a source ID. The ID tells us
// which bank to fetch, but only a matching record can open an exam.
function sourceLibrary(sourceId) {
 if(sourceId.startsWith('OA-ORIGINAL-P1-'))return ['practice','1'];
 if(sourceId.startsWith('OA-ORIGINAL-02-'))return ['practice','2'];
 if(/^OA-(?:SPECIMEN-)?P1-/.test(sourceId))return ['historical','1'];
 if(sourceId.startsWith('OA-P2-'))return ['historical','2'];
 return null;
}

async function loadOaPaperLibrary(library,paperNumber) {
 let bank;
 if(library==='practice') {
  bank=paperNumber==='1'
   ? (await import('../data/oaPaper1')).OA_PAPER1S
   : (await import('../data/oaPaper2')).OA_PAPER2S;
 } else if(paperNumber==='1') {
  bank=(await import('../data/oaHistoricalPaper1')).OA_HISTORICAL_PAPER1S;
 } else {
  const [historical,specimen]=await Promise.all([
   import('../data/oaHistoricalPaper2'),
   import('../data/oaSpecimenPaper2.json'),
  ]);
  bank=[...historical.OA_HISTORICAL_PAPER2S,specimen.default];
 }
 return bank.map(p=>({...p,paper:Number(paperNumber)}))
  .sort((a,b)=>(b.year||0)-(a.year||0)||a.title.localeCompare(b.title));
}

export default function OaPracticeHub({userId,supabase,onBack}){
 const [view]=usePracticeRouteState(SUBJECT,'view','home',selection(['home','library','exam','source','workspace'],'home'));
 const [routePaper]=usePracticeRouteState(SUBJECT,'paper','1',selection(['1','2'],'1'));
 const [routeLibrary]=usePracticeRouteState(SUBJECT,'library','practice',selection(['practice','historical'],'practice'));
 const [sourceId]=usePracticeRouteState(SUBJECT,'source','',{decode:raw=>/^[a-z0-9][a-z0-9_-]{0,100}$/i.test(raw)?raw:''});
 const [requestedYear,setYear]=usePracticeRouteState(SUBJECT,'year','all',{decode:raw=>/^\d{4}$/.test(raw)?raw:'all',replace:true});
 const [tool,setTool]=usePracticeRouteState(SUBJECT,'tool','message',selection(['message','appointments','meeting','filing','stock','payroll','travel','sba'],'message'));
 const inPaper=view==='exam'||view==='source';
 const [library,paperNumber]=(inPaper&&sourceLibrary(sourceId))||[routeLibrary,routePaper];
 const bankKey=(view==='library'||inPaper)?library+paperNumber:null;
 const [bank,setBank]=useState(null);
 const loaded=bankKey&&bank?.key===bankKey;
 const list=loaded?bank.papers:null;
 const selected=inPaper&&list?.find(p=>p.id===sourceId);
 const years=[...new Set((list||[]).map(p=>p.year).filter(Boolean))].sort((a,b)=>b-a);
 const year=library==='historical'&&years.includes(Number(requestedYear))?requestedYear:'all';

 useEffect(()=>{
  if(!bankKey||loaded)return;
  let active=true;
  loadOaPaperLibrary(library,paperNumber).then(papers=>{
   if(active)setBank({key:bankKey,papers});
  }).catch(()=>{
   if(active)setBank({key:bankKey,error:true});
  });
  return()=>{active=false;};
 },[bankKey,library,paperNumber,loaded]);

 useEffect(()=>{
  if(!list)return;
  if(inPaper&&!selected) {
   go({view:'library',paper:paperNumber,library,year:year==='all'?null:year},{replace:true});
  } else if(year!==requestedYear) {
   setYear(year);
  }
 },[list,inPaper,selected,library,paperNumber,year,requestedYear,setYear]);
 useEffect(()=>{try{window.scrollTo?.({top:0,left:0,behavior:'instant'});}catch{}},[view,paperNumber,library]);
 const libraryParams={paper:paperNumber,library,year:year==='all'?null:year};
 const open=p=>go({view:p.questions?.length?'exam':'source',...libraryParams,source:p.id});
 const closePaper=()=>go({view:'library',...libraryParams});
 if(loaded&&bank.error)return <main className="poa-practice poa-practice-shell oa-practice">
  <button type="button" className="poa-back" onClick={()=>go({})}><BackArrowIcon/>Back to practice</button>
  <p role="alert">Office Administration papers could not be loaded.</p>
  <button type="button" className="oa-primary" onClick={()=>setBank(null)}>Try again</button>
 </main>;
 if(bankKey&&!list)return <main className="poa-practice poa-practice-shell oa-practice"><div className="oa-library-loading" role="status" aria-live="polite">Loading Office Administration papers…</div></main>;
 if(view==='exam'&&selected?.questions?.length)return <Suspense fallback={<WorkspaceFallback/>}><OaExam key={`${userId||'guest'}:${selected.id}`} paper={selected} userId={userId} supabase={supabase} onBack={closePaper}/></Suspense>;
 if(view==='source'&&selected)return <main className="poa-practice poa-exam oa-practice"><header className="poa-library-header"><h1>{selected.title}</h1><p>Office Administration · Historical paper</p></header><Suspense fallback={<WorkspaceFallback/>}><OaSourcePages source={selected} onClose={closePaper}/></Suspense></main>;
 if(view==='workspace')return <main className="poa-practice poa-practice-shell oa-practice"><button className="poa-back" type="button" onClick={()=>go({})}><BackArrowIcon/>Back to Office Administration practice</button><Suspense fallback={<WorkspaceFallback/>}><OfficeWorkspace key={userId||'guest'} userId={userId} initialTool={tool} onToolChange={setTool} onActivityComplete={event=>recordSubjectActivity({supabase,activity:{subjectId:SUBJECT,activityKey:event.activityKey,activityType:'lab',title:event.title,completed:true,metadata:{tool:event.metadata?.tool,practice:true}}}).catch(()=>{})}/></Suspense></main>;
 return <main className="poa-practice poa-practice-shell oa-practice"><button type="button" className="poa-back" onClick={()=>view==='library'?go({}):onBack?.()}><BackArrowIcon/>{view==='library'?'Back to practice':'Choose another subject'}</button>
  {view==='home'?<><header className="poa-library-header"><h1>Office Administration practice</h1><p>Prepare for the exam with full practice papers, explore historical questions and build the office skills you will use in real situations.</p></header><div className="poa-paper-choices">{[1,2].map(number=><button key={number} className="poa-paper-choice" type="button" onClick={()=>go({view:'library',paper:number})}><span className="poa-paper-choice-number">0{number}</span><span className="poa-paper-choice-copy"><strong>Paper {number}</strong><span>{number===1?'Multiple-choice examination':'Structured examination'}</span><small>{number===1?'60 questions · 75 minutes':'6 compulsory questions · 2 hours'}</small></span><ForwardArrowIcon/></button>)}</div><section className="poa-workspace-entry"><div><h2>Build your office skills</h2><p>Practise messages, appointments, documents, filing, stock records and more.</p></div><button className="oa-primary" type="button" onClick={()=>go({view:'workspace'})}>Open office workspace</button></section></>:<>
   <header className="poa-library-header"><h1>Office Administration Paper {paperNumber}</h1><p>{paperNumber==='1'?'Choose a multiple-choice paper and work through all 60 questions.':'Practise office procedures and prepare business documents using the information in each question.'}</p></header>
   <div className="poa-library-tabs" role="group" aria-label="Choose a paper library"><button type="button" aria-pressed={library==='practice'} onClick={()=>go({view:'library',paper:paperNumber})}>Practice papers</button><button type="button" aria-pressed={library==='historical'} onClick={()=>go({view:'library',paper:paperNumber,library:'historical'})}>Historical papers</button></div>
   {library==='historical'&&<label className="oa-library-filter">Year<select value={year} onChange={e=>setYear(e.target.value)}><option value="all">All years</option>{years.map(y=><option key={y} value={String(y)}>{y}</option>)}</select></label>}
   <div className="oa-library-list">{list.filter(p=>year==='all'||String(p.year)===year).map(p=>{const active=p.questions?.length&&readOaAttempt(oaAttemptKey(userId,p.id),p).phase==='exam';return <section className="poa-library-card" key={p.id}><div><h2>{p.title}</h2><p>{p.source==='specimen'||p.sitting==='SPECIMEN'?'CXC specimen':library==='historical'?'Historical examination':'SPARK practice paper'}{p.durationMinutes?` · ${p.durationMinutes} minutes`:''}{p.totalMarks?` · ${p.totalMarks} marks`:''}</p></div><button type="button" className="oa-primary" onClick={()=>open(p)}>{active?'Resume examination':'Open paper'}</button></section>;})}</div>
  </>}
 </main>;
}
