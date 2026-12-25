import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Headphones,
  ListChecks,
  Mic,
  PenLine,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Timer,
  TriangleAlert,
} from "lucide-react";
import { loadMockSet } from "../data/mocks/index.js";
import { MOCK_META, MOCK_PARTS, MOCK_TOTAL_MINUTES, SECTION_TARGETS } from "../data/mocks/manifest.js";
import { usePersistentState } from "../lib/hooks.js";
import {
  ATTEMPTS_KEY,
  AI_KEY,
  aiKey,
  attemptStatus,
  buildSummary,
  createAttempt,
  formatClock,
  hasAttemptProgress,
} from "../lib/mockStore.js";
import { putRecording, recordingKey } from "../lib/audioStore.js";
import { allSetItems, evaluateAttempt } from "../lib/grading.js";
import ExamRunner from "../components/exam/ExamRunner.jsx";
import ReportView from "../components/exam/ReportView.jsx";

const SECTION_META = [
  { id: "speaking", label: "Speaking", target: SECTION_TARGETS.speaking, icon: Mic, tasks: "Intro · Read Aloud ×6 · Repeat Sentence ×10 · Describe Image ×5 · Retell Lecture ×2 · Answer Short ×5 · Group Discussion ×2 · Respond to a Situation ×2" },
  { id: "writing", label: "Writing", target: SECTION_TARGETS.writing, icon: PenLine, tasks: "Summarize Written Text ×2 (10 min each) · Write Essay ×1 (20 min)" },
  { id: "reading", label: "Reading", target: SECTION_TARGETS.reading, icon: ListChecks, tasks: "FIB Dropdown ×5 · MCQ Multiple ×1 · Reorder ×2 · FIB Drag & Drop ×4 · MCQ Single ×1" },
  { id: "listening", label: "Listening", target: SECTION_TARGETS.listening, icon: Headphones, tasks: "SST ×2 · MCQ Multiple ×2 · FIB Type In ×2 · Highlight Correct Summary ×2 · MCQ Single ×1 · Missing Word ×1 · Highlight Incorrect Words ×2 · Write From Dictation ×6" },
];

function resumeSeconds(attempt) {
  if (!attempt) return 0;
  const idx = Math.min(Math.max(attempt.partIndex ?? 0, 0), 2);
  const saved = attempt.remaining?.[idx] ?? MOCK_PARTS[idx].minutes * 60;
  const elapsed = attempt.updatedAt ? Math.floor((Date.now() - Date.parse(attempt.updatedAt)) / 1000) : 0;
  return Math.max(0, saved - Math.max(0, Math.min(1800, Number.isFinite(elapsed) ? elapsed : 0)));
}

