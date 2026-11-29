import fs from "fs";
import {evaluateExistingSubjectPaper2V2 as examine} from "./serverPaper2V2SubjectEngine";
import {PAPER2_QUESTION_BANK} from "../practice/paper2QuestionBank";
import {check,checkMatrix} from "../practice/cxcMarking/checkers";
import physics1 from "../physics/paper2/data/spark-phy-p02-practice-1.json";
import physics2 from "../physics/paper2/data/spark-phy-p02-practice-2.json";
import physics3 from "../physics/paper2/data/spark-phy-p02-practice-3.json";
import physics4 from "../physics/paper2/data/spark-phy-p02-practice-4.json";
import {modelResponsesForPhysicsPaper2} from "../physics/paper2/physicsPaper2Marking";
import itData from "../informationTechnology/practice/itPaper2Data.json";
import {modelResponsesForInformationTechnologyPaper2} from "../informationTechnology/practice/itPaper2Marking";
import {englishAPaper2Sets,buildEnglishAPaper2} from "../englishA/data/englishAPaper2Bank";
import {POB_PAPER2_ORIGINAL_01} from "../principlesOfBusiness/data/pobPaper2Original";
import {CHEMISTRY_PAPER2_PRACTICE_SETS} from "../chemistry/data/chemistryPaper2Bank";
import IS_SPECS from "../integratedScience/data/integratedSciencePaper2Specs.json";
import hsbPaper2026 from "../humanSocialBiology/data/hsbArchive2026Paper2";
import hsbSimulationPaper2 from "../humanSocialBiology/data/hsbSimulationPaper2";
import {HSB_ARCHIVE} from "../humanSocialBiology/data/hsbArchive";
import {mapHumanSocialBiologyPaper2} from "./paper2RemainingAdaptersV2";
import {verifyCriterion} from "./v2CriterionVerifier";
import {fixturesForCriterion} from "./v2VerificationRun";
import {HSB_P2_EXACT_RULES,HSB_P2_EXACT_RULE_VERSION,HSB_P2_ENUMERATED_RULES,HSB_P2_ENUMERATED_RULE_VERSION,HSB_P2_LABELLED_RULES,HSB_P2_LABELLED_RULE_VERSION,HSB_P2_GRID_RULES,HSB_P2_GRID_RULE_VERSION,HSB_P2_CREDIT_ALL_RULES,HSB_P2_CREDIT_ALL_RULE_VERSION,hsbLabelledAnswerScore,hsbEnumeratedAnswerScore,hsbGridAnswerScore} from "./v2Fixtures/hsbPaper2ExactAnswers";

const row=(id,maxMarks,sourceMarking)=>({id,sourcePartId:id,maxMarks,sourceMarking});
// The registered Integrated Science scheme is the source bank item's.
const isSource=id=>{
 const [qid,pl,il]=id.split("::");
 const item=IS_SPECS[qid].parts.find(p=>p.label===pl).items.find(i=>i.label===il);
 return {requiredResponseType:item.response?.type||"lines",markScheme:item.markScheme};
};
// The registered Chemistry scheme is the source bank item's markScheme; the
// examiner refuses any other (source drift).
const chemistryScheme=(paperId,id)=>{
 const paper=CHEMISTRY_PAPER2_PRACTICE_SETS.find(p=>p.id===paperId);
 for(const q of paper.questions)for(const part of q.parts)for(const item of part.items)
  if(q.id+"::"+part.label+"::"+item.label===id)return item.markScheme;
 throw new Error("No chemistry source item "+id);
};
const example=(subjectId,paperId,criteria,responses={})=>
 examine({subjectId,paperId,criteria,responses});
test("Mathematics source mapping preserves M/A/B and ECF paper-part accounting",()=>{
 const q=PAPER2_QUESTION_BANK.find(x=>x.question_id==="p2-q1-v1");
 const criteria=q.parts.map(p=>row(q.question_id+"::"+p.id,p.marks,{
  answer:p.answer,criteria:p.criteria??null}));
 const r=example("mathematics","original-v1",criteria,
  Object.fromEntries(q.parts.map(p=>[q.question_id+"::"+p.id,{answer:p.answer,working:p.solution}])));
 expect(r.examinedParts).toBe(q.parts.length);
 expect(r.maxMarks).toBe(q.marks);
 expect(r.suggestedMarks).toBeGreaterThan(0);
 expect(r.suggestedMarks).toBeLessThanOrEqual(r.maxMarks);
 expect(r.canPublishFinalScore).toBe(r.unresolvedMarks===0);
});
test("Mathematics only certifies source-verified method marks for exact registered working",()=>{
 const q=PAPER2_QUESTION_BANK.find(x=>x.question_id==="p2f-q9");
 const part=q.parts.find(p=>p.id==="a");
 const criteria=q.parts.map(p=>row(q.question_id+"::"+p.id,p.marks,{
  answer:p.answer,criteria:p.criteria,solution:p.solution
 }));
 const id=q.question_id+"::a";
 const exact=example("mathematics","p2f",criteria,{
  [id]:{answer:"36.4",working:part.solution}
 }).rows.find(x=>x.criterionId===id);
 expect(exact.suggestedMarks).toBe(2);
 expect(exact.resolved).toBe(true);
 const near=example("mathematics","p2f",criteria,{
  [id]:{answer:"36.4",working:part.solution+" (unverified extra statement)"}
 }).rows.find(x=>x.criterionId===id);
 expect(near.suggestedMarks).toBe(2);
 expect(near.resolved).toBe(false);
});
test("Physics grades from original criteria and retains manual-unresolved boundary",()=>{
 const q=physics1.questions[0];
 const criteria=q.parts.map(p=>row(q.question_id+"::"+p.id,p.marks,p));
 const r=example("physics",physics1.paper_id,criteria,{});
 expect(r.maxMarks).toBe(q.parts.reduce((s,p)=>s+p.marks,0));
 expect(r.rows).toHaveLength(criteria.length);
 expect(r.canPublishFinalScore).toBe(r.unresolvedMarks===0);
});
test("IT uses its canonical deterministic examiner",()=>{
 const p=itData.papers[0],q=p.questions[0];
 const criteria=q.parts.map(x=>row(q.number+"-"+x.id,x.marks,x));
 const r=example("information-technology",p.id,criteria,{});
 expect(r.rows).toHaveLength(criteria.length);
 expect(r.maxMarks).toBe(q.parts.reduce((s,p)=>s+p.marks,0));
});
test("Chemistry written source evidence is bounded by its scheme",()=>{
 const id="CHEM-G1-Q1::(a)::(i)";
 const r=example("chemistry","CHEM-P2-PRACTICE-1",[row(id,1,chemistryScheme("CHEM-P2-PRACTICE-1",id))],{});
 expect(r.examinedParts).toBe(1);
 expect(r.maxMarks).toBe(1);
 expect(r.canPublishFinalScore).toBe(r.unresolvedMarks===0);
});
test("English A reuses authored bank and existing analytical examiner",()=>{
 const p=buildEnglishAPaper2(englishAPaper2Sets[0].id);
 const task=p.tasks.find(x=>!x.choiceGroup);
 expect(task).toBeTruthy();
 const r=example("english-a",p.id,[row(task.id,task.rubric.marks,{
  kind:task.kind,rubric:task.rubric})],{[task.id]:""});
 expect(r.rows).toHaveLength(1);
 expect(r.canPublishFinalScore).toBe(r.unresolvedMarks===0);
});
test("FNH uses the actual distinct-evidence grader",()=>{
 const id="FNH-SPARK-P2-ORIGINAL-01-Q1::a";
 const r=example("food-nutrition-and-health","practice-01",[row(id,2,{
  modelPoints:["Diet means usual foods and drinks consumed.","Diet provides energy and nutrients."]})],
 {[id]:"Diet refers to the normal foods and drinks someone consumes."});
 expect(r.suggestedMarks).toBeGreaterThanOrEqual(0);
 expect(r.suggestedMarks).toBeLessThanOrEqual(2);
});
test("Integrated Science item evidence respects its part ceiling",()=>{
 const id="IS-M1-P2-01::(a)::(i)";
 const r=example("integrated-science","is-fixed-source-pair-01",[row(id,4,isSource(id))],{});
 expect(r.maxMarks).toBe(4);
 expect(r.canPublishFinalScore).toBe(r.unresolvedMarks===0);
});
test("Social Studies concept list passes through original criterion logic",()=>{
 const id="ss-p2-q1::(a)";
 const r=example("social-studies","ss-p2-original-A",[row(id,2,{
  marking:{type:"list",maxMarks:2,maxPoints:2,marksPerPoint:1,
    points:[{id:"socialisation",concepts:["family_socialisation"]},
      {id:"protection",concepts:["family_protection"]}]}
 })],{});
 expect(r.maxMarks).toBe(2);
 expect(r.canPublishFinalScore).toBe(r.unresolvedMarks===0);
});
test("POB entire original paper preserves source ceiling and part identities",()=>{
 const rows=POB_PAPER2_ORIGINAL_01.questions.flatMap(q=>q.items.map(p=>
  row("POB-SPARK-P2-ORIGINAL-01-Q"+q.number+"::"+p.id,p.marks,{
   criteria:p.criteria,modelAnswer:p.modelAnswer
  })));
 const r=example("principles-of-business",POB_PAPER2_ORIGINAL_01.id,rows,{});
 expect(r.maxMarks).toBe(100);
 expect(r.examinedParts).toBe(rows.length);
 expect(r.canPublishFinalScore).toBe(r.unresolvedMarks===0);
});
test("all subject examiners fail closed for duplicate or inflated source criteria",()=>{
 expect(()=>example("mathematics","original-v1",[row("x",1,{}),row("x",1,{})])).toThrow();
 expect(()=>example("other","paper",[row("x",1,{})])).toThrow();
 expect(()=>example("english-a","paper",[row("not-a-real-task",100,{})])).toThrow();
});


test("English A irrelevant short responses receive no speculative V2 credit",()=>{
 const paper=buildEnglishAPaper2(englishAPaper2Sets[0].id);
 const task=paper.tasks.find(x=>!x.choiceGroup&&x.kind!=="summary");
 expect(task).toBeTruthy();
 const id=task.id;
 const result=example("english-a",paper.id,[row(id,task.rubric.marks,{
  kind:task.kind,rubric:task.rubric})],{
  [id]:"ZXQJ VMPQ UNRELATED RESPONSE TEST ONLY"
 });
 expect(result.suggestedMarks).toBe(0);
 expect(result.unresolvedMarks).toBe(task.rubric.marks);
 expect(result.canPublishFinalScore).toBe(false);
});
test("Physics manual graph marks require verified graph artefacts",()=>{
 const found=physics1.questions.flatMap(q=>(q.parts||[]).map(p=>({q,p})))
  .find(({p})=>p.responseType==="graph"&&p.criteria?.some(c=>c.manual===true));
 expect(found).toBeTruthy();
 const id=found.q.question_id+"::"+found.p.id;
 const result=example("physics",physics1.paper_id,[
  row(id,found.p.marks,found.p)
 ],{[id]:"ZXQJ VMPQ UNRELATED RESPONSE TEST ONLY"});
 expect(result.suggestedMarks).toBe(0);
 expect(result.unresolvedMarks).toBe(found.p.marks);
 expect(result.canPublishFinalScore).toBe(false);
});
test("Social Studies B/C essays route their registered content and organisation",()=>{
 for(const letter of ["b","c"]){
  const id="ss-p2-"+letter+"-q5";
  const criteria=[
   row(id+"::content",18,{component:"content"}),
   row(id+"::organisation",4,{component:"organisation"})
  ];
  const result=example("social-studies","ss-p2-original-"+letter.toUpperCase(),
   criteria,{[id]:"ZXQJ VMPQ UNRELATED RESPONSE TEST ONLY"});
  expect(result.maxMarks).toBe(22);
  expect(result.examinedParts).toBe(2);
  expect(result.canPublishFinalScore).toBe(false);
 }
});


