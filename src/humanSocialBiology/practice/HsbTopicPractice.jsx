import React, { useMemo, useState } from "react";
import { buildSparkHash } from "../../routing/sparkRoutingV270";
import { recordSubjectActivity } from "../../subjects/subjectProgress";
import { HSB_ID } from "../data/hsbCourse";

function questionsFor(topic) {
  const lesson = topic?.metadata?.lesson || {};
  const checks = Array.isArray(lesson.checks) ? lesson.checks : [];
  const questions = checks
    .filter(check => check?.prompt && check?.answer)
    .map((check, index) => ({ id:`check-${index + 1}`, prompt:check.prompt, answer:check.answer }));
  if (questions.length) return questions;
  return (Array.isArray(lesson.flashcards) ? lesson.flashcards : [])
    .filter(card => card?.front && card?.back)
    .slice(0, 5)
    .map((card, index) => ({ id:`card-${index + 1}`, prompt:card.front, answer:card.back }));
}

export default function HsbTopicPractice({ topic, userId, supabase }) {
  const questions = useMemo(() => questionsFor(topic), [topic]);
  const [revealed, setRevealed] = useState(new Set());
  const [ratings, setRatings] = useState({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const studyUrl = buildSparkHash(`/study/${HSB_ID}`, { section:topic?.sectionId, topic:topic?.id });
  const complete = questions.length > 0 && questions.every(question => Object.hasOwn(ratings, question.id));

  const reveal = id => setRevealed(current => new Set(current).add(id));
  const rate = (id, knewIt) => setRatings(current => ({ ...current, [id]:knewIt }));

  const finish = async () => {
    if (!complete || saving || saved) return;
    setSaving(true);
    setError("");
    try {
      const result = await recordSubjectActivity({
        supabase,
        activity:{
          subjectId:HSB_ID,
          activityKey:`topic-practice:${topic.id}:${Date.now()}`,
          activityType:"other",
          sectionId:topic.sectionId,
          topicId:topic.id,
          title:`Quick practice: ${topic.title}`,
          completed:true,
          metadata:{
            source:"hsb-topic-practice",
            scoring_mode:"learner-self-assessment",
            topic_title:topic.title,
            self_assessment:ratings,
          },
        },
      });
      if (result?.error) throw result.error;
      setSaved(true);
    } catch {
      setError("Your answers are here, but SPARK couldn’t save this practice yet. Try saving again.");
    } finally {
      setSaving(false);
    }
  };

  return <section className="hsb-topic-practice" aria-labelledby="hsb-topic-practice-title">
    <header>
      <h1 id="hsb-topic-practice-title">Quick practice: {topic.title}</h1>
      <p>Try each prompt from memory, then check the explanation and mark how it went.</p>
      <p className="hsb-topic-practice-note">Use your ratings to decide what to review. They are saved for your own reflection and are not used as exam marks.</p>
      <a className="hsb-topic-study-link" href={studyUrl}>Study {topic.title}</a>
    </header>

    {questions.map((question, index) => <article className="hsb-topic-practice-question" key={question.id}>
      <span className="hsb-topic-practice-number">Prompt {index + 1} of {questions.length}</span>
      <h2>{question.prompt}</h2>
      {!revealed.has(question.id) ? <button type="button" className="oa-primary" onClick={() => reveal(question.id)}>Show answer</button> : <>
        <div className="hsb-topic-practice-answer"><strong>Answer</strong><p>{question.answer}</p></div>
        <fieldset>
          <legend>How did you do?</legend>
          <button type="button" className={ratings[question.id] === true ? "selected" : ""} aria-pressed={ratings[question.id] === true} onClick={() => rate(question.id, true)}>I knew it</button>
          <button type="button" className={ratings[question.id] === false ? "selected" : ""} aria-pressed={ratings[question.id] === false} onClick={() => rate(question.id, false)}>I need to review this</button>
        </fieldset>
      </>}
    </article>)}

    {complete && <div className="hsb-topic-practice-finish">
      <p>{saved ? "Your self-check is saved." : `You marked ${Object.values(ratings).filter(Boolean).length} of ${questions.length} prompts as known.`}</p>
      <button type="button" className="oa-primary" onClick={finish} disabled={saving || saved}>{saving ? "Saving…" : saved ? "Saved" : "Save practice"}</button>
      {error && <p role="alert">{error}</p>}
    </div>}
  </section>;
}
