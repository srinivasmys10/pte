import { SECTION_WEIGHTS } from "../data/landing.js";
import { SECTION_TARGETS } from "../data/mocks/manifest.js";

export const SPEAKING_TYPES = [
  "personal-intro",
  "read-aloud",
  "repeat-sentence",
  "describe-image",
  "retell-lecture",
  "answer-short",
  "summarize-group-discussion",
  "respond-to-situation",
];

export const WRITING_TYPES = ["summarize-written-text", "write-essay"];
export const AI_WRITING_TYPES = ["summarize-written-text", "write-essay", "summarize-spoken-text"];
export const UNSCORED_TYPES = new Set(["personal-intro"]);
export const OPEN_TYPES = new Set([...SPEAKING_TYPES, ...AI_WRITING_TYPES]);
export const OBJECTIVE_TYPES = new Set([
  "fib-dropdown",
  "fib-drag-drop",
  "reorder-paragraph",
  "mcq-multiple",
  "mcq-single",
  "fib-type-in",
  "highlight-correct-summary",
  "select-missing-word",
  "highlight-incorrect-words",
  "write-from-dictation",
]);

const SPEAKING_AUDIO_TYPES = new Set([
  "personal-intro",
  "read-aloud",
  "repeat-sentence",
  "describe-image",
  "retell-lecture",
  "answer-short",
  "summarize-group-discussion",
  "respond-to-situation",
]);

export function isSpeaking(type) {
  return SPEAKING_TYPES.includes(type);
}
export function needsRecording(type) {
  return SPEAKING_AUDIO_TYPES.has(type);
}
export function isOpen(type) {
  return OPEN_TYPES.has(type);
}

export function tokens(text) {
  return String(text ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9'-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function lcsLength(a, b) {
  if (!a.length || !b.length) return 0;
  let prev = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    const cur = new Array(b.length + 1).fill(0);
    for (let j = 1; j <= b.length; j++) {
      cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]);
    }
    prev = cur;
  }
  return prev[b.length];
}

const same = (a, b) => String(a ?? "").trim().toLowerCase() === String(b ?? "").trim().toLowerCase();

/**
 * Grade one item from its stored answer value.
 * Returns { open, scored, earned, max, pct, detail }.
 * `pct` is 0..1, or null when the item is open / unscored / AI-pending.
 */
export function gradeItem(item, value) {
  if (UNSCORED_TYPES.has(item.type)) {
    return { open: true, scored: false, earned: 0, max: 0, pct: null, detail: "Unscored warm-up" };
  }
  if (OPEN_TYPES.has(item.type)) {
    return { open: true, scored: true, earned: 0, max: 100, pct: null, detail: "AI scoring pending" };
  }

  const arr = Array.isArray(value) ? value : [];
  switch (item.type) {
    case "fib-dropdown": {
      const n = item.blanks.length;
      const right = item.blanks.filter((b, i) => value?.[i] === b.answer).length;
      return { open: false, scored: true, earned: right, max: n, pct: right / n, detail: `${right}/${n} blanks` };
    }
    case "fib-drag-drop": {
      const n = item.answers.length;
      const right = item.answers.filter((a, i) => same(a, value?.[i])).length;
      return { open: false, scored: true, earned: right, max: n, pct: right / n, detail: `${right}/${n} blanks` };
    }
    case "fib-type-in": {
      const n = item.answers.length;
      const right = item.answers.filter((a, i) => same(a, value?.[i])).length;
      return { open: false, scored: true, earned: right, max: n, pct: right / n, detail: `${right}/${n} blanks` };
    }
    case "reorder-paragraph": {
      const n = item.paragraphs.length;
      const max = n - 1;
      // An untouched item is worth 0 (never fall back to the correct order).
      const order = Array.isArray(value) && value.length === n ? value : [];
      let right = 0;
      for (let i = 0; i < order.length - 1; i++) if (order[i + 1] === order[i] + 1) right += 1;
      return { open: false, scored: true, earned: right, max, pct: right / max, detail: `${right}/${max} adjacent pairs` };
    }
    case "mcq-multiple": {
      const selected = new Set(arr);
      const correct = item.answers;
      const right = correct.filter((a) => selected.has(a)).length;
      const wrong = [...selected].filter((s) => !correct.includes(s)).length;
      const max = correct.length;
      const earned = Math.max(0, right - wrong);
      return { open: false, scored: true, earned, max, pct: earned / max, detail: `+${right} correct, −${wrong} wrong` };
    }
    case "mcq-single":
    case "highlight-correct-summary":
    case "select-missing-word": {
      const ok = value === item.answer;
      return { open: false, scored: true, earned: ok ? 1 : 0, max: 1, pct: ok ? 1 : 0, detail: ok ? "Correct" : "Incorrect" };
    }
    case "highlight-incorrect-words": {
      const selected = new Set(arr);
      const correct = new Set(item.wrong);
      const right = [...selected].filter((s) => correct.has(s)).length;
      const wrong = [...selected].filter((s) => !correct.has(s)).length;
      const max = correct.size;
      const earned = Math.max(0, right - wrong);
      return { open: false, scored: true, earned, max, pct: earned / max, detail: `+${right} caught, −${wrong} false clicks` };
    }
    case "write-from-dictation": {
      const target = tokens(item.text);
      const typed = tokens(value);
      const right = lcsLength(target, typed);
      const max = target.length;
      return { open: false, scored: true, earned: right, max, pct: right / max, detail: `${right}/${max} words` };
    }
    default:
      return { open: true, scored: false, earned: 0, max: 0, pct: null, detail: "Not graded" };
  }
}

