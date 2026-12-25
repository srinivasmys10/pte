/** Static audio + visual asset paths for the Mock Exam Lab. */

const BASE = (import.meta.env.BASE_URL || "./").replace(/\/$/, "");

export function clipUrl(setId, itemId, index = 0) {
  const prefix = BASE === "" || BASE === "." ? "." : BASE;
  return `${prefix}/audio/mocks/${setId}/${itemId}-${index}.m4a`;
}

export function visualUrl(itemId) {
  const prefix = BASE === "" || BASE === "." ? "." : BASE;
  return `${prefix}/images/describe/${itemId}.svg`;
}

export function itemClips(setId, item) {
  if (!Array.isArray(item?.audio)) return [];
  return item.audio.map((clip, i) => ({
    url: clipUrl(setId, item.id, i),
    voice: clip.voice,
    speaker: clip.speaker ?? null,
    index: i,
  }));
}

/** Plain-text rendering of a visual descriptor (used as the AI reference). */
export function describeVisual(visual) {
  if (!visual) return "";
  const title = `"${visual.title}" (${visual.kind} ${visual.kind === "table" ? "" : visual.kind === "process" ? "diagram" : "chart"})`.replace(/\s+/g, " ");
  const lines = [title];
  if (visual.kind === "table") {
    lines.push(`Columns: ${visual.columns.join(" | ")}.`);
    visual.rows.forEach((row) => lines.push(row.join(" | ")));
  } else if (visual.kind === "process") {
    lines.push(`Process steps in order: ${visual.steps.map((s, i) => `${i + 1}. ${s}`).join(" → ")}.`);
  } else {
    const unit = visual.unit ? ` Units: ${visual.unit}.` : "";
    lines.push(`Categories: ${visual.labels.join(", ")}.${unit}`);
    visual.series.forEach((s) => {
      lines.push(`${s.name}: ${visual.labels.map((l, i) => `${l} = ${s.values[i]}${visual.unit === "%" ? "%" : ""}`).join("; ")}.`);
    });
  }
  if (visual.caption) lines.push(`Caption: ${visual.caption}`);
  return lines.join(" ");
}

/** Shorthand spoken/on-screen reference for a speaking item. */
export function speakingReference(item) {
  switch (item.type) {
    case "read-aloud":
      return item.text;
    case "repeat-sentence":
      return item.audio?.[0]?.text ?? "";
    case "describe-image":
      return describeVisual(item.visual);
    case "retell-lecture":
    case "summarize-spoken-text":
      return item.audio?.[0]?.text ?? "";
    case "answer-short":
      return `Question: ${item.audio?.[0]?.text ?? ""}\nExpected answer: ${item.answer}\nWhy: ${item.explanation}`;
    case "summarize-group-discussion":
      return (item.audio ?? []).map((clip) => `${clip.speaker}: ${clip.text}`).join("\n");
    case "respond-to-situation":
      return item.situation;
    case "personal-intro":
      return "Unscored warm-up: the candidate should introduce their background, study/work, and reason for taking PTE Academic.";
    default:
      return "";
  }
}

export function itemPromptFor(item) {
  switch (item.type) {
    case "summarize-written-text":
      return "Summarize the passage below in ONE complete sentence of 5–75 words.";
    case "write-essay":
      return item.prompt;
    case "summarize-spoken-text":
      return "Summarize the lecture you heard in 50–70 words.";
    default:
      return item.prompt ?? "";
  }
}

export function itemSourceFor(item) {
  if (item.type === "summarize-written-text") return `${item.sourceTitle ? item.sourceTitle + "\n\n" : ""}${item.text}`;
  if (item.type === "summarize-spoken-text") return (item.audio ?? []).map((c) => c.text).join("\n");
  return "";
}
