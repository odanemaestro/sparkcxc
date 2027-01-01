import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ProfileSecurity, VerifySignIn } from "./AccountSecurity";
import { observeSession, validatePassword, checkCooldown, recordAttempt } from "./lib/authSecurity";
import { captchaOptions } from "./lib/authCaptcha";

const session = {user:{id:"qa",email_confirmed_at:"verified"},access_token:"mock"};
const device = {id:"test", friendly_name:"SPARK device 1", status:"verified"};
function fakeAuth() {
  const auth = {
    onAuthStateChange:listener => {
      auth.emit = listener;
      return {data:{subscription:{unsubscribe:jest.fn()}}};
    },
    mfa:{
      getAuthenticatorAssuranceLevel:jest.fn().mockResolvedValue({data:{currentLevel:"aal1",nextLevel:"aal2"}}),
      listFactors:jest.fn().mockResolvedValue({data:{totp:[device],all:[device]}}),
      challengeAndVerify:jest.fn().mockResolvedValue({error:null}),
      enroll:jest.fn().mockResolvedValue({data:{id:"new",totp:{qr_code:"data:,qr",secret:"demo"}}}),
      unenroll:jest.fn().mockResolvedValue({error:null}),
    },
    refreshSession:jest.fn().mockResolvedValue({error:null}),
  };
  return auth;
}

test.each(["INITIAL_SESSION","SIGNED_IN","PASSWORD_RECOVERY"])("gates %s until the current session passes MFA",async event=>{
  const auth=fakeAuth(), accept=jest.fn(), gate=jest.fn();
  const stop=observeSession(auth,accept,gate);
  auth.emit(event,session);
  await waitFor(()=>expect(gate).toHaveBeenCalledWith({userId:"qa",factors:[device]}));
  expect(accept).not.toHaveBeenCalled();
  auth.mfa.getAuthenticatorAssuranceLevel.mockResolvedValue({data:{currentLevel:"aal2",nextLevel:"aal2"}});
  auth.emit("MFA_CHALLENGE_VERIFIED",session);
  await waitFor(()=>expect(accept).toHaveBeenCalledWith(event==="PASSWORD_RECOVERY"?event:"MFA_CHALLENGE_VERIFIED",session));
  stop();
});

test("no factor means normal access, and a failed factor check never grants access",async()=>{
  const auth=fakeAuth(), accept=jest.fn(), gate=jest.fn();
  auth.mfa.getAuthenticatorAssuranceLevel.mockResolvedValueOnce({data:{currentLevel:"aal1",nextLevel:"aal1"}})
    .mockResolvedValueOnce({error:new Error("offline")});
  const stop=observeSession(auth,accept,gate);
  auth.emit("INITIAL_SESSION",session);
  await waitFor(()=>expect(accept).toHaveBeenCalledTimes(1));
  auth.emit("TOKEN_REFRESHED",session);
  await waitFor(()=>expect(gate).toHaveBeenCalledWith({userId:"qa",unavailable:true}));
  expect(accept).toHaveBeenCalledTimes(1);
  stop();
});

test("delayed MFA result cannot reopen a signed out account", async()=>{
  const auth=fakeAuth(), accept=jest.fn(), gate=jest.fn();
  let resolve;
  auth.mfa.getAuthenticatorAssuranceLevel.mockImplementation(()=>new Promise(done=>{resolve=done;}));
  const stop=observeSession(auth,accept,gate);
  auth.emit("SIGNED_IN",session);
  await waitFor(()=>expect(resolve).toBeDefined());
  auth.emit("SIGNED_OUT",null);
  resolve({data:{currentLevel:"aal1",nextLevel:"aal1"}});
  await Promise.resolve();
  expect(accept.mock.calls).toEqual([["SIGNED_OUT",null]]);
  stop();
});

