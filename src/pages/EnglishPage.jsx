import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Briefcase,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Eye,
  Heart,
  Lightbulb,
  ListChecks,
  MapPin,
  MessageCircle,
  Mic2,
  PenLine,
  RefreshCw,
  Repeat2,
  Search,
  Sparkles,
  Sunrise,
  UtensilsCrossed,
} from "lucide-react";
import {
  DAILY_SESSIONS,
  ENGLISH_FACTS,
  EVERYDAY_SENTENCES,
  FEEDBACK_PROMPTS,
  FEEDBACK_RULES,
  GOOD_NICE_DRILL,
  GOOD_NICE_GUARDRAILS,
  GOOD_NICE_UPGRADES,
  HERO_UPGRADES,
  LOOP_STEPS,
  PHRASE_BANK_EXAMPLE,
  PHRASE_BANK_RULES,
  PRODUCTIVE_TARGETS,
  RECEPTIVE_STRENGTHS,
  REVIEW_DAYS,
  ROADMAP,
  SCORECARD,
  SEPARATE_MODES,
  SPEAKING_DAY,
  START_TODAY,
  WEEKLY_RHYTHM,
  WRITING_DAY,
} from "../data/english.js";
import { scrollToId, usePersistentState } from "../lib/hooks.js";
import { CopyButton, Reveal } from "../components/ui.jsx";

const NAV_SECTIONS = [
  { id: "gap", label: "The gap" },
  { id: "loop", label: "The loop" },
  { id: "phrase-bank", label: "Phrase bank" },
  { id: "upgrade", label: "Good / nice" },
  { id: "sentences", label: "Sentences" },
  { id: "daily", label: "Daily routine" },
  { id: "weekly", label: "The week" },
  { id: "feedback", label: "Feedback" },
  { id: "roadmap", label: "8-week arc" },
  { id: "scorecard", label: "Scorecard" },
  { id: "start", label: "Start today" },
];

const LOOP_ICONS = {
  notice: Eye,
  capture: BookOpen,
  retrieve: Search,
  produce: Mic2,
  correct: CheckCircle2,
  reuse: Repeat2,
};

const SENTENCE_ICONS = {
  morning: Sunrise,
  work: Briefcase,
  food: UtensilsCrossed,
  plans: CalendarDays,
  feelings: Heart,
  out: MapPin,
};

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const line = 195;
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

