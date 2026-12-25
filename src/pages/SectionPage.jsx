import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lightbulb,
  ListChecks,
  ShieldAlert,
  Sparkles,
  Target,
  TriangleAlert,
  XCircle,
  Zap,
} from "lucide-react";
import SECTIONS from "../data/sections.js";
import { scrollToId } from "../lib/hooks.js";
import {
  CopyButton,
  Marquee,
  Reveal,
  SectionHeading,
  WeightBars,
} from "../components/ui.jsx";
import Quiz from "../components/Quiz.jsx";

const NAV_SECTIONS = [
  { id: "playbook", label: "Playbook" },
  { id: "weights", label: "Weight map" },
  { id: "tasks", label: "Task guide" },
  { id: "toolkit", label: "Toolkit" },
  { id: "plan", label: "10-day plan" },
  { id: "quiz", label: "Quiz" },
  { id: "pitfalls", label: "Pitfalls" },
];

const PRIORITY_TONE = {
  Critical: "hot",
  High: "mid",
  Medium: "low",
  Low: "low",
  "Warm-up": "low",
};

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const line = 170;
        let current = ids[0];
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= line) current = id;
        }
        setActive(current);
      });
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [ids]);
  return active;
}

function Subnav({ active }) {
  const [open, setOpen] = useState(false);

  const go = (id) => {
    setOpen(false);
    scrollToId(id, { offset: 128 });
  };

  return (
    <div className="subnav">
      <div className="container subnav__inner">
        <span className="subnav__label mono">ON THIS PAGE</span>
        <div className={`subnav__links${open ? " is-open" : ""}`}>
          {NAV_SECTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`subnav__link${active === item.id ? " is-active" : ""}`}
              onClick={() => go(item.id)}
              aria-current={active === item.id ? "true" : undefined}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            className={`subnav__link${
              active === "sources" ? " is-active" : ""
            }`}
            onClick={() => go("sources")}
          >
            Sources
          </button>
        </div>
        <button
          type="button"
          className="subnav__toggle"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          Jump to <ChevronDown size={15} />
        </button>
      </div>
    </div>
  );
}

function SectionHero({ section }) {
  const { meta } = section;
  const verdict = meta.verdict;
  return (
    <section className={`sec-hero sec-hero--${section.id}`}>
      <div className="sec-hero__decor" aria-hidden="true">
        <div className="sec-hero__gridlines" />
        <div className="sec-hero__motif" />
      </div>

      <div className="container sec-hero__grid">
        <div className="sec-hero__copy">
          <Link to="/" className="back-link">
            <ArrowLeft size={15} /> All playbooks
          </Link>
          <p className="eyebrow sec-hero__eyebrow">
            <span className="live-dot" aria-hidden="true" />
            {meta.kicker}
          </p>
          <h1 className="sec-hero__title">
            <span>{meta.headline[0]}</span>
            <span>
              <em>{meta.headline[1]}</em>
            </span>
          </h1>
          <p className="sec-hero__lede">{meta.lede}</p>

          <div className="sec-hero__verdict">
            <Sparkles size={18} />
            <div>
              <p className="sec-hero__quote">&ldquo;{verdict.quote}&rdquo;</p>
              <p className="sec-hero__formula mono">{verdict.formula}</p>
            </div>
          </div>
        </div>

        <aside className="sec-target" aria-label={`${meta.name} score target`}>
          <div className="sec-target__head">
            <span className="mono">SECTION {meta.number}</span>
            <span className="mono">TARGET / 90</span>
          </div>
          <div className="sec-target__score">
            <strong>{meta.target}</strong>
            <div className="sec-target__score-side">
              <span>{meta.name}</span>
              <small>Superior English minimum</small>
            </div>
          </div>
          <div className="sec-target__track" aria-hidden="true">
            <span style={{ width: `${(meta.target / 90) * 100}%` }} />
            <i style={{ left: `${(meta.target / 90) * 100}%` }} />
          </div>
          <div className="sec-target__scale mono" aria-hidden="true">
            <span>0</span>
            <span>45</span>
            <span>90</span>
          </div>
          <p className="sec-target__note">
            <Target size={14} /> A hard component minimum for 20 PR points. One
            point under and the band is not awarded.
          </p>
        </aside>
      </div>

      <div className="container">
        <div className="sec-facts">
          {meta.facts.map((fact) => (
            <div className="sec-fact" key={fact.label}>
              <span className="mono">{fact.label}</span>
              <strong>{fact.value}</strong>
              <small>{fact.sub}</small>
            </div>
          ))}
        </div>
      </div>

      <Marquee className="sec-hero__marquee" items={meta.marquee} />
    </section>
  );
}

