import { attachSparkPageScrollReset, resetSparkPageScroll } from "./sparkPageScrollReset";

test("resets the document and nested app panels to the top", () => {
  const panel = document.createElement("div");
  panel.className = "app-scroll-panel";
  panel.scrollTop = 120;
  document.body.appendChild(panel);
  const pageScroll = jest.spyOn(window, "scrollTo").mockImplementation(() => {});
  resetSparkPageScroll();
  expect(pageScroll).toHaveBeenCalledWith({ top: 0, left: 0, behavior: "auto" });
  expect(panel.scrollTop).toBe(0);
  panel.remove();
  pageScroll.mockRestore();
});

test("resets scrolling on first render, browser navigation and SPARK route changes", () => {
  const pageScroll = jest.spyOn(window, "scrollTo").mockImplementation(() => {});
  const detach = attachSparkPageScrollReset();
  expect(pageScroll).toHaveBeenCalledTimes(1);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.dispatchEvent(new Event("hashchange"));
  window.dispatchEvent(new Event("spark:routechange"));
  expect(pageScroll).toHaveBeenCalledTimes(4);
  detach();
  pageScroll.mockRestore();
});
