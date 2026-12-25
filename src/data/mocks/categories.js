/**
 * Section → task category map shared by the Mock Exam Lab, drills and
 * category quizzes. `type` is the canonical item type used inside mock set
 * files; `part` is the exam part the item is delivered in (which can differ
 * from the section a category belongs to for cross-scored tasks).
 */
export const DRILL_SECTIONS = [
  { id: "speaking", label: "Speaking", target: 88, kicker: "8 categories" },
  { id: "writing", label: "Writing", target: 85, kicker: "4 categories" },
  { id: "reading", label: "Reading", target: 70, kicker: "6 categories" },
  { id: "listening", label: "Listening", target: 69, kicker: "8 categories" },
];

export const DRILL_CATEGORIES = [
  // ── Speaking ──────────────────────────────────────────────────────────
  { section: "speaking", slug: "personal-intro", taskId: "personal-intro", label: "Personal Introduction", type: "personal-intro", part: "speaking", blurb: "Unscored warm-up. Build a 20-second opener you can deliver cold." },
  { section: "speaking", slug: "read-aloud", taskId: "read-aloud", label: "Read Aloud", type: "read-aloud", part: "speaking", blurb: "Word accuracy, phrasing and a calm pace under the prep clock." },
  { section: "speaking", slug: "repeat-sentence", taskId: "repeat-sentence", label: "Repeat Sentence", type: "repeat-sentence", part: "speaking", blurb: "Hear it once, keep the chunks, copy the stress without restarting." },
  { section: "speaking", slug: "describe-image", taskId: "describe-image", label: "Describe Image", type: "describe-image", part: "speaking", blurb: "The 31% task. Headline, evidence, comparison, close in 40 seconds." },
  { section: "speaking", slug: "retell-lecture", taskId: "retell-lecture", label: "Retell Lecture", type: "retell-lecture", part: "speaking", blurb: "Main claim plus two supports in 40 seconds — not a transcript." },
  { section: "speaking", slug: "answer-short", taskId: "answer-short", label: "Answer Short Question", type: "answer-short", part: "speaking", blurb: "Instant, single-word accuracy. Never leave three seconds of silence." },
  { section: "speaking", slug: "summarize-group-discussion", taskId: "summarize-group-discussion", label: "Summarize Group Discussion", type: "summarize-group-discussion", part: "speaking", blurb: "Three speakers, three positions, one relationship map." },
  { section: "speaking", slug: "respond-to-situation", taskId: "respond-to-situation", label: "Respond to a Situation", type: "respond-to-situation", part: "speaking", blurb: "Solve the stated problem in character, with two concrete details." },

  // ── Writing ───────────────────────────────────────────────────────────
  { section: "writing", slug: "summarize-written-text", taskId: "summarize-written-text", label: "Summarize Written Text", type: "summarize-written-text", part: "writing", blurb: "One sentence, 5–75 words, exact grammar. Two items, ten minutes each." },
  { section: "writing", slug: "write-essay", taskId: "write-essay", label: "Write Essay", type: "write-essay", part: "writing", blurb: "200–300 words in 20 minutes: position, two developed reasons, close." },
  { section: "writing", slug: "write-from-dictation", taskId: "write-from-dictation", label: "Write From Dictation", type: "write-from-dictation", part: "listening", blurb: "23% of Writing. One point per word; spelling and endings are everything." },
  { section: "writing", slug: "summarize-spoken-text", taskId: "summarize-spoken-text", label: "Summarize Spoken Text", type: "summarize-spoken-text", part: "listening", blurb: "50–70 words, full form, ten minutes. Compress the argument, don't copy." },

  // ── Reading ───────────────────────────────────────────────────────────
  { section: "reading", slug: "fib-dropdown", taskId: "fib-dropdown", label: "Fill in the Blanks (Dropdown)", type: "fib-dropdown", part: "reading", blurb: "Collocation, grammar and context beat reading speed. 25% of Reading." },
  { section: "reading", slug: "fib-drag-drop", taskId: "fib-drag-drop", label: "Fill in the Blanks (Drag & Drop)", type: "fib-drag-drop", part: "reading", blurb: "Bank words are single-use. Find the fixed pairs before the rest." },
  { section: "reading", slug: "swt-reading", taskId: "swt-reading", label: "Summarize Written Text", type: "summarize-written-text", part: "writing", blurb: "The 23% bridge from Writing into Reading: one exact sentence." },
  { section: "reading", slug: "reorder-paragraph", taskId: "reorder-paragraph", label: "Reorder Paragraph", type: "reorder-paragraph", part: "reading", blurb: "Score adjacent pairs: lock the opener and find pronoun and linker chains." },
  { section: "reading", slug: "mcq-multiple", taskId: "mcq-multiple", label: "Multiple Choice (Multiple Answers)", type: "mcq-multiple", part: "reading", blurb: "Select every supported answer — wrong picks cost marks. Timebox hard." },
  { section: "reading", slug: "mcq-single", taskId: "mcq-single", label: "Multiple Choice (Single Answer)", type: "mcq-single", part: "reading", blurb: "3% of Reading. Identify the question focus, then eliminate." },

  // ── Listening ─────────────────────────────────────────────────────────
  { section: "listening", slug: "summarize-spoken-text", taskId: "summarize-spoken-text", label: "Summarize Spoken Text", type: "summarize-spoken-text", part: "listening", blurb: "Own 10-minute timer. 50–70 words, main claim + supports, full form." },
  { section: "listening", slug: "mcq-multiple", taskId: "mcq-multiple", label: "Multiple Choice (Multiple Answers)", type: "mcq-multiple", part: "listening", blurb: "Take MAP notes; select only what the speaker directly supports." },
  { section: "listening", slug: "fib-type-in", taskId: "fib-type-in", label: "Fill in the Blanks (Type In)", type: "fib-type-in", part: "listening", blurb: "Write gap words on the noteboard, then confirm grammar and spelling." },
  { section: "listening", slug: "highlight-correct-summary", taskId: "highlight-correct-summary", label: "Highlight Correct Summary", type: "highlight-correct-summary", part: "listening", blurb: "Pick the complete, faithful gist — not the word-matched trap." },
  { section: "listening", slug: "mcq-single", taskId: "mcq-single", label: "Multiple Choice (Single Answer)", type: "mcq-single", part: "listening", blurb: "Identify the focus in 5 seconds, then listen for signposts." },
  { section: "listening", slug: "select-missing-word", taskId: "select-missing-word", label: "Select Missing Word", type: "select-missing-word", part: "listening", blurb: "Predict the missing idea before the options; listen hardest at the end." },
  { section: "listening", slug: "highlight-incorrect-words", taskId: "highlight-incorrect-words", label: "Highlight Incorrect Words", type: "highlight-incorrect-words", part: "listening", blurb: "Click only real mismatches; every wrong click subtracts a point." },
  { section: "listening", slug: "write-from-dictation", taskId: "write-from-dictation", label: "Write From Dictation", type: "write-from-dictation", part: "listening", blurb: "Reserve the final minutes. Type every remembered word in order." },
];