test("Mathematics V2 grades the registered criteria, never a different bank fallback",()=>{
 const q=PAPER2_QUESTION_BANK.find(q=>q.question_id==="p2-q1-v1");
 const selected=q.parts.map(p=>row(q.question_id+"::"+p.id,p.marks,{
  answer:p.answer,criteria:p.id==="b1"?[
   {code:"B1",kind:"B",marks:1,field:"answer",depends:[],
    check:{type:"numeric",value:1234,tolerance:0.001}},
   {code:"B2",kind:"B",marks:1,field:"answer",depends:[],
    check:{type:"numeric",value:1234,tolerance:0.001}}
  ]:null
 }));
 const genuineBankAnswer=example("mathematics","original-v1",selected,{
  "p2-q1-v1::b1":{answer:"3600"}
 });
 const b1=genuineBankAnswer.rows.find(r=>r.criterionId==="p2-q1-v1::b1");
 expect(b1.suggestedMarks).toBe(0);
 expect(b1.resolved).toBe(true);
 const registeredAnswer=example("mathematics","original-v1",selected,{
  "p2-q1-v1::b1":{answer:"1234"}
 });
 const override=registeredAnswer.rows.find(r=>r.criterionId==="p2-q1-v1::b1");
 expect(override.suggestedMarks).toBe(2);
 expect(override.resolved).toBe(true);
});
test("Mathematics draft fallback marks never become final on a nonblank response",()=>{
 const q=PAPER2_QUESTION_BANK.find(q=>q.question_id==="p2-q1-v1");
 const criteria=q.parts.map(p=>row(q.question_id+"::"+p.id,p.marks,{
  answer:p.answer,criteria:null
 }));
 const evaluation=example("mathematics","original-v1",criteria,{
  "p2-q1-v1::a":{answer:"7",working:q.parts[0].solution}
 });
 const part=evaluation.rows.find(r=>r.criterionId==="p2-q1-v1::a");
 expect(part.resolved).toBe(false);
 expect(evaluation.canPublishFinalScore).toBe(false);
 expect(evaluation.unresolvedMarks).toBeGreaterThanOrEqual(3);
});
test("Mathematics registered manual criteria require further evidence review",()=>{
 const q=PAPER2_QUESTION_BANK.find(q=>q.question_id==="p2-q1-v1");
 const criteria=q.parts.map(p=>row(q.question_id+"::"+p.id,p.marks,{
  answer:p.answer,criteria:p.id==="b1"?[
   {code:"M1",kind:"M",marks:1,field:"working",depends:[],
    check:{type:"manual-verification",evidence:"Confirm correct method"}},
   {code:"A1",kind:"A",marks:1,field:"answer",depends:["M1"],
    check:{type:"numeric",value:3600,tolerance:0.01}}
  ]:null
 }));
 const evaluation=example("mathematics","original-v1",criteria,{
  "p2-q1-v1::b1":{answer:"3600",working:"4500 / 1.25"}
 });
 const part=evaluation.rows.find(r=>r.criterionId==="p2-q1-v1::b1");
 expect(part.resolved).toBe(false);
 expect(part.suggestedMarks).toBe(1);
 expect(evaluation.canPublishFinalScore).toBe(false);
});
test("Mathematics rejects mismatched source mark sums rather than using the bank",()=>{
 const q=PAPER2_QUESTION_BANK.find(q=>q.question_id==="p2-q1-v1");
 const criteria=q.parts.map(p=>row(q.question_id+"::"+p.id,p.marks,{
  answer:p.answer,criteria:p.id==="b1"?[
   {code:"B1",kind:"B",marks:1,field:"answer",
    check:{type:"numeric",value:3600}}
  ]:null
 }));
 expect(()=>example("mathematics","original-v1",criteria,{
  "p2-q1-v1::b1":{answer:"3600"}
 })).toThrow(/source|allocation/i);
});


test("Mathematics nested manual and unknown source checks never authorise final scores",()=>{
 const q=PAPER2_QUESTION_BANK.find(q=>q.question_id==="p2-q1-v1");
 for(const invalid of [
  {type:"anyOf",options:[
   {type:"numeric",value:3600},
   {type:"manual-verification",evidence:"Check working manually"}
  ]},
  {type:"completely-unrecognised-marking-rule",value:3600},
  {type:"allOf",options:[]}
 ]){
  const rows=q.parts.map(p=>row(q.question_id+"::"+p.id,p.marks,{
   answer:p.answer,criteria:p.id==="b1"?[
    {code:"B1",kind:"B",marks:1,field:"answer",check:invalid},
    {code:"B2",kind:"B",marks:1,field:"answer",
     check:{type:"numeric",value:3600}}
   ]:null
  }));
  const result=example("mathematics","original-v1",rows,{
   "p2-q1-v1::b1":{answer:"3600"}
  });
  const part=result.rows.find(x=>x.criterionId==="p2-q1-v1::b1");
  expect(part.resolved).toBe(false);
  expect(result.canPublishFinalScore).toBe(false);
 }
});


test("matrix scalar-times-inverse accepts equivalent rational entries, not unrelated numbers",()=>{
 const inverse={value:[[5/7,-3/7],[-1/7,2/7]],tolerance:1e-8};
 for(const answer of [
  "(1/7)[[5,-3],[-1,2]]",
  "M^-1 = (1/7)[[5,-3],[-1,2]]",
  "[[5/7,-3/7],[-1/7,2/7]]",
  "5/7,-3/7,-1/7,2/7"
 ]) expect(checkMatrix(answer,inverse).ok).toBe(true);
 for(const wrong of [
  "(1/8)[[5,-3],[-1,2]]",
  "(1/7)[[5,-3],[-2,1]]",
  "(1/7)[[5,-3],[-1,2]] OR [[1,0],[0,1]]",
  "The correct answer has entries 5, -3, -1 and 2.",
  "[[5,-3],[-1,2]]"
 ]) expect(checkMatrix(wrong,inverse).ok).toBe(false);
 const product={value:[[8,4],[4,9]]};
 expect(checkMatrix("[[8,4],[4,9]]",product).ok).toBe(true);
 expect(checkMatrix("8,4,4,9",product).ok).toBe(true);
 expect(checkMatrix("8,4,9,4",product).ok).toBe(false);
});
test("exact lowest-terms fraction cannot be replaced by a decimal or unreduced value",()=>{
 const exact={type:"fraction",value:9/5,requireFraction:true,simplified:true};
 expect(check("9/5",exact).ok).toBe(true);
 expect(check("1 4/5",exact).ok).toBe(true);
 expect(check("1.8",exact).ok).toBe(false);
 expect(check("18/10",exact).ok).toBe(false);
 expect(check("9/6",exact).ok).toBe(false);
});

test("unreviewed nonblank evidence cannot authorize final grading across subjects",()=>{
 const physicsPart=physics1.questions[0].parts[0];
 const physicsId=physics1.questions[0].question_id+"::"+physicsPart.id;
 const physicsResult=example("physics",physics1.paper_id,
  [row(physicsId,physicsPart.marks,physicsPart)],{[physicsId]:"answer"});
 expect(physicsResult.canPublishFinalScore).toBe(false);
 expect(physicsResult.unresolvedMarks).toBe(physicsPart.marks);
 const id="FNH-SPARK-P2-ORIGINAL-01-Q1::a";
 const fnhResult=example("food-nutrition-and-health","practice-01",
  [row(id,2,{modelPoints:["Diet means usual foods and drinks consumed.","Diet provides energy and nutrients."]})],
  {[id]:"Diet refers to usual foods and drinks consumed."});
 expect(fnhResult.canPublishFinalScore).toBe(false);
 expect(fnhResult.unresolvedMarks).toBe(2);
});

test("Math provisional logic rejects prose-only proofs and preserves blank-part zeros",()=>{
 const q=PAPER2_QUESTION_BANK.find(x=>x.question_id==="p2-q4-v1");
 expect(q).toBeTruthy();
 const criteria=q.parts.map(p=>row(q.question_id+"::"+p.id,p.marks,{
  answer:p.answer,
  criteria:p.id==="a1"?[{
   code:"B1",kind:"B",marks:p.marks,field:"answer",
   check:{type:"prose",tokens:["correct"],quorum:0.1}
  }]:p.criteria??null
 }));
 const nonblank=q.question_id+"::a1";
 const r=example("mathematics","original-v1",criteria,{
  [nonblank]:{answer:"correct"}
 });
 expect(r.rows.find(x=>x.criterionId===nonblank)?.resolved).toBe(false);
 expect(r.canPublishFinalScore).toBe(false);
 for(const part of q.parts.filter(x=>x.id!=="a1")){
  const outcome=r.rows.find(x=>x.criterionId===q.question_id+"::"+part.id);
  expect(outcome.suggestedMarks).toBe(0);
  expect(outcome.resolved).toBe(true);
 }
});

test("stale Mathematics server answer is rejected before grading",()=>{
 const q=PAPER2_QUESTION_BANK.find(x=>x.question_id==="p2-q1-v9");
 expect(q).toBeTruthy();
 const criteria=q.parts.map(p=>row(q.question_id+"::"+p.id,p.marks,{
  answer:p.id==="b1"?"2240.00":p.answer,
  criteria:p.criteria??null
 }));
 expect(()=>example("mathematics","original-v9",criteria,{}))
  .toThrow(/registered answer differs from assembled source/);
});

test.each([
 ["chemistry","CHEM-P2-PRACTICE-1","CHEM-G1-Q1::(a)::(i)",1,
  chemistryScheme("CHEM-P2-PRACTICE-1","CHEM-G1-Q1::(a)::(i)"),
  "Time taken for the cross to disappear / reaction time."],
 ["integrated-science","is-fixed-source-pair-01","IS-M1-P2-01::(a)::(ii)",1,
  isSource("IS-M1-P2-01::(a)::(ii)"),
  "Produces pollen grains (male gametes)."],
 ["food-nutrition-and-health","practice-01","FNH-SPARK-P2-ORIGINAL-01-Q1::a",1,
  {modelPoints:["Diet means the usual foods and drinks consumed by a person."]},
  "Diet means the usual foods and drinks consumed by a person."]
])("source-canonical denial never receives a mark or verified approval (%s)",(
 subject,paper,id,marks,marking,point)=>{
 const criteria=[row(id,marks,marking)];
 const positive=example(subject,paper,criteria,{[id]:point});
 const denied=example(subject,paper,criteria,{
  [id]:"It is false that "+point
 });
 const contrary=example(subject,paper,criteria,{
  [id]:"It is incorrect to say "+point
 });
 const contradiction=example(subject,paper,criteria,{
  [id]:point+"\\nIt is false that "+point
 });
 const contradictionAlt=example(subject,paper,criteria,{
  [id]:point+". It is incorrect to say "+point
 });
 expect(positive.suggestedMarks).toBeGreaterThanOrEqual(0);
 for(const outcome of [denied,contrary,contradiction,contradictionAlt]){
  expect(outcome.suggestedMarks).toBe(0);
  expect(outcome.unresolvedMarks).toBe(marks);
  expect(outcome.canPublishFinalScore).toBe(false);
  // The publication RPC accepts only the subject examiner method.
  expect(outcome.rows[0].method).toBe({chemistry:"existing-chemistry-evidence",
   "integrated-science":"existing-integrated-science-evidence",
   "food-nutrition-and-health":"existing-FNH-criterion-evidence"}[subject]);
 }
});

test("private V2 IT source verifier retains IPO input variables and visual database key evidence",()=>{
 const paper=itData.papers[0];
 const models=modelResponsesForInformationTechnologyPaper2(paper);
 const actual=[
  {q:paper.questions.find(x=>x.number===3),id:"a"},
  {q:paper.questions.find(x=>x.number===3),id:"b"},
  {q:paper.questions.find(x=>x.number===4),id:"a"},
  {q:paper.questions.find(x=>x.number===4),id:"c"}
 ];
 for(const {q,id} of actual){
  const part=q.parts.find(p=>p.id===id);
  const key=q.number+"-"+id;
  // Production schema intentionally has no responseSpec or question.visual.
  const source=row(key,part.marks,{
   prompt:part.prompt,markScheme:part.markScheme,
   profile:part.profile,responseType:part.responseType
  });
  const model=example("information-technology",paper.id,[source],{
   [key]:models[key]
  });
  // The rehydrated source gives the model answer full, certain credit.
  expect(model.suggestedMarks).toBe(part.marks);
  expect(model.canPublishFinalScore).toBe(true);
  const unrelated=example("information-technology",paper.id,[source],{
   [key]:"ZXQJ VMPQ UNRELATED RESPONSE TEST ONLY"
  });
  expect(unrelated.suggestedMarks).toBe(0);
 }
});
test("private V2 rejects changed IT source prompts, schemes or ceiling",()=>{
 const paper=itData.papers[0];
 const part=paper.questions[0].parts[0];
 const key="1-"+part.id;
 const source={prompt:part.prompt,markScheme:part.markScheme,
  profile:part.profile,responseType:part.responseType};
 for(const invalid of [
  {...source,prompt:"Unrelated replacement question"},
  {...source,markScheme:["One unrelated scheme"]},
  {...source,responseType:"graph"}
 ]){
  expect(()=>example("information-technology",paper.id,
   [row(key,part.marks,invalid)],{[key]:"Some response"}))
   .toThrow(/source drift/i);
 }
 expect(()=>example("information-technology",paper.id,
  [row(key,part.marks+1,source)],{})).toThrow(/source drift/i);
});

