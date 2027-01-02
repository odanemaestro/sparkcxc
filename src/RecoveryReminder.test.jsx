import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { RecoveryReminder } from "./AccountSecurity";
import { observeSession } from "./lib/authSecurity";

const factors=[{id:"device"}];
const check={userId:"existing",verifiedAt:Date.now(),factors};
const session={user:{id:check.userId,email_confirmed_at:"confirmed"},access_token:"test"};
const level=(currentLevel,nextLevel="aal2")=>({data:{currentLevel,nextLevel}});

beforeEach(()=>{
  HTMLDialogElement.prototype.showModal=function(){this.setAttribute("open","");};
  HTMLDialogElement.prototype.close=function(){this.removeAttribute("open");this.dispatchEvent(new Event("close"));};
});

test.each(["INITIAL_SESSION","SIGNED_IN","PASSWORD_RECOVERY"])("only offer once after a normal MFA challenge (%s)",async event=>{
  let emit;
  const auth={
    onAuthStateChange:cb=>{emit=cb;return {data:{subscription:{unsubscribe:jest.fn()}}};},
    mfa:{
      getAuthenticatorAssuranceLevel:jest.fn().mockResolvedValueOnce(level("aal1")).mockResolvedValue(level("aal2")),
      listFactors:jest.fn().mockResolvedValue({data:{totp:factors}})
    }
  };
  const accepted=jest.fn(),gate=jest.fn(),verified=jest.fn();
  const stop=observeSession(auth,accepted,gate,verified);
  emit(event,session);
  await waitFor(()=>expect(gate).toHaveBeenCalledWith({userId:check.userId,factors}));
  expect(verified).not.toHaveBeenCalled();
  for (const [i,name] of ["MFA_CHALLENGE_VERIFIED","TOKEN_REFRESHED","SIGNED_IN"].entries()) {
    emit(name,session);
    await waitFor(()=>expect(accepted).toHaveBeenCalledTimes(i+1));
  }
  expect(verified).toHaveBeenCalledTimes(event==="PASSWORD_RECOVERY"?0:1);
  stop();
});

test("restoring a verified session and adding an authenticator do not trigger a reminder",async()=>{
  let emit;
  const auth={onAuthStateChange:cb=>{emit=cb;return {data:{subscription:{unsubscribe:jest.fn()}}};},
    mfa:{getAuthenticatorAssuranceLevel:jest.fn().mockResolvedValue(level("aal2"))}};
  const accept=jest.fn(),verified=jest.fn();
  const stop=observeSession(auth,accept,jest.fn(),verified);
  emit("INITIAL_SESSION",session);
  await waitFor(()=>expect(accept).toHaveBeenCalledTimes(1));
  emit("MFA_CHALLENGE_VERIFIED",session);
  await waitFor(()=>expect(accept).toHaveBeenCalledTimes(2));
  expect(verified).not.toHaveBeenCalled();
  stop();
});

test.each([10,1,undefined])("does not prompt for %s codes or unknown availability",async count=>{
  const security=jest.fn().mockResolvedValue({count}),dismiss=jest.fn();
  render(<RecoveryReminder {...{security,dismiss,check}}/>);
  await waitFor(()=>expect(dismiss).toHaveBeenCalledWith(null));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(security).toHaveBeenCalledTimes(1);
});

test("one device and saved codes show a dismissible tip on the dashboard, never a second modal",async()=>{
  window.history.replaceState(null,"","#/dashboard");
  const key="spark:backup-tip:v1:device";
  localStorage.removeItem(key);
  const security=jest.fn().mockResolvedValue({count:10}),dismiss=jest.fn();
  const props={security,dismiss,auth:{},check};
  const tip=render(<RecoveryReminder {...props}/>);
  await screen.findByText("Only one authenticator connected");
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.click(screen.getByText("Not now"));
  expect(dismiss).toHaveBeenCalledWith(null);
  tip.unmount();
  dismiss.mockClear();
  render(<RecoveryReminder {...props}/>);
  await waitFor(()=>expect(dismiss).toHaveBeenCalledWith(null));
  expect(screen.queryByText("Add a backup device")).toBeNull();
  localStorage.removeItem(key);
});

