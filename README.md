# Superior Sprint — PTE Academic in 10 days

**Live:** https://pte79.netlify.app

A study site for hitting Australian PR **Superior English** in 10 days:

| Skill | Target |
|---|---|
| Speaking | **88** |
| Writing | **85** |
| Reading | **70** |
| Listening | **69** |

The site has a landing dashboard, four individually themed playbooks (one per section), an interactive 10-day planner with persistent progress, a sources/method page, and the **Mock Exam Lab**: 5 full 67-item timed mock exams, 26 category drills with 1,300 practice items and 1,300 rules-quiz questions with pre-generated audio, browser recording and on-demand Gemini AI scoring for writing and speaking.

There is also a separate **Everyday English** page at `/#/english` for general speaking and writing (not PTE prep): an eight-week plan for turning passive vocabulary into precise, usable language, with a good/nice upgrade lookup, 18 everyday sentence upgrades, daily and weekly routines, copyable feedback prompts, a baseline word counter and a saved start-today checklist.

## Quick start

```bash
npm install
npm run dev       # http://127.0.0.1:5173
npm run build     # production bundle in dist/
npm run preview   # serve dist/ at http://127.0.0.1:4173
```

## Verification

```bash
npm run build && npm test
```

`npm test` runs `scripts/verify.mjs` — an end-to-end Playwright check using the
locally installed Google Chrome (`channel: "chrome"`). It starts `vite preview`
itself if nothing is listening on port 4173 and writes a full report plus
screenshots to `evidence/`:

- `evidence/verify-report.json` — every check with pass/fail and detail
- `evidence/verify/*.png` — desktop/mobile screenshots of every page and quiz state

It covers: all routes and themes, the hero exam-date picker, weighting
tabs, accordion exclusivity, copy-to-clipboard, quiz (wrong answer, full run,
score, retry), the 10-day planner (date logic, checkbox persistence across
reload, reset, jump rail, `?day=` deep link), the marks-explorer deep link,
the Mock Exam Lab (asset counts, key absent from bundle, `/api/score` JSON
errors, hub/briefing, timer tick, saved-and-resumed attempts, objective drill
marking and persistence, rules quiz 5/5 persistence, a full 67-item run
through all three timed parts with auto-grading, report estimates, review
filters and debrief persistence), mobile menu and subnav, zero horizontal
overflow at 390px, hash-routing fallback, the skip link, web-font loading and
zero console/page errors.

Visual helpers (run against a live preview server):

```bash
node scripts/shots.mjs   # full-page screenshots of all routes → evidence/
node scripts/peek.mjs    # component-level screenshots → evidence/peek/
```

## Structure

```
src/
  App.jsx                 routes (HashRouter) + theme + scroll behaviour
  main.jsx                entry
  index.css               imports styles/*
  styles/
    base.css              tokens, 7 theme palettes, shared UI, header/footer, quiz
    home.css              landing page
    section.css           section playbook pages
    plan.css              10-day planner
    sources.css           sources page
    english.css           Everyday English plan page
  components/
    Layout.jsx            header, scorecard-ish nav, mobile menu, footer
    ui.jsx                SectionHeading, WeightBars, CopyButton, Reveal…
    Quiz.jsx              10-question rule quiz with explanations and retry
  lib/hooks.js            persistent state, local-date maths, sprint-day logic, scroll spy
  data/
    landing.js            brand meta, section weights, takeaways, exam facts
    plan.js               10-day schedule, blocks, quotas, exam-day timeline
    english.js            Everyday English plan, upgrades, prompts, scorecard
    sections.js           merges landing meta with each section dossier
    speaking.js / writing.js / reading.js / listening.js
  pages/
    Home.jsx              hero scorecard, integration map, playbooks, marks explorer, plan preview
    SectionPage.jsx       themed playbook: rules, weights, task accordions, frames, cheat sheet, plan, quiz, pitfalls, sources
    PlanPage.jsx          date picker, progress ring, quotas, day rail, tickable day cards, exam-day playbook
    SourcesPage.jsx       official sources and method
    EnglishPage.jsx       general English speaking + writing plan, upgrade lookup, baseline counter
public/
  fonts/                  self-hosted Fraunces, Manrope, JetBrains Mono
research/
  speaking.md             research dossiers behind each playbook
  writing.md
  reading.md
  listening.md
  sources/                captured Pearson / Home Affairs source material
scripts/
  verify.mjs              end-to-end verification (npm test)
  shots.mjs               full-page screenshot helper
  peek.mjs                component screenshot helper
```

