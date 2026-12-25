import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Lightbulb,
  ListChecks,
  RotateCcw,
  Target,
  X,
} from "lucide-react";
import { loadDrillBank } from "../data/drills/index.js";
import {
  DRILL_SECTIONS,
  DRILL_CATEGORIES,
  findCategory,
} from "../data/mocks/categories.js";
import { CATEGORY_QUIZZES } from "../data/drills/quizzes.js";
import { TASK_INFO } from "../data/mocks/manifest.js";
import { usePersistentState } from "../lib/hooks.js";
import { AI_KEY, DRILL_KEY, aiKey } from "../lib/mockStore.js";
import { putRecording, recordingKey } from "../lib/audioStore.js";
import {
  UNSCORED_TYPES,
  correctAnswerText,
  gradeItem,
  isAnswered,
} from "../lib/grading.js";
import ItemView from "../components/exam/ItemView.jsx";
import ScorePanel from "../components/exam/ScorePanel.jsx";
import Quiz from "../components/Quiz.jsx";

const SECTION_LABEL = { speaking: "Speaking", writing: "Writing", reading: "Reading", listening: "Listening" };

function emptyProgress() {
  return { practice: {}, quizBest: null, quizAttempts: 0, quizLast: null };
}

function statusFor(entry) {
  if (!entry) return "todo";
  if (entry.result === "ai") return "done";
  if (entry.result === "unscored") return "done";
  if (entry.earned === entry.max) return "correct";
  if (entry.earned > 0) return "partial";
  return "wrong";
}

