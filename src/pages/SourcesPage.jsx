import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { SOURCES, TARGETS } from "../data/landing.js";
import { Reveal } from "../components/ui.jsx";

export default function SourcesPage() {
  return (
    <div className="page page--sources">
      <section className="sources-hero">
        <div className="container">
          <Link to="/" className="back-link">
            <ArrowLeft size={15} /> Back to overview
          </Link>
          <p className="eyebrow">Receipts &amp; method</p>
          <h1>
            Built from the
            <br />
            <em>official rulebook.</em>
          </h1>
          <p className="sources-hero__lede">
            PTE prep is noisy. Every format detail, mark allocation and rubric
            on this site is anchored to Pearson&rsquo;s current official
            documents and the Department of Home Affairs threshold table.
            Where a claim is a tutor tactic rather than an official rule, it is
            labelled as strategy.
          </p>
        </div>
      </section>

      <section className="sources-body section">
        <div className="container sources-grid">
          <div className="sources-list">
            {SOURCES.map((source, i) => (
              <Reveal key={source.url} className="source-card" delay={i * 45}>
                <span className="source-card__num mono">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2>{source.label}</h2>
                  <p>{source.note}</p>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link"
                  >
                    Open source <ArrowUpRight size={15} />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          <aside className="sources-aside">
            <Reveal className="sources-card">
              <span className="sources-card__icon">
                <ShieldCheck size={22} />
              </span>
              <h3>What was verified</h3>
              <ul>
                <li>
                  <CheckCircle2 size={15} /> Current three-part test structure,
                  part timings and 22 scored task types
                </li>
                <li>
                  <CheckCircle2 size={15} /> Question counts, response times
                  and answer formats for each task
                </li>
                <li>
                  <CheckCircle2 size={15} /> Scoring gates, word limits, partial
                  credit and negative marking
                </li>
                <li>
                  <CheckCircle2 size={15} /> Indicative task weightings per
                  communicative skill (rounded)
                </li>
                <li>
                  <CheckCircle2 size={15} /> Superior English thresholds:{" "}
                  <strong>
                    L{TARGETS.listening} · R{TARGETS.reading} · W
                    {TARGETS.writing} · S{TARGETS.speaking}
                  </strong>
                </li>
              </ul>
            </Reveal>
            <Reveal className="sources-card sources-card--warn" delay={80}>
              <h3>Read this before you rely on any prep site</h3>
              <p>
                Pearson does not publish its scoring algorithm, question
                difficulty or a conversion from raw marks to scaled scores. Any
                &ldquo;guaranteed template&rdquo; or &ldquo;exact score
                calculator&rdquo; is guessing. Templates on this site are
                skeletons: the official rubric zero-scores responses built from
                significant amounts of pre-prepared or memorised material.
              </p>
              <p>
                Visa requirements change. Confirm the current threshold and
                your eligibility with the Department of Home Affairs or your
                registered migration agent.
              </p>
            </Reveal>
            <Reveal className="sources-card" delay={110}>
              <h3>How the Mock Exam Lab is scored</h3>
              <ul>
                <li>
                  <CheckCircle2 size={15} /> Objective items (FIB, reorder, MCQ,
                  HCIW, WFD, answer-short) are auto-graded with the scoring rules
                  in each playbook: partial credit for FIB, +1/−1 for HCIW, and
                  untouched reorders score zero.
                </li>
                <li>
                  <CheckCircle2 size={15} /> Section scores out of 90 are
                  unofficial estimates: <code>10 + 80 × raw</code>, weighted by
                  the indicative task weightings, and shown only for the share
                  of marks that has been scored.
                </li>
                <li>
                  <CheckCircle2 size={15} /> Writing and Speaking answers are
                  scored on request by a Gemini model through a server-side
                  Netlify Function. The API key lives in Netlify environment
                  variables and is never sent to the browser.
                </li>
                <li>
                  <CheckCircle2 size={15} /> Recordings and audio are AI
                  estimates for practice, not Pearson scores. Exam audios are
                  synthetic TTS; Describe Image figures are illustrative.
                </li>
              </ul>
            </Reveal>
            <Reveal className="sources-card sources-card--note" delay={140}>
              <p className="mono">LAST REVIEWED</p>
              <strong>23 December 2026</strong>
              <p>
                Research dossier files used to build the playbooks live in{" "}
                <code>/research</code> in the project folder.
              </p>
            </Reveal>
          </aside>
        </div>
      </section>
    </div>
  );
}