function EnglishSubnav({ active }) {
  const [open, setOpen] = useState(false);
  const go = (id) => {
    setOpen(false);
    scrollToId(id, { offset: 128 });
  };
  return (
    <div className="subnav eng-subnav">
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

function Hero() {
  const [index, setIndex] = useState(0);
  const example = HERO_UPGRADES[index];

  const next = () => setIndex((i) => (i + 1) % HERO_UPGRADES.length);
  const go = (id) => scrollToId(id, { offset: 128 });

  return (
    <section className="eng-hero">
      <div className="eng-hero__decor" aria-hidden="true">
        <span className="eng-hero__orb" />
        <span className="eng-hero__ring" />
        <span className="eng-hero__lines" />
      </div>
      <div className="container eng-hero__grid">
        <div className="eng-hero__copy">
          <p className="eyebrow">
            <span className="live-dot" aria-hidden="true" />
            Everyday English · speaking + writing
          </p>
          <h1 className="eng-hero__title">
            Say what you
            <br />
            <em>actually</em> mean.
          </h1>
          <p className="eng-hero__lede">
            You already understand podcasts and books. What’s missing is the
            bridge from recognising a good word to reaching for it while you
            speak and write. This is an eight-week practice plan for closing
            that gap.
          </p>
          <div className="eng-hero__actions">
            <button
              type="button"
              className="btn btn--ink btn--large"
              onClick={() => go("loop")}
            >
              Start the daily loop <ArrowDown size={18} />
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--large"
              onClick={() => go("upgrade")}
            >
              Browse word upgrades
            </button>
          </div>
          <dl className="eng-hero__facts">
            {ENGLISH_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="eng-swap" aria-label="A quick word upgrade example">
          <div className="eng-swap__top mono">
            <span>Say it better</span>
            <span>
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(HERO_UPGRADES.length).padStart(2, "0")}
            </span>
          </div>
          <div className="eng-swap__body" key={index}>
            <p className="eng-swap__context">{example.context}</p>
            <div className="eng-swap__change">
              <span className="eng-swap__plain">{example.plain}</span>
              <ArrowRight size={25} strokeWidth={1.7} />
              <strong>{example.better}</strong>
            </div>
            <p className="eng-swap__why">{example.why}</p>
          </div>
          <div className="eng-swap__foot">
            <div className="eng-swap__dots" aria-hidden="true">
              {HERO_UPGRADES.map((_, i) => (
                <i key={i} className={i === index ? "is-on" : ""} />
              ))}
            </div>
            <button type="button" className="eng-swap__next" onClick={next}>
              Next example <RefreshCw size={14} />
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}

function SectionIntro({ label, title, lede, light = false }) {
  return (
    <div className={`eng-intro${light ? " eng-intro--light" : ""}`}>
      <p className="eng-label">{label}</p>
      <h2>{title}</h2>
      {lede && <p className="eng-intro__lede">{lede}</p>}
    </div>
  );
}

function GapSection() {
  return (
    <section id="gap" className="eng-section eng-gap">
      <div className="container">
        <div className="eng-intro eng-intro--split">
          <div>
            <p className="eng-label">Where you are</p>
            <h2>
              You don’t need more words. You need <em>faster access</em> to the
              ones you know.
            </h2>
          </div>
          <p className="eng-intro__lede">
            You have a large passive vocabulary: you recognise words and ideas
            when you read or hear them. What needs training is active retrieval
            — pulling the right word, collocation, or phrase out of memory while
            speaking or writing.
          </p>
        </div>

        <div className="eng-gap__grid">
          <Reveal className="eng-gap__panel eng-gap__panel--have">
            <span className="eng-gap__tag mono">Already strong</span>
            <h3>What you already have</h3>
            <ul>
              {RECEPTIVE_STRENGTHS.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="eng-gap__bridge" aria-hidden="true">
            <span className="mono">SHIFT</span>
            <ArrowRight size={24} />
          </div>
          <Reveal className="eng-gap__panel eng-gap__panel--build" delay={90}>
            <span className="eng-gap__tag mono">Now training</span>
            <h3>What we’re building</h3>
            <ul>
              {PRODUCTIVE_TARGETS.map((item) => (
                <li key={item}>
                  <Sparkles size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <p className="eng-gap__quote">
          Not a bigger dictionary. <em>A shorter path</em> from meaning to
          words.
        </p>
      </div>
    </section>
  );
}

function LoopSection() {
  return (
    <section id="loop" className="eng-section eng-section--soft eng-loop">
      <div className="container">
        <SectionIntro
          label="The engine"
          title={
            <>
              One loop, <em>six moves.</em>
            </>
          }
          lede="Every page of input runs through the same cycle. Skip the last three moves and the words stay passive."
        />
        <ol className="eng-loop__rail">
          {LOOP_STEPS.map((step, i) => {
            const Icon = LOOP_ICONS[step.id] ?? Sparkles;
            return (
              <Reveal
                as="li"
                className="eng-loop__step"
                key={step.id}
                delay={i * 55}
              >
                <span className="eng-loop__num mono">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="eng-loop__node" aria-hidden="true">
                  <Icon size={19} />
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function PhraseBankSection() {
  return (
    <section id="phrase-bank" className="eng-section eng-phrase">
      <div className="container eng-phrase__grid">
        <div className="eng-phrase__copy">
          <p className="eng-label">Capture</p>
          <h2>
            Build a <em>phrase bank,</em> not a word list.
          </h2>
          <p className="eng-intro__lede">
            Each day, collect 3–5 phrases from your current book or podcast that
            you understood but would not have produced yourself.
          </p>
          <ul className="eng-rules">
            {PHRASE_BANK_RULES.map((rule) => (
              <li key={rule}>
                <span className="eng-rules__mark" aria-hidden="true">
                  <Check size={13} />
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
          <div className="eng-phrase__schedule">
            <span className="eng-phrase__schedule-label mono">
              Review rhythm
            </span>
            <div>
              {REVIEW_DAYS.map((day) => (
                <span className="eng-chip mono" key={day}>
                  {day}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="eng-phrase__demo">
          <article className="eng-entry" aria-label="Example phrase bank entry">
            <header className="eng-entry__top mono">
              <span>PHRASE 014</span>
              <span className="eng-entry__status">ACTIVE</span>
            </header>
            <h3>{PHRASE_BANK_EXAMPLE.phrase}</h3>
            <dl>
              <div>
                <dt>Meaning in your words</dt>
                <dd>{PHRASE_BANK_EXAMPLE.meaning}</dd>
              </div>
              <div>
                <dt>Collocations</dt>
                <dd>{PHRASE_BANK_EXAMPLE.collocations}</dd>
              </div>
              <div>
                <dt>Register</dt>
                <dd>{PHRASE_BANK_EXAMPLE.register}</dd>
              </div>
              <div>
                <dt>Your own sentence</dt>
                <dd>{PHRASE_BANK_EXAMPLE.sentence}</dd>
              </div>
              <div>
                <dt>Recall cue</dt>
                <dd className="mono">{PHRASE_BANK_EXAMPLE.cue}</dd>
              </div>
            </dl>
          </article>
          <p className="eng-phrase__note">
            <Lightbulb size={17} />
            <span>
              Add no more than 3–5 phrases a day. A small bank you use beats a
              large one you only recognise.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

function UpgradeSection() {
  return (
    <section id="upgrade" className="eng-section eng-upgrade">
      <div className="container">
        <SectionIntro
          light
          label="The good / nice decoder"
          title={
            <>
              Good is a placeholder. Say <em>what kind of good.</em>
            </>
          }
          lede="Good and nice are accurate but vague. Train yourself to ask: good or nice in what way?"
        />

        <div className="eng-upgrade__table">
          {GOOD_NICE_UPGRADES.map((row, i) => {
            const options = row.options.split(", ");
            return (
              <Reveal
                className="eng-upgrade__row"
                key={row.cue}
                delay={Math.min(i * 25, 180)}
              >
                <div className="eng-upgrade__cue">
                  <span className="mono">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{row.cue}</h3>
                </div>
                <p>
                  {options.map((option, idx) => (
                    <span key={option}>
                      {option}
                      {idx < options.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </p>
              </Reveal>
            );
          })}
        </div>

        <div className="eng-upgrade__bottom">
          <article className="eng-drill">
            <p className="eng-upgrade__mini-label mono">
              Daily drill · 5 minutes
            </p>
            <h3>Describe it without good or nice.</h3>
            <ol>
              {GOOD_NICE_DRILL.map((step, i) => (
                <li key={step}>
                  <span className="mono">{i + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </article>
          <div className="eng-guardrails">
            {GOOD_NICE_GUARDRAILS.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SentencesSection() {
  return (
    <section id="sentences" className="eng-section eng-section--soft eng-sentences">
      <div className="container">
        <SectionIntro
          label="Everyday sentences"
          title={
            <>
              Real life, <em>said precisely.</em>
            </>
          }
          lede="The same upgrade, applied to ordinary moments: what you might say, and what sounds more natural and exact."
        />
        <div className="eng-sentences__grid">
          {EVERYDAY_SENTENCES.map((group, i) => {
            const Icon = SENTENCE_ICONS[group.id] ?? MessageCircle;
            return (
              <Reveal
                className="eng-sentence-card"
                key={group.id}
                delay={Math.min(i * 50, 200)}
              >
                <header className="eng-sentence-card__head">
                  <span className="eng-sentence-card__icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3>{group.label}</h3>
                  <span className="mono">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </header>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.plain}>
                      <p className="eng-sentence__plain">
                        <span className="mono">Instead of</span>
                        {item.plain}
                      </p>
                      <p className="eng-sentence__better">
                        <ArrowRight size={16} aria-hidden="true" />
                        <span>{item.better}</span>
                      </p>
                      <p className="eng-sentence__note">{item.note}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
        <p className="eng-callout">
          <Lightbulb size={18} />
          <span>
            Say each better sentence aloud, then change one detail so it is true
            about your own day. A sentence you have actually used is easier to
            retrieve next time.
          </span>
        </p>
      </div>
    </section>
  );
}

function DailySection() {
  const [mode, setMode] = useState("full");
  const session = DAILY_SESSIONS[mode];

  return (
    <section id="daily" className="eng-section eng-daily">
      <div className="container">
        <div className="eng-daily__head">
          <div>
            <p className="eng-label">The daily routine</p>
            <h2>
              Thirty-five minutes. <em>Or fifteen.</em>
            </h2>
            <p className="eng-intro__lede">
              One repeatable session, with a shorter version for busy days.
              Speaking and writing alternate.
            </p>
          </div>
          <div
            className="eng-toggle"
            role="group"
            aria-label="Choose a daily session length"
          >
            {Object.values(DAILY_SESSIONS).map((item) => (
              <button
                key={item.id}
                type="button"
                className={mode === item.id ? "is-active" : ""}
                aria-pressed={mode === item.id}
                onClick={() => setMode(item.id)}
              >
                <strong>{item.label}</strong>
                <span className="mono">{item.range}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="eng-session" aria-live="polite">
          <div className="eng-session__meta">
            <span className="mono">{session.range}</span>
            <p>{session.note}</p>
          </div>
          <ol className="eng-session__blocks" key={session.id}>
            {session.blocks.map((block) => (
              <li
                className={`eng-session__block eng-session__block--${block.id}`}
                key={`${session.id}-${block.id}`}
              >
                <span className="eng-session__time mono">{block.time}</span>
                <div>
                  <h3>{block.title}</h3>
                  <p>{block.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="eng-days">
          <article className="eng-day eng-day--speak">
            <header>
              <span className="eng-day__icon" aria-hidden="true">
                <Mic2 size={19} />
              </span>
              <div>
                <span className="mono">Alternate day</span>
                <h3>On a speaking day</h3>
              </div>
            </header>
            <ol>
              {SPEAKING_DAY.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </article>
          <article className="eng-day eng-day--write">
            <header>
              <span className="eng-day__icon" aria-hidden="true">
                <PenLine size={19} />
              </span>
              <div>
                <span className="mono">Alternate day</span>
                <h3>On a writing day</h3>
              </div>
            </header>
            <ol>
              {WRITING_DAY.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </article>
        </div>

        <p className="eng-callout">
          <Sparkles size={18} />
          <span>{SEPARATE_MODES}</span>
        </p>
      </div>
    </section>
  );
}

function WeeklySection() {
  return (
    <section id="weekly" className="eng-section eng-section--soft eng-weekly">
      <div className="container">
        <SectionIntro
          label="The week around the days"
          title={
            <>
              A rhythm, not a <em>streak.</em>
            </>
          }
          lede="Five short sessions carry the habit. The rest of the week adds real conversation, one deep practice, and a review."
        />
        <ol className="eng-week">
          {WEEKLY_RHYTHM.map((row, i) => (
            <Reveal as="li" className="eng-week__row" key={row.what} delay={i * 45}>
              <span className="eng-week__when mono">{row.when}</span>
              <h3>{row.what}</h3>
              <p>{row.detail}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function FeedbackSection() {
  return (
    <section id="feedback" className="eng-section eng-feedback">
      <div className="container eng-feedback__grid">
        <div className="eng-feedback__copy">
          <p className="eng-label">Correction</p>
          <h2>
            Get feedback that makes you <em>better,</em> not dependent.
          </h2>
          <p className="eng-intro__lede">
            An AI or tutor should correct your output, not replace it. You
            should always produce the revised version yourself.
          </p>
          <ul className="eng-feedback__rules">
            {FEEDBACK_RULES.map((rule) => (
              <li key={rule}>
                <Check size={16} />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="eng-prompts">
          {FEEDBACK_PROMPTS.map((item) => (
            <article
              className={`eng-prompt eng-prompt--${item.id}`}
              key={item.id}
            >
              <header>
                <div>
                  <span className="mono">{item.audience}</span>
                  <h3>{item.title}</h3>
                </div>
                <CopyButton
                  text={item.prompt}
                  label="Copy prompt"
                  copiedLabel="Prompt copied"
                />
              </header>
              <blockquote>{item.prompt}</blockquote>
            </article>
          ))}
          <p className="eng-prompts__note">
            <MessageCircle size={17} />
            <span>
              Bring five target phrases into the conversation. Afterwards ask
              for three natural word upgrades and two grammar corrections, then
              repeat the corrected sentences yourself.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

function RoadmapSection() {
  return (
    <section id="roadmap" className="eng-section eng-section--soft eng-roadmap">
      <div className="container">
        <SectionIntro
          label="The eight-week arc"
          title={
            <>
              One direction, <em>five stages.</em>
            </>
          }
          lede="This is a first cycle, not a finish line. Baseline in week one, retest in week eight, then choose what the next cycle needs."
        />
        <ol className="eng-road">
          {ROADMAP.map((stage, i) => (
            <Reveal
              as="li"
              className="eng-road__stage"
              key={stage.weeks}
              delay={i * 70}
            >
              <div className="eng-road__marker">
                <span className="eng-road__dot" aria-hidden="true" />
                <span className="mono">{stage.weeks}</span>
              </div>
              <h3>{stage.title}</h3>
              <ul>
                {stage.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function countMatches(text, regex) {
  return (text.match(regex) ?? []).length;
}

function BaselineCounter() {
  const [sample, setSample] = usePersistentState("english-baseline-sample", "");

  const metrics = useMemo(() => {
    const words = sample.match(/[A-Za-z]+(?:['’][A-Za-z]+)*/g) ?? [];
    const total = words.length;
    const good = countMatches(sample, /\bgood\b/gi);
    const nice = countMatches(sample, /\bnice\b/gi);
    const vague = countMatches(
      sample,
      /\b(?:thing|things|stuff|very|really)\b/gi
    );
    const value = good + nice;
    const per100 = (n) => (total ? ((n / total) * 100).toFixed(1) : "0.0");
    return {
      total,
      good,
      nice,
      value,
      vague,
      per100: per100(value),
      vaguePer100: per100(vague),
    };
  }, [sample]);

  return (
    <aside className="eng-counter" aria-label="Quick baseline word counter">
      <div className="eng-counter__head">
        <div>
          <p className="eng-label">Quick baseline</p>
          <h3>Count your vague words.</h3>
        </div>
        {sample && (
          <button
            type="button"
            className="eng-counter__clear"
            onClick={() => setSample("")}
          >
            Clear
          </button>
        )}
      </div>
      <label htmlFor="english-baseline-sample">
        Paste a speaking transcript or a 150-word writing sample.
      </label>
      <textarea
        id="english-baseline-sample"
        rows={6}
        value={sample}
        onChange={(event) => setSample(event.target.value)}
        placeholder="We had a really nice trip. The hotel was good, and the food was good too…"
        spellCheck="false"
      />
      <div className="eng-counter__results" aria-live="polite">
        <div>
          <strong>{metrics.total}</strong>
          <span>words</span>
        </div>
        <div>
          <strong>{metrics.good}</strong>
          <span>good</span>
        </div>
        <div>
          <strong>{metrics.nice}</strong>
          <span>nice</span>
        </div>
        <div className="eng-counter__highlight">
          <strong>{metrics.per100}</strong>
          <span>good/nice per 100</span>
        </div>
        <div>
          <strong>{metrics.vague}</strong>
          <span>vague words</span>
        </div>
      </div>
      <p className="eng-counter__note">
        Counted as vague: thing, things, stuff, very, really. Their rate is{" "}
        <strong>{metrics.vaguePer100}</strong> per 100 words. Re-run the same
        check at week eight.
      </p>
    </aside>
  );
}

function ScorecardSection() {
  return (
    <section id="scorecard" className="eng-section eng-score">
      <div className="container">
        <SectionIntro
          label="What to measure"
          title={
            <>
              Measure what <em>changes.</em>
            </>
          }
          lede="Record a baseline in week one. Don’t chase a bigger vocabulary score; track whether precise words arrive more easily."
        />
        <div className="eng-score__grid">
          <div className="eng-score__table-wrap">
            <table className="eng-score__table">
              <thead>
                <tr>
                  <th scope="col">Measure</th>
                  <th scope="col">Baseline</th>
                  <th scope="col">Week 4</th>
                  <th scope="col">Week 8</th>
                </tr>
              </thead>
              <tbody>
                {SCORECARD.map((row) => (
                  <tr key={row.measure}>
                    <th scope="row">{row.measure}</th>
                    <td data-label="Baseline">{row.baseline}</td>
                    <td data-label="Week 4">{row.week4}</td>
                    <td data-label="Week 8">{row.week8}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <BaselineCounter />
        </div>
      </div>
    </section>
  );
}

function StartTodaySection() {
  const [done, setDone] = usePersistentState("english-start-today", {});
  const doneCount = START_TODAY.filter((_, i) => done[i]).length;
  const pct = Math.round((doneCount / START_TODAY.length) * 100);

  const toggle = (index) => {
    setDone((prev) => {
      const next = { ...prev };
      if (next[index]) delete next[index];
      else next[index] = true;
      return next;
    });
  };

  return (
    <section id="start" className="eng-start">
      <div className="container eng-start__grid">
        <div className="eng-start__copy">
          <p className="eng-label">Start today</p>
          <h2>
            Your first <em>five moves.</em>
          </h2>
          <p>
            Do these in order. They give you a starting point and your first
            completed loop — no new course, app, or textbook required.
          </p>
          <div className="eng-start__closing">
            <ListChecks size={18} />
            <span>
              The goal is not to sound fancy. It is to say exactly what you
              mean, with less effort.
            </span>
          </div>
        </div>

        <div className="eng-start__panel">
          <div className="eng-start__status">
            <span className="mono">
              {doneCount} / {START_TODAY.length} done
            </span>
            <div className="eng-start__track" aria-hidden="true">
              <span style={{ width: `${pct}%` }} />
            </div>
          </div>
          <ul>
            {START_TODAY.map((item, i) => {
              const checked = Boolean(done[i]);
              return (
                <li key={item}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    className={`eng-start__check${checked ? " is-checked" : ""}`}
                    onClick={() => toggle(i)}
                  >
                    <span className="eng-start__box" aria-hidden="true">
                      {checked && <Check size={14} strokeWidth={3} />}
                    </span>
                    <span className="eng-start__text">{item}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="eng-start__foot">
            {doneCount === START_TODAY.length
              ? "First loop complete. Repeat it tomorrow."
              : "Tick one when it’s done. Progress is saved in this browser."}
          </p>
        </div>
      </div>
    </section>
  );
}

export default function EnglishPage() {
  const [searchParams] = useSearchParams();
  const active = useScrollSpy(NAV_SECTIONS.map((item) => item.id));

  useEffect(() => {
    const target = searchParams.get("go");
    if (!target || !NAV_SECTIONS.some((item) => item.id === target)) return;
    const timer = window.setTimeout(
      () => scrollToId(target, { offset: 128 }),
      260
    );
    return () => window.clearTimeout(timer);
  }, [searchParams]);

  return (
    <div className="page page--english">
      <Hero />
      <EnglishSubnav active={active} />
      <GapSection />
      <LoopSection />
      <PhraseBankSection />
      <UpgradeSection />
      <SentencesSection />
      <DailySection />
      <WeeklySection />
      <FeedbackSection />
      <RoadmapSection />
      <ScorecardSection />
      <StartTodaySection />
    </div>
  );
}
