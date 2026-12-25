/**
 * Render Describe Image visuals for the Mock Exam Lab.
 *
 * Reads `visual` descriptors from src/data/mocks/set*.js and writes a clean,
 * information-rich SVG per item to public/images/describe/<itemId>.svg.
 *
 * Usage:
 *   node scripts/build-images.mjs            # all sets present
 *   node scripts/build-images.mjs --set 3
 */
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_DIR = path.join(ROOT, "public/images/describe");
const args = process.argv.slice(2);
const onlySet = args.includes("--set") ? Number(args[args.indexOf("--set") + 1]) : null;

const C = {
  bg: "#fffaf2",
  panel: "#f7ecdd",
  ink: "#1d120d",
  soft: "#5b4638",
  muted: "#8a7767",
  grid: "#e4d5c3",
  accent: "#f2512c",
  accentSoft: "#f9c9bb",
  green: "#1d5a3a",
  greenSoft: "#bfe0c8",
  blue: "#2145d8",
  blueSoft: "#c9d4f6",
  gold: "#d99a1c",
  goldSoft: "#f4dfae",
  plum: "#6b3fa0",
  plumSoft: "#dcccf0",
};

const FONT_BODY = "Manrope, Helvetica, Arial, sans-serif";
const FONT_DISPLAY = "Georgia, 'Times New Roman', serif";

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const SERIES_COLORS = [
  [C.accent, C.accentSoft],
  [C.green, C.greenSoft],
  [C.blue, C.blueSoft],
  [C.gold, C.goldSoft],
  [C.plum, C.plumSoft],
];