test.each([physics1,physics2,physics3,physics4])("private V2 does not convert %s manual graph inputs into final marks",paper=>{
 const q=paper.questions.find(q=>q.parts.some(p=>p.responseType==="graph"));
 expect(q).toBeTruthy();
 const source=q.parts.find(p=>p.responseType==="graph");
 expect(source.criteria.some(c=>c.manual===true)).toBe(true);
 const id=q.question_id+"::"+source.id;
 const criteria=[row(id,source.marks,source)];
 for(const supplied of [
  "Both axes correctly labelled, six points plotted, correct scales, line of best fit.",
  {answer:"graph completed",working:"six correct points",points:[[0,0],[1,1]],axisLabels:["x","y"]},
  {answer:"A correctly plotted graph",graph:{xAxis:"time",yAxis:"distance",points:[{x:0,y:0}]}},
 ]){
  const result=example("physics",paper.paper_id,criteria,{[id]:supplied});
  expect(result.suggestedMarks).toBe(0);
  expect(result.unresolvedMarks).toBe(source.marks);
  expect(result.canPublishFinalScore).toBe(false);
  // Only the structured graph is marked; claims and malformed graphs earn nothing.
  expect(result.rows[0].method).toBe("existing-physics-rubric-checks");
 }
});

test("four Physics Paper 2 sources replay all 135 parts with actual structured model answers",()=>{
 const papers=[physics1,physics2,physics3,physics4];
 expect(papers.reduce((sum,p)=>sum+p.questions.reduce((n,q)=>n+q.parts.length,0),0)).toBe(135);
 let creditedParts=0,manualGraphs=0;
 for(const paper of papers){
  const criteria=paper.questions.flatMap(q=>q.parts.map(p=>
   row(q.question_id+"::"+p.id,p.marks,p)));
  const models=modelResponsesForPhysicsPaper2(paper);
  const examined=example("physics",paper.paper_id,criteria,models);
  expect(examined.examinedParts).toBe(criteria.length);
  expect(examined.suggestedMarks).toBeGreaterThanOrEqual(0);
  expect(examined.suggestedMarks).toBeLessThanOrEqual(examined.maxMarks);
  // A model-answer paper may only be published as final at full marks.
  if(examined.canPublishFinalScore)expect(examined.suggestedMarks).toBe(examined.maxMarks);
  creditedParts+=examined.rows.filter(r=>r.suggestedMarks>0).length;
  const negative=example("physics",paper.paper_id,criteria,Object.fromEntries(
   criteria.map(c=>[c.id,{answer:"ZXQJ VMPQ UNRELATED RESPONSE TEST ONLY"}])));
  expect(negative.suggestedMarks).toBe(0);
  for(const row of examined.rows){
   const source=paper.questions.flatMap(q=>q.parts.map(p=>({
    id:q.question_id+"::"+p.id,part:p
   }))).find(x=>x.id===row.criterionId)?.part;
   if(source?.responseType==="graph"&&source.criteria?.some(c=>c.manual===true)){
    manualGraphs++;
    // A structured model graph resolves at full marks; anything else is
    // unresolved and bounded.
    expect(row.suggestedMarks).toBeGreaterThanOrEqual(0);
    expect(row.suggestedMarks).toBeLessThanOrEqual(source.marks);
    if(row.resolved)expect(row.suggestedMarks).toBe(source.marks);
   }
  }
 }
 expect(manualGraphs).toBe(4);
 expect(creditedParts).toBeGreaterThan(0);
 console.log("Physics private V2 structured source replay",{sourceParts:135,creditedParts,manualGraphs});
});

test("POB affirmative model-answer denials never gain provisional or authoritative V2 credit",()=>{
 const paper=POB_PAPER2_ORIGINAL_01;
 const rows=paper.questions.flatMap(q=>q.items.map(p=>
  row("POB-SPARK-P2-ORIGINAL-01-Q"+q.number+"::"+p.id,
   p.marks,{criteria:p.criteria,modelAnswer:p.modelAnswer})));
 expect(rows).toHaveLength(25);
 const first=rows.find(x=>x.id==="POB-SPARK-P2-ORIGINAL-01-Q1::a");
 expect(first).toBeTruthy();
 const positive=example("principles-of-business",paper.id,rows,{
  [first.id]:"An entrepreneur identifies a business opportunity, organises people and other resources to produce goods or services and takes the financial risks of the business."
 });
 expect(positive.rows.find(x=>x.criterionId===first.id)?.suggestedMarks).toBe(first.maxMarks);
 for(const text of [
  "It is false that "+first.sourceMarking.modelAnswer,
  "It is incorrect to say "+first.sourceMarking.modelAnswer
 ]){
  const checked=example("principles-of-business",paper.id,rows,{[first.id]:text});
  const grade=checked.rows.find(x=>x.criterionId===first.id);
  expect(grade.suggestedMarks).toBe(0);
  expect(grade.resolved).toBe(false);
  expect(grade.method).toBe("existing-POB-subcriterion-evidence");
  expect(checked.canPublishFinalScore).toBe(false);
 }
});

test("every source-reviewed IT spreadsheet formula resolves correct and incorrect evidence; unanswered parts are certain zeros",()=>{
 const formulaAnswers={
  "2-f":["=B2*C2","=B2+C2"],
  "2-g":["=SUM(D2:D3)","=SUM(D2:D4)"],
  "3-a":["=B2*C2","=B2+C2"],
  "3-b":["=D2*$F$2","=D2*F2"],
  "3-c":["=SUM(D2:D3)","=SUM(D3:D4)"]
 };
 let reviewed=0;
 for(const paper of itData.papers){
  const criteria=paper.questions.flatMap(question=>question.parts.map(part=>
   row(question.number+"-"+part.id,part.marks,{
    prompt:part.prompt,markScheme:part.markScheme,
    profile:part.profile,responseType:part.responseType
   })));
  for(const question of paper.questions)for(const part of question.parts){
   const key=question.number+"-"+part.id;
   if(part.responseType!=="formula"||!formulaAnswers[key])continue;
   reviewed++;
   const [right,wrong]=formulaAnswers[key];
   for(const [answer,expected] of [[right,part.marks],[wrong,0]]){
    const output=example("information-technology",paper.id,criteria,{
     [key]:{answer}
    });
    const graded=output.rows.find(x=>x.criterionId===key);
    expect(graded.method).toBe("existing-IT-specific-rules");
    expect(graded.suggestedMarks).toBe(expected);
    expect(graded.resolved).toBe(true);
    // Every other part is blank: an objectively verified zero, so the
    // paper total is final and equals this one formula's marks.
    expect(output.unresolvedMarks).toBe(0);
    expect(output.canPublishFinalScore).toBe(true);
    expect(output.confirmedMarks).toBe(expected);
   }
  }
 }
 expect(reviewed).toBe(27);
});


test("production IT P2-F accepts valid website reliability and developed algorithm and error explanations",()=>{
 const p=itData.papers.find(p=>p.id==="P2-F");
 expect(p).toBeTruthy();
 const parts=["2-b","4-b","4-c","4-e"].map(key=>{
  const [q,partId]=key.split("-");
  const part=p.questions.find(x=>x.number===Number(q)).parts.find(x=>x.id===partId);
  return row(key,part.marks,{
   prompt:part.prompt,markScheme:part.markScheme,
   profile:part.profile,responseType:part.responseType
  });
 });
 const answers={
  "2-b":"Accuracy: Check whether the information is correct and supported by reliable sources. Currency: Check when the information was published or updated to ensure it is up to date.",
  "4-b":"Finite: An algorithm must have a limited number of steps and eventually stop. Unambiguous: Every instruction must be clear and precise so that it can be followed without confusion. An algorithm must be finite because a program that never stops may continue running indefinitely, wasting computer resources and failing to produce its intended result.",
  "4-c":{pseudocode:"START\nINPUT average\nINPUT attendance\nINPUT service\nSCORE ← (average + attendance + service) / 3\nIF SCORE >= 85 THEN\nDISPLAY ACCEPT\nELSE\nDISPLAY REVIEW\nENDIF\nSTOP"},
  "4-e":"A syntax error occurs when a programmer breaks the rules of a programming language, such as forgetting a required bracket. It may prevent the program from running. A logic error causes incorrect results even though the program runs. A syntax error breaks language rules; a logic error runs but gives an incorrect result."
 };
 const result=example("information-technology",p.id,parts,answers);
 for(const [id,marks] of [["2-b",2],["4-b",4],["4-c",8],["4-e",3]]){
  const grade=result.rows.find(x=>x.criterionId===id);
  expect(grade.suggestedMarks).toBe(marks);
  expect(grade.resolved).toBe(true);
 }
 expect(result.confirmedMarks).toBe(17);
 expect(result.canPublishFinalScore).toBe(true);
 for(const [id,answer] of [
  ["2-b","Accuracy is not important; the website can be current."],
  ["4-b","An algorithm is finite and precise. Finite means an algorithm should never end because it should run forever."],
  ["4-e","Syntax errors break language rules. Logic errors run, but cannot give incorrect results."],
  ["4-c",{pseudocode:"INPUT average, attendance, service\nSCORE = (average + attendance + service) / 2\nIF SCORE >= 85 THEN\nDISPLAY ACCEPT\nELSE\nDISPLAY REVIEW\nENDIF"}]
 ]){
  const checked=example("information-technology",p.id,parts,{[id]:answer});
  const grade=checked.rows.find(x=>x.criterionId===id);
  expect(grade.suggestedMarks<grade.maxMarks||grade.resolved===false).toBe(true);
 }
});

test("original flower magnification grades method and final answer but never certifies physical scale",()=>{
 const id="IS-M1-P2-27::(a)::(ii)";
 const sister="IS-M1-P2-27::(a)::(i)";
 const values={
  [sister]:{biologicalEvidence:JSON.stringify({title:"Longitudinal flower section",measurementMm:"105",labels:[]})},
  [id]:{drawingHeightMm:"105",actualHeightMm:"35",magnificationWorking:"105 / 35",magnificationAnswer:"×3"}
 };
 const graded=example("integrated-science","is-fixed-source-pair-01",
  [row(id,2,isSource(id))],values);
 expect(graded.rows[0].suggestedMarks).toBe(2);
 expect(graded.rows[0].resolved).toBe(false);
 expect(graded.canPublishFinalScore).toBe(false);
 const wrong=example("integrated-science","is-fixed-source-pair-01",
  [row(id,2,isSource(id))],{...values,[id]:{...values[id],magnificationAnswer:"×4"}});
 expect(wrong.rows[0].suggestedMarks).toBe(1);
 expect(wrong.rows[0].resolved).toBe(false);
});

test("neither historical biological drawing is published based only on student text",()=>{
 for(const [id,max] of [["IS-M1-P2-21::(b)::(i)",7],["IS-M1-P2-27::(a)::(i)",6]]){
  const v=example("integrated-science","is-fixed-source-pair-14",
   [row(id,max,isSource(id))],{[id]:{answer:"stoma guard cells flower petals stigma"}});
  expect(v.rows[0].suggestedMarks).toBe(0);
  expect(v.rows[0].resolved).toBe(false);
  expect(v.canPublishFinalScore).toBe(false);
 }
});

test("HSB Paper 2 is source-mapped into private V2 and nonblank prose remains provisional",()=>{
 const mapped=mapHumanSocialBiologyPaper2({questions:hsbPaper2026.questions,expectedMarks:90});
 expect(mapped.criteria).toHaveLength(hsbPaper2026.questions.flatMap(q=>q.parts).length);
 const submitted=Object.fromEntries(mapped.criteria.map(criterion=>[criterion.id,"A plausible student response."]));
 const result=example("human-and-social-biology",hsbPaper2026.id,mapped.criteria,submitted);
 expect(result.maxMarks).toBe(90);
 expect(result.canPublishFinalScore).toBe(false);
 expect(result.confirmedMarks).toBeNull();
 expect(result.unresolvedMarks).toBe(90);
 expect(result.rows.every(row=>row.suggestedMarks===0&&row.resolved===false&&row.method==="hsb-rubric-review-required")).toBe(true);
});

