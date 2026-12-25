import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Headphones,
  ListChecks,
  RefreshCw,
  Sparkles,
  X,
} from "lucide-react";
import AudioPlayer from "./AudioPlayer.jsx";
import ScorePanel from "./ScorePanel.jsx";
import { itemClips, visualUrl } from "../../lib/audio.js";
import { getRecording, recordingKey } from "../../lib/audioStore.js";
import { AI_WRITING_TYPES, SPEAKING_TYPES, UNSCORED_TYPES, isAnswered } from "../../lib/grading.js";
import { TASK_INFO } from "../../data/mocks/manifest.js";
import { aiKey, formatDateTime } from "../../lib/mockStore.js";

const SECTION_NAMES = { speaking: "Speaking", writing: "Writing", reading: "Reading", listening: "Listening" };
const SECTION_ORDER = ["speaking", "writing", "reading", "listening"];

function statusInfo(result) {
  const { status, base, ai, item } = result;
  if (status === "unscored") return { tone: "neutral", label: "Unscored" };
  if (status === "correct") return { tone: "good", label: "Correct" };
  if (status === "partial") return { tone: "mid", label: `Partial · ${base.earned}/${base.max}` };
  if (status === "wrong") return { tone: "bad", label: `Incorrect · 0/${base.max}` };
  if (status === "unanswered") return { tone: "muted", label: "Not answered" };
  if (status === "ai-scored") {
    const score = ai?.score ?? 0;
    return { tone: score >= 70 ? "good" : score >= 50 ? "mid" : "bad", label: `AI ${score}/100` };
  }
  if (status === "awaiting-ai") return { tone: "pending", label: "Awaiting AI score" };
  return { tone: "muted", label: "—" };
}

function sectionBadge(result) {
  if (result.status === "unscored") return "Speaking";
  const list = [];
  for (const section of SECTION_ORDER) {
    const rows = result.sectionsFor ?? [];
    if (rows.includes(section)) list.push(SECTION_NAMES[section]);
  }
  return list.length ? list.join(" + ") : SECTION_NAMES[result.part] ?? "";
}

export function excerptFor(item) {
  switch (item.type) {
    case "describe-image":
      return item.visual?.title ?? "Describe the image";
    case "read-aloud":
    case "summarize-written-text":
    case "fib-dropdown":
    case "fib-drag-drop":
    case "fib-type-in":
    case "mcq-single":
    case "mcq-multiple":
    case "reorder-paragraph":
    case "highlight-correct-summary":
    case "select-missing-word":
    case "summarize-spoken-text":
    case "retell-lecture":
    case "summarize-group-discussion":
      return item.topic ?? item.sourceTitle ?? item.prompt ?? item.visual?.title ?? TASK_INFO[item.type]?.title ?? "";
    case "write-essay":
    case "respond-to-situation":
      return item.prompt ?? item.situation ?? "";
    case "highlight-incorrect-words":
      return (item.words ?? []).slice(0, 16).join(" ") + "…";
    case "answer-short":
      return item.audio?.[0]?.text ?? "";
    case "write-from-dictation":
    case "repeat-sentence":
      return item.audio?.[0]?.text ?? item.text ?? "";
    case "personal-intro":
      return "Warm-up introduction";
    default:
      return TASK_INFO[item.type]?.title ?? "";
  }
}