function wrap(text, maxChars, maxLines = 2) {
  const words = String(text ?? "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const w of words) {
    const candidate = line ? `${line} ${w}` : w;
    if (candidate.length > maxChars && line) {
      lines.push(line);
      line = w;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = `${kept[maxLines - 1].replace(/[\s,.;:]+$/, "")}…`;
    return kept;
  }
  return lines;
}

function textBlock(lines, { x, y, size, fill = C.ink, weight = 600, anchor = "start", family = FONT_BODY, lineHeight = 1.16, letterSpacing = 0 }) {
  return lines
    .map(
      (line, i) =>
        `<text x="${x}" y="${(y + i * size * lineHeight).toFixed(1)}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"${letterSpacing ? ` letter-spacing="${letterSpacing}"` : ""}>${esc(line)}</text>`
    )
    .join("");
}

function chrome(visual, inner, { height = 600, kicker = "" } = {}) {
  const titleLines = wrap(visual.title, 44, 2);
  const capLines = visual.caption ? wrap(visual.caption, 92, 1) : [];
  const kickerText = kicker || `DESCRIBE IMAGE · ${String(visual.kind).toUpperCase()}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 ${height}" width="960" height="${height}" role="img" aria-label="${esc(visual.title)}">
  <rect width="960" height="${height}" rx="26" fill="${C.bg}"/>
  <rect x="1" y="1" width="958" height="${height - 2}" rx="25" fill="none" stroke="${C.grid}" stroke-width="2"/>
  <text x="48" y="46" font-family="${FONT_BODY}" font-size="13" font-weight="700" fill="${C.accent}" letter-spacing="2.4">${esc(kickerText)}</text>
  ${textBlock(titleLines, { x: 48, y: 86, size: 30, weight: 600, family: FONT_DISPLAY, lineHeight: 1.08 })}
  ${inner}
  ${capLines.length ? textBlock(capLines, { x: 48, y: height - 26, size: 13.5, weight: 500, fill: C.muted }) : ""}
</svg>
`;
}

function niceMax(v) {
  if (v <= 0) return 1;
  const mag = 10 ** Math.floor(Math.log10(v));
  const n = v / mag;
  const step = n <= 1.2 ? 1.2 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * mag;
}

function fmt(v) {
  if (Math.abs(v) >= 100) return String(Math.round(v));
  if (Math.abs(v) >= 10) return String(Math.round(v * 10) / 10).replace(/\.0$/, "");
  return String(Math.round(v * 100) / 100);
}

function legend(series, { x, y }) {
  if (series.length < 2) return "";
  return series
    .map((s, i) => {
      const lx = x + i * 190;
      return `<rect x="${lx}" y="${y - 11}" width="14" height="14" rx="4" fill="${SERIES_COLORS[i % SERIES_COLORS.length][0]}"/>
      <text x="${lx + 22}" y="${y + 1}" font-family="${FONT_BODY}" font-size="14" font-weight="600" fill="${C.soft}">${esc(s.name)}</text>`;
    })
    .join("");
}

/* ------------------------------------------------------------------ BAR */
function barChart(visual) {
  const W = 960;
  const H = 600;
  const topY = visual.series.length > 1 ? 200 : 172;
  const area = { left: 88, right: 56, top: topY + 26, bottom: 474 };
  const max = niceMax(Math.max(...visual.series.flatMap((s) => s.values)) * 1.08);
  const plotW = W - area.left - area.right;
  const plotH = area.bottom - area.top;
  const n = visual.labels.length;
  const groupW = plotW / n;
  const gap = 14;
  const barW = Math.min(58, (groupW - gap * 2) / visual.series.length - (visual.series.length > 1 ? 4 : 0));
  const unit = visual.unit ?? "";

  let inner = legend(visual.series, { x: 48, y: topY - 22 });
  // grid + y labels
  for (let i = 0; i <= 4; i++) {
    const val = (max / 4) * i;
    const y = area.bottom - plotH * (i / 4);
    inner += `<line x1="${area.left}" y1="${y.toFixed(1)}" x2="${W - area.right}" y2="${y.toFixed(1)}" stroke="${C.grid}" stroke-width="1.4"${i === 0 ? "" : ' stroke-dasharray="4 6"'}/>`;
    inner += `<text x="${area.left - 14}" y="${(y + 4).toFixed(1)}" font-family="${FONT_BODY}" font-size="13" font-weight="600" fill="${C.muted}" text-anchor="end">${fmt(val)}${unit === "%" ? "%" : ""}</text>`;
  }
  if (unit && unit !== "%") {
    inner += `<text x="48" y="${topY + 6}" font-family="${FONT_BODY}" font-size="12.5" font-weight="700" fill="${C.muted}">${esc(unit)}</text>`;
  }
  visual.labels.forEach((label, i) => {
    const cx = area.left + groupW * i + gap + (groupW - gap * 2) / 2;
    visual.series.forEach((s, si) => {
      const v = s.values[i] ?? 0;
      const h = Math.max(2, (v / max) * plotH);
      const x = cx - (visual.series.length * (barW + 6) - 6) / 2 + si * (barW + 6);
      const y = area.bottom - h;
      const [fill, soft] = SERIES_COLORS[si % SERIES_COLORS.length];
      const isSingle = visual.series.length === 1;
      const isPeak = v === Math.max(...s.values);
      inner += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="7" fill="${isSingle && !isPeak ? C.accentSoft : fill}"/>`;
      inner += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 9).toFixed(1)}" font-family="${FONT_BODY}" font-size="13.5" font-weight="700" fill="${C.ink}" text-anchor="middle">${fmt(v)}${unit === "%" ? "%" : ""}</text>`;
    });
    const labelLines = wrap(label, 14, 2);
    inner += textBlock(labelLines, {
      x: (area.left + groupW * i + groupW / 2).toFixed(1),
      y: area.bottom + 26,
      size: 14.5,
      weight: 600,
      fill: C.soft,
      anchor: "middle",
      lineHeight: 1.15,
    });
  });
  inner += `<line x1="${area.left}" y1="${area.bottom}" x2="${W - area.right}" y2="${area.bottom}" stroke="${C.ink}" stroke-width="2"/>`;
  return chrome(visual, inner, { height: H });
}

/* ----------------------------------------------------------------- LINE */
function lineChart(visual) {
  const W = 960;
  const H = 600;
  const topY = visual.series.length > 1 ? 200 : 172;
  const area = { left: 88, right: 64, top: topY + 26, bottom: 474 };
  const max = niceMax(Math.max(...visual.series.flatMap((s) => s.values)) * 1.1);
  const plotW = W - area.left - area.right;
  const plotH = area.bottom - area.top;
  const n = visual.labels.length;
  const stepX = n > 1 ? plotW / (n - 1) : plotW;
  const unit = visual.unit ?? "";

  let inner = legend(visual.series, { x: 48, y: topY - 22 });
  for (let i = 0; i <= 4; i++) {
    const val = (max / 4) * i;
    const y = area.bottom - plotH * (i / 4);
    inner += `<line x1="${area.left}" y1="${y.toFixed(1)}" x2="${W - area.right}" y2="${y.toFixed(1)}" stroke="${C.grid}" stroke-width="1.4"${i === 0 ? "" : ' stroke-dasharray="4 6"'}/>`;
    inner += `<text x="${area.left - 14}" y="${(y + 4).toFixed(1)}" font-family="${FONT_BODY}" font-size="13" font-weight="600" fill="${C.muted}" text-anchor="end">${fmt(val)}${unit === "%" ? "%" : ""}</text>`;
  }
  if (unit && unit !== "%") {
    inner += `<text x="48" y="${topY + 6}" font-family="${FONT_BODY}" font-size="12.5" font-weight="700" fill="${C.muted}">${esc(unit)}</text>`;
  }
  // area under first series
  const first = visual.series[0];
  const pts0 = first.values.map((v, i) => [area.left + (n > 1 ? stepX * i : plotW / 2), area.bottom - (v / max) * plotH]);
  inner += `<path d="M ${pts0[0][0].toFixed(1)} ${area.bottom} ${pts0.map((p) => `L ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ")} L ${pts0[pts0.length - 1][0].toFixed(1)} ${area.bottom} Z" fill="${C.accentSoft}" opacity="0.45"/>`;

  visual.series.forEach((s, si) => {
    const [color] = SERIES_COLORS[si % SERIES_COLORS.length];
    const pts = s.values.map((v, i) => [area.left + (n > 1 ? stepX * i : plotW / 2), area.bottom - (v / max) * plotH]);
    inner += `<polyline points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"${si > 0 ? ' stroke-dasharray="10 8"' : ""}/>`;
    s.values.forEach((v, i) => {
      const [px, py] = pts[i];
      // avoid label collisions between two series
      const offset = visual.series.length > 1 ? (si === 0 ? -14 : 22) : -16;
      inner += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6.5" fill="${C.bg}" stroke="${color}" stroke-width="3.5"/>`;
      inner += `<text x="${px.toFixed(1)}" y="${(py + offset).toFixed(1)}" font-family="${FONT_BODY}" font-size="13.5" font-weight="700" fill="${C.ink}" text-anchor="middle">${fmt(v)}${unit === "%" ? "%" : ""}</text>`;
    });
  });
  visual.labels.forEach((label, i) => {
    const x = area.left + (n > 1 ? stepX * i : plotW / 2);
    const lines = wrap(label, 13, 2);
    inner += textBlock(lines, {
      x: x.toFixed(1),
      y: area.bottom + 26,
      size: 14.5,
      weight: 600,
      fill: C.soft,
      anchor: "middle",
      lineHeight: 1.15,
    });
  });
  inner += `<line x1="${area.left}" y1="${area.bottom}" x2="${W - area.right}" y2="${area.bottom}" stroke="${C.ink}" stroke-width="2"/>`;
  return chrome(visual, inner, { height: H });
}

