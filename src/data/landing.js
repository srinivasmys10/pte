export const TARGETS = {
  listening: 69,
  reading: 70,
  writing: 85,
  speaking: 88,
};

export const SECTION_ORDER = ["speaking", "writing", "reading", "listening"];

export const SECTION_META = {
  speaking: {
    id: "speaking",
    number: "01",
    name: "Speaking",
    target: 88,
    route: "/speaking",
    tagline: "Sound clear. Score higher.",
    short:
      "Fluency is the gate, content is the ticket. Three tasks carry half the marks.",
    topTask: "Describe Image",
    topWeight: "31%",
    topLine: "of your Speaking score",
  },
  writing: {
    id: "writing",
    number: "02",
    name: "Writing",
    target: 85,
    route: "/writing",
    tagline: "Four tasks. One hundred percent.",
    short:
      "Essay, SWT, WFD and SST decide your entire Writing score. Structure beats poetry.",
    topTask: "Write Essay",
    topWeight: "31%",
    topLine: "of your Writing score",
  },
  reading: {
    id: "reading",
    number: "03",
    name: "Reading",
    target: 70,
    route: "/reading",
    tagline: "Read less. Find more.",
    short:
      "Two fill-in-the-blanks tasks plus your one-sentence summary make up 68% of Reading.",
    topTask: "Fill in the Blanks (Dropdown)",
    topWeight: "25%",
    topLine: "of your Reading score",
  },
  listening: {
    id: "listening",
    number: "04",
    name: "Listening",
    target: 69,
    route: "/listening",
    tagline: "Half of Listening happens while you speak.",
    short:
      "Speaking tasks contribute 50% of your Listening score. WFD, SST and FIB add the rest.",
    topTask: "Summarize Group Discussion",
    topWeight: "20%",
    topLine: "of your Listening score",
  },
};

// Indicative question-type weighting from Pearson's "PTE Academic Scoring
// Information for Teachers and Partners" (Table 1). Percentages are rounded
// and are guides for prioritisation, not a score calculator.
export const SECTION_WEIGHTS = {
  speaking: [
    { name: "Describe Image", value: 31 },
    { name: "Summarize Group Discussion", value: 19 },
    { name: "Repeat Sentence", value: 16 },
    { name: "Retell Lecture", value: 13 },
    { name: "Respond to a Situation", value: 13 },
    { name: "Read Aloud", value: 9 },
    { name: "Answer Short Question", value: 4 },
  ],
  writing: [
    { name: "Write Essay", value: 31 },
    { name: "Summarize Written Text", value: 28 },
    { name: "Write from Dictation", value: 23 },
    { name: "Summarize Spoken Text", value: 18 },
  ],
  reading: [
    { name: "Fill in the Blanks (Dropdown)", value: 25 },
    { name: "Summarize Written Text", value: 23 },
    { name: "Fill in the Blanks (Drag & Drop)", value: 20 },
    { name: "Highlight Incorrect Words", value: 13 },
    { name: "Reorder Paragraph", value: 9 },
    { name: "Multiple Choice (Multiple)", value: 5 },
    { name: "Highlight Correct Summary", value: 3 },
    { name: "Multiple Choice (Single)", value: 3 },
  ],
  listening: [
    { name: "Summarize Group Discussion", value: 20 },
    { name: "Repeat Sentence", value: 17 },
    { name: "Retell Lecture", value: 13 },
    { name: "Write from Dictation", value: 13 },
    { name: "Summarize Spoken Text", value: 10 },
    { name: "Fill in the Blanks (Type In)", value: 8 },
    { name: "Highlight Incorrect Words", value: 8 },
    { name: "Answer Short Question", value: 4 },
    { name: "Multiple Choice (Multiple)", value: 3 },
    { name: "Highlight Correct Summary", value: 2 },
    { name: "Multiple Choice (Single)", value: 2 },
    { name: "Select Missing Word", value: 1 },
  ],
};

