// End-to-end verification for Superior Sprint.
// Runs against the production build (vite preview). Starts a preview server
// automatically if one is not already listening on the target port.
//
//   npm run build && npm test
//
// Requires Google Chrome (playwright-core launches `channel: "chrome"`).
import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";
import SECTIONS from "../src/data/sections.js";
import { PLAN_DAYS } from "../src/data/plan.js";
import { DRILL_CATEGORIES, findCategory, DRILL_ITEMS_PER_CATEGORY, QUIZ_QUESTIONS_PER_CATEGORY } from "../src/data/mocks/categories.js";
import { TASK_INFO } from "../src/data/mocks/manifest.js";
import { CATEGORY_QUIZZES } from "../src/data/drills/quizzes.js";
import { EVERYDAY_SENTENCES, FEEDBACK_PROMPTS, GOOD_NICE_UPGRADES, START_TODAY } from "../src/data/english.js";
import set1 from "../src/data/mocks/set1.js";
import set2 from "../src/data/mocks/set2.js";
import set3 from "../src/data/mocks/set3.js";
import set4 from "../src/data/mocks/set4.js";
import set5 from "../src/data/mocks/set5.js";

const PORT = process.env.PORT ?? "4173";
const BASE = process.env.BASE_URL ?? `http://127.0.0.1:${PORT}`;
const EVIDENCE = path.resolve("evidence");
const SHOTS = path.join(EVIDENCE, "verify");
await mkdir(SHOTS, { recursive: true });

const results = [];
let failed = 0;

function check(name, condition, detail = "") {
  const ok = Boolean(condition);
  if (!ok) failed += 1;
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
}

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return true;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  return false;
}

let server = null;
if (!(await waitForServer(BASE, 1200))) {
  console.log(`Starting preview server on ${BASE} ...`);
  server = spawn("npm", ["run", "preview", "--", "--port", PORT], {
    stdio: "ignore",
    detached: false,
  });
  const up = await waitForServer(BASE, 20000);
  if (!up) {
    console.error("Preview server did not start.");
    process.exit(1);
  }
}

const browser = await chromium.launch({ channel: "chrome", headless: true });
const consoleErrors = [];

