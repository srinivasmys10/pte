// Visual QA helper: captures full-page screenshots of every route at desktop
// and mobile widths using the locally installed Google Chrome.
// Usage: node scripts/shots.mjs [baseUrl]
import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const BASE = process.argv[2] ?? "http://127.0.0.1:4173";
const OUT = path.resolve("evidence");
await mkdir(OUT, { recursive: true });

const ROUTES = [
  ["home", "/#/"],
  ["speaking", "/#/speaking"],
  ["writing", "/#/writing"],
  ["reading", "/#/reading"],
  ["listening", "/#/listening"],
  ["plan", "/#/plan"],
  ["sources", "/#/sources"],
  ["english", "/#/english"],
];

const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];

async function capture(name, route, width, height, fullPage = true) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`${name} console: ${msg.text()}`);
  });
  page.on("pageerror", (err) => errors.push(`${name} pageerror: ${err.message}`));
  await page.goto(BASE + route, { waitUntil: "networkidle" });
  // Scroll every reveal element into view so IntersectionObserver fires, then
  // wait for the transition to finish before capturing the full-page image.
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const nodes = [...document.querySelectorAll(".reveal")];
    for (const node of nodes) {
      node.scrollIntoView({ block: "center", behavior: "instant" });
      await new Promise((r) => setTimeout(r, 110));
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
      { timeout: 5000 }
    )
    .catch(() => {});
  await page.waitForTimeout(900);
  const file = path.join(OUT, `${name}-${width}.png`);
  await page.screenshot({ path: file, fullPage });
  const metrics = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
    height: document.body.scrollHeight,
  }));
  console.log(
    `${name}-${width}: ${metrics.scrollW > metrics.clientW ? "OVERFLOW " + metrics.scrollW + ">" + metrics.clientW : "no x-overflow"} height=${metrics.height}`
  );
  await context.close();
}

for (const [name, route] of ROUTES) {
  await capture(name, route, 1440, 900);
}
for (const [name, route] of [
  ["home", "/#/"],
  ["speaking", "/#/speaking"],
  ["plan", "/#/plan"],
  ["english", "/#/english"],
]) {
  await capture(name, route, 390, 844);
}

await browser.close();
if (errors.length) {
  console.error("ERRORS:\n" + errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("No console or page errors.");
}
