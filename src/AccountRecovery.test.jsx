import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { LostAuthenticator, SupportInbox, securityRequest } from "./AccountRecovery";

test.each([{data:null,error:new Error("provider")},{data:{}},{data:{saved:false}}])("contact fails closed without a delivery receipt",async result=>{
  const client={functions:{invoke:jest.fn().mockResolvedValue(result)}};
  await expect(securityRequest(client,"contact",{message:"hello"})).rejects.toThrow(/confirm delivery/);
});

test("a pending support request leaves MFA on",async()=>{
  const security=jest.fn().mockResolvedValue({saved:true}),cancel=jest.fn();
  render(<LostAuthenticator {...{security,cancel}}/>);
  fireEvent.click(screen.getByText("Lost your authenticator?"));
  fireEvent.click(screen.getByText("Request account recovery"));
  expect(await screen.findByRole("status")).toHaveTextContent("48 hours");
  expect(security).toHaveBeenCalledWith("request",{});
  expect(cancel).not.toHaveBeenCalled();
  expect(screen.queryByText("Account recovered")).toBeNull();
});

test("a rejected code can be retried, and successful recovery requires a fresh login",async()=>{
  const security=jest.fn().mockRejectedValueOnce(new Error("Try again")).mockResolvedValueOnce({saved:true});
  const cancel=jest.fn();
  render(<LostAuthenticator {...{security,cancel}}/>);
  fireEvent.click(screen.getByText("Lost your authenticator?"));
  const submit=screen.getByText("Reset with recovery code");
  expect(submit).toBeDisabled();
  fireEvent.change(screen.getByLabelText("Recovery code"),{target:{value:"0123-".repeat(7)+"0123"}});
  fireEvent.click(submit);
  expect(await screen.findByRole("alert")).toHaveTextContent("Try again");
  expect(cancel).not.toHaveBeenCalled();
  fireEvent.click(submit);
  fireEvent.click(await screen.findByText("Return to sign-in"));
  expect(cancel).toHaveBeenCalledTimes(1);
});

test("admin review requires both a note and a separate identity check, and asks for confirmation",async()=>{
  const item={id:"ticket",email:"qa@example.invalid",requested_at:new Date().toISOString()};
  const security=jest.fn().mockResolvedValue({requests:[item],messages:[],history:[]});
  const confirm=jest.spyOn(window,"confirm").mockReturnValueOnce(false).mockReturnValueOnce(true);
  try {
    render(<SupportInbox security={security}/>);
    fireEvent.click(screen.getByText("Open inbox"));
    const approve=await screen.findByText("Approve reset");
    expect(approve).toBeDisabled();
    fireEvent.change(screen.getByRole("textbox"),{target:{value:"Verified with the school"}});
    expect(approve).toBeDisabled();
    expect(screen.getByText("Decline")).toBeEnabled();
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(approve);
    expect(security).toHaveBeenCalledTimes(1);
    fireEvent.click(approve);
    await waitFor(()=>expect(security).toHaveBeenCalledWith("approve",{id:"ticket",note:"Verified with the school",verified:true}));
    await screen.findByText("Authenticator reset approved.");
  } finally {confirm.mockRestore();}
});

test("an inbox message never offers a reset",async()=>{
  const security=jest.fn().mockResolvedValue({requests:[],messages:[{id:"msg",topic:"Help",name:"QA",
    email:"test@example.invalid",message:"<b>Locked out</b>",created_at:new Date().toISOString()}],history:[]});
  render(<SupportInbox security={security}/>);
  fireEvent.click(screen.getByText("Open inbox"));
  await screen.findByText("<b>Locked out</b>");
  expect(screen.queryByText("Approve reset")).toBeNull();
  fireEvent.click(screen.getByText("Mark resolved"));
  await screen.findByText("Message resolved.");
  expect(security).toHaveBeenCalledWith("resolve",{id:"msg"});
});
