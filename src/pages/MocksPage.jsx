import { useEffect, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Headphones,
  ListChecks,
  Mic,
  PenLine,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Trophy,
} from "lucide-react";
import { MOCK_META, MOCK_PARTS, MOCK_TOTAL_MINUTES, SECTION_TARGETS } from "../data/mocks/manifest.js";
import {
  DRILL_CATEGORIES,
  DRILL_SECTIONS,
  CATEGORY_TOTALS,
  DRILL_ITEMS_PER_CATEGORY,
  QUIZ_QUESTIONS_PER_CATEGORY,
} from "../data/mocks/categories.js";
import { CATEGORY_QUIZZES } from "../data/drills/quizzes.js";
import { ATTEMPTS_KEY, DRILL_KEY, attemptStatus, hasAttemptProgress } from "../lib/mockStore.js";
import { usePersistentState, scrollToId } from "../lib/hooks.js";

function emptyProgress() {
  return { practice: {}, quizBest: null, quizAttempts: 0, quizLast: null };
}

function statusLabel(attempt) {
  const st = attemptStatus(attempt);
  if (st === "completed") return { tone: "done", label: "Completed" };
  if (st === "in-progress") {
    return hasAttemptProgress(attempt)
      ? { tone: "progress", label: "In progress" }
      : { tone: "progress", label: "Started" };
  }
  return { tone: "new", label: "Not attempted" };
}

function formatWhen(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "short" }).format(d);
}

function practiceDoneCount(progress, section, slug) {
  const p = progress?.[`${section}/${slug}`] ?? emptyProgress();
  return Object.values(p.practice ?? {}).length;
}