test("all 34 archived HSB Paper 2 sittings preserve each source response part and printed mark ceiling in V2",()=>{
 const papers=HSB_ARCHIVE.filter(paper=>paper.paper===2);
 expect(papers).toHaveLength(34);
 const choose=(items,count)=>{
  if(count===0)return [[]];
  if(items.length<count)return [];
  const [first,...rest]=items;
  return [...choose(rest,count-1).map(selection=>[first,...selection]),...choose(rest,count)];
 };
 for(const paper of papers){
  let legalQuestionSets=[paper.questions];
  if(paper.sectionRequirements){
   legalQuestionSets=[[]];
   for(const [group,count] of Object.entries(paper.sectionRequirements)){
    const selections=choose(paper.questions.filter(question=>question.group===Number(group)),count);
    legalQuestionSets=legalQuestionSets.flatMap(prefix=>selections.map(selection=>[...prefix,...selection]));
   }
  }
  expect(legalQuestionSets.length).toBeGreaterThan(0);
  for(const selectedQuestions of legalQuestionSets){
   const sourceParts=selectedQuestions.flatMap(question=>question.parts);
   const selectedMarkTotal=sourceParts.reduce((sum,part)=>sum+part.marks,0);
   if(selectedMarkTotal!==paper.totalMarks)throw new Error(`${paper.id} legal selection offers ${selectedMarkTotal} marks, paper declares ${paper.totalMarks}`);
   const mapped=mapHumanSocialBiologyPaper2({questions:selectedQuestions,expectedMarks:paper.totalMarks});
   expect(mapped.criteria.map(criterion=>criterion.sourcePartId)).toEqual(sourceParts.map(part=>part.id));
   expect(mapped.criteria.map(criterion=>criterion.maxMarks)).toEqual(sourceParts.map(part=>part.marks));
   expect(mapped.criteria.every(criterion=>criterion.sourceFormat==="human-social-biology")).toBe(true);
   expect(mapped.criteria.reduce((sum,criterion)=>sum+criterion.maxMarks,0)).toBe(paper.totalMarks);
  }
 }
});

test("HSB Paper 2 simulation maps to V2 criteria but cannot publish an uncalibrated score",()=>{
 const mapped=mapHumanSocialBiologyPaper2({questions:hsbSimulationPaper2.questions,expectedMarks:90});
 expect(mapped.criteria).toHaveLength(26);
 expect(mapped.criteria.every(criterion=>criterion.sourceFormat==="human-social-biology")).toBe(true);
 const responses=Object.fromEntries(mapped.criteria.map(criterion=>[criterion.id,"A plausible response awaiting review."]));
 const result=example("human-and-social-biology",hsbSimulationPaper2.id,mapped.criteria,responses);
 expect(result.maxMarks).toBe(90);
 expect(result.canPublishFinalScore).toBe(false);
 expect(result.confirmedMarks).toBeNull();
 expect(result.unresolvedMarks).toBe(90);
 expect(result.rows.every(row=>row.suggestedMarks===0&&row.resolved===false&&row.method==="hsb-rubric-review-required")).toBe(true);
});

test("HSB private V2 records a blank part as zero without grading other prose",()=>{
 const mapped=mapHumanSocialBiologyPaper2({questions:[{id:"hsb-test-q1",parts:[
  {id:"hsb-test-q1-p1",marks:2},{id:"hsb-test-q1-p2",marks:3},
 ]}]});
 const result=example("human-and-social-biology","hsb-test-paper",mapped.criteria,{
  "hsb-test-q1-p1":"",
  "hsb-test-q1-p2":"A nonblank answer awaiting review",
 });
 expect(result.canPublishFinalScore).toBe(false);
 expect(result.confirmedMarks).toBeNull();
 expect(result.rows.find(row=>row.criterionId==="hsb-test-q1-p1")).toMatchObject({suggestedMarks:0,resolved:true,method:"hsb-blank-response"});
 expect(result.rows.find(row=>row.criterionId==="hsb-test-q1-p2")).toMatchObject({suggestedMarks:0,resolved:false});
});

test("HSB June 2005 alcohol question accepts one listed family impact and reviews unfamiliar wording",()=>{
 const rule=HSB_P2_ENUMERATED_RULES["hsb-2005-mj-p2-q9-p3"];
 const criterion={id:"hsb-2005-mj-p2-q9-p3",maxMarks:1,sourceFormat:"human-social-biology",
  sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION}}};
 const mark=answer=>example("human-and-social-biology",rule.paperId,[criterion],{[criterion.id]:answer});
 expect(mark("Alcohol misuse can lead to financial hardship for the family.")).toMatchObject({
  confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true,method:"hsb-enumerated-distinct-source-answers"}]});
 expect(mark("The family may feel excluded from community events.")).toMatchObject({
  confirmedMarks:null,unresolvedMarks:1,
  rows:[{suggestedMarks:0,resolved:false,method:"hsb-enumerated-unmatched-wording"}]});
});

test("HSB June 2005 safe-period answers keep historical marks and reject a guarantee claim",()=>{
 const definition=HSB_P2_ENUMERATED_RULES["hsb-2005-mj-p2-q7-p2"];
 const definitionCriterion={id:"hsb-2005-mj-p2-q7-p2",maxMarks:1,sourceFormat:"human-social-biology",
  sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION}}};
 const markDefinition=answer=>example("human-and-social-biology",definition.paperId,[definitionCriterion],
  {[definitionCriterion.id]:answer});
 expect(markDefinition("A period of the menstrual cycle when pregnancy is less likely")).toMatchObject({
  confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true,method:"hsb-enumerated-distinct-source-answers"}]});
 expect(markDefinition("Pregnancy is impossible throughout every menstrual cycle")).toMatchObject({
  confirmedMarks:0,unresolvedMarks:0,
  rows:[{suggestedMarks:0,resolved:true,method:"hsb-enumerated-confirmed-incorrect"}]});

 const range=HSB_P2_ENUMERATED_RULES["hsb-2005-mj-p2-q7-p3"];
 const rangeCriterion={id:"hsb-2005-mj-p2-q7-p3",maxMarks:1,sourceFormat:"human-social-biology",
  sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION}}};
 const markRange=answer=>example("human-and-social-biology",range.paperId,[rangeCriterion],{[rangeCriterion.id]:answer});
 expect(markRange("11th to 17th day after the start of menstruation")).toMatchObject({
  confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true,method:"hsb-enumerated-distinct-source-answers"}]});
 expect(markRange("Days 10 to 18 are the unsafe days")).toMatchObject({
  confirmedMarks:null,unresolvedMarks:1,
  rows:[{suggestedMarks:0,resolved:false,method:"hsb-enumerated-unmatched-wording"}]});
});

test("HSB May/June 2012 smoking trend accepts a plausible suggestion without claiming graph causation",()=>{
 const rule=HSB_P2_ENUMERATED_RULES["hsb-2012-mj-p2-q1-p7"];
 const criterion={id:"hsb-2012-mj-p2-q1-p7",maxMarks:1,sourceFormat:"human-social-biology",
  sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION}}};
 const mark=answer=>example("human-and-social-biology",rule.paperId,[criterion],{[criterion.id]:answer});
 expect(mark("A health education campaign")).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true,method:"hsb-enumerated-distinct-source-answers"}]});
 expect(mark("The graph itself proves tax rises caused the decrease")).toMatchObject({
  confirmedMarks:null,unresolvedMarks:1,
  rows:[{suggestedMarks:0,resolved:false,method:"hsb-enumerated-unmatched-wording"}]});
});

test("HSB V2 counts only distinct, explicitly enumerated clotting factors",()=>{
 const part=HSB_P2_ENUMERATED_RULES["hsb-2026-mj-p2-q6-p1"];
 const criterion={id:"hsb-2026-mj-p2-q6-p1",maxMarks:2,sourceFormat:"human-social-biology",
  sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION}}};
 const mark=response=>example("human-and-social-biology",part.paperId,[criterion],{[criterion.id]:response});
 expect(mark("Fibrinogen and Factor VIII")).toMatchObject({confirmedMarks:2,unresolvedMarks:0,
  rows:[{suggestedMarks:2,resolved:true,method:"hsb-enumerated-distinct-source-answers"}]});
 expect(mark("Fibrinogen and fibrinogen")).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true,method:"hsb-enumerated-distinct-source-answers"}]});
 expect(mark("Prothrombin")).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true,method:"hsb-enumerated-distinct-source-answers"}]});
 expect(mark("Fibrinogen and platelets")).toMatchObject({confirmedMarks:null,unresolvedMarks:2,
  rows:[{suggestedMarks:0,resolved:false,method:"hsb-enumerated-unmatched-wording"}]});
 expect(mark("Fibrinogen is not a clotting factor")).toMatchObject({confirmedMarks:null,unresolvedMarks:2,
  rows:[{suggestedMarks:0,resolved:false,method:"hsb-enumerated-unmatched-wording"}]});
 const cellRule=HSB_P2_ENUMERATED_RULES["hsb-2026-mj-p2-q5-p2"];
 const cellCriterion={id:"hsb-2026-mj-p2-q5-p2",maxMarks:2,sourceFormat:"human-social-biology",
  sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION}}};
 const markCells=response=>example("human-and-social-biology",cellRule.paperId,[cellCriterion],{[cellCriterion.id]:response});
 expect(markCells("Cell wall and chloroplast")).toMatchObject({confirmedMarks:2,unresolvedMarks:0,
  rows:[{suggestedMarks:2,resolved:true}]});
 expect(markCells("Cell wall and cell wall")).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true}]});
 expect(markCells("Cell wall and animal cell")).toMatchObject({confirmedMarks:null,unresolvedMarks:2,
  rows:[{suggestedMarks:0,resolved:false}]});
 const boneRule=HSB_P2_ENUMERATED_RULES["hsb-2026-mj-p2-q2-p3"];
 const boneCriterion={id:"hsb-2026-mj-p2-q2-p3",maxMarks:3,sourceFormat:"human-social-biology",
  sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION}}};
 const markBones=response=>example("human-and-social-biology",boneRule.paperId,[boneCriterion],{[boneCriterion.id]:response});
 expect(markBones("Pelvis; sacrum; femur")).toMatchObject({confirmedMarks:3,unresolvedMarks:0,
  rows:[{suggestedMarks:3,resolved:true}]});
 expect(markBones("Hip bone and sacral bone")).toMatchObject({confirmedMarks:2,unresolvedMarks:0,
  rows:[{suggestedMarks:2,resolved:true}]});
 expect(markBones("Pelvis, pelvis, femur")).toMatchObject({confirmedMarks:2,unresolvedMarks:0,
  rows:[{suggestedMarks:2,resolved:true}]});
 expect(markBones("Pelvis, sacrum, radius")).toMatchObject({confirmedMarks:null,unresolvedMarks:3,
  rows:[{suggestedMarks:0,resolved:false}]});
 const diseaseRule=HSB_P2_ENUMERATED_RULES["hsb-2026-mj-p2-q3-p1"];
 const diseaseCriterion={id:"hsb-2026-mj-p2-q3-p1",maxMarks:2,sourceFormat:"human-social-biology",
  sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION}}};
 const markDiseases=response=>example("human-and-social-biology",diseaseRule.paperId,[diseaseCriterion],{[diseaseCriterion.id]:response});
 expect(markDiseases("Cholera and hepatitis A")).toMatchObject({confirmedMarks:2,unresolvedMarks:0,
  rows:[{suggestedMarks:2,resolved:true}]});
 expect(markDiseases("Typhoid fever and typhoid")).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true}]});
 expect(markDiseases("Typhoid and an unknown infection")).toMatchObject({confirmedMarks:null,unresolvedMarks:2,
  rows:[{suggestedMarks:0,resolved:false}]});
 const purificationRule=HSB_P2_ENUMERATED_RULES["hsb-2013-mj-p2-q6-p2"];
 const purificationCriterion={id:"hsb-2013-mj-p2-q6-p2",maxMarks:1,sourceFormat:"human-social-biology",
  sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION}}};
 const markPurification=response=>example("human-and-social-biology",purificationRule.paperId,
  [purificationCriterion],{[purificationCriterion.id]:response});
 expect(markPurification("Boiling water")).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true,method:"hsb-enumerated-distinct-source-answers"}]});
 expect(markPurification("Filter and chlorinate")).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true}]});
 expect(markPurification("A water filter")).toMatchObject({confirmedMarks:null,unresolvedMarks:1,
  rows:[{suggestedMarks:0,resolved:false}]});
});

test("HSB January 2025 water-cycle labels require three distinct, correctly paired processes",()=>{
 const id="hsb-2025-jan-p2-q6-p1",rule=HSB_P2_ENUMERATED_RULES[id];
 const criterion={id,maxMarks:3,sourceFormat:"human-social-biology",
  sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION}}};
 const mark=value=>hsbEnumeratedAnswerScore(value,rule);
 expect(criterion.maxMarks).toBe(rule.expectedCount);
 expect(mark(JSON.stringify(["A evaporation from the sea","B transpiration from the plant","E precipitation"])))
  .toMatchObject({marks:3,resolved:true,method:"hsb-enumerated-distinct-source-answers"});
 expect(mark(JSON.stringify(["A evaporation from the sea","A evaporation from the sea","D condensation"])))
  .toMatchObject({marks:2,resolved:true,method:"hsb-enumerated-distinct-source-answers"});
 expect(mark(JSON.stringify(["A precipitation","B transpiration","E evaporation"])))
  .toMatchObject({marks:0,resolved:false,method:"hsb-enumerated-unmatched-wording"});
 expect(mark(JSON.stringify(["evaporation","transpiration","precipitation"])))
  .toMatchObject({marks:0,resolved:false,method:"hsb-enumerated-unmatched-wording"});
});

