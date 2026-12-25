// Element-level visual QA: captures specific components for close inspection.
// Usage: node scripts/peek.mjs [baseUrl]
import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const BASE = process.argv[2] ?? "http://127.0.0.1:4173";
const OUT = path.resolve("evidence/peek");
await mkdir(OUT, { recursive: true });

const SUITE = [
  // [file, route, width, height, selector | scrollY]
  ["home-hero", "/#/", 1440, 900, ".hero-home"],
  ["home-integration", "/#/", 1440, 900, ".home-integration"],
  ["home-playbooks", "/#/", 1440, 900, ".home-playbooks"],
  ["home-marks", "/#/", 1440, 900, ".home-marks"],
  ["home-plan", "/#/", 1440, 900, ".home-plan"],
  ["home-truths-next", "/#/", 1440, 900, ".home-truths"],
  ["speaking-hero", "/#/speaking", 1440, 900, ".sec-hero"],
  ["speaking-rules", "/#/speaking", 1440, 900, ".sec-playbook"],
  ["speaking-weights", "/#/speaking", 1440, 900, ".sec-weights"],
  ["speaking-task1", "/#/speaking", 1440, 900, ".task-card"],
  ["writing-hero", "/#/writing", 1440, 900, ".sec-hero"],
  ["writing-task1", "/#/writing", 1440, 900, ".task-card"],
  ["reading-hero", "/#/reading", 1440, 900, ".sec-hero"],
  ["listening-hero", "/#/listening", 1440, 900, ".sec-hero"],
  ["listening-weights", "/#/listening", 1440, 900, ".sec-weights"],
  ["speaking-toolkit", "/#/speaking", 1440, 900, ".sec-toolkit"],
  ["speaking-quiz", "/#/speaking", 1440, 900, ".sec-quiz"],
  ["plan-hero", "/#/plan", 1440, 900, ".plan-hero"],
  ["plan-day1", "/#/plan", 1440, 900, ".plan-day"],
  ["plan-exam", "/#/plan", 1440, 900, ".exam-day"],
  ["sources", "/#/sources", 1440, 900, ".sources-hero"],
  ["m-home-hero", "/#/", 390, 844, ".hero-home"],
  ["m-speaking-hero", "/#/speaking", 390, 844, ".sec-hero"],
  ["m-speaking-task", "/#/speaking", 390, 844, ".task-card"],
  ["m-plan-hero", "/#/plan", 390, 844, ".plan-hero"],
  ["m-plan-day", "/#/plan", 390, 844, ".plan-day"],
];

const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];

for (const [file, route, width, height, selector] of SUITE) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  page.on("pageerror", (err) => errors.push(`${file}: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`${file}: ${msg.text()}`);
  });
  await page.goto(BASE + route, { waitUntil: "networkidle" });
  const target = page.locator(selector).first();
  await target.scrollIntoViewIfNeeded();
  await page.waitForTimeout(950);
  await target.screenshot({ path: path.join(OUT, `${file}.png`) });
  const box = await target.boundingBox();
  console.log(`${file}: ${Math.round(box?.width ?? 0)}x${Math.round(box?.height ?? 0)}`);
  await context.close();
}

await browser.close();
if (errors.length) {
  console.error("ERRORS:\n" + errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("No console or page errors.");
}
