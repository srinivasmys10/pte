import { MOCK_PARTS, SET_BLUEPRINT } from "../data/mocks/manifest.js";

export const ATTEMPTS_KEY = "pte-mock-attempts-v1";
export const DRILL_KEY = "pte-drill-progress-v1";
export const AI_KEY = "pte-ai-feedback-v1";

export function aiKey(scope, itemId) {
  return `${scope}:${itemId}`;
}

export function createAttempt(setId) {
  const now = new Date().toISOString();
  return {
    setId,
    startedAt: now,
    updatedAt: now,
    submittedAt: null,
    phase: "exam",
    partIndex: 0,
    itemIndex: 0,
    remaining: MOCK_PARTS.map((p) => p.minutes * 60),
    answers: {},
    audioPlayed: {},
    recordings: {},
  };
}

export function attemptStatus(attempt) {
  if (!attempt) return "new";
  if (attempt.submittedAt || attempt.phase === "submitted") return "completed";
  return "in-progress";
}

/** Flattened item list for each exam part, in delivery order. */
export function setPartItems(set) {
  return MOCK_PARTS.map((part) => {
    const items = [];
    for (const section of part.sections) {
      for (const item of set?.sections?.[section] ?? []) {
        items.push({ item, section });
      }
    }
    return items;
  });
}

export function totalBlueprintItems() {
  return Object.values(SET_BLUEPRINT).reduce(
    (sum, part) => sum + Object.values(part).reduce((a, b) => a + b, 0),
    0
  );
}

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.round(totalSeconds));
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

export function formatDateTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(d);
}

/** Snapshot saved inside an attempt when it is submitted. */
export function buildSummary(evaluation) {
  const sections = {};
  for (const [key, s] of Object.entries(evaluation.sections)) {
    sections[key] = {
      estimate: s.estimate,
      coverage: Math.round(s.coverage * 100),
      target: s.target,
    };
  }
  return {
    sections,
    objectiveRaw: evaluation.objectiveRaw,
    objectiveMax: evaluation.objectiveMax,
    pendingAi: evaluation.pendingAi,
    aiScoredCount: evaluation.aiScoredCount,
  };
}

export function countPartItems(set) {
  return setPartItems(set).map((items) => items.length);
}

export function hasAttemptProgress(attempt) {
  if (!attempt) return false;
  return (
    Object.keys(attempt.answers ?? {}).length > 0 ||
    Object.keys(attempt.recordings ?? {}).length > 0 ||
    attempt.partIndex > 0 ||
    attempt.itemIndex > 0
  );
}