function RecordedAnswerAudio({ itemId, setId }) {
  const [url, setUrl] = useState(null);
  const [state, setState] = useState("loading");
  useEffect(() => {
    let active = true;
    let objectUrl = null;
    getRecording(recordingKey("mock", itemId, setId))
      .then((blob) => {
        if (!active) return;
        if (!blob) {
          setState("missing");
          return;
        }
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
        setState("ready");
      })
      .catch(() => {
        if (active) setState("missing");
      });
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [itemId, setId]);
  if (state === "loading") return <span className="recorded-audio is-loading mono">Loading your recording…</span>;
  if (state === "missing" || !url) return null;
  return <audio className="recorded-audio" controls src={url} preload="metadata" aria-label="Your recorded answer" />;
}

function UserAnswer({ item, value, setId }) {
  const empty = value === undefined || value === null || (Array.isArray(value) && value.length === 0);
  if (SPEAKING_TYPES.includes(item.type)) {
    if (!value?.recorded) return <p className="review-empty">No spoken answer was recorded.</p>;
    return (
      <div className="review-spoken">
        <p className="review-spoken__line">
          <Headphones size={15} /> Recorded answer
          {value.durationSec ? <span className="mono"> · {Number(value.durationSec).toFixed(1)}s</span> : null}
        </p>
        <RecordedAnswerAudio itemId={item.id} setId={setId} />
        <p className="review-empty">Use “Score with AI” below for a transcript and feedback.</p>
      </div>
    );
  }
  if (empty) return <p className="review-empty">Not answered.</p>;
  switch (item.type) {
    case "fib-dropdown": {
      const picks = Array.isArray(value) ? value : [];
      return (
        <ul className="review-picks">
          {item.blanks.map((b, i) => {
            const picked = picks[i];
            const ok = picked === b.answer;
            return (
              <li key={i} className={ok ? "is-good" : "is-bad"}>
                {ok ? <Check size={14} /> : <X size={14} />}
                <span>
                  <strong>[{i + 1}]</strong> {picked === undefined ? "— left blank" : b.options[picked]}
                </span>
              </li>
            );
          })}
        </ul>
      );
    }
    case "fib-drag-drop":
    case "fib-type-in": {
      const vals = Array.isArray(value) ? value : [];
      return (
        <ul className="review-picks">
          {item.answers.map((ans, i) => {
            const given = String(vals[i] ?? "").trim();
            const ok = given.toLowerCase() === String(ans).toLowerCase();
            return (
              <li key={i} className={ok ? "is-good" : "is-bad"}>
                {ok ? <Check size={14} /> : <X size={14} />}
                <span>
                  <strong>[{i + 1}]</strong> {given || "— left blank"}
                </span>
              </li>
            );
          })}
        </ul>
      );
    }
    case "reorder-paragraph": {
      const letters = (Array.isArray(value) ? value : [])
        .map((i) => String.fromCharCode(65 + i))
        .join(" → ");
      return (
        <p className="review-text">
          Your order: <strong className="mono">{letters || "—"}</strong> (A–{String.fromCharCode(64 + item.paragraphs.length)} label the
          correct sequence).
        </p>
      );
    }
    case "mcq-multiple": {
      const picks = Array.isArray(value) ? [...value].sort((a, b) => a - b) : [];
      if (!picks.length) return <p className="review-empty">No options selected.</p>;
      return (
        <ul className="review-picks">
          {picks.map((p) => {
            const ok = item.answers.includes(p);
            return (
              <li key={p} className={ok ? "is-good" : "is-bad"}>
                {ok ? <Check size={14} /> : <X size={14} />}
                <span>
                  <strong>{String.fromCharCode(65 + p)}.</strong> {item.options[p]}
                </span>
              </li>
            );
          })}
        </ul>
      );
    }
    case "mcq-single":
    case "highlight-correct-summary":
    case "select-missing-word": {
      if (!Number.isInteger(value)) return <p className="review-empty">No option selected.</p>;
      const ok = value === item.answer;
      return (
        <p className={`review-text review-choice ${ok ? "is-good" : "is-bad"}`}>
          {ok ? <Check size={14} /> : <X size={14} />}
          <span>
            <strong>{String.fromCharCode(65 + value)}.</strong> {item.options[value]}
          </span>
        </p>
      );
    }
    case "highlight-incorrect-words": {
      const picks = Array.isArray(value) ? [...value].sort((a, b) => a - b) : [];
      if (!picks.length) return <p className="review-empty">No words were clicked.</p>;
      return (
        <ul className="review-picks">
          {picks.map((p) => {
            const ok = item.wrong.includes(p);
            return (
              <li key={p} className={ok ? "is-good" : "is-bad"}>
                {ok ? <Check size={14} /> : <X size={14} />}
                <span>
                  click {p + 1}: “{item.words[p]}”
                </span>
              </li>
            );
          })}
        </ul>
      );
    }
    case "summarize-written-text":
    case "write-essay":
    case "summarize-spoken-text":
      return (
        <blockquote className="review-written">
          {value}
          <span className="mono review-written__count">
            {String(value).trim().split(/\s+/).filter(Boolean).length} words
          </span>
        </blockquote>
      );
    case "write-from-dictation":
      return (
        <blockquote className="review-written">
          {value}
          <span className="mono review-written__count">
            {String(value).trim().split(/\s+/).filter(Boolean).length} words
          </span>
        </blockquote>
      );
    default:
      return <p className="review-text">{String(value)}</p>;
  }
}

function Stimulus({ item, setId }) {
  switch (item.type) {
    case "read-aloud":
    case "summarize-written-text":
    case "fib-dropdown":
    case "fib-drag-drop":
    case "reorder-paragraph":
      return (
        <div className="review-stimulus">
          <span className="mono">SOURCE</span>
          {item.sourceTitle && <strong>{item.sourceTitle}</strong>}
          <p>{item.text ?? item.paragraphs?.join(" ") ?? (Array.isArray(item.answers) ? "Fill-in-the-blanks passage" : "")}</p>
        </div>
      );
    case "describe-image":
      return (
        <div className="review-stimulus">
          <span className="mono">IMAGE</span>
          <strong>{item.visual?.title}</strong>
          <img
            className="review-visual"
            src={visualUrl(item.id)}
            alt={`${item.visual?.title} — ${item.visual?.kind} visual from the exam`}
            loading="lazy"
          />
        </div>
      );
    case "write-essay":
      return (
        <div className="review-stimulus">
          <span className="mono">PROMPT</span>
          <p>{item.prompt}</p>
        </div>
      );
    case "respond-to-situation":
      return (
        <div className="review-stimulus">
          <span className="mono">SITUATION</span>
          <p>{item.situation}</p>
        </div>
      );
    case "mcq-multiple":
    case "mcq-single":
      return item.text ? (
        <div className="review-stimulus">
          <span className="mono">PASSAGE</span>
          <p>{item.text}</p>
          <p className="review-stimulus__q">
            <strong>Question:</strong> {item.prompt}
          </p>
        </div>
      ) : (
        <div className="review-stimulus">
          <span className="mono">QUESTION</span>
          <p>{item.prompt}</p>
        </div>
      );
    case "summarize-spoken-text":
    case "retell-lecture":
      return (
        <div className="review-stimulus">
          <span className="mono">TOPIC · {item.topic}</span>
          <p>{item.audio?.[0]?.text}</p>
        </div>
      );
    case "summarize-group-discussion":
      return (
        <div className="review-stimulus">
          <span className="mono">TOPIC · {item.topic}</span>
          {(item.audio ?? []).map((clip, i) => (
            <p key={i}>
              <strong>{clip.speaker}:</strong> {clip.text}
            </p>
          ))}
        </div>
      );
    case "highlight-correct-summary":
    case "select-missing-word":
      return (
        <div className="review-stimulus">
          <span className="mono">RECORDING SCRIPT</span>
          <p>{item.audio?.[0]?.text}</p>
        </div>
      );
    case "highlight-incorrect-words":
      return (
        <div className="review-stimulus">
          <span className="mono">WHAT THE RECORDING ACTUALLY SAID</span>
          <p>{item.audio?.[0]?.text}</p>
        </div>
      );
    case "fib-type-in":
      return (
        <div className="review-stimulus">
          <span className="mono">RECORDING SCRIPT</span>
          <p>{item.audio?.[0]?.text}</p>
        </div>
      );
    case "write-from-dictation":
    case "repeat-sentence":
      return (
        <div className="review-stimulus">
          <span className="mono">RECORDING SCRIPT</span>
          <p>{item.audio?.[0]?.text}</p>
        </div>
      );
    case "answer-short":
      return (
        <div className="review-stimulus">
          <span className="mono">QUESTION</span>
          <p>{item.audio?.[0]?.text}</p>
        </div>
      );
    default:
      return null;
  }
}

function correctAnswerFor(item) {
  switch (item.type) {
    case "fib-dropdown":
      return item.blanks.map((b, i) => `[${i + 1}] ${b.options[b.answer]}`).join("   ·   ");
    case "fib-drag-drop":
    case "fib-type-in":
      return item.answers.join("   ·   ");
    case "reorder-paragraph":
      return item.paragraphs.map((p, i) => `${i + 1}. ${p}`).join("  ");
    case "mcq-multiple":
      return item.answers.map((a) => `${String.fromCharCode(65 + a)}. ${item.options[a]}`).join("   ·   ");
    case "mcq-single":
    case "highlight-correct-summary":
    case "select-missing-word":
      return `${String.fromCharCode(65 + item.answer)}. ${item.options[item.answer]}`;
    case "highlight-incorrect-words":
      return item.wrong.map((i) => `“${item.words[i]}” (word ${i + 1})`).join("   ·   ");
    case "write-from-dictation":
      return item.text;
    case "answer-short":
      return item.answer;
    default:
      return "";
  }
}

export default function ReportView({ set, attempt, evaluation, aiFeedback, onFeedback, onRetake, onDrill }) {
  const [filter, setFilter] = useState("all");
  const results = evaluation.results;
  const scope = `mock:${set.id}`;

  // Annotate each result with the sections its score contributes to.
  const annotated = useMemo(() => {
    const weights = {
      speaking: {
        "describe-image": "speaking",
        "summarize-group-discussion": "speaking",
        "repeat-sentence": "speaking",
        "retell-lecture": "speaking",
        "respond-to-situation": "speaking",
        "read-aloud": "speaking",
        "answer-short": "speaking",
      },
      writing: { "write-essay": "writing", "summarize-written-text": "writing", "write-from-dictation": "listening", "summarize-spoken-text": "listening" },
      reading: {
        "fib-dropdown": "reading",
        "summarize-written-text": "writing",
        "fib-drag-drop": "reading",
        "highlight-incorrect-words": "listening",
        "reorder-paragraph": "reading",
        "mcq-multiple": "reading",
        "highlight-correct-summary": "listening",
        "mcq-single": "reading",
      },
      listening: {
        "summarize-group-discussion": "speaking",
        "repeat-sentence": "speaking",
        "retell-lecture": "speaking",
        "write-from-dictation": "listening",
        "summarize-spoken-text": "listening",
        "fib-type-in": "listening",
        "highlight-incorrect-words": "listening",
        "answer-short": "speaking",
        "mcq-multiple": "listening",
        "highlight-correct-summary": "listening",
        "mcq-single": "listening",
        "select-missing-word": "listening",
      },
    };
    return results.map((r) => {
      const parts = [];
      for (const section of SECTION_ORDER) {
        for (const [type, part] of Object.entries(weights[section])) {
          if (type === r.item.type && part === r.part && !parts.includes(section)) parts.push(section);
        }
      }
      return { ...r, sectionsFor: parts, statusInfo: statusInfo(r) };
    });
  }, [results]);

  const counts = useMemo(() => {
    const c = { all: annotated.length, needsWork: 0, speaking: 0, writing: 0, reading: 0, listening: 0 };
    annotated.forEach((r) => {
      if (r.part === "speaking") c.speaking += 1;
      if (r.part === "writing") c.writing += 1;
      if (r.part === "reading") c.reading += 1;
      if (r.part === "listening") c.listening += 1;
      const tone = r.statusInfo.tone;
      const weak =
        tone === "bad" ||
        tone === "muted" ||
        tone === "pending" ||
        (tone === "mid" && r.status === "partial") ||
        (r.status === "ai-scored" && (r.ai?.score ?? 0) < 70);
      if (weak) c.needsWork += 1;
    });
    return c;
  }, [annotated]);

  const visible = annotated.filter((r) => {
    if (filter === "all") return true;
    if (filter === "needs-work") {
      const tone = r.statusInfo.tone;
      return (
        tone === "bad" ||
        tone === "muted" ||
        tone === "pending" ||
        (tone === "mid" && r.status === "partial") ||
        (r.status === "ai-scored" && (r.ai?.score ?? 0) < 70)
      );
    }
    return r.part === filter;
  });

  const tabs = [
    { id: "all", label: `All ${counts.all}` },
    { id: "needs-work", label: `Needs work ${counts.needsWork}` },
    { id: "speaking", label: `Speaking ${counts.speaking}` },
    { id: "writing", label: `Writing ${counts.writing}` },
    { id: "reading", label: `Reading ${counts.reading}` },
    { id: "listening", label: `Listening ${counts.listening}` },
  ];

  const openAnswers = results.filter((r) => (SPEAKING_TYPES.includes(r.item.type) || AI_WRITING_TYPES.includes(r.item.type)) && r.item.type !== "personal-intro");
  const openAnswered = openAnswers.filter((r) => isAnswered(r.item, r.value)).length;

  return (
    <div className="report">
      <section className="report-hero">
        <div className="container">
          <p className="eyebrow">
            Mock {set.number} · {set.title} — {attempt.submittedAt ? formatDateTime(attempt.submittedAt) : "completed"}
          </p>
          <h1>
            Debrief: <em>{set.title}.</em>
          </h1>
          <p className="report-hero__lede">
            Auto-graded items are scored instantly. Speaking and writing answers need an on-demand AI score — use “Score with AI”
            on each open answer, then watch the section estimates fill in.
          </p>
          <div className="report-hero__actions">
            <button type="button" className="btn btn--ink" onClick={onRetake}>
              <RefreshCw size={16} /> Retake this mock
            </button>
            <Link to="/mocks" className="btn btn--ghost">
              Mock lab <ArrowRight size={16} />
            </Link>
            {onDrill && (
              <button type="button" className="btn btn--ghost" onClick={onDrill}>
                Drill weak areas <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="report-section">
        <div className="container">
          <div className="report-grid">
            <div className="report-card report-card--estimate">
              <p className="eyebrow">Unofficial section estimates</p>
              <h2>
                Where you stand <em>right now.</em>
              </h2>
              <div className="estimate-grid">
                {SECTION_ORDER.map((section) => {
                  const s = evaluation.sections[section];
                  const estimate = s.estimate;
                  const diff = estimate === null ? null : estimate - s.target;
                  const above = diff !== null && diff >= 0;
                  return (
                    <div className={`estimate-card${estimate === null ? " is-pending" : ""}`} key={section}>
                      <div className="estimate-card__top">
                        <span className="mono">{SECTION_NAMES[section]}</span>
                        <span className="estimate-card__target mono">Target {s.target}</span>
                      </div>
                      <div className="estimate-card__score">
                        {estimate === null ? (
                          <strong className="is-empty">—</strong>
                        ) : (
                          <strong>{estimate}</strong>
                        )}
                        <small>/90 est.</small>
                      </div>
                      <div className="estimate-card__status">
                        {estimate === null ? (
                          <span className="tone-pending">
                            {section === "speaking" || section === "writing"
                              ? "Needs AI scoring to estimate"
                              : "No scored items yet"}
                          </span>
                        ) : above ? (
                          <span className="tone-good">
                            <Check size={13} /> {diff === 0 ? "On target" : `+${diff} above target`}
                          </span>
                        ) : (
                          <span className="tone-bad">
                            <X size={13} /> {Math.abs(diff)} below target
                          </span>
                        )}
                      </div>
                      <div className="estimate-card__coverage">
                        <div className="estimate-card__bar" aria-hidden="true">
                          <span style={{ width: `${Math.round(s.coverage * 100)}%` }} />
                        </div>
                        <span className="mono">{Math.round(s.coverage * 100)}% of weighting scored</span>
                      </div>
                      {s.pendingAi > 0 && (
                        <p className="estimate-card__pending">
                          <Sparkles size={13} /> {s.pendingAi} open answer{s.pendingAi > 1 ? "s" : ""} still to AI-score
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="report-disclaimer">
                Estimates are <strong>unofficial practice guides</strong>: objective items are auto-graded to the PTE marking
                rules, open answers use AI examiner estimates, and each section is a weighted blend mapped onto the 10–90 scale.
                They are not a Pearson score.
              </p>
            </div>

            <aside className="report-card report-card--snapshot">
              <p className="eyebrow">At a glance</p>
              <div className="snapshot-stat">
                <span className="mono">OBJECTIVE POINTS</span>
                <strong>
                  {evaluation.objectiveRaw}
                  <small>/{evaluation.objectiveMax}</small>
                </strong>
                <p>Auto-graded items only (FIB, reorder, MCQ, HCIW, WFD).</p>
              </div>
              <div className="snapshot-stat">
                <span className="mono">AI-SCORED ANSWERS</span>
                <strong>
                  {evaluation.aiScoredCount}
                  <small>/{openAnswers.length}</small>
                </strong>
                <p>
                  {openAnswered - evaluation.aiScoredCount > 0
                    ? `${openAnswered - evaluation.aiScoredCount} recorded/written answer${openAnswered - evaluation.aiScoredCount > 1 ? "s" : ""} still awaiting an AI score.`
                    : "Score the open answers in the review list below."}
                </p>
              </div>
              <div className="snapshot-stat">
                <span className="mono">ITEMS ANSWERED</span>
                <strong>
                  {evaluation.answeredCount}
                  <small>/{evaluation.totalScored}</small>
                </strong>
                <p>Scored items you attempted, including speaking and writing.</p>
              </div>
              <div className="snapshot-timer">
                <Clock size={15} />
                <span>
                  Time left on the clock:{" "}
                  <strong className="mono">
                    {attempt.remaining?.map((s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`).join(" · ")}
                  </strong>
                </span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="report-section report-section--breakdown">
        <div className="container">
          <div className="report-card report-card--breakdown">
            <p className="eyebrow">Weight map check</p>
            <h2>
              Which tasks moved <em>each score.</em>
            </h2>
            <p className="report-card__lede">
              Each row shows your percentage on that task type and its indicative weight in the section. Rows with no scored
              items yet are left out of the estimate until you AI-score them.
            </p>
            <div className="breakdown-grid">
              {SECTION_ORDER.map((section) => {
                const s = evaluation.sections[section];
                return (
                  <details className="breakdown" key={section} open={section === "speaking"}>
                    <summary>
                      <span>
                        <strong>{SECTION_NAMES[section]}</strong>
                        <em className="mono">
                          {s.estimate === null ? "estimate pending" : `est. ${s.estimate}/90 · target ${s.target}`}
                        </em>
                      </span>
                      <ChevronDown size={18} />
                    </summary>
                    <ul>
                      {s.rows.map((row) => (
                        <li key={row.name} className={row.rowPct === null ? "is-pending" : ""}>
                          <div className="breakdown__row">
                            <span>{row.name}</span>
                            <span className="mono">{row.value}%</span>
                            <span className={`breakdown__pct mono ${row.rowPct === null ? "" : row.rowPct >= 0.7 ? "is-good" : row.rowPct >= 0.45 ? "is-mid" : "is-bad"}`}>
                              {row.rowPct === null ? "—" : `${Math.round(row.rowPct * 100)}%`}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </details>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="report-section report-section--review" id="review">
        <div className="container">
          <div className="review-head">
            <div>
              <p className="eyebrow">Item-by-item review</p>
              <h2>
                Every answer, <em>marked.</em>
              </h2>
            </div>
            <div className="review-tabs" role="tablist" aria-label="Filter review items">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === t.id}
                  className={`review-tab${filter === t.id ? " is-active" : ""}`}
                  onClick={() => setFilter(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {visible.length === 0 && (
            <p className="review-none">
              <ListChecks size={18} /> Nothing in this filter — a clean sheet. Try “All” to review every item.
            </p>
          )}

          <ol className="review-list">
            {visible.map((r) => {
              const { item, value, base, ai, statusInfo: info, part } = r;
              const title = TASK_INFO[item.type]?.title ?? item.type;
              const isOpen = SPEAKING_TYPES.includes(item.type) || AI_WRITING_TYPES.includes(item.type);
              const showCorrect = !isOpen && !UNSCORED_TYPES.has(item.type);
              const correct = correctAnswerFor(item);
              const isUnscored = UNSCORED_TYPES.has(item.type);
              const feedback = aiFeedback?.[item.id] ?? aiFeedback?.[aiKey(scope, item.id)];
              return (
                <li key={item.id} className={`review-item review-item--${info.tone}`}>
                  <details>
                    <summary className="review-item__summary">
                      <span className="review-item__num mono">{String(annotated.indexOf(r) + 1).padStart(2, "0")}</span>
                      <span className="review-item__title">
                        <strong>{title}</strong>
                        <small>{excerptFor(item)}</small>
                      </span>
                      <span className="review-item__badges">
                        <span className="review-chip mono">{sectionBadge(r)}</span>
                        <span className={`review-status review-status--${info.tone}`}>{info.label}</span>
                      </span>
                      <ChevronDown size={18} className="review-item__chev" />
                    </summary>
                    <div className="review-item__body">
                      <div className="review-item__grid">
                        <div className="review-block">
                          <span className="mono review-block__label">YOUR ANSWER</span>
                          <UserAnswer item={item} value={value} setId={set.id} />
                        </div>
                        <div className="review-block">
                          {isUnscored ? (
                            <>
                              <span className="mono review-block__label">SCORING</span>
                              <p className="review-empty">
                                Personal Introduction is not scored in PTE Academic. Treat it as a microphone and nerve check.
                              </p>
                            </>
                          ) : isOpen ? (
                            <>
                              <span className="mono review-block__label">AI EXAMINER FEEDBACK</span>
                              <ScorePanel
                                item={item}
                                setId={set.id}
                                context="mock"
                                value={value}
                                feedback={feedback}
                                onFeedback={(result) => onFeedback(item.id, result)}
                                compact
                              />
                            </>
                          ) : (
                            <>
                              <span className="mono review-block__label">CORRECT ANSWER</span>
                              <p className={`review-correct${item.type === "reorder-paragraph" ? " review-correct--list" : ""}`}>{correct}</p>
                              {item.explanation && (
                                <>
                                  <span className="mono review-block__label review-block__label--gap">WHY</span>
                                  <p className="review-explain">{item.explanation}</p>
                                </>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                      <Stimulus item={item} setId={set.id} />
                      {isOpen && item.audio && (
                        <details className="review-audio">
                          <summary>
                            <Headphones size={14} /> Replay the original recording
                          </summary>
                          <AudioPlayer
                            clips={itemClips(set.id, item)}
                            allowReplay
                            title={TASK_INFO[item.type]?.title ?? "Recording"}
                          />
                        </details>
                      )}
                    </div>
                  </details>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </div>
  );
}
