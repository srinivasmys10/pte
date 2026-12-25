# Mock Exam Set — Authoring Schema (v1)

You are authoring **one full mock set** for the Superior Sprint PTE Academic site.
Everything is original exam-style content. Do not copy Pearson, prep-company or
textbook material. Do not use real living people's names for researchers or
speakers.

**Your only output file:** `src/data/mocks/set<N>.js` (default export).
Do not edit any other file. Do not create audio files — the audio pipeline reads
your `audio` script arrays later.

## Set envelope

```js
// src/data/mocks/set1.js
const set1 = {
  id: "set1",
  number: 1,
  title: "Baseline",          // must match manifest.js
  difficulty: "Foundation",   // must match manifest.js
  blurb: "<one sentence>",    // must match manifest.js blurb
  sections: {
    speaking: [ /* 33 items, in exam order */ ],
    writing:  [ /* 3 items,  in exam order */ ],
    reading:  [ /* 13 items, in exam order */ ],
    listening:[ /* 18 items, in exam order */ ],
  },
};
export default set1;
```

Manifest titles/difficulty/blurb:

| Set | id | title | difficulty | blurb |
|---|---|---|---|---|
| 1 | `set1` | Baseline | Foundation | A full exam-shaped diagnostic. Sit it cold to see where the 10 days should go. |
| 2 | `set2` | Campus & City | Standard | University and urban-life topics across all four sections. Slightly denser passages. |
| 3 | `set3` | Science & Health | Standard+ | Research, medicine and environment lectures with tighter distractors. |
| 4 | `set4` | Economy & Work | Advanced | Policy, business and labour topics. Longer listening stems, subtler traps. |
| 5 | `set5` | Exam Week | Exam-hard | The dress rehearsal. Hardest vocabulary and the least forgiving distractors. |

## Exact item counts and ORDER (enforced by validator)

### `sections.speaking` — 33 items, in this order
`personal-intro` ×1 → `read-aloud` ×6 → `repeat-sentence` ×10 →
`describe-image` ×5 → `retell-lecture` ×2 → `answer-short` ×5 →
`summarize-group-discussion` ×2 → `respond-to-situation` ×2

### `sections.writing` — 3 items
`summarize-written-text` ×2 → `write-essay` ×1

### `sections.reading` — 13 items
`fib-dropdown` ×5 → `mcq-multiple` ×1 → `reorder-paragraph` ×2 →
`fib-drag-drop` ×4 → `mcq-single` ×1

### `sections.listening` — 18 items
`summarize-spoken-text` ×2 → `mcq-multiple` ×2 → `fib-type-in` ×2 →
`highlight-correct-summary` ×2 → `mcq-single` ×1 → `select-missing-word` ×1 →
`highlight-incorrect-words` ×2 → `write-from-dictation` ×6

Total **67 items** per set. Every item's `id` must be unique and start with
`m<N>-`. Use these ID patterns:

| Type | IDs |
|---|---|
| personal-intro | `m1-intro` |
| read-aloud | `m1-ra-1` … `m1-ra-6` |
| repeat-sentence | `m1-rs-1` … `m1-rs-10` |
| describe-image | `m1-di-1` … `m1-di-5` |
| retell-lecture | `m1-rl-1`, `m1-rl-2` |
| answer-short | `m1-asq-1` … `m1-asq-5` |
| summarize-group-discussion | `m1-sgd-1`, `m1-sgd-2` |
| respond-to-situation | `m1-rts-1`, `m1-rts-2` |
| summarize-written-text | `m1-swt-1`, `m1-swt-2` |
| write-essay | `m1-essay` |
| fib-dropdown | `m1-fibd-1` … `m1-fibd-5` |
| mcq-multiple (reading) | `m1-mcqm-r-1` |
| reorder-paragraph | `m1-reorder-1`, `m1-reorder-2` |
| fib-drag-drop | `m1-fibdd-1` … `m1-fibdd-4` |
| mcq-single (reading) | `m1-mcqs-r-1` |
| summarize-spoken-text | `m1-sst-1`, `m1-sst-2` |
| mcq-multiple (listening) | `m1-mcqm-l-1`, `m1-mcqm-l-2` |
| fib-type-in | `m1-fibl-1`, `m1-fibl-2` |
| highlight-correct-summary | `m1-hcs-1`, `m1-hcs-2` |
| mcq-single (listening) | `m1-mcqs-l-1` |
| select-missing-word | `m1-smw` |
| highlight-incorrect-words | `m1-hiw-1`, `m1-hiw-2` |
| write-from-dictation | `m1-wfd-1` … `m1-wfd-6` |