async function newPage(viewport = { width: 1440, height: 900 }) {
  const context = await browser.newContext({
    viewport,
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage();
  page.on("pageerror", (err) => consoleErrors.push(`pageerror: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(`console: ${msg.text()}`);
  });
  return { context, page };
}

async function revealAll(page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    for (const node of document.querySelectorAll(".reveal")) {
      node.scrollIntoView({ block: "center", behavior: "instant" });
      await new Promise((r) => setTimeout(r, 70));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page
    .waitForFunction(
      () =>
        [...document.querySelectorAll(".reveal")].every((n) =>
          n.classList.contains("is-visible")
        ),
      null,
      { timeout: 4000 }
    )
    .catch(() => {});
  await page.waitForTimeout(750);
}

function localISO(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/* ======================================================================
   1. Home page
   ====================================================================== */
{
  const { context, page } = await newPage();
  await page.goto(`${BASE}/#/`, { waitUntil: "networkidle" });
  await page.waitForSelector(".hero-home__title");
  check("home: theme is 'home'", (await page.evaluate(() => document.body.dataset.theme)) === "home");
  check("home: hero title present", (await page.locator(".hero-home__title").innerText()).replace(/\s+/g, " ").includes("Ten days to Superior."));

  const rows = await page.locator(".scorecard-row").allInnerTexts();
  const flat = rows.join(" ").replace(/\s+/g, " ");
  check("home: scorecard lists all four targets 88/85/70/69", ["88", "85", "70", "69"].every((n) => flat.includes(n)), flat.slice(0, 90));
  check("home: scorecard targets map to right sections", rows[0].includes("Speaking") && rows[1].includes("Writing") && rows[2].includes("Reading") && rows[3].includes("Listening"));

  // Exam date picker on the hero scorecard drives the countdown.
  await page.fill("#hero-exam-date", localISO(5));
  await page.waitForTimeout(120);
  const countdown = (await page.locator(".scorecard__countdown").innerText()).replace(/\s+/g, " ");
  check("home: changing exam date updates countdown to 5 days & Day 6 of 10", countdown.includes("5") && countdown.includes("Day 6 of 10"), countdown);
  check("home: exam date persisted to localStorage", (await page.evaluate(() => localStorage.getItem("pte-superior-exam-date"))) === JSON.stringify(localISO(5)));
  await page.fill("#hero-exam-date", localISO(10));
  await page.waitForTimeout(100);

  check("home: 4 playbook cards", (await page.locator(".playbook-card").count()) === 4);
  await page.locator(".playbook-card--listening").scrollIntoViewIfNeeded();
  await page.waitForTimeout(850);
  await page.screenshot({ path: path.join(SHOTS, "home-desktop.png"), fullPage: false });

  // Marks explorer tabs switch the weighting panel.
  await page.locator(".marks-explorer").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const tabLabels = (await page.locator(".marks-tab").allInnerTexts()).join(" | ").replace(/\s+/g, " ");
  check("home: marks tabs show each section's own name/target", tabLabels.includes("Speaking Target 88") && tabLabels.includes("Writing Target 85") && tabLabels.includes("Reading Target 70") && tabLabels.includes("Listening Target 69"), tabLabels.slice(0, 140));
  await page.getByRole("tab", { name: /Writing/ }).click();
  await page.waitForTimeout(250);
  const panelText = (await page.locator(".marks-explorer__panel").innerText()).replace(/\s+/g, " ");
  check("home: selecting Writing tab shows Write Essay + 31% + weight bars", panelText.includes("Write Essay") && panelText.includes("31%") && panelText.includes("of Writing"), panelText.slice(0, 110));
  check("home: Writing panel has 4 weight rows", (await page.locator(".marks-explorer__panel .weight-row").count()) === 4);
  await page.getByRole("tab", { name: /Listening/ }).click();
  await page.waitForTimeout(250);
  check("home: Listening panel shows 6 bars + '6 smaller tasks' footnote", (await page.locator(".marks-explorer__panel .weight-row").count()) === 6 && (await page.locator(".marks-explorer__rest").innerText()).includes("6 smaller tasks"));

  // Next-hour cards + truths render.
  check("home: 4 truth cards", (await page.locator(".truth-card").count()) === 4);
  check("home: 4 next-hour actions", (await page.locator(".next-step").count()) === 4);
  await revealAll(page);
  await page.screenshot({ path: path.join(SHOTS, "home-full.png"), fullPage: true });

  // The marks explorer CTA deep-links into a section's task accordion.
  await page.locator(".marks-explorer__copy a.btn").scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.locator(".marks-explorer__copy a.btn").click();
  await page.waitForTimeout(1400);
  const tasksTop = await page.evaluate(() => document.getElementById("tasks")?.getBoundingClientRect().top ?? null);
  check("home: 'Open the … playbook' CTA lands on the active tab's Tasks list", page.url().endsWith("#/listening") && tasksTop !== null && tasksTop > 20 && tasksTop < 260, `url=${page.url()} top=${Math.round(tasksTop ?? NaN)}`);
  await context.close();
}

/* ======================================================================
   2. Section pages: Speaking, Writing, Reading, Listening
   ====================================================================== */
for (const id of ["speaking", "writing", "reading", "listening"]) {
  const data = SECTIONS[id];
  const { context, page } = await newPage();
  await page.goto(`${BASE}/#/${id}`, { waitUntil: "networkidle" });
  await page.waitForSelector(".sec-hero__title");

  check(`${id}: theme applied`, (await page.evaluate(() => document.body.dataset.theme)) === id);
  check(`${id}: hero headline rendered`, (await page.locator(".sec-hero__title").innerText()).replace(/\s+/g, " ").includes(data.meta.headline[1]));
  const targetText = (await page.locator(".sec-target__score").innerText()).replace(/\s+/g, " ");
  check(`${id}: target ${data.meta.target}/90 shown`, targetText.includes(String(data.meta.target)) && targetText.includes(data.meta.name), targetText.slice(0, 60));
  check(`${id}: 3 playbook rules`, (await page.locator(".rule-card").count()) === 3);
  check(`${id}: all ${data.tasks.length} task cards rendered`, (await page.locator(".task-card").count()) === data.tasks.length);

  // Default-open task is the first Critical/High task.
  const expectedDefault = data.tasks.findIndex((t) => ["Critical", "High"].includes(t.priority));
  const openTitles = await page.locator(".task-card.is-open .task-card__title > strong").allInnerTexts();
  check(`${id}: default open task is the first high-priority task (${data.tasks[expectedDefault].name})`, openTitles.length === 1 && openTitles[0].trim() === data.tasks[expectedDefault].name, openTitles.join(","));

  // Task accordion: open a closed task, verify its method/tips/mistakes appear; close it again.
  const cards = page.locator(".task-card");
  const otherIndex = expectedDefault === 0 ? 1 : 0;
  const other = cards.nth(otherIndex);
  const otherTask = data.tasks[otherIndex];
  await other.locator(".task-card__head").click();
  await page.waitForTimeout(250);
  check(`${id}: opening '${otherTask.name}' reveals its method, tips & mark-losers`, (await other.locator(".task-card__panel").isVisible()) && (await other.innerText()).includes(otherTask.method[0].slice(0, 32)) && (await other.innerText()).includes(otherTask.mistakes[0].slice(0, 24)));
  check(`${id}: opening one task closes the previous one`, (await page.locator(".task-card.is-open").count()) === 1);
  await other.locator(".task-card__head").click();
  await page.waitForTimeout(200);
  check(`${id}: clicking again collapses the task`, (await page.locator(".task-card.is-open").count()) === 0);

  // Copy button copies the frame text to the clipboard.
  await page.locator("#toolkit").scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  const firstTemplate = data.templates[0];
  const copyBtn = page.locator(".template-card").first().locator(".copy-btn");
  await copyBtn.click();
  await page.waitForTimeout(150);
  check(`${id}: copy button switches to 'Copied'`, (await copyBtn.innerText()).includes("Copied"));
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  check(`${id}: clipboard contains the exact template text`, clip === firstTemplate.body, `${clip.length} chars`);
  await page.screenshot({ path: path.join(SHOTS, `${id}-desktop.png`), fullPage: false });

  // Subnav jumps to the toolkit.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(250);
  await page.locator(".subnav__link", { hasText: "Toolkit" }).click();
  await page.waitForTimeout(1300);
  const toolkitTop = await page.evaluate(() => document.getElementById("toolkit").getBoundingClientRect().top);
  check(`${id}: subnav 'Toolkit' scrolls the section under the sticky bars`, toolkitTop > 40 && toolkitTop < 190, `top=${Math.round(toolkitTop)}`);
  const activeSubnav = (await page.locator(".subnav__link.is-active").innerText()).trim();
  check(`${id}: scroll-spy highlights the active section`, activeSubnav === "Toolkit", activeSubnav);

  // Quiz: one wrong answer then all correct, verify feedback, scoring and retry.
  await page.locator("#quiz").scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  const questions = data.quiz;
  for (let i = 0; i < questions.length; i += 1) {
    const q = questions[i];
    const answerIndex = i === 0 ? (q.answer + 1) % q.options.length : q.answer;
    const option = page.locator(".quiz-option").nth(answerIndex);
    await option.click();
    await page.locator(".quiz__actions .btn--ink").click();
    await page.waitForTimeout(120);
    const isRight = answerIndex === q.answer;
    const verdict = (await page.locator(".quiz__verdict").innerText()).trim();
    if (i === 0) {
      check(`${id}: wrong answer shows 'Not quite' + correct answer letter`, verdict.includes("Not quite") && (await page.locator(".quiz__answer").innerText()).includes(String.fromCharCode(65 + q.answer)));
      check(`${id}: feedback explains the rule`, (await page.locator(".quiz__feedback p").innerText()).length > 30);
      await page.screenshot({ path: path.join(SHOTS, `${id}-quiz.png`), fullPage: false });
    } else if (!verdict.toLowerCase().includes("correct")) {
      check(`${id}: quiz Q${i + 1} registers as correct`, false, verdict);
    }
    await page.locator(".quiz__actions .btn--ink").click();
    await page.waitForTimeout(100);
  }
  const resultText = (await page.locator(".quiz-result").innerText()).replace(/\s+/g, " ");
  check(`${id}: quiz result scores ${questions.length - 1}/${questions.length}`, resultText.includes(`${questions.length - 1}/${questions.length}`) && resultText.includes(`${Math.round(((questions.length - 1) / questions.length) * 100)}%`), resultText.slice(0, 70));
  await page.locator(".quiz-result .btn--ink").click();
  await page.waitForTimeout(150);
  check(`${id}: retry resets the quiz`, (await page.locator(".quiz__question").isVisible()) && (await page.locator(".quiz__top").innerText()).toLowerCase().includes("question 01"));

  check(`${id}: 6 pitfalls + sources rendered`, (await page.locator(".pitfall-card").count()) === 6 && (await page.locator(".sec-sources__list li").count()) === data.sources.length);
  await revealAll(page);
  await page.screenshot({ path: path.join(SHOTS, `${id}-full.png`), fullPage: true });
  await context.close();
}

/* ======================================================================
   3. Plan page
   ====================================================================== */
{
  const { context, page } = await newPage();
  await page.goto(`${BASE}/#/plan`, { waitUntil: "networkidle" });
  await page.waitForSelector(".plan-hero");
  check("plan: theme applied", (await page.evaluate(() => document.body.dataset.theme)) === "plan");
  check("plan: 10 day cards", (await page.locator(".plan-day").count()) === PLAN_DAYS.length);
  const totalItems = PLAN_DAYS.reduce((s, d) => s + d.blocks.reduce((n, b) => n + b.items.length, 0), 0);
  check("plan: total actions count matches data", (await page.locator(".plan-check").count()) === totalItems, `${totalItems} checkboxes`);

  // Date picker: 5 days out should highlight Day 6.
  await page.fill("#plan-exam-date", localISO(5));
  await page.waitForTimeout(200);
  const todayId = await page.locator(".plan-day.is-today").getAttribute("id");
  check("plan: date 5 days out highlights Day 6 as today", todayId === "day-6", `${todayId}`);
  check("plan: control text shows '5 days to go · Day 6 of 10'", (await page.locator(".plan-control__date").innerText()).replace(/\s+/g, " ").includes("5 days to go · Day 6 of 10"));
  check("plan: header chip shows Day 6 of 10", (await page.locator(".day-chip").innerText()).replace(/\s+/g, " ").includes("Day 6 of 10"));

  // Tick actions → progress persists across reload.
  const firstDay = PLAN_DAYS[0];
  const firstDayChecks = page.locator("#day-1 .plan-check");
  const day1Count = firstDay.blocks.reduce((n, b) => n + b.items.length, 0);
  await firstDayChecks.nth(0).click();
  await firstDayChecks.nth(1).click();
  await page.waitForTimeout(150);
  check("plan: ticking actions updates Day 1 counter", (await page.locator("#day-1 .plan-day__count strong").innerText()).replace(/\s+/g, "").startsWith(`${Math.min(2, day1Count)}/${day1Count}`));
  check("plan: ticking marks checkbox aria-checked", (await firstDayChecks.nth(0).getAttribute("aria-checked")) === "true");
  const pctAfter = (await page.locator(".plan-progress__ring strong").innerText()).trim();
  check("plan: overall ring updates", pctAfter === `${Math.round((Math.min(2, day1Count) / totalItems) * 100)}%`, pctAfter);
  check("plan: progress saved in localStorage", Object.keys(JSON.parse(await page.evaluate(() => localStorage.getItem("pte-plan-progress") || "{}"))).length === Math.min(2, day1Count));
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  check("plan: ticked actions survive reload", (await page.locator("#day-1 .plan-check[aria-checked='true']").count()) === Math.min(2, day1Count));
  check("plan: exam date survives reload", (await page.locator("#plan-exam-date").inputValue()) === localISO(5));

  await page.locator("#day-6").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const railTop = await page.evaluate(() => document.querySelector(".plan-rail")?.getBoundingClientRect().top ?? null);
  check("plan: jump rail stays pinned while scrolling the days", railTop !== null && railTop > 60 && railTop < 130, `top=${Math.round(railTop ?? NaN)}`);
  await page.screenshot({ path: path.join(SHOTS, "plan-desktop.png"), fullPage: false });

  // Jump rail navigates to exam day section.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.locator(".plan-rail__item--exam").click();
  await page.waitForTimeout(1400);
  const examTop = await page.evaluate(() => document.getElementById("exam-day").getBoundingClientRect().top);
  check("plan: jump rail scrolls to exam-day playbook", examTop > -40 && examTop < 200, `top=${Math.round(examTop)}`);

  // Reset progress (confirm dialog).
  page.once("dialog", (d) => d.accept());
  await page.locator(".plan-control__reset").click();
  await page.waitForTimeout(200);
  check("plan: reset clears all progress", (await page.locator(".plan-check[aria-checked='true']").count()) === 0 && (await page.locator(".plan-progress__ring strong").innerText()).trim() === "0%");
  check("plan: reset persists to localStorage", (await page.evaluate(() => localStorage.getItem("pte-plan-progress"))) === "{}");

  // ?day=1 deep link scrolls to Day 1.
  await page.goto(`${BASE}/#/plan?day=1`, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  const day1Top = await page.evaluate(() => document.getElementById("day-1").getBoundingClientRect().top);
  check("plan: /plan?day=1 deep link jumps to Day 1", day1Top > -40 && day1Top < 260, `top=${Math.round(day1Top)}`);

  // Restore the default 10-day window for the remaining checks.
  await page.fill("#plan-exam-date", localISO(10));
  await page.waitForTimeout(150);
  await revealAll(page);
  await page.screenshot({ path: path.join(SHOTS, "plan-full.png"), fullPage: true });
  await context.close();
}

/* ======================================================================
   4. Sources page
   ====================================================================== */
{
  const { context, page } = await newPage();
  await page.goto(`${BASE}/#/sources`, { waitUntil: "networkidle" });
  await page.waitForSelector(".sources-hero");
  check("sources: theme applied", (await page.evaluate(() => document.body.dataset.theme)) === "sources");
  check("sources: 7 official sources listed", (await page.locator(".source-card").count()) === 7);
  const hrefs = await page.locator(".source-card a").evaluateAll((els) => els.map((e) => e.href));
  check("sources: all links are https and open in new tab", hrefs.every((h) => h.startsWith("https://")) && (await page.locator(".source-card a[target='_blank']").count()) === 7);
  check("sources: 'last reviewed' date shown", (await page.locator(".sources-card--note").innerText()).includes("23 December 2026"));
  await revealAll(page);
  await page.screenshot({ path: path.join(SHOTS, "sources-desktop.png"), fullPage: true });
  await context.close();
}

/* ======================================================================
   4b. Everyday English page
   ====================================================================== */
{
  const { context, page } = await newPage();

  // Reachable from the primary nav.
  await page.goto(`${BASE}/#/`, { waitUntil: "networkidle" });
  await page.locator(".desktop-nav__link", { hasText: /^English$/ }).click();
  await page.waitForSelector(".eng-hero", { timeout: 5000 });
  check("english: primary nav opens /english", page.url().endsWith("#/english"), page.url());
  check("english: theme applied", (await page.evaluate(() => document.body.dataset.theme)) === "english");
  check("english: page title updated", (await page.title()).includes("Everyday English"), await page.title());
  check("english: hero headline rendered", (await page.locator(".eng-hero__title").innerText()).replace(/\s+/g, " ").includes("actually mean"));
  check("english: PTE exam chip is hidden and header CTA returns to PTE", (await page.locator(".day-chip").count()) === 0 && (await page.locator(".header-cta").innerText()).includes("PTE sprint"));
  check("english: nav marks English active", (await page.locator(".desktop-nav__link.is-active").innerText()).trim() === "English");
  check("english: alternate footer rendered", (await page.locator(".site-footer--english").count()) === 1 && (await page.locator(".site-footer").innerText()).includes("Everyday English"));

  // All plan sections and content are present.
  check("english: 11 plan sections rendered", (await page.locator(".eng-section").count()) === 10 && (await page.locator("#start").count()) === 1);
  check("english: 6 loop steps", (await page.locator(".eng-loop__step").count()) === 6);
  check("english: phrase bank example and rules rendered", (await page.locator(".eng-entry").innerText()).includes("a demanding schedule") && (await page.locator(".eng-rules li").count()) === 4);
  const upgradeRows = await page.locator(".eng-upgrade__row").allInnerTexts();
  check("english: all good/nice upgrades rendered", upgradeRows.length === GOOD_NICE_UPGRADES.length && upgradeRows.some((t) => t.includes("skillful at") || t.includes("skilled at")) && upgradeRows.some((t) => t.includes("engaging, gripping")));
  check("english: 5 minute drill + 2 guardrails", (await page.locator(".eng-drill li").count()) === 4 && (await page.locator(".eng-guardrails article").count()) === 2);
  const sentenceCount = EVERYDAY_SENTENCES.reduce((n, group) => n + group.items.length, 0);
  const sentenceText = await page.locator(".eng-sentences").innerText();
  check("english: 6 everyday sentence groups with all examples", (await page.locator(".eng-sentence-card").count()) === 6 && (await page.locator(".eng-sentence-card li").count()) === sentenceCount && sentenceText.includes("I overslept this morning.") && sentenceText.includes("It’s pouring."), `${sentenceCount} examples`);
  check("english: speaking and writing day cards rendered", (await page.locator(".eng-day").count()) === 2 && (await page.locator(".eng-day--speak li").count()) === 5 && (await page.locator(".eng-day--write li").count()) === 4);
  check("english: 5 weekly rhythms, 2 prompts, 5 roadmap stages, 4 score rows", (await page.locator(".eng-week__row").count()) === 5 && (await page.locator(".eng-prompt").count()) === 2 && (await page.locator(".eng-road__stage").count()) === 5 && (await page.locator(".eng-score__table tbody tr").count()) === 4);

  // Hero word-swap example cycles.
  await page.locator(".eng-swap__next").click();
  await page.waitForTimeout(120);
  check("english: hero example cycles to 'generous'", (await page.locator(".eng-swap__change strong").innerText()).trim() === "generous" && (await page.locator(".eng-swap__top").innerText()).includes("02 / 06"));

  // Sticky subnav scrolls to a section and updates the active link.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(250);
  await page.locator(".eng-subnav .subnav__link", { hasText: "Good / nice" }).click();
  await page.waitForTimeout(1300);
  const upgradeTop = await page.evaluate(() => document.getElementById("upgrade")?.getBoundingClientRect().top ?? null);
  const activeEngNav = (await page.locator(".eng-subnav .subnav__link.is-active").innerText()).trim();
  check("english: subnav scrolls the section below the sticky bars", upgradeTop !== null && upgradeTop > 95 && upgradeTop < 230 && activeEngNav === "Good / nice", `top=${Math.round(upgradeTop ?? NaN)} active=${activeEngNav}`);

  await page.locator(".eng-subnav .subnav__link", { hasText: "Sentences" }).click();
  await page.waitForTimeout(1300);
  const sentencesTop = await page.evaluate(() => document.getElementById("sentences")?.getBoundingClientRect().top ?? null);
  const activeSentenceNav = (await page.locator(".eng-subnav .subnav__link.is-active").innerText()).trim();
  check("english: subnav jumps to everyday sentences", sentencesTop !== null && sentencesTop > 95 && sentencesTop < 230 && activeSentenceNav === "Sentences", `top=${Math.round(sentencesTop ?? NaN)} active=${activeSentenceNav}`);

  // Daily session toggle switches between 4 full blocks and 3 minimum blocks.
  await page.locator(".eng-toggle button", { hasText: "Minimum dose" }).click();
  await page.waitForTimeout(120);
  const minBlocks = await page.locator(".eng-session__block").allInnerTexts();
  check("english: minimum dose switches to 3 blocks / 15 min", minBlocks.length === 3 && (await page.locator(".eng-session__meta").innerText()).includes("15 min") && (await page.locator(".eng-toggle button", { hasText: "Minimum dose" }).getAttribute("aria-pressed")) === "true");
  await page.locator(".eng-toggle button", { hasText: "Full session" }).click();
  await page.waitForTimeout(120);
  check("english: full session restores 4 blocks / 35–45 min", (await page.locator(".eng-session__block").count()) === 4 && (await page.locator(".eng-session__meta").innerText()).includes("35–45 min"));

  // Feedback prompt copy.
  const firstPrompt = FEEDBACK_PROMPTS[0].prompt;
  const promptCopy = page.locator(".eng-prompt").first().locator(".copy-btn");
  await promptCopy.click();
  await page.waitForTimeout(160);
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  check("english: writing feedback prompt copies verbatim", clip === firstPrompt && (await promptCopy.innerText()).includes("Prompt copied"), `${clip.length} chars`);

  // Baseline counter: word, good/nice, per-100, and vague-word counts.
  const sample = "good nice good thing nice very";
  await page.fill("#english-baseline-sample", sample);
  await page.waitForTimeout(120);
  const counts = await page.locator(".eng-counter__results strong").allInnerTexts();
  check("english: baseline counter computes counts and per-100 rate", counts.join(",") === "6,2,2,66.7,2", counts.join(","));
  check("english: baseline sample persists to localStorage", (await page.evaluate(() => localStorage.getItem("english-baseline-sample"))) === JSON.stringify(sample));
  await page.locator(".eng-counter__clear").click();
  await page.waitForTimeout(100);
  check("english: baseline counter clears", (await page.inputValue("#english-baseline-sample")) === "" && (await page.locator(".eng-counter__results strong").first().innerText()).trim() === "0");

  // Start-today checklist persists across reload, and the deep link scrolls to it.
  await page.locator(".eng-start__check").first().click();
  await page.waitForTimeout(100);
  const storedStart = await page.evaluate(() => JSON.parse(localStorage.getItem("english-start-today") || "{}"));
  check("english: start checklist marks done and persists", (await page.locator(".eng-start__check").first().getAttribute("aria-checked")) === "true" && (await page.locator(".eng-start__status").innerText()).toLowerCase().includes(`1 / ${START_TODAY.length} done`) && storedStart["0"] === true);

  await page.goto(`${BASE}/#/english?go=start`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1400);
  const startTop = await page.evaluate(() => document.getElementById("start")?.getBoundingClientRect().top ?? null);
  check("english: /english?go=start deep link scrolls to Start today", startTop !== null && startTop > 95 && startTop < 280, `top=${Math.round(startTop ?? NaN)}`);
  check("english: start checklist survives reload", (await page.locator(".eng-start__check").first().getAttribute("aria-checked")) === "true");

  await page.goto(`${BASE}/#/english`, { waitUntil: "networkidle" });
  await revealAll(page);
  await page.screenshot({ path: path.join(SHOTS, "english-desktop.png"), fullPage: true });
  await context.close();
}

const ESSAY_SAMPLE = Array.from({ length: 9 }, (_, i) =>
  `Point ${i + 1}: a balanced policy should weigh immediate costs against long-term public benefit, because decisions made quickly often create expenses that outlast the problem they were meant to solve.`
).join(" ");

async function answerCurrentItem(page, item) {
  switch (item.type) {
    case "fib-dropdown": {
      const selects = page.locator(".blank-select");
      for (let i = 0; i < item.blanks.length; i++) {
        await selects.nth(i).selectOption(String(item.blanks[i].answer));
      }
      return;
    }
    case "fib-drag-drop": {
      for (const word of item.answers) {
        const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        await page
          .locator(".word-chip:not([disabled])")
          .filter({ hasText: new RegExp(`^\\s*${escaped}\\s*$`) })
          .first()
          .click();
      }
      return;
    }
    case "fib-type-in": {
      const inputs = page.locator("input.blank-input");
      for (let i = 0; i < item.answers.length; i++) await inputs.nth(i).fill(item.answers[i]);
      return;
    }
    case "reorder-paragraph": {
      const n = item.paragraphs.length;
      for (let target = 0; target < n; target++) {
        let pos = (await page.locator(".reorder-item p").allInnerTexts()).findIndex(
          (t) => t.trim() === item.paragraphs[target].trim()
        );
        while (pos > target) {
          await page.locator(`.icon-btn[aria-label="Move paragraph ${pos + 1} up"]`).click();
          pos -= 1;
        }
      }
      return;
    }
    case "mcq-multiple": {
      for (const i of item.answers) await page.locator(".mcq-option").nth(i).click();
      return;
    }
    case "mcq-single":
    case "highlight-correct-summary":
    case "select-missing-word": {
      await page.locator(".mcq-option").nth(item.answer).click();
      return;
    }
    case "highlight-incorrect-words": {
      for (const i of item.wrong) await page.locator(".hiw-word").nth(i).click();
      return;
    }
    case "write-from-dictation": {
      await page.locator(".answer-textarea").fill(item.text);
      return;
    }
    case "summarize-written-text": {
      await page
        .locator(".answer-textarea")
        .fill(
          "Although the passage describes a practical change, it stresses that the benefits depend on careful planning and that the costs must be weighed before the policy is adopted widely."
        );
      return;
    }
    case "write-essay": {
      await page.locator(".answer-textarea").fill(ESSAY_SAMPLE);
      return;
    }
    case "summarize-spoken-text": {
      await page
        .locator(".answer-textarea")
        .fill(
          "The lecture explains that the main idea depends on several conditions. It first describes the context, then weighs the benefits against the costs, and finally warns that the outcome is uncertain unless the plan is carefully monitored and adapted over time."
        );
      return;
    }
    default:
      // Speaking items (personal introduction, read aloud, repeat sentence,
      // describe image, retell lecture, answer short, group discussion,
      // respond to situation) are left unanswered here; open items are scored
      // through the AI examiner, which is exercised separately.
      return;
  }
}

/* ======================================================================
   4b. Mock Exam Lab: hub, briefing, instructions, drills, quiz, full exam
   ====================================================================== */
{
  const sets = [set1, set2, set3, set4, set5];
  const manifest = JSON.parse(await readFile(path.resolve("public/audio/mocks/manifest.json"), "utf8"));
  const clips = Object.keys(manifest.clips ?? {});
  const m4a = (await readdir(path.resolve("public/audio/mocks"), { recursive: true })).filter((f) => f.endsWith(".m4a"));
  const bankFiles = (await readdir(path.resolve("src/data/drills/bank"), { recursive: true }))
    .filter((f) => f.endsWith(".js"))
    .sort();
  let bankAudioClips = 0;
  let bankVisuals = 0;
  for (const f of bankFiles) {
    const mod = await import(pathToFileURL(path.resolve("src/data/drills/bank", f)).href);
    for (const it of mod.default ?? []) {
      if (Array.isArray(it.audio)) bankAudioClips += it.audio.length;
      if (it.type === "describe-image") bankVisuals += 1;
    }
  }
  const expectedClips = 270 + bankAudioClips;
  check(`mock+drill assets: ${expectedClips} audio clips in manifest and on disk`, clips.length === expectedClips && m4a.length === expectedClips && clips.filter((k) => k.startsWith("drills/")).length === bankAudioClips, `manifest=${clips.length} disk=${m4a.length} drills=${clips.filter((k) => k.startsWith("drills/")).length}/${bankAudioClips}`);
  const svgs = (await readdir(path.resolve("public/images/describe"))).filter((f) => f.endsWith(".svg"));
  check(`mock+drill assets: ${25 + bankVisuals} Describe Image SVGs on disk`, svgs.length === 25 + bankVisuals && bankVisuals === 50, `count=${svgs.length} bankVisuals=${bankVisuals}`);
  const distFiles = await readdir(path.resolve("dist/assets"));
  const leaks = [];
  for (const f of distFiles) {
    const txt = await readFile(path.resolve("dist/assets", f), "utf8");
    if (txt.includes("AQ.Ab8") || txt.includes("AQ.Ab8RN6")) leaks.push(f);
  }
  check("security: Gemini API key is absent from the built client bundle", leaks.length === 0, leaks.join(","));
  const apiBody = await fetch(`${BASE}/api/score`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({}),
  }).then(async (r) => ({ status: r.status, json: await r.json().catch(() => null) }));
  check(
    "api/score: endpoint responds with structured JSON (400/503 when not configured or invalid payload)",
    [400, 503].includes(apiBody.status) && apiBody.json && apiBody.json.ok === false && typeof apiBody.json.error === "string",
    `status=${apiBody.status}`
  );

  const { context, page } = await newPage();
  await page.goto(`${BASE}/#/mocks`, { waitUntil: "networkidle" });
  await page.waitForSelector(".mock-card");
  check("mocks hub: theme 'exam' applied", (await page.evaluate(() => document.body.dataset.theme)) === "exam");
  check("mocks hub: 5 mock sets and 26 category drills rendered", (await page.locator(".mock-card").count()) === 5 && (await page.locator(".drill-tile").count()) === 26);
  check("mocks hub: each mock card links to its briefing", (await page.locator(".mock-card__cta").evaluateAll((els) => els.map((e) => e.getAttribute("href")))).every((h) => /\/mocks\/set[1-5]$/.test(h)));
  await page.screenshot({ path: path.join(SHOTS, "mocks-desktop.png"), fullPage: true });

  await page.locator(".mock-card__cta").first().click();
  await page.waitForSelector(".brief-hero__title");
  check("mock briefing: set 1 loads with title, 3 timed parts and 67-item claim", (await page.locator(".brief-hero__title").innerText()).replace(/\s+/g, " ").includes("Baseline") && (await page.locator(".brief-part").count()) === 3 && (await page.locator(".brief-hero__chips").innerText()).includes("67 items"));
  await page.screenshot({ path: path.join(SHOTS, "mock-brief.png"), fullPage: true });

  await page.locator(".brief-actions .btn--ink").click();
  await page.waitForSelector(".exam-card");
  check("exam runner: body gets exam-active and footer disappears", (await page.evaluate(() => document.body.classList.contains("exam-active"))) && !(await page.locator(".site-footer").isVisible()));
  const firstTitle = (await page.locator("#exam-item-title").innerText()).trim();
  check("exam runner: starts at Personal Introduction", firstTitle === "Personal Introduction", firstTitle);
  const clock0 = (await page.locator(".exam-timer strong").innerText()).trim();
  await page.waitForTimeout(1300);
  const clock1 = (await page.locator(".exam-timer strong").innerText()).trim();
  check("exam runner: countdown ticks down from 78:00", clock0.startsWith("7") && clock1 < clock0, `${clock0} → ${clock1}`);
  await page.locator("[data-testid='exam-next']").click();
  await page.waitForFunction(() => document.querySelector("#exam-item-title")?.textContent.trim() === "Read Aloud");
  check("exam runner: Next advances to Read Aloud with prep timer", (await page.locator(".recorder[data-recorder-phase]").getAttribute("data-recorder-phase")) === "prep");
  await page.screenshot({ path: path.join(SHOTS, "exam-read-aloud.png"), fullPage: true });
  await page.locator(".exam-bar__exit").click();
  await page.waitForSelector(".mock-card");
  const savedAttempt = await page.evaluate(() => JSON.parse(localStorage.getItem("pte-mock-attempts-v1") || "{}").set1);
  check("exam runner: exiting saves in-progress attempt (item 2, 78-min part left)", savedAttempt && savedAttempt.phase === "exam" && savedAttempt.partIndex === 0 && savedAttempt.itemIndex === 1 && savedAttempt.remaining[0] > 4600 && savedAttempt.remaining[0] < 4681, `idx=${savedAttempt?.itemIndex} rem=${savedAttempt?.remaining?.[0]}`);
  check("mocks hub: in-progress card is marked", (await page.locator(".mock-card--progress").count()) === 1);

  await page.goto(`${BASE}/#/mocks/set1`, { waitUntil: "networkidle" });
  await page.waitForSelector(".exam-card");
  check("exam runner: reopening an in-progress mock resumes at the saved item (Read Aloud)", (await page.locator("#exam-item-title").innerText()).trim() === "Read Aloud");
  await page.locator(".exam-bar__exit").click();
  await page.waitForSelector(".mock-card");
  await context.close();
}

// Drill: objective practice + persistence, rules quiz + persistence.
{
  const { context, page } = await newPage();
  const category = findCategory("reading", "fib-dropdown");
  const bankDir = path.resolve("src/data/drills/bank/reading/fib-dropdown");
  const bank = [];
  for (const f of (await readdir(bankDir)).filter((n) => n.endsWith(".js")).sort()) {
    bank.push(...(await import(pathToFileURL(path.join(bankDir, f)).href)).default);
  }
  const first = bank[0];
  check("drill bank: fib-dropdown has 50 items starting d-fibd-01", bank.length === 50 && first.id === "d-fibd-01", `items=${bank.length} first=${first?.id}`);
  await page.goto(`${BASE}/#/drills/reading/fib-dropdown`, { waitUntil: "networkidle" });
  await page.waitForSelector(".drill-card");
  check("drill page: 50 steps, first item is Drill 01 from the drill bank", (await page.locator(".drill-step").count()) === DRILL_ITEMS_PER_CATEGORY && (await page.locator(".drill-step").first().innerText()).includes("Drill 01"));
  const selects = page.locator(".blank-select");
  for (let i = 0; i < first.blanks.length; i++) {
    await selects.nth(i).selectOption(String(first.blanks[i].answer));
  }
  await page.locator("[data-testid='drill-check']").click();
  await page.waitForSelector(".drill-result");
  check("drill practice: correct answer scores full marks", (await page.locator(".drill-result.is-good").count()) === 1 && (await page.locator(".drill-result__head").innerText()).includes("Correct"));
  const drillStored = await page.evaluate(() => JSON.parse(localStorage.getItem("pte-drill-progress-v1") || "{}"));
  const entry = drillStored["reading/fib-dropdown"]?.practice?.[`drills:${first.id}`];
  check("drill practice: result persisted in pte-drill-progress-v1", entry && entry.earned === entry.max && entry.max > 0, JSON.stringify(entry));
  await page.screenshot({ path: path.join(SHOTS, "drill-fib-dropdown.png"), fullPage: true });

  // Rules quiz: answer all 5 correctly, confirm quizBest/quizLast persisted.
  await page.locator(".segmented__btn", { hasText: "Rules quiz" }).click();
  await page.waitForSelector(".quiz__question");
  const quiz = CATEGORY_QUIZZES["reading/fib-dropdown"];
  check("rules quiz: 50 questions rendered with rationale after check", quiz.length === QUIZ_QUESTIONS_PER_CATEGORY && (await page.locator(".drill-quiz__card .quiz__top").innerText()).includes("/ 50"));
  for (let qi = 0; qi < quiz.length; qi++) {
    await page.locator(".quiz-option").nth(quiz[qi].answer).click();
    await page.locator(".quiz__actions .btn--ink").click();
    await page.waitForSelector(".quiz__feedback.is-correct");
    await page.locator(".quiz__actions .btn--ink").click();
    if (qi < quiz.length - 1) {
      const nextNo = String(qi + 2).padStart(2, "0");
      await page.waitForFunction(
        (n) => document.querySelector(".drill-quiz__card .quiz__top .mono")?.textContent.includes(`Question ${n}`),
        nextNo
      );
    }
  }
  await page.waitForSelector(".quiz-result");
  const quizStored = await page.evaluate(() => JSON.parse(localStorage.getItem("pte-drill-progress-v1") || "{}"));
  const qEntry = quizStored["reading/fib-dropdown"];
  check("rules quiz: finishing records 50/50 and persists quizBest=100", (await page.locator(".quiz-result__ring").innerText()).replace(/\s+/g, " ").includes("50/50") && qEntry?.quizBest === 100 && qEntry?.quizLast?.score === 50 && qEntry?.quizLast?.total === 50 && qEntry?.quizAttempts === 1, `best=${qEntry?.quizBest} last=${JSON.stringify(qEntry?.quizLast)} attempts=${qEntry?.quizAttempts}`);
  await page.screenshot({ path: path.join(SHOTS, "drill-quiz-result.png"), fullPage: true });

  // Deep link into the quiz tab + quiz category presence.
  await page.goto(`${BASE}/#/drills/speaking/describe-image?tab=quiz`, { waitUntil: "networkidle" });
  await page.waitForSelector(".quiz__question");
  check("drill deep link: ?tab=quiz opens the rules quiz with active tab", (await page.locator(".segmented__btn.is-active").innerText()).includes("Rules quiz") && (await page.locator(".segmented__btn").count()) === 2);
  check("drill content: 26 categories each have 50 quiz questions", DRILL_CATEGORIES.length === 26 && DRILL_CATEGORIES.every((c) => CATEGORY_QUIZZES[`${c.section}/${c.slug}`]?.length === 50));
  await context.close();
}

// Full 67-item mock run through the exam UI, then the report.
{
  const { context, page } = await newPage();
  page.on("dialog", (dialog) => dialog.accept());
  const allItems = [...set1.sections.speaking, ...set1.sections.writing, ...set1.sections.reading, ...set1.sections.listening];
  const audioPlayed = {};
  for (const it of allItems) if (it.audio) audioPlayed[it.id] = true;
  const seed = {
    setId: "set1",
    startedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    submittedAt: null,
    phase: "exam",
    partIndex: 0,
    itemIndex: 0,
    remaining: [78 * 60, 24 * 60, 32 * 60],
    answers: { [allItems.find((it) => it.type === "summarize-written-text").id]: "seed answer" },
    audioPlayed,
    recordings: {},
  };
  await page.addInitScript((attempt) => {
    if (!sessionStorage.getItem("__seeded_exam")) {
      localStorage.setItem("pte-mock-attempts-v1", JSON.stringify({ set1: attempt }));
      sessionStorage.setItem("__seeded_exam", "1");
    }
  }, seed);
  await page.goto(`${BASE}/#/mocks/set1`, { waitUntil: "networkidle" });
  await page.waitForSelector(".exam-card", { timeout: 8000 });

  let walkError = "";
  try {
    for (let i = 0; i < allItems.length; i++) {
      const item = allItems[i];
      await page.waitForFunction(
        (expected) => document.querySelector(".exam-card__counter")?.textContent.trim().startsWith(expected),
        String(i + 1).padStart(2, "0"),
        { timeout: 6000 }
      );
      if (i === 36 || i === 49) {
        const kind = i === 36 ? "Reading" : "Listening";
        const title = (await page.locator("#exam-item-title").innerText()).trim();
        check(`exam runner: part boundary ${i + 1}/67 opens ${kind} at "${title}"`, title.length > 0 && (await page.locator(".exam-timer strong").innerText()).trim() === (i === 36 ? "24:00" : "32:00"), `timer=${(await page.locator(".exam-timer strong").innerText()).trim()}`);
      }
      await answerCurrentItem(page, item);
      await page.locator("[data-testid='exam-next']").click();
      if (i < allItems.length - 1) {
        await page.waitForFunction(
          (expected) => document.querySelector(".exam-card__counter")?.textContent.trim().startsWith(expected),
          String(i + 2).padStart(2, "0"),
          { timeout: 6000 }
        );
      }
    }
    await page.waitForSelector(".report", { timeout: 12000 });
  } catch (e) {
    walkError = e.message.split("\n")[0];
  }
  check("full mock: all 67 items driven through runner, parts advance and submit shows report", walkError === "", walkError);

  if (!walkError) {
    const title = (await page.locator(".report-hero h1").innerText()).replace(/\s+/g, " ");
    check("report: debrief title and theme", title.includes("Debrief") && title.includes("Baseline") && (await page.evaluate(() => document.body.dataset.theme)) === "exam", title);
    check("report: 4 section estimate cards and 67 review items", (await page.locator(".estimate-card").count()) === 4 && (await page.locator(".review-item").count()) === 67);
    const estScores = await page.locator(".estimate-card__score strong").allInnerTexts();
    check("report: objective sections (Reading, Listening) produce numeric /90 estimates", /^\d+$/.test(estScores[2]?.trim()) && /^\d+$/.test(estScores[3]?.trim()), estScores.join(" | "));
    const objective = (await page.locator(".snapshot-stat").first().innerText()).replace(/\s+/g, " ");
    const m = objective.match(/(\d+)\/157/);
    check("report: objective auto-grading awards full objective points for correct answers", m && Number(m[1]) >= 120, objective.slice(0, 60));
    check("report: AI examiner CTA offered for open writing/speaking answers", (await page.locator(".ai-cta__btn").count()) > 0);
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("pte-mock-attempts-v1") || "{}").set1);
    check("report: submitted attempt persisted with summary", stored?.phase === "submitted" && Boolean(stored?.submittedAt) && Number.isFinite(stored?.summary?.sections?.reading?.estimate), JSON.stringify(stored?.summary?.sections?.reading ?? null));
    await page.screenshot({ path: path.join(SHOTS, "report-desktop.png"), fullPage: false });
    await page.locator(".estimate-grid").screenshot({ path: path.join(SHOTS, "report-estimates.png") });

    await page.locator(".review-tab", { hasText: "Writing" }).click();
    await page.waitForTimeout(150);
    check("report: review filter narrows to 3 Writing items", (await page.locator(".review-item").count()) === 3);
    await page.locator(".review-tab", { hasText: "Listening" }).click();
    await page.waitForTimeout(150);
    check("report: review filter narrows to 18 Listening items", (await page.locator(".review-item").count()) === 18);
    const li = page.locator(".review-item").first();
    await li.locator(".review-item__summary").click();
    await page.waitForTimeout(150);
    check("report: opening a review item shows stimulus, answer and explanation", (await li.locator(".review-item__body").count()) === 1 && (await li.locator(".review-written").count()) === 1);

    await page.goto(`${BASE}/#/mocks`, { waitUntil: "networkidle" });
    await page.waitForSelector(".mock-card");
    check("mocks hub: completed mock shows score summary and done state", (await page.locator(".mock-card--done").count()) === 1 && (await page.locator(".mock-card--done .mock-card__result").count()) === 1);
    await page.screenshot({ path: path.join(SHOTS, "mocks-hub-after.png"), fullPage: true });
  }
  await context.close();
}

/* ======================================================================
   5. Mobile (390 × 844): menu, navigation, overflow, screenshots
   ====================================================================== */
{
  const { context, page } = await newPage({ width: 390, height: 844 });
  await page.goto(`${BASE}/#/`, { waitUntil: "networkidle" });
  await page.waitForSelector(".hero-home__title");
  check("mobile: desktop nav hidden, menu toggle visible", !(await page.locator(".desktop-nav").isVisible()) && (await page.locator(".menu-toggle").isVisible()));
  const overflow = async () =>
    page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check("mobile home: no horizontal overflow", (await overflow()) <= 0, `delta=${await overflow()}px`);

  await page.locator(".menu-toggle").click();
  await page.waitForTimeout(350);
  check("mobile: menu opens with 8 links", (await page.locator(".mobile-menu.is-open").count()) === 1 && (await page.locator(".mobile-menu__link").count()) === 8);
  await page.screenshot({ path: path.join(SHOTS, "mobile-menu.png"), fullPage: false });
  await page.locator(".mobile-menu__link", { hasText: "Writing" }).click();
  await page.waitForTimeout(500);
  check("mobile: tapping Writing navigates and closes menu", page.url().endsWith("#/writing") && (await page.locator(".mobile-menu.is-open").count()) === 0);
  await page.waitForSelector(".sec-hero__title");
  check("mobile writing: theme applied", (await page.evaluate(() => document.body.dataset.theme)) === "writing");
  check("mobile writing: no horizontal overflow", (await overflow()) <= 0, `delta=${await overflow()}px`);

  // Mobile subnav dropdown.
  await page.locator(".subnav__toggle").click();
  await page.waitForTimeout(200);
  check("mobile: subnav dropdown opens with 8 links", (await page.locator(".subnav__links.is-open .subnav__link").count()) === 8);
  await page.locator(".subnav__link", { hasText: "Quiz" }).click();
  // Smooth scrolling over a long mobile page can take a moment; wait until the
  // quiz settles under the sticky bars before measuring.
  await page
    .waitForFunction(
      () => {
        const top = document.getElementById("quiz")?.getBoundingClientRect().top ?? -1;
        return top > 20 && top < 220;
      },
      null,
      { timeout: 4000 }
    )
    .catch(() => {});
  const quizTopMobile = await page.evaluate(() => document.getElementById("quiz").getBoundingClientRect().top);
  check("mobile: subnav 'Quiz' jumps to quiz", quizTopMobile > 20 && quizTopMobile < 220, `top=${Math.round(quizTopMobile)}`);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SHOTS, "mobile-writing.png"), fullPage: false });

  for (const [id, route] of [
    ["home", "/#/"],
    ["speaking", "/#/speaking"],
    ["reading", "/#/reading"],
    ["listening", "/#/listening"],
    ["plan", "/#/plan"],
    ["sources", "/#/sources"],
    ["english", "/#/english"],
    ["mocks", "/#/mocks"],
    ["mock briefing", "/#/mocks/set2"],
    ["drill", "/#/drills/speaking/describe-image"],
    ["drill quiz", "/#/drills/reading/fib-dropdown?tab=quiz"],
  ]) {
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await page.waitForTimeout(450);
    check(`mobile ${id}: no horizontal overflow`, (await overflow()) <= 0, `delta=${await overflow()}px`);
  }

  // Mobile exam runner with a seeded in-progress attempt.
  await page.evaluate(() => {
    localStorage.setItem(
      "pte-mock-attempts-v1",
      JSON.stringify({
        set2: {
          setId: "set2",
          startedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          submittedAt: null,
          phase: "exam",
          partIndex: 1,
          itemIndex: 0,
          remaining: [0, 1440, 1920],
          answers: {},
          audioPlayed: {},
          recordings: {},
        },
      })
    );
  });
  await page.goto(`${BASE}/#/mocks/set2`, { waitUntil: "networkidle" });
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForSelector(".exam-card", { timeout: 6000 });
  check("mobile exam runner: renders item, hides footer, no horizontal overflow", (await page.evaluate(() => document.body.classList.contains("exam-active"))) && !(await page.locator(".site-footer").isVisible()) && (await overflow()) <= 0, `delta=${await overflow()}px`);
  await page.screenshot({ path: path.join(SHOTS, "mobile-exam.png"), fullPage: false });
  await page.goto(`${BASE}/#/speaking`, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(SHOTS, "mobile-speaking.png"), fullPage: false });
  await page.goto(`${BASE}/#/plan`, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(SHOTS, "mobile-plan.png"), fullPage: false });
  await context.close();
}