/** Human-readable correct answer for review panels. */
export function correctAnswerText(item) {
  switch (item.type) {
    case "fib-dropdown":
      return item.blanks.map((b, i) => `[${i + 1}] ${b.options[b.answer]}`).join("  ·  ");
    case "fib-drag-drop":
      return item.answers.join("  ·  ");
    case "fib-type-in":
      return item.answers.join("  ·  ");
    case "reorder-paragraph":
      return item.paragraphs.map((p, i) => `${i + 1}. ${p}`).join(" ");
    case "mcq-multiple":
      return item.answers.map((a) => `${String.fromCharCode(65 + a)}. ${item.options[a]}`).join("  ·  ");
    case "mcq-single":
    case "highlight-correct-summary":
    case "select-missing-word":
      return `${String.fromCharCode(65 + item.answer)}. ${item.options[item.answer]}`;
    case "highlight-incorrect-words":
      return item.wrong.map((i) => item.words[i]).join("  ·  ");
    case "write-from-dictation":
      return item.text;
    case "answer-short":
      return item.answer;
    case "personal-intro":
      return "Unscored warm-up.";
    default:
      return "";
  }
}

/** True if the candidate has supplied something for this item. */
export function isAnswered(item, value) {
  switch (item.type) {
    case "fib-dropdown":
      return Array.isArray(value) && item.blanks.every((_, i) => Number.isInteger(value[i]));
    case "fib-drag-drop":
      return Array.isArray(value) && item.answers.every((_, i) => Boolean(value[i]));
    case "fib-type-in":
      return Array.isArray(value) && item.answers.every((_, i) => String(value[i] ?? "").trim().length > 0);
    case "reorder-paragraph":
      return Array.isArray(value) && value.length === item.paragraphs.length;
    case "mcq-multiple":
      return Array.isArray(value) && value.length > 0;
    case "mcq-single":
    case "highlight-correct-summary":
    case "select-missing-word":
      return Number.isInteger(value);
    case "highlight-incorrect-words":
      return Array.isArray(value) && value.length > 0;
    case "write-from-dictation":
    case "summarize-written-text":
    case "write-essay":
    case "summarize-spoken-text":
      return String(value ?? "").trim().length > 0;
    case "answer-short":
      return Boolean(value?.recorded || value?.transcript);
    default:
      return Boolean(value?.recorded || value?.text);
  }
}

/** Weight rows mapped onto canonical mock item types. */
const WEIGHT_MATCHERS = {
  speaking: {
    "Describe Image": { type: "describe-image", part: "speaking" },
    "Summarize Group Discussion": { type: "summarize-group-discussion", part: "speaking" },
    "Repeat Sentence": { type: "repeat-sentence", part: "speaking" },
    "Retell Lecture": { type: "retell-lecture", part: "speaking" },
    "Respond to a Situation": { type: "respond-to-situation", part: "speaking" },
    "Read Aloud": { type: "read-aloud", part: "speaking" },
    "Answer Short Question": { type: "answer-short", part: "speaking" },
  },
  writing: {
    "Write Essay": { type: "write-essay", part: "writing" },
    "Summarize Written Text": { type: "summarize-written-text", part: "writing" },
    "Write from Dictation": { type: "write-from-dictation", part: "listening" },
    "Summarize Spoken Text": { type: "summarize-spoken-text", part: "listening" },
  },
  reading: {
    "Fill in the Blanks (Dropdown)": { type: "fib-dropdown", part: "reading" },
    "Summarize Written Text": { type: "summarize-written-text", part: "writing" },
    "Fill in the Blanks (Drag & Drop)": { type: "fib-drag-drop", part: "reading" },
    "Highlight Incorrect Words": { type: "highlight-incorrect-words", part: "listening" },
    "Reorder Paragraph": { type: "reorder-paragraph", part: "reading" },
    "Multiple Choice (Multiple)": { type: "mcq-multiple", part: "reading" },
    "Highlight Correct Summary": { type: "highlight-correct-summary", part: "listening" },
    "Multiple Choice (Single)": { type: "mcq-single", part: "reading" },
  },
  listening: {
    "Summarize Group Discussion": { type: "summarize-group-discussion", part: "speaking" },
    "Repeat Sentence": { type: "repeat-sentence", part: "speaking" },
    "Retell Lecture": { type: "retell-lecture", part: "speaking" },
    "Write from Dictation": { type: "write-from-dictation", part: "listening" },
    "Summarize Spoken Text": { type: "summarize-spoken-text", part: "listening" },
    "Fill in the Blanks (Type In)": { type: "fib-type-in", part: "listening" },
    "Highlight Incorrect Words": { type: "highlight-incorrect-words", part: "listening" },
    "Answer Short Question": { type: "answer-short", part: "speaking" },
    "Multiple Choice (Multiple)": { type: "mcq-multiple", part: "listening" },
    "Highlight Correct Summary": { type: "highlight-correct-summary", part: "listening" },
    "Multiple Choice (Single)": { type: "mcq-single", part: "listening" },
    "Select Missing Word": { type: "select-missing-word", part: "listening" },
  },
};