test("the recovery-code prompt takes priority over the backup suggestion",async()=>{
  window.history.replaceState(null,"","#/dashboard");
  render(<RecoveryReminder check={check} auth={{}} security={jest.fn().mockResolvedValue({count:0})} dismiss={jest.fn()}/>);
  await screen.findByText("Generate recovery codes");
  expect(screen.queryByText("Add a backup device")).toBeNull();
});

test("two authenticators and saved codes need no prompt",async()=>{
  window.history.replaceState(null,"","#/dashboard");
  const dismiss=jest.fn();
  render(<RecoveryReminder check={{...check,factors:[...factors,{id:"second"}]}} auth={{}}
    security={jest.fn().mockResolvedValue({count:10})} dismiss={dismiss}/>);
  await waitFor(()=>expect(dismiss).toHaveBeenCalledWith(null));
  expect(screen.queryByText("Add a backup device")).toBeNull();
});

test("a service error leaves sign-in uninterrupted",async()=>{
  const dismiss=jest.fn();
  render(<RecoveryReminder check={check} dismiss={dismiss} security={jest.fn().mockRejectedValue(new Error())}/>);
  await waitFor(()=>expect(dismiss).toHaveBeenCalledWith(null));
  expect(screen.queryByRole("dialog")).toBeNull();
});

test("waits for the tour and offers a later reminder without generating codes",async()=>{
  const security=jest.fn().mockResolvedValue({count:0}), dismiss=jest.fn();
  const tour=document.createElement("dialog");
  document.body.appendChild(tour);
  tour.showModal();
  render(<RecoveryReminder {...{security,dismiss,check}}/>);
  await screen.findByText("Keep your account safe");
  expect(document.querySelector(".recovery-reminder").open).toBe(false);
  tour.close();
  tour.remove();
  fireEvent.click(screen.getByRole("button",{name:"Remind me later"}));
  expect(dismiss).toHaveBeenCalledWith(null);
  expect(security.mock.calls).toEqual([["history"]]);
});

test("a fresh check generates once and displays the existing save flow",async()=>{
  const codes=Array.from({length:10},(_,i)=>"example-"+i);
  const security=jest.fn(action=>Promise.resolve(action==="issue"?{codes}:{count:0})), dismiss=jest.fn();
  render(<RecoveryReminder {...{security,dismiss,check}}/>);
  fireEvent.click(await screen.findByText("Generate recovery codes"));
  fireEvent.click(await screen.findByText("I’ve saved my codes"));
  expect(document.querySelectorAll(".backup-list code")).toHaveLength(10);
  expect(dismiss).toHaveBeenCalledWith(null);
  expect(security.mock.calls).toEqual([["history"],["history"],["issue"]]);
});

test("does not replace codes created on another device",async()=>{
  const security=jest.fn().mockResolvedValueOnce({count:0}).mockResolvedValue({count:10}),dismiss=jest.fn();
  render(<RecoveryReminder {...{security,dismiss,check}}/>);
  fireEvent.click(await screen.findByText("Generate recovery codes"));
  await waitFor(()=>expect(dismiss).toHaveBeenCalledWith(null));
  expect(security).not.toHaveBeenCalledWith("issue");
});

test("an older verification requires another authenticator check before issuance",async()=>{
  const security=jest.fn().mockResolvedValue({count:0});
  render(<RecoveryReminder security={security} dismiss={jest.fn()} check={{...check,verifiedAt:Date.now()-300000}}/>);
  fireEvent.click(await screen.findByText("Generate recovery codes"));
  expect(screen.getByLabelText(/6-digit/)).toBeInTheDocument();
  expect(security).not.toHaveBeenCalledWith("issue");
});
