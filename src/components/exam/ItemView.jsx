import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  CheckCircle2,
  GripVertical,
  Image as ImageIcon,
  Lock,
  Mic,
  PenLine,
  X,
} from "lucide-react";
import AudioPlayer from "./AudioPlayer.jsx";
import Recorder from "./Recorder.jsx";
import { itemClips, visualUrl } from "../../lib/audio.js";
import { ITEM_TIME } from "../../data/mocks/manifest.js";

const RECORDER_TYPES = new Set([
  "personal-intro",
  "read-aloud",
  "repeat-sentence",
  "describe-image",
  "retell-lecture",
  "answer-short",
  "summarize-group-discussion",
  "respond-to-situation",
]);

const AUDIO_FIRST = new Set([
  "repeat-sentence",
  "retell-lecture",
  "answer-short",
  "summarize-group-discussion",
  "respond-to-situation",
  "mcq-multiple",
  "mcq-single",
  "highlight-correct-summary",
  "select-missing-word",
  "summarize-spoken-text",
]);

const AUDIO_TITLES = {
  "repeat-sentence": "Sentence recording",
  "retell-lecture": "Lecture recording",
  "answer-short": "Question recording",
  "summarize-group-discussion": "Group discussion recording",
  "respond-to-situation": "Situation recording",
  "summarize-spoken-text": "Lecture recording",
  "mcq-multiple": "Recording",
  "mcq-single": "Recording",
  "highlight-correct-summary": "Recording",
  "select-missing-word": "Recording",
  "fib-type-in": "Recording",
  "highlight-incorrect-words": "Recording",
  "write-from-dictation": "Sentence recording",
};

export function wordCount(text) {
  return String(text ?? "").trim().split(/\s+/).filter(Boolean).length;
}

