/**
 * Convert a recorded audio Blob (MediaRecorder webm/ogg/mp4) into a mono
 * 16-bit PCM WAV Blob. WAV is the most reliable format for the Gemini API and
 * keeps the upload compact at 16 kHz. Falls back to the original blob if the
 * browser cannot decode it.
 */
export async function toWavBlob(blob, targetRate = 16000) {
  try {
    if (blob.type && /wav/.test(blob.type)) return blob;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return blob;
    const buffer = await blob.arrayBuffer();
    const ctx = new AudioCtx({ sampleRate: targetRate });
    let decoded;
    try {
      decoded = await new Promise((resolve, reject) => {
        ctx.decodeAudioData(buffer.slice(0), resolve, reject);
      });
    } finally {
      ctx.close?.().catch?.(() => {});
    }
    const frames = decoded.length;
    const channels = decoded.numberOfChannels;
    const rate = decoded.sampleRate;
    const mono = new Float32Array(frames);
    for (let c = 0; c < channels; c++) {
      const data = decoded.getChannelData(c);
      for (let i = 0; i < frames; i++) mono[i] += data[i] / channels;
    }
    // 16-bit PCM WAV container
    const bytesPerSample = 2;
    const dataSize = frames * bytesPerSample;
    const bufferOut = new ArrayBuffer(44 + dataSize);
    const view = new DataView(bufferOut);
    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };
    writeStr(0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // mono
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * bytesPerSample, true);
    view.setUint16(32, bytesPerSample, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, dataSize, true);
    let offset = 44;
    for (let i = 0; i < frames; i++) {
      const s = Math.max(-1, Math.min(1, mono[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }
    return new Blob([bufferOut], { type: "audio/wav" });
  } catch {
    return blob;
  }
}

export function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result ?? "");
      resolve(result.includes(",") ? result.slice(result.indexOf(",") + 1) : result);
    };
    reader.onerror = () => reject(reader.error ?? new Error("Could not read recording"));
    reader.readAsDataURL(blob);
  });
}

export function recordingDurationSeconds(blob) {
  return new Promise((resolve) => {
    try {
      const url = URL.createObjectURL(blob);
      const audio = new Audio();
      const done = (value) => {
        URL.revokeObjectURL(url);
        resolve(Number.isFinite(value) ? value : 0);
      };
      audio.preload = "metadata";
      audio.onloadedmetadata = () => done(audio.duration);
      audio.onerror = () => done(0);
      audio.src = url;
    } catch {
      resolve(0);
    }
  });
}
