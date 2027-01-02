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
      enroll:jest.fn().mockResolvedValue({data:{id:device.id,totp:{qr_code:"data:,qr",secret:"demo"}}}),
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

async function firstSetup() {
  HTMLDialogElement.prototype.showModal=function(){this.setAttribute("open","");};
  HTMLDialogElement.prototype.close=function(){this.removeAttribute("open");};
  const auth=fakeAuth();
  const backup={id:"backup",friendly_name:"SPARK device 2",status:"verified"};
  const codes=Array.from({length:10},(_,i)=>"demo-code-"+i);
  const security=jest.fn(async action=>action==="issue"?{codes}:{count:10,history:[]});
  auth.mfa.listFactors.mockResolvedValueOnce({data:{totp:[],all:[]}})
    .mockResolvedValueOnce({data:{totp:[device],all:[device]}})
    .mockResolvedValue({data:{totp:[device,backup],all:[device,backup]}});
  auth.mfa.enroll.mockImplementation(async ({friendlyName})=>({data:{
    id:friendlyName===device.friendly_name?device.id:backup.id,totp:{qr_code:"data:,qr",secret:"demo"}
  }}));
  render(<ProfileSecurity auth={auth} security={security}/>);
  fireEvent.click(screen.getByRole("button",{name:/Two-factor authentication/}));
  fireEvent.click(await screen.findByText("Set up authenticator"));
  await screen.findByText(/save recovery codes and add a backup device/);
  fireEvent.change(screen.getByLabelText(/6-digit/),{target:{value:"123456"}});
  fireEvent.click(screen.getByText("Verify and enable"));
  const done=await screen.findByText("I’ve saved my codes");
  expect(screen.queryByText("Add a backup device")).toBeNull();
  const dialog=screen.getByRole("dialog");
  dialog.scrollTop=450;
  fireEvent.click(done);
  await screen.findByText("Add a backup authenticator");
  expect(dialog.scrollTop).toBe(0);
  expect(screen.getByRole("heading",{name:"Two-factor authentication"})).toHaveFocus();
  expect(screen.queryByText("demo-code-0")).toBeNull();
  return {auth,security,backup};
}

test("first setup offers a second device without rotating the saved recovery codes",async()=>{
  const {auth,security,backup}=await firstSetup();
  fireEvent.click(screen.getByText("Add a backup device"));
  await screen.findByText("Connect your backup device");
  expect(auth.mfa.enroll).toHaveBeenLastCalledWith(expect.objectContaining({friendlyName:backup.friendly_name}));
  expect(screen.getByLabelText(/6-digit/)).toHaveValue("");
  fireEvent.change(screen.getByLabelText(/6-digit/),{target:{value:"654321"}});
  fireEvent.click(screen.getByText("Verify backup device"));
  await screen.findByText(/Backup device added/);
  expect(auth.mfa.challengeAndVerify).toHaveBeenLastCalledWith({factorId:backup.id,code:"654321"});
  expect(security.mock.calls.filter(([action])=>action==="issue")).toHaveLength(1);
  expect(screen.getAllByText("Remove")).toHaveLength(2);
  expect(screen.queryByText("Add a backup device")).toBeNull();
});

test("finishing now leaves the backup option in the profile without creating a new device",async()=>{
  const {auth}=await firstSetup();
  fireEvent.click(screen.getByText("Finish for now"));
  expect(screen.queryByRole("dialog")).toBeNull();
  auth.mfa.listFactors.mockResolvedValue({data:{totp:[device],all:[device]}});
  fireEvent.click(screen.getByRole("button",{name:/Two-factor authentication/}));
  await screen.findByText("Add a backup device");
  expect(screen.queryByText("Finish for now")).toBeNull();
  expect(auth.mfa.enroll).toHaveBeenCalledTimes(1);
  expect(auth.mfa.unenroll).not.toHaveBeenCalled();
});

test("cancelling a backup removes only the unverified device",async()=>{
  const {auth,backup}=await firstSetup();
  fireEvent.click(screen.getByText("Add a backup device"));
  await screen.findByText("Connect your backup device");
  auth.mfa.listFactors.mockResolvedValueOnce({data:{totp:[device],all:[device,{...backup,status:"unverified"}]}});
  fireEvent.click(screen.getByText("Cancel"));
  await waitFor(()=>expect(screen.queryByRole("dialog")).toBeNull());
  expect(auth.mfa.unenroll.mock.calls).toEqual([[{factorId:backup.id}]]);
});

test("one verified authenticator offers direct backup setup from the profile",async()=>{
  const auth=fakeAuth();
  const primary={...device,factor_type:"totp"};
  auth.mfa.enroll.mockResolvedValue({data:{id:"backup",totp:{qr_code:"data:,qr",secret:"demo"}}});
  render(<React.StrictMode><ProfileSecurity auth={auth} user={{factors:[primary,
    {...primary,id:"other",status:"unverified"}]}}/></React.StrictMode>);
  expect(auth.mfa.enroll).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button",{name:"Add a backup device"}));
  await screen.findByText("Connect your backup device");
  expect(auth.mfa.enroll).toHaveBeenCalledTimes(1);
  expect(auth.mfa.enroll).toHaveBeenCalledWith(expect.objectContaining({friendlyName:"SPARK device 2"}));
});

test.each([0,2])("profile shortcut rechecks stale device count before enrolling (%s devices)",async count=>{
  const auth=fakeAuth();
  const primary={...device,factor_type:"totp"};
  const current=[primary,{...primary,id:"second",friendly_name:"Second"}].slice(0,count);
  auth.mfa.listFactors.mockResolvedValue({data:{totp:current,all:current}});
  const {rerender}=render(<ProfileSecurity auth={auth} user={{factors:current}}/>);
  expect(screen.queryByText("Add a backup device")).toBeNull();
  rerender(<ProfileSecurity auth={auth} user={{factors:[primary]}}/>);
  fireEvent.click(screen.getByText("Add a backup device"));
  await screen.findByText(count?"Second":"Set up authenticator");
  expect(auth.mfa.enroll).not.toHaveBeenCalled();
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