export default function MockRunnerPage() {
  const { setId } = useParams();
  const navigate = useNavigate();
  const meta = MOCK_META.find((m) => m.id === setId) ?? null;
  const [set, setSet] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [attempts, setAttempts] = usePersistentState(ATTEMPTS_KEY, {});
  const [aiFeedback, setAiFeedback] = usePersistentState(AI_KEY, {});
  const [sessionStarted, setSessionStarted] = useState(false);

  useEffect(() => {
    let active = true;
    setSet(null);
    setLoadError("");
    setSessionStarted(false);
    if (!meta) {
      setLoadError("not-found");
      return undefined;
    }
    loadMockSet(setId)
      .then((loaded) => {
        if (active) setSet(loaded);
      })
      .catch((e) => {
        if (active) setLoadError(e?.message ?? "Could not load this mock set.");
      });
    return () => {
      active = false;
    };
  }, [setId, meta]);

  const attempt = attempts[setId] ?? null;
  const scope = `mock:${setId}`;

  const scopedFeedback = useMemo(() => {
    const out = {};
    if (!set) return out;
    for (const { item } of allSetItems(set)) {
      const fb = aiFeedback[aiKey(scope, item.id)];
      if (fb) out[item.id] = fb;
    }
    return out;
  }, [set, aiFeedback, scope]);

  const evaluation = useMemo(
    () => (set && attempt ? evaluateAttempt(set, attempt.answers ?? {}, scopedFeedback) : null),
    [set, attempt, scopedFeedback]
  );

  const patchAttempt = useCallback(
    (updater) => {
      setAttempts((prev) => {
        const cur = prev[setId] ?? createAttempt(setId);
        const next = typeof updater === "function" ? updater(cur) : { ...cur, ...updater };
        return { ...prev, [setId]: next };
      });
    },
    [setId, setAttempts]
  );

  const startMock = useCallback(() => {
    setAttempts((prev) => ({ ...prev, [setId]: createAttempt(setId) }));
    setSessionStarted(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [setId, setAttempts]);

  const retake = useCallback(() => {
    const ok = window.confirm(
      "Start a fresh attempt? This replaces your current answers and AI scores for this mock set."
    );
    if (!ok) return;
    startMock();
  }, [startMock]);

  const saveRecording = useCallback(
    async (itemId, blob, metaInfo) => {
      try {
        await putRecording(recordingKey("mock", itemId, setId), blob);
      } catch {
        /* IndexedDB unavailable — the answer value still records that a take exists */
      }
      return metaInfo;
    },
    [setId]
  );

  const handleSubmit = useCallback(
    ({ remaining, partIndex, itemIndex, auto }) => {
      const now = new Date().toISOString();
      setAttempts((prev) => {
        const cur = prev[setId] ?? createAttempt(setId);
        const submitted = {
          ...cur,
          answers: cur.answers ?? {},
          remaining,
          partIndex,
          itemIndex,
          submittedAt: now,
          updatedAt: now,
          phase: "submitted",
          autoSubmitted: Boolean(auto),
        };
        const evalNow = evaluateAttempt(set, submitted.answers, scopedFeedback);
        return { ...prev, [setId]: { ...submitted, summary: buildSummary(evalNow) } };
      });
      window.scrollTo({ top: 0, behavior: "instant" });
    },
    [set, setId, setAttempts, scopedFeedback]
  );

  const handleFeedback = useCallback(
    (itemId, result) => {
      setAiFeedback((prev) => ({ ...prev, [aiKey(scope, itemId)]: result }));
    },
    [scope, setAiFeedback]
  );

  // Keep the stored summary (shown on the Mock Lab cards) in step with AI scores.
  useEffect(() => {
    if (!set || !attempt || attempt.phase !== "submitted" || !evaluation) return;
    const next = buildSummary(evaluation);
    if (JSON.stringify(next) !== JSON.stringify(attempt.summary)) {
      setAttempts((prev) => (prev[setId] ? { ...prev, [setId]: { ...prev[setId], summary: next } } : prev));
    }
  }, [evaluation, set, attempt, setAttempts, setId]);

  if (loadError === "not-found") {
    return (
      <div className="page page--exam">
        <section className="exam-missing container">
          <p className="eyebrow">Mock lab</p>
          <h1>
            That mock set <em>doesn’t exist.</em>
          </h1>
          <p>There are five full mock sets in the lab: Baseline, Campus &amp; City, Science &amp; Health, Economy &amp; Work and Exam Week.</p>
          <Link to="/mocks" className="btn btn--ink">
            <ArrowLeft size={16} /> Back to the Mock Lab
          </Link>
        </section>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="page page--exam">
        <section className="exam-missing container">
          <p className="eyebrow">Mock lab</p>
          <h1>
            Could not load <em>this mock.</em>
          </h1>
          <p>{loadError}</p>
          <Link to="/mocks" className="btn btn--ink">
            <ArrowLeft size={16} /> Back to the Mock Lab
          </Link>
        </section>
      </div>
    );
  }

  if (!set || !meta) {
    return (
      <div className="page page--exam">
        <section className="exam-missing container">
          <p className="exam-loading mono">Loading mock set…</p>
        </section>
      </div>
    );
  }

  const status = attemptStatus(attempt);
  const inProgress = status === "in-progress" && attempt?.phase === "exam";
  const hasProgress = hasAttemptProgress(attempt);
  const view = status === "completed" ? "report" : inProgress && (hasProgress || sessionStarted) ? "exam" : "brief";

  if (view === "exam") {
    return (
      <ExamRunner
        set={set}
        attempt={attempt}
        onPatch={patchAttempt}
        onSubmit={handleSubmit}
        onSaveRecording={saveRecording}
      />
    );
  }

  if (view === "report" && evaluation) {
    return (
      <div className="page page--exam">
        <ReportView
          set={set}
          attempt={attempt}
          evaluation={evaluation}
          aiFeedback={scopedFeedback}
          onFeedback={handleFeedback}
          onRetake={retake}
          onDrill={() => navigate("/mocks?go=drills")}
        />
      </div>
    );
  }

  const counts = {
    speaking: set.sections.speaking.length,
    writing: set.sections.writing.length,
    reading: set.sections.reading.length,
    listening: set.sections.listening.length,
  };
  const total = counts.speaking + counts.writing + counts.reading + counts.listening;
  const pIdx = Math.min(Math.max(attempt?.partIndex ?? 0, 0), 2);
  const resumeItem = (attempt?.itemIndex ?? 0) + 1;

  return (
    <div className="page page--exam">
      <section className="brief-hero">
        <div className="container">
          <Link to="/mocks" className="back-link">
            <ArrowLeft size={15} /> Mock lab
          </Link>
          <div className="brief-hero__grid">
            <div>
              <p className="eyebrow">
                Mock {String(set.number).padStart(2, "0")} · {set.difficulty}
              </p>
              <h1 className="brief-hero__title">
                {set.title.replace(/ & /g, " & ")}<em>.</em>
              </h1>
              <p className="brief-hero__lede">{set.blurb}</p>
              <div className="brief-hero__chips">
                <span className="exam-chip mono">{total} items</span>
                <span className="exam-chip mono">{MOCK_TOTAL_MINUTES} minutes</span>
                <span className="exam-chip mono">3 timed parts</span>
                <span className="exam-chip mono">AI scored</span>
              </div>
              {inProgress && hasProgress ? (
                <div className="brief-actions">
                  <button type="button" className="btn btn--ink btn--large" onClick={() => setSessionStarted(true)}>
                    Resume mock <ArrowRight size={18} />
                  </button>
                  <button type="button" className="btn btn--ghost" onClick={retake}>
                    <RotateCcw size={15} /> Start over
                  </button>
                </div>
              ) : (
                <div className="brief-actions">
                  <button type="button" className="btn btn--ink btn--large" onClick={startMock}>
                    Start full mock <ArrowRight size={18} />
                  </button>
                </div>
              )}
              {inProgress && hasProgress && (
                <p className="brief-resume">
                  <Clock size={15} /> In progress — Part {pIdx + 1} · item {resumeItem} ·{" "}
                  <strong className="mono">{formatClock(resumeSeconds(attempt))}</strong> left on this part. The clock keeps
                  running while you are away.
                </p>
              )}
            </div>
            <aside className="brief-summary">
              <p className="eyebrow">Exam blueprint</p>
              <ul className="brief-summary__list">
                <li>
                  <span>Part 1 · Speaking &amp; Writing</span>
                  <strong className="mono">78 min</strong>
                </li>
                <li>
                  <span>Part 2 · Reading</span>
                  <strong className="mono">24 min</strong>
                </li>
                <li>
                  <span>Part 3 · Listening</span>
                  <strong className="mono">32 min</strong>
                </li>
                <li className="is-total">
                  <span>Total test time</span>
                  <strong className="mono">134 min</strong>
                </li>
              </ul>
              <div className="brief-summary__targets">
                {SECTION_META.map((s) => (
                  <div key={s.id}>
                    <span className="mono">{s.label}</span>
                    <strong>{s.target}</strong>
                  </div>
                ))}
              </div>
              <p className="brief-summary__note">Superior English targets · tests on/after 7 Aug 2025</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="brief-section">
        <div className="container">
          <div className="brief-head">
            <p className="eyebrow">What you will sit</p>
            <h2>
              The real exam shape, <em>timed end to end.</em>
            </h2>
          </div>
          <div className="brief-parts">
            {MOCK_PARTS.map((part, i) => (
              <article className="brief-part" key={part.id}>
                <div className="brief-part__top">
                  <span className="mono">PART {i + 1}</span>
                  <span className="brief-part__time mono">
                    <Timer size={14} /> {part.minutes} min
                  </span>
                </div>
                <h3>{part.short}</h3>
                <p>
                  {part.sections
                    .map((sec) => `${SECTION_META.find((s) => s.id === sec)?.label} · ${counts[sec]} items`)
                    .join(" + ")}
                </p>
                <ul>
                  {part.sections.map((sec) => (
                    <li key={sec}>
                      <strong>{SECTION_META.find((s) => s.id === sec)?.label}</strong>
                      <span>{SECTION_META.find((s) => s.id === sec)?.tasks}</span>
                    </li>
                  ))}
                </ul>
                <p className="brief-part__note">
                  {i === 0
                    ? "One shared clock for Speaking and Writing. Microphone items run themselves: prep countdown, then recording."
                    : i === 1
                      ? "One clock for the whole part. You can move back and forth between items inside the part."
                      : "Audio plays once per item. The part ends with six Write From Dictation sentences — protect the last four minutes."}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="brief-section brief-section--rules">
        <div className="container">
          <div className="brief-rules">
            <div>
              <p className="eyebrow">Before you press start</p>
              <h2>
                Rules of the <em>exam.</em>
              </h2>
            </div>
            <ul className="brief-rules__list">
              <li>
                <ShieldCheck size={18} />
                <div>
                  <strong>One part at a time.</strong>
                  <p>
                    Each part has its own countdown. When it reaches zero — or you end the part early — you move on and cannot
                    return. If the final clock hits zero, the mock submits itself.
                  </p>
                </div>
              </li>
              <li>
                <Headphones size={18} />
                <div>
                  <strong>Audio plays once.</strong>
                  <p>
                    Listening items and repeat/retell prompts play a single time. Answers unlock when the recording ends, and
                    you cannot replay it — exactly like test day.
                  </p>
                </div>
              </li>
              <li>
                <Mic size={18} />
                <div>
                  <strong>Microphone opens automatically.</strong>
                  <p>
                    After the prep countdown, recording starts and stops itself at the task limit. One take per speaking item.
                    Allow microphone access when your browser asks.
                  </p>
                </div>
              </li>
              <li>
                <Sparkles size={18} />
                <div>
                  <strong>AI scoring is on demand.</strong>
                  <p>
                    Objective items are marked the moment you submit. Speaking and writing answers get a Gemini examiner score
                    when you press <em>Score with AI</em> in the report — nothing is sent before then.
                  </p>
                </div>
              </li>
              <li>
                <TriangleAlert size={18} />
                <div>
                  <strong>These are unofficial estimates.</strong>
                  <p>
                    Scores and section estimates are a practice guide built from official weightings, not a Pearson result. Use
                    them to decide what to drill next.
                  </p>
                </div>
              </li>
            </ul>
            <div className="brief-rules__cta">
              <button type="button" className="btn btn--ink btn--large" onClick={startMock}>
                {inProgress && hasProgress ? "Restart from Part 1" : "Start full mock"} <ArrowRight size={18} />
              </button>
              <span className="mono">134 minutes · 67 items · auto-saved on this device</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