## Audio scripts: the `audio` field

Every aural item has `audio: [ { voice, text }, … ]`. The build script renders
these with macOS `say` — you supply **only the script**, never an mp3 path.

- `voice` must be one of the three UK/Australian/US accents: `"Daniel"`
  (UK male), `"Karen"` (AU female), `"Samantha"` (US female).
- Single-clip items use one array entry. Vary voices across items and sets;
  keep the three accents balanced across each set's audio clips.
- Group discussions (`summarize-group-discussion`) must have **6–12 turns** with
  exactly **three distinct `speaker` names**, each turn `{ speaker, voice, text }`,
  using at least two different voices (ideally three, one per speaker).
- Scripts should sound like spoken academic English (contractions and natural
  signposting are welcome for lectures/discussions). Numbers and symbols must be
  written as they should be spoken (e.g. "fifteen percent", not "15%").
- No stage directions, no speaker labels inside `text`, no markdown.

## Item shapes (strict — validator enforces these)

All items have `id`, `type`, plus the fields below. `explanation` must be a
concise, *correct* rationale (1–3 sentences) wherever listed as required.

### `personal-intro` (1)
```js
{ id: "m1-intro", type: "personal-intro", prompt: "Introduce yourself. Talk about your background, your studies or work, and why you are taking PTE Academic." }
```

### `read-aloud` (6)
```js
{ id: "m1-ra-1", type: "read-aloud", text: "<45–68 word plain prose passage>" }
```
Academic prose, 2–4 sentences, natural to read aloud.

### `repeat-sentence` (10)
```js
{ id: "m1-rs-1", type: "repeat-sentence", audio: [{ voice: "Samantha", text: "<8–16 word academic sentence>" }] }
```

### `describe-image` (5)
```js
{ id: "m1-di-1", type: "describe-image", visual: { /* see visual schema */ } }
```
Use a mix across the 5 items: at least one each of `bar`, `line`, `pie`;
remaining two from `table`, `process`, `bar`, `line`, `pie`. Make each visual
information-rich (clear headline, 4–8 data points, a trend or comparison).

Visual schemas:
```js
// bar | line | pie
{ kind: "bar", title: "…", caption: "optional one-line source/context",
  unit: "%", labels: ["2019","2020","2021","2022","2023"],
  series: [{ name: "Public transport", values: [42, 46, 51, 55, 61] }] }
  // pie: exactly 1 series; bar/line: 1–2 series; values length === labels length

{ kind: "table", title: "…", caption: "optional",
  columns: ["Region", "2024", "2030 (projected)"],
  rows: [["North", "18%", "24%"], ["South", "31%", "27%"], ["East", "29%", "33%"]] }

{ kind: "process", title: "…", caption: "optional",
  steps: ["Collection", "Sorting", "Processing", "Manufacturing", "Resale"] }
```

### `retell-lecture` (2)
```js
{ id: "m1-rl-1", type: "retell-lecture", topic: "…",
  audio: [{ voice: "Daniel", text: "<110–190 word lecture script, 45–75 s>" }] }
```
One clear main claim + 2–3 supporting points with examples.

### `answer-short` (5)
```js
{ id: "m1-asq-1", type: "answer-short",
  audio: [{ voice: "Karen", text: "<short question, 5–30 words>" }],
  answer: "<model answer, a word or short phrase>",
  explanation: "<why this is the answer>" }
```