test("a student can choose a backup device and retry a bad code",async()=>{
  const auth=fakeAuth();
  auth.mfa.challengeAndVerify.mockResolvedValueOnce({error:{status:400}});
  render(<VerifySignIn auth={auth} challenge={{factors:[device,{id:"backup"}]}}/>);
  fireEvent.change(screen.getByRole("combobox"),{target:{value:"backup"}});
  const input=screen.getByLabelText(/6-digit/);
  fireEvent.change(input,{target:{value:"123456"}});
  fireEvent.click(screen.getByText("Continue"));
  await screen.findByRole("alert");
  expect(auth.mfa.challengeAndVerify).toHaveBeenCalledWith({factorId:"backup",code:"123456"});
  expect(input).toHaveValue("");
});

test("verify before adding and removing an authenticator", async()=>{
  HTMLDialogElement.prototype.showModal=jest.fn();
  HTMLDialogElement.prototype.close=jest.fn();
  const auth=fakeAuth();
  auth.mfa.listFactors.mockResolvedValueOnce({data:{totp:[]}});
  render(<ProfileSecurity auth={auth}/>);
  expect(auth.mfa.listFactors).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button",{name:/Two-factor authentication/}));
  fireEvent.click(await screen.findByText("Set up authenticator"));
  const verify=await screen.findByText("Verify and enable");
  expect(verify).toBeDisabled();
  fireEvent.change(screen.getByLabelText(/6-digit/),{target:{value:"123456"}});
  fireEvent.click(verify);
  fireEvent.click(await screen.findByText("Remove"));
  expect(auth.mfa.unenroll).not.toHaveBeenCalled();
  fireEvent.change(screen.getByLabelText(/6-digit/),{target:{value:"654321"}});
  fireEvent.click(screen.getByText("Verify and remove"));
  await screen.findByText("Device removed.");
  expect(auth.mfa.challengeAndVerify).toHaveBeenCalledTimes(2);
  expect(auth.mfa.unenroll).toHaveBeenCalledWith({factorId:device.id});
  expect(auth.refreshSession).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByText("Close"));
  expect(document.querySelector("dialog")).toBeNull();
  expect(screen.getByRole("button",{name:/Two-factor authentication/})).toHaveAttribute("aria-haspopup","dialog");
});

test("password rules and cooldowns",()=>{
  expect(validatePassword("Abc1234!")).toMatch(/12/);
  expect(validatePassword("Abcd12345678")).toMatch(/symbol/);
  expect(validatePassword("Abcd1234567!")).toBeNull();
  expect(validatePassword("Abcd1234567!"+"🙂".repeat(20))).toMatch(/72 bytes/);
  sessionStorage.clear();
  for(let i=0;i<3;i++) recordAttempt("login",{status:400});
  expect(()=>checkCooldown("login")).toThrow(/wait/);
  recordAttempt("login",null);
  checkCooldown("login");
  recordAttempt("email",null);
  expect(()=>checkCooldown("email")).toThrow(/wait/);
});

test("Turnstile is dormant without a site key and gets a fresh token on each configured request",async()=>{
  const original=process.env.REACT_APP_TURNSTILE_SITE_KEY;
  try {
    delete process.env.REACT_APP_TURNSTILE_SITE_KEY;
    expect(await captchaOptions()).toEqual({});
    process.env.REACT_APP_TURNSTILE_SITE_KEY="mock-public-key";
    let count=0;
    window.turnstile={render:(_,options)=>{options.callback(String(++count));return count;},remove:jest.fn()};
    HTMLDialogElement.prototype.showModal=jest.fn();
    expect(await captchaOptions()).toEqual({captchaToken:"1"});
    expect(await captchaOptions()).toEqual({captchaToken:"2"});
    expect(window.turnstile.remove).toHaveBeenCalledTimes(2);
    expect(document.querySelector("dialog")).toBeNull();
  } finally {
    delete window.turnstile;
    if(original===undefined) delete process.env.REACT_APP_TURNSTILE_SITE_KEY;
    else process.env.REACT_APP_TURNSTILE_SITE_KEY=original;
  }
});
