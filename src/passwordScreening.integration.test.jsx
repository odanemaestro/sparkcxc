import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { AuthView } from "./App";
import { supabase } from "./lib/supabaseClient";
import { requireUncompromisedPassword } from "./lib/passwordScreening";

jest.mock("./physics/mechanics/physicsFeatureGate.mjs", () => ({physicsSectionAEnabled: () => true}));
jest.mock("./lib/passwordScreening", () => ({ requireUncompromisedPassword: jest.fn() }));
jest.mock("./lib/supabaseClient", () => ({
  getRememberMePreference: () => false,
  setRememberMePreference: jest.fn(),
  supabase: {rpc:jest.fn(), auth:{
    signUp:jest.fn(), signInWithPassword:jest.fn(), updateUser:jest.fn(), signOut:jest.fn(),
    reauthenticate:jest.fn(), resetPasswordForEmail:jest.fn(), verifyOtp:jest.fn(),
  }},
}));

const password = "Example Student 93!";
const breach = "This password has appeared in a data breach.";
const type = (input, value) => fireEvent.change(input, {target:{value}});
const submit = () => fireEvent.keyDown(screen.getByLabelText("Password"), {key:"Enter"});

function signup(role, value = password) {
  render(<AuthView setView={jest.fn()} initialRole={role} />);
  type(screen.getByPlaceholderText("Shanice Williams"), "Example Student");
  type(screen.getByPlaceholderText("you@example.com"), "signup@example.invalid");
  type(screen.getByLabelText("Password"), value);
}

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  supabase.rpc.mockResolvedValue({data:false, error:null});
  supabase.auth.signUp.mockResolvedValue({data:{user:{id:"qa",identities:[{}]}}, error:null});
});

test.each(["student","parent","tutor"])("blocks leaked %s signup and allows a replacement", async role => {
  requireUncompromisedPassword.mockRejectedValueOnce(new Error(breach)).mockResolvedValueOnce();
  signup(role);
  expect(requireUncompromisedPassword).not.toHaveBeenCalled();
  submit();
  expect(await screen.findByRole("alert")).toHaveTextContent(breach);
  expect(supabase.auth.signUp).not.toHaveBeenCalled();
  type(screen.getByLabelText("Password"), password + "!");
  submit();
  await waitFor(() => expect(supabase.auth.signUp).toHaveBeenCalledTimes(1));
  expect(requireUncompromisedPassword.mock.calls).toEqual([[password],[password + "!"]]);
  expect(supabase.auth.signUp).toHaveBeenCalledWith(expect.objectContaining({password:password+"!"}));
});

test("invalid input is rejected before the external check", async () => {
  signup("student","short");
  submit();
  expect(await screen.findByRole("alert")).toHaveTextContent("at least 12 characters");
  expect(requireUncompromisedPassword).not.toHaveBeenCalled();
  expect(supabase.auth.signUp).not.toHaveBeenCalled();
});

test("recovery stays open during a lookup failure and blocks a leaked replacement", async () => {
  requireUncompromisedPassword.mockRejectedValueOnce(new Error("Please try again."))
    .mockRejectedValueOnce(new Error(breach)).mockResolvedValueOnce();
  supabase.auth.updateUser.mockResolvedValue({error:null});
  render(<AuthView recoveryMode setView={jest.fn()} />);
  const input=screen.getByLabelText("New password");
  const button=screen.getByRole("button",{name:"Update password"});
  type(input,password);
  fireEvent.click(button);
  expect(await screen.findByRole("alert")).toHaveTextContent("Please try again");
  expect(input).toHaveValue(password);
  fireEvent.click(button);
  expect(await screen.findByRole("alert")).toHaveTextContent(breach);
  expect(supabase.auth.updateUser).not.toHaveBeenCalled();
  expect(supabase.auth.signOut).not.toHaveBeenCalled();
  type(input,password + "!");
  fireEvent.click(button);
  await waitFor(() => expect(supabase.auth.signOut).toHaveBeenCalledTimes(1));
  expect(supabase.auth.updateUser).toHaveBeenCalledWith({password:password+"!"});
});

test("existing accounts can sign in without a breach service request", async () => {
  supabase.auth.signInWithPassword.mockResolvedValue({error:new Error("Test sign-in response")});
  render(<AuthView initialMode="login" setView={jest.fn()} />);
  type(screen.getByLabelText("Password"),password);
  submit();
  expect(await screen.findByRole("alert")).toHaveTextContent("Test sign-in response");
  expect(requireUncompromisedPassword).not.toHaveBeenCalled();
});

test("an older session needs the email nonce before changing a password", async () => {
  supabase.auth.updateUser.mockResolvedValueOnce({error:{code:"reauthentication_needed"}}).mockResolvedValueOnce({error:null});
  supabase.auth.reauthenticate.mockResolvedValue({error:null});
  render(<AuthView recoveryMode setView={jest.fn()} />);
  type(screen.getByLabelText("New password"), password);
  fireEvent.click(screen.getByText("Update password"));
  type(await screen.findByLabelText("Email security code"), "12345678");
  expect(supabase.auth.signOut).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("Update password"));
  await waitFor(()=>expect(supabase.auth.updateUser).toHaveBeenCalledWith({password,nonce:"12345678"}));
  expect(supabase.auth.reauthenticate).toHaveBeenCalledTimes(1);
});

test("accepts the project's eight-digit recovery code and limits repeated emails", async () => {
  supabase.auth.resetPasswordForEmail.mockResolvedValue({error:null});
  supabase.auth.verifyOtp.mockResolvedValue({error:null});
  render(<AuthView initialMode="forgot" setView={jest.fn()} />);
  type(screen.getByPlaceholderText("you@example.com"), "qa@example.invalid");
  fireEvent.click(screen.getByText("Send reset email"));
  const input=await screen.findByLabelText("Verification code");
  fireEvent.click(screen.getByRole("button",{name:/resend/i}));
  expect(await screen.findByRole("alert")).toHaveTextContent("wait");
  expect(supabase.auth.resetPasswordForEmail).toHaveBeenCalledTimes(1);
  type(input,"12345678");
  fireEvent.click(screen.getByText("Verify code"));
  await screen.findByLabelText("New password");
  expect(supabase.auth.verifyOtp).toHaveBeenCalledWith(expect.objectContaining({token:"12345678",type:"recovery"}));
});
