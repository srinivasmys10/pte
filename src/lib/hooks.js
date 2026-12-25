import { useCallback, useEffect, useState } from "react";

const STORAGE_EVENT = "pte-storage";

function readStored(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function usePersistentState(key, initialValue) {
  const [value, setValue] = useState(() => readStored(key, initialValue));

  useEffect(() => {
    const sync = (event) => {
      if (event.type === STORAGE_EVENT) {
        if (event.detail?.key !== key) return;
        setValue(event.detail.value);
      } else if (event.key === key) {
        setValue(readStored(key, initialValue));
      }
    };
    window.addEventListener(STORAGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(STORAGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
    // initialValue is only used as a fallback and is intentionally not a dep.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const update = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? next(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          /* storage can be unavailable in private mode; state still works */
        }
        window.dispatchEvent(
          new CustomEvent(STORAGE_EVENT, {
            detail: { key, value: resolved },
          })
        );
        return resolved;
      });
    },
    [key]
  );

  return [value, update];
}

/* ---------- Dates (local time, no UTC off-by-one surprises) ---------- */

export function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseISODate(iso) {
  if (!iso || typeof iso !== "string") return null;
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return null;
  const date = new Date(y, m - 1, d);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function addDays(date, days) {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  next.setDate(next.getDate() + days);
  return next;
}

export function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function defaultExamDate() {
  return toISODate(addDays(startOfToday(), 10));
}

export function formatDate(dateOrIso, opts = {}) {
  const date =
    typeof dateOrIso === "string" ? parseISODate(dateOrIso) : dateOrIso;
  if (!date) return "";
  return new Intl.DateTimeFormat("en-AU", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    ...opts,
  }).format(date);
}

export function formatShortDate(dateOrIso) {
  const date =
    typeof dateOrIso === "string" ? parseISODate(dateOrIso) : dateOrIso;
  if (!date) return "";
  return new Intl.DateTimeFormat("en-AU", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(date);
}

/** Days from today until the exam date. Negative = exam has passed. */
export function daysUntil(iso) {
  const exam = parseISODate(iso);
  if (!exam) return 0;
  const today = startOfToday();
  return Math.round((exam - today) / 86400000);
}

/** Day 1 is ten days before the exam. Returns 1–10, or null outside the sprint. */
export function sprintDayFor(iso) {
  const exam = parseISODate(iso);
  if (!exam) return null;
  const today = startOfToday();
  const diff = Math.round((exam - today) / 86400000);
  // Exam is 10 days away → Day 1; 5 days away → Day 6; tomorrow → Day 10.
  const day = 11 - diff;
  return day >= 1 && day <= 10 ? day : null;
}

export function useExamDate() {
  const [examDate, setExamDate] = usePersistentState(
    "pte-superior-exam-date",
    defaultExamDate()
  );
  const safeDate = parseISODate(examDate) ? examDate : defaultExamDate();
  return [safeDate, setExamDate];
}

/* ---------- Scroll helpers ---------- */

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return progress;
}

export function scrollToId(id, { offset = 84 } = {}) {
  const el = document.getElementById(id);
  if (!el) return false;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
  return true;
}
