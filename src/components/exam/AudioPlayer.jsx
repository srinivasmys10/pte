import { useCallback, useEffect, useRef, useState } from "react";
import { AlertTriangle, Check, Headphones, Play, RotateCcw, Volume2 } from "lucide-react";

function fmt(sec) {
  const s = Math.max(0, Math.round(Number.isFinite(sec) ? sec : 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/**
 * Plays one or more audio clips in sequence.
 * Exam mode (`allowReplay` false): plays once. The parent records that playback
 * started so the item can never be replayed after navigation or reload.
 * Drill mode: replay is allowed.
 */
export default function AudioPlayer({
  clips,
  allowReplay = false,
  alreadyStarted = false,
  onStart,
  onComplete,
  title = "Recording",
  note,
}) {
  const audioRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | playing | done | error
  const [clipIndex, setClipIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const startedRef = useRef(false);

  const locked = !allowReplay && alreadyStarted && status === "idle";
  const current = clips[clipIndex] ?? clips[0];
  const multi = clips.length > 1;

  // Drive play() whenever the active clip changes while playing.
  useEffect(() => {
    if (status !== "playing") return;
    const el = audioRef.current;
    if (!el) return;
    setElapsed(0);
    setDuration(0);
    const p = el.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        // Try once more muted-free after a tick; if still blocked, surface error.
        setTimeout(() => {
          el.play().catch(() => setStatus("error"));
        }, 120);
      });
    }
  }, [status, clipIndex]);

  // Clean up the audio element when the item unmounts.
  useEffect(() => {
    return () => {
      const el = audioRef.current;
      if (el) {
        el.pause();
        el.removeAttribute("src");
        el.load?.();
      }
    };
  }, []);

  const begin = useCallback(() => {
    if (locked) return;
    if (status === "playing") return;
    const el = audioRef.current;
    if (!el) return;
    if (!startedRef.current) {
      startedRef.current = true;
      onStart?.();
    }
    setClipIndex(0);
    setElapsed(0);
    setStatus("playing");
  }, [locked, onStart, status]);

  const handleEnded = () => {
    if (clipIndex + 1 < clips.length) {
      setClipIndex((i) => i + 1);
      return;
    }
    setStatus("done");
    onComplete?.();
  };

  const handleError = () => {
    if (status === "playing") setStatus("error");
  };

  const continueWithoutAudio = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      onStart?.();
    }
    setStatus("done");
    onComplete?.();
  };

  const replay = () => {
    if (!allowReplay) return;
    setElapsed(0);
    if (clipIndex === 0) {
      const el = audioRef.current;
      if (el) {
        try {
          el.currentTime = 0;
        } catch {
          /* ignore */
        }
        el.play().catch(() => setStatus("error"));
      }
      setStatus("playing");
    } else {
      setClipIndex(0);
      setStatus("playing");
    }
  };

  const progress = duration > 0 ? Math.min(1, elapsed / duration) : 0;
  const overall = multi ? (clipIndex + progress) / clips.length : progress;

  return (
    <div
      className={`audio-player${status === "playing" ? " is-playing" : ""}${
        status === "done" ? " is-done" : ""
      }${locked ? " is-locked" : ""}`}
    >
      <div className="audio-player__main">
        <button
          type="button"
          className="audio-player__btn"
          onClick={begin}
          disabled={locked || status === "playing"}
          aria-label={
            status === "done" && !allowReplay
              ? "Recording already played"
              : status === "done" && allowReplay
                ? "Play recording again"
                : "Play recording"
          }
        >
          {status === "done" && !allowReplay ? (
            <Check size={22} />
          ) : status === "playing" ? (
            <Volume2 size={22} />
          ) : status === "done" ? (
            <RotateCcw size={20} />
          ) : (
            <Play size={22} />
          )}
        </button>
        <div className="audio-player__body">
          <div className="audio-player__label">
            <Headphones size={14} />
            <strong>{title}</strong>
            {multi && (
              <span className="mono">
                Clip {clipIndex + 1} of {clips.length}
                {current?.speaker ? ` · ${current.speaker}` : ""}
              </span>
            )}
          </div>
          <div className="audio-player__track" aria-hidden="true">
            <span style={{ width: `${Math.round(overall * 100)}%` }} />
          </div>
          <div className="audio-player__meta mono">
            {status === "playing" ? (
              <span>
                Playing {fmt(elapsed)} / {duration > 0 ? fmt(duration) : "--:--"}
                {multi ? ` · overall ${Math.round(overall * 100)}%` : ""}
              </span>
            ) : status === "done" ? (
              <span>{allowReplay ? "Finished — replay as often as you like." : "Played once. Replay is locked, as in the exam."}</span>
            ) : locked ? (
              <span>Already played — this recording cannot be replayed.</span>
            ) : (
              <span>{note ?? (allowReplay ? "Play as often as you need. Audio is available in practice only." : "You can play this recording once. It cannot be paused or replayed.")}</span>
            )}
          </div>
        </div>
      </div>

      {status === "error" && (
        <div className="audio-player__error" role="alert">
          <AlertTriangle size={16} />
          <span>The audio file could not be played in this browser.</span>
          <button type="button" className="btn btn--small btn--ink" onClick={continueWithoutAudio}>
            Continue without audio
          </button>
        </div>
      )}

      <audio
        ref={audioRef}
        className="clip-audio"
        src={current?.url}
        preload="auto"
        onEnded={handleEnded}
        onError={handleError}
        onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime || 0)}
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          setDuration(Number.isFinite(d) ? d : 0);
        }}
        onDurationChange={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d)) setDuration(d);
        }}
      />
      {allowReplay && status === "playing" && (
        <button
          type="button"
          className="audio-player__replay-inline"
          onClick={replay}
          aria-label="Restart recording from the beginning"
        >
          <RotateCcw size={14} /> Restart
        </button>
      )}
    </div>
  );
}
