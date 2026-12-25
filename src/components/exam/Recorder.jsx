import { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Mic, RotateCcw, Square } from "lucide-react";
import { recordingDurationSeconds, toWavBlob } from "../../lib/wav.js";

function clock(sec) {
  const s = Math.max(0, Math.ceil(Number.isFinite(sec) ? sec : 0));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

/**
 * Microphone recorder for speaking tasks.
 *
 * Exam mode (`mode="exam"`): opens automatically once `active` is true — after
 * the prep countdown when `prepSeconds > 0` — records at most `maxSeconds`,
 * stops itself at the limit and saves a single take (no re-record).
 * Drill mode (`mode="drill"`): manual start / stop, unlimited re-records,
 * replayable preview.
 */
export default function Recorder({
  maxSeconds = 40,
  prepSeconds = 0,
  active = true,
  mode = "exam",
  recordedOnce = false,
  initialDuration = null,
  onComplete,
  compact = false,
}) {
  const [phase, setPhase] = useState(() => {
    if (recordedOnce) return "done";
    if (mode === "drill") return "idle";
    if (!active) return "waiting";
    return prepSeconds > 0 ? "prep" : "starting";
  });
  const [prepLeft, setPrepLeft] = useState(prepSeconds);
  const [elapsed, setElapsed] = useState(recordedOnce ? (initialDuration ?? 0) : 0);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [duration, setDuration] = useState(recordedOnce ? initialDuration : null);
  const [error, setError] = useState("");

  const mediaRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const startedAtRef = useRef(0);
  const startingRef = useRef(false);
  const seqRef = useRef(false);
  const unmountedRef = useRef(false);
  const urlRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const stopTracks = useCallback(() => {
    try {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    } catch {
      /* ignore */
    }
    streamRef.current = null;
  }, []);

  const stop = useCallback(() => {
    const mr = mediaRef.current;
    try {
      if (mr && mr.state !== "inactive") mr.stop();
    } catch {
      /* ignore */
    }
  }, []);

  const start = useCallback(async () => {
    if (startingRef.current || mediaRef.current) return;
    startingRef.current = true;
    setError("");
    setPhase("starting");
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
        const err = new Error("unsupported");
        err.name = "UnsupportedError";
        throw err;
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      if (unmountedRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      streamRef.current = stream;
      const mr = new MediaRecorder(stream);
      mediaRef.current = mr;
      chunksRef.current = [];
      mr.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) chunksRef.current.push(event.data);
      };
      mr.onerror = () => {
        stopTracks();
        mediaRef.current = null;
        startingRef.current = false;
        setError("Recording failed. Check your microphone and try again.");
        setPhase("error");
      };
      mr.onstop = async () => {
        const chunks = chunksRef.current;
        const mime = mr.mimeType || "audio/webm";
        const rawDuration = startedAtRef.current ? (Date.now() - startedAtRef.current) / 1000 : 0;
        stopTracks();
        mediaRef.current = null;
        startingRef.current = false;
        if (unmountedRef.current) return;
        const raw = new Blob(chunks, { type: mime });
        if (!raw.size) {
          setError("No audio was captured. Check that your microphone is working and try again.");
          setPhase("error");
          return;
        }
        setPhase("processing");
        let finalBlob = raw;
        try {
          finalBlob = await toWavBlob(raw);
        } catch {
          finalBlob = raw;
        }
        if (unmountedRef.current) return;
        let seconds = rawDuration;
        try {
          const measured = await recordingDurationSeconds(finalBlob);
          if (measured > 0.2) seconds = measured;
        } catch {
          /* keep rawDuration */
        }
        seconds = Math.max(1, Math.round(seconds * 10) / 10);
        if (urlRef.current) URL.revokeObjectURL(urlRef.current);
        const url = URL.createObjectURL(finalBlob);
        urlRef.current = url;
        setPreviewUrl(url);
        setDuration(seconds);
        setElapsed(seconds);
        setPhase("done");
        onCompleteRef.current?.(finalBlob, { durationSec: seconds, mimeType: finalBlob.type || "audio/wav" });
      };
      startedAtRef.current = Date.now();
      mr.start();
      setElapsed(0);
      setPhase("recording");
    } catch (e) {
      startingRef.current = false;
      stopTracks();
      mediaRef.current = null;
      if (unmountedRef.current) return;
      const name = e?.name ?? "";
      let message = "Could not start the microphone. Check your device settings and try again.";
      if (name === "NotAllowedError" || name === "SecurityError") {
        message =
          "Microphone access is blocked. Allow microphone access for this site in your browser's address bar, then try again.";
      } else if (name === "NotFoundError" || name === "OverconstrainedError") {
        message = "No microphone was found. Connect a microphone, then try again.";
      } else if (name === "UnsupportedError") {
        message = "This browser cannot record audio. Use a recent version of Chrome, Edge, Firefox or Safari.";
      }
      setError(message);
      setPhase("error");
    }
  }, [stopTracks]);

  // Exam sequencing: start prep → recording when the item becomes active.
  useEffect(() => {
    if (mode !== "exam" || !active || recordedOnce || seqRef.current) return;
    seqRef.current = true;
    if (prepSeconds > 0) {
      setPrepLeft(prepSeconds);
      setPhase("prep");
    } else {
      start();
    }
  }, [mode, active, recordedOnce, prepSeconds, start]);

  // Prep countdown.
  useEffect(() => {
    if (phase !== "prep") return undefined;
    if (prepLeft <= 0) {
      start();
      return undefined;
    }
    const t = setTimeout(() => setPrepLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, prepLeft, start]);

  // Recording ticker + automatic stop at the task limit.
  useEffect(() => {
    if (phase !== "recording") return undefined;
    const id = setInterval(() => {
      const secs = (Date.now() - startedAtRef.current) / 1000;
      setElapsed(Math.min(secs, maxSeconds));
      if (secs >= maxSeconds) {
        clearInterval(id);
        stop();
      }
    }, 150);
    return () => clearInterval(id);
  }, [phase, maxSeconds, stop]);

  // Cleanup on unmount: discard an in-flight take and release the microphone.
  useEffect(() => {
    unmountedRef.current = false;
    return () => {
      unmountedRef.current = true;
      try {
        const mr = mediaRef.current;
        if (mr && mr.state !== "inactive") mr.stop();
      } catch {
        /* ignore */
      }
      stopTracks();
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, [stopTracks]);

  const reRecord = () => {
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }
    setPreviewUrl(null);
    setDuration(null);
    setElapsed(0);
    setError("");
    seqRef.current = false;
    setPhase("idle");
  };

  const retry = () => {
    setError("");
    if (mode === "drill") setPhase("idle");
    else start();
  };

  const recording = phase === "recording";
  const remaining = Math.max(0, maxSeconds - elapsed);
  const pct = Math.max(0, Math.min(100, (elapsed / maxSeconds) * 100));

  return (
    <div
      className={`recorder recorder--${phase}${compact ? " recorder--compact" : ""}`}
      data-recorder-phase={phase}
    >
      {phase === "waiting" && (
        <p className="recorder__waiting">The microphone opens after this step is ready.</p>
      )}

      {(phase === "prep" || phase === "idle") && (
        <div className="recorder__row">
          {phase === "prep" ? (
            <>
              <div className="recorder__prep" aria-live="polite">
                <span className="mono">PREPARE</span>
                <strong>{clock(prepLeft)}</strong>
              </div>
              <div className="recorder__copy">
                <p>
                  Jot key points only — the microphone opens automatically when the timer hits zero.
                </p>
                <button type="button" className="btn btn--small btn--ink" onClick={start}>
                  <Mic size={15} /> Start recording now
                </button>
              </div>
            </>
          ) : (
            <>
              <button type="button" className="recorder__mic-btn" onClick={start} aria-label="Start recording">
                <Mic size={24} />
              </button>
              <div className="recorder__copy">
                <strong>Record your answer</strong>
                <p>
                  Up to {maxSeconds} seconds. You can re-record as many times as you like in practice.
                </p>
              </div>
            </>
          )}
        </div>
      )}

      {phase === "starting" && (
        <div className="recorder__row" role="status">
          <span className="recorder__spinner" aria-hidden="true" />
          <div className="recorder__copy">
            <strong>Opening microphone…</strong>
            <p>If your browser asks for permission, choose Allow.</p>
          </div>
        </div>
      )}

      {recording && (
        <div className="recorder__live" role="status" aria-live="off">
          <div className="recorder__live-head">
            <span className="recorder__dot" aria-hidden="true" />
            <strong>Recording</strong>
            <span className="mono recorder__clock">
              {clock(elapsed)} / {clock(maxSeconds)}
            </span>
            <span className={`recorder__left mono${remaining <= 5 ? " is-low" : ""}`}>
              {clock(remaining)} left
            </span>
          </div>
          <div className="recorder__track" aria-hidden="true">
            <span style={{ width: `${pct}%` }} />
          </div>
          <div className="recorder__live-foot">
            <span className="recorder__hint">
              Keep speaking to the end — silence or stopping early lowers your score.
            </span>
            <button type="button" className="btn btn--small btn--ink" onClick={stop}>
              <Square size={13} /> Stop &amp; keep take
            </button>
          </div>
        </div>
      )}

      {phase === "processing" && (
        <div className="recorder__row" role="status">
          <span className="recorder__spinner" aria-hidden="true" />
          <div className="recorder__copy">
            <strong>Saving your recording…</strong>
          </div>
        </div>
      )}

      {phase === "done" && (
        <div className="recorder__done">
          <div className="recorder__done-head">
            <CheckCircle2 size={18} />
            <strong>Answer recorded</strong>
            {duration ? <span className="mono">{Number(duration).toFixed(1)}s</span> : null}
          </div>
          {previewUrl ? (
            <audio className="recorder__playback" controls src={previewUrl} preload="metadata" />
          ) : (
            <p className="recorder__saved-note">Take saved — this response is locked in for this attempt.</p>
          )}
          {mode === "drill" && (
            <button type="button" className="btn btn--small btn--ghost" onClick={reRecord}>
              <RotateCcw size={14} /> Re-record
            </button>
          )}
          {mode === "exam" && !previewUrl && duration ? (
            <p className="recorder__saved-note">You can move on when you are ready.</p>
          ) : null}
        </div>
      )}

      {phase === "error" && (
        <div className="recorder__error" role="alert">
          <AlertCircle size={18} />
          <div>
            <p>{error}</p>
            {mode === "exam" && (
              <p className="recorder__error-note">
                If you cannot fix this quickly, skip the item with Next — unanswered items simply score zero.
              </p>
            )}
            <button type="button" className="btn btn--small btn--ink" onClick={retry}>
              <RotateCcw size={14} /> Try again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