function hashString(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function seededShuffle(seed, n) {
  const arr = Array.from({ length: n }, (_, i) => i);
  let rnd = hashString(String(seed)) || 1;
  const next = () => {
    rnd = (Math.imul(rnd, 1664525) + 1013904223) >>> 0;
    return rnd / 4294967296;
  };
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (arr.every((v, i) => v === i)) arr.push(arr.shift());
  return arr;
}

function toArray(value, n, init = "") {
  const arr = Array.isArray(value) ? value : [];
  return Array.from({ length: n }, (_, i) => (arr[i] === undefined || arr[i] === null ? init : arr[i]));
}

export function formatOrder(order) {
  if (!Array.isArray(order) || !order.length) return "";
  return order.map((i) => String.fromCharCode(65 + i)).join(" → ");
}

function VisualImage({ item }) {
  const [failed, setFailed] = useState(false);
  const v = item.visual ?? {};
  if (!failed) {
    return (
      <figure className="di-figure">
        <img
          src={visualUrl(item.id)}
          alt={`${v.kind === "process" ? "Process diagram" : v.kind === "table" ? "Table" : "Chart"} titled "${v.title}"`}
          onError={() => setFailed(true)}
        />
      </figure>
    );
  }
  return (
    <div className="di-fallback" role="img" aria-label={v.title}>
      <div className="di-fallback__head">
        <ImageIcon size={16} /> <strong>{v.title}</strong>
      </div>
      {v.kind === "process" && (
        <ol>
          {(v.steps ?? []).map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      )}
      {v.kind === "table" && (
        <table>
          <thead>
            <tr>
              {(v.columns ?? []).map((c, i) => (
                <th key={i}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(v.rows ?? []).map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {(v.kind === "bar" || v.kind === "line" || v.kind === "pie") && (
        <ul>
          {(v.labels ?? []).map((label, i) => (
            <li key={i}>
              <strong>{label}:</strong>{" "}
              {(v.series ?? []).map((s) => `${s.name} ${s.values[i]}${v.unit ?? ""}`).join("; ")}
            </li>
          ))}
        </ul>
      )}
      {v.caption && <p className="di-fallback__caption">{v.caption}</p>}
    </div>
  );
}

function WordCount({ text, min, max, label = "words" }) {
  const n = wordCount(text);
  const state = n === 0 ? "" : n < min ? "is-short" : n > max ? "is-long" : "is-ok";
  return (
    <span className={`word-count mono ${state}`}>
      {n} {label} · target {min}–{max}
    </span>
  );
}

function PlaceholderText({ text, renderBlank }) {
  const parts = String(text ?? "").split(/(\[\d+\])/g);
  return parts.map((part, i) => {
    const m = /^\[(\d+)\]$/.exec(part);
    if (m) return <span key={`b-${i}`}>{renderBlank(Number(m[1]) - 1)}</span>;
    return <span key={`t-${i}`}>{part}</span>;
  });
}

/**
 * Renders one exam item's stimulus and answer input.
 * mode: "exam" (timed, single audio play, auto recorder) | "drill" (practice,
 * replay + re-record) | "review" (read-only with correct answers marked).
 */
export default function ItemView({
  item,
  setId,
  mode = "exam",
  value,
  onChange,
  revealed = false,
  audioStarted = false,
  onAudioStart,
  onRecorded,
}) {
  const editable = mode === "exam" || (mode === "drill" && !revealed);
  const clips = useMemo(() => itemClips(setId, item), [setId, item]);
  const alreadyStartedAtMount = useRef(audioStarted).current;
  const [localAudioDone, setLocalAudioDone] = useState(false);
  const audioDone = mode !== "exam" || localAudioDone || alreadyStartedAtMount;
  const audioFirst = Boolean(item.audio) && AUDIO_FIRST.has(item.type);
  const locked = editable && audioFirst && !audioDone;

  const change = (next) => {
    if (!editable) return;
    onChange?.(next);
  };

  const audioBlock = item.audio ? (
    <AudioPlayer
      clips={clips}
      allowReplay={mode !== "exam"}
      alreadyStarted={mode === "exam" && audioStarted}
      onStart={onAudioStart}
      onComplete={() => setLocalAudioDone(true)}
      title={AUDIO_TITLES[item.type] ?? "Recording"}
    />
  ) : null;

  const recorder = (() => {
    const timing = ITEM_TIME[item.type] ?? { prep: 0, response: 40 };
    const recorded = Boolean(value?.recorded);
    if (!editable) {
      return (
        <div className={`recorded-badge${recorded ? " is-recorded" : ""}`}>
          {recorded ? <CheckCircle2 size={16} /> : <Mic size={16} />}
          <span>
            {recorded
              ? `Spoken answer recorded${value?.durationSec ? ` · ${Number(value.durationSec).toFixed(1)}s` : ""}`
              : "No spoken answer was recorded for this item."}
          </span>
        </div>
      );
    }
    return (
      <Recorder
        key={`${item.id}-rec`}
        maxSeconds={timing.response}
        prepSeconds={timing.prep}
        active={!audioFirst || audioDone}
        mode={mode}
        recordedOnce={mode === "exam" && recorded}
        initialDuration={value?.durationSec ?? null}
        onComplete={(blob, meta) => {
          onRecorded?.(blob, meta);
          onChange?.({ recorded: true, durationSec: meta.durationSec, mimeType: meta.mimeType });
        }}
      />
    );
  })();

  /* ---------------------------------------------------------- SPEAKING */
  if (RECORDER_TYPES.has(item.type)) {
    return (
      <div className={`item-view item-view--${item.type}`}>
        {item.type === "personal-intro" && (
          <>
            <div className="task-prompt-banner">
              <p className="mono">UNSCORED WARM-UP</p>
              <p>{item.prompt}</p>
            </div>
            {recorder}
          </>
        )}

        {item.type === "read-aloud" && (
          <>
            <div className="task-passage task-passage--ra">{item.text}</div>
            {recorder}
          </>
        )}

        {item.type === "describe-image" && (
          <>
            <VisualImage item={item} />
            {recorder}
          </>
        )}

        {item.type === "repeat-sentence" && (
          <>
            {audioBlock}
            {audioDone ? recorder : <LockedNote text="Listen to the sentence once. The microphone opens when it ends." />}
          </>
        )}

        {item.type === "retell-lecture" && (
          <>
            <div className="task-topic">
              <span className="mono">TOPIC</span>
              <strong>{item.topic}</strong>
            </div>
            {audioBlock}
            {audioDone ? recorder : <LockedNote text="Listen to the lecture once. The microphone opens after the recording." />}
          </>
        )}

        {item.type === "answer-short" && (
          <>
            {audioBlock}
            {audioDone ? recorder : <LockedNote text="Listen to the question. Answer in a word or short phrase as soon as the microphone opens." />}
          </>
        )}

        {item.type === "summarize-group-discussion" && (
          <>
            <div className="task-topic">
              <span className="mono">TOPIC</span>
              <strong>{item.topic}</strong>
            </div>
            {audioBlock}
            {audioDone ? recorder : <LockedNote text="Listen to the three speakers once. The microphone opens after the discussion." />}
          </>
        )}

        {item.type === "respond-to-situation" && (
          <>
            <div className="task-prompt-banner task-prompt-banner--situation">
              <p className="mono">SITUATION</p>
              <p>{item.situation}</p>
            </div>
            {audioBlock}
            {audioDone ? recorder : <LockedNote text="Read and listen to the situation, then respond as if you were in it." />}
          </>
        )}
      </div>
    );
  }

  /* ----------------------------------------------------------- WRITING */
  if (item.type === "summarize-written-text") {
    return (
      <div className="item-view item-view--swt">
        <div className="task-passage task-passage--source">
          {item.sourceTitle && <h3>{item.sourceTitle}</h3>}
          <p>{item.text}</p>
        </div>
        <div className="answer-box">
          <div className="answer-box__head">
            <span className="mono">
              <PenLine size={13} /> YOUR SUMMARY · ONE SINGLE SENTENCE
            </span>
            <WordCount text={value ?? ""} min={5} max={75} />
          </div>
          <textarea
            className="answer-textarea"
            rows={4}
            placeholder="Write one complete sentence here…"
            value={value ?? ""}
            disabled={!editable}
            onChange={(e) => change(e.target.value)}
            aria-label="One-sentence summary"
          />
          <p className="answer-box__tip">
            One full stop only. Joining words like <em>although</em>, <em>while</em> or <em>because</em> let you combine two ideas
            without creating a second sentence.
          </p>
        </div>
      </div>
    );
  }

  if (item.type === "write-essay") {
    return (
      <div className="item-view item-view--essay">
        <div className="task-prompt-banner">
          <p className="mono">ESSAY PROMPT · 20 MINUTES</p>
          <p>{item.prompt}</p>
        </div>
        <div className="answer-box">
          <div className="answer-box__head">
            <span className="mono">
              <PenLine size={13} /> YOUR ESSAY
            </span>
            <WordCount text={value ?? ""} min={200} max={300} />
          </div>
          <textarea
            className="answer-textarea answer-textarea--tall"
            rows={14}
            placeholder="Plan for two minutes, write 200–300 words in clear paragraphs, then leave time to check grammar and spelling."
            value={value ?? ""}
            disabled={!editable}
            onChange={(e) => change(e.target.value)}
            aria-label="Essay response"
          />
          <p className="answer-box__tip">
            Aim for 240–280 words: introduction with a clear position, two developed body paragraphs with examples, and a short
            conclusion.
          </p>
        </div>
      </div>
    );
  }

  if (item.type === "summarize-spoken-text") {
    return (
      <div className="item-view item-view--sst">
        <div className="task-topic">
          <span className="mono">TOPIC</span>
          <strong>{item.topic}</strong>
        </div>
        {audioBlock}
        {locked ? (
          <LockedNote text="Listen to the lecture once. The writing box opens when the recording ends." />
        ) : (
          <div className="answer-box">
            <div className="answer-box__head">
              <span className="mono">
                <PenLine size={13} /> YOUR SUMMARY · 50–70 WORDS
              </span>
              <WordCount text={value ?? ""} min={50} max={70} />
            </div>
            <textarea
              className="answer-textarea answer-textarea--sst"
              rows={6}
              placeholder="Capture the main claim and the key supporting points in your own words…"
              value={value ?? ""}
              disabled={!editable}
              onChange={(e) => change(e.target.value)}
              aria-label="Lecture summary"
            />
            <p className="answer-box__tip">
              Full sentences, in your own words. Stay between 50 and 70 words — one or two stray words over costs Form marks.
            </p>
          </div>
        )}
      </div>
    );
  }

  /* ----------------------------------------------------------- READING */
  if (item.type === "fib-dropdown") {
    const n = item.blanks.length;
    const picks = toArray(value, n, undefined);
    return (
      <div className="item-view item-view--fib">
        <p className="item-instruction">Select the best option for each blank.</p>
        <p className="task-passage">
          <PlaceholderText
            text={item.text}
            renderBlank={(i) => {
              const picked = picks[i];
              const correct = item.blanks[i].answer;
              const ok = picked === correct;
              const cls = revealed
                ? ok
                  ? "is-correct"
                  : picked === undefined
                    ? "is-blank"
                    : "is-wrong"
                : picked !== undefined
                  ? "has-value"
                  : "";
              return (
                <span className="blank-wrap">
                  <select
                    className={`blank-select ${cls}`}
                    value={picked === undefined ? "" : String(picked)}
                    disabled={!editable}
                    aria-label={`Blank ${i + 1}`}
                    onChange={(e) => {
                      const next = toArray(value, n, undefined);
                      next[i] = e.target.value === "" ? undefined : Number(e.target.value);
                      change(next);
                    }}
                  >
                    <option value="">Select…</option>
                    {item.blanks[i].options.map((opt, oi) => (
                      <option key={oi} value={String(oi)}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {revealed && !ok && <span className="blank-fix">→ {item.blanks[i].options[correct]}</span>}
                </span>
              );
            }}
          />
        </p>
      </div>
    );
  }

  if (item.type === "fib-drag-drop" || item.type === "fib-type-in") {
    if (item.type === "fib-type-in") {
      const n = item.answers.length;
      const typed = toArray(value, n, "");
      return (
        <div className="item-view item-view--fib">
          {audioBlock}
          <p className="item-instruction">
            Listen and type the missing word or words in each blank. You can type while the recording plays.
          </p>
          <div className="task-passage">
            <PlaceholderText
              text={item.text}
              renderBlank={(i) => {
                const ok = String(typed[i] ?? "").trim().toLowerCase() === String(item.answers[i]).toLowerCase();
                const filled = String(typed[i] ?? "").trim().length > 0;
                return (
                  <input
                    type="text"
                    className={`blank-input${revealed ? (ok ? " is-correct" : filled ? " is-wrong" : " is-blank") : ""}`}
                    value={typed[i] ?? ""}
                    disabled={!editable}
                    spellCheck={false}
                    autoComplete="off"
                    aria-label={`Blank ${i + 1}`}
                    onChange={(e) => {
                      const next = toArray(value, n, "");
                      next[i] = e.target.value;
                      change(next);
                    }}
                    size={Math.max(8, String(item.answers[i]).length + 2)}
                  />
                );
              }}
            />
            {revealed && <CorrectLine text={item.answers.join(" · ")} />}
          </div>
        </div>
      );
    }
    return <DragDrop item={item} value={value} onChange={change} editable={editable} revealed={revealed} />;
  }

  if (item.type === "reorder-paragraph") {
    return <Reorder item={item} value={value} onChange={change} editable={editable} revealed={revealed} />;
  }

  /* -------------------------------------------- MULTIPLE CHOICE / GAPS */
  if (item.type === "mcq-multiple") {
    const n = item.options.length;
    const picked = Array.isArray(value) ? value.filter((x) => Number.isInteger(x)) : [];
    const toggle = (i) => {
      const next = picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i];
      change(next);
    };
    const options = (
      <div className="mcq-options" role="group" aria-label="Answer options">
        {item.options.map((opt, i) => {
          const isPicked = picked.includes(i);
          const isCorrect = item.answers.includes(i);
          const cls = revealed
            ? isCorrect
              ? "is-correct"
              : isPicked
                ? "is-wrong"
                : ""
            : isPicked
              ? "is-picked"
              : "";
          return (
            <button
              key={i}
              type="button"
              role="checkbox"
              aria-checked={isPicked}
              className={`mcq-option ${cls}`}
              disabled={!editable || locked}
              onClick={() => toggle(i)}
            >
              <span className="mcq-option__mark" aria-hidden="true">
                {revealed ? (
                  isCorrect ? (
                    <Check size={15} />
                  ) : isPicked ? (
                    <X size={15} />
                  ) : null
                ) : isPicked ? (
                  <Check size={15} />
                ) : null}
              </span>
              <span className="mcq-option__letter mono">{String.fromCharCode(65 + i)}</span>
              <span className="mcq-option__text">{opt}</span>
            </button>
          );
        })}
      </div>
    );
    return (
      <div className="item-view item-view--mcq">
        {item.text && <p className="task-passage task-passage--reading">{item.text}</p>}
        {audioBlock}
        <p className="item-question">{item.prompt}</p>
        {locked ? <LockedNote text="Listen to the recording once. You can select your answers when it ends." /> : options}
        {!locked && <p className="item-instruction">Select all that apply. Wrong selections cancel correct ones.</p>}
      </div>
    );
  }

  if (item.type === "mcq-single" || item.type === "highlight-correct-summary" || item.type === "select-missing-word") {
    const selected = Number.isInteger(value) ? value : undefined;
    const options = (
      <div className={`mcq-options${item.type === "highlight-correct-summary" ? " mcq-options--paragraphs" : ""}`} role="radiogroup" aria-label="Answer options">
        {item.options.map((opt, i) => {
          const isPicked = selected === i;
          const isCorrect = item.answer === i;
          const cls = revealed
            ? isCorrect
              ? "is-correct"
              : isPicked
                ? "is-wrong"
                : ""
            : isPicked
              ? "is-picked"
              : "";
          return (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={isPicked}
              className={`mcq-option ${cls}`}
              disabled={!editable || locked}
              onClick={() => change(i)}
            >
              <span className="mcq-option__mark" aria-hidden="true">
                {revealed ? (
                  isCorrect ? (
                    <Check size={15} />
                  ) : isPicked ? (
                    <X size={15} />
                  ) : null
                ) : isPicked ? (
                  <span className="mcq-dot" />
                ) : null}
              </span>
              <span className="mcq-option__letter mono">{String.fromCharCode(65 + i)}</span>
              <span className="mcq-option__text">{opt}</span>
            </button>
          );
        })}
      </div>
    );
    const questionText =
      item.type === "mcq-single"
        ? item.prompt
        : item.type === "select-missing-word"
          ? "The recording stops just before the end. Select the option that best completes it."
          : "Select the paragraph that best summarizes the recording.";
    return (
      <div className={`item-view item-view--${item.type}`}>
        {item.text && <p className="task-passage task-passage--reading">{item.text}</p>}
        {audioBlock}
        <p className="item-question">{questionText}</p>
        {locked ? <LockedNote text="Listen to the recording once. The options unlock when it ends." /> : options}
        {!locked && item.type === "mcq-single" && <p className="item-instruction">Select the single best answer.</p>}
      </div>
    );
  }

  if (item.type === "highlight-incorrect-words") {
    const picked = Array.isArray(value) ? value : [];
    const wrongSet = new Set(item.wrong);
    const toggle = (i) => {
      if (!editable) return;
      const next = picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i];
      change(next);
    };
    return (
      <div className="item-view item-view--hiw">
        {audioBlock}
        <p className="item-instruction">
          The text below does <strong>not</strong> match the recording word for word. Click each word that differs as you listen.
          Wrong clicks lose a mark.
        </p>
        <p className="hiw-passage">
          {item.words.map((w, i) => {
            const isPicked = picked.includes(i);
            const isWrong = wrongSet.has(i);
            let cls = "";
            if (revealed) cls = isWrong ? "is-correct" : isPicked ? "is-wrong" : "";
            else if (isPicked) cls = "is-picked";
            return (
              <button
                key={i}
                type="button"
                className={`hiw-word ${cls}`}
                aria-pressed={isPicked}
                disabled={!editable}
                onClick={() => toggle(i)}
              >
                {w}
              </button>
            );
          })}
        </p>
        {revealed && <CorrectLine text={item.wrong.map((i) => item.words[i]).join(" · ")} />}
      </div>
    );
  }

  if (item.type === "write-from-dictation") {
    return (
      <div className="item-view item-view--wfd">
        {audioBlock}
        <p className="item-instruction">
          Listen and type the sentence exactly as you hear it. You can start typing while the recording plays. Check spelling,
          plurals and word endings before you move on.
        </p>
        <div className="answer-box">
          <div className="answer-box__head">
            <span className="mono">
              <PenLine size={13} /> YOUR TRANSCRIPTION
            </span>
            <WordCount text={value ?? ""} min={8} max={16} />
          </div>
          <textarea
            className="answer-textarea answer-textarea--wfd"
            rows={3}
            placeholder="Type the sentence you hear…"
            value={value ?? ""}
            disabled={!editable}
            onChange={(e) => change(e.target.value)}
            aria-label="Dictation transcription"
            spellCheck={false}
          />
        </div>
        {revealed && (
          <div className="correct-box">
            <span className="mono">MODEL SENTENCE</span>
            <p>{item.text}</p>
          </div>
        )}
      </div>
    );
  }

  return null;
}

function LockedNote({ text }) {
  return (
    <div className="item-locked" role="status">
      <Lock size={15} />
      <span>{text}</span>
    </div>
  );
}

function CorrectLine({ text }) {
  return (
    <p className="correct-inline">
      <Check size={14} /> <strong>Correct:</strong> {text}
    </p>
  );
}

function DragDrop({ item, value, onChange, editable, revealed }) {
  const n = item.answers.length;
  const slots = toArray(value, n, "");
  const [activeSlot, setActiveSlot] = useState(null);
  const firstEmpty = slots.findIndex((s) => !s);
  const target = activeSlot !== null && activeSlot < n ? activeSlot : firstEmpty;

  const place = (word) => {
    if (!editable) return;
    if (slots.includes(word)) return;
    const slot = target === -1 ? slots.findIndex((s) => !s) : target;
    if (slot === -1) return;
    const next = [...slots];
    next[slot] = word;
    onChange(next);
    const nextEmpty = next.findIndex((s) => !s);
    setActiveSlot(nextEmpty === -1 ? null : nextEmpty);
  };

  const clearSlot = (i) => {
    if (!editable || !slots[i]) return;
    const next = [...slots];
    next[i] = "";
    onChange(next);
    setActiveSlot(i);
  };

  return (
    <div className="item-view item-view--fibd">
      <p className="item-instruction">
        Choose a word from the bank for each blank. Each word is used once. Click a blank to select it, then click a word.
      </p>
      <p className="task-passage">
        <PlaceholderText
          text={item.text}
          renderBlank={(i) => {
            const val = slots[i];
            const ok = val && val.toLowerCase() === String(item.answers[i]).toLowerCase();
            const cls = revealed
              ? ok
                ? "is-correct"
                : val
                  ? "is-wrong"
                  : "is-blank"
              : val
                ? "is-filled"
                : activeSlot === i || (activeSlot === null && firstEmpty === i)
                  ? "is-active"
                  : "";
            return (
              <button
                type="button"
                className={`blank-slot ${cls}`}
                disabled={!editable}
                aria-label={`Blank ${i + 1}${val ? `: ${val}` : " — empty"}`}
                onClick={() => {
                  if (!editable) return;
                  if (val) clearSlot(i);
                  else setActiveSlot(i);
                }}
              >
                {val || "Drop word"}
              </button>
            );
          }}
        />
      </p>
      {!revealed && (
        <div className="word-bank" role="group" aria-label="Word bank">
          {item.bank.map((word) => {
            const used = slots.includes(word);
            return (
              <button
                key={word}
                type="button"
                className={`word-chip${used ? " is-used" : ""}`}
                onClick={() => place(word)}
                disabled={!editable || used}
                aria-pressed={used}
              >
                <GripVertical size={12} aria-hidden="true" />
                {word}
              </button>
            );
          })}
        </div>
      )}
      {revealed && (
        <CorrectLine text={item.answers.join(" · ")} />
      )}
    </div>
  );
}

function Reorder({ item, value, onChange, editable, revealed }) {
  const n = item.paragraphs.length;
  const shuffled = useMemo(() => seededShuffle(item.id, n), [item.id, n]);
  const rawOrder = Array.isArray(value) && value.length === n ? value : null;
  const order = revealed ? Array.from({ length: n }, (_, i) => i) : rawOrder ?? shuffled;
  const moved = Boolean(rawOrder) || revealed;

  const move = (pos, dir) => {
    if (!editable) return;
    const swap = pos + dir;
    if (swap < 0 || swap >= n) return;
    const next = [...order];
    [next[pos], next[swap]] = [next[swap], next[pos]];
    onChange(next);
  };

  return (
    <div className="item-view item-view--reorder">
      <p className="item-instruction">
        Arrange the paragraphs in the most logical order. Use the arrows, or the arrow keys on a focused card. Look for the
        opener, pronoun references and linking phrases.
      </p>
      <ol className={`reorder-list${revealed ? " is-revealed" : ""}`}>
        {order.map((paraIndex, pos) => {
          const paragraph = item.paragraphs[paraIndex];
          const isLocked = !editable;
          return (
            <li key={paraIndex} className={`reorder-item${moved && !revealed ? " is-placed" : ""}${revealed ? " is-correct" : ""}`}>
              <div className="reorder-item__pos mono">
                {revealed ? <Check size={14} /> : String(pos + 1).padStart(2, "0")}
              </div>
              <p>{paragraph}</p>
              {!revealed && (
                <div className="reorder-item__moves">
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`Move paragraph ${pos + 1} up`}
                    disabled={isLocked || pos === 0}
                    onClick={() => move(pos, -1)}
                  >
                    <ArrowUp size={16} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`Move paragraph ${pos + 1} down`}
                    disabled={isLocked || pos === n - 1}
                    onClick={() => move(pos, 1)}
                  >
                    <ArrowDown size={16} />
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {revealed && <p className="reorder-correct-note">Correct order shown. Compare it with your sequence in the feedback.</p>}
    </div>
  );
}