export default function MocksPage() {
  const [attempts] = usePersistentState(ATTEMPTS_KEY, {});
  const [drillProgress] = usePersistentState(DRILL_KEY, {});
  const location = useLocation();

  useEffect(() => {
    if (new URLSearchParams(location.search).get("go") === "drills") {
      const t = setTimeout(() => scrollToId("drills", { offset: 86 }), 120);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [location.search]);

  const stats = useMemo(() => {
    const mockDone = MOCK_META.filter((m) => attemptStatus(attempts[m.id]) === "completed").length;
    const quizDone = DRILL_CATEGORIES.filter((c) => (drillProgress[`${c.section}/${c.slug}`]?.quizBest ?? null) !== null).length;
    const practiceDone = DRILL_CATEGORIES.filter((c) => practiceDoneCount(drillProgress, c.section, c.slug) > 0).length;
    const quizTotal = Object.values(CATEGORY_QUIZZES).reduce((n, q) => n + q.length, 0);
    return { mockDone, quizDone, practiceDone, quizTotal };
  }, [attempts, drillProgress]);

  const nextMock = MOCK_META.find((m) => attemptStatus(attempts[m.id]) !== "completed") ?? MOCK_META[0];

  return (
    <div className="page page--exam mocks-page">
      <section className="mocks-hero">
        <div className="container">
          <div className="mocks-hero__grid">
            <div>
              <p className="eyebrow">Mock Exam Lab · 5 full mocks · 26 drills</p>
              <h1 className="mocks-hero__title">
                Five full mocks.
                <br />
                <em>Exam-shaped, end to end.</em>
              </h1>
              <p className="mocks-hero__lede">
                Every mock has all 67 items in the real delivery order, a running clock for each part, audio that plays
                once, a microphone that opens itself, and on-demand AI examiner scores for Speaking and Writing. Pick a
                set to sit it cold — then drill the categories that leaked marks.
              </p>
              <div className="mocks-hero__actions">
                <Link to={`/mocks/${nextMock.id}`} className="btn btn--ink btn--large">
                  <Play size={17} /> {stats.mockDone === 0 ? "Start Mock 1" : `Continue with Mock ${nextMock.number}`}
                </Link>
                <a href="#drills" className="btn btn--ghost btn--large">
                  Jump to the 26 drills <ArrowRight size={17} />
                </a>
              </div>
              <dl className="mocks-hero__stats">
                <div>
                  <dt className="mono">FULL MOCKS</dt>
                  <dd>
                    {stats.mockDone}<span>/5 completed</span>
                  </dd>
                </div>
                <div>
                  <dt className="mono">ITEMS</dt>
                  <dd>
                    335<span> · 67 per set</span>
                  </dd>
                </div>
                <div>
                  <dt className="mono">DRILLS</dt>
                  <dd>
                    {stats.practiceDone}<span>/26 practised</span>
                  </dd>
                </div>
                <div>
                  <dt className="mono">RULES QUIZ</dt>
                  <dd>
                    {stats.quizDone}<span>/26 · {stats.quizTotal} questions</span>
                  </dd>
                </div>
              </dl>
            </div>

            <aside className="mocks-hero__card">
              <p className="eyebrow">Exam blueprint</p>
              <h2>
                One sitting. <em>134 minutes.</em>
              </h2>
              <ul className="mocks-blueprint">
                {MOCK_PARTS.map((part, i) => (
                  <li key={part.id}>
                    <span className="mocks-blueprint__num mono">0{i + 1}</span>
                    <div>
                      <strong>{part.label}</strong>
                      <small>
                        {part.sections
                          .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
                          .join(" + ")}{" "}
                        · {part.minutes} min
                      </small>
                    </div>
                    <span className="mono mocks-blueprint__min">{part.minutes}m</span>
                  </li>
                ))}
              </ul>
              <div className="mocks-hero__targets">
                <span className="mono">SUPERIOR ENGLISH TARGETS</span>
                <div>
                  <span>
                    <Mic size={13} /> S {SECTION_TARGETS.speaking}
                  </span>
                  <span>
                    <PenLine size={13} /> W {SECTION_TARGETS.writing}
                  </span>
                  <span>
                    <ListChecks size={13} /> R {SECTION_TARGETS.reading}
                  </span>
                  <span>
                    <Headphones size={13} /> L {SECTION_TARGETS.listening}
                  </span>
                </div>
              </div>
              <p className="mocks-hero__fine">
                <Sparkles size={14} /> Speaking and writing answers are scored on demand by a Gemini examiner via a
                server-side function. Estimates are unofficial practice guides.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="mocks-section" id="mocks">
        <div className="container">
          <div className="section-heading mocks-heading">
            <div className="section-heading__main">
              <p className="eyebrow">The five mock sets</p>
              <h2>
                Sit them in order, <em>or target a weakness.</em>
              </h2>
            </div>
            <p className="section-heading__lede">
              Each set is a complete exam: 33 Speaking, 3 Writing, 13 Reading and 18 Listening items, original and
              unseen elsewhere on this site. Difficulty climbs from Set 1 (foundation) to Set 5 (exam-hard).
            </p>
          </div>

          <div className="mock-grid">
            {MOCK_META.map((m) => {
              const attempt = attempts[m.id] ?? null;
              const st = statusLabel(attempt);
              const summary = attempt?.summary ?? null;
              const inProgress = st.tone === "progress";
              const done = st.tone === "done";
              return (
                <article className={`mock-card mock-card--${st.tone}`} key={m.id}>
                  <div className="mock-card__top">
                    <span className="mock-card__num mono">MOCK {String(m.number).padStart(2, "0")}</span>
                    <span className={`mock-card__status is-${st.tone}`}>
                      {done ? <CheckCircle2 size={14} /> : inProgress ? <Timer size={14} /> : <span className="mock-card__dot" />}
                      {st.label}
                    </span>
                  </div>
                  <h3 className="mock-card__title">
                    {m.title}
                    <em>.</em>
                  </h3>
                  <p className="mock-card__diff mono">
                    {m.difficulty} · 67 items · {MOCK_TOTAL_MINUTES}m
                  </p>
                  <p className="mock-card__blurb">{m.blurb}</p>
                  <p className="mock-card__focus">
                    <span className="mono">FOCUS</span> {m.focus}
                  </p>

                  {done && summary ? (
                    <div className="mock-card__result">
                      <div className="mock-card__result-head">
                        <Trophy size={14} />
                        <span>
                          Submitted {attempt.submittedAt ? formatWhen(attempt.submittedAt) : ""}
                          {attempt.autoSubmitted ? " · auto-submitted" : ""}
                        </span>
                      </div>
                      <div className="mock-card__scores">
                        {["speaking", "writing", "reading", "listening"].map((sec) => {
                          const s = summary.sections?.[sec];
                          const est = s?.estimate;
                          const target = s?.target ?? SECTION_TARGETS[sec];
                          const above = est !== null && est !== undefined && est >= target;
                          return (
                            <div key={sec} className={`mock-score${est === null || est === undefined ? " is-pending" : above ? " is-good" : " is-low"}`}>
                              <span className="mono">{sec.slice(0, 1).toUpperCase()}</span>
                              <strong>{est === null || est === undefined ? "—" : est}</strong>
                              <small className="mono">/{target}</small>
                            </div>
                          );
                        })}
                      </div>
                      {summary.pendingAi > 0 && (
                        <p className="mock-card__pending mono">
                          <Sparkles size={12} /> {summary.pendingAi} open answer{summary.pendingAi > 1 ? "s" : ""} awaiting AI score
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="mock-card__meta">
                      <span>
                        <Clock size={14} /> 3 parts · 78 / 24 / 32 min
                      </span>
                      <span>
                        <Sparkles size={14} /> On-demand AI scoring
                      </span>
                    </div>
                  )}

                  <Link to={`/mocks/${m.id}`} className={`btn ${done ? "btn--ghost" : "btn--ink"} mock-card__cta`}>
                    {done ? (
                      <>
                        Open report <ArrowUpRight size={16} />
                      </>
                    ) : inProgress ? (
                      <>
                        Resume mock <ArrowRight size={16} />
                      </>
                    ) : (
                      <>
                        Open briefing <ArrowRight size={16} />
                      </>
                    )}
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="mocks-rules-strip">
            <div>
              <Headphones size={18} />
              <strong>Audio plays once.</strong>
              <span>Answers unlock when the recording ends — no replays in a mock, replays in drills.</span>
            </div>
            <div>
              <Mic size={18} />
              <strong>Mic opens automatically.</strong>
              <span>Prep countdown, then a single take per speaking item, capped at the task limit.</span>
            </div>
            <div>
              <Clock size={18} />
              <strong>The clock keeps running.</strong>
              <span>One countdown per part; leave mid-mock and the time away still counts against that part.</span>
            </div>
            <div>
              <Sparkles size={18} />
              <strong>AI examiner, on demand.</strong>
              <span>Objective items mark instantly. Press “Score with AI” on any speaking or writing answer.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mocks-section mocks-section--drills" id="drills">
        <div className="container">
          <div className="section-heading mocks-heading">
            <div className="section-heading__main">
              <p className="eyebrow">Category drills · 26 task types</p>
              <h2>
                Drill one task type. <em>Then prove you know the rules.</em>
              </h2>
            </div>
            <p className="section-heading__lede">
              Every category gives you {DRILL_ITEMS_PER_CATEGORY} exam-styled practice items with replayable audio,
              unlimited re-records and AI feedback on open tasks, plus a {QUIZ_QUESTIONS_PER_CATEGORY}-question rules
              quiz. Practice is scored the moment you check; your progress is saved on this device.
            </p>
          </div>

          <div className="drill-groups">
            {DRILL_SECTIONS.map((sec) => {
              const cats = DRILL_CATEGORIES.filter((c) => c.section === sec.id);
              const icon =
                sec.id === "speaking" ? <Mic size={16} /> : sec.id === "writing" ? <PenLine size={16} /> : sec.id === "reading" ? <ListChecks size={16} /> : <Headphones size={16} />;
              return (
                <div className="drill-group" key={sec.id}>
                  <div className="drill-group__head">
                    <div>
                      <span className="eyebrow">
                        {icon} {sec.label} · target {sec.target}
                      </span>
                      <h3>
                        {cats.length} {sec.label.toLowerCase()} categories
                      </h3>
                    </div>
                    <span className="mono">
                      {cats.length} × {DRILL_ITEMS_PER_CATEGORY} items · {cats.length * QUIZ_QUESTIONS_PER_CATEGORY} quiz questions
                    </span>
                  </div>
                  <div className="drill-grid">
                    {cats.map((c) => {
                      const key = `${c.section}/${c.slug}`;
                      const p = drillProgress[key] ?? emptyProgress();
                      const done = Object.values(p.practice ?? {}).length;
                      const best = p.quizBest;
                      return (
                        <Link to={`/drills/${c.section}/${c.slug}`} className="drill-tile" key={key}>
                          <div className="drill-tile__top">
                            <strong>{c.label}</strong>
                            <ChevronRight size={17} aria-hidden="true" />
                          </div>
                          <p>{c.blurb}</p>
                          <div className="drill-tile__meta">
                            <span className={`drill-tag${done >= DRILL_ITEMS_PER_CATEGORY ? " is-done" : done > 0 ? " is-partial" : ""}`}>
                              {done >= DRILL_ITEMS_PER_CATEGORY ? <CheckCircle2 size={12} /> : <RotateCcw size={12} />}
                              Practice {Math.min(done, DRILL_ITEMS_PER_CATEGORY)}/{DRILL_ITEMS_PER_CATEGORY}
                            </span>
                            <span className={`drill-tag${best !== null && best !== undefined ? (best >= 80 ? " is-done" : " is-partial") : ""}`}>
                              <Trophy size={12} />
                              Quiz {best !== null && best !== undefined ? `${best}%` : "—"}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mocks-footnote">
            <strong>How the scores work.</strong> Objective tasks are auto-graded to PTE rules (FIB per blank, Reorder
            adjacent pairs, HCIW and MCQ-Multiple with negative marking, Write From Dictation per word). Speaking and
            writing answers get an on-demand AI examiner score out of 100. Each section blends your task-type percentages
            with the published weightings and maps the result onto the 10–90 scale — an unofficial practice estimate,
            not a Pearson score.
          </p>
        </div>
      </section>
    </div>
  );
}
