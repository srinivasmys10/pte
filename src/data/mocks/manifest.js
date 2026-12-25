/**
 * Static metadata for the Mock Exam Lab. Full set content lives in
 * `set1.js` … `set5.js` and is loaded lazily so the main bundle stays small.
 */
export const MOCK_META = [
  {
    id: "set1",
    number: 1,
    title: "Baseline",
    difficulty: "Foundation",
    blurb: "A full exam-shaped diagnostic. Sit it cold to see where the 10 days should go.",
    focus: "Diagnostic · establish your section baseline",
  },
  {
    id: "set2",
    number: 2,
    title: "Campus & City",
    difficulty: "Standard",
    blurb: "University and urban-life topics across all four sections. Slightly denser passages.",
    focus: "Build · university and city themes",
  },
  {
    id: "set3",
    number: 3,
    title: "Science & Health",
    difficulty: "Standard+",
    blurb: "Research, medicine and environment lectures with tighter distractors.",
    focus: "Sharpen · science and health vocabulary",
  },
  {
    id: "set4",
    number: 4,
    title: "Economy & Work",
    difficulty: "Advanced",
    blurb: "Policy, business and labour topics. Longer listening stems, subtler traps.",
    focus: "Pressure-test · longer audio and inference",
  },
  {
    id: "set5",
    title: "Exam Week",
    number: 5,
    difficulty: "Exam-hard",
    blurb: "The dress rehearsal. Hardest vocabulary and the least forgiving distractors.",
    focus: "Dress rehearsal · exam-week difficulty",
  },
];

export const MOCK_PARTS = [
  {
    id: "part1",
    label: "Part 1 · Speaking & Writing",
    short: "Speaking & Writing",
    minutes: 78,
    sections: ["speaking", "writing"],
  },
  {
    id: "part2",
    label: "Part 2 · Reading",
    short: "Reading",
    minutes: 24,
    sections: ["reading"],
  },
  {
    id: "part3",
    label: "Part 3 · Listening",
    short: "Listening",
    minutes: 32,
    sections: ["listening"],
  },
];

export const SECTION_TARGETS = {
  speaking: 88,
  writing: 85,
  reading: 70,
  listening: 69,
};

export const MOCK_TOTAL_MINUTES = MOCK_PARTS.reduce((n, p) => n + p.minutes, 0);

/** Expected item mix per mock set — used by the runner, dashboard and validator. */
export const SET_BLUEPRINT = {
  speaking: {
    "personal-intro": 1,
    "read-aloud": 6,
    "repeat-sentence": 10,
    "describe-image": 5,
    "retell-lecture": 2,
    "answer-short": 5,
    "summarize-group-discussion": 2,
    "respond-to-situation": 2,
  },
  writing: {
    "summarize-written-text": 2,
    "write-essay": 1,
  },
  reading: {
    "fib-dropdown": 5,
    "mcq-multiple": 1,
    "reorder-paragraph": 2,
    "fib-drag-drop": 4,
    "mcq-single": 1,
  },
  listening: {
    "summarize-spoken-text": 2,
    "mcq-multiple": 2,
    "fib-type-in": 2,
    "highlight-correct-summary": 2,
    "mcq-single": 1,
    "select-missing-word": 1,
    "highlight-incorrect-words": 2,
    "write-from-dictation": 6,
  },
};

export const ITEM_TIME = {
  "personal-intro": { prep: 25, response: 30 },
  "read-aloud": { prep: 30, response: 40 },
  "repeat-sentence": { prep: 0, response: 15 },
  "describe-image": { prep: 25, response: 40 },
  "retell-lecture": { prep: 10, response: 40 },
  "answer-short": { prep: 0, response: 10 },
  "summarize-group-discussion": { prep: 10, response: 120 },
  "respond-to-situation": { prep: 10, response: 40 },
  "summarize-written-text": { prep: 0, response: 600 },
  "write-essay": { prep: 0, response: 1200 },
  "summarize-spoken-text": { prep: 0, response: 600 },
};

/** Task label + default instruction shown to candidates during a mock. */
export const TASK_INFO = {
  "personal-intro": {
    title: "Personal Introduction",
    instruction: "Introduce yourself. You have 25 seconds to prepare and 30 seconds to record. This item is not scored.",
  },
  "read-aloud": {
    title: "Read Aloud",
    instruction: "Read the passage aloud. You have 30 seconds to prepare and 40 seconds to record.",
  },
  "repeat-sentence": {
    title: "Repeat Sentence",
    instruction: "Listen to the sentence once. When the microphone opens, repeat it exactly. You may not replay the audio.",
  },
  "describe-image": {
    title: "Describe Image",
    instruction: "Describe what the image shows in detail. You have 25 seconds to prepare and 40 seconds to record.",
  },
  "retell-lecture": {
    title: "Retell Lecture",
    instruction: "Listen to the lecture once. You then have 10 seconds to prepare and 40 seconds to retell it in your own words.",
  },
  "answer-short": {
    title: "Answer Short Question",
    instruction: "Listen to the question and answer in a single word or short phrase. You have 10 seconds.",
  },
  "summarize-group-discussion": {
    title: "Summarize Group Discussion",
    instruction: "Listen to the three speakers once. You then have 10 seconds to prepare and 2 minutes to summarize the discussion.",
  },
  "respond-to-situation": {
    title: "Respond to a Situation",
    instruction: "Read and listen to the situation. You then have 10 seconds to prepare and 40 seconds to respond.",
  },
  "summarize-written-text": {
    title: "Summarize Written Text",
    instruction: "Read the passage and write a one-sentence summary of 5–75 words. You have 10 minutes.",
  },
  "write-essay": {
    title: "Write Essay",
    instruction: "Write a 200–300 word essay responding to the prompt. You have 20 minutes.",
  },
  "fib-dropdown": {
    title: "Fill in the Blanks (Dropdown)",
    instruction: "Select the best option for each blank. Reading part time applies.",
  },
  "fib-drag-drop": {
    title: "Fill in the Blanks (Drag & Drop)",
    instruction: "Choose a word from the bank for each blank. Each word is used once. Reading part time applies.",
  },
  "reorder-paragraph": {
    title: "Reorder Paragraph",
    instruction: "Arrange the paragraphs in the most logical order.",
  },
  "mcq-multiple": {
    title: "Multiple Choice (Multiple Answers)",
    instruction: "Select all correct answers. Wrong picks lose marks.",
  },
  "mcq-single": {
    title: "Multiple Choice (Single Answer)",
    instruction: "Select the single best answer.",
  },
  "summarize-spoken-text": {
    title: "Summarize Spoken Text",
    instruction: "Listen to the recording once, then write a 50–70 word summary. You have 10 minutes.",
  },
  "fib-type-in": {
    title: "Fill in the Blanks (Type In)",
    instruction: "Listen and type the missing words. Each recording plays once.",
  },
  "highlight-correct-summary": {
    title: "Highlight Correct Summary",
    instruction: "Listen once and select the paragraph that best summarizes the recording.",
  },
  "select-missing-word": {
    title: "Select Missing Word",
    instruction: "Listen once. The final word or phrase is missing — select the option that completes the recording.",
  },
  "highlight-incorrect-words": {
    title: "Highlight Incorrect Words",
    instruction: "Listen and click each word in the text that does NOT match the recording. Wrong clicks lose marks.",
  },
  "write-from-dictation": {
    title: "Write From Dictation",
    instruction: "Listen once and type the sentence exactly as you hear it.",
  },
};

export function findMockMeta(id) {
  return MOCK_META.find((m) => m.id === id) ?? null;
}
