import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import BackArrowIcon from "../ui/BackArrowIcon";
import ForwardArrowIcon from "../ui/ForwardArrowIcon";
import { rememberTour, shouldOfferTour, syncTourPreference } from "./tourPreference";
import "./dashboardTour.css";

function stepsFor(role, enrolled, flashcards) {
  if (role === "parent") return [
    ["family", "Welcome to SPARK", "Your family dashboard brings together lessons, practice results and tutor sessions for each child you connect."],
    ["children", "Follow each child’s progress", "Once your child approves your request, select their name here to see their subjects, recent activity and reports."],
    ["connect", "Connect with a family code", "Ask your child for the family code on their dashboard. Enter it here and send a request. They decide whether to approve it."],
  ];
  if (role === "tutor") return [
    ["overview", "Welcome to SPARK", "Your overview shows upcoming sessions and gives you a quick look at your tutoring schedule."],
    ["students", "Find your students", "Use My students to see the learners you work with and check their session history."],
    ["profile", "Keep your profile up to date", "Edit your subjects, hourly rate and availability here so students know when they can book you."],
    ["sessions", "Manage your sessions", "Open My sessions to respond to booking requests and see what’s coming up on your calendar."],
  ];
  return [
    ["overview", "Welcome to SPARK", "This is your dashboard. As you study, you’ll see what to work on next. Here’s where to start."],
    ["subjects", "Choose your subjects", "Open My subjects and select Enroll beside each CSEC course you’re taking. You can change your choices here anytime."],
    ["study", "Work through a lesson", "In Study, choose a subject and a topic. Follow the lesson, then use the examples to check your understanding."],
    ["practice", "Try an exam paper", "Open Practice from the main menu. Choose a subject and a paper to work through questions under exam conditions."],
    ...(flashcards ? [["flashcards", "Review with flashcards", "Choose a subject and try to recall the answer before you flip each card."]] : []),
    ["progress", "See what to revise", enrolled
      ? "Check Progress for completed lessons and practice results. Use them to decide which topic to study next."
      : "Progress shows your completed lessons and practice results. Choose your first subject to get started."],
  ];
}

function tourTarget(name) {
  const target = document.querySelector('[data-tour="' + name + '"]');
  if (name === "practice" && !target?.getClientRects().length) {
    return document.querySelector(".spark-menu-button");
  }
  return target;
}

// Place the guide beside a desktop rail, or below/above a horizontal tab.
// If zoom leaves too little space for both, keep the entire guide usable.
function positionGuide(panel, ring, target) {
  const width = window.innerWidth, height = window.innerHeight;
  const gap = 18, edge = 14;
  const w = panel.offsetWidth, h = panel.offsetHeight;
  const rect = target?.getBoundingClientRect();
  let left = (width - w) / 2, top = (height - h) / 2;
  let side = "";
  if (rect?.width && rect.height && rect.bottom > 0 && rect.right > 0 && rect.left < width && rect.top < height) {
    const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
    if (rect.left < width / 3 && rect.right + w + gap + edge <= width && rect.top > 65) {
      left = rect.right + gap;
      top = y - h / 2;
      side = "right";
    } else if (rect.bottom + gap + h + edge <= height) {
      left = x - w / 2;
      top = rect.bottom + gap;
      side = "below";
    } else if (rect.top - gap - h >= edge) {
      left = x - w / 2;
      top = rect.top - gap - h;
      side = "above";
    }
    if (side) {
      Object.assign(ring.style, {
        left: rect.left - 4 + "px", top: rect.top - 4 + "px",
        width: rect.width + 8 + "px", height: rect.height + 8 + "px",
      });
    }
  }
  ring.hidden = !side;
  panel.parentElement.classList.toggle("has-target", Boolean(side));
  panel.style.left = Math.max(edge, Math.min(left, width - edge - w)) + "px";
  panel.style.top = Math.max(edge, Math.min(top, height - edge - h)) + "px";
}