/* ======================================================================
   6. 404 fallback + fonts
   ====================================================================== */
{
  const { context, page } = await newPage();
  await page.goto(`${BASE}/#/does-not-exist`, { waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  check("routing: unknown hash route falls back to home", (await page.locator(".hero-home__title").count()) === 1);
  await page.goto(`${BASE}/#/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.keyboard.press("Tab");
  const focusedSkip = await page.evaluate(() => document.activeElement?.className);
  await page.keyboard.press("Enter");
  await page.waitForTimeout(500);
  const afterSkip = await page.evaluate(() => ({ id: document.activeElement?.id, url: location.href }));
  check("a11y: Skip-to-content focuses <main> without breaking hash routing", focusedSkip === "skip-link" && afterSkip.id === "main" && afterSkip.url.endsWith("#/"), `url=${afterSkip.url} focus=${afterSkip.id}`);
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/["']/g, ""));
  });
  const loadedFamilies = [...new Set(fonts)];
  check("fonts: Fraunces, Manrope and JetBrains Mono loaded", ["Fraunces", "Manrope", "JetBrains Mono"].every((f) => loadedFamilies.includes(f)), loadedFamilies.join(", "));
  check("no console errors or uncaught page errors across the run", consoleErrors.length === 0, consoleErrors.slice(0, 3).join(" | "));
  await context.close();
}

await browser.close();
if (server) server.kill("SIGTERM");

const passed = results.filter((r) => r.ok).length;
const summary = {
  ranAt: new Date().toISOString(),
  base: BASE,
  total: results.length,
  passed,
  failed,
  consoleErrors,
  results,
};
await writeFile(path.join(EVIDENCE, "verify-report.json"), JSON.stringify(summary, null, 2));

console.log(`\n${passed}/${results.length} checks passed.`);
if (failed) {
  console.error(`${failed} check(s) FAILED.`);
  process.exitCode = 1;
} else {
  console.log("All checks passed. Report: evidence/verify-report.json");
}
