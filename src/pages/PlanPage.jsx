import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  Headphones,
  Layers,
  Mic2,
  PenLine,
  RotateCcw,
  Sparkles,
  Target,
} from "lucide-react";
import { EXAM_DAY, PLAN_DAYS, QUOTAS } from "../data/plan.js";
import {
  addDays,
  daysUntil,
  formatDate,
  formatShortDate,
  parseISODate,
  sprintDayFor,
  toISODate,
  useExamDate,
  usePersistentState,
  scrollToId,
} from "../lib/hooks.js";
import { Reveal } from "../components/ui.jsx";

const SECTION_LABELS = {
  speaking: "Speaking",
  writing: "Writing",
  reading: "Reading",
  listening: "Listening",
  review: "Review",
  all: "Full test",
};

const SECTION_ICONS = {
  speaking: Mic2,
  writing: PenLine,
  reading: BookOpen,
  listening: Headphones,
  review: RotateCcw,
  all: Layers,
};

export function planItemId(day, blockIndex, itemIndex) {
  return `d${day}-b${blockIndex}-i${itemIndex}`;
}

export function planDate(examDate, day) {
  const exam = parseISODate(examDate);
  if (!exam) return null;
  return addDays(exam, -(10 - day));
}

const ALL_ITEMS = PLAN_DAYS.flatMap((day) =>
  day.blocks.flatMap((block, bi) =>
    block.items.map((_, ii) => planItemId(day.day, bi, ii))
  )
);

