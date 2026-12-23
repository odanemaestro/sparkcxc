import React,{useEffect,useMemo,useRef,useState} from "react";
import {recordSubjectActivity} from "../../subjects/subjectProgress";
import {buildPobOwnerPaper2Bank} from "../data/pobPaper2OwnerSourceBank";
import {reviewPobHistoricalPaper2} from "../data/pobHistoricalPaper2RubricReview";
import {getPobP2VisualTask} from "../data/pobHistoricalPaper2Visual";
import PobHistoricalDiagramEditor from "./PobHistoricalDiagramEditor";
import {auditPobOwnerPaper2Calibration,POB_OWNER_P2_PILOT_IDS,pobOwnerP2BankVersion,POB_OWNER_P2_RUBRIC_VERSION} from "../../grading/pobOwnerArchiveCalibration";
import {POB_2009_MJ_P2_SOURCE,verifyPob2009SourcePrompts} from "../data/pobHistorical2009MjP2SourceQuestions";
import {startServerExamAttempt,submitServerExamAttempt} from "../../grading/serverExamAttempt";
import ServerMarkingReview from "../../grading/ServerMarkingReview";
import {defaultPobArchiveSelection,validatePobArchiveSelection,
  pobArchiveBankVersion,POB_ARCHIVE_RUBRIC_VERSION} from "../../grading/pobArchiveExaminer";
import {getPobHistoricalReviewBank} from "../data/pobHistoricalArchiveRegistry";
import {readAnswers,saveAnswers,readView,viewKey} from "./pobArchiveStorage";