export const WEIGHT_TAKEAWAYS = {
  speaking: {
    headline: "Five tasks = 92% of Speaking.",
    body: "Describe Image, Summarize Group Discussion, Repeat Sentence, Retell Lecture and Respond to a Situation are where an 88 is won. Read Aloud and Answer Short Question are useful, but they are not the hill to die on.",
    stat: "92%",
    statLabel: "of Speaking comes from 5 tasks",
  },
  writing: {
    headline: "Your Writing score is a listening test too.",
    body: "Only two tasks are in the Writing section. Write from Dictation (23%) and Summarize Spoken Text (18%) are scored in Listening—and together they are 41% of Writing. Skip WFD and 85 becomes almost impossible.",
    stat: "41%",
    statLabel: "of Writing is scored in Listening",
  },
  reading: {
    headline: "Vocabulary beats reading speed.",
    body: "Both fill-in-the-blanks tasks reward collocations, grammar and context—not how fast you read. Add Summarize Written Text and Highlight Incorrect Words and you have covered 81% of Reading.",
    stat: "81%",
    statLabel: "of Reading comes from 4 tasks",
  },
  listening: {
    headline: "Half of Listening is spoken.",
    body: "Summarize Group Discussion (20%), Repeat Sentence (17%) and Retell Lecture (13%) are Speaking tasks that also score Listening. Add Write from Dictation and you have 63% of Listening before a single multiple-choice question.",
    stat: "50%",
    statLabel: "of Listening is scored while you speak",
  },
};

export const EXAM_FACTS = [
  { value: "2h 15m", label: "maximum test length" },
  { value: "65–75", label: "questions per test" },
  { value: "22", label: "scored task types" },
  { value: "3", label: "parts, one sitting" },
];

export const PART_WINDOWS = [
  {
    part: "Part 1",
    name: "Speaking & Writing",
    time: "76–84 min",
    types: "9 question types",
    detail: "7 speaking + 2 writing tasks",
    sections: ["speaking", "writing"],
  },
  {
    part: "Part 2",
    name: "Reading",
    time: "23–30 min",
    types: "5 question types",
    detail: "Mostly partial credit",
    sections: ["reading"],
  },
  {
    part: "Part 3",
    name: "Listening",
    time: "31–39 min",
    types: "8 question types",
    detail: "Audio plays once; notes allowed",
    sections: ["listening"],
  },
];

export const CROSSOVER_TASKS = [
  {
    task: "Repeat Sentence",
    scores: ["Speaking", "Listening"],
    split: "16% S · 17% L",
    note: "A strong sentence repeats cleanly into both scores.",
  },
  {
    task: "Summarize Group Discussion",
    scores: ["Speaking", "Listening"],
    split: "19% S · 20% L",
    note: "The single biggest Listening weight is a speaking task.",
  },
  {
    task: "Retell Lecture",
    scores: ["Speaking", "Listening"],
    split: "13% S · 13% L",
    note: "Notes, then a smooth 40-second retell.",
  },
  {
    task: "Summarize Written Text",
    scores: ["Reading", "Writing"],
    split: "23% R · 28% W",
    note: "One sentence that decides over a quarter of Writing.",
  },
  {
    task: "Write from Dictation",
    scores: ["Listening", "Writing"],
    split: "13% L · 23% W",
    note: "Four sentences. Nearly a quarter of Writing.",
  },
  {
    task: "Summarize Spoken Text",
    scores: ["Listening", "Writing"],
    split: "10% L · 18% W",
    note: "A listening task worth more to Writing than FIB Type In.",
  },
  {
    task: "Highlight Incorrect Words",
    scores: ["Listening", "Reading"],
    split: "8% L · 13% R",
    note: "The only high-weight listening task that feeds Reading.",
  },
  {
    task: "Highlight Correct Summary",
    scores: ["Listening", "Reading"],
    split: "2% L · 3% R",
    note: "Low weight—do not let it steal your clock.",
  },
];