export default function DrillPage() {
  const { section, category: slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const category = findCategory(section, slug);
  const key = category ? `${category.section}/${category.slug}` : "";
  const tab = searchParams.get("tab") === "quiz" ? "quiz" : "practice";

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [revealed, setRevealed] = useState({});
  const [progressMap, setProgressMap] = usePersistentState(DRILL_KEY, {});
  const [aiFeedback, setAiFeedback] = usePersistentState(AI_KEY, {});
  const mainRef = useRef(null);

  useEffect(() => {
    let active = true;
    setItems([]);
    setLoading(true);
    setLoadError("");
    setIndex(0);
    setAnswers({});
    setRevealed({});
    loadDrillBank(section, slug)
      .then((all) => {
        if (active) setItems(all);
      })
      .catch((e) => {
        if (active) setLoadError(e?.message ?? "Could not load practice items.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [section, slug]);
  const progress = progressMap[key] ?? emptyProgress();
  const practiceProgress = progress.practice ?? {};
  const quizQuestions = CATEGORY_QUIZZES[key] ?? [];
  const sectionMeta = DRILL_SECTIONS.find((s) => s.id === section) ?? null;

  const current = items[index] ?? null;
  const currentKey = current ? `${current.setId}:${current.id}` : "";
  const value = answers[currentKey];
  const isRevealed = Boolean(revealed[currentKey]);
  const isObjective = current
    ? !UNSCORED_TYPES.has(current.type) && gradeItem(current, undefined).open === false
    : false;
  const isUnscored = current ? UNSCORED_TYPES.has(current.type) : false;
  const recordedCount = items.filter((it) => {
    const p = practiceProgress[`${it.setId}:${it.id}`];
    return p && (p.result === "ai" || p.result === "unscored");
  }).length;

  const setPractice = useCallback(
    (itemKey, entry) => {
      setProgressMap((prev) => {
        const cur = prev[key] ?? emptyProgress();
        return {
          ...prev,
          [key]: {
            ...cur,
            practice: { ...(cur.practice ?? {}), [itemKey]: { ...entry, updatedAt: new Date().toISOString() } },
          },
        };
      });
    },
    [key, setProgressMap]
  );

  const finishOpen = useCallback(
    (item, itemKey, result) => {
      setAiFeedback((prev) => ({ ...prev, [aiKey("drill", item.id)]: { ...result, scoredAt: new Date().toISOString() } }));
      setPractice(itemKey, { result: "ai", score: result.score });
    },
    [setAiFeedback, setPractice]
  );

  if (!category || !sectionMeta) {
    return (
      <div className="page page--exam">
        <section className="exam-missing container">
          <p className="eyebrow">Drills</p>
          <h1>
            That drill <em>doesn’t exist.</em>
          </h1>
          <p>Pick one of the 26 task categories from the Mock Lab to start practising.</p>
          <Link to="/mocks?go=drills" className="btn btn--ink">
            <ArrowLeft size={16} /> Back to the Mock Lab
          </Link>
        </section>
      </div>
    );
  }

  const go = (next) => {
    setIndex(Math.max(0, Math.min(items.length - 1, next)));
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const checkObjective = () => {
    if (!current || isRevealed) return;
    const base = gradeItem(current, value);
    if (!isAnswered(current, value) && !(Array.isArray(value) && value.length > 0)) return;
    setRevealed((prev) => ({ ...prev, [currentKey]: true }));
    setPractice(currentKey, { result: "objective", earned: base.earned, max: base.max });
  };

  const clearItem = () => {
    setAnswers((prev) => ({ ...prev, [currentKey]: undefined }));
    setRevealed((prev) => ({ ...prev, [currentKey]: false }));
  };

  const practiceDone = items.filter((it) => practiceProgress[`${it.setId}:${it.id}`]).length;
  const allDone = items.length > 0 && practiceDone === items.length;

  const currentAI = aiFeedback[aiKey("drill", current?.id ?? "")] ?? null;
  const currentEntry = practiceProgress[currentKey];
  const baseResult = current && isObjective && isRevealed ? gradeItem(current, value) : null;

  const setTab = (next) => {
    const params = new URLSearchParams(searchParams);
    if (next === "quiz") params.set("tab", "quiz");
    else params.delete("tab");
    setSearchParams(params, { replace: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const onQuizFinish = (score, total) => {
    const pct = Math.round((score / total) * 100);
    setProgressMap((prev) => {
      const cur = prev[key] ?? emptyProgress();
      const prevBest = cur.quizBest ?? -1;
      return {
        ...prev,
        [key]: {
          ...cur,
          quizBest: Math.max(prevBest, pct),
          quizLast: { score, total, pct, at: new Date().toISOString() },
          quizAttempts: (cur.quizAttempts ?? 0) + 1,
        },
      };
    });
  };

  const siblings = DRILL_CATEGORIES.filter((c) => c.section === category.section);
  const currentPos = siblings.findIndex((c) => c.slug === category.slug);

  return (
    <div className="page page--exam drill-page">
      <section className="drill-hero">
        <div className="container">
          <Link to="/mocks?go=drills" className="back-link">
            <ArrowLeft size={15} /> All drills
          </Link>
          <div className="drill-hero__grid">
            <div>
              <p className="eyebrow">
                {SECTION_LABEL[category.section]} drill · {category.label}
              </p>
              <h1 className="drill-hero__title">
                {category.label} <em>lab.</em>
              </h1>
              <p className="drill-hero__lede">{category.blurb}</p>
              <div className="brief-hero__chips">
                <span className="exam-chip mono">{items.length || 50} practice items · exam-style drill bank</span>
                <span className="exam-chip mono">{quizQuestions.length}-question rules quiz</span>
                <span className="exam-chip mono">
                  Target {sectionMeta.target} · {SECTION_LABEL[category.section]}
                </span>
              </div>
            </div>
            <div className="drill-hero__side">
              <div className="drill-progress-card">
                <div>
                  <span className="mono">PRACTICE</span>
                  <strong>
                    {practiceDone}
                    <small>/{items.length || 50}</small>
                  </strong>
                </div>
                <div>
                  <span className="mono">QUIZ BEST</span>
                  <strong>
                    {progress.quizBest === null || progress.quizBest === undefined ? "—" : `${progress.quizBest}%`}
                  </strong>
                </div>
              </div>
              <div className="segmented" role="tablist" aria-label="Drill mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "practice"}
                  className={`segmented__btn${tab === "practice" ? " is-active" : ""}`}
                  onClick={() => setTab("practice")}
                >
                  <Target size={15} /> Practice
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "quiz"}
                  className={`segmented__btn${tab === "quiz" ? " is-active" : ""}`}
                  onClick={() => setTab("quiz")}
                >
                  <ClipboardList size={15} /> Rules quiz
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="drill-section">
        <div className="container">
          {tab === "practice" && (
            <>
              {loadError && (
                <p className="drill-error" role="alert">
                  Could not load the practice items: {loadError}. Reload the page to try again.
                </p>
              )}
              {loading && !loadError && <p className="exam-loading mono">Loading practice items…</p>}

              {!loading && !loadError && items.length === 0 && (
                <p className="drill-error">No practice items are available for this category yet.</p>
              )}

              {!loading && current && (
                <div className="drill-layout">
                  <div>
                    <div className="drill-stepper" role="tablist" aria-label="Practice items">
                      {items.map((it, i) => {
                        const entry = practiceProgress[`${it.setId}:${it.id}`];
                        const st = statusFor(entry);
                        return (
                          <button
                            key={`${it.setId}:${it.id}`}
                            type="button"
                            role="tab"
                            aria-selected={i === index}
                            className={`drill-step${i === index ? " is-active" : ""} is-${st}`}
                            onClick={() => go(i)}
                          >
                            <span className="drill-step__num mono">{String(i + 1).padStart(2, "0")}</span>
                            <span className="drill-step__label">
                              <strong>Drill {String(it.drillNumber).padStart(2, "0")}</strong>
                              <small>{TASK_INFO[it.type]?.title ?? it.type}</small>
                            </span>
                            <span className="drill-step__mark" aria-hidden="true">
                              {st === "correct" || st === "done" ? (
                                <Check size={15} />
                              ) : st === "partial" ? (
                                <span className="mono">{entry.earned}/{entry.max}</span>
                              ) : st === "wrong" ? (
                                <X size={15} />
                              ) : null}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <article className="drill-card" ref={mainRef}>
                      <header className="drill-card__head">
                        <div>
                          <p className="mono drill-card__kicker">
                            Item {index + 1} of {items.length} · Drill bank
                          </p>
                          <h2>{TASK_INFO[current.type]?.title ?? category.label}</h2>
                          <p className="drill-card__instruction">
                            {isObjective
                              ? "Practice mode: the audio replays as often as you need. Answer, then check."
                              : isUnscored
                                ? "Warm-up only — rehearse your opener at a natural pace. It is not scored."
                                : "Practice mode: re-record or edit as often as you like, then request AI examiner feedback."}
                          </p>
                        </div>
                        {isRevealed && baseResult && (
                          <span
                            className={`drill-score-pill ${
                              baseResult.earned === baseResult.max
                                ? "is-good"
                                : baseResult.earned > 0
                                  ? "is-mid"
                                  : "is-bad"
                            }`}
                          >
                            <strong className="mono">
                              {baseResult.earned}/{baseResult.max}
                            </strong>
                            <small>{baseResult.detail}</small>
                          </span>
                        )}
                      </header>

                      <ItemView
                        key={currentKey}
                        item={current}
                        setId={current.setId}
                        mode="drill"
                        value={value}
                        onChange={(next) =>
                          setAnswers((prev) => ({ ...prev, [`${current.setId}:${current.id}`]: next }))
                        }
                        revealed={isRevealed}
                        onRecorded={(blob) => {
                          putRecording(recordingKey("drill", current.id), blob);
                          if (isUnscored) {
                            setPractice(currentKey, { result: "unscored" });
                          }
                        }}
                      />

                      {isObjective && !isRevealed && (
                        <div className="drill-actions">
                          <button
                            type="button"
                            className="btn btn--ink"
                            onClick={checkObjective}
                            disabled={value === undefined || (Array.isArray(value) && value.length === 0)}
                            data-testid="drill-check"
                          >
                            <Check size={16} /> Check answer
                          </button>
                          <button type="button" className="btn btn--ghost" onClick={clearItem}>
                            <RotateCcw size={15} /> Clear
                          </button>
                          <span className="mono drill-actions__hint">One attempt per practice item — check when ready.</span>
                        </div>
                      )}

                      {isObjective && isRevealed && baseResult && (
                        <div
                          className={`drill-result ${
                            baseResult.earned === baseResult.max
                              ? "is-good"
                              : baseResult.earned > 0
                                ? "is-mid"
                                : "is-bad"
                          }`}
                          role="status"
                        >
                          <div className="drill-result__head">
                            {baseResult.earned === baseResult.max ? (
                              <CheckCircle2 size={20} />
                            ) : (
                              <Lightbulb size={20} />
                            )}
                            <strong>
                              {baseResult.earned === baseResult.max
                                ? "Correct — full marks."
                                : baseResult.earned > 0
                                  ? `Partial credit — ${baseResult.earned} of ${baseResult.max}.`
                                  : "Not quite this time."}
                            </strong>
                            <span className="mono">{baseResult.detail}</span>
                          </div>
                          {current.type !== "write-from-dictation" && current.type !== "highlight-incorrect-words" && (
                            <p className="drill-result__answer">
                              <span className="mono">CORRECT ANSWER</span> {correctAnswerText(current)}
                            </p>
                          )}
                          {current.type === "highlight-incorrect-words" && (
                            <p className="drill-result__answer">
                              <span className="mono">MISMATCHED WORDS</span> {correctAnswerText(current)}
                            </p>
                          )}
                          {current.explanation && <p className="drill-result__why">{current.explanation}</p>}
                          <div className="drill-result__foot">
                            {index < items.length - 1 ? (
                              <button type="button" className="btn btn--ink" onClick={() => go(index + 1)}>
                                Next practice item <ArrowRight size={16} />
                              </button>
                            ) : (
                              <button type="button" className="btn btn--ink" onClick={() => setTab("quiz")}>
                                Finish with the rules quiz <ArrowRight size={16} />
                              </button>
                            )}
                          </div>
                        </div>
                      )}

                      {!isObjective && !isUnscored && (
                        <div className="drill-open">
                          <ScorePanel
                            item={current}
                            setId={null}
                            context="drill"
                            value={value}
                            feedback={currentAI}
                            onFeedback={(result) => finishOpen(current, currentKey, result)}
                          />
                          {currentAI && index < items.length - 1 && (
                            <div className="drill-result__foot">
                              <button type="button" className="btn btn--ink" onClick={() => go(index + 1)}>
                                Next practice item <ArrowRight size={16} />
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      {isUnscored && currentEntry && (
                        <div className="drill-result is-good" role="status">
                          <div className="drill-result__head">
                            <CheckCircle2 size={20} />
                            <strong>Warm-up recorded.</strong>
                            <span className="mono">Unscored</span>
                          </div>
                          <p className="drill-result__why">
                            Personal Introduction carries no marks — use it to check microphone level and find a calm, natural
                            pace. The scored Speaking tasks are where the 88 target is won.
                          </p>
                          <div className="drill-result__foot">
                            {index < items.length - 1 ? (
                              <button type="button" className="btn btn--ink" onClick={() => go(index + 1)}>
                                Next practice item <ArrowRight size={16} />
                              </button>
                            ) : (
                              <button type="button" className="btn btn--ink" onClick={() => setTab("quiz")}>
                                Finish with the rules quiz <ArrowRight size={16} />
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </article>

                    {allDone && (
                      <div className="drill-complete">
                        <CheckCircle2 size={20} />
                        <div>
                          <strong>All {items.length} practice items attempted.</strong>
                          <p>Lock it in with the {quizQuestions.length}-question rules quiz for this category.</p>
                        </div>
                        <button type="button" className="btn btn--ink btn--small" onClick={() => setTab("quiz")}>
                          Open rules quiz <ArrowRight size={15} />
                        </button>
                      </div>
                    )}
                  </div>

                  <aside className="drill-rail">
                    <div className="drill-rail__card">
                      <p className="eyebrow">Category rules</p>
                      <h3>What earns marks</h3>
                      <p className="drill-rail__blurb">{category.blurb}</p>
                      <Link to={`/${category.section}?go=tasks`} className="text-link">
                        Open the {SECTION_LABEL[category.section]} playbook →
                      </Link>
                    </div>
                    <div className="drill-rail__card">
                      <p className="eyebrow">Practice set</p>
                      <ul className="drill-rail__list">
                        {items.map((it, i) => (
                          <li key={`${it.setId}:${it.id}`}>
                            <button type="button" onClick={() => go(i)} className={i === index ? "is-current" : ""}>
                              <span className="mono">{String(i + 1).padStart(2, "0")}</span> Drill {String(it.drillNumber).padStart(2, "0")}
                              {practiceProgress[`${it.setId}:${it.id}`]?.result === "objective" && (
                                <em className="mono">
                                  {practiceProgress[`${it.setId}:${it.id}`].earned}/
                                  {practiceProgress[`${it.setId}:${it.id}`].max}
                                </em>
                              )}
                            </button>
                          </li>
                        ))}
                      </ul>
                      {items.length > 0 && (
                        <button
                          type="button"
                          className="btn btn--ghost btn--small"
                          onClick={() => {
                            setAnswers({});
                            setRevealed({});
                            setIndex(0);
                            setProgressMap((prev) => ({
                              ...prev,
                              [key]: {
                                ...(prev[key] ?? emptyProgress()),
                                practice: Object.fromEntries(
                                  Object.entries(prev[key]?.practice ?? {}).filter(
                                    ([k]) => !items.some((it) => `${it.setId}:${it.id}` === k)
                                  )
                                ),
                              },
                            }));
                            window.scrollTo({ top: 0, behavior: "instant" });
                          }}
                        >
                          <RotateCcw size={14} /> Reset practice
                        </button>
                      )}
                    </div>
                  </aside>
                </div>
              )}

              <nav className="drill-siblings" aria-label="Other categories in this section">
                <span className="mono">MORE {SECTION_LABEL[category.section].toUpperCase()} DRILLS</span>
                <div>
                  {siblings.map((c) => (
                    <Link
                      key={c.slug}
                      to={`/drills/${c.section}/${c.slug}`}
                      className={`drill-chip${c.slug === category.slug ? " is-active" : ""}`}
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </nav>
            </>
          )}

          {tab === "quiz" && (
            <div className="drill-quiz">
              <div className="drill-quiz__head">
                <div>
                  <p className="eyebrow">Rules quiz · {category.label}</p>
                  <h2>
                    {quizQuestions.length || 50} questions. <em>Know the rules cold.</em>
                  </h2>
                  <p>
                    Every question is auto-marked with a one-line rationale. Aim for {quizQuestions.length || 50}/
                    {quizQuestions.length || 50} before you spend time drilling technique — most lost marks come from
                    misunderstanding how a task is scored.
                  </p>
                </div>
                {progress.quizBest !== null && progress.quizBest !== undefined && (
                  <div className="drill-quiz__best">
                    <span className="mono">BEST SCORE</span>
                    <strong>{progress.quizBest}%</strong>
                    <small className="mono">
                      {progress.quizAttempts} attempt{progress.quizAttempts === 1 ? "" : "s"}
                    </small>
                  </div>
                )}
              </div>
              {quizQuestions.length > 0 ? (
                <div className="drill-quiz__card">
                  <Quiz
                    key={key}
                    questions={quizQuestions}
                    sectionName={category.label}
                    onFinish={onQuizFinish}
                  />
                </div>
              ) : (
                <p className="drill-error">No quiz questions are available for this category yet.</p>
              )}
              <div className="drill-quiz__foot">
                <button type="button" className="btn btn--ghost" onClick={() => setTab("practice")}>
                  <ArrowLeft size={15} /> Back to the {items.length || 50} practice items
                </button>
                <span className="mono">
                  {currentPos + 1} of {siblings.length} {SECTION_LABEL[category.section]} categories
                </span>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