test("HSB current-paper household and water recommendations credit distinct listed actions",()=>{
 const cases=[
  ["hsb-2026-mj-p2-q1-p8",["drug misuse can cause conflict and stress at home","drug misuse reduces household income","drug misuse can lead to neglect of household responsibilities"]],
  ["hsb-2026-mj-p2-q3-p5",["dispose of household waste properly so it does not enter waterways","reduce the use of fertilizers and other chemicals near waterways","maintain septic tanks to prevent leakage into groundwater"]],
  ["hsb-2026-mj-p2-q6-p6",["take prescribed antihypertensive medicine as directed","reduce excess salt in the diet","limit alcohol consumption"]],
 ];
 for(const [id,answers] of cases){
  const rule=HSB_P2_ENUMERATED_RULES[id];
  expect(rule.expectedCount).toBe(3);
  expect(hsbEnumeratedAnswerScore(answers.join(" and "),rule))
   .toMatchObject({marks:3,resolved:true,method:"hsb-enumerated-distinct-source-answers"});
  expect(hsbEnumeratedAnswerScore(answers[0],rule))
   .toMatchObject({marks:1,resolved:true,method:"hsb-enumerated-distinct-source-answers"});
  expect(hsbEnumeratedAnswerScore(`${answers[0]} and xylophone`,rule))
   .toMatchObject({marks:0,resolved:false,method:"hsb-enumerated-unmatched-wording"});
 }
});

test("HSB V2 marks fixed answer fields by position and keeps unfamiliar wording provisional",()=>{
 const cases=[
  ["hsb-2026-mj-p2-q1-p2",["heroin","ecstasy"],["heroin","heroin"],["ecstasy","heroin"]],
  ["hsb-2026-mj-p2-q1-p3",["alcohol","ecstasy"],["alcohol","alcohol"],["ecstasy","alcohol"]],
 ];
 for(const [id,correct,duplicate,wrongOrder] of cases){
  const rule=HSB_P2_LABELLED_RULES[id];
  const criterion={id,maxMarks:rule.fields.length,sourceFormat:"human-social-biology",
   sourceMarking:{hsbLabelled:{version:HSB_P2_LABELLED_RULE_VERSION}}};
  const mark=values=>example("human-and-social-biology",rule.paperId,[criterion],{[id]:JSON.stringify(values)});
  expect(mark(correct)).toMatchObject({confirmedMarks:correct.length,unresolvedMarks:0,
   rows:[{suggestedMarks:correct.length,resolved:true,method:"hsb-labelled-source-fields"}]});
  expect(mark(duplicate)).toMatchObject({confirmedMarks:correct.length-1,unresolvedMarks:0,
   rows:[{suggestedMarks:correct.length-1,resolved:true}]});
  expect(mark(wrongOrder)).toMatchObject({confirmedMarks:0,unresolvedMarks:0,
   rows:[{suggestedMarks:0,resolved:true}]});
  const unclear=[...correct]; unclear[0]="an unfamiliar answer";
  expect(mark(unclear)).toMatchObject({confirmedMarks:null,unresolvedMarks:criterion.maxMarks,
   rows:[{suggestedMarks:correct.length-1,resolved:false,method:"hsb-labelled-answer-review-required"}]});
 }
});

test("HSB V2 leaves the simplified 2026 meiosis-stage labels for review",()=>{
 const id="hsb-2026-mj-p2-q4-p5";
 const part=hsbPaper2026.questions.flatMap(question=>question.parts).find(item=>item.id===id);
 expect(HSB_P2_LABELLED_RULES[id]).toBeUndefined();
 expect(part.guidance).toContain("do not show enough detail");
 const criterion={id,maxMarks:3,sourceFormat:"human-social-biology"};
 const result=example("human-and-social-biology",hsbPaper2026.id,[criterion],{[id]:"Anaphase I, Prophase I, Metaphase I"});
 expect(result).toMatchObject({confirmedMarks:null,unresolvedMarks:3,
  rows:[{suggestedMarks:0,resolved:false,method:"hsb-rubric-review-required"}]});
});

test("HSB historical Paper 2 exact one-mark answers pass source-specific V2 fixtures",()=>{
 expect(Object.keys(HSB_P2_EXACT_RULES)).toHaveLength(386);
 for(const [criterionId,rule] of Object.entries(HSB_P2_EXACT_RULES)){
  const paper=HSB_ARCHIVE.find(item=>item.id===rule.paperId);
  const sourcePart=paper?.questions.flatMap(question=>question.parts).find(part=>part.id===criterionId);
  expect(sourcePart).toMatchObject({marks:1});
  expect(sourcePart.guidance.trim()).not.toBe("");
  const criterion={id:criterionId,maxMarks:1,sourceFormat:"human-social-biology",
   sourceMarking:{hsbExact:{version:HSB_P2_EXACT_RULE_VERSION}}};
  const paperId=rule.paperId;
  const fixtures=fixturesForCriterion({subjectId:"human-and-social-biology",paperId,criterion});
  expect(fixtures.blocked).toBeUndefined();
  const result=verifyCriterion({subjectId:"human-and-social-biology",paperId,
   criteria:[criterion],criterionId,kind:"written",fixtures:fixtures.fixtures});
  if(!result.verified)throw new Error(`${criterionId}: ${JSON.stringify({failures:result.failures,missing:result.missingClasses,uncommitted:result.uncommittedClasses})}`);
 }
});

test("HSB June 2007 alcohol symptom accepts checked additional symptoms and excludes symptoms already stated",()=>{
 const id="hsb-2007-mj-p2-q7-p3",rule=HSB_P2_EXACT_RULES[id];
 const criterion={id,maxMarks:1,sourceFormat:"human-social-biology",
  sourceMarking:{hsbExact:{version:HSB_P2_EXACT_RULE_VERSION}}};
 for(const answer of rule.accepted){
  const result=example("human-and-social-biology",rule.paperId,[criterion],{[id]:answer});
  expect(result.rows[0]).toMatchObject({suggestedMarks:1,resolved:true,method:"hsb-exact-source-answer"});
 }
 for(const answer of rule.confirmedIncorrect){
  const result=example("human-and-social-biology",rule.paperId,[criterion],{[id]:answer});
  expect(result.rows[0]).toMatchObject({suggestedMarks:0,resolved:true,method:"hsb-confirmed-source-incorrect"});
 }
 const unlisted=example("human-and-social-biology",rule.paperId,[criterion],{[id]:"hallucinations"});
 expect(unlisted.rows[0]).toMatchObject({suggestedMarks:0,resolved:false,method:"hsb-rubric-review-required"});
});

test("HSB January 2019 sweet-potato variation key awards mutation and leaves other causes for review",()=>{
 const id="hsb-2019-jan-p2-q6-p5",rule=HSB_P2_EXACT_RULES[id];
 const criterion={id,maxMarks:1,sourceFormat:"human-social-biology",
  sourceMarking:{hsbExact:{version:HSB_P2_EXACT_RULE_VERSION}}};
 const mark=answer=>example("human-and-social-biology",rule.paperId,[criterion],{[id]:answer});
 expect(mark("mutation")).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true,method:"hsb-exact-source-answer"}]});
 expect(mark("dry growing conditions")).toMatchObject({confirmedMarks:null,unresolvedMarks:1,
  rows:[{suggestedMarks:0,resolved:false,method:"hsb-rubric-review-required"}]});
});

test("HSB January 2019 karyotype answer requires both X contributions and does not force an incomplete parent answer",()=>{
 const id="hsb-2019-jan-p2-q4-p4",rule=HSB_P2_EXACT_RULES[id];
 const criterion={id,maxMarks:1,sourceFormat:"human-social-biology",
  sourceMarking:{hsbExact:{version:HSB_P2_EXACT_RULE_VERSION}}};
 const mark=answer=>example("human-and-social-biology",rule.paperId,[criterion],{[id]:answer});
 expect(mark("Both parents")).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true,method:"hsb-exact-source-answer"}]});
 expect(mark("The mother")).toMatchObject({confirmedMarks:null,unresolvedMarks:1,
  rows:[{suggestedMarks:0,resolved:false,method:"hsb-rubric-review-required"}]});
});

test("HSB January 2025 nutrition-label choice awards Snack A and reviews other choices",()=>{
 const id="hsb-2025-jan-p2-q1-p4",rule=HSB_P2_EXACT_RULES[id];
 const criterion={id,maxMarks:1,sourceFormat:"human-social-biology",
  sourceMarking:{hsbExact:{version:HSB_P2_EXACT_RULE_VERSION}}};
 const mark=answer=>example("human-and-social-biology",rule.paperId,[criterion],{[id]:answer});
 expect(mark("Snack A")).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true,method:"hsb-exact-source-answer"}]});
 expect(mark("B")).toMatchObject({confirmedMarks:null,unresolvedMarks:1,
  rows:[{suggestedMarks:0,resolved:false,method:"hsb-rubric-review-required"}]});
});

test("HSB enumerated and labelled source rules pass V2 criterion fixtures",()=>{
 for(const [criterionId,rule] of Object.entries(HSB_P2_ENUMERATED_RULES)){
  const criterion={id:criterionId,maxMarks:rule.expectedCount,sourceFormat:"human-social-biology",
   sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION}}};
  const fixtures=fixturesForCriterion({subjectId:"human-and-social-biology",paperId:rule.paperId,criterion});
  expect(fixtures.blocked).toBeUndefined();
  const result=verifyCriterion({subjectId:"human-and-social-biology",paperId:rule.paperId,
   criteria:[criterion],criterionId,kind:"written",fixtures:fixtures.fixtures});
  if(!result.verified)throw new Error(`${criterionId}: ${JSON.stringify({failures:result.failures,missing:result.missingClasses,uncommitted:result.uncommittedClasses})}`);
 }
 for(const [criterionId,rule] of Object.entries(HSB_P2_LABELLED_RULES)){
  const criterion={id:criterionId,maxMarks:rule.fields.reduce((total,field)=>total+(field.marks??1),0),sourceFormat:"human-social-biology",
   sourceMarking:{hsbLabelled:{version:HSB_P2_LABELLED_RULE_VERSION}}};
  const fixtures=fixturesForCriterion({subjectId:"human-and-social-biology",paperId:rule.paperId,criterion});
  expect(fixtures.blocked).toBeUndefined();
  const result=verifyCriterion({subjectId:"human-and-social-biology",paperId:rule.paperId,
   criteria:[criterion],criterionId,kind:"written",fixtures:fixtures.fixtures});
  if(!result.verified)throw new Error(`${criterionId}: ${JSON.stringify({failures:result.failures,missing:result.missingClasses,uncommitted:result.uncommittedClasses})}`);
 }
});

test("HSB definition lists recognise complete natural herbivore and carnivore sentences",()=>{
 expect(hsbEnumeratedAnswerScore("A herbivore is an animal that feeds on plants.",
  HSB_P2_ENUMERATED_RULES["hsb-2006-mj-p2-q11-p2"]))
  .toMatchObject({marks:2,resolved:true,method:"hsb-enumerated-distinct-source-answers"});
 expect(hsbEnumeratedAnswerScore("A carnivore is an animal that eats other animals.",
  HSB_P2_ENUMERATED_RULES["hsb-2006-mj-p2-q11-p3"]))
  .toMatchObject({marks:2,resolved:true,method:"hsb-enumerated-distinct-source-answers"});
});

