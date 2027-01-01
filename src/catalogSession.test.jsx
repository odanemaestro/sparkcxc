import React from "react";
import { act, render, screen, waitFor } from "@testing-library/react";
import App from "./App";
import { supabase } from "./lib/supabaseClient";

jest.mock("./physics/mechanics/physicsFeatureGate.mjs", () => ({physicsSectionAEnabled: () => true}));
jest.mock("./lib/supabaseClient", () => ({
  getRememberMePreference: () => false,
  supabase: {
    rpc: jest.fn(), from: jest.fn(),
    auth: {
      onAuthStateChange: jest.fn(),
      mfa: { getAuthenticatorAssuranceLevel: jest.fn(), listFactors: jest.fn() },
    },
  },
}));

const session = { user: { id:"catalog-qa", email_confirmed_at:"confirmed" }, access_token:"test" };
let emit;

beforeEach(() => {
  window.history.replaceState(null, "", "#/login");
  window.scrollTo = jest.fn();
  sessionStorage.clear();
  localStorage.clear();
  supabase.auth.onAuthStateChange.mockImplementation(listener => {
    emit = listener;
    return { data: { subscription: { unsubscribe: jest.fn() } } };
  });
  supabase.auth.mfa.listFactors.mockResolvedValue({ data: { totp:[{id:"authenticator"}] } });
  supabase.rpc.mockImplementation(name => {
    // Keep account-specific dashboard work out of this app-shell test.
    if (name === "spark_google_pending_account_status") return new Promise(() => {});
    return Promise.resolve({data:[], error:null});
  });
  supabase.from.mockImplementation(() => {
    const query = Promise.resolve({count:1, data:[], error:null});
    query.select = query.eq = () => query;
    return query;
  });
});

function expectPublicReads(count) {
  expect(supabase.rpc.mock.calls.filter(([name]) => name === "spark_get_subject_catalog")).toHaveLength(count);
  for (const table of ["topics", "questions", "tutors"]) {
    expect(supabase.from.mock.calls.filter(([name]) => name === table)).toHaveLength(count);
  }
}

test("refresh during MFA defers the catalogue and homepage counts until verification", async () => {
  supabase.auth.mfa.getAuthenticatorAssuranceLevel
    .mockResolvedValueOnce({data:{currentLevel:"aal1",nextLevel:"aal2"}})
    .mockResolvedValue({data:{currentLevel:"aal2",nextLevel:"aal2"}});
  render(<App />);
  expectPublicReads(0);
  act(() => emit("INITIAL_SESSION", session));
  await screen.findByRole("heading", {name:"Verify your sign-in"});
  expectPublicReads(0);

  act(() => emit("MFA_CHALLENGE_VERIFIED", {...session, access_token:"verified"}));
  await waitFor(() => expectPublicReads(1));
  expect(screen.queryByRole("heading", {name:"Verify your sign-in"})).toBeNull();
});

test.each([["signed out", null], ["no second factor", session]])("loads the catalogue normally when %s", async (_, restored) => {
  supabase.auth.mfa.getAuthenticatorAssuranceLevel.mockResolvedValue({data:{currentLevel:"aal1",nextLevel:"aal1"}});
  render(<App />);
  act(() => emit("INITIAL_SESSION", restored));
  await waitFor(() => expectPublicReads(1));
});
