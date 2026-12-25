import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Headphones,
  Mic2,
  PenLine,
  Sparkles,
} from "lucide-react";
import {
  CROSSOVER_TASKS,
  EXAM_FACTS,
  NEXT_HOUR,
  PHASES,
  SECTION_META,
  SECTION_ORDER,
  SECTION_WEIGHTS,
  SOURCES,
  TARGETS,
  TRUTHS,
  WEIGHT_TAKEAWAYS,
} from "../data/landing.js";
import { PLAN_DAYS } from "../data/plan.js";
import {
  addDays,
  daysUntil,
  formatDate,
  formatShortDate,
  parseISODate,
  sprintDayFor,
  useExamDate,
  usePersistentState,
} from "../lib/hooks.js";
import { Marquee, Reveal, SectionHeading, WeightBars } from "../components/ui.jsx";

const SECTION_ICONS = {
  speaking: Mic2,
  writing: PenLine,
  reading: BookOpen,
  listening: Headphones,
};

const TOTAL_PLAN_ITEMS = PLAN_DAYS.reduce(
  (sum, day) => sum + day.blocks.reduce((s, b) => s + b.items.length, 0),
  0
);

function ScorecardRow({ id, index }) {
  const meta = SECTION_META[id];
  const Icon = SECTION_ICONS[id];
  return (
    <div className={`scorecard-row scorecard-row--${id}`}>
      <div className="scorecard-row__icon">
        <Icon size={18} strokeWidth={1.9} />
      </div>
      <div className="scorecard-row__name">
        <span className="mono">0{index + 1}</span>
        <strong>{meta.name}</strong>
      </div>
      <div className="scorecard-row__bar" aria-hidden="true">
        <span style={{ width: `${(meta.target / 90) * 100}%` }} />
      </div>
      <div className="scorecard-row__target">
        <strong>{meta.target}</strong>
        <span>/ 90</span>
      </div>
    </div>
  );
}

function Hero() {
  const [examDate, setExamDate] = useExamDate();
  const countdown = daysUntil(examDate);
  const day = sprintDayFor(examDate);
  const dateValue = parseISODate(examDate) ? examDate : "";

  return (
    <section className="hero-home">
      <div className="hero-home__decor" aria-hidden="true">
        <div className="hero-home__grid-lines" />
        <div className="hero-home__glow" />
        <div className="hero-home__stamp">
          <svg viewBox="0 0 200 200">
            <defs>
              <path
                id="stamp-circle"
                d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
              />
            </defs>
            <text>
              <textPath href="#stamp-circle" startOffset="0%">
                SPEAKING 88 · WRITING 85 · READING 70 · LISTENING 69 ·
              </textPath>
            </text>
          </svg>
          <Sparkles size={30} strokeWidth={1.4} />
        </div>
      </div>

      <div className="container hero-home__grid">
        <div className="hero-home__copy">
          <p className="eyebrow hero-home__eyebrow">
            <span className="live-dot" aria-hidden="true" />
            PTE Academic · Australian PR · 10-day sprint
          </p>
          <h1 className="hero-home__title">
            <span>Ten days</span>
            <span>
              to <em>Superior.</em>
            </span>
          </h1>
          <p className="hero-home__lede">
            The PTE Academic exam is one integrated system—not four separate
            tests. This is the complete playbook for hitting Australia&rsquo;s
            Superior English line in ten focused days: what to master, what to
            ignore, and how to stop leaving easy marks on the table.
          </p>
          <div className="hero-home__actions">
            <Link to="/plan" className="btn btn--ink btn--large">
              Start the 10-day plan <ArrowRight size={18} />
            </Link>
            <Link to="/speaking" className="btn btn--ghost btn--large">
              Explore the playbooks <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="hero-home__meta">
            <span>
              <i className="meta-dot" /> Built on Pearson&rsquo;s 2026 Score
              Guide
            </span>
            <span>
              <i className="meta-dot" /> Home Affairs thresholds · tests on/after
              7 Aug 2025
            </span>
          </div>
        </div>

        <aside className="scorecard" aria-label="Your Superior target scorecard">
          <div className="scorecard__top">
            <div>
              <p className="scorecard__kicker mono">TARGET SCORECARD</p>
              <h2>
                Superior
                <br />
                English
              </h2>
            </div>
            <div className="scorecard__badge" aria-label="Worth 20 PR points">
              <strong>20</strong>
              <span>PR points</span>
            </div>
          </div>

          <div className="scorecard__rule" aria-hidden="true">
            <span>Component minimums</span>
            <i />
            <span>Score / 90</span>
          </div>

          <div className="scorecard__rows">
            {SECTION_ORDER.map((id, i) => (
              <ScorecardRow key={id} id={id} index={i} />
            ))}
          </div>

          <div className="scorecard__note">
            <Sparkles size={15} />
            <p>
              Each band is a hard minimum. Miss one by a single point and the
              20 points are not awarded.
            </p>
          </div>

          <div className="scorecard__stub">
            <div className="scorecard__date">
              <label htmlFor="hero-exam-date">
                <CalendarDays size={16} />
                <span>Your exam date</span>
              </label>
              <input
                id="hero-exam-date"
                type="date"
                value={dateValue}
                onChange={(e) => setExamDate(e.target.value)}
              />
              <small>{formatDate(examDate)}</small>
            </div>
            <div className="scorecard__countdown" aria-live="polite">
              <strong>{countdown >= 0 ? countdown : "—"}</strong>
              <span>
                {countdown === 1
                  ? "day to go"
                  : countdown > 1
                    ? "days to go"
                    : countdown === 0
                      ? "exam day"
                      : "exam passed"}
              </span>
              {day !== null && (
                <em className="mono">Day {day} of 10</em>
              )}
            </div>
          </div>
        </aside>
      </div>

      <Marquee
        className="hero-home__marquee"
        items={[
          "Speaking 88",
          "Writing 85",
          "Reading 70",
          "Listening 69",
          "65–75 questions",
          "22 scored task types",
          "2 hr 15 min max",
          "One integrated score report",
        ]}
      />
    </section>
  );
}

