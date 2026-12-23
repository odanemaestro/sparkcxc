import React, { StrictMode } from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import DashboardTour from "./DashboardTour";
import { NEW_ACCOUNT_TOUR, queueGoogleTour, shouldOfferTour, syncTourPreference } from "./tourPreference";

const account = (id, user_metadata = NEW_ACCOUNT_TOUR) => ({ id, user_metadata });
function authFor(user) {
  return {
    getSession: jest.fn().mockResolvedValue({ data: { session: { user } } }),
    updateUser: jest.fn().mockResolvedValue({ error: null }),
  };
}
const dialog = () => screen.getByRole("dialog");
const button = name => within(dialog()).getByRole("button", { name });
const click = name => fireEvent.click(button(name));

beforeEach(() => {
  window.history.replaceState(null, "", "/#/dashboard");
  localStorage.clear();
});
afterEach(() => jest.restoreAllMocks());

test("a new student sees one tour including available tools, can go back, skip and replay by keyboard", async () => {
  const user = account("student");
  const auth = authFor(user);
  const view = <StrictMode><DashboardTour role="student" user={user} auth={auth} flashcards enrolled /></StrictMode>;
  const { unmount } = render(view);
  expect(dialog()).toHaveAccessibleName("Welcome to SPARK");
  expect(dialog()).toHaveTextContent("Step 1 of 6");
  expect(button("Next")).toHaveFocus();
  fireEvent.keyDown(button("Next"), { key:"Tab" });
  expect(button("Skip tour")).toHaveFocus();
  fireEvent.keyDown(button("Skip tour"), { key:"Tab", shiftKey:true });
  expect(button("Next")).toHaveFocus();
  click("Next");
  expect(dialog()).toHaveAccessibleName("Choose your subjects");
  click("Back");
  expect(button("Next")).toHaveFocus();
  for (let i = 0; i < 4; i++) click("Next");
  expect(dialog()).toHaveAccessibleName("Review with flashcards");
  click("Skip tour");
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.getByRole("button", { name:"Take a tour" })).toHaveFocus();
  expect(document.documentElement.style.overflow).toBe("");
  await waitFor(() => expect(auth.updateUser).toHaveBeenCalledWith({ data:{ spark_tour_v1:"seen" } }));
  unmount();
  render(view);
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name:"Take a tour" }));
  fireEvent.keyDown(dialog(), { key:"Escape" });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(auth.updateUser).toHaveBeenCalledTimes(1);
});

test.each([
  ["student", false, 5, "My subjects"],
  ["student", true, 5, "Open Study"],
  ["parent", false, 3, "Connect a child"],
  ["tutor", false, 4, "My sessions"],
])("%s gets a working %s enrollment path with %i steps", (role, enrolled, count, action) => {
  const onFinish = jest.fn(() => expect(screen.queryByRole("dialog")).toBeNull());
  render(<DashboardTour role={role} user={account(action)} enrolled={enrolled} onFinish={onFinish}/>);
  for (let i = 1; i < count; i++) click("Next");
  expect(dialog()).toHaveTextContent("Step " + count + " of " + count);
  click(action);
  expect(onFinish).toHaveBeenCalledTimes(1);
});

test("existing and previously toured accounts stay undisturbed and can start the tour manually", () => {
  const { rerender } = render(<DashboardTour role="student" user={account("legacy", {})}/>);
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name:"Take a tour" }));
  click("Skip tour");
  const seen = account("returning", { spark_tour_v1:"seen" });
  queueGoogleTour(seen);
  rerender(<DashboardTour role="student" user={seen}/>);
  expect(screen.queryByRole("dialog")).toBeNull();
  rerender(<DashboardTour role="student" user={account("on-shared-device")}/>);
  expect(dialog()).toBeVisible();
});

test.each(["/#/dashboard/subjects?subject=biology", "/#/practice/biology", "/#/study/biology", "/?spark_notification=1#/dashboard"])(
  "direct route %s defers the tour until a normal dashboard visit", url => {
    const user = account(url);
    window.history.replaceState(null, "", url);
    const { unmount } = render(<DashboardTour user={user} role="student"/>);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(shouldOfferTour(user)).toBe(true);
    unmount();
    window.history.replaceState(null, "", "/#/dashboard/overview");
    render(<DashboardTour user={user} role="student"/>);
    expect(dialog()).toBeVisible();
  }
);

test("a new Google account can finish setup with storage blocked, without changing a different session", async () => {
  jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw Error("blocked"); });
  jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw Error("blocked"); });
  const user = account("google", {});
  queueGoogleTour(user);
  const auth = authFor(account("different"));
  const { rerender } = render(<DashboardTour user={user} auth={auth} role="student" allowAuto={false}/>);
  expect(screen.queryByRole("dialog")).toBeNull();
  rerender(<DashboardTour user={user} auth={auth} role="student"/>);
  click("Skip tour");
  await waitFor(() => expect(auth.getSession).toHaveBeenCalledTimes(1));
  expect(auth.updateUser).not.toHaveBeenCalled();
  queueGoogleTour(user);
  expect(shouldOfferTour(user)).toBe(false);
  const restored = authFor(user);
  await syncTourPreference(user, restored);
  expect(restored.updateUser).toHaveBeenCalledTimes(1);
});