export default function HistoricalPaper2({paperId,supabase,userId}){
 const record=getPobHistoricalReviewBank(paperId);
 const ownerBank=useMemo(()=>buildPobOwnerPaper2Bank(record.id,record.bank),[record.id,record.bank]);
 const paper=ownerBank||record.bank,questions=Array.isArray(paper.questions)?paper.questions:[];
 const [answers,setAnswers]=useState(()=>readAnswers(record.id,userId));
 const savedView=useMemo(()=>readView(record.id,userId),[record.id,userId]);
 const [submitted,setSubmitted]=useState(()=>savedView.submitted===true);
 const notificationAttempt=useRef(null);
 const [selected,setSelected]=useState(()=>Array.isArray(savedView.selected)&&validatePobArchiveSelection(paper,savedView.selected)?savedView.selected:defaultPobArchiveSelection(paper));
 const [serverAttemptId,setServerAttemptId]=useState(()=>typeof savedView.serverAttemptId==="string"?savedView.serverAttemptId:null);
 const [gradingBusy,setGradingBusy]=useState(false);
 const [gradingError,setGradingError]=useState("");
 useEffect(()=>{try{localStorage.setItem(viewKey(record.id,userId),JSON.stringify({submitted,selected,serverAttemptId}))}catch{}},[record.id,userId,submitted,selected,serverAttemptId]);
 useEffect(()=>saveAnswers(record.id,userId,answers),[record.id,userId,answers]);
 useEffect(()=>{
  if(!submitted||!userId||!supabase?.rpc||notificationAttempt.current===record.id)return;
  notificationAttempt.current=record.id;
  recordSubjectActivity({supabase,activity:{subjectId:"principles-of-business",activityKey:"exam:pob-historical-paper2:"+record.id+":"+Date.now(),activityType:"exam",title:"Principles of Business: "+record.label,completed:true,score:null,maxScore:null,percent:null,metadata:{paper:"02",paper_id:record.id,source:"historical-cxc-archive",grading_status:"model-answers-review",no_final_grade:true}}}).then(result=>{if(result?.error||result?.skipped)notificationAttempt.current=null}).catch(()=>{notificationAttempt.current=null});
 },[submitted,userId,supabase,record.id,record.label]);
 const selectionValid=validatePobArchiveSelection(paper,selected);
 const rubricReview=useMemo(()=>ownerBank&&selectionValid?
   reviewPobHistoricalPaper2(answers,paper,selected):null,[ownerBank,selectionValid,answers,paper,selected]);
 const openQuestionCount=questions.length;
 const ownerAudit=useMemo(()=>ownerBank?auditPobOwnerPaper2Calibration(record):null,[ownerBank,record]);
 const ownerPilotReady=Boolean(ownerBank&&POB_OWNER_P2_PILOT_IDS.includes(record.id)&&ownerAudit?.ready);
 // Owner-source grading is an independent release. Keep its request button hidden
 // until the marker worker, database switch and examiner pilot are deliberately opened.
 const ownerPublicReleased=process.env.REACT_APP_POB_OWNER_SOURCE_MARKING==="true";
 const scoreEnabled=(!ownerBank||(ownerPilotReady&&ownerPublicReleased))&&process.env.REACT_APP_SERVER_MARKING==="true" &&
   process.env.REACT_APP_POB_HISTORICAL_ARCHIVE_MARKING==="true";
 const gradeWithServer=async()=>{
  if(!selectionValid||gradingBusy||serverAttemptId)return;
  setGradingBusy(true);setGradingError("");
  try{
   const started=await startServerExamAttempt({supabase,subjectId:"principles-of-business",
     paper:"02",mode:"timed",durationSeconds:7200,
     bankVersion:ownerBank?pobOwnerP2BankVersion(record.id):pobArchiveBankVersion(record.id),
     rubricVersion:ownerBank?POB_OWNER_P2_RUBRIC_VERSION:POB_ARCHIVE_RUBRIC_VERSION,graderVersion:"online-v1",
     metadata:{paper_id:record.id,source_sha256:record.source.sourceSha256,
       selected_questions:selected,source:"historical-cxc-archive",
       owner_source_provisional:Boolean(ownerBank)}});
   if(!started.available||!started.attempt_id)throw new Error("Historical attempt could not start");
   const snapshot={};
   for(const q of questions.filter(q=>selected.includes(q.number)))
     for(const part of (q.parts||q.items||[])){
       const id="Q"+q.number+":"+part.id;
       snapshot[record.id+":"+id]=String(answers[id]||"");
     }
   const result=await submitServerExamAttempt({
     supabase,attemptId:started.attempt_id,responses:snapshot,
     score:null,maxScore:100,metadata:{source:"historical-archive-practice",
       grading_status:"server-pending",owner_source_provisional:Boolean(ownerBank)}});
   if(!result.available)throw new Error("Historical answers could not be submitted");
   setServerAttemptId(started.attempt_id);
  }catch{
   setGradingError("Online marking could not be requested. Your answers are saved; please try again.");
  }finally{setGradingBusy(false);}
 };
 const parts=questions.reduce((n,q)=>n+(q.parts||q.items||[]).length,0);
 const total=questions.reduce((n,q)=>n+Number(q.marks||q.maxMarks||q.maximumMarks||0),0);
 const sourceComplete=record.id==="POB-P2-2009-MJ"&&verifyPob2009SourcePrompts(paper).valid;
 return <section className="pob-archive-exam" aria-label="Historical Paper 2 answer-bank review">
  <h3>Paper 2 · Written-answer practice and marking guide</h3>
  <p>{ownerBank?"Owner-supplied numbered questions and detailed worked answers are included. Answer the compulsory questions and any permitted alternatives. SPARK applies the authored mark scheme first. Optional AI feedback is separate and is not needed to view the full criteria and confirmed marks.":sourceComplete?"All seven original source questions, case studies, question choices and 36 written parts are transcribed for this sitting. Submit five questions according to the original examination rules.":"SPARK-authored answers and mark allocations are available. Many printed questions, diagrams and tables have not been faithfully digitised; source summaries are identified and cannot be treated as the original examination."}</p>
  {ownerAudit?.visualIssues?.length>0&&<p className="pob-archive-visual-note" role="note">This source contains a figure requiring original-page review or a diagram students must draw. The figure is shown where supplied, but this sitting is not approved for numerical marking of visual tasks.</p>}
  {ownerAudit?.rubricReady&&<p className="pob-archive-rubric-status"><strong>SPARK marking scheme ready.</strong> All original answer parts and criteria reconcile to the candidate's 100 marks. Written alternatives requiring interpretation are not automatically penalised; optional AI feedback is separate.</p>}
  <div className="pob-archive-summary"><span>{questions.length} offered questions</span><span>{parts} answer parts</span><span>{total} offered marks</span><span>100 candidate marks</span></div>
  {openQuestionCount>5&&<div className="pob-archive-optional" aria-label="Original Paper 2 optional question selection">
    <strong>Choose the questions required by this sitting</strong>
    <p>The original rules require Questions 1, 2, 3 and one from each optional pair.</p>
    {[ [4,5],[6,7],...(openQuestionCount===9?[[8,9]]:[])].map(pair=><label key={pair[0]}>
      Question {pair[0]} or {pair[1]}
      <select value={selected.find(n=>pair.includes(n))||pair[0]}
        disabled={submitted}
        onChange={event=>setSelected(previous=>previous.filter(n=>!pair.includes(n))
           .concat(Number(event.target.value)).sort((a,b)=>a-b))}>
        {pair.map(n=><option key={n} value={n}>Question {n}</option>)}
      </select>
    </label>)}
  </div>}
  {questions.length?<>
   {questions.filter(q=>selected.includes(q.number)).map(q=><details className="pob-archive-question" key={q.number} open={submitted||q.number===1}>
     <summary>Question {q.number} · {q.marks||q.maxMarks||q.maximumMarks||"?"} marks</summary>
     {ownerBank&&q.context&&<p className="pob-archive-context">{q.context}</p>}
     {ownerBank&&q.diagramSvg&&<div className="pob-archive-source-diagram"><img alt={"Supplied figure for Question "+q.number} src={"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(q.diagramSvg)}/></div>}
     {sourceComplete&&!ownerBank&&POB_2009_MJ_P2_SOURCE.contexts[q.number]&&<p className="pob-archive-context">{POB_2009_MJ_P2_SOURCE.contexts[q.number]}</p>}
     {(q.parts||q.items||[]).map(part=>{
       const id="Q"+q.number+":"+part.id;
       const exact=(sourceComplete&&!ownerBank&&POB_2009_MJ_P2_SOURCE.prompts[q.number+":"+part.id])||part.prompt||part.sourceQuestion||null;
       const prompt=exact||part.sourcePromptSummary||null;
       const partReview=rubricReview?.questions.find(row=>row.number===q.number)?.parts.find(row=>row.id===id);
       const visualTask=ownerBank&&getPobP2VisualTask(record.id,id);
       return <div className="pob-archive-written" key={id}>
         <label htmlFor={record.id+id}><strong>({part.id})</strong> {prompt||"Answer this part using the printed question paper."} <span>{part.marks} marks</span></label>
         {ownerBank&&part.diagramSvg&&<div className="pob-archive-source-diagram"><img alt={"Supplied figure for Question "+q.number+" ("+part.id+")"} src={"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(part.diagramSvg)}/></div>}
         {!exact&&<p className="pob-archive-small" role="note">SPARK question summary only. Original printed wording and any accompanying figures have not been verified here.</p>}
         {visualTask?<PobHistoricalDiagramEditor paperId={record.id} partKey={id}
           value={answers[id]} disabled={submitted}
           onChange={value=>setAnswers(prev=>({...prev,[id]:value}))}/>:
          <textarea id={record.id+id} rows={3}
           value={typeof answers[id]==="string"?answers[id]:""} disabled={submitted}
           placeholder="Write your answer in complete sentences."
           onChange={e=>setAnswers(prev=>({...prev,[id]:e.target.value}))}/>}
         {submitted&&<div className="pob-archive-scheme">
           {partReview&&<p className="pob-archive-part-status"><strong>{partReview.assessedMarks===null?"Written response: further rubric assessment needed":partReview.assessedMarks+" / "+partReview.availableMarks+" marks confirmed by SPARK"}</strong></p>}
           <strong>SPARK model answer</strong><p>{part.modelAnswer||"Model answer is still being authored."}</p>
            {part.answerDiagramSvg&&<div className="pob-archive-source-diagram"><img alt={"Completed marking scheme diagram for Question "+q.number+" ("+part.id+")"} src={"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(part.answerDiagramSvg)}/></div>}
           {part.criteria?.length>0&&<><strong>Marking criteria</strong><ul>{part.criteria.map((criterion,i)=><li key={i}>
              {criterion.marks} mark{criterion.marks===1?"":"s"}: {criterion.rule}
              {partReview&&<small className="pob-criterion-result">{partReview.criteria[i]?.assessedMarks===null?" · Further evidence review":" · "+(partReview.criteria[i]?.assessedMarks||0)+" mark(s) confirmed"}</small>}
            </li>)}</ul></>}
           <small>Credit equivalent correct ideas and explanations. This is a SPARK-authored guide, not an official CXC marking scheme.</small>
         </div>}
       </div>
     })}
   </details>)}
   {submitted&&rubricReview&&<section className="pob-archive-marking-summary" aria-label="SPARK Paper 2 marking scheme results" role="status">
     <strong>SPARK rubric review</strong>
     <p>{rubricReview.assessedMarks!==null?"Confirmed score: "+rubricReview.assessedMarks+" / "+rubricReview.availableMarks+" marks":"Confirmed marks: "+rubricReview.confirmedMarks+" / "+rubricReview.availableMarks+". "+rubricReview.unresolvedParts+" written part(s) still require evidence-based assessment. This is not a final grade."}</p>
     <small>Blank parts receive zero. SPARK confirms independently verified calculations, written claims and diagram links. Equivalent answers stay pending when evidence is insufficient, never automatically wrong. AI is optional.</small>
   </section>}
   <div className="pob-archive-actions">
     {!submitted?<button type="button" className="pob-primary" disabled={!selectionValid} onClick={()=>setSubmitted(true)}>Submit responses and view marking scheme</button>
       :<><p role="status">Your answers have been saved. SPARK's answer guidance is shown under each question.</p>
         <button type="button" className="secondary" onClick={()=>setSubmitted(false)}>Edit responses</button></>}
   </div>
   {submitted&&scoreEnabled&&<div className="pob-archive-scoring">
      <strong>Provisional SPARK Paper 2 examiner</strong>
      <p>Optional AI feedback is supplementary to SPARK’s own rubric review. It cannot replace the authored mark scheme or convert uncertain evidence into a verified CXC result.</p>
      {!serverAttemptId&&<button type="button" className="pob-primary"
       disabled={gradingBusy||!supabase?.rpc||!userId} onClick={gradeWithServer}>
       {gradingBusy?"Sending responses…":"Request detailed AI practice marking"}
      </button>}
      {gradingError&&<p role="status">{gradingError}</p>}
      {serverAttemptId&&<ServerMarkingReview supabase={supabase} attemptId={serverAttemptId} autoStart/>}
    </div>}
   <small>{ownerBank?<>Question wording and worked solutions come from the uploaded Paper 2 transcription. They are not official CXC keys. The completed SPARK marking criteria are available independently of optional AI.</>:scoreEnabled?"This sitting is a pilot assessment using internally authored criteria, not an official CXC grade.":"SPARK model answers and rubrics are available independently of AI."}</small>
  </>:<p>No question-level marking guidance is available in this archive entry.</p>}
 </section>;
}
