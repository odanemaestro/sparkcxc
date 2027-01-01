import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { LostAuthenticator, SupportInbox, securityRequest } from "./AccountRecovery";

test.each([{data:null,error:new Error("provider")},{data:{}},{data:{saved:false}}])("contact fails closed without a delivery receipt",async result=>{
  const client={functions:{invoke:jest.fn().mockResolvedValue(result)}};
  await expect(securityRequest(client,"contact",{message:"hello"})).rejects.toThrow(/confirm delivery/);
});

test("lost-device help explains the backup options without opening a support request",()=>{
  const security=jest.fn();
  render(<LostAuthenticator security={security} cancel={jest.fn()}/>);
  fireEvent.click(screen.getByText("Lost your authenticator?"));
  fireEvent.click(screen.getByText("Can’t find your codes?"));
  expect(screen.getByText(/SPARK-recovery-codes.txt/)).toBeInTheDocument();
  expect(screen.getByText(/SPARK staff can’t turn off/)).toBeInTheDocument();
  expect(screen.queryByText("Request account recovery")).toBeNull();
  expect(security).not.toHaveBeenCalled();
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

test("an inbox message never offers a reset",async()=>{
  const security=jest.fn().mockResolvedValue({requests:[{id:"old",email:"qa@example.invalid"}],messages:[{id:"msg",topic:"Help",name:"QA",
    email:"test@example.invalid",message:"<b>Locked out</b>",created_at:new Date().toISOString()}],history:[]});
  render(<SupportInbox security={security}/>);
  fireEvent.click(screen.getByText("Open inbox"));
  await screen.findByText("<b>Locked out</b>");
  expect(screen.queryByText("Approve reset")).toBeNull();
  expect(screen.queryByText("Recovery requests")).toBeNull();
  fireEvent.click(screen.getByText("Mark resolved"));
  await screen.findByText("Message resolved.");
  expect(security).toHaveBeenCalledWith("resolve",{id:"msg"});
});
