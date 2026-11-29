/**
 * Source-shape adapters only. No grading decisions or final-score release.
 * Preserve original student responses and paper mark allocations.
 */
const valid=n=>typeof n==="number"&&Number.isFinite(n)&&n>0;
const good=s=>typeof s==="string"&&s.trim().length>0;
function finish(criteria,responses){
 const seen=new Set();
 for(const c of criteria){
  if(!good(c.id)||!valid(c.maxMarks)||seen.has(c.id))throw new TypeError("Invalid or duplicate Paper 2 criterion");
  seen.add(c.id);
 }
 if(!criteria.length)throw new TypeError("Empty Paper 2");
 return {criteria,responses};
}
export function mapSocialStudiesPaper2({questions=[],responses:answers={}}={}){
 if(!Array.isArray(questions)||!answers||typeof answers!=="object"||Array.isArray(answers))throw new TypeError("Invalid Social Studies input");
 const criteria=[],responses={};
 for(const q of questions){
  if(!good(q?.id))throw new TypeError("Invalid Social Studies question");
  if(q.type==="structured"){
   if(!Array.isArray(q.parts)||!q.parts.length)throw new TypeError("Missing Social Studies parts");
   q.parts.forEach((p,index)=>{
    if(!valid(p?.marks))throw new TypeError("Invalid Social Studies part marks");
    const key=q.id+":part:"+index;
    criteria.push({id:key,maxMarks:p.marks,acceptedPhrases:[],kind:"written",sourcePartId:key,sourceFormat:"social-studies"});
    responses[key]=typeof answers[key]==="string"?answers[key]:"";
   });
  }else if(q.type==="essay"){
   if(!valid(q.totalMarks))throw new TypeError("Invalid Social Studies essay marks");
   criteria.push({id:q.id,maxMarks:q.totalMarks,acceptedPhrases:[],kind:"essay",sourcePartId:q.id,sourceFormat:"social-studies"});
   responses[q.id]=typeof answers[q.id]==="string"?answers[q.id]:"";
  }else throw new TypeError("Unsupported Social Studies question");
 }
 return finish(criteria,responses);
}
export function mapMathematicsPaper2({questions=[],answers={}}={}){
 if(!Array.isArray(questions)||!answers||typeof answers!=="object"||Array.isArray(answers))
  throw new TypeError("Invalid Mathematics input");
 const criteria=[],responses={},seenQuestions=new Set();
 for(const q of questions){
  if(!good(q?.question_id)||seenQuestions.has(q.question_id)||
   !Array.isArray(q.parts)||!q.parts.length)
   throw new TypeError("Invalid or duplicate Mathematics question");
  seenQuestions.add(q.question_id);
  const partAnswers=answers[q.question_id];
  let partTotal=0;
  for(const p of q.parts){
   if(!good(p?.id)||!Number.isSafeInteger(p?.marks)||p.marks<=0)
    throw new TypeError("Invalid Mathematics part");
   const id=q.question_id+"::"+p.id;
   criteria.push({id,maxMarks:p.marks,acceptedPhrases:[],kind:"structured",
    sourcePartId:id,sourceFormat:"mathematics"});
   responses[id]=partAnswers&&typeof partAnswers==="object"&&!Array.isArray(partAnswers)
    &&Object.hasOwn(partAnswers,p.id)?partAnswers[p.id]:null;
   partTotal+=p.marks;
  }
  if(q.marks!==undefined&&(!Number.isSafeInteger(q.marks)||q.marks!==partTotal))
   throw new TypeError("Mathematics question mark total mismatch");
 }
 return finish(criteria,responses);
}

/** HSB source mapping only. Unreviewed prose and diagrams remain unresolved. */
export function mapHumanSocialBiologyPaper2({questions=[],answers={},expectedMarks}={}){
 if(!Array.isArray(questions)||!answers||typeof answers!=="object"||Array.isArray(answers))
  throw new TypeError("Invalid Human and Social Biology input");
 const criteria=[],responses={},seenQuestions=new Set();
 for(const question of questions){
  if(!good(question?.id)||seenQuestions.has(question.id)||!Array.isArray(question.parts)||!question.parts.length)
   throw new TypeError("Invalid or duplicate Human and Social Biology question");
  seenQuestions.add(question.id);
  for(const part of question.parts){
   if(!good(part?.id)||!valid(part.marks))throw new TypeError("Invalid Human and Social Biology part");
   criteria.push({id:part.id,maxMarks:part.marks,acceptedPhrases:[],kind:"written",
    responseType:part.responseType||"written",sourcePartId:part.id,sourceFormat:"human-social-biology"});
   const answer=Object.hasOwn(answers,part.id)?answers[part.id]:null;
   const drawing=Object.hasOwn(answers,`${part.id}:drawing`)?answers[`${part.id}:drawing`]:null;
   responses[part.id]=drawing==null?answer:{answer,drawing};
  }
 }
 const mapped=finish(criteria,responses);
 if(expectedMarks!==undefined&&(!Number.isSafeInteger(expectedMarks)||
    criteria.reduce((sum,item)=>sum+item.maxMarks,0)!==expectedMarks))
  throw new TypeError("Human and Social Biology paper mark total mismatch");
 return mapped;
}