## Design notes

- **Brand:** Superior Sprint — warm editorial serif (Fraunces) with Manrope body and JetBrains Mono labels.
- **Seven palettes** are driven by `body[data-theme]`: home (cream/coral/lime), speaking (cream/coral/chartreuse), writing (cool paper/cobalt/highlighter), reading (butter/forest/terracotta), listening (dark navy/neon lime/lavender), plan (paper/forest/lime), sources (cream/coral).
- **Persistent state** uses `localStorage`: `pte-superior-exam-date` (ISO date), `pte-plan-progress` (ticked action ids), `pte-mock-attempts-v1` (one saved mock attempt per set), `pte-drill-progress-v1` (practice results and quiz bests/attempts per category) and `pte-ai-feedback-v1` (AI examiner feedback). Recordings live in the `pte-mock-audio` IndexedDB store.
- **Mock Exam Lab routes:** `/mocks` (hub + drills), `/mocks/:setId` (briefing → timed 3-part runner → debrief report), `/drills/:section/:category` (50-item practice tab and 50-question rules quiz tab via `?tab=quiz`).
- **AI scoring:** `POST /api/score` is a Netlify Function (`netlify/functions/score.mjs`) with the same handler mounted in Vite preview via `vite.config.js`. It reads `GEMINI_API_KEY` and optional `GEMINI_MODEL` (default `gemini-3.5-flash-lite`) from the environment only — never put the key in source or client code, and never write it to disk. Set both as Netlify environment variables and redeploy for changes to take effect.
- **Mock & drill assets:** `node scripts/build-images.mjs` renders the 75 Describe Image SVGs (25 mock + 50 drill) to `public/images/describe/`; `node scripts/build-audio.mjs --jobs 6` renders 1,395 mono `.m4a` clips (270 mock + 1,125 drill) to `public/audio/mocks/<setId>/` and updates `manifest.json` incrementally. `node scripts/validate-content.mjs --require-all` checks the 335 mock items and 1,300 quiz questions; `node scripts/validate-drills.mjs --assets` checks the 1,300 drill bank items, 50 per category, and their generated audio/image assets.
- **Scoring weights** come from Pearson's published indicative weightings; integrated tasks are highlighted because they dominate: two Reading FIBs + SWT + HIW = 81% of Reading; Essay + SWT + WFD + SST = 100% of Writing; Speaking-weighted tasks ≈ 50% of Listening.
- **Frames, not scripts:** templates are skeletons with brackets; the copy explicitly warns that Pearson zero-scores memorised content.

## Research dossiers

The four dossiers in `research/` were used to write the playbooks and label
official Pearson facts separately from tutor strategy:

| File | Words | Notes |
|---|---|---|
| `research/speaking.md` | ~4,500 | 8 Speaking-block tasks, delivery tactics, 10-day plan, self-test |
| `research/writing.md` | ~4,800 | 4 Writing-weighted tasks, trait tables, frames, self-test |
| `research/reading.md` | ~4,700 | 5 Reading tasks + 3 outside feeders, timing budgets, self-test |
| `research/listening.md` | ~4,500 | 8 Listening types, note-taking, WFD, self-test |

`research/sources/` keeps the captured official extracts (Score Guide, Scoring
Information for Teachers and Partners, format pages, Pearson 2025 update notes).

## Content caveats

- Everything is reviewed as of **23 December 2026**; Pearson can change rubrics or weights, and Home Affairs can change thresholds. `SourcesPage` tells readers to confirm before relying on a number.
- This is an independent study aid, not affiliated with Pearson or the Australian Government.