export const CATEGORY_KEY = (section, slug) => `${section}/${slug}`;
export const DRILL_ITEMS_PER_CATEGORY = 50;
export const QUIZ_QUESTIONS_PER_CATEGORY = 50;

export const CATEGORIES_BY_SECTION = DRILL_SECTIONS.reduce((acc, s) => {
  acc[s.id] = DRILL_CATEGORIES.filter((c) => c.section === s.id);
  return acc;
}, {});

export function findCategory(section, slug) {
  return DRILL_CATEGORIES.find((c) => c.section === section && c.slug === slug) ?? null;
}

/** All items across the 5 sets that belong to a category. */
export function categoryItems(sets, category) {
  const out = [];
  for (const set of sets) {
    const part = set?.sections?.[category.part] ?? [];
    for (const item of part) {
      if (item.type === category.type) out.push({ ...item, setId: set.id, setNumber: set.number });
    }
  }
  return out;
}

/** Five practice items, one from each set where possible. */
export function pickDrillItems(sets, category, offset = 0) {
  const picks = [];
  const pools = sets.map((set) =>
    (set?.sections?.[category.part] ?? []).filter((item) => item.type === category.type)
  );
  const max = Math.max(0, ...pools.map((p) => p.length));
  for (let i = 0; i < Math.min(5, max); i++) {
    pools.forEach((pool, s) => {
      if (!pool.length) return;
      const item = pool[(i + offset) % pool.length];
      picks.push({ ...item, setId: sets[s].id, setNumber: sets[s].number });
    });
  }
  // One item per set keeps practice exam-like, then top up if a set is short.
  const perSet = [];
  pools.forEach((pool, s) => {
    if (!pool.length) return;
    perSet.push({ ...pool[offset % pool.length], setId: sets[s].id, setNumber: sets[s].number });
  });
  if (perSet.length >= 5) return perSet.slice(0, 5);
  return picks.slice(0, 5);
}

export const CATEGORY_TOTALS = {
  speaking: 8,
  writing: 4,
  reading: 6,
  listening: 8,
};