function Playbook({ section }) {
  return (
    <section className="section sec-playbook" id="playbook">
      <div className="container">
        <SectionHeading
          eyebrow="The mental model"
          title={
            <>
              Three rules before
              <br />
              <em>you practise anything.</em>
            </>
          }
          lede={`Everything in the ${section.meta.name} playbook hangs off these three facts. Internalise them and most "tricky" questions answer themselves.`}
        >
          <div className="section-heading__badge">
            <span className="mono">{section.meta.name.toUpperCase()}</span>
            <strong>
              {section.meta.number} · Target {section.meta.target}
            </strong>
          </div>
        </SectionHeading>

        <div className="rule-grid">
          {section.playbook.map((rule, i) => (
            <Reveal key={rule.title} className="rule-card" delay={i * 80}>
              <div className="rule-card__top">
                <span className="rule-card__tag mono">{rule.tag}</span>
                <span className="rule-card__num mono">0{i + 1}</span>
              </div>
              <h3>{rule.title}</h3>
              <p>{rule.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Weights({ section }) {
  const { weights, weightTakeaway, priorities } = section;
  return (
    <section className="section sec-weights" id="weights">
      <div className="container">
        <SectionHeading
          eyebrow="Where the marks actually live"
          title={
            <>
              Read the weighting.
              <br />
              <em>Then spend your time.</em>
            </>
          }
          lede="Indicative average weightings from Pearson's Scoring Information for Teachers and Partners. They are a budget for your attention—not a score calculator."
        />

        <div className="weights-grid">
          <Reveal className="weights-chart">
            <div className="weights-chart__head mono">
              <span>Task type</span>
              <span>Share of {section.meta.name} score</span>
            </div>
            <WeightBars
              items={weights}
              max={section.id === "speaking" ? 35 : 35}
              highlight={weights
                .slice(0, section.id === "listening" ? 5 : 4)
                .map((w) => w.name)}
            />
            <p className="weights-chart__foot mono">
              Values rounded to the nearest percent. Some rows sum above 100
              because tasks like SWT and HCIW feed more than one skill.
            </p>
          </Reveal>

          <div className="weights-side">
            <Reveal className="weights-takeaway" delay={70}>
              <p className="eyebrow">The takeaway</p>
              <h3>{weightTakeaway.headline}</h3>
              <p>{weightTakeaway.body}</p>
            </Reveal>

            <div className="tier-list">
              {priorities.map((tier, i) => (
                <Reveal
                  key={tier.tier}
                  className={`tier-card tier-card--${tier.tone}`}
                  delay={120 + i * 70}
                >
                  <div className="tier-card__head">
                    <span className="tier-card__name mono">{tier.tier}</span>
                    <span className="tier-card__weight mono">{tier.weight}</span>
                  </div>
                  <div className="tier-card__tasks">
                    {tier.tasks.map((task) => (
                      <span key={task} className="skill-tag">
                        {task}
                      </span>
                    ))}
                  </div>
                  <p>{tier.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TaskCard({ task, index, accentLabel, open, onToggle }) {
  const tone = PRIORITY_TONE[task.priority] ?? "low";
  const panelId = `task-panel-${task.id}`;

  return (
    <Reveal className={`task-card${open ? " is-open" : ""}`} delay={Math.min(index * 35, 140)}>
      <button
        type="button"
        className="task-card__head"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="task-card__num mono">{task.num}</span>
        <span className="task-card__title">
          <span className="task-card__meta mono">
            <span className={`priority-chip priority-chip--${tone}`}>
              {task.priority}
            </span>
            <span>{task.count}</span>
            <span className="task-card__weight">{task.weight}</span>
          </span>
          <strong>{task.name}</strong>
          <small>{task.short}</small>
        </span>
        <span className="task-card__toggle" aria-hidden="true">
          <ChevronDown size={20} />
        </span>
      </button>

      <div className="task-card__panel" id={panelId} hidden={!open}>
        <div className="task-card__intro">
          <div>
            <p className="task-card__what">{task.what}</p>
            <div className="task-card__chips">
              <span className="info-chip">
                <ListChecks size={14} /> {task.count}
              </span>
              <span className="info-chip">
                <Clock size={14} /> Prep {task.prep}
              </span>
              <span className="info-chip">
                <Zap size={14} /> {task.answer}
              </span>
              <span className="info-chip">
                <Target size={14} /> {task.weight}
              </span>
            </div>
          </div>
          <div className="task-card__scoring">
            <p className="mono task-card__block-label">HOW IT SCORES</p>
            <ul>
              {task.scoring.map((line) => (
                <li key={line}>
                  <CheckCircle2 size={15} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="task-card__cols">
          <div className="task-card__col task-card__col--method">
            <p className="mono task-card__block-label">THE METHOD</p>
            <ol className="method-steps">
              {task.method.map((step, i) => (
                <li key={step}>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="task-card__col">
            <p className="mono task-card__block-label">
              <Lightbulb size={13} /> HIGH-LEVERAGE TIPS
            </p>
            <ul className="tip-list">
              {task.tips.map((tip) => (
                <li key={tip}>
                  <Sparkles size={14} />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="task-card__col task-card__col--mistakes">
            <p className="mono task-card__block-label">
              <TriangleAlert size={13} /> MARK-LOSERS
            </p>
            <ul className="mistake-list">
              {task.mistakes.map((mistake) => (
                <li key={mistake}>
                  <XCircle size={14} />
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="task-card__foot">
          <p>
            <Clock size={15} />
            <strong>Clock:</strong> {task.timing}
          </p>
          <div className="task-card__foot-actions">
            {task.templateId && (
              <button
                type="button"
                className="text-link text-link--button"
                onClick={() => scrollToId("toolkit", { offset: 128 })}
              >
                Get the frame <ArrowRight size={15} />
              </button>
            )}
            <span className="task-card__accent mono">{accentLabel}</span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function Tasks({ section }) {
  // Open the first high-priority task by default so the most important method
  // is visible immediately (e.g. Describe Image in Speaking, SST in Listening).
  const firstPriority = section.tasks.findIndex(
    (t) => t.priority === "Critical" || t.priority === "High"
  );
  const defaultOpen = firstPriority === -1 ? 0 : firstPriority;
  // One open task at a time: clicking an open task collapses it, clicking a
  // different task closes the previous one and opens the new one.
  const [openId, setOpenId] = useState(section.tasks[defaultOpen]?.id ?? null);

  return (
    <section className="section sec-tasks" id="tasks">
      <div className="container">
        <SectionHeading
          eyebrow="Task-by-task playbook"
          title={
            <>
              Every task.
              <br />
              <em>What actually scores.</em>
            </>
          }
          lede="Open a task to get its format, scoring rules, a step-by-step method, high-leverage tips, the mistakes that quietly cost marks, and its clock."
        >
          <div className="section-heading__badge">
            <span className="mono">TASKS</span>
            <strong>{section.tasks.length} question types</strong>
          </div>
        </SectionHeading>

        <div className="task-list">
          {section.tasks.map((task, i) => (
            <TaskCard
              key={task.id}
              task={task}
              index={i}
              open={openId === task.id}
              onToggle={() =>
                setOpenId((current) => (current === task.id ? null : task.id))
              }
              accentLabel={`${section.meta.name} · ${task.num}`}
            />
          ))}
        </div>

        <div className="sec-lab-link">
          <div>
            <span className="mono">PRACTISE IT</span>
            <strong>Drill every {section.meta.name} task type in the Mock Exam Lab.</strong>
            <p>
              Fifty practice items per task, a fifty-question rules quiz for each category, and five full 67-item mocks with
              an AI examiner for speaking and writing.
            </p>
          </div>
          <div className="sec-lab-link__actions">
            <Link to="/mocks?go=drills" className="btn btn--small btn--ink">
              Open drills <ArrowRight size={15} />
            </Link>
            <Link to="/mocks" className="btn btn--small btn--ghost">
              Full mocks <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Toolkit({ section }) {
  return (
    <section className="section sec-toolkit" id="toolkit">
      <div className="container">
        <SectionHeading
          eyebrow="Frames, routines & cheat sheet"
          title={
            <>
              Copy the skeleton.
              <br />
              <em>Never the script.</em>
            </>
          }
          lede="Frames give you structure under pressure. Every bracket must be filled with prompt-specific content—Pearson zero-scores significant memorised material."
        />

        <div className="template-grid">
          {section.templates.map((tpl, i) => (
            <Reveal
              key={tpl.id}
              id={`tpl-${tpl.id}`}
              className="template-card"
              delay={i * 70}
            >
              <div className="template-card__head">
                <div>
                  <h3>{tpl.title}</h3>
                  <p className="mono">{tpl.subtitle}</p>
                </div>
                <CopyButton text={tpl.body} label="Copy frame" copiedLabel="Copied" />
              </div>
              <pre className="template-card__body">{tpl.body}</pre>
              <p className="template-card__note">
                <ShieldAlert size={15} />
                <span>{tpl.note}</span>
              </p>
            </Reveal>
          ))}
        </div>

        <div className="cheatsheet-head">
          <p className="eyebrow">The one-page cheat sheet</p>
          <h3>
            What to have in your head <em>on exam morning.</em>
          </h3>
        </div>

        <div className="cheatsheet-grid">
          {section.cheatSheet.map((sheet, i) => (
            <Reveal key={sheet.title} className="sheet-card" delay={i * 60}>
              <div className="sheet-card__head">
                <span className="mono">SHEET {String(i + 1).padStart(2, "0")}</span>
                <Check size={16} />
              </div>
              <h3>{sheet.title}</h3>
              <ul>
                {sheet.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionPlan({ section }) {
  return (
    <section className="section sec-plan" id="plan">
      <div className="container">
        <SectionHeading
          eyebrow={`${section.meta.name} · day by day`}
          title={
            <>
              Ten days of {section.meta.name.toLowerCase()},
              <br />
              <em>slotted into the sprint.</em>
            </>
          }
          lede={`Your daily ${section.meta.name.toLowerCase()} work, with a clear output for each day. Pair it with the full ${section.meta.name === "Speaking" ? "90-minute" : "~3-hour"} schedule on the plan page.`}
        >
          <Link to="/plan" className="btn btn--ink">
            Full 10-day plan <ArrowUpRight size={16} />
          </Link>
        </SectionHeading>

        <div className="sec-plan-list">
          {section.plan.map((row, i) => (
            <Reveal key={row.day} className="sec-plan-row" delay={Math.min(i * 30, 120)}>
              <div className="sec-plan-row__day">
                <span className="mono">DAY</span>
                <strong>{String(row.day).padStart(2, "0")}</strong>
              </div>
              <div className="sec-plan-row__focus">
                <h3>{row.focus}</h3>
                <p>{row.work}</p>
              </div>
              <div className="sec-plan-row__output">
                <span className="mono">OUTPUT</span>
                <p>{row.output}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pitfalls({ section }) {
  return (
    <section className="section sec-pitfalls" id="pitfalls">
      <div className="container">
        <SectionHeading
          eyebrow="Myths that cost marks"
          title={
            <>
              Stop believing
              <br />
              <em>these six things.</em>
            </>
          }
          lede="Every one of these is a common piece of prep advice that is either outdated or flat-out wrong under the current scoring rules."
        />
        <div className="pitfall-grid">
          {section.pitfalls.map((p, i) => (
            <Reveal key={p.myth} className="pitfall-card" delay={i * 55}>
              <div className="pitfall-card__myth">
                <XCircle size={18} />
                <p>
                  <span className="mono">MYTH</span>
                  {p.myth}
                </p>
              </div>
              <div className="pitfall-card__truth">
                <CheckCircle2 size={18} />
                <p>
                  <span className="mono">REALITY</span>
                  {p.truth}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sources({ section }) {
  return (
    <section className="section sec-sources" id="sources">
      <div className="container sec-sources__grid">
        <div>
          <p className="eyebrow">Receipts</p>
          <h2>
            Where these rules
            <br />
            <em>come from.</em>
          </h2>
          <p className="sec-sources__lede">
            Every score weight, time limit and rubric gate in this playbook is
            anchored to Pearson&rsquo;s current official material. Strategy and
            frames are tutor tactics layered on top.
          </p>
          <Link to="/sources" className="text-link">
            All sources &amp; method <ArrowUpRight size={15} />
          </Link>
        </div>
        <ul className="sec-sources__list">
          {section.sources.map((source, i) => (
            <li key={source.url}>
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.label}
                <ArrowUpRight size={15} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function NextSection({ section }) {
  const next = SECTIONS[section.next] ?? SECTIONS.speaking;
  return (
    <section className="sec-next">
      <div className="container">
        <Link to={`/${next.id}`} className={`next-card next-card--${next.id}`}>
          <div>
            <p className="eyebrow eyebrow--light">Next playbook</p>
            <h2>
              {next.meta.number} · {next.meta.name}
              <em> Target {next.meta.target}</em>
            </h2>
            <p>{next.meta.tagline}</p>
          </div>
          <span className="next-card__arrow" aria-hidden="true">
            <ArrowRight size={30} />
          </span>
        </Link>
      </div>
    </section>
  );
}

export default function SectionPage({ section: sectionId }) {
  const section = SECTIONS[sectionId] ?? SECTIONS.speaking;
  const [searchParams, setSearchParams] = useSearchParams();
  const active = useScrollSpy(NAV_SECTIONS.map((n) => n.id));
  const didJump = useRef(false);

  const scrollToQuery = useCallback(() => {
    const go = searchParams.get("go");
    if (!go) return;
    window.setTimeout(() => {
      scrollToId(go, { offset: 128 });
      const next = new URLSearchParams(searchParams);
      next.delete("go");
      setSearchParams(next, { replace: true });
    }, 200);
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    if (didJump.current) return;
    if (!searchParams.get("go")) return;
    didJump.current = true;
    scrollToQuery();
  }, [searchParams, scrollToQuery]);

  useEffect(() => {
    didJump.current = false;
  }, [sectionId]);

  const quizQuestions = useMemo(() => section.quiz, [section]);

  return (
    <div className={`page page--section section-page--${section.id}`}>
      <SectionHero section={section} />
      <Subnav active={active} />
      <Playbook section={section} />
      <Weights section={section} />
      <Tasks section={section} />
      <Toolkit section={section} />
      <SectionPlan section={section} />
      <section className="section sec-quiz" id="quiz">
        <div className="container">
          <div className="sec-quiz__grid">
            <div className="sec-quiz__intro">
              <p className="eyebrow">Check yourself before the clock checks you</p>
              <h2>
                {section.quiz.length} questions.
                <br />
                <em>Know the rules cold.</em>
              </h2>
              <p>
                Every question tests a rule that is worth real marks in the{" "}
                {section.meta.name} section. Score 85% or higher and you are
                ready to drill; below that, re-read the playbook and retry.
              </p>
              <p className="sec-quiz__more">
                <Link to="/mocks?go=drills" className="text-link">
                  Task-by-task {section.meta.name} drills and rules quizzes live in the Mock Lab <ArrowUpRight size={14} />
                </Link>
              </p>
              <div className="sec-quiz__badge">
                <span className="mono">HOW TO USE THIS</span>
                <strong>
                  Take it once today. Retake it on Day 9 without notes.
                </strong>
              </div>
            </div>
            <div className="sec-quiz__widget">
              <Quiz
                questions={quizQuestions}
                sectionName={`${section.meta.name} rules`}
              />
            </div>
          </div>
        </div>
      </section>
      <Pitfalls section={section} />
      <Sources section={section} />
      <NextSection section={section} />
    </div>
  );
}