test("HSB bounded Paper 2 comparison and explanation keys accept source-backed wording and abstain on unknown terms",()=>{
 const cases=[
  ["hsb-2019-jan-p2-q4-p1","Conrad is XY and April is XX"],
  ["hsb-2019-mj-p2-q1-p3","contraception prevents conception and abortion ends an established pregnancy"],
  ["hsb-2015-mj-p2-q4-p6","human insulin gene is inserted into a microorganism and the cultured microorganisms produce human insulin"],
  ["hsb-2017-mj-p2-q4-p3","high blood glucose stimulates the pancreas to release insulin and insulin promotes glucose uptake by cells and storage as glycogen"],
  ["hsb-2017-mj-p2-q4-p4","low blood glucose stimulates the pancreas to release glucagon and glucagon makes the liver break down glycogen and release glucose"],
  ["hsb-2016-mj-p2-q1-p8","vitamin A and carrots"],
  ["hsb-2016-mj-p2-q2-p5","the water level in the beaker falls and water moves by osmosis into the concentrated sugar solution"],
  ["hsb-2019-mj-p2-q4-p3","heat is energy transferred because of a temperature difference and body temperature measures the thermal state of the body"],
  ["hsb-2019-mj-p2-q4-p6","cold receptors signal the hypothalamus which triggers shivering and muscle contractions generate heat"],
  ["hsb-2019-jan-p2-q1-p3","biceps contracts and shortens while triceps relaxes and lengthens"],
  ["hsb-2018-mj-p2-q1-p5","breathing rate rises during exercise and the unfit person's breathing rate is higher than the fit person's"],
  ["hsb-2018-jan-p2-q2-p5","physical dependence involves bodily adaptation to the drug and psychological dependence involves craving or a felt need for the drug"],
  ["hsb-2020-jan-p2-q4-p1","hyperopia and rays focus behind the retina"],
  ["hsb-2019-jan-p2-q3-p1","central nervous system and peripheral nervous system"],
  ["hsb-2018-mj-p2-q3-p5","bubbles are produced and oxygen forms the bubbles"],
  ["hsb-2017-mj-p2-q2-p5","plasma contains clotting proteins and serum lacks fibrinogen and most clotting factors"],
  ["hsb-2015-mj-p2-q2-p6","energy is lost as heat during respiration and some biomass is not eaten or digested"],
  ["hsb-2013-mj-p2-q4-p5","one homologous chromosome comes from each parent and crossing over increases genetic variation in gametes"],
  ["hsb-2012-mj-p2-q3-p1","central nervous system and peripheral nervous system"],
  ["hsb-2012-mj-p2-q3-p6","walking and heartbeat"],
  ["hsb-2012-mj-p2-q3-p8","neurotransmitter diffuses across the synaptic cleft and binds to receptors on the next cell and transmits the impulse"],
  ["hsb-2011-mj-p2-q1-p1","aedes aegypti is the dengue vector and infected female anopheles mosquito"],
  ["hsb-2011-mj-p2-q4-p4","delivers more oxygen and glucose to working muscles and carries away carbon dioxide and heat"],
  ["hsb-2021-mj-p2-q2-p3","organism y is the primary consumer and organism x is the producer"],
  ["hsb-2024-jan-p2-q2-p4","high solute concentration lowers the water potential of the blood and water moves out of tissue cells into the blood by osmosis"],
  ["hsb-2024-jan-p2-q2-p6","increases the volume of circulating blood and increases pressure on artery walls"],
  ["hsb-2024-jan-p2-q3-p6","burning fossil fuels and combustion releases carbon dioxide into the atmosphere"],
  ["hsb-2024-jan-p2-q4-p2","fertilizer and chemical effluent"],
  ["hsb-2024-jan-p2-q4-p6","air pollutants form acid rain and acid rain acidifies rivers and harms fish and plants"],
  ["hsb-2024-mj-p2-q4-p2","prevents blood from flowing backward from the left ventricle into the left atrium when the left ventricle contracts"],
  ["hsb-2023-mj-p2-q2-p4","meiosis halves the chromosome number and meiosis produces genetic variation"],
  ["hsb-2023-mj-p2-q4-p3","fruits and vegetables"],
  ["hsb-2023-jan-p2-q2-p4","ovum contains abundant cytoplasm and nutrient reserves and supports development of the early embryo before implantation"],
  ["hsb-2023-jan-p2-q2-p5","luteinizing hormone and follicle stimulating hormone"],
  ["hsb-2022-jan-p2-q1-p5","vegetable matter and paper bag"],
  ["hsb-2022-jan-p2-q1-p6","glass bottle and nylon fabric"],
  ["hsb-2022-jan-p2-q4-p1","carbon dioxide and oxygen"],
  ["hsb-2022-jan-p2-q4-p2","chlorophyll and chloroplast"],
  ["hsb-2022-jan-p2-q4-p3","osmosis and diffusion"],
  ["hsb-2021-mj-p2-q6-p1","height and ABO blood group"],
  ["hsb-2021-jan-p2-q5-p1","appropriate amount of energy and all essential nutrients in appropriate amounts"],
  ["hsb-2015-mj-p2-q1-p2","appropriate amounts of energy and essential nutrients in appropriate proportions"],
  ["hsb-2012-mj-p2-q4-p1","deliberately changing an organism's genetic material and inserting, removing or modifying genes using biotechnology"],
  ["hsb-2011-jan-p2-q3-p6","fatty plaques build up in artery walls and the artery becomes narrowed reducing blood flow"],
  ["hsb-2015-mj-p2-q3-p3","moves air into and out of the lungs and removes carbon dioxide from the body"],
  ["hsb-2007-mj-p2-q9-p1","a person who harbours the cholera pathogen and can transmit cholera to others"],
  ["hsb-2024-mj-p2-q1-p3","chicken and lentil peas"],
  ["hsb-2025-jan-p2-q2-p1","removes metabolic wastes produced by the body and removes undigested food from the digestive tract"],
  ["hsb-2025-jan-p2-q2-p5","too large to pass through the glomerular filtration barrier and remain in the blood"],
  ["hsb-2024-mj-p2-q2-p5","glucose and oxygen; carbon dioxide and water"],
 ];
 for(const [id,response] of cases){
  expect(hsbEnumeratedAnswerScore(response,HSB_P2_ENUMERATED_RULES[id]))
   .toMatchObject({marks:2,resolved:true,method:"hsb-enumerated-distinct-source-answers"});
  expect(hsbEnumeratedAnswerScore(`${response} with xylophone`,HSB_P2_ENUMERATED_RULES[id]))
   .toMatchObject({resolved:false,method:"hsb-enumerated-unmatched-wording"});
 }
});

test("HSB source-voided Paper 2 parts award full credit for every response",()=>{
 for(const [criterionId,rule] of Object.entries(HSB_P2_CREDIT_ALL_RULES)){
  const paper=HSB_ARCHIVE.find(item=>item.id===rule.paperId);
  const sourcePart=paper?.questions.flatMap(question=>question.parts).find(part=>part.id===criterionId);
  expect(sourcePart).toMatchObject({marks:rule.marks});
  expect(sourcePart.guidance.toLowerCase()).toMatch(/credit|award/);
  const criterion={id:criterionId,maxMarks:rule.marks,sourceFormat:"human-social-biology",
   sourceMarking:{hsbCreditAll:{version:HSB_P2_CREDIT_ALL_RULE_VERSION}}};
  const fixtures=fixturesForCriterion({subjectId:"human-and-social-biology",paperId:rule.paperId,criterion});
  expect(fixtures.blocked).toBeUndefined();
  const result=verifyCriterion({subjectId:"human-and-social-biology",paperId:rule.paperId,
   criteria:[criterion],criterionId,kind:"written",fixtures:fixtures.fixtures});
  if(!result.verified)throw new Error(JSON.stringify(result));
  for(const response of ["", "An incorrect answer", "Unrelated response"]){
   expect(example("human-and-social-biology",rule.paperId,[criterion],{[criterionId]:response}))
    .toMatchObject({confirmedMarks:rule.marks,unresolvedMarks:0,
     rows:[{suggestedMarks:rule.marks,resolved:true,method:"hsb-source-item-credited-to-all"}]});
  }
 }
});

test("HSB genotype labels preserve the dominant and recessive allele case",()=>{
 const rule=HSB_P2_LABELLED_RULES["hsb-2023-jan-p2-q4-p3"];
 expect(hsbLabelledAnswerScore(["XʰY","XᴴY"],rule)).toMatchObject({marks:2,resolved:true});
 expect(hsbLabelledAnswerScore(["XhY","XHY"],rule)).toMatchObject({marks:2,resolved:true});
 expect(hsbLabelledAnswerScore(["XHY","XhY"],rule)).toMatchObject({marks:0,resolved:true});
});

test("HSB May/June 2005 active-transport example follows the examiner report",()=>{
 const id="hsb-2005-mj-p2-q1-p3",rule=HSB_P2_EXACT_RULES[id];
 const criterion={id,maxMarks:1,sourceFormat:"human-social-biology",
  sourceMarking:{hsbExact:{version:HSB_P2_EXACT_RULE_VERSION}}};
 const mark=answer=>example("human-and-social-biology",rule.paperId,[criterion],{[id]:answer});
 expect(mark("Na+/K+ ATPase pump")).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true,method:"hsb-exact-source-answer"}]});
 expect(mark("root hair cell")).toMatchObject({confirmedMarks:null,unresolvedMarks:1,
  rows:[{suggestedMarks:0,resolved:false,method:"hsb-rubric-review-required"}]});
});

test("HSB January 2021 oxygen-debt answer follows the broken graph axis",()=>{
 const id="hsb-2021-jan-p2-q1-p7",rule=HSB_P2_EXACT_RULES[id];
 const criterion={id,maxMarks:1,sourceFormat:"human-social-biology",
  sourceMarking:{hsbExact:{version:HSB_P2_EXACT_RULE_VERSION}}};
 const mark=answer=>example("human-and-social-biology",rule.paperId,[criterion],{[id]:answer});
 expect(mark("30 minutes")).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true,method:"hsb-exact-source-answer"}]});
 expect(mark("9 minutes")).toMatchObject({confirmedMarks:0,unresolvedMarks:0,
  rows:[{suggestedMarks:0,resolved:true,method:"hsb-confirmed-source-incorrect"}]});
 expect(mark("25 minutes")).toMatchObject({confirmedMarks:null,unresolvedMarks:1,
  rows:[{suggestedMarks:0,resolved:false,method:"hsb-rubric-review-required"}]});
});

test("HSB May/June 2020 variation answer excludes fertilisation from meiosis daughter-cell variation",()=>{
 const id="hsb-2020-mj-p2-q4-p3",rule=HSB_P2_EXACT_RULES[id];
 const criterion={id,maxMarks:1,sourceFormat:"human-social-biology",
  sourceMarking:{hsbExact:{version:HSB_P2_EXACT_RULE_VERSION}}};
 const mark=answer=>example("human-and-social-biology",rule.paperId,[criterion],{[id]:answer});
 expect(mark("crossing over")).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true,method:"hsb-exact-source-answer"}]});
 expect(mark("independent assortment")).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
  rows:[{suggestedMarks:1,resolved:true,method:"hsb-exact-source-answer"}]});
 expect(mark("random fertilisation")).toMatchObject({confirmedMarks:0,unresolvedMarks:0,
  rows:[{suggestedMarks:0,resolved:true,method:"hsb-confirmed-source-incorrect"}]});
});