function TourDialog({ steps, action, onClose, onFinish }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef(null), panel = useRef(null), ring = useRef(null), next = useRef(null);
  const titleId = useId(), bodyId = useId();
  const [targetName, title, text] = steps[index];
  const last = index === steps.length - 1;
  useLayoutEffect(() => {
    const element = dialog.current;
    const overflow = document.documentElement.style.overflow;
    const rail = document.querySelector(".dash-sidebar");
    const scrollLeft = rail?.scrollLeft;
    const scrollY = window.scrollY;
    if (element.showModal) element.showModal();
    else element.setAttribute("open", "");
    document.documentElement.style.overflow = "hidden";
    next.current.focus({ preventScroll:true });
    return () => {
      document.documentElement.style.overflow = overflow;
      element.close?.();
      if (rail) rail.scrollLeft = scrollLeft;
      if (window.scrollY !== scrollY) window.scrollTo({ top:scrollY, behavior:"instant" });
    };
  }, []);

  useLayoutEffect(() => {
    const position = () => {
      if (panel.current && ring.current) positionGuide(panel.current, ring.current, tourTarget(targetName));
    };
    const reveal = () => {
      const anchor = tourTarget(targetName);
      anchor?.scrollIntoView?.({ behavior:"instant", block:"nearest", inline:"center" });
      position();
    };
    reveal();
    panel.current.scrollTop = 0;
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(position) : null;
    observer?.observe(panel.current);
    const target = tourTarget(targetName);
    if (target) observer?.observe(target);
    window.addEventListener("resize", reveal);
    window.addEventListener("scroll", position, true);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", reveal);
      window.removeEventListener("scroll", position, true);
    };
  }, [targetName]);

  function handleKey(event) {
    if (event.key === "Escape") { event.preventDefault(); onClose(); }
    if (event.key === "Tab") {
      const buttons = panel.current.querySelectorAll("button");
      const first = buttons[0], end = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); end.focus(); }
      if (!event.shiftKey && document.activeElement === end) { event.preventDefault(); first.focus(); }
    }
  }

  return createPortal(
    <dialog ref={dialog} className="spark-tour" aria-modal="true" aria-labelledby={titleId} aria-describedby={bodyId}
      onCancel={event => { event.preventDefault(); onClose(); }} onKeyDown={handleKey}>
      <div ref={ring} className="spark-tour-ring" aria-hidden="true" />
      <div className="spark-tour-panel" ref={panel}>
        <div className="spark-tour-copy" aria-live="polite" aria-atomic="true">
          <div className="spark-tour-counter">
            <span className="spark-tour-track" aria-hidden="true">
              {steps.map(([id], i) => <i key={id} className={i <= index ? "filled" : ""} />)}
            </span>
            Step {index + 1} of {steps.length}
          </div>
          <h2 id={titleId}>{title}</h2>
          <p id={bodyId}>{text}</p>
        </div>
        <div className="spark-tour-actions">
          <button type="button" className="spark-tour-dismiss" onClick={onClose}>{last ? "Close" : "Skip tour"}</button>
          {index > 0 && <button type="button" className="spark-tour-previous" onClick={() => {
            if (index === 1) next.current.focus();
            setIndex(index - 1);
          }}><BackArrowIcon size={17}/>Back</button>}
          <button type="button" ref={next} className="spark-tour-next" onClick={() => last ? onFinish() : setIndex(index + 1)}>
            {last ? action : "Next"}<ForwardArrowIcon size={17}/>
          </button>
        </div>
      </div>
    </dialog>, document.body
  );
}

export default function DashboardTour({ user, auth, role, enrolled, flashcards, allowAuto = true, onFinish }) {
  const trigger = useRef(null);
  const [steps, setSteps] = useState(null);
  const action = role === "parent" ? "Connect a child" : role === "tutor" ? "My sessions" : enrolled ? "Open Study" : "My subjects";
  useEffect(() => {
    if (!user?.id) return;
    if (!shouldOfferTour(user)) {
      syncTourPreference(user, auth);
      return;
    }
    if (!allowAuto || new URLSearchParams(window.location.search).has("spark_notification")) return;
    if (!/^#\/dashboard(?:\/overview)?\/?$/.test(window.location.hash)) return;
    setSteps(stepsFor(role, enrolled, flashcards));
    rememberTour(user, auth);
  }, [user, auth, role, enrolled, flashcards, allowAuto]);

  function close(finish = false) {
    // Release the modal's focus and restore the dashboard scroll before moving
    // to a new section or focusing the parent's family code field.
    flushSync(() => setSteps(null));
    if (finish) onFinish();
    else trigger.current?.focus({ preventScroll:true });
  }

  return <>
    <button type="button" className="spark-tour-trigger" ref={trigger} aria-haspopup="dialog" onClick={() => {
      setSteps(stepsFor(role, enrolled, flashcards));
      rememberTour(user, auth);
    }}>
      <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9.5"/><path d="m16.5 7.5-3 6-6 3 3-6z"/>
      </svg>
      Take a tour
    </button>
    {steps && <TourDialog steps={steps} action={action} onClose={() => close()} onFinish={() => close(true)}/>}
  </>;
}
