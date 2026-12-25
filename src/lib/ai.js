import { itemPromptFor, itemSourceFor, speakingReference } from "./audio.js";
import { blobToBase64, toWavBlob } from "./wav.js";
import { SPEAKING_TYPES } from "./grading.js";

export const AI_ENDPOINT = "/api/score";

/**
 * Build the POST body for /api/score from an item, candidate value and (for
 * speaking tasks) the recorded audio blob. Recorded blobs are already WAV;
 * anything else is converted to WAV before upload.
 */
export async function buildScorePayload(item, { value, blob = null } = {}) {
  if (SPEAKING_TYPES.includes(item.type)) {
    if (!blob) throw new AiScoreError("No recording found for this answer. Re-record it, then request AI scoring.", { code: "no_audio" });
    let upload = blob;
    if (!/wav/i.test(blob.type || "")) {
      try {
        upload = await toWavBlob(blob);
      } catch {
        upload = blob;
      }
    }
    const mimeType = /wav/i.test(upload.type || "") ? "audio/wav" : (upload.type || "audio/wav").split(";")[0];
    return {
      kind: "speaking",
      taskType: item.type,
      prompt:
        item.type === "respond-to-situation"
          ? item.situation
          : item.type === "personal-intro"
            ? item.prompt
            : item.type === "describe-image"
              ? "Describe the image in detail."
              : "Answer the task.",
      reference: speakingReference(item),
      durationSec: value?.durationSec ?? null,
      mimeType,
      audioBase64: await blobToBase64(upload),
    };
  }
  return {
    kind: "writing",
    taskType: item.type,
    prompt: itemPromptFor(item),
    source: itemSourceFor(item),
    response: String(value ?? ""),
  };
}

export class AiScoreError extends Error {
  constructor(message, { code = "ai_error", status = 0 } = {}) {
    super(message);
    this.name = "AiScoreError";
    this.code = code;
    this.status = status;
  }
}

/** POST to the server-side scoring function. The browser never sees an API key. */
export async function requestAiScore(payload) {
  let res;
  try {
    res = await fetch(AI_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new AiScoreError("Could not reach the scoring service. Check your connection and try again.", { code: "network" });
  }
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }
  if (!res.ok || !data?.ok) {
    const message =
      data?.error ??
      (res.status === 404
        ? "AI scoring endpoint not found. Scoring is only available on the deployed Netlify site or via `npm run preview`."
        : `Scoring failed (HTTP ${res.status}). Try again in a moment.`);
    throw new AiScoreError(message, { code: res.status === 503 ? "not_configured" : "upstream", status: res.status });
  }
  if (!data.result || typeof data.result !== "object") {
    throw new AiScoreError("The scoring service returned an unexpected response. Try again.", { code: "bad_response" });
  }
  return data.result;
}
