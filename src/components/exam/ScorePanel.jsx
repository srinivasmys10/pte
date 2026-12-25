import { useState } from "react";
import { AlertTriangle, Check, RotateCcw, Sparkles, Target, Wrench } from "lucide-react";
import { buildScorePayload, requestAiScore } from "../../lib/ai.js";
import { getRecording, recordingKey } from "../../lib/audioStore.js";
import { isAnswered, SPEAKING_TYPES } from "../../lib/grading.js";

function shortDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "short" }).format(d);
}

/**
 * On-demand AI feedback for a speaking or writing answer. Calls the site's
 * /api/score function (Gemini key stays server-side). Feedback is stored by
 * the parent so it survives reloads.
 */
export default function ScorePanel({ item, setId = null, context = "mock", value, feedback, onFeedback, compact = false }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const isSpeaking = SPEAKING_TYPES.includes(item.type);
  const answered = isAnswered(item, value);

  const run = async () => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      let blob = null;
      if (isSpeaking) {
        blob = await getRecording(recordingKey(context, item.id, setId));
        if (!blob) {
          throw new Error("No recording was found for this answer. Record it again, then score it.");
        }
      }
      const payload = await buildScorePayload(item, { value, blob });
      const result = await requestAiScore(payload);
      await onFeedback?.({ ...result, scoredAt: new Date().toISOString() });
    } catch (e) {
      setError(e?.message || "AI scoring failed. Try again in a moment.");
    } finally {
      setBusy(false);
    }
  };

  if (!feedback) {
    return (
      <div className={`ai-cta${compact ? " ai-cta--compact" : ""}`}>
        <div className="ai-cta__copy">
          <strong>
            <Sparkles size={15} /> AI examiner feedback
          </strong>
          <p>
            {answered
              ? isSpeaking
                ? "Transcribes your recording and scores Content, Fluency and Pronunciation against the task criteria."
                : "Scores your response on Content, Form, Grammar, Vocabulary and Spelling, with specific fixes."
              : isSpeaking
                ? "Record an answer to unlock AI scoring."
                : "Write an answer to unlock AI scoring."}
          </p>
        </div>
        <button
          type="button"
          className="btn btn--small btn--ink ai-cta__btn"
          onClick={run}
          disabled={busy || !answered}
        >
          {busy ? (
            <>
              <span className="ai-spinner" aria-hidden="true" /> Scoring…
            </>
          ) : (
            <>
              <Sparkles size={15} /> Score with AI
            </>
          )}
        </button>
        {error && (
          <p className="ai-cta__error" role="alert">
            <AlertTriangle size={15} /> {error}
          </p>
        )}
      </div>
    );
  }

  const f = feedback;
  return (
    <div className={`ai-score${compact ? " ai-score--compact" : ""}`}>
      <div className="ai-score__head">
        <div className="ai-score__stat">
          <span className="mono">AI SCORE</span>
          <strong>
            {f.score}
            <small>/100</small>
          </strong>
        </div>
        <div className="ai-score__stat ai-score__stat--band">
          <span className="mono">EST. BAND</span>
          <strong>
            {f.band}
            <small>/90</small>
          </strong>
        </div>
        <div className="ai-score__summary">
          <p>{f.summary}</p>
          <span className="mono ai-score__stamp">
            Gemini estimate{shortDate(f.scoredAt) ? ` · ${shortDate(f.scoredAt)}` : ""} · unofficial
          </span>
        </div>
        <button type="button" className="ai-score__retry" onClick={run} disabled={busy} title="Score again">
          {busy ? <span className="ai-spinner" aria-hidden="true" /> : <RotateCcw size={14} />}
          <span>{busy ? "Scoring…" : "Rescore"}</span>
        </button>
      </div>

      {error && (
        <p className="ai-cta__error" role="alert">
          <AlertTriangle size={15} /> {error}
        </p>
      )}

      {f.dimensions?.length > 0 && (
        <div className="ai-score__dims">
          {f.dimensions.map((d) => (
            <div className="ai-dim" key={`${d.name}-${d.rating}`}>
              <div className="ai-dim__top">
                <strong>{d.name}</strong>
                <span className="mono">{d.rating}/6</span>
              </div>
              <div className="ai-dim__bar" aria-hidden="true">
                <span style={{ width: `${Math.round((Math.max(1, d.rating) / 6) * 100)}%` }} />
              </div>
              <p>{d.comment}</p>
            </div>
          ))}
        </div>
      )}

      <div className="ai-score__cols">
        {f.strengths?.length > 0 && (
          <div className="ai-list ai-list--good">
            <h4>
              <Check size={15} /> What worked
            </h4>
            <ul>
              {f.strengths.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        )}
        {f.fixes?.length > 0 && (
          <div className="ai-list ai-list--fix">
            <h4>
              <Wrench size={15} /> Top fixes
            </h4>
            <ul>
              {f.fixes.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {isSpeaking && (
        <div className="ai-score__transcript">
          <h4>
            <Target size={15} /> Transcript of your recording
          </h4>
          <blockquote>{f.transcript ? f.transcript : "No intelligible speech was detected in the recording."}</blockquote>
        </div>
      )}

      {f.modelAnswer && (
        <div className="ai-score__model">
          <h4>Model answer</h4>
          <blockquote>{f.modelAnswer}</blockquote>
        </div>
      )}
    </div>
  );
}