function DayCard({ day, examDate, progress, toggle, todayDay }) {
  const date = planDate(examDate, day.day);
  const isToday = todayDay === day.day;
  const itemIds = day.blocks.flatMap((b, bi) =>
    b.items.map((_, ii) => planItemId(day.day, bi, ii))
  );
  const doneCount = itemIds.filter((id) => progress[id]).length;
  const complete = doneCount === itemIds.length;

  return (
    <article
      id={`day-${day.day}`}
      className={`plan-day${isToday ? " is-today" : ""}${
        complete ? " is-complete" : ""
      }`}
    >
      <header className="plan-day__head">
        <div className="plan-day__badge">
          <span className="mono">DAY</span>
          <strong>{String(day.day).padStart(2, "0")}</strong>
        </div>
        <div className="plan-day__title">
          <div className="plan-day__meta mono">
            {date && <span>{formatShortDate(date)}</span>}
            <span>{day.total}</span>
            {isToday && <em className="today-pill">Today</em>}
            {complete && (
              <em className="done-pill">
                <Check size={12} /> Complete
              </em>
            )}
          </div>
          <h2>{day.title}</h2>
          <p>{day.summary}</p>
        </div>
        <div className="plan-day__count mono" aria-label={`${doneCount} of ${itemIds.length} actions done`}>
          <strong>
            {doneCount}
            <span>/{itemIds.length}</span>
          </strong>
          <small>actions</small>
        </div>
      </header>

      <p className="plan-day__focus">
        <Target size={15} /> <span>{day.focus}</span>
      </p>

      <div className="plan-day__blocks">
        {day.blocks.map((block, bi) => {
          const Icon = SECTION_ICONS[block.section] ?? Layers;
          return (
            <div
              className={`plan-block plan-block--${block.section}`}
              key={`${day.day}-${bi}`}
            >
              <div className="plan-block__head">
                <span className="plan-block__label">
                  <Icon size={15} strokeWidth={2} />
                  {SECTION_LABELS[block.section]}
                </span>
                <span className="plan-block__time mono">{block.time}</span>
              </div>
              <ul className="plan-block__items">
                {block.items.map((item, ii) => {
                  const id = planItemId(day.day, bi, ii);
                  const checked = Boolean(progress[id]);
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        className={`plan-check${checked ? " is-checked" : ""}`}
                        onClick={() => toggle(id)}
                      >
                        <span className="plan-check__box" aria-hidden="true">
                          {checked && <Check size={13} strokeWidth={3} />}
                        </span>
                        <span className="plan-check__text">{item}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      <footer className="plan-day__foot">
        <span className="plan-day__foot-label mono">Minimum dose</span>
        <p>{day.minimum}</p>
        <Link to="/plan?day=exam" className="plan-day__exam-link">
          Exam-day playbook <ArrowUpRight size={14} />
        </Link>
      </footer>
    </article>
  );
}

export default function PlanPage() {
  const [examDate, setExamDate] = useExamDate();
  const [progress, setProgress] = usePersistentState("pte-plan-progress", {});
  const [searchParams] = useSearchParams();
  const [jumpOpen, setJumpOpen] = useState(false);
  const didJump = useRef(false);

  const todayDay = sprintDayFor(examDate);
  const countdown = daysUntil(examDate);
  const done = useMemo(
    () => ALL_ITEMS.filter((id) => progress[id]).length,
    [progress]
  );
  const pct = Math.round((done / ALL_ITEMS.length) * 100);
  const exam = parseISODate(examDate);
  const startDate = exam ? addDays(exam, -10) : null;
  const dateValue = exam ? examDate : "";

  const toggle = (id) => {
    setProgress((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id];
      else next[id] = true;
      return next;
    });
  };

  const reset = () => {
    if (
      window.confirm(
        "Reset all ticked plan actions? This cannot be undone."
      )
    ) {
      setProgress({});
    }
  };

  useEffect(() => {
    if (didJump.current) return;
    const target = searchParams.get("day");
    if (!target) return;
    const id = target === "exam" ? "exam-day" : `day-${target}`;
    didJump.current = true;
    const t = window.setTimeout(() => scrollToId(id, { offset: 92 }), 220);
    return () => window.clearTimeout(t);
  }, [searchParams]);

  const jumpTo = (id) => {
    setJumpOpen(false);
    scrollToId(id, { offset: 92 });
  };

  return (
    <div className="page page--plan">
      <section className="plan-hero">
        <div className="plan-hero__decor" aria-hidden="true">
          <span className="plan-hero__ring plan-hero__ring--1" />
          <span className="plan-hero__ring plan-hero__ring--2" />
          <span className="plan-hero__grid" />
        </div>
        <div className="container plan-hero__grid">
          <div className="plan-hero__copy">
            <p className="eyebrow">
              <span className="live-dot" aria-hidden="true" />
              The 10-day operating system
            </p>
            <h1>
              Ten days.
              <br />
              One clear <em>order.</em>
            </h1>
            <p className="plan-hero__lede">
              About three focused hours a day, sequenced around how PTE
              actually pays marks. Tick off each action as you go—your progress
              is saved in this browser, and the plan reshuffles its dates around
              whatever exam date you choose.
            </p>
            <div className="plan-hero__pills">
              <span><strong>3</strong> full simulations</span>
              <span><strong>1</strong> deliberate taper</span>
              <span><strong>10</strong> minimum-dose fallbacks</span>
            </div>
          </div>

          <aside className="plan-control" aria-label="Plan controls and progress">
            <div className="plan-control__top">
              <label htmlFor="plan-exam-date">
                <CalendarDays size={16} /> Exam date
              </label>
              <input
                id="plan-exam-date"
                type="date"
                value={dateValue}
                onChange={(e) => setExamDate(e.target.value)}
              />
              <p className="plan-control__date">
                {exam ? (
                  <>
                    <strong>{formatDate(exam)}</strong>
                    <span>
                      {countdown > 10
                        ? `Sprint starts ${formatShortDate(startDate)}`
                        : countdown >= 0
                          ? countdown === 0
                            ? "It's exam day. You're ready."
                            : `${countdown} ${countdown === 1 ? "day" : "days"} to go · Day ${todayDay ?? 10} of 10`
                          : "That date has passed — choose a new exam date."}
                    </span>
                  </>
                ) : (
                  <span>Pick a date to anchor your plan.</span>
                )}
              </p>
            </div>

            <div className="plan-control__progress">
              <div className="plan-progress__ring" style={{ "--pct": `${pct * 3.6}deg` }}>
                <div>
                  <strong>{pct}%</strong>
                  <small>done</small>
                </div>
              </div>
              <div className="plan-progress__copy">
                <p className="mono">SPRINT PROGRESS</p>
                <strong>
                  {done} of {ALL_ITEMS.length} actions
                </strong>
                <p>
                  {done === 0
                    ? "Start with Day 1: baseline mock + error log."
                    : done === ALL_ITEMS.length
                      ? "Plan complete. Trust your preparation."
                      : "Every tick is one less thing to think about on exam day."}
                </p>
              </div>
            </div>
            <button
              type="button"
              className="plan-control__reset"
              onClick={reset}
              disabled={done === 0}
            >
              <RotateCcw size={13} /> Reset progress
            </button>
          </aside>
        </div>
      </section>

      <section className="plan-quotas" aria-label="Ten-day practice quotas">
        <div className="container">
          <div className="plan-quotas__head">
            <div>
              <p className="eyebrow">The only numbers that matter</p>
              <h2>Ten-day practice quotas</h2>
            </div>
            <p>
              Volume targets across the whole sprint, not per day. Quality
              beats raw count: review every error and redo the misses.
            </p>
          </div>
          <div className="quota-grid">
            {QUOTAS.map((q, i) => (
              <Reveal key={q.task} className="quota-card" delay={i * 50}>
                <span className="quota-card__num mono">0{i + 1}</span>
                <strong>{q.count}</strong>
                <h3>{q.task}</h3>
                <p>{q.why}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="plan-body container">
        <aside className="plan-rail" aria-label="Jump to day">
          <div className="plan-rail__sticky">
            <p className="plan-rail__label mono">JUMP TO</p>
            <nav className="plan-rail__nav">
              {PLAN_DAYS.map((d) => {
                const date = planDate(examDate, d.day);
                const active = todayDay === d.day;
                return (
                  <button
                    key={d.day}
                    type="button"
                    className={`plan-rail__item${active ? " is-today" : ""}`}
                    onClick={() => jumpTo(`day-${d.day}`)}
                  >
                    <span className="mono">Day {String(d.day).padStart(2, "0")}</span>
                    <small>{d.title}</small>
                    <em>{date ? formatShortDate(date) : ""}</em>
                  </button>
                );
              })}
              <button
                type="button"
                className="plan-rail__item plan-rail__item--exam"
                onClick={() => jumpTo("exam-day")}
              >
                <span className="mono">Exam day</span>
                <small>Execute &amp; stay calm</small>
                <em>{exam ? formatShortDate(exam) : ""}</em>
              </button>
            </nav>
          </div>
        </aside>

        <div className="plan-days">
          {countdown < 0 && (
            <div className="plan-alert">
              <CalendarDays size={18} />
              <p>
                The exam date above is in the past, so the plan dates are
                illustrative. Choose your new exam date at the top to align the
                ten days.
              </p>
            </div>
          )}
          {countdown > 10 && startDate && (
            <div className="plan-alert plan-alert--calm">
              <Sparkles size={18} />
              <p>
                You have {countdown} days until exam day. Day 1 is{" "}
                <strong>{formatDate(startDate)}</strong>—these ten days are
                built to sit right before the exam.
              </p>
            </div>
          )}

          <div className="plan-days__intro">
            <p className="eyebrow">Day by day</p>
            <h2>The ten-day sprint</h2>
            <p>
              Each day shows a full version and a minimum dose. Do the full
              version when you can; on a bad day, do the minimum and keep the
              streak alive.
            </p>
          </div>

          {PLAN_DAYS.map((day, i) => (
            <Reveal key={day.day} delay={Math.min(i * 20, 80)}>
              <DayCard
                day={day}
                examDate={examDate}
                progress={progress}
                toggle={toggle}
                todayDay={todayDay}
              />
            </Reveal>
          ))}

          <section id="exam-day" className="exam-day">
            <div className="exam-day__head">
              <div>
                <p className="eyebrow eyebrow--light">{EXAM_DAY.title}</p>
                <h2>{EXAM_DAY.subtitle}</h2>
              </div>
              <div className="exam-day__stamp mono">
                <span>{exam ? formatShortDate(exam) : "EXAM DAY"}</span>
                <strong>GO TIME</strong>
              </div>
            </div>
            <div className="exam-timeline">
              {EXAM_DAY.timeline.map((step, i) => (
                <div className="exam-step" key={step.title}>
                  <span className="exam-step__num mono">0{i + 1}</span>
                  <span className="exam-step__time mono">{step.time}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              ))}
            </div>
            <div className="exam-day__foot">
              <div className="exam-pack">
                <p className="mono">PACK TONIGHT</p>
                <div className="exam-pack__chips">
                  <span>Valid ID</span>
                  <span>Booking confirmation</span>
                  <span>Water bottle</span>
                  <span>Directions &amp; arrival buffer</span>
                </div>
              </div>
              <Link to="/speaking" className="btn btn--lime">
                Final cheat sheets <ArrowUpRight size={16} />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
