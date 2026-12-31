import {FNH_PAPER2_PRACTICE_SETS} from "../data/fnhPaper2Bank";
import {gradeFnhWrittenPart,gradeFnhWrittenPaper} from "./fnhPaper2Marking";
import {evaluateExistingSubjectPaper2V2} from "../../grading/serverPaper2V2SubjectEngine";
import {fixturesForCriterion} from "../../grading/v2VerificationRun";
import {verifyCriterion} from "../../grading/v2CriterionVerifier";

const previous={
  "practice-01":[
    "A four-mix combines foods selected from four food groups.",
    "Food groups are chosen to provide a variety of nutrients, not simply four portions of one food."
  ],
  "practice-02":[
    "A multi-mix combines foods from more than one food group to increase dietary variety.",
    "A four-mix contains four different food groups, not simply four servings of one ingredient."
  ],
};

describe.each(FNH_PAPER2_PRACTICE_SETS.filter(p=>previous[p.id]))("$id four-mix short answer",({id:paperId,questions})=>{
  const q=questions.find(question=>question.number===3);
  const part=q.items.find(p=>p.id==="a");
  const id=q.id+"::a";
  const full=part.modelPoints.join(" ");
  const old=previous[paperId];
  const subjectId="food-nutrition-and-health";
  const bank=(modelPoints=part.modelPoints)=>questions.flatMap(question=>question.items.map(item=>{
      const key=question.id+"::"+item.id;
      return {id:key,sourcePartId:key,maxMarks:item.marks,sourceFormat:"fnh-paper2",
        sourceMarking:{modelPoints:key===id?modelPoints:item.modelPoints,explanation:item.explanation,
          keywords:item.keywords||[],profile:item.profile}};
    }));
  const evaluate=(answer,modelPoints=part.modelPoints)=>{
    const result=evaluateExistingSubjectPaper2V2({subjectId,paperId,
      criteria:bank(modelPoints),responses:{[id]:{answer}}});
    expect(result.maxMarks).toBe(96);
    expect(result.examinedParts).toBe(24);
    return result;
  };

  test("the updated answer is supported by the current source and the full-paper evidence gate",()=>{
    const answer=part.modelPoints.slice().reverse().join("\n").toUpperCase();
    expect(gradeFnhWrittenPaper(questions,{[q.id+":a"]:answer})).toMatchObject({
      confirmedMarks:2,assessedMarks:2,maxMarks:96,
    });
    expect(evaluate(answer)).toMatchObject({confirmedMarks:2,canPublishFinalScore:true});
  });

  test("an older rubric cannot decide a nonblank response",()=>{
    for(const answer of [full,old.join(" "),"A four-mix includes four food groups."]){
      const result=evaluate(answer,old);
      expect(result).toMatchObject({suggestedMarks:0,confirmedMarks:null,unresolvedMarks:2,canPublishFinalScore:false});
    }
    expect(evaluate("",old)).toMatchObject({confirmedMarks:0,unresolvedMarks:0});
  });

  test("omissions, contradictions and different wording stay open for review",()=>{
    const answers=[
      full.replace("a food from animals","a fruit"),
      full.replace("a legume","avocado"),
      full.replace("a vegetable","another staple"),
      full.replace("a staple","mango"),
      full+" This is false.",
      old.join(" "),
      "Meals combine foods for variety. A four-mix combines staples, legumes, vegetables and animal products.",
    ];
    for(const answer of answers){
      expect(answer).not.toBe(full);
      expect(gradeFnhWrittenPart(part,answer)).toMatchObject({confirmedMarks:0,assessedMarks:null,unresolvedMarks:2});
      expect(evaluate(answer)).toMatchObject({suggestedMarks:0,confirmedMarks:null,canPublishFinalScore:false});
    }
  });

  test("a complete single point earns one mark when it is the entire answer",()=>{
    for(const point of part.modelPoints){
      expect(gradeFnhWrittenPart(part,point)).toMatchObject({confirmedMarks:1,assessedMarks:1});
      expect(evaluate(point)).toMatchObject({suggestedMarks:1,confirmedMarks:1,canPublishFinalScore:true});
    }
  });

  test("one food in four portions earns zero only when stated as the definition",()=>{
    const wrong="A four-mix means four portions of the same food.";
    expect(gradeFnhWrittenPart(part,wrong)).toMatchObject({assessedMarks:0,unresolvedMarks:0});
    expect(evaluate(wrong)).toMatchObject({confirmedMarks:0,canPublishFinalScore:true});
    for(const answer of ["Four portions of rice.","A four-mix is not four slices of bread.",
      wrong+" "+full,full+" Except that fish is optional.",full.replace("a legume","a staple"),
      full.replace("a vegetable","no vegetable"),full.replace("a food from animals","a fruit or a food from animals")]){
      expect(gradeFnhWrittenPart(part,answer).assessedMarks).toBeNull();
      expect(evaluate(answer)).toMatchObject({confirmedMarks:null,canPublishFinalScore:false});
    }
    expect(evaluate(wrong,old).confirmedMarks).toBeNull();
  });

  test("the registered verifier checks real full, partial, incorrect and uncertain responses",()=>{
    const criteria=bank();
    const criterion=criteria.find(c=>c.id===id);
    const {kind,fixtures}=fixturesForCriterion({subjectId,paperId,criterion});
    const result=verifyCriterion({subjectId,paperId,criterionId:id,criteria,kind,fixtures});
    expect(result.failures).toEqual([]);
    expect(result.uncommittedClasses).toEqual([]);
    expect(result.missingClasses).toEqual([]);
    expect(result.verified).toBe(true);
    for(const cls of ["full","equivalent","partial","incorrect","blank"])
      expect(result.byClass[cls].resolved).toBeGreaterThan(0);
    expect(result.byClass.competing.abstained).toBeGreaterThan(0);
    expect(result.byClass.contradiction.abstained).toBeGreaterThan(0);
    const stale=verifyCriterion({subjectId,paperId,criterionId:id,criteria:bank(old),kind,fixtures});
    expect(stale.verified).toBe(false);
  });
});