test("HSB exact-answer registry migration matches the checked rules and remains draft-only",()=>{
 const sql=fs.readFileSync("supabase/migrations/20261122040327_hsb_p2_exact_answer_rubrics.sql","utf8");
 const batchSql=fs.readFileSync("supabase/migrations/20261128190000_hsb_p2_2007_june_symptom_rule.sql","utf8");
 const tableBatchSql=fs.readFileSync("supabase/migrations/20261128200000_hsb_p2_2021_may_birth_table_rule.sql","utf8");
 const waterBatchSql=fs.readFileSync("supabase/migrations/20261128210000_hsb_p2_2021_may_water_steps_table_rule.sql","utf8");
 const staticBatchSql=fs.readFileSync("supabase/migrations/20261128220000_hsb_p2_static_fields_rule_batch.sql","utf8");
 const wordBatchSql=fs.readFileSync("supabase/migrations/20261128230000_hsb_p2_structured_word_list_rules.sql","utf8");
 const inspirationBatchSql=fs.readFileSync("supabase/migrations/20261128240000_hsb_p2_inspiration_and_nervous_system_tables.sql","utf8");
 const bloodBatchSql=fs.readFileSync("supabase/migrations/20261128250000_hsb_p2_2017_blood_table_rule.sql","utf8");
 const wordBatch2Sql=fs.readFileSync("supabase/migrations/20261128260000_hsb_p2_drug_and_sewage_fields.sql","utf8");
 const reproductiveBatchSql=fs.readFileSync("supabase/migrations/20261128270000_hsb_p2_2018_reproductive_table_rule.sql","utf8");
 const waterCycleBatchSql=fs.readFileSync("supabase/migrations/20261128280000_hsb_p2_2025_january_water_cycle_rule.sql","utf8");
 const structuredBatchSql=fs.readFileSync("supabase/migrations/20261128290000_hsb_p2_structured_fields_batch.sql","utf8");
 const currentBatchSql=fs.readFileSync("supabase/migrations/20261128293000_hsb_p2_current_paper_suggestions.sql","utf8");
 const equationsCellsBatchSql=fs.readFileSync("supabase/migrations/20261128300000_hsb_p2_2008_equations_and_cells.sql","utf8");
 const healthFieldsBatchSql=fs.readFileSync("supabase/migrations/20261128310000_hsb_p2_2023_2024_health_fields.sql","utf8");
 const oldFieldsBatchSql=fs.readFileSync("supabase/migrations/20261128320000_hsb_p2_2009_fixed_fields_batch.sql","utf8");
 const heartHomeostasisBatchSql=fs.readFileSync("supabase/migrations/20261128330000_hsb_p2_2009_heart_and_homeostasis.sql","utf8");
 const sourcePointBatch1Sql=fs.readFileSync("supabase/migrations/20261128340000_hsb_p2_v2_source_points_batch_1.sql","utf8");
 const sourcePointBatch2Sql=fs.readFileSync("supabase/migrations/20261128350000_hsb_p2_v2_source_points_batch_2.sql","utf8");
 const sourceLabelledPointBatch3Sql=fs.readFileSync("supabase/migrations/20261128360000_hsb_p2_v2_labelled_points_batch_3.sql","utf8");
 const gridBatch4Sql=fs.readFileSync("supabase/migrations/20261128370000_hsb_p2_v2_table_fields_batch_4.sql","utf8");
 const tableAndListBatch5Sql=fs.readFileSync("supabase/migrations/20261128380000_hsb_p2_v2_table_and_list_batch_5.sql","utf8");
 const methodAndProcessBatch6Sql=fs.readFileSync("supabase/migrations/20261128390000_hsb_p2_v2_explained_methods_batch_6.sql","utf8");
 const distinctArchiveBatch7Sql=fs.readFileSync("supabase/migrations/20261128400000_hsb_p2_v2_archive_examples_batch_7.sql","utf8");
 const groupedListBatch8Sql=fs.readFileSync("supabase/migrations/20261128410000_hsb_p2_v2_grouped_list_batch_8.sql","utf8");
 const visualAndStructuredBatch9Sql=fs.readFileSync("supabase/migrations/20261128420000_hsb_p2_v2_diagram_fields_batch_9.sql","utf8");
 const archiveFieldsBatch10Sql=fs.readFileSync("supabase/migrations/20261128430000_hsb_p2_v2_archive_fields_batch_10.sql","utf8");
 const shortAnswerBatch11Sql=fs.readFileSync("supabase/migrations/20261128440000_hsb_p2_v2_short_answer_batch_11.sql","utf8");
 const shortAnswerBatch12Sql=fs.readFileSync("supabase/migrations/20261128450000_hsb_p2_v2_short_answer_batch_12.sql","utf8");
 const shortAnswerBatch13Sql=fs.readFileSync("supabase/migrations/20261128460000_hsb_p2_v2_short_answer_batch_13.sql","utf8");
 const sourceRulesBatch14Sql=fs.readFileSync("supabase/migrations/20261128470000_hsb_p2_v2_source_rules_batch_14.sql","utf8");
 const sourceRulesBatch15Sql=fs.readFileSync("supabase/migrations/20261128480000_hsb_p2_v2_source_rules_batch_15.sql","utf8");
 const sourceRulesBatch16Sql=fs.readFileSync("supabase/migrations/20261128490000_hsb_p2_v2_source_rules_batch_16.sql","utf8");
 const sourceRulesBatch17Sql=fs.readFileSync("supabase/migrations/20261128500000_hsb_p2_v2_source_rules_batch_17.sql","utf8");
 const draftRows=[...sql.matchAll(/(\[\s*\{[\s\S]*?\]\x27::jsonb)/g)]
  .map(match=>JSON.parse(match[1].slice(0,-8).replace(/''/g,"'")));
 const registered=new Map(draftRows.flat().map(criterion=>[criterion.id,criterion]));
 for(const batchSql of [sourcePointBatch1Sql,sourcePointBatch2Sql,sourceLabelledPointBatch3Sql,gridBatch4Sql,tableAndListBatch5Sql,methodAndProcessBatch6Sql,distinctArchiveBatch7Sql,groupedListBatch8Sql,visualAndStructuredBatch9Sql,archiveFieldsBatch10Sql,shortAnswerBatch11Sql,shortAnswerBatch12Sql,shortAnswerBatch13Sql,sourceRulesBatch14Sql,sourceRulesBatch15Sql,sourceRulesBatch16Sql,sourceRulesBatch17Sql]){
  const payload=batchSql.match(/jsonb_to_recordset\('([\s\S]*?)'::jsonb\)/)?.[1] ?? batchSql.match(/jsonb_to_recordset\(\$rules\$([\s\S]*?)\$rules\$::jsonb\)/)?.[1] ?? batchSql.match(/patches jsonb := \$rules\$([\s\S]*?)\$rules\$::jsonb/)?.[1];
  expect(payload).toBeTruthy();
  for(const patch of JSON.parse(payload.replace(/''/g,"'"))){
   const criterion=registered.get(patch.criterion_id);
   expect(criterion).toBeTruthy();
   criterion.sourceMarking={...(criterion.sourceMarking||{}),[patch.metadata_key]:patch.metadata};
  }
 }
 const sourceParts=HSB_ARCHIVE.filter(paper=>paper.paper===2).flatMap(paper=>paper.questions.flatMap(question=>question.parts));
 expect(draftRows).toHaveLength(HSB_ARCHIVE.filter(paper=>paper.paper===2).length);
 expect(registered.size).toBe(sourceParts.length);
 for(const part of sourceParts)expect(registered.get(part.id)).toMatchObject({maxMarks:part.marks,sourceFormat:"human-social-biology"});
 for(const [id,rule] of Object.entries(HSB_P2_EXACT_RULES)){
  const criterion=registered.get(id);
  if(id==="hsb-2007-mj-p2-q7-p3"){
   expect(criterion).toMatchObject({maxMarks:1,sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(batchSql).toContain("hsb-2007-mj-p2-q7-p3");
   expect(batchSql).toContain("impaired judgement");
   continue;
  }
  if(id==="hsb-2021-mj-p2-q1-p1"){
   expect(criterion).toMatchObject({maxMarks:4,sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(tableBatchSql).toContain("hsb-2021-mj-p2-q1-p1");
   expect(tableBatchSql).toContain("Order: baby expelled head first");
   continue;
  }
  expect(criterion).toMatchObject({maxMarks:1,sourceFormat:"human-social-biology",
   sourceMarking:{hsbExact:{version:HSB_P2_EXACT_RULE_VERSION,accepted:rule.accepted,confirmedIncorrect:rule.confirmedIncorrect}}});
 }
 for(const [id,rule] of Object.entries(HSB_P2_ENUMERATED_RULES)){
  const criterion=registered.get(id);
  if(["hsb-2026-mj-p2-q1-p8","hsb-2026-mj-p2-q3-p5","hsb-2026-mj-p2-q6-p6"].includes(id)){
   expect(criterion).toMatchObject({maxMarks:3,sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(currentBatchSql).toContain(id);
   continue;
  }
  if(id==="hsb-2025-jan-p2-q6-p1"){
   expect(criterion).toMatchObject({maxMarks:3,sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(waterCycleBatchSql).toContain(id);
   expect(waterCycleBatchSql).toContain("water-cycle-e-precipitation");
   continue;
  }
  expect(criterion).toMatchObject({maxMarks:rule.expectedCount,sourceFormat:"human-social-biology",
   sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION,paperId:rule.paperId,
    expectedCount:rule.expectedCount,accepted:rule.accepted,confirmedIncorrect:rule.confirmedIncorrect}}});
 }
 for(const [id,rule] of Object.entries(HSB_P2_LABELLED_RULES)){
  const criterion=registered.get(id);
  if(id==="hsb-2021-mj-p2-q1-p1"){
   expect(criterion).toMatchObject({maxMarks:4,sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(tableBatchSql).toContain("hsb-2021-mj-p2-q1-p1");
   expect(tableBatchSql).toContain("Order: placenta expelled");
   continue;
  }
  if(id==="hsb-2021-mj-p2-q4-p1"){
   expect(criterion).toMatchObject({maxMarks:4,sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(waterBatchSql).toContain("hsb-2021-mj-p2-q4-p1");
   expect(waterBatchSql).toContain("Supplied order: grit and sand settle");
   continue;
  }
  if(["hsb-2024-mj-p2-q2-p1","hsb-2009-jan-p2-q8-p1","hsb-2009-mj-p2-q5-p4"].includes(id)){
   expect(criterion).toMatchObject({maxMarks:rule.fields.length,sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(staticBatchSql).toContain(id);
   continue;
  }
  if(["hsb-2012-mj-p2-q2-p5","hsb-2011-mj-p2-q4-p2","hsb-2005-mj-p2-q1-p1","hsb-2005-mj-p2-q1-p5","hsb-2005-mj-p2-q7-p1","hsb-2006-mj-p2-q2-p1","hsb-2008-mj-p2-q8-p1","hsb-2009-jan-p2-q2-p1","hsb-2009-jan-p2-q4-p1","hsb-2009-mj-p2-q7-p4"].includes(id)){
   expect(criterion).toMatchObject({maxMarks:rule.fields.length,sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(wordBatchSql).toContain(id);
   continue;
  }
  if(["hsb-2011-jan-p2-q2-p1","hsb-2007-jan-p2-q5-p1"].includes(id)){
   expect(criterion).toMatchObject({maxMarks:rule.fields.reduce((sum,field)=>sum+(field.marks??1),0),sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(inspirationBatchSql).toContain(id);
   continue;
  }
  if(id==="hsb-2017-mj-p2-q2-p3"){
   expect(criterion).toMatchObject({maxMarks:3,sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(bloodBatchSql).toContain(id);
   continue;
  }
  if(["hsb-2022-mj-p2-q4-p2","hsb-2014-jan-p2-q4-p1"].includes(id)){
   expect(criterion).toMatchObject({maxMarks:rule.fields.length,sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(wordBatch2Sql).toContain(id);
   continue;
  }
  if(id==="hsb-2018-mj-p2-q2-p1"){
   expect(criterion).toMatchObject({maxMarks:4,sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(reproductiveBatchSql).toContain(id);
   continue;
  }
  if(["hsb-2024-mj-p2-q1-p1","hsb-2023-mj-p2-q6-p1","hsb-2009-jan-p2-q12-p2","hsb-2009-mj-p2-q4-p3","hsb-2010-mj-p2-q3-p1","hsb-2010-mj-p2-q14-p2","hsb-2009-mj-p2-q8-p2"].includes(id)){
   expect(criterion).toMatchObject({maxMarks:rule.fields.length,sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(structuredBatchSql).toContain(id);
   continue;
  }
  if(["hsb-2008-jan-p2-q5-p1","hsb-2008-mj-p2-q1-p1","hsb-2008-mj-p2-q2-p3","hsb-2008-mj-p2-q5-p1"].includes(id)){
   expect(criterion).toMatchObject({maxMarks:rule.fields.length,sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(equationsCellsBatchSql).toContain(id);
   continue;
  }
  if(["hsb-2024-mj-p2-q2-p6","hsb-2024-mj-p2-q2-p7","hsb-2023-mj-p2-q3-p5"].includes(id)){
   expect(criterion).toMatchObject({maxMarks:rule.fields.length,sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(healthFieldsBatchSql).toContain(id);
   continue;
  }
  if(["hsb-2009-jan-p2-q6-p1","hsb-2009-jan-p2-q11-p1","hsb-2009-jan-p2-q14-p1","hsb-2009-mj-p2-q9-p1","hsb-2009-mj-p2-q11-p2"].includes(id)){
   expect(criterion).toMatchObject({maxMarks:rule.fields.length,sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(oldFieldsBatchSql).toContain(id);
   continue;
  }
  if(["hsb-2009-jan-p2-q4-p2","hsb-2009-jan-p2-q7-p1","hsb-2009-jan-p2-q7-p3"].includes(id)){
   expect(criterion).toMatchObject({maxMarks:rule.fields.reduce((sum,field)=>sum+(field.marks??1),0),sourceFormat:"human-social-biology"});
   expect(criterion.sourceMarking).toBeUndefined();
   expect(heartHomeostasisBatchSql).toContain(id);
   continue;
  }
  expect(criterion).toMatchObject({maxMarks:rule.fields.reduce((total,field)=>total+(field.marks??1),0),sourceFormat:"human-social-biology",
   sourceMarking:{hsbLabelled:{version:HSB_P2_LABELLED_RULE_VERSION,paperId:rule.paperId,fields:rule.fields}}});
 }
 for(const [id,rule] of Object.entries(HSB_P2_GRID_RULES)){
  expect(registered.get(id)).toMatchObject({maxMarks:rule.fields.reduce((sum,field)=>sum+(field.marks??1),0),sourceFormat:"human-social-biology",
   sourceMarking:{hsbGrid:{version:HSB_P2_GRID_RULE_VERSION,paperId:rule.paperId,fields:rule.fields}}});
  expect(`${gridBatch4Sql}\n${tableAndListBatch5Sql}`).toContain(id);
 }
 for(const [id,rule] of Object.entries(HSB_P2_CREDIT_ALL_RULES)){
  expect(registered.get(id)).toMatchObject({maxMarks:rule.marks,sourceFormat:"human-social-biology",
   sourceMarking:{hsbCreditAll:{version:HSB_P2_CREDIT_ALL_RULE_VERSION,marks:rule.marks,note:rule.sourceNote}}});
 }
 expect((sql.match(/false, 'draft'/g)||[])).toHaveLength(draftRows.length);
 expect(sql).toContain("Do not activate any row or publish scores");
});

test("HSB V2 scores clear archive table grids by their source-bound fields",()=>{
 for(const [id,rule] of Object.entries(HSB_P2_GRID_RULES)){
  const criterion={id,maxMarks:rule.fields.reduce((sum,field)=>sum+(field.marks??1),0),sourceFormat:"human-social-biology",
   sourceMarking:{hsbGrid:{version:HSB_P2_GRID_RULE_VERSION,paperId:rule.paperId,fields:rule.fields}}};
  const correct=rule.fields.map(field=>field.accepted[0]);
  const mark=value=>examine({subjectId:"human-and-social-biology",paperId:rule.paperId,criteria:[criterion],responses:{[id]:JSON.stringify(value)}});
  expect(mark(correct)).toMatchObject({confirmedMarks:criterion.maxMarks,unresolvedMarks:0,
   rows:[{suggestedMarks:criterion.maxMarks,resolved:true,method:"hsb-labelled-source-fields"}]});
  const blank=rule.fields.map(()=>"");
  expect(mark(blank)).toMatchObject({confirmedMarks:0,unresolvedMarks:0,
   rows:[{suggestedMarks:0,resolved:true,method:"hsb-labelled-source-fields"}]});
  const unclear=[...correct]; unclear[0]="an unfamiliar but possibly correct answer";
  expect(mark(unclear)).toMatchObject({confirmedMarks:null,unresolvedMarks:criterion.maxMarks,
   rows:[{resolved:false,method:"hsb-labelled-answer-review-required"}]});
 }
 const rule=HSB_P2_GRID_RULES["hsb-2025-jan-p2-q3-p5"];
 expect(hsbGridAnswerScore(JSON.stringify(rule.fields.map(field=>field.accepted[0])),rule))
  .toMatchObject({marks:4,resolved:true});
 expect(hsbGridAnswerScore(JSON.stringify(["yes","influenza is bacterial","no","syphilis is viral"]),rule))
  .toMatchObject({marks:0,resolved:true});
});

test("HSB V2 credits only distinct checked examples for source list questions",()=>{
 const ids=["hsb-2008-jan-p2-q11-p3","hsb-2009-jan-p2-q14-p3","hsb-2011-jan-p2-q8-p3","hsb-2011-jan-p2-q9-p6"];
 for(const id of ids){
  const rule=HSB_P2_ENUMERATED_RULES[id];
  const criterion={id,maxMarks:rule.expectedCount,sourceFormat:"human-social-biology",
   sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION}}};
  const selected=rule.accepted.slice(0,rule.expectedCount).map(item=>item.aliases[0]);
  const mark=value=>examine({subjectId:"human-and-social-biology",paperId:rule.paperId,criteria:[criterion],responses:{[id]:value}});
  expect(mark(selected.join(" and "))).toMatchObject({confirmedMarks:rule.expectedCount,unresolvedMarks:0,
   rows:[{suggestedMarks:rule.expectedCount,resolved:true,method:"hsb-enumerated-distinct-source-answers"}]});
  expect(mark(selected[0])).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
   rows:[{suggestedMarks:1,resolved:true}]});
  expect(mark(`${selected[0]} and xylophone`)).toMatchObject({confirmedMarks:null,unresolvedMarks:rule.expectedCount,
   rows:[{suggestedMarks:0,resolved:false}]});
 }
});

test("HSB V2 awards explained methods only when the source-linked action is present",()=>{
 const ids=["hsb-2008-jan-p2-q5-p3","hsb-2008-mj-p2-q14-p3","hsb-2008-mj-p2-q9-p3","hsb-2011-jan-p2-q12-p3","hsb-2010-mj-p2-q13-p2"];
 for(const id of ids){
  const rule=HSB_P2_ENUMERATED_RULES[id],criterion={id,maxMarks:rule.expectedCount,sourceFormat:"human-social-biology",
   sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION}}};
  const select=[];let sum=0;for(const item of rule.accepted){if(sum>=rule.expectedCount)break;select.push(item.aliases[0]);sum+=item.marks??1;}
  const mark=value=>examine({subjectId:"human-and-social-biology",paperId:rule.paperId,criteria:[criterion],responses:{[id]:value}});
  expect(mark(select.join(" and "))).toMatchObject({confirmedMarks:rule.expectedCount,unresolvedMarks:0,
   rows:[{suggestedMarks:rule.expectedCount,resolved:true,method:"hsb-enumerated-distinct-source-answers"}]});
  expect(mark(select[0])).toMatchObject({confirmedMarks:rule.accepted[0].marks??1,unresolvedMarks:0,
   rows:[{suggestedMarks:rule.accepted[0].marks??1,resolved:true}]});
  expect(mark(`${select[0]} and xylophone`)).toMatchObject({confirmedMarks:null,unresolvedMarks:rule.expectedCount,
   rows:[{suggestedMarks:0,resolved:false}]});
 }
});

test("HSB V2 credits checked housefly routes and dump pathways as distinct marks",()=>{
 const ids=["hsb-2009-jan-p2-q14-p4","hsb-2009-mj-p2-q12-p3"];
 for(const id of ids){
  const rule=HSB_P2_ENUMERATED_RULES[id],criterion={id,maxMarks:rule.expectedCount,sourceFormat:"human-social-biology",
   sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION}}};
  const answers=rule.accepted.slice(0,rule.expectedCount).map(item=>item.aliases[0]);
  const mark=value=>examine({subjectId:"human-and-social-biology",paperId:rule.paperId,criteria:[criterion],responses:{[id]:value}});
  expect(mark(answers.join(" and "))).toMatchObject({confirmedMarks:rule.expectedCount,unresolvedMarks:0,
   rows:[{suggestedMarks:rule.expectedCount,resolved:true}]});
  expect(mark(answers[0])).toMatchObject({confirmedMarks:1,unresolvedMarks:0,
   rows:[{suggestedMarks:1,resolved:true}]});
  expect(mark(`${answers[0]} and xylophone`)).toMatchObject({confirmedMarks:null,unresolvedMarks:rule.expectedCount,
   rows:[{suggestedMarks:0,resolved:false}]});
 }
});

test("HSB V2 keeps disease examples and non-drug therapies in their requested groups",()=>{
 const id="hsb-2010-mj-p2-q11-p1",rule=HSB_P2_ENUMERATED_RULES[id];
 const criterion={id,maxMarks:5,sourceFormat:"human-social-biology",
  sourceMarking:{hsbEnumerated:{version:HSB_P2_ENUMERATED_RULE_VERSION}}};
 const mark=value=>examine({subjectId:"human-and-social-biology",paperId:rule.paperId,criteria:[criterion],responses:{[id]:value}});
 expect(mark("asthma, cancer, hypertension; supervised exercise and physiotherapy"))
  .toMatchObject({confirmedMarks:5,unresolvedMarks:0,rows:[{suggestedMarks:5,resolved:true}]});
 expect(mark("asthma, cancer, arthritis, COPD, hypertension"))
  .toMatchObject({confirmedMarks:3,unresolvedMarks:0,rows:[{suggestedMarks:3,resolved:true}]});
 expect(mark("supervised exercise and counselling"))
  .toMatchObject({confirmedMarks:2,unresolvedMarks:0,rows:[{suggestedMarks:2,resolved:true}]});
 expect(mark("asthma, cancer, high blood pressure, physiotherapy, unfamiliar therapy"))
  .toMatchObject({confirmedMarks:null,unresolvedMarks:5,rows:[{resolved:false}]});
});

test("HSB exact-answer source registry contains no duplicate criterion IDs",()=>{
 const source=fs.readFileSync("src/grading/v2Fixtures/hsbPaper2ExactAnswers.js","utf8");
 const exactRegistry=source.split("export const HSB_P2_EXACT_RULES")[1].split("export const HSB_P2_ENUMERATED_RULES")[0];
 const ids=[...exactRegistry.matchAll(/^\s*"([^"]+)": Object\.freeze\(/gm)].map(match=>match[1]);
 expect(new Set(ids).size).toBe(ids.length);
});

test("HSB 2012 atherosclerosis rule preserves all checked source phrasings",()=>{
 const id="hsb-2012-mj-p2-q4-p4";
 const criterion={id,maxMarks:1,sourceFormat:"human-social-biology",
  sourceMarking:{hsbExact:{version:HSB_P2_EXACT_RULE_VERSION}}};
 for(const answer of ["Form plaques in artery walls.","Fat builds up on artery walls."]){
  const result=example("human-and-social-biology","hsb-2012-mj-p2",[criterion],{[id]:answer});
  expect(result.rows[0]).toMatchObject({suggestedMarks:1,resolved:true,method:"hsb-exact-source-answer"});
 }
 const rejected=example("human-and-social-biology","hsb-2012-mj-p2",[criterion],{[id]:"Fat is deposited in the heart chambers."});
 expect(rejected.rows[0]).toMatchObject({suggestedMarks:0,resolved:true,method:"hsb-confirmed-source-incorrect"});
});

test("HSB 2019 population pyramid accepts only its first approximate-match age band",()=>{
 const id="hsb-2019-mj-p2-q1-p8";
 const criterion={id,maxMarks:1,sourceFormat:"human-social-biology",
  sourceMarking:{hsbExact:{version:HSB_P2_EXACT_RULE_VERSION}}};
 for(const answer of ["75 years","age 75","75–79 years"]){
  const result=example("human-and-social-biology","hsb-2019-mj-p2",[criterion],{[id]:answer});
  expect(result.rows[0]).toMatchObject({suggestedMarks:1,resolved:true,method:"hsb-exact-source-answer"});
 }
 const unresolved=example("human-and-social-biology","hsb-2019-mj-p2",[criterion],{[id]:"about 70 years"});
 expect(unresolved.rows[0]).toMatchObject({suggestedMarks:0,resolved:false,method:"hsb-rubric-review-required"});
});

test("HSB 2007 red-cell carbon-dioxide item accepts the reversible reaction only",()=>{
 const id="hsb-2007-mj-p2-q4-p2";
 const criterion={id,maxMarks:1,sourceFormat:"human-social-biology",
  sourceMarking:{hsbExact:{version:HSB_P2_EXACT_RULE_VERSION}}};
 for(const answer of ["reversible reaction","the reaction is reversible","reversible"]){
  const result=example("human-and-social-biology","hsb-2007-mj-p2",[criterion],{[id]:answer});
  expect(result.rows[0]).toMatchObject({suggestedMarks:1,resolved:true,method:"hsb-exact-source-answer"});
 }
 const unresolved=example("human-and-social-biology","hsb-2007-mj-p2",[criterion],{[id]:"carbon dioxide combines with water"});
 expect(unresolved.rows[0]).toMatchObject({suggestedMarks:0,resolved:false,method:"hsb-rubric-review-required"});
});

test("HSB exact-answer rules add only checked marks and keep the rest of Paper 2 provisional",()=>{
 const mapped=mapHumanSocialBiologyPaper2({questions:hsbPaper2026.questions,expectedMarks:90});
 const criteria=mapped.criteria.map(criterion=>HSB_P2_EXACT_RULES[criterion.id]
  ?{...criterion,sourceMarking:{hsbExact:{version:HSB_P2_EXACT_RULE_VERSION}}}:criterion);
 const responses=Object.fromEntries(criteria.map(criterion=>[criterion.id,""]));
 const examples={
  "hsb-2026-mj-p2-q2-p1":"Upper-arm bone",
  "hsb-2026-mj-p2-q2-p5":"Osteoarthritis.",
  "hsb-2026-mj-p2-q4-p2":"sex cells",
  "hsb-2026-mj-p2-q4-p4":"variation increases the chance that some individuals survive and reproduce",
  "hsb-2026-mj-p2-q6-p3":"hemophilia",
  "hsb-2026-mj-p2-q6-p4":"thrombocytes",
 };
 Object.assign(responses,examples);
 responses["hsb-2026-mj-p2-q1-p1"]="A reasonable answer that does not match an exact one-mark key.";
 const result=example("human-and-social-biology",hsbPaper2026.id,criteria,responses);
 expect(result.suggestedMarks).toBe(Object.keys(examples).length);
 expect(result.rows.filter(row=>row.resolved&&row.suggestedMarks>0)).toHaveLength(6);
 expect(result.canPublishFinalScore).toBe(false);
 expect(result.confirmedMarks).toBeNull();
 expect(result.unresolvedMarks).toBeGreaterThan(0);
});
