import React from "react";
import {act,fireEvent,render,screen} from "@testing-library/react";
import {recordSubjectActivity} from "../../subjects/subjectProgress";
import {FNH_HISTORICAL_P2_2026} from "../data/fnhHistorical2026Paper2";
import FnhPaper2Exam from "./FnhPaper2Exam";

jest.mock("../../subjects/subjectProgress",()=>({recordSubjectActivity:jest.fn(async()=>({}))}));

const START="spark_start_exam_attempt",SUBMIT="spark_submit_exam_attempt",RESULT="spark_v2_exam_result";
const startResult={data:[{attempt_id:"server-id"}]};
const submitResult={data:[{attempt_id:"server-id",submitted_at:"2026-08-30T10:00:00Z"}]};
const click=name=>fireEvent.click(screen.getByRole("button",{name}));
const start=()=>click("Start examination");
const submit=()=>{click("Submit Paper 2");click("Submit now");};
const answer="This is a private response";
const write=()=>fireEvent.change(screen.getByRole("textbox",{name:"Question 1 part a answer"}),{target:{value:answer}});
const flush=()=>act(async()=>{await Promise.resolve();});
const saved=()=>JSON.parse(localStorage.getItem("spark:fnh:paper2:student:FNH-SPARK-P2-ORIGINAL-01"));

function mockClient(overrides={}){
  const responses={
    [START]:()=>startResult,
    [SUBMIT]:()=>submitResult,
    [RESULT]:()=>({data:{status:"queued"}}),
    ...overrides,
  };
  return {rpc:jest.fn(async(name,args)=>responses[name](args))};
}
const calls=(client,name)=>client.rpc.mock.calls.filter(([key])=>key===name).map(([,args])=>args);

beforeEach(()=>{
  jest.useFakeTimers();
  localStorage.clear();
  recordSubjectActivity.mockReset().mockResolvedValue({});
  Object.defineProperty(window,"scrollTo",{configurable:true,value:jest.fn()});
});
afterEach(()=>jest.useRealTimers());

test("manual submission waits for a delayed start and sends the locked answer once",async()=>{
  let resolve;
  const client=mockClient({[START]:()=>new Promise(done=>{resolve=done;})});
  render(<React.StrictMode><FnhPaper2Exam userId="student" supabase={client}/></React.StrictMode>);
  start();write();submit();
  expect(screen.getByText(/Sending your answers/)).toBeInTheDocument();
  expect(screen.getByRole("textbox",{name:"Question 1 part a answer"})).toBeDisabled();
  expect(calls(client,SUBMIT)).toHaveLength(0);
  expect(calls(client,RESULT)).toHaveLength(0);
  expect(recordSubjectActivity).not.toHaveBeenCalled();
  await act(async()=>resolve(startResult));
  expect(calls(client,START)).toHaveLength(1);
  expect(calls(client,SUBMIT)).toHaveLength(1);
  const [request]=calls(client,SUBMIT);
  expect(request).toMatchObject({p_attempt_id:"server-id",p_score:null,p_max_score:96,
    p_metadata:{paper_id:"practice-01",spark_scoring_status:"rubric_review_required"}});
  expect(request.p_response_snapshot).toEqual({"FNH-SPARK-P2-ORIGINAL-01-Q1::a":answer});
  expect(JSON.stringify(request.p_metadata)).not.toContain(answer);
  const {activity}=recordSubjectActivity.mock.calls[0][0];
  expect(activity).toMatchObject({score:null,percent:null,metadata:{scorePublicationAllowed:false,provisional:true}});
  expect(JSON.stringify(activity)).not.toContain(answer);
  expect(screen.getByText(/Practice estimate/)).toBeInTheDocument();
  expect(screen.queryByText(/marks confirmed by SPARK/)).not.toBeInTheDocument();
});