/** All items in a set, tagged with their delivery part. */
export function allSetItems(set) {
  const out = [];
  for (const part of ["speaking", "writing", "reading", "listening"]) {
    for (const item of set?.sections?.[part] ?? []) out.push({ item, part });
  }
  return out;
}

/**
 * Recompute an attempt's grading plus unofficial weighted estimates.
 * @param set full mock set object
 * @param answers map itemId → stored value
 * @param aiFeedback map itemId → { score, ... }
 */
export function evaluateAttempt(set, answers = {}, aiFeedback = {}) {
  const items = allSetItems(set);
  const results = items.map(({ item, part }) => {
    const value = answers[item.id];
    const base = gradeItem(item, value);
    let pct = base.pct;
    let ai = aiFeedback[item.id] ?? null;
    let status;
    if (UNSCORED_TYPES.has(item.type)) status = "unscored";
    else if (base.open) {
      if (ai && Number.isFinite(ai.score)) {
        pct = Math.max(0, Math.min(1, ai.score / 100));
        status = "ai-scored";
      } else status = value?.recorded || isAnswered(item, value) ? "awaiting-ai" : "unanswered";
    } else {
      const partialAttempt = Array.isArray(value) && value.some((v) => v !== "" && v !== undefined && v !== null);
      const attempted = isAnswered(item, value) || base.earned > 0 || partialAttempt;
      // Unanswered objective items score 0 but are flagged separately for review.
      status = !attempted
        ? "unanswered"
        : base.earned === base.max
          ? "correct"
          : base.earned > 0
            ? "partial"
            : "wrong";
    }
    return { item, part, value, base, ai, pct, status };
  });

  const byId = Object.fromEntries(results.map((r) => [r.item.id, r]));

  const sections = {};
  for (const section of Object.keys(SECTION_WEIGHTS)) {
    const rows = SECTION_WEIGHTS[section].map((w) => {
      const match = WEIGHT_MATCHERS[section][w.name];
      const rowItems = results.filter((r) => r.item.type === match.type && r.part === match.part && r.base.scored !== false && r.item.type !== "personal-intro");
      const scored = rowItems.filter((r) => typeof r.pct === "number");
      const totalPct = scored.reduce((sum, r) => sum + r.pct, 0);
      const rowPct = scored.length ? totalPct / scored.length : null;
      return { name: w.name, value: w.value, rowPct, scoredCount: scored.length, itemCount: rowItems.length };
    });
    const active = rows.filter((r) => r.rowPct !== null);
    const weightTotal = active.reduce((s, r) => s + r.value, 0);
    const allWeight = rows.reduce((s, r) => s + r.value, 0);
    const raw = weightTotal ? active.reduce((s, r) => s + r.value * r.rowPct, 0) / weightTotal : null;
    const estimate = raw === null ? null : Math.max(10, Math.min(90, Math.round(10 + 80 * raw)));
    sections[section] = {
      section,
      target: SECTION_TARGETS[section],
      rows,
      raw,
      estimate,
      coverage: allWeight ? weightTotal / allWeight : 0,
      pendingAi: results.filter((r) => r.item.type !== "personal-intro" && OPEN_TYPES.has(r.item.type) && (r.status === "awaiting-ai" || r.status === "unanswered") && sectionRelevance(section, r)).length,
    };
  }

  // What-if estimate: treat every AI-pending open item as neutral (matches coverage) is above.
  const objective = results.filter((r) => !r.base.open);
  const rawScore = objective.reduce((s, r) => s + r.base.earned, 0);
  const rawMax = objective.reduce((s, r) => s + r.base.max, 0);
  const aiScored = results.filter((r) => r.status === "ai-scored");
  const pendingAi = results.filter((r) => r.status === "awaiting-ai").length;

  return {
    results,
    byId,
    sections,
    objectiveRaw: rawScore,
    objectiveMax: rawMax,
    aiScoredCount: aiScored.length,
    pendingAi,
    answeredCount: results.filter((r) => r.status !== "unanswered" && r.status !== "unscored").length,
    totalScored: results.filter((r) => r.status !== "unscored").length,
  };
}

function sectionRelevance(section, result) {
  const rows = SECTION_WEIGHTS[section] ?? [];
  const match = rows.some((w) => {
    const m = WEIGHT_MATCHERS[section][w.name];
    return m && m.type === result.item.type && m.part === result.part;
  });
  return match;
}

/** Per-item percentage for a single question, used by drill feedback. */
export function scoreLabel(pct) {
  return `${Math.round(pct * 100)}%`;
}