### `summarize-group-discussion` (2)
```js
{ id: "m1-sgd-1", type: "summarize-group-discussion", topic: "…",
  audio: [
    { speaker: "Dr. Lena Ortiz", voice: "Samantha", text: "…" },
    { speaker: "Tom Becker", voice: "Daniel", text: "…" },
    { speaker: "Dr. Lena Ortiz", voice: "Samantha", text: "…" },
    { speaker: "Priya Nair", voice: "Karen", text: "…" },
    /* 6–12 turns total, 200–320 words total, 3 speakers */
  ] }
```
Three distinct positions/contributions and at least one point of agreement or
disagreement.

### `respond-to-situation` (2)
```js
{ id: "m1-rts-1", type: "respond-to-situation",
  situation: "<18–60 word situation shown on screen>",
  audio: [{ voice: "Samantha", text: "<the SAME text, word-for-word>" }] }
```

### `summarize-written-text` (2)
```js
{ id: "m1-swt-1", type: "summarize-written-text",
  sourceTitle: "…", text: "<180–280 word academic passage>" }
```
The passage must have one clear central claim that can be summarised in a
single sentence. Two different topics per set.

### `write-essay` (1)
```js
{ id: "m1-essay", type: "write-essay",
  prompt: "Write a 200–300 word essay on the following topic: <8–45 word argumentative prompt>" }
```

### `fib-dropdown` (5)
```js
{ id: "m1-fibd-1", type: "fib-dropdown",
  text: "<90–170 word passage with placeholders [1] … [5] or [6]>",
  blanks: [
    { options: ["wordA", "wordB", "wordC", "wordD"], answer: 0 }, /* 0-based index */
    /* one entry per placeholder, 5–6 blanks total */
  ] }
```
Options for a blank must all fit grammatically where possible, with only one
best fit by meaning/collocation. Test collocations, linking words, verb forms
and vocabulary — not trivia.

### `fib-drag-drop` (4)
```js
{ id: "m1-fibdd-1", type: "fib-drag-drop",
  text: "<80–170 word passage with placeholders [1] … [5–7]>",
  bank: ["word1", "word2", "…", "distractor1", "distractor2"],   // unique words; 2–4 distractors
  answers: ["word1", "…"]   // one correct bank word per blank, in blank order, all distinct
}
```
Every answer must be in `bank`. Bank length = blanks + 2–4. Duplicate words are
not allowed.

### `reorder-paragraph` (2)
```js
{ id: "m1-reorder-1", type: "reorder-paragraph",
  paragraphs: ["<correct first>", "<correct second>", "<correct third>", "<correct fourth>"],
  explanation: "<why this order is the only coherent sequence>" }
```
4–5 paragraphs (12–38 words each) in the CORRECT order. The UI shuffles them.
Include clear pronoun/linker chains and a topic sentence + conclusion.

### `mcq-multiple` — reading (1) and listening (2)
```js
// Reading (no audio, with text)
{ id: "m1-mcqm-r-1", type: "mcq-multiple",
  text: "<100–190 word academic passage>",
  prompt: "<question>",
  options: ["A…", "B…", "C…", "D…", "E…"],   // exactly 5
  answers: [0, 3],                            // 2–3 distinct correct indices
  explanation: "…" }

// Listening (audio, no text)
{ id: "m1-mcqm-l-1", type: "mcq-multiple",
  audio: [{ voice: "Daniel", text: "<80–150 word recording>" }],
  prompt: "<question>",
  options: ["…", "…", "…", "…", "…"],         // exactly 5
  answers: [1, 4],                            // 2–3 distinct correct indices
  explanation: "…" }
```
Wrong options should be tempting but unsupported. No "all/none of the above".

### `mcq-single` — reading (1) and listening (1)
```js
// Reading
{ id: "m1-mcqs-r-1", type: "mcq-single",
  text: "<80–170 word passage>", prompt: "<question>",
  options: ["…", "…", "…", "…"],  // exactly 4
  answer: 2, explanation: "…" }

// Listening
{ id: "m1-mcqs-l-1", type: "mcq-single",
  audio: [{ voice: "Karen", text: "<65–135 word recording>" }],
  prompt: "<question>",
  options: ["…", "…", "…", "…"],  // exactly 4
  answer: 1, explanation: "…" }
```