/* ------------------------------------------------------------------ PIE */
function pieChart(visual) {
  const H = 600;
  const s = visual.series[0];
  const total = s.values.reduce((a, b) => a + b, 0) || 1;
  const cx = 330;
  const cy = 368;
  const rOuter = 158;
  const rInner = 88;
  let angle = -Math.PI / 2;
  let inner = "";
  s.values.forEach((v, i) => {
    const frac = v / total;
    const sweep = frac * Math.PI * 2;
    const end = angle + sweep;
    const large = sweep > Math.PI ? 1 : 0;
    const p = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    const [o1x, o1y] = p(rOuter, angle);
    const [o2x, o2y] = p(rOuter, end);
    const [i2x, i2y] = p(rInner, end);
    const [i1x, i1y] = p(rInner, angle);
    const [color] = SERIES_COLORS[i % SERIES_COLORS.length];
    inner += `<path d="M ${o1x.toFixed(1)} ${o1y.toFixed(1)} A ${rOuter} ${rOuter} 0 ${large} 1 ${o2x.toFixed(1)} ${o2y.toFixed(1)} L ${i2x.toFixed(1)} ${i2y.toFixed(1)} A ${rInner} ${rInner} 0 ${large} 0 ${i1x.toFixed(1)} ${i1y.toFixed(1)} Z" fill="${color}" stroke="${C.bg}" stroke-width="4"/>`;
    // outside % labels with leader lines for slices >= 5%
    const mid = angle + sweep / 2;
    if (frac >= 0.055) {
      const [lx, ly] = p((rOuter + rInner) / 2 - 6, mid);
      inner += `<text x="${lx.toFixed(1)}" y="${(ly + 5).toFixed(1)}" font-family="${FONT_BODY}" font-size="15" font-weight="800" fill="#ffffff" text-anchor="middle">${fmt(v)}${visual.unit === "%" ? "%" : ""}</text>`;
    }
    angle = end;
  });
  inner += `<text x="${cx}" y="${cy - 8}" font-family="${FONT_DISPLAY}" font-size="22" font-weight="600" fill="${C.ink}" text-anchor="middle">${esc(visual.centerLabel ?? s.name ?? "Total")}</text>`;
  inner += `<text x="${cx}" y="${cy + 20}" font-family="${FONT_BODY}" font-size="14" font-weight="600" fill="${C.muted}" text-anchor="middle">${fmt(total)}${visual.unit === "%" ? "%" : ""} total</text>`;

  // legend list on the right
  const lx = 572;
  let ly = 232;
  visual.labels.forEach((label, i) => {
    const [color] = SERIES_COLORS[i % SERIES_COLORS.length];
    const v = s.values[i];
    inner += `<rect x="${lx}" y="${ly - 14}" width="16" height="16" rx="5" fill="${color}"/>`;
    const labelLines = wrap(label, 24, 2);
    inner += textBlock(labelLines, { x: lx + 28, y: ly, size: 16, weight: 700, fill: C.ink, lineHeight: 1.15 });
    inner += `<text x="${lx + 28}" y="${ly + (labelLines.length > 1 ? 34 : 22)}" font-family="${FONT_BODY}" font-size="13.5" font-weight="600" fill="${C.muted}">${fmt(v)}${esc(visual.unit ?? "")} · ${Math.round((v / total) * 100)}%</text>`;
    ly += labelLines.length > 1 ? 70 : 56;
  });
  return chrome(visual, inner, { height: H });
}