function FactStrip() {
  return (
    <section className="home-facts" aria-label="Exam at a glance">
      <div className="container">
        <div className="home-facts__inner">
          <div className="home-facts__lead">
            <p className="eyebrow">The exam at a glance</p>
            <p>
              Three parts, one sitting. Timings vary slightly by test version.
            </p>
          </div>
          <div className="home-facts__stats">
            {EXAM_FACTS.map((fact) => (
              <div className="fact" key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="home-facts__source mono">
          Source: Pearson PTE Academic Score Guide 2026 &amp; test-format pages
        </p>
      </div>
    </section>
  );
}

function Integration() {
  return (
    <section className="home-integration section" id="integration">
      <div className="container">
        <div className="home-integration__grid">
          <Reveal className="home-integration__lead">
            <p className="eyebrow">The integrated-scoring cheat code</p>
            <h2>
              You are not sitting
              <br />
              four separate tests.
            </h2>
            <p className="home-integration__intro">
              One answer can be scored in two skill scores. That is why the
              fastest route to Superior is not &ldquo;study four subjects
              equally&rdquo;—it is mastering the handful of tasks that pay you
              twice.
            </p>
            <div className="home-integration__bigstat">
              <span className="bigstat__num">50%</span>
              <div>
                <strong>of Listening is scored while you speak.</strong>
                <p>
                  Summarize Group Discussion, Repeat Sentence and Retell Lecture
                  are Speaking tasks that also count toward Listening. Your
                  Listening score starts improving the moment your speaking
                  fluency does.
                </p>
              </div>
            </div>
            <Link to="/listening" className="text-link">
              See how Listening is really scored <ArrowRight size={16} />
            </Link>
          </Reveal>

          <div className="crossover-list">
            {CROSSOVER_TASKS.map((item, i) => (
              <Reveal
                key={item.task}
                className="crossover-row"
                delay={Math.min(i * 45, 220)}
              >
                <div className="crossover-row__index mono">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="crossover-row__body">
                  <div className="crossover-row__head">
                    <h3>{item.task}</h3>
                    <span className="crossover-row__split mono">{item.split}</span>
                  </div>
                  <div className="crossover-row__skills">
                    {item.scores.map((skill, idx) => (
                      <span key={skill} className={`skill-tag skill-tag--${skill.toLowerCase()}`}>
                        {skill}
                        {idx === 0 && <ArrowRight size={12} aria-hidden="true" />}
                      </span>
                    ))}
                    <span className="crossover-row__note">{item.note}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <p className="fineprint mono">
          Indicative average weightings from Pearson&rsquo;s Scoring Information
          for Teachers and Partners. Rounded; they guide priorities—they do not
          predict a score.
        </p>
      </div>
    </section>
  );
}

function Playbooks() {
  return (
    <section className="home-playbooks section section--soft" id="playbooks">
      <div className="container">
        <SectionHeading
          eyebrow="Four sections · four playbooks"
          title={
            <>
              Pick a section.
              <br />
              <em>Get its whole game.</em>
            </>
          }
          lede="Every playbook is a self-contained study site: exact task format, scoring rules, high-weight tactics, templates, cheat sheet, a 10-day micro-plan and a quiz to check your knowledge."
        >
          <div className="section-heading__badge">
            <span className="mono">TARGETS</span>
            <strong>88 · 85 · 70 · 69</strong>
          </div>
        </SectionHeading>

        <div className="playbook-grid">
          {SECTION_ORDER.map((id, i) => {
            const meta = SECTION_META[id];
            const Icon = SECTION_ICONS[id];
            return (
              <Reveal key={id} delay={i * 80}>
                <Link
                  to={meta.route}
                  className={`playbook-card playbook-card--${id}`}
                >
                  <div className="playbook-card__pattern" aria-hidden="true">
                    {id === "speaking" && (
                      <>
                        <i />
                        <i />
                        <i />
                        <i />
                      </>
                    )}
                    {id === "writing" && <span className="pc-cursor" />}
                    {id === "reading" && (
                      <>
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </>
                    )}
                    {id === "listening" && (
                      <div className="pc-eq">
                        {[42, 74, 28, 92, 58, 36, 80, 50, 64, 30, 86, 46].map(
                          (h, idx) => (
                            <b key={idx} style={{ height: `${h}%` }} />
                          )
                        )}
                      </div>
                    )}
                  </div>
                  <div className="playbook-card__top">
                    <span className="playbook-card__num mono">
                      {meta.number} / {meta.name}
                    </span>
                    <span className="playbook-card__icon">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                  </div>
                  <div className="playbook-card__score">
                    <span className="mono">TARGET</span>
                    <strong>{meta.target}</strong>
                  </div>
                  <div className="playbook-card__bottom">
                    <h3>{meta.tagline}</h3>
                    <p>{meta.short}</p>
                    <div className="playbook-card__foot">
                      <span>
                        <strong>{meta.topWeight}</strong> {meta.topLine}
                      </span>
                      <span className="playbook-card__go">
                        Open playbook <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function MockLabPromo() {
  const rows = [
    { n: "01", label: "5 full mock exams", body: "67 items each, in real delivery order, timed across the three official parts." },
    { n: "02", label: "26 category drills", body: "Fifty practice items per task type — replayable audio, re-records, instant marking." },
    { n: "03", label: "1,300 rules-quiz questions", body: "Fifty questions per category with a one-line rationale for every answer." },
    { n: "04", label: "AI examiner feedback", body: "On-demand scoring for every speaking and writing answer, served from a secure function." },
  ];
  return (
    <section className="section mockpromo" id="mock-lab">
      <div className="container">
        <div className="mockpromo__panel">
          <div className="mockpromo__lead">
            <p className="eyebrow eyebrow--light">New · Mock Exam Lab</p>
            <h2>
              Practice until it feels
              <br />
              like <em>test day.</em>
            </h2>
            <p className="mockpromo__lede">
              Five complete exam-shaped mocks, category drills for all 26 task types, rules quizzes and a Gemini examiner
              for speaking and writing — all in one place, with progress saved on this device.
            </p>
            <div className="mockpromo__actions">
              <Link to="/mocks" className="btn btn--lime btn--large">
                Open the Mock Exam Lab <ArrowRight size={17} />
              </Link>
              <Link to="/mocks?go=drills" className="btn btn--outline-light btn--large">
                Browse the 26 drills <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          <ul className="mockpromo__list">
            {rows.map((r) => (
              <li key={r.n}>
                <span className="mono">{r.n}</span>
                <div>
                  <strong>{r.label}</strong>
                  <p>{r.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function MarksExplorer() {
  const [active, setActive] = useState("speaking");
  const takeaway = WEIGHT_TAKEAWAYS[active];
  const meta = SECTION_META[active];
  const items = SECTION_WEIGHTS[active];
  const topCount = active === "speaking" ? 5 : 6;

  return (
    <section className="home-marks section" id="marks">
      <div className="container">
        <SectionHeading
          eyebrow="Where the marks actually live"
          title={
            <>
              Not all tasks are
              <br />
              created <em>equal.</em>
            </>
          }
          lede="Pearson publishes indicative average weightings for every task. Use them like a budget: spend your best energy where the score is. Select a section to see its weighting profile."
        />

        <Reveal className="marks-explorer">
          <div className="marks-explorer__tabs" role="tablist" aria-label="Section weighting profiles">
            {SECTION_ORDER.map((id) => {
              const Icon = SECTION_ICONS[id];
              const selected = active === id;
              const tabMeta = SECTION_META[id];
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`marks-tab-${id}`}
                  aria-selected={selected}
                  aria-controls={`marks-panel-${id}`}
                  className={`marks-tab marks-tab--${id}${selected ? " is-active" : ""}`}
                  onClick={() => setActive(id)}
                >
                  <span className="marks-tab__icon">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span className="marks-tab__label">
                    <strong>{tabMeta.name}</strong>
                    <small>Target {tabMeta.target}</small>
                  </span>
                  <span className="marks-tab__top mono">
                    Top task {tabMeta.topWeight}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className={`marks-explorer__panel marks-explorer__panel--${active}`}
            role="tabpanel"
            id={`marks-panel-${active}`}
            aria-labelledby={`marks-tab-${active}`}
            key={active}
          >
            <div className="marks-explorer__copy">
              <p className="eyebrow">{meta.name} · by section weight</p>
              <h3>{takeaway.headline}</h3>
              <p>{takeaway.body}</p>
              <div className="marks-explorer__stat">
                <strong>{takeaway.stat}</strong>
                <span>{takeaway.statLabel}</span>
              </div>
              <Link to={`${meta.route}?go=tasks`} className="btn btn--ink">
                Open the {meta.name} playbook <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="marks-explorer__chart">
              <div className="marks-explorer__chart-head mono">
                <span>Question type</span>
                <span>Share of {meta.name} score</span>
              </div>
              <WeightBars
                items={items.slice(0, topCount)}
                max={active === "speaking" ? 35 : 35}
              />
              <p className="marks-explorer__rest mono">
                {items.length > topCount
                  ? `+ ${items.length - topCount} smaller tasks make up the rest`
                  : "All Writing-weighted tasks shown"}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PlanPreview() {
  const [examDate] = useExamDate();
  const [progress] = usePersistentState("pte-plan-progress", {});
  const day = sprintDayFor(examDate);
  const displayDay = day ?? 1;
  const planDay = PLAN_DAYS.find((d) => d.day === displayDay) ?? PLAN_DAYS[0];
  const done = useMemo(
    () =>
      PLAN_DAYS.reduce(
        (sum, d) =>
          sum +
          d.blocks.reduce(
            (s, b, bi) =>
              s + b.items.filter((_, ii) => progress[`d${d.day}-b${bi}-i${ii}`]).length,
            0
          ),
        0
      ),
    [progress]
  );
  const pct = Math.round((done / TOTAL_PLAN_ITEMS) * 100);
  const exam = parseISODate(examDate);
  const start = exam ? addDays(exam, -10) : null;

  return (
    <section className="home-plan section" id="plan-preview">
      <div className="home-plan__noise" aria-hidden="true" />
      <div className="container home-plan__inner">
        <div className="home-plan__head">
          <div>
            <p className="eyebrow eyebrow--light">The 10-day operating system</p>
            <h2>
              Your ten days,
              <br />
              <em>mapped.</em>
            </h2>
          </div>
          <p className="home-plan__intro">
            Roughly three hours a day, built around the tasks that carry the
            marks. Three full simulations, one deliberate taper, and a short
            &ldquo;minimum dose&rdquo; version for the days when life happens.
          </p>
        </div>

        <div className="home-plan__phases">
          {PHASES.map((phase, i) => (
            <Reveal key={phase.days} className="phase-card" delay={i * 90}>
              <span className="phase-card__days mono">{phase.days}</span>
              <h3>{phase.title}</h3>
              <p>{phase.body}</p>
            </Reveal>
          ))}
        </div>

        <div className="home-plan__today">
          <div className="home-plan__today-main">
            <div className="today-label mono">
              <span className="live-dot live-dot--lime" aria-hidden="true" />
              {day !== null
                ? `Today · Day ${day} of 10`
                : "Your sprint starts here"}
              {start && (
                <span className="today-label__range">
                  {formatShortDate(start)} → {formatShortDate(exam)}
                </span>
              )}
            </div>
            <h3>
              <span className="mono">Day {planDay.day}</span> {planDay.title}
            </h3>
            <p>{planDay.summary}</p>
            <div className="home-plan__today-actions">
              <Link to={`/plan?day=${planDay.day}`} className="btn btn--lime">
                {day !== null ? "Open today's plan" : "Open Day 1"} <ArrowRight size={17} />
              </Link>
              <Link to="/plan" className="btn btn--outline-light">
                Full 10-day plan
              </Link>
            </div>
          </div>
          <div className="home-plan__today-side">
            <div className="today-progress">
              <div className="today-progress__meta">
                <span className="mono">SPRINT PROGRESS</span>
                <span className="mono">{pct}%</span>
              </div>
              <div className="today-progress__bar" aria-hidden="true">
                <span style={{ width: `${pct}%` }} />
              </div>
              <p>
                {done} of {TOTAL_PLAN_ITEMS} plan actions ticked off.{" "}
                {done === 0
                  ? "Day 1 is a full baseline mock—start there."
                  : done === TOTAL_PLAN_ITEMS
                    ? "Every box ticked. Go get it."
                    : "Keep the streak alive."}
              </p>
            </div>
            <div className="today-quote">
              <Sparkles size={17} />
              <p>
                &ldquo;You do not rise to the level of your goals. You fall to
                the level of your systems.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Truths() {
  return (
    <section className="home-truths section">
      <div className="container">
        <SectionHeading
          eyebrow="Four rules that protect easy marks"
          title={
            <>
              Know the rules of the
              <br />
              game <em>before</em> you play.
            </>
          }
          lede="Most lost points in PTE come from misunderstanding how the test works—not from a small vocabulary. These four facts are non-negotiable."
        />
        <div className="truth-grid">
          {TRUTHS.map((truth, i) => (
            <Reveal key={truth.title} className="truth-card" delay={i * 70}>
              <span className="truth-card__num mono">0{i + 1}</span>
              <h3>{truth.title}</h3>
              <p>{truth.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function NextHour() {
  return (
    <section className="home-next section section--soft">
      <div className="container">
        <div className="home-next__grid">
          <Reveal className="home-next__lead">
            <p className="eyebrow">No more analysis paralysis</p>
            <h2>
              What to do in
              <br />
              the <em>next hour.</em>
            </h2>
            <p>
              Do not try to boil the ocean. Four moves today put the whole
              sprint in motion—and give you a real baseline to beat.
            </p>
            <div className="home-next__badge">
              <span className="mono">THE ONLY QUOTA THAT MATTERS TODAY</span>
              <strong>Start. Finish one real task. Log it.</strong>
            </div>
          </Reveal>
          <div className="next-list">
            {NEXT_HOUR.map((step, i) => (
              <Reveal key={step.n} className="next-step" delay={i * 70}>
                <span className="next-step__num mono">{step.n}</span>
                <div className="next-step__body">
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
                <Link to={step.cta.to} className="next-step__link">
                  {step.cta.label} <ArrowRight size={16} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
        <p className="home-next__source mono">
          Official sources:{" "}
          {SOURCES.slice(0, 4).map((s, i) => (
            <span key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.label.split("—")[1]?.trim() ?? s.label}
              </a>
              {i < 3 ? " · " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="page page--home">
      <Hero />
      <FactStrip />
      <Integration />
      <Playbooks />
      <MockLabPromo />
      <MarksExplorer />
      <PlanPreview />
      <Truths />
      <NextHour />
    </div>
  );
}