### `summarize-spoken-text` (2)
```js
{ id: "m1-sst-1", type: "summarize-spoken-text", topic: "…",
  audio: [{ voice: "Daniel", text: "<120–175 word lecture, 50–70 s>" }] }
```
Candidates write a 50–70 word summary. Include a clear main claim + 2–3
supporting details.

### `fib-type-in` (2)
```js
{ id: "m1-fibl-1", type: "fib-type-in",
  text: "<55–130 word text with [1] and [2] (or [3]) placeholders>",
  audio: [{ voice: "Karen", text: "<80–160 word recording containing those exact words>" }],
  answers: ["word1", "word2"],       // 2–3 words, in blank order; must appear verbatim in the audio script
  explanation: "optional" }
```

### `highlight-correct-summary` (2)
```js
{ id: "m1-hcs-1", type: "highlight-correct-summary",
  audio: [{ voice: "Samantha", text: "<90–165 word recording>" }],
  options: ["<summary 1>", "<summary 2>", "<summary 3>", "<summary 4>"], // 4 or 5 options, 18–48 words each
  answer: 2, explanation: "…" }
```
Distractors: accurate detail but wrong gist, too broad, distorted/reversed
claim, or word-matching trap.

### `select-missing-word` (1)
```js
{ id: "m1-smw", type: "select-missing-word",
  audio: [{ voice: "Samantha", text: "<75–140 word recording that stops just before the final word/phrase>" }],
  options: ["…", "…", "…", "…"],    // 4 options; includes the missing word/phrase
  answer: 0, explanation: "…" }
```
The audio script must NOT contain the missing word/phrase at the end (the
recording ends immediately before it). The correct option completes the final
sentence naturally.

### `highlight-incorrect-words` (2)
```js
{ id: "m1-hiw-1", type: "highlight-incorrect-words",
  audio: [{ voice: "Daniel", text: "<correct 45–95 word passage>" }],
  words: ["The", "study", "found", "that", "…"],  // displayed tokens, 40–95, aligned 1:1 with audio words
  wrong: [4, 17, 33],                              // 3–5 indices of tokens that are WRONG on screen
  explanation: "…" }
```
Rules the validator checks:
- `audio[0].text` split on whitespace must have the **same token count** as `words`.
- At every index NOT in `wrong`, the token must match the audio word (ignoring
  case and leading/trailing punctuation).
- At every index IN `wrong`, the displayed token must differ from the audio word
  (e.g. audio "declined", screen "increased"; keep punctuation so tokens align).
- `wrong` has 3–5 unique indices.

### `write-from-dictation` (6)
```js
{ id: "m1-wfd-1", type: "write-from-dictation",
  text: "<8–16 word sentence>",
  audio: [{ voice: "Samantha", text: "<the SAME sentence, word-for-word>" }] }
```
Natural academic sentence, 8–16 words, no proper names that are ambiguous to
spell.

## Quality bar (checked by the lead agent)

- **Exam-realistic difficulty** for the set: Set 1 accessible, Set 5 hardest.
- **Variety:** no topic repeats within a section of a set; rotate disciplines
  (environment, cities, education, health, science, history, economics, work,
  technology, culture). Across the set, cover at least 8 distinct academic
  areas.
- **Plausible distractors:** options similar in length/style; do not make the
  longest option the answer; vary correct-answer positions across the set.
- **Factually correct keys:** for every objective item, the key must be
  defensible from the text/audio alone. Re-read each explanation.
- **Clean English:** consistent spelling convention (British/Australian or
  American per item — pick one and stay consistent), no typos, no unfinished
  text.
- **Word counts matter** — they mirror PTE task limits and are enforced.

## Validate before you finish

```bash
node scripts/validate-content.mjs --set <N>
```
Fix every error until it prints `All checked mock content is valid.` Then report
back: file path, item count, topic list, validator output.
