import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ChevronLeft, Clock, Flag } from "lucide-react";
import ItemView from "./ItemView.jsx";
import { MOCK_PARTS, TASK_INFO } from "../../data/mocks/manifest.js";
import { formatClock, setPartItems } from "../../lib/mockStore.js";
import { isAnswered } from "../../lib/grading.js";

const SECTION_LABEL = { speaking: "Speaking", writing: "Writing", reading: "Reading", listening: "Listening" };

function initialRemaining(attempt) {
  const full = MOCK_PARTS.map((p) => p.minutes * 60);
  const base = Array.isArray(attempt?.remaining) && attempt.remaining.length === 3 ? attempt.remaining.map((v, i) => Math.min(full[i], Math.max(0, Number(v) || 0))) : full;
  if (attempt?.updatedAt) {
    const elapsed = Math.floor((Date.now() - Date.parse(attempt.updatedAt)) / 1000);
    const p = Math.min(Math.max(attempt.partIndex ?? 0, 0), 2);
    // Cap the offline time charged to an interrupted section at 30 minutes.
    base[p] = Math.max(0, base[p] - Math.max(0, Math.min(1800, Number.isFinite(elapsed) ? elapsed : 0)));
  }
  return base;
}

export default function ExamRunner({ set, attempt, onPatch, onSubmit, onSaveRecording }) {
  const parts = useMemo(() => setPartItems(set), [set]);
  const totalItems = useMemo(() => parts.reduce((n, p) => n + p.length, 0), [parts]);

  const [partIndex, setPartIndex] = useState(() => Math.min(Math.max(attempt.partIndex ?? 0, 0), 2));
  const [index, setIndex] = useState(() => {
    const p = Math.min(Math.max(attempt.partIndex ?? 0, 0), 2);
    return Math.min(Math.max(attempt.itemIndex ?? 0, 0), Math.max(0, (parts[p]?.length ?? 1) - 1));
  });
  const [remaining, setRemaining] = useState(() => initialRemaining(attempt));

  const stateRef = useRef({ partIndex, index, remaining });
  stateRef.current = { partIndex, index, remaining };
  const finishingRef = useRef(false);
  const persistRef = useRef(onPatch);
  persistRef.current = onPatch;

  // Distraction-free mode: no site footer while the exam is on screen.
  useEffect(() => {
    document.body.classList.add("exam-active");
    return () => document.body.classList.remove("exam-active");
  }, []);

  // Persist the clock and position (or any attempt patch).
  const persist = useCallback((patch) => {
    persistRef.current((prev) => {
      const next = typeof patch === "function" ? patch(prev) : { ...prev, ...patch };
      return { ...next, updatedAt: new Date().toISOString() };
    });
  }, []);

  const saveTick = useCallback(() => {
    const s = stateRef.current;
    persist({ remaining: s.remaining, partIndex: s.partIndex, itemIndex: s.index });
  }, [persist]);

  // Countdown: one tick per second for the whole part.
  useEffect(() => {
    const id = setInterval(() => {
      const s = stateRef.current;
      const cur = [...s.remaining];
      const p = s.partIndex;
      if (cur[p] <= 0) return;
      cur[p] = Math.max(0, cur[p] - 1);
      stateRef.current = { ...s, remaining: cur };
      setRemaining(cur);
      if (cur[p] % 5 === 0 || cur[p] <= 10) {
        persist({ remaining: cur, partIndex: p, itemIndex: s.index });
      }
    }, 1000);
    const onHide = () => {
      if (document.visibilityState === "hidden") saveTick();
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", saveTick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", saveTick);
    };
  }, [persist, saveTick]);

  const submit = useCallback(
    (auto = false) => {
      if (finishingRef.current) return;
      if (!auto) {
        const ok = window.confirm("Submit the mock exam? You will not be able to change your answers after this.");
        if (!ok) return;
      }
      finishingRef.current = true;
      const s = stateRef.current;
      onSubmit({ remaining: s.remaining, partIndex: s.partIndex, itemIndex: s.index, auto });
    },
    [onSubmit]
  );

  const goToPart = useCallback(
    (next, auto = false) => {
      if (next < 0 || next > 2) return;
      if (!auto) {
        const current = MOCK_PARTS[stateRef.current.partIndex];
        const ok = window.confirm(
          `Once you move to ${MOCK_PARTS[next].short}, you cannot return to ${current.short}. Continue?`
        );
        if (!ok) return;
      }
      const s = stateRef.current;
      setPartIndex(next);
      setIndex(0);
      persist({ partIndex: next, itemIndex: 0, remaining: s.remaining });
      window.scrollTo({ top: 0, behavior: "instant" });
    },
    [persist]
  );

  // Time is up for the current part: advance (or submit on the final part).
  useEffect(() => {
    if (remaining[partIndex] > 0) return;
    if (partIndex < parts.length - 1) {
      goToPart(partIndex + 1, true);
    } else {
      submit(true);
    }
  }, [remaining, partIndex, parts.length, goToPart, submit]);

  const items = parts[partIndex] ?? [];
  const safeIndex = Math.min(index, Math.max(0, items.length - 1));
  const current = items[safeIndex];
  const offset = parts.slice(0, partIndex).reduce((n, p) => n + p.length, 0) + safeIndex;
  const part = MOCK_PARTS[partIndex];
  const item = current?.item;
  const section = current?.section;
  const info = item ? TASK_INFO[item.type] : null;
  const low = remaining[partIndex] <= 300;
  const critical = remaining[partIndex] <= 60;

  const goTo = (next) => {
    const clamped = Math.max(0, Math.min(items.length - 1, next));
    setIndex(clamped);
    persist({ itemIndex: clamped, partIndex, remaining: stateRef.current.remaining });
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const onNext = () => {
    if (safeIndex < items.length - 1) {
      goTo(safeIndex + 1);
      return;
    }
    if (partIndex < parts.length - 1) {
      goToPart(partIndex + 1);
    } else {
      submit();
    }
  };

  const nextLabel =
    safeIndex < items.length - 1
      ? "Next"
      : partIndex < parts.length - 1
        ? `Finish ${part.short}`
        : "Submit mock";

  const answeredInPart = items.filter(({ item: it }) => isAnswered(it, attempt.answers?.[it.id])).length;

  const setAnswer = (itemId, value) => {
    persist((prev) => ({ ...prev, answers: { ...prev.answers, [itemId]: value } }));
  };
  const markAudioStarted = (itemId) => {
    persist((prev) =>
      prev.audioPlayed?.[itemId]
        ? prev
        : { ...prev, audioPlayed: { ...prev.audioPlayed, [itemId]: true } }
    );
  };

  return (
    <div className="exam-shell">
      <div className="exam-bar">
        <div className="container exam-bar__inner">
          <div className="exam-bar__id">
            <Link
              to="/mocks"
              className="exam-bar__exit"
              onClick={() => {
                persist({ partIndex: stateRef.current.partIndex, itemIndex: stateRef.current.index, remaining: stateRef.current.remaining });
              }}
            >
              <ChevronLeft size={16} /> Save &amp; exit
            </Link>
            <span className="exam-bar__title">
              <strong>
                Mock {set.number} · {set.title}
              </strong>
              <small>{part.label}</small>
            </span>
          </div>
          <div className="exam-bar__progress" aria-hidden="true">
            <span className="mono">
              {part.short} · item {safeIndex + 1} of {items.length}
            </span>
            <div className="exam-bar__track">
              <span style={{ width: `${Math.round(((safeIndex + 1) / items.length) * 100)}%` }} />
            </div>
            <span className="mono exam-bar__answered">
              {answeredInPart}/{items.length} answered
            </span>
          </div>
          <div
            className={`exam-timer${low ? " is-low" : ""}${critical ? " is-critical" : ""}`}
            role="timer"
            aria-label={`${part.short} time remaining ${formatClock(remaining[partIndex])}`}
          >
            <Clock size={16} />
            <strong className="mono">{formatClock(remaining[partIndex])}</strong>
            <small>{part.short} time</small>
          </div>
        </div>
      </div>

      <div className="container exam-body">
        {item && info && (
          <section className="exam-card" aria-labelledby="exam-item-title">
            <header className="exam-card__head">
              <div>
                <p className="mono exam-card__kicker">
                  {SECTION_LABEL[section]} · {info.title}
                </p>
                <h1 className="exam-card__title" id="exam-item-title">
                  {info.title}
                </h1>
                <p className="exam-card__instruction">{info.instruction}</p>
              </div>
              <span className="exam-card__counter mono" aria-hidden="true">
                {String(offset + 1).padStart(2, "0")}
                <small>/{totalItems}</small>
              </span>
            </header>

            <div className="exam-card__panel">
              <ItemView
                key={item.id}
                item={item}
                setId={set.id}
                mode="exam"
                value={attempt.answers?.[item.id]}
                onChange={(value) => setAnswer(item.id, value)}
                audioStarted={Boolean(attempt.audioPlayed?.[item.id])}
                onAudioStart={() => markAudioStarted(item.id)}
                onRecorded={(blob, meta) => onSaveRecording(item.id, blob, meta)}
              />
            </div>

            <footer className="exam-card__foot">
              <button type="button" className="btn btn--ghost" onClick={() => goTo(safeIndex - 1)} disabled={safeIndex === 0}>
                <ArrowLeft size={16} /> Previous
              </button>
              <span className="exam-card__hint mono">
                {isAnswered(item, attempt.answers?.[item.id])
                  ? "Answer saved"
                  : attempt.answers?.[item.id] === undefined
                    ? "Not answered yet"
                    : "In progress"}
              </span>
              <button type="button" className="btn btn--ink" onClick={onNext} data-testid="exam-next">
                {nextLabel} <ArrowRight size={16} />
              </button>
            </footer>
          </section>
        )}

        <div className="exam-foot">
          <p>
            The clock keeps running if you leave. Your answers and position are saved automatically on this device.
          </p>
          {partIndex < parts.length - 1 ? (
            <button type="button" className="exam-foot__end" onClick={() => goToPart(partIndex + 1)}>
              <Flag size={15} /> End {part.short} early &amp; start {MOCK_PARTS[partIndex + 1].short}
            </button>
          ) : (
            <button type="button" className="exam-foot__end" onClick={() => submit()}>
              <Flag size={15} /> Submit mock exam
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
