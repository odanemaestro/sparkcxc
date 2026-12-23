import React,{useEffect,useMemo,useState} from "react";
import PobHistoricalPaper1Preview from "./PobHistoricalPaper1Preview";
import {getPobHistoricalP1Source} from "../data/pobHistoricalPaper1Batch1Exam";
import {POB_HISTORICAL_PAPER1_BANKS} from "../data/pobHistoricalPaper1Registry";
import {readAnswers,saveAnswers,readView,viewKey} from "./pobArchiveStorage";

const answerChoice=row=>{
 const option=row.proposedOption||row.answer||row.correctOption||row.correctAnswer||null;
 return /^[ABCD]$/.test(String(option||""))?option:null;
};
const getMcqs=bank=>{
 const rows=Array.isArray(bank.questions)?bank.questions:Array.isArray(bank.entries)?bank.entries:Array.isArray(bank.proposedEntries)?bank.proposedEntries:[];
 return rows.filter(q=>Number.isInteger(q.number)).sort((a,b)=>a.number-b.number);
};
const sourceMissing=(row,bank)=>row?.sourceQuestionPresent===false||
 /missing|disputed|academic-dispute|uncertain/i.test(String(row?.status||row?.academicStatus||""))||
 Boolean(row?.dispute||row?.disputeType||row?.uncertainty||row?.issue||
         bank?.answerReviewNotes?.[row?.number]);

export default function HistoricalPaper1({paperId,userId,supabase}){
 const record=POB_HISTORICAL_PAPER1_BANKS.find(row=>row.id===paperId);
 if(getPobHistoricalP1Source(record.id))return <PobHistoricalPaper1Preview record={record} userId={userId} supabase={supabase}/>;
 return <Paper1Reference record={record} userId={userId}/>;
}

function Paper1Reference({record,userId}){
 const mcqs=useMemo(()=>getMcqs(record.bank),[record]);
 const [answers,setAnswers]=useState(()=>readAnswers(record.id,userId));
 const [submitted,setSubmitted]=useState(()=>readView(record.id,userId).submitted===true);

 useEffect(()=>{try{localStorage.setItem(viewKey(record.id,userId),JSON.stringify({submitted}))}catch{}},[record.id,userId,submitted]);
 useEffect(()=>saveAnswers(record.id,userId,answers),[record.id,userId,answers]);
 const gradable=mcqs.filter(q=>!sourceMissing(q,record.bank)&&answerChoice(q));
 const correct=gradable.filter(q=>answers[q.number]===answerChoice(q)).length;
 const answered=mcqs.filter(q=>answers[q.number]).length;
 return <section className="pob-archive-exam" aria-label="Historical Paper 1 practice">
   <h3>Paper 1 · Source-text incomplete</h3>
   <p>This historical paper does not yet contain the original question text and four answer choices in SPARK. An answer key alone is not a simulated examination. The answer sheet below is an optional reference tool for students who already have the printed question booklet.</p>
   <div className="pob-archive-summary"><span>{mcqs.length} entries in reference answer sheet</span><span>{answered} answered</span><span>{gradable.length} provisional key entries</span></div>
   {!mcqs.length?<p>The answer-key source for this paper needs further review.</p>:<details className="pob-archive-reference"><summary>Use optional answer sheet with your own original paper</summary>
     <div className="pob-archive-mcq-grid">{mcqs.map(row=>{
       const missing=sourceMissing(row,record.bank),choice=answers[row.number]||"",right=answerChoice(row);
       return <fieldset key={row.number} className={"pob-archive-mcq"+(missing?" is-missing":"")}>
         <legend>Question {row.number}</legend>
         {missing?<p>Missing or academically disputed source answer. Excluded from your provisional score.</p>:
         <div className="pob-archive-choices">{["A","B","C","D"].map(option=><label key={option}>
           <input type="radio" name={record.id+"-"+row.number} value={option}
             checked={choice===option} disabled={submitted}
             onChange={()=>setAnswers(prev=>({...prev,[row.number]:option}))}/>
           {option}
         </label>)}</div>}
         {submitted&&!missing&&<div className="pob-archive-answer">
           <strong>{right?"SPARK key: "+right:"Key under review"}</strong>
           {right&&<p>{choice===right?"Matches the SPARK answer.":choice?"Different from the SPARK key.":"No answer provided."}</p>}
           <p>{row.explanation||"No additional answer explanation recorded."}</p>
           {(row.uncertainty||row.disputeDetail||row.disputeType)&&<small>Flagged for academic review: {row.uncertainty||row.disputeDetail||row.disputeType}</small>}
         </div>}
       </fieldset>;
     })}</div>
   <div className="pob-archive-actions">
       {!submitted?<button type="button" className="pob-primary" onClick={()=>setSubmitted(true)}>Check answers against SPARK key</button>
       :<><strong role="status">Provisional score: {correct} / {gradable.length}</strong>
         <button type="button" className="secondary" onClick={()=>setSubmitted(false)}>Edit my answers</button></>}
     </div>
     <small>This score compares your selections with SPARK's provisional key, not an independently authenticated CXC marking key. Original stem/option verification and disputed items remain under review.</small>
   </details>}
 </section>;
}
