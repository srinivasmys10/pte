/**
 * Drill bank + rules quiz validator.
 *
 * Usage:
 *   node scripts/validate-drills.mjs                       # all 26 categories
 *   node scripts/validate-drills.mjs --category reading/fib-dropdown
 *   node scripts/validate-drills.mjs --assets              # also check built audio/SVG files
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { DRILL_CATEGORIES } from "../src/data/mocks/categories.js";

const ROOT = path.resolve(import.meta.dirname, "..");
const BANK_DIR = path.join(ROOT, "src/data/drills/bank");
const QUIZ_DIR = path.join(ROOT, "src/data/drills/quizzes");
const AUDIO_DIR = path.join(ROOT, "public/audio/mocks/drills");
const IMG_DIR = path.join(ROOT, "public/images/describe");
const args = process.argv.slice(2);
const onlyCat = args.includes("--category") ? args[args.indexOf("--category") + 1] : null;
const checkAssets = args.includes("--assets");
const allowPartial = args.includes("--allow-partial");
const bankOnly = args.includes("--bank-only");
const quizOnly = args.includes("--quiz-only");
const TARGET = 50;

const VOICES = ["Daniel", "Karen", "Samantha"];
const VISUAL_KINDS = ["bar", "line", "pie", "table", "process"];
const PREFIX = {
  "speaking/personal-intro": "d-pi-",
  "speaking/read-aloud": "d-ra-",
  "speaking/repeat-sentence": "d-rs-",
  "speaking/describe-image": "d-di-",
  "speaking/retell-lecture": "d-rl-",
  "speaking/answer-short": "d-asq-",
  "speaking/summarize-group-discussion": "d-sgd-",
  "speaking/respond-to-situation": "d-rts-",
  "writing/summarize-written-text": "d-swt-w-",
  "writing/write-essay": "d-essay-",
  "writing/write-from-dictation": "d-wfd-w-",
  "writing/summarize-spoken-text": "d-sst-w-",
  "reading/fib-dropdown": "d-fibd-",
  "reading/fib-drag-drop": "d-fibdd-",
  "reading/swt-reading": "d-swt-r-",
  "reading/reorder-paragraph": "d-ro-",
  "reading/mcq-multiple": "d-mcqm-r-",
  "reading/mcq-single": "d-mcqs-r-",
  "listening/summarize-spoken-text": "d-sst-l-",
  "listening/mcq-multiple": "d-mcqm-l-",
  "listening/fib-type-in": "d-fibl-",
  "listening/highlight-correct-summary": "d-hcs-",
  "listening/mcq-single": "d-mcqs-l-",
  "listening/select-missing-word": "d-smw-",
  "listening/highlight-incorrect-words": "d-hiw-",
  "listening/write-from-dictation": "d-wfd-l-",
};
const TYPE = {
  "speaking/personal-intro": "personal-intro",
  "speaking/read-aloud": "read-aloud",
  "speaking/repeat-sentence": "repeat-sentence",
  "speaking/describe-image": "describe-image",
  "speaking/retell-lecture": "retell-lecture",
  "speaking/answer-short": "answer-short",
  "speaking/summarize-group-discussion": "summarize-group-discussion",
  "speaking/respond-to-situation": "respond-to-situation",
  "writing/summarize-written-text": "summarize-written-text",
  "writing/write-essay": "write-essay",
  "writing/write-from-dictation": "write-from-dictation",
  "writing/summarize-spoken-text": "summarize-spoken-text",
  "reading/fib-dropdown": "fib-dropdown",
  "reading/fib-drag-drop": "fib-drag-drop",
  "reading/swt-reading": "summarize-written-text",
  "reading/reorder-paragraph": "reorder-paragraph",
  "reading/mcq-multiple": "mcq-multiple",
  "reading/mcq-single": "mcq-single",
  "listening/summarize-spoken-text": "summarize-spoken-text",
  "listening/mcq-multiple": "mcq-multiple",
  "listening/fib-type-in": "fib-type-in",
  "listening/highlight-correct-summary": "highlight-correct-summary",
  "listening/mcq-single": "mcq-single",
  "listening/select-missing-word": "select-missing-word",
  "listening/highlight-incorrect-words": "highlight-incorrect-words",
  "listening/write-from-dictation": "write-from-dictation",
};
const AUDIO_CATS = new Set([
  "speaking/repeat-sentence",
  "speaking/retell-lecture",
  "speaking/answer-short",
  "speaking/summarize-group-discussion",
  "speaking/respond-to-situation",
  "writing/write-from-dictation",
  "writing/summarize-spoken-text",
  "listening/summarize-spoken-text",
  "listening/mcq-multiple",
  "listening/fib-type-in",
  "listening/highlight-correct-summary",
  "listening/mcq-single",
  "listening/select-missing-word",
  "listening/highlight-incorrect-words",
  "listening/write-from-dictation",
]);
const errors = [];
const warnings = [];
const fail = (ctx, msg) => errors.push(`${ctx}: ${msg}`);
const warn = (ctx, msg) => warnings.push(`${ctx}: ${msg}`);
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
  if (!Array.isArray(visual.labels) || visual.labels.length < 4 || visual.labels.length > 8) fail(ctx, `${kind} visual needs 4–8 labels`);
  if (!Array.isArray(visual.series) || visual.series.length === 0) fail(ctx, `${kind} visual needs at least one series`);
  if (kind === "pie" && visual.series?.length !== 1) fail(ctx, "pie visual needs exactly one series");
  if (kind !== "pie" && visual.series && visual.series.length > 2) fail(ctx, `${kind} visual supports 1–2 series`);
  (visual.series ?? []).forEach((s, i) => {
    if (!isStr(s?.name)) fail(ctx, `series[${i}].name is required`);
    if (!Array.isArray(s?.values) || s.values.length !== (visual.labels ?? []).length) {
      fail(ctx, `series[${i}].values must have one number per label`);
    } else if (!s.values.every((v) => typeof v === "number" && Number.isFinite(v) && v >= 0)) {
      fail(ctx, `series[${i}].values must be non-negative numbers`);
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
  "repeat-sentence": (ctx, item) => validateAudio(ctx, item, { single: true, minWords: 8, maxWords: 16 }),
  "describe-image": (ctx, item) => validateVisual(ctx, item.visual),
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
    if (words(audioText).map(norm).join(" ") !== words(item.situation).map(norm).join(" ")) {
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
    if (!/^Write a 200[–-]300 word essay on the following topic:/.test(item.prompt)) {
      fail(ctx, 'essay prompt must start "Write a 200–300 word essay on the following topic:"');
    }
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
    if (!isStr(item.text)) fail(ctx, "text is required");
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
      if (new Set(item.answers).size !== item.answers.length) fail(ctx, "answers indices must be distinct");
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
    if (!isStr(item.text)) fail(ctx, "text is required");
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
    if (!Array.isArray(item.options) || item.options.length !== 4 || !item.options.every(isStr)) fail(ctx, "options must be 4 non-empty strings");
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
    if (!isStr(item.text)) fail(ctx, "text is required");
    checkRange(ctx, "WFD sentence", item.text, 8, 16);
    const n = validateAudio(ctx, item, { single: true, minWords: 8, maxWords: 16 });
    const a = words(item.audio?.[0]?.text).map(norm).join(" ");
    if (a !== words(item.text).map(norm).join(" ")) fail(ctx, "WFD audio script and text must be identical (ignoring punctuation)");
    return n;
  },
};

function walkJs(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkJs(full));
    else if (entry.name.endsWith(".js")) out.push(full);
  }
  return out.sort();
}

async function importDefault(file) {
  try {
    const mod = await import(`${pathToFileURL(file).href}?t=${Date.now()}`);
    return mod.default ?? mod.items ?? null;
  } catch (e) {
    fail(path.relative(ROOT, file), `failed to import: ${e.message}`);
    return null;
  }
}

function fingerprint(item) {
  if (item.type === "describe-image") return ""; // visuals allowed to share nothing; compared separately
  if (item.type === "reorder-paragraph") return item.paragraphs.join(" ").toLowerCase().replace(/\s+/g, " ").trim();
  if (item.text) return item.text.toLowerCase().replace(/\s+/g, " ").trim();
  if (item.situation) return item.situation.toLowerCase().replace(/\s+/g, " ").trim();
  if (item.prompt) return item.prompt.toLowerCase().replace(/\s+/g, " ").trim();
  if (item.audio?.[0]?.text) return item.audio.map((c) => c.text).join(" ").toLowerCase().replace(/\s+/g, " ").trim();
  return "";
}

const seenFingerprints = new Map();
const seenIds = new Set();
const seenQuestions = new Map();
let totalItems = 0;
let totalQuiz = 0;
const summary = [];

const cats = DRILL_CATEGORIES.filter((c) => !onlyCat || `${c.section}/${c.slug}` === onlyCat);
if (onlyCat && !cats.length) {
  console.error(`Unknown category: ${onlyCat}`);
  process.exit(1);
}

for (const cat of cats) {
  const key = `${cat.section}/${cat.slug}`;
  const expectedType = TYPE[key];
  const prefix = PREFIX[key];
  const dir = path.join(BANK_DIR, cat.section, cat.slug);
  const files = quizOnly ? [] : walkJs(dir);
  const beforeErr = errors.length;
  if (!quizOnly && !files.length) {
    fail(`bank ${key}`, `no item files found in src/data/drills/bank/${cat.section}/${cat.slug}/`);
  }
  const items = [];
  for (const file of files) {
    const part = await importDefault(file);
    if (Array.isArray(part)) items.push(...part);
    else if (part !== null) fail(path.relative(ROOT, file), "default export must be an array");
  }
  if (!quizOnly && !allowPartial && items.length !== TARGET) fail(`bank ${key}`, `expected ${TARGET} items, found ${items.length}`);
  const kindCounts = {};
  const voiceCounts = { Daniel: 0, Karen: 0, Samantha: 0 };
  const answerPos = [0, 0, 0, 0];
  const mcqMCounts = new Map();
  const correctCounts = { 2: 0, 3: 0 };
  const blankPos = [0, 0, 0, 0];
  const longestAnswer = { yes: 0, total: 0 };
  items.forEach((item, idx) => {
    const ctx = `bank ${key}[${idx + 1}] ${item?.id ?? "?"}`;
    if (!item || typeof item !== "object") return fail(ctx, "item must be an object");
    if (!isStr(item.id)) fail(ctx, "id is required");
    else {
      if (!item.id.startsWith(prefix)) fail(ctx, `id must start with "${prefix}"`);
      if (seenIds.has(item.id)) fail(ctx, "duplicate id across the drill bank");
      seenIds.add(item.id);
    }
    if (item.type !== expectedType) {
      fail(ctx, `type must be "${expectedType}" (found "${item.type}")`);
      return;
    }
    const fn = VALIDATORS[item.type];
    if (!fn) return fail(ctx, `no validator for type "${item.type}"`);
    fn(ctx, item);
    // Explanation hygiene: reject template-like or ultra-short explanations.
    if (["mcq-multiple", "mcq-single", "highlight-correct-summary", "select-missing-word", "highlight-incorrect-words", "answer-short", "reorder-paragraph"].includes(item.type)) {
      if (isStr(item.explanation) && item.explanation.trim().length < 20) fail(ctx, "explanation is too short to be useful");
    }
    // Audio voice balance.
    (item.audio ?? []).forEach((clip) => {
      if (clip && clip.voice in voiceCounts) voiceCounts[clip.voice] += 1;
    });
    // duplicate content fingerprint
    const fp = fingerprint(item);
    if (fp) {
      if (seenFingerprints.has(fp)) {
        const other = seenFingerprints.get(fp);
        if (other !== item.id) fail(ctx, `duplicate content also used by ${other}`);
      } else seenFingerprints.set(fp, item.id);
      if (fp.length < 15) warn(ctx, "very short unique content fingerprint");
    }
    // per-type statistics
    if (item.type === "describe-image") {
      const k = item.visual?.kind ?? "?";
      kindCounts[k] = (kindCounts[k] ?? 0) + 1;
    }
    if (item.type === "mcq-single" && isInt(item.answer)) answerPos[item.answer] += 1;
    if (item.type === "highlight-correct-summary" && isInt(item.answer)) answerPos[item.answer] += 1;
    if (item.type === "select-missing-word" && isInt(item.answer)) answerPos[item.answer] += 1;
    if (item.type === "fib-dropdown" && Array.isArray(item.blanks)) {
      item.blanks.forEach((b) => { if (isInt(b.answer) && b.answer >= 0 && b.answer <= 3) blankPos[b.answer] += 1; });
    }
    if (item.type === "mcq-multiple" && Array.isArray(item.answers)) {
      const sig = [...item.answers].sort().join(",");
      mcqMCounts.set(sig, (mcqMCounts.get(sig) ?? 0) + 1);
      correctCounts[item.answers.length] = (correctCounts[item.answers.length] ?? 0) + 1;
    }
    if (["mcq-single", "mcq-multiple", "highlight-correct-summary", "select-missing-word"].includes(item.type) && Array.isArray(item.options)) {
      const correctIdx = item.type === "mcq-multiple" ? new Set(item.answers) : new Set([item.answer]);
      const lens = item.options.map((o) => String(o).length);
      const maxLen = Math.max(...lens);
      const correctLens = [...correctIdx].map((i) => lens[i] ?? 0);
      if (correctLens.every((l) => l >= maxLen - 2)) longestAnswer.yes += 1;
      longestAnswer.total += 1;
    }
    totalItems += 1;
  });
  if (!quizOnly && AUDIO_CATS.has(key)) {
    const used = VOICES.filter((v) => voiceCounts[v] > 0);
    if (used.length < 3) fail(`bank ${key}`, `all three voices should be used (found ${used.join(", ") || "none"})`);
    const total = Math.max(1, VOICES.reduce((n, v) => n + voiceCounts[v], 0));
    VOICES.forEach((v) => {
      if (voiceCounts[v] / total > 0.6) fail(`bank ${key}`, `voice ${v} is over 60% of clips (${voiceCounts[v]}/${total})`);
    });
  }
  if (!quizOnly && key === "speaking/describe-image") {
    VISUAL_KINDS.forEach((k) => {
      if (!kindCounts[k]) fail(`bank ${key}`, `visual kind "${k}" is missing from the 50-item mix`);
    });
  }
  if (!quizOnly && !allowPartial && ["mcq-single", "highlight-correct-summary", "select-missing-word"].includes(expectedType)) {
    const total = answerPos.reduce((a, b) => a + b, 0);
    if (total) {
      answerPos.forEach((n, i) => {
        if (n < 6) fail(`bank ${key}`, `answer position ${String.fromCharCode(65 + i)} appears only ${n} times (need spread across all 4 positions)`);
      });
    }
  }
  if (!quizOnly && !allowPartial && expectedType === "mcq-multiple") {
    if (!correctCounts[2] || !correctCounts[3]) fail(`bank ${key}`, `mix should include both 2-answer and 3-answer items (2:${correctCounts[2] ?? 0}, 3:${correctCounts[3] ?? 0})`);
    if (mcqMCounts.size < 5) fail(`bank ${key}`, `answer patterns should vary (only ${mcqMCounts.size} distinct patterns)`);
  }
  if (!quizOnly && !allowPartial && expectedType === "fib-dropdown") {
    const total = blankPos.reduce((a, b) => a + b, 0);
    if (total) blankPos.forEach((n, i) => { if (n < Math.ceil(total * 0.15)) fail(`bank ${key}`, `blank answer option ${String.fromCharCode(65 + i)} appears only ${n}/${total} times`); });
  }
  if (longestAnswer.total >= 10 && longestAnswer.yes / longestAnswer.total > 0.6) {
    warn(`bank ${key}`, `longest option is the key in ${longestAnswer.yes}/${longestAnswer.total} items`);
  }

  // ── Rules quiz ──────────────────────────────────────────────────────────
  if (bankOnly) {
    let quizItems = [];
    summary.push({
      key,
      items: items.length,
      quiz: 0,
      errors: errors.length - beforeErr,
      voices: AUDIO_CATS.has(key) ? `${voiceCounts.Daniel}/${voiceCounts.Karen}/${voiceCounts.Samantha}` : "-",
      kinds: expectedType === "describe-image" ? kindCounts : null,
    });
    continue;
  }
  const quizFile = path.join(QUIZ_DIR, cat.section, `${cat.slug}.js`);
  let quizItems = [];
  if (!fs.existsSync(quizFile)) {
    fail(`quiz ${key}`, `missing src/data/drills/quizzes/${cat.section}/${cat.slug}.js`);
  } else {
    quizItems = (await importDefault(quizFile)) ?? [];
    if (!Array.isArray(quizItems)) quizItems = [];
    if (quizItems.length !== TARGET) fail(`quiz ${key}`, `expected ${TARGET} quiz questions, found ${quizItems.length}`);
    const qPos = [0, 0, 0, 0];
    const qSeen = new Set();
    quizItems.forEach((q, i) => {
      const ctx = `quiz ${key} Q${i + 1}`;
      if (!q || typeof q !== "object") return fail(ctx, "question must be an object");
      if (!isStr(q.q)) fail(ctx, "question text is required");
      else {
        const k = q.q.trim().toLowerCase().replace(/\s+/g, " ");
        if (qSeen.has(k)) fail(ctx, "duplicate question within category");
        qSeen.add(k);
        if (seenQuestions.has(k)) fail(ctx, `duplicate question also used at ${seenQuestions.get(k)}`);
        else seenQuestions.set(k, ctx);
      }
      if (!Array.isArray(q.options) || q.options.length !== 4 || !q.options.every(isStr)) fail(ctx, "must have 4 non-empty options");
      else {
        if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4) fail(ctx, "options must be distinct");
        if (q.options.some((o) => /^(all|none) of the above$/i.test(o.trim()))) fail(ctx, "avoid all/none of the above options");
      }
      if (!isInt(q.answer) || q.answer < 0 || q.answer > 3) fail(ctx, "answer index must be 0–3");
      else qPos[q.answer] += 1;
      if (!isStr(q.explain) || q.explain.trim().length < 25) fail(ctx, "explain must be a sentence of at least 25 chars");
      totalQuiz += 1;
    });
    qPos.forEach((n, i) => {
      if (n < 6) fail(`quiz ${key}`, `answer position ${String.fromCharCode(65 + i)} appears only ${n} times (spread answers across A–D)`);
    });
    if (qPos.some((n) => n > 22)) warn(`quiz ${key}`, `answer distribution is skewed: ${qPos.join("/")}`);
  }

  summary.push({
    key,
    items: items.length,
    quiz: quizItems.length,
    errors: errors.length - beforeErr,
    voices: AUDIO_CATS.has(key) ? `${voiceCounts.Daniel}/${voiceCounts.Karen}/${voiceCounts.Samantha}` : "-",
    kinds: expectedType === "describe-image" ? kindCounts : null,
  });
}

// Flag stray category folders/files that don't map to a known category.
if (!onlyCat) {
  for (const sub of ["bank", "quizzes"]) {
    const base = sub === "bank" ? BANK_DIR : QUIZ_DIR;
    if (!fs.existsSync(base)) continue;
    for (const section of fs.readdirSync(base)) {
      const secDir = path.join(base, section);
      if (!fs.statSync(secDir).isDirectory()) continue;
      for (const entry of fs.readdirSync(secDir)) {
        const name = sub === "bank" || entry.endsWith(".js") ? entry.replace(/\.js$/, "") : entry;
        const key = `${section}/${name}`;
        if (!TYPE[key]) fail(`${sub} ${key}`, "unknown category path (not in DRILL_CATEGORIES)");
      }
    }
  }
}

// ── Asset existence ────────────────────────────────────────────────────────
if (checkAssets) {
  for (const cat of cats) {
    const key = `${cat.section}/${cat.slug}`;
    const files = walkJs(path.join(BANK_DIR, cat.section, cat.slug));
    for (const file of files) {
      const items = (await importDefault(file)) ?? [];
      for (const item of items) {
        if (Array.isArray(item.audio)) {
          item.audio.forEach((_, idx) => {
            const p = path.join(AUDIO_DIR, `${item.id}-${idx}.m4a`);
            if (!fs.existsSync(p)) fail(`assets ${key}`, `missing audio file ${path.relative(ROOT, p)}`);
          });
        }
        if (item.type === "describe-image") {
          const p = path.join(IMG_DIR, `${item.id}.svg`);
          if (!fs.existsSync(p)) fail(`assets ${key}`, `missing image ${path.relative(ROOT, p)}`);
        }
      }
    }
  }
}

for (const s of summary) {
  console.log(
    `  ${s.key.padEnd(36)} items ${String(s.items).padStart(2)}/50  quiz ${String(s.quiz).padStart(2)}/50  errors ${s.errors}` +
      (s.voices !== "-" ? `  voices ${s.voices}` : "") +
      (s.kinds ? `  visuals ${Object.entries(s.kinds).map(([k, v]) => `${k}:${v}`).join(",")}` : "")
  );
}
console.log(`Totals: ${totalItems} practice items, ${totalQuiz} quiz questions across ${summary.length} categories.`);
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  warnings.slice(0, 80).forEach((w) => console.log(`  ~ ${w}`));
  if (warnings.length > 80) console.log(`  … and ${warnings.length - 80} more`);
}
if (errors.length) {
  console.log(`\n${errors.length} error(s):`);
  errors.slice(0, 200).forEach((e) => console.log(`  - ${e}`));
  if (errors.length > 200) console.log(`  … and ${errors.length - 200} more`);
  process.exit(1);
}
console.log("\nAll checked drill bank content is valid.");
