import React from "react";
import {fireEvent,render,screen} from "@testing-library/react";
import PobPracticeHub from "./PobPracticeHub";
import PobPracticeResource from "./PobPracticeResource";
import {readView} from "./pobArchiveStorage";

const openArchive=source=>window.history.replaceState(null,"","/#/practice/principles-of-business?view=archive&source="+source);
const params=()=>new URLSearchParams(window.location.hash.split("?")[1]);
const click=name=>fireEvent.click(screen.getByRole("button",{name}));
const coldLoad={timeout:5000};

beforeEach(()=>{
 window.localStorage.clear();
 window.scrollTo=jest.fn();
});
afterEach(()=>{
 window.history.replaceState(null,"","/");
 window.localStorage.clear();
});

test("a direct historical Paper 1 link restores the same question, answer and deadline only for its student",async()=>{
 const paper="POB-P1-2023-JAN";
 openArchive(paper);
 window.localStorage.setItem("spark:pob:archive:answers:"+paper,JSON.stringify({1:"B"}));
 const first=render(<PobPracticeHub userId="alex"/>);
 const start="Start 60-question Paper 1";
 fireEvent.click(await screen.findByRole("button",{name:start},coldLoad));
 expect(screen.getAllByRole("radio").every(option=>!option.checked)).toBe(true);
 fireEvent.click(screen.getAllByRole("radio")[0]);
 click("Next question");
 const {deadline}=readView(paper,"alex");
 expect(deadline).toBeGreaterThan(Date.now());
 first.unmount();

 const refreshed=render(<PobPracticeHub userId="alex"/>);
 expect(await screen.findByText("Question 2 of 60")).toBeInTheDocument();
 expect(readView(paper,"alex").deadline).toBe(deadline);
 refreshed.rerender(<PobPracticeHub userId="blair"/>);
 fireEvent.click(await screen.findByRole("button",{name:start}));
 expect(screen.getAllByRole("radio").every(option=>!option.checked)).toBe(true);
 fireEvent.click(screen.getAllByRole("radio")[2]);
 refreshed.rerender(<PobPracticeHub userId="alex"/>);
 expect(await screen.findByText("Question 2 of 60")).toBeInTheDocument();
 click("Previous");
 expect(screen.getAllByRole("radio")[0]).toBeChecked();
 click("Back to paper details");
 refreshed.unmount();

 render(<PobPracticeHub userId="alex"/>);
 fireEvent.click(await screen.findByRole("button",{name:/Resume Paper 1/}));
 expect(screen.getAllByRole("radio")[0]).toBeChecked();
 expect(readView(paper,"alex").deadline).toBe(deadline);
});

test("switching students on the same archive Paper 2 isolates the draft and optional question",async()=>{
 openArchive("POB-P2-2005-MJ");
 const draft="A lawful organisation must be registered.";
 const choices=()=>screen.findByLabelText("Question 4 or 5",{},coldLoad);
 const firstAnswer=()=>screen.getAllByRole("textbox")[0];
 const {rerender}=render(<PobPracticeHub userId="alex"/>);
 fireEvent.change(await choices(),{target:{value:"5"}});
 fireEvent.change(firstAnswer(),{target:{value:draft}});
 expect(decodeURIComponent(window.location.hash)).not.toContain(draft);

 rerender(<PobPracticeHub userId="blair"/>);
 expect(await choices()).toHaveValue("4");
 expect(firstAnswer()).toHaveValue("");
 rerender(<PobPracticeHub userId="alex"/>);
 expect(await choices()).toHaveValue("5");
 expect(firstAnswer()).toHaveValue(draft);
});

test("January 2026 timed Paper 2 returns to its sitting and filtered list after refresh",()=>{
 openArchive("POB-P2-2026-JAN&kind=2&search=2026");
 const first=render(<PobPracticeHub userId="alex"/>);
 click("Open timed January 2026 Paper 2");
 expect(params().get("view")).toBe("historical2026janp2");
 click("Start Paper 2");
 fireEvent.change(screen.getAllByRole("textbox")[0],{target:{value:"Auditor"}});
 first.unmount();

 render(<PobPracticeHub userId="alex"/>);
 expect(screen.getAllByRole("textbox")[0]).toHaveValue("Auditor");
 click("Back to paper details");
 expect(params().get("view")).toBe("archive");
 expect(params().get("source")).toBe("POB-P2-2026-JAN");
 click("All historical papers");
 expect(params().has("source")).toBe(false);
 expect(screen.getByLabelText("Paper type")).toHaveValue("2");
 expect(screen.getByLabelText("Find a historical sitting")).toHaveValue("2026");
 expect(screen.getByText("1 source paper shown.")).toBeInTheDocument();
});

test("an unavailable research workspace offers a way back and can be retried",async()=>{
 const load=jest.fn().mockRejectedValueOnce(new Error("offline")).mockResolvedValueOnce({default:()=><p>Research loaded</p>});
 const back=jest.fn();
 render(<PobPracticeResource load={load} label="the research workspace" onBack={back}/>);
 expect(await screen.findByRole("alert")).toHaveTextContent("the research workspace");
 click("Back to practice");
 expect(back).toHaveBeenCalledTimes(1);
 click("Try again");
 expect(await screen.findByText("Research loaded")).toBeInTheDocument();
});