export const PHASES = [
  {
    days: "Days 1–3",
    title: "Diagnose & build",
    body: "Baseline mock, then install the core methods for the five tasks that dominate Speaking and the four that decide Writing.",
  },
  {
    days: "Days 4–7",
    title: "Drill the heavy hitters",
    body: "Short, timed circuits on DI, SGD, RS, WFD, SWT, SST and the two Reading FIBs. Second full mock on Day 6.",
  },
  {
    days: "Days 8–10",
    title: "Simulate & sharpen",
    body: "Two more full simulations, weak-spot surgery, then a deliberate taper. No new material after Day 9.",
  },
];

export const NEXT_HOUR = [
  {
    n: "01",
    title: "Set your exam date",
    body: "It anchors the 10-day plan and the countdown on this site.",
    cta: { label: "Open planner", to: "/plan" },
  },
  {
    n: "02",
    title: "Take a full baseline",
    body: "Official Scored Practice Test if you have one, or any full timed mock. You need a real starting point.",
    cta: { label: "See Day 1", to: "/plan#day-1" },
  },
  {
    n: "03",
    title: "Learn the Describe Image frame",
    body: "It is the single highest-weighted Speaking task at 31%. One flexible frame beats 100 random sentences.",
    cta: { label: "Speaking playbook", to: "/speaking#toolkit" },
  },
  {
    n: "04",
    title: "Write 15 sentences from dictation",
    body: "WFD is 23% of Writing and 13% of Listening. Spelling counts on every single word.",
    cta: { label: "Listening playbook", to: "/listening#tasks" },
  },
];

export const TRUTHS = [
  {
    title: "The Overall score is not an average.",
    body: "Pearson calculates Overall, Listening, Reading, Speaking and Writing independently. Hitting all four targets is what matters for Superior English—there is no overall cut-off in the Home Affairs table.",
  },
  {
    title: "Partial credit is everywhere—except where it isn't.",
    body: "FIB, Reorder, WFD, SST and SWT award partial credit. MCQ-Multiple and Highlight Incorrect Words subtract for wrong picks. Never guess all options.",
  },
  {
    title: "Memorised answers are scored zero.",
    body: "Pearson's rubric explicitly zero-scores Content for responses that rely on significant pre-prepared or memorised material. Templates are skeletons: add the specific content of the prompt.",
  },
  {
    title: "Form is a gatekeeper.",
    body: "An essay under 120 words or a summary with the wrong form can score zero for everything. Word count and one-sentence rules come before clever vocabulary.",
  },
];

export const SOURCES = [
  {
    label: "Pearson — PTE Academic Test Taker Score Guide (2026)",
    url: "https://www.pearsonpte.com/content/dam/ELL/pte/pearsonpte/pdfs/pte-academic-pdfs/PTE-Academic-Test-Taker-Score-Guide.pdf",
    note: "Task counts, rubrics, timings and scoring criteria. The primary source for every task card on this site.",
  },
  {
    label: "Pearson — PTE Academic Scoring Information for Teachers and Partners",
    url: "https://downloads.ctfassets.net/yqwtwibiobs4/UK8K7chHjNJhW9paYHxBd/8e89376c8a2a1d2efee4e3c0ec8200ee/pte-scoring-info-for-partners-report.pdf",
    note: "Indicative task weightings (Table 1), integrated scoring and common scoring myths.",
  },
  {
    label: "Pearson — PTE Academic test format",
    url: "https://pearsonpte.com/pte-academic/test-format/",
    note: "Official section structure, task instructions and test tips.",
  },
  {
    label: "Pearson — Speaking & Writing test format",
    url: "https://pearsonpte.com/pte-academic/test-format/speaking-writing/",
    note: "Part 1 task walkthroughs, timing and official tips.",
  },
  {
    label: "Pearson — Reading test format",
    url: "https://pearsonpte.com/pte-academic/test-format/reading/",
    note: "Part 2 task walkthroughs and official tips.",
  },
  {
    label: "Pearson — Listening test format",
    url: "https://pearsonpte.com/pte-academic/test-format/listening/",
    note: "Part 3 task walkthroughs and official tips.",
  },
  {
    label: "Australian Government — Department of Home Affairs: Superior English",
    url: "https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language/superior-english",
    note: "Superior English thresholds for PTE Academic tests taken on or after 7 August 2025: L69 · R70 · W85 · S88.",
  },
];