/* ---------------------------------------------------------------- TABLE */
function tableChart(visual) {
  const cols = visual.columns;
  const rows = visual.rows;
  const H = 600;
  const x0 = 48;
  const x1 = 912;
  const top = 196;
  const colW = (x1 - x0) / cols.length;
  const rowH = Math.min(58, (486 - top) / (rows.length + 1));
  let y = top;
  let inner = "";
  // header
  inner += `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${rowH}" rx="12" fill="${C.ink}"/>`;
  cols.forEach((c, i) => {
    const lines = wrap(c, 20, 2);
    const ty = y + rowH / 2 + 5 - (lines.length - 1) * 8;
    inner += textBlock(lines, {
      x: x0 + i * colW + (i === 0 ? 18 : colW / 2),
      y: ty,
      size: 14.5,
      weight: 700,
      fill: C.bg,
      anchor: i === 0 ? "start" : "middle",
      lineHeight: 1.1,
    });
  });
  y += rowH;
  rows.forEach((row, ri) => {
    const isLast = ri === rows.length - 1;
    inner += `<rect x="${x0}" y="${y + 3}" width="${x1 - x0}" height="${rowH - 6}" rx="10" fill="${ri % 2 === 0 ? C.panel : "transparent"}"/>`;
    inner += `<line x1="${x0}" y1="${y + rowH}" x2="${x1}" y2="${y + rowH}" stroke="${C.grid}" stroke-width="1.2"${isLast ? ' opacity="0"' : ""}/>`;
    row.forEach((cell, ci) => {
      const lines = wrap(cell, ci === 0 ? 20 : 18, 1);
      inner += textBlock(lines, {
        x: x0 + ci * colW + (ci === 0 ? 18 : colW / 2),
        y: y + rowH / 2 + 5,
        size: ci === 0 ? 15.5 : 15,
        weight: ci === 0 ? 700 : 600,
        fill: ci === 0 ? C.ink : C.soft,
        anchor: ci === 0 ? "start" : "middle",
      });
    });
    y += rowH;
  });
  return chrome(visual, inner, { height: H });
}

