/**
 * Mock Exam Lab — content validator.
 * Usage:
 *   node scripts/validate-content.mjs            # validate all existing sets + quizzes
 *   node scripts/validate-content.mjs --set 1    # validate one set while authoring
 *   node scripts/validate-content.mjs --require-all  # release gate: all 5 sets + quizzes
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { SET_BLUEPRINT } from "../src/data/mocks/manifest.js";
import { DRILL_CATEGORIES } from "../src/data/mocks/categories.js";

const ROOT = path.resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
const onlySet = args.includes("--set") ? Number(args[args.indexOf("--set") + 1]) : null;
const requireAll = args.includes("--require-all");

// Mock audio uses only UK, Australian and US accents (Apple `say` library).
const VOICES = ["Daniel", "Karen", "Samantha"];
const VISUAL_KINDS = ["bar", "line", "pie", "table", "process"];

const errors = [];
const warnings = [];
const stats = { sets: 0, items: 0, words: 0 };

const fail = (ctx, msg) => errors.push(`${ctx}: ${msg}`);
const words = (s) => String(s ?? "").trim().split(/\s+/).filter(Boolean);
const wc = (s) => words(String(s ?? "").replace(/\[\d+\]/g, " ")).length;
const norm = (s) => String(s ?? "").toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "");
const isInt = (n) => Number.isInteger(n);
const isStr = (s) => typeof s === "string" && s.trim().length > 0;

function checkRange(ctx, label, text, min, max) {
  const n = wc(text);
  if (n < min || n > max) fail(ctx, `${label} has ${n} words (expected ${min}–${max})`);
  return n;
}

function validateAudio(ctx, item, { minWords = 1, maxWords = 400, single = false, multiSpeaker = false } = {}) {
  const audio = item.audio;
  if (!Array.isArray(audio) || audio.length === 0) {
    fail(ctx, "audio must be a non-empty array of { voice, text }");
    return 0;
  }
  if (single && audio.length !== 1) fail(ctx, "audio must contain exactly one clip");
  let total = 0;
  const speakers = new Set();
  const voices = new Set();
  audio.forEach((clip, i) => {
    if (!clip || typeof clip !== "object") return fail(ctx, `audio[${i}] must be an object`);
    if (!VOICES.includes(clip.voice)) fail(ctx, `audio[${i}].voice must be one of ${VOICES.join(", ")}`);
    if (!isStr(clip.text)) fail(ctx, `audio[${i}].text is required`);
    if (multiSpeaker) {
      if (!isStr(clip.speaker)) fail(ctx, `audio[${i}].speaker is required for group discussions`);
      if (isStr(clip.speaker)) speakers.add(clip.speaker.trim());
      voices.add(clip.voice);
    }
    total += words(clip.text).length;
  });
  if (multiSpeaker) {
    if (speakers.size !== 3) fail(ctx, `group discussion needs exactly 3 distinct speakers (found ${speakers.size})`);
    if (voices.size < 2) fail(ctx, "group discussion should use at least 2 different voices");
    if (audio.length < 6 || audio.length > 12) fail(ctx, `group discussion should have 6–12 turns (found ${audio.length})`);
  }
  if (!multiSpeaker && total < minWords) fail(ctx, `audio script has ${total} words (min ${minWords})`);
  if (total > maxWords) fail(ctx, `audio script has ${total} words (max ${maxWords})`);
  return total;
}

function validatePlaceholders(ctx, text, n) {
  for (let i = 1; i <= n; i++) {
    const hits = String(text).split(`[${i}]`).length - 1;
    if (hits !== 1) fail(ctx, `placeholder [${i}] must appear exactly once (found ${hits})`);
  }
  const stray = [...String(text).matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1])).filter((x) => x > n);
  if (stray.length) fail(ctx, `text has placeholder(s) beyond [${n}]: ${[...new Set(stray)].join(", ")}`);
}

function validateVisual(ctx, visual) {
  if (!visual || typeof visual !== "object") return fail(ctx, "visual object is required for describe-image");
  const { kind, title } = visual;
  if (!VISUAL_KINDS.includes(kind)) return fail(ctx, `visual.kind must be one of ${VISUAL_KINDS.join(", ")}`);
  if (!isStr(title)) fail(ctx, "visual.title is required");
  if (kind === "process") {
    if (!Array.isArray(visual.steps) || visual.steps.length < 4 || visual.steps.length > 7 || !visual.steps.every(isStr)) {
      fail(ctx, "process visual needs steps: 4–7 non-empty strings");
    }
    return;
  }
  if (kind === "table") {
    if (!Array.isArray(visual.columns) || visual.columns.length < 3 || visual.columns.length > 5) fail(ctx, "table visual needs 3–5 columns");
    if (!Array.isArray(visual.rows) || visual.rows.length < 3 || visual.rows.length > 7) fail(ctx, "table visual needs 3–7 rows");
    (visual.rows ?? []).forEach((row, i) => {
      if (!Array.isArray(row) || row.length !== (visual.columns ?? []).length) fail(ctx, `table row ${i + 1} must match columns length`);
    });
    return;
  }
  // bar | line | pie
  if (!Array.isArray(visual.labels) || visual.labels.length < 4 || visual.labels.length > 8) fail(ctx, `${kind} visual needs 4–8 labels`);
  if (!Array.isArray(visual.series) || visual.series.length === 0) fail(ctx, `${kind} visual needs at least one series`);
  if (kind === "pie" && visual.series?.length !== 1) fail(ctx, "pie visual needs exactly one series");
  if (kind !== "pie" && visual.series && visual.series.length > 2) fail(ctx, `${kind} visual supports 1–2 series`);
  (visual.series ?? []).forEach((s, i) => {
    if (!isStr(s?.name)) fail(ctx, `visual.series[${i}].name is required`);
    if (!Array.isArray(s?.values) || s.values.length !== (visual.labels ?? []).length) {
      fail(ctx, `visual.series[${i}].values must have one number per label`);
    } else if (!s.values.every((v) => typeof v === "number" && Number.isFinite(v) && v >= 0)) {
      fail(ctx, `visual.series[${i}].values must be non-negative numbers`);
    }
  });
}

const VALIDATORS = {
  "personal-intro": (ctx, item) => {
    if (!isStr(item.prompt)) fail(ctx, "prompt is required");
  },
  "read-aloud": (ctx, item) => {
    if (!isStr(item.text)) return fail(ctx, "text is required");
    const w = checkRange(ctx, "read-aloud text", item.text, 45, 68);
    if (/\[|\]|\{|\}/.test(item.text)) fail(ctx, "read-aloud text must be plain prose (no placeholders)");
    return w;
  },
  "repeat-sentence": (ctx, item) => {
    const n = validateAudio(ctx, item, { single: true, minWords: 8, maxWords: 16 });
    return n;
  },
  "describe-image": (ctx, item) => {
    validateVisual(ctx, item.visual);
  },
  "retell-lecture": (ctx, item) => {
    if (!isStr(item.topic)) fail(ctx, "topic is required");
    return validateAudio(ctx, item, { single: true, minWords: 110, maxWords: 190 });
  },
  "answer-short": (ctx, item) => {
    if (!isStr(item.answer)) fail(ctx, "answer (model answer) is required");
    if (!isStr(item.explanation)) fail(ctx, "explanation is required");
    return validateAudio(ctx, item, { single: true, minWords: 5, maxWords: 30 });
  },
  "summarize-group-discussion": (ctx, item) => {
    if (!isStr(item.topic)) fail(ctx, "topic is required");
    return validateAudio(ctx, item, { multiSpeaker: true, minWords: 200, maxWords: 320 });
  },
  "respond-to-situation": (ctx, item) => {
    if (!isStr(item.situation)) return fail(ctx, "situation (on-screen text) is required");
    checkRange(ctx, "situation text", item.situation, 18, 60);
    const n = validateAudio(ctx, item, { single: true, minWords: 18, maxWords: 60 });
    const audioText = item.audio?.[0]?.text ?? "";
    if (norm(words(audioText).join(" ")) && words(audioText).map(norm).join(" ") !== words(item.situation).map(norm).join(" ")) {
      fail(ctx, "RTS audio must read the same situation text shown on screen (word-for-word)");
    }
    return n;
  },
  "summarize-written-text": (ctx, item) => {
    if (!isStr(item.sourceTitle)) fail(ctx, "sourceTitle is required");
    if (!isStr(item.text)) return fail(ctx, "text (source passage) is required");
    checkRange(ctx, "SWT source passage", item.text, 180, 280);
    if (/\[\d+\]/.test(item.text)) fail(ctx, "SWT text must be plain prose");
  },
  "write-essay": (ctx, item) => {
    if (!isStr(item.prompt)) return fail(ctx, "prompt is required");
    checkRange(ctx, "essay prompt", item.prompt, 8, 45);
  },
  "fib-dropdown": (ctx, item) => {
    if (!isStr(item.text)) return fail(ctx, "text is required");
    if (!Array.isArray(item.blanks) || item.blanks.length < 5 || item.blanks.length > 6) {
      return fail(ctx, `blanks must have 5–6 entries (found ${item.blanks?.length ?? 0})`);
    }
    validatePlaceholders(ctx, item.text, item.blanks.length);
    checkRange(ctx, "FIB dropdown passage", item.text, 90, 170);
    item.blanks.forEach((b, i) => {
      if (!Array.isArray(b.options) || b.options.length !== 4 || !b.options.every(isStr)) fail(ctx, `blanks[${i}].options must be 4 non-empty strings`);
      if (new Set((b.options ?? []).map((o) => String(o).toLowerCase())).size !== 4) fail(ctx, `blanks[${i}] options must be distinct`);
      if (!isInt(b.answer) || b.answer < 0 || b.answer > 3) fail(ctx, `blanks[${i}].answer must be an index 0–3`);
    });
  },
  "fib-drag-drop": (ctx, item) => {
    if (!isStr(item.text)) return fail(ctx, "text is required");
    if (!Array.isArray(item.bank) || !Array.isArray(item.answers)) return fail(ctx, "bank and answers arrays are required");
    const n = item.answers.length;
    if (n < 5 || n > 7) fail(ctx, `answers must have 5–7 blanks (found ${n})`);
    if (item.bank.length < n + 2 || item.bank.length > n + 4) fail(ctx, `bank should have ${n + 2}–${n + 4} words (found ${item.bank.length})`);
    if (new Set(item.bank.map((w) => String(w).toLowerCase())).size !== item.bank.length) fail(ctx, "bank words must be unique");
    const bankLower = new Set(item.bank.map((w) => String(w).toLowerCase()));
    item.answers.forEach((a, i) => {
      if (!isStr(a)) fail(ctx, `answers[${i}] must be a non-empty string`);
      else if (!bankLower.has(a.toLowerCase())) fail(ctx, `answers[${i}] "${a}" is not in bank`);
    });
    if (new Set(item.answers.map((a) => String(a).toLowerCase())).size !== n) fail(ctx, "answers should be distinct (single-use bank)");
    validatePlaceholders(ctx, item.text, n);
    checkRange(ctx, "FIB drag-drop passage", item.text, 80, 170);
  },
  "reorder-paragraph": (ctx, item) => {
    if (!Array.isArray(item.paragraphs) || item.paragraphs.length < 4 || item.paragraphs.length > 5) {
      return fail(ctx, `paragraphs must have 4–5 entries (found ${item.paragraphs?.length ?? 0})`);
    }
    item.paragraphs.forEach((p, i) => checkRange(ctx, `paragraph ${i + 1}`, p, 12, 38));
    if (!isStr(item.explanation)) fail(ctx, "explanation is required");
  },
  "mcq-multiple": (ctx, item) => {
    if (!isStr(item.prompt)) fail(ctx, "prompt is required");
    if (!isStr(item.explanation)) fail(ctx, "explanation is required");
    if (!Array.isArray(item.options) || item.options.length !== 5 || !item.options.every(isStr)) fail(ctx, "options must be 5 non-empty strings");
    if (!Array.isArray(item.answers) || item.answers.length < 2 || item.answers.length > 3) {
      fail(ctx, "answers must be an array of 2–3 correct indices");
    } else {
      const uniq = new Set(item.answers);
      if (uniq.size !== item.answers.length) fail(ctx, "answers indices must be distinct");
      item.answers.forEach((a) => { if (!isInt(a) || a < 0 || a > 4) fail(ctx, `answer index ${a} out of range`); });
    }
    if (item.audio) {
      validateAudio(ctx, item, { minWords: 80, maxWords: 150 });
      if (isStr(item.text)) fail(ctx, "listening mcq-multiple uses audio, not text");
    } else {
      if (!isStr(item.text)) return fail(ctx, "reading mcq-multiple needs text (or audio)");
      checkRange(ctx, "mcq-multiple passage", item.text, 100, 190);
    }
  },
  "mcq-single": (ctx, item) => {
    if (!isStr(item.prompt)) fail(ctx, "prompt is required");
    if (!isStr(item.explanation)) fail(ctx, "explanation is required");
    if (!Array.isArray(item.options) || item.options.length !== 4 || !item.options.every(isStr)) fail(ctx, "options must be 4 non-empty strings");
    if (!isInt(item.answer) || item.answer < 0 || item.answer > 3) fail(ctx, "answer must be an index 0–3");
    if (item.audio) {
      validateAudio(ctx, item, { minWords: 65, maxWords: 135 });
      if (isStr(item.text)) fail(ctx, "listening mcq-single uses audio, not text");
    } else {
      if (!isStr(item.text)) return fail(ctx, "reading mcq-single needs text (or audio)");
      checkRange(ctx, "mcq-single passage", item.text, 80, 170);
    }
  },
  "summarize-spoken-text": (ctx, item) => {
    if (!isStr(item.topic)) fail(ctx, "topic is required");
    return validateAudio(ctx, item, { single: true, minWords: 120, maxWords: 175 });
  },
  "fib-type-in": (ctx, item) => {
    if (!isStr(item.text)) return fail(ctx, "text is required");
    if (!Array.isArray(item.answers) || item.answers.length < 2 || item.answers.length > 3) return fail(ctx, "answers must hold 2–3 missing words");
    validatePlaceholders(ctx, item.text, item.answers.length);
    checkRange(ctx, "FIB type-in text", item.text, 55, 130);
    const n = validateAudio(ctx, item, { single: true, minWords: 80, maxWords: 160 });
    const audioLower = words(item.audio?.[0]?.text).map((w) => w.toLowerCase().replace(/[^a-z0-9'-]/g, ""));
    item.answers.forEach((a, i) => {
      if (!isStr(a)) return fail(ctx, `answers[${i}] must be a non-empty string`);
      if (!audioLower.includes(String(a).toLowerCase().replace(/[^a-z0-9'-]/g, ""))) fail(ctx, `answers[${i}] "${a}" must appear verbatim in the audio script`);
    });
    return n;
  },
  "highlight-correct-summary": (ctx, item) => {
    if (!Array.isArray(item.options) || item.options.length < 4 || item.options.length > 5 || !item.options.every(isStr)) return fail(ctx, "options must be 4–5 paragraphs");
    item.options.forEach((o, i) => checkRange(ctx, `option ${i + 1}`, o, 18, 48));
    if (!isInt(item.answer) || item.answer < 0 || item.answer >= item.options.length) fail(ctx, "answer index out of range");
    if (!isStr(item.explanation)) fail(ctx, "explanation is required");
    return validateAudio(ctx, item, { single: true, minWords: 90, maxWords: 165 });
  },
  "select-missing-word": (ctx, item) => {
    if (!Array.isArray(item.options) || item.options.length !== 4 || !item.options.every(isStr)) return fail(ctx, "options must be 4 non-empty strings");
    if (!isInt(item.answer) || item.answer < 0 || item.answer > 3) fail(ctx, "answer must be an index 0–3");
    if (!isStr(item.explanation)) fail(ctx, "explanation is required");
    return validateAudio(ctx, item, { single: true, minWords: 75, maxWords: 140 });
  },
  "highlight-incorrect-words": (ctx, item) => {
    if (!Array.isArray(item.words) || item.words.length < 40 || item.words.length > 95) return fail(ctx, "words must be an array of 40–95 displayed tokens");
    if (!item.words.every(isStr)) fail(ctx, "every displayed word token must be a non-empty string");
    if (!Array.isArray(item.wrong) || item.wrong.length < 3 || item.wrong.length > 5) fail(ctx, "wrong must list 3–5 incorrect-word indices");
    if (!isStr(item.explanation)) fail(ctx, "explanation is required");
    if (!item.audio || item.audio.length !== 1) return fail(ctx, "HIW needs exactly one audio clip (the correct passage)");
    validateAudio(ctx, item, { single: true, minWords: 45, maxWords: 95 });
    const audioTokens = words(item.audio?.[0]?.text);
    if (audioTokens.length !== item.words.length) {
      fail(ctx, `displayed words (${item.words.length}) must align 1:1 with audio tokens (${audioTokens.length})`);
    } else {
      const wrongSet = new Set(item.wrong);
      item.words.forEach((w, i) => {
        const same = norm(w) === norm(audioTokens[i]);
        if (wrongSet.has(i) && same) fail(ctx, `wrong index ${i} "${w}" matches the audio word "${audioTokens[i]}"`);
        if (!wrongSet.has(i) && !same) fail(ctx, `index ${i} "${w}" differs from audio word "${audioTokens[i]}" but is not listed in wrong`);
      });
    }
    if (!item.wrong.every((i) => isInt(i) && i >= 0 && i < item.words.length)) fail(ctx, "wrong indices out of range");
    if (new Set(item.wrong).size !== item.wrong.length) fail(ctx, "wrong indices must be unique");
  },
  "write-from-dictation": (ctx, item) => {
    if (!isStr(item.text)) return fail(ctx, "text is required");
    checkRange(ctx, "WFD sentence", item.text, 8, 16);
    const n = validateAudio(ctx, item, { single: true, minWords: 8, maxWords: 16 });
    const a = words(item.audio?.[0]?.text).map(norm).join(" ");
    if (a !== words(item.text).map(norm).join(" ")) fail(ctx, "WFD audio script and text must be identical (ignoring punctuation)");
    return n;
  },
};

function validateSet(set, expectedNumber) {
  const ctxAll = `set${expectedNumber}`;
  if (!set || typeof set !== "object") return fail(ctxAll, "default export must be an object");
  const id = `set${expectedNumber}`;
  if (set.id !== id) fail(ctxAll, `id must be "${id}"`);
  if (set.number !== expectedNumber) fail(ctxAll, `number must be ${expectedNumber}`);
  if (!isStr(set.title)) fail(ctxAll, "title is required");
  if (!isStr(set.difficulty)) fail(ctxAll, "difficulty is required");
  if (!isStr(set.blurb)) fail(ctxAll, "blurb is required");
  const sections = set.sections ?? {};
  const seen = new Set();
  let setWords = 0;
  for (const [section, blueprint] of Object.entries(SET_BLUEPRINT)) {
    const items = sections[section];
    if (!Array.isArray(items)) { fail(ctxAll, `sections.${section} must be an array`); continue; }
    const expectedSequence = Object.entries(blueprint).flatMap(([type, n]) => Array.from({ length: n }, () => type));
    const actualSequence = items.map((it) => it?.type);
    if (actualSequence.length !== expectedSequence.length) {
      fail(ctxAll, `sections.${section} has ${actualSequence.length} items (expected ${expectedSequence.length})`);
    } else if (actualSequence.join(",") !== expectedSequence.join(",")) {
      fail(ctxAll, `sections.${section} item order/types differ from blueprint. Expected: ${expectedSequence.join(", ")}`);
    }
    items.forEach((item, idx) => {
      const ctx = `${ctxAll}/${item?.id ?? `${section}[${idx}]`}`;
      if (!item || typeof item !== "object") return fail(ctx, "item must be an object");
      if (!isStr(item.id)) fail(ctx, "id is required");
      else if (!item.id.startsWith(`m${expectedNumber}-`)) fail(ctx, `id must start with "m${expectedNumber}-"`);
      else if (seen.has(item.id)) fail(ctx, "duplicate id across sections");
      else seen.add(item.id);
      if (typeof item.type !== "string" || !(item.type in VALIDATORS)) {
        fail(ctx, `unknown type "${item.type}"`);
        return;
      }
      if (item.type !== expectedSequence[idx] && actualSequence.length === expectedSequence.length) {
        fail(ctx, `item type "${item.type}" is out of exam order`);
      }
      const before = errors.length;
      const w = VALIDATORS[item.type]?.(ctx, item);
      if (typeof w === "number") setWords += w;
      if (errors.length === before && item.explanation !== undefined && !isStr(item.explanation)) {
        fail(ctx, "explanation must not be empty when present");
      }
    });
  }
  const expectedTotal = Object.values(SET_BLUEPRINT).reduce((sum, part) => sum + Object.values(part).reduce((a, b) => a + b, 0), 0);
  if (seen.size !== expectedTotal) warnings.push(`${id}: ${seen.size} unique items (expected ${expectedTotal})`);
  stats.sets += 1;
  stats.items += seen.size;
  stats.words += setWords;
  return { items: seen.size, words: setWords };
}

async function loadSetFile(n) {
  const file = path.join(ROOT, "src/data/mocks", `set${n}.js`);
  if (!fs.existsSync(file)) return { file, missing: true };
  try {
    const mod = await import(`${pathToFileURL(file).href}?t=${Date.now()}`);
    return { file, set: mod.default };
  } catch (e) {
    errors.push(`set${n}: failed to import ${file} — ${e.message}`);
    return { file, set: null };
  }
}

const summary = [];
for (let n = 1; n <= 5; n++) {
  if (onlySet && n !== onlySet) continue;
  const { missing, set } = await loadSetFile(n);
  if (missing) {
    if (requireAll || onlySet) errors.push(`set${n}: file src/data/mocks/set${n}.js is missing`);
    else warnings.push(`set${n}: not authored yet`);
    continue;
  }
  if (!set) continue;
  const before = errors.length;
  const stat = validateSet(set, n);
  summary.push({ id: `set${n}`, items: stat?.items ?? 0, words: stat?.words ?? 0, errors: errors.length - before });
}

// ── Category quizzes (authored separately) ────────────────────────────────
const quizFile = path.join(ROOT, "src/data/drills/quizzes.js");
if (fs.existsSync(quizFile)) {
  try {
    const mod = await import(`${pathToFileURL(quizFile).href}?t=${Date.now()}`);
    const quizzes = mod.CATEGORY_QUIZZES ?? mod.default ?? {};
    if (!onlySet) {
      const expectedKeys = DRILL_CATEGORIES.map((c) => `${c.section}/${c.slug}`);
      const seenQ = new Map();
      expectedKeys.forEach((key) => {
        const list = quizzes[key];
        if (!Array.isArray(list)) return fail(`quiz ${key}`, "missing category quiz");
        if (list.length !== 50) fail(`quiz ${key}`, `expected 50 questions, found ${list.length}`);
        list.forEach((q, i) => {
          const ctx = `quiz ${key} Q${i + 1}`;
          if (!isStr(q?.q)) fail(ctx, "question text is required");
          if (!Array.isArray(q?.options) || q.options.length !== 4 || !q.options.every(isStr)) fail(ctx, "must have 4 non-empty options");
          if (!isInt(q?.answer) || q.answer < 0 || q.answer > 3) fail(ctx, "answer index must be 0–3");
          if (!isStr(q?.explain) || q.explain.length < 25) fail(ctx, "explain must be a sentence of at least 25 chars");
          if (q?.q) {
            const k = q.q.trim().toLowerCase();
            if (seenQ.has(k)) fail(ctx, `duplicate question also used at ${seenQ.get(k)}`);
            else seenQ.set(k, ctx);
          }
        });
      });
      Object.keys(quizzes).forEach((k) => { if (!expectedKeys.includes(k)) fail(`quiz ${k}`, "unknown category key"); });
      warnings.push(`quizzes: ${Object.keys(quizzes).length} categories present`);
    }
  } catch (e) {
    errors.push(`quizzes: failed to import src/data/drills/quizzes.js — ${e.message}`);
  }
} else if (requireAll && !onlySet) {
  errors.push("quizzes: src/data/drills/quizzes.js is missing");
} else if (!onlySet) {
  warnings.push("quizzes: not authored yet");
}

console.log("Mock content validation");
summary.forEach((s) => console.log(`  ${s.id}: ${s.items} items, ${s.words} script words, ${s.errors} error(s)`));
console.log(`  totals: ${stats.sets} set(s), ${stats.items} items, ${stats.words} script words`);
warnings.forEach((w) => console.log(`  note: ${w}`));
if (errors.length) {
  console.log(`\n${errors.length} error(s):`);
  errors.slice(0, 120).forEach((e) => console.log(`  - ${e}`));
  if (errors.length > 120) console.log(`  … and ${errors.length - 120} more`);
  process.exit(1);
}
console.log("\nAll checked mock content is valid.");