test("a timeout closes an open dialog and submits set two even if the start is pending",async()=>{
  let resolve;
  const client=mockClient({[START]:()=>new Promise(done=>{resolve=done;})});
  render(<FnhPaper2Exam userId="student" setNumber={2} supabase={client}/>);
  start();write();click("Submit Paper 2");
  const [request]=calls(client,START);
  jest.setSystemTime(Date.now()+request.p_duration_seconds*1000);
  act(()=>jest.advanceTimersByTime(1000));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  await act(async()=>resolve(startResult));
  expect(calls(client,SUBMIT)).toHaveLength(1);
  expect(calls(client,SUBMIT)[0]).toMatchObject({p_score:null,p_metadata:{paper_id:"practice-02"},
    p_response_snapshot:{"FNH-SPARK-P2-ORIGINAL-02-Q1::a":answer}});
});

test("a failed submission can be retried after refresh without opening a second attempt",async()=>{
  const send=jest.fn().mockReturnValueOnce({data:null}).mockReturnValue(submitResult);
  const client=mockClient({[SUBMIT]:send});
  const element=<FnhPaper2Exam userId="student" supabase={client}/>;
  const page=render(element);
  start();await flush();write();submit();await flush();
  expect(screen.getByRole("alert")).toHaveTextContent(/couldn’t confirm/);
  expect(calls(client,RESULT)).toHaveLength(0);
  expect(recordSubjectActivity).not.toHaveBeenCalled();
  page.unmount();render(element);
  click("Retry submission");await flush();
  expect(calls(client,START)).toHaveLength(1);
  expect(calls(client,SUBMIT)).toHaveLength(2);
  expect(calls(client,SUBMIT)[1]).toEqual(calls(client,SUBMIT)[0]);
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  expect(calls(client,RESULT)).toHaveLength(1);
});

test("refresh resumes the original deadline and a received review only polls the verified result",async()=>{
  const client=mockClient({[RESULT]:()=>({data:{status:"verified",score:23,maxMarks:96}})});
  const element=<FnhPaper2Exam userId="student" supabase={client}/>;
  const page=render(element);
  start();await flush();write();
  const deadline=saved().deadline;
  page.unmount();
  jest.setSystemTime(deadline+1000);
  const review=render(element);
  await flush();
  expect(calls(client,SUBMIT)).toHaveLength(1);
  expect(screen.getByText("23 / 96")).toBeInTheDocument();
  expect(screen.queryByText(/Practice estimate/)).not.toBeInTheDocument();
  expect(saved().deadline).toBe(deadline);
  review.unmount();render(element);await flush();
  expect(calls(client,START)).toHaveLength(1);
  expect(calls(client,SUBMIT)).toHaveLength(1);
  expect(calls(client,RESULT)).toHaveLength(2);
});

test("retrying a failed start preserves the local deadline and cannot share responses across users",async()=>{
  const begin=jest.fn().mockReturnValueOnce({data:null}).mockReturnValue(startResult);
  const client=mockClient({[START]:begin});
  const page=render(<FnhPaper2Exam userId="student" supabase={client}/>);
  start();write();await flush();
  const deadline=saved().deadline;
  click("Reconnect");await flush();
  expect(saved().deadline).toBe(deadline);
  expect(saved().serverAttemptId).toBe("server-id");
  page.rerender(<FnhPaper2Exam userId="other" supabase={client}/>);
  expect(screen.getByText("Start examination")).toBeInTheDocument();
  expect(screen.queryByDisplayValue(answer)).not.toBeInTheDocument();
  expect(calls(client,SUBMIT)).toHaveLength(0);
});

test("historical attempts stay on the local review path",async()=>{
  const client=mockClient();
  render(<FnhPaper2Exam userId="student" supabase={client} historicalPaper={FNH_HISTORICAL_P2_2026}/>);
  start();submit();await flush();
  expect(client.rpc).not.toHaveBeenCalled();
  expect(screen.getByText("Confirmed marking points")).toBeInTheDocument();
  expect(recordSubjectActivity.mock.calls[0][0].activity.metadata.historical).toBe(true);
});