/* -------------------------------------------------------------- PROCESS */
function processChart(visual) {
  const H = 600;
  const steps = visual.steps;
  const perRow = steps.length <= 4 ? steps.length : Math.ceil(steps.length / 2);
  const rows = steps.length <= 4 ? 1 : 2;
  const x0 = 48;
  const x1 = 912;
  const gap = 30;
  const boxW = (x1 - x0 - gap * (perRow - 1)) / perRow;
  const boxH = rows === 1 ? 196 : 148;
  const top = rows === 1 ? 240 : 184;
  let inner = "";
  inner += `<defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="${C.ink}"/></marker></defs>`;
  steps.forEach((step, i) => {
    const row = Math.floor(i / perRow);
    // Zig-zag the second row so the flow reads left→right, down, right→left
    let col = i % perRow;
    if (row === 1) col = perRow - 1 - col;
    const x = x0 + col * (boxW + gap);
    const y = top + row * (boxH + 84);
    const [color, soft] = i === 0 || i === steps.length - 1 ? [C.accent, C.accentSoft] : [C.green, C.greenSoft];
    inner += `<rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="18" fill="${i === 0 || i === steps.length - 1 ? C.accentSoft : C.panel}" stroke="${i === 0 || i === steps.length - 1 ? C.accent : C.grid}" stroke-width="2"/>`;
    inner += `<circle cx="${x + 28}" cy="${y + 30}" r="17" fill="${color}"/>`;
    inner += `<text x="${x + 28}" y="${y + 35.5}" font-family="${FONT_BODY}" font-size="14" font-weight="800" fill="${C.bg}" text-anchor="middle">${i + 1}</text>`;
    const lines = wrap(step, Math.max(9, Math.floor((boxW - 28) / 9.2)), 4);
    inner += textBlock(lines, {
      x: x + 16,
      y: y + 86,
      size: 16.5,
      weight: 700,
      fill: C.ink,
      lineHeight: 1.22,
    });
    // arrow to next step
    if (i < steps.length - 1) {
      if (row === Math.floor((i + 1) / perRow)) {
        const dir = row === 0 ? 1 : -1;
        const ax = dir === 1 ? x + boxW + 4 : x - 4;
        inner += `<line x1="${ax}" y1="${y + boxH / 2}" x2="${ax + dir * (gap - 8)}" y2="${y + boxH / 2}" stroke="${C.ink}" stroke-width="2.6" marker-end="url(#arrow)"/>`;
      } else {
        // vertical connector down at the row end
        const cx = x + boxW / 2;
        inner += `<line x1="${cx}" y1="${y + boxH + 4}" x2="${cx}" y2="${y + boxH + 76}" stroke="${C.ink}" stroke-width="2.6" marker-end="url(#arrow)"/>`;
      }
    }
  });
  return chrome(visual, inner, { height: H });
}

const RENDERERS = { bar: barChart, line: lineChart, pie: pieChart, table: tableChart, process: processChart };

async function main() {
  await fsp.mkdir(OUT_DIR, { recursive: true });
  let built = 0;
  const missing = [];
  for (let n = 1; n <= 5; n++) {
    if (onlySet && n !== onlySet) continue;
    const file = path.join(ROOT, "src/data/mocks", `set${n}.js`);
    if (!fs.existsSync(file)) {
      console.log(`set${n}: missing — skipped`);
      continue;
    }
    const mod = await import(`${pathToFileURL(file).href}?t=${Date.now()}`);
    const set = mod.default;
    for (const item of set?.sections?.speaking ?? []) {
      if (item.type !== "describe-image") continue;
      const render = RENDERERS[item.visual?.kind];
      if (!render) {
        missing.push(`${item.id}: unknown visual kind ${item.visual?.kind}`);
        continue;
      }
      const svg = render(item.visual);
      await fsp.writeFile(path.join(OUT_DIR, `${item.id}.svg`), svg);
      built += 1;
    }
  }
  if (!onlySet) {
    const bankDir = path.join(ROOT, "src/data/drills/bank");
    const walk = (dir) => {
      if (!fs.existsSync(dir)) return [];
      const out = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) out.push(...walk(full));
        else if (entry.name.endsWith(".js")) out.push(full);
      }
      return out.sort();
    };
    for (const file of walk(bankDir)) {
      const mod = await import(`${pathToFileURL(file).href}?t=${Date.now()}`);
      for (const item of mod.default ?? mod.items ?? []) {
        if (item.type !== "describe-image") continue;
        const render = RENDERERS[item.visual?.kind];
        if (!render) {
          missing.push(`${item.id}: unknown visual kind ${item.visual?.kind}`);
          continue;
        }
        const svg = render(item.visual);
        await fsp.writeFile(path.join(OUT_DIR, `${item.id}.svg`), svg);
        built += 1;
      }
    }
  }
  console.log(`Describe Image SVGs written: ${built} → public/images/describe/`);
  if (missing.length) {
    missing.forEach((m) => console.error(`  - ${m}`));
    process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
