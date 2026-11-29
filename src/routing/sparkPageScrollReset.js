export function resetSparkPageScroll() {
  const position = { top: 0, left: 0, behavior: "auto" };
  window.scrollTo(position);
  document.querySelectorAll(".app-scroll-panel").forEach(panel => {
    if (typeof panel.scrollTo === "function") panel.scrollTo(position);
    else panel.scrollTop = 0;
  });
}

export function attachSparkPageScrollReset() {
  const reset = () => resetSparkPageScroll();
  reset();
  ["popstate", "hashchange", "spark:routechange"].forEach(eventName => {
    window.addEventListener(eventName, reset);
  });
  return () => {
    ["popstate", "hashchange", "spark:routechange"].forEach(eventName => {
      window.removeEventListener(eventName, reset);
    });
  };
}
