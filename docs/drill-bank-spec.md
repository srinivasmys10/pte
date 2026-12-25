# Drill Bank Authoring Spec (Practice Items + Rules Quizzes)

This project is expanding every one of the 26 category drills from 5 items to **50 practice items** and from 5 quiz questions to **50 rules-quiz questions**. Everything is original, exam-styled PTE Academic content. Never copy Pearson, prep-company or textbook material. Do not use real living people's names.

## Where files go

### Practice items (50 per category)

Files live under:

```
src/data/drills/bank/<section>/<slug>/NN.js
```

Each file is a plain ES module exporting an array of items, e.g.

```js
const items = [ /* 10 items */ ];
export default items;
```

Split a category into as many files as you like (5–10 items per file is comfortable for long-form tasks), numbered `01.js`, `02.js`, … They are concatenated in filename order. Do NOT edit any shared file — only create the files for your assigned category.

### Rules quiz (50 per category)

Single file:

```
src/data/drills/quizzes/<section>/<slug>.js
```

```js
const questions = [ { q, options, answer, explain }, ... ]; // exactly 50
export default questions;
```

`q` = question text (must be globally unique across all categories),
`options` = exactly 4 non-empty strings,
`answer` = 0-based index 0–3 (vary the position; roughly balanced),
`explain` = one or two accurate sentences (>= 25 chars) explaining the rule.

The first 5 questions of each category already exist in `src/data/drills/quizzes.js` — reuse them (rewrite lightly if you need to avoid a duplicate elsewhere) and add 45 new ones. Questions test task rules, scoring, timing, form/word limits, integrated weightings, and exam-technique traps for THAT exact category. They must be unambiguous with one defensible correct option. Spread answer positions evenly (12–13 each). No "all/none of the above". Do not make the longest option systematically the answer.

## Practice item shape (same shapes as mock sets, strict validator)

Every item needs a unique `id` with the category prefix below. Use the exact type named. All `explanation` text must be accurate. Follow `docs/mock-schema.md` for the full shape of each type. Key rules restated:

- **personal-intro**: `{ id, type, prompt }` — varied realistic exam prompt wording.
- **read-aloud**: `{ id, type, text }` — plain prose, **45–68 words**, 2–4 sentences, academic, easy to read aloud.
- **repeat-sentence**: `{ id, type, audio: [{ voice, text }] }` — one clip, 8–16 words, academic sentence.
- **describe-image**: `{ id, type, visual }` — visual kinds `bar`, `line`, `pie` (4–8 labels, values same length; pie exactly 1 series; bar/line 1–2 series), `table` (3–5 columns, 3–7 rows), `process` (4–7 steps). Title required. Use a mix of all 5 kinds across the 50; information-rich, realistic data. No unit required but helpful. The build script renders the SVG from `visual` using the item id.
- **retell-lecture**: `{ id, type, topic, audio: [{ voice, text }] }` — one clip, **110–190 words**, clear main claim + 2–3 supports.
- **answer-short**: `{ id, type, audio: [{ voice, text }], answer, explanation }` — question 5–30 words, answer a word/short phrase, explanation required.
- **summarize-group-discussion**: `{ id, type, topic, audio: [...] }` — **6–12 turns**, exactly **3 distinct `speaker` names**, each clip `{ speaker, voice, text }`, at least 2 voices (ideally 3), total **200–320 words**, clear positions + agreement/disagreement.
- **respond-to-situation**: `{ id, type, situation, audio: [{ voice, text }] }` — `situation` **18–60 words**; audio text must be the SAME text word-for-word.
- **summarize-written-text** (and **swt-reading**): `{ id, type, sourceTitle, text }` — passage **180–280 words**, plain prose, clear single central claim summarisable in one sentence.
- **write-essay**: `{ id, type, prompt }` — prompt starts `"Write a 200–300 word essay on the following topic: "` and the topic is 8–45 words total (validator counts the entire prompt: keep the full string **8–45 words**; the existing sets use `"Write a 200–300 word essay on: <topic>"` style — check existing set1.js essay prompt and match a total of 8–45 words).
- **fib-dropdown**: `{ id, type, text, blanks }` — text **90–170 words** with `[1]`…`[5]` or `[6]`; `blanks` one per placeholder `{ options: [4 distinct strings], answer: index 0–3 }`. Only one option must fit meaning/collocation; all should be plausible.
- **fib-drag-drop**: `{ id, type, text, bank, answers }` — text **80–170 words** with `[1]`…`[5–7]`; `answers` length 5–7 all distinct and present in `bank`; bank length = answers + 2–4; unique bank words.
- **reorder-paragraph**: `{ id, type, paragraphs, explanation }` — 4–5 paragraphs **in the CORRECT order**, each **12–38 words**, clear opener/linker/pronoun chains.
- **mcq-multiple** (reading): `{ id, type, text, prompt, options, answers, explanation }` — text **100–190 words**, exactly 5 options, `answers` 2–3 distinct correct indices.
- **mcq-multiple** (listening): same fields but NO `text`; instead `audio: [{ voice, text }]` recording **80–150 words**.
- **mcq-single** (reading): `{ id, type, text, prompt, options, answer, explanation }` — text **80–170 words**, exactly 4 options, `answer` index.
- **mcq-single** (listening): same but `audio` **65–135 words**, NO `text`.
- **summarize-spoken-text** (both writing and listening categories): `{ id, type, topic, audio: [{ voice, text }] }` — recording **120–175 words**, main claim + supports.
- **fib-type-in**: `{ id, type, text, audio: [{ voice, text }], answers }` — text **55–130 words** with `[1]`…`[2]` or `[3]`; `answers` 2–3 words each appearing verbatim in the audio script; audio **80–160 words**.
- **highlight-correct-summary**: `{ id, type, audio: [{ voice, text }], options, answer, explanation }` — audio **90–165 words**; 4–5 options, each **18–48 words**; exactly one faithful gist; distractors = true detail/wrong gist, too broad, reversed, word-match trap.
- **select-missing-word**: `{ id, type, audio: [{ voice, text }], options, answer, explanation }` — audio **75–140 words** and must NOT contain the missing final word/phrase; the script stops right before it; 4 options include the missing word/phrase; `answer` index.
- **highlight-incorrect-words**: `{ id, type, audio: [{ voice, text }], words, wrong, explanation }` — audio (correct passage) **45–95 words**; `words` displayed tokens (same count, 40–95); token count of audio split on whitespace MUST equal `words.length`; every non-`wrong` index must match audio token ignoring case/leading-trailing punctuation; each `wrong` index (3–5 unique) must differ from the audio word. Start from a correct passage, copy it to `words`, then replace 3–5 tokens on screen with plausible wrong words (opposites/numbers/forms).
- **write-from-dictation** (both categories): `{ id, type, text, audio: [{ voice, text }] }` — sentence **8–16 words**; audio text identical ignoring punctuation; no hard-to-spell proper names.

Audio `voice` must be one of `"Daniel"` (UK male), `"Karen"` (AU female), `"Samantha"` (US female). Balance the three across each category (roughly one third each). Group discussions use one consistent voice per speaker across turns.

## Category keys, types and ID prefixes

| Category key (section/slug) | `type` | ID prefix | Audio? | Visual? |
|---|---|---|---|---|
| speaking/personal-intro | personal-intro | `d-pi-` | no | no |
| speaking/read-aloud | read-aloud | `d-ra-` | no | no |
| speaking/repeat-sentence | repeat-sentence | `d-rs-` | yes | no |
| speaking/describe-image | describe-image | `d-di-` | no | yes |
| speaking/retell-lecture | retell-lecture | `d-rl-` | yes | no |
| speaking/answer-short | answer-short | `d-asq-` | yes | no |
| speaking/summarize-group-discussion | summarize-group-discussion | `d-sgd-` | yes | no |
| speaking/respond-to-situation | respond-to-situation | `d-rts-` | yes | no |
| writing/summarize-written-text | summarize-written-text | `d-swt-w-` | no | no |
| writing/write-essay | write-essay | `d-essay-` | no | no |
| writing/write-from-dictation | write-from-dictation | `d-wfd-w-` | yes | no |
| writing/summarize-spoken-text | summarize-spoken-text | `d-sst-w-` | yes | no |
| reading/fib-dropdown | fib-dropdown | `d-fibd-` | no | no |
| reading/fib-drag-drop | fib-drag-drop | `d-fibdd-` | no | no |
| reading/swt-reading | summarize-written-text | `d-swt-r-` | no | no |
| reading/reorder-paragraph | reorder-paragraph | `d-ro-` | no | no |
| reading/mcq-multiple | mcq-multiple (reading) | `d-mcqm-r-` | no | no |
| reading/mcq-single | mcq-single (reading) | `d-mcqs-r-` | no | no |
| listening/summarize-spoken-text | summarize-spoken-text | `d-sst-l-` | yes | no |
| listening/mcq-multiple | mcq-multiple (listening) | `d-mcqm-l-` | yes | no |
| listening/fib-type-in | fib-type-in | `d-fibl-` | yes | no |
| listening/highlight-correct-summary | highlight-correct-summary | `d-hcs-` | yes | no |
| listening/mcq-single | mcq-single (listening) | `d-mcqs-l-` | yes | no |
| listening/select-missing-word | select-missing-word | `d-smw-` | yes | no |
| listening/highlight-incorrect-words | highlight-incorrect-words | `d-hiw-` | yes | no |
| listening/write-from-dictation | write-from-dictation | `d-wfd-l-` | yes | no |

Use zero-padded 2-digit sequence suffixes across the whole category: prefix + `01` … prefix + `50` (e.g. `d-ra-01` … `d-ra-50`). IDs must be globally unique. Every category has exactly **50** items.

## Quality bar

- Exam-realistic difficulty and length; vary topics across at least 10 academic/real-world areas (environment, cities, education, health, science, history, economics, work, technology, culture, psychology, media, transport, food, sport).
- Plausible distractors, similar length/style; correct answers distributed across positions (not always the longest or option A).
- Every objective key must be uniquely defensible from the text/audio alone. Re-read each explanation.
- Clean, consistent English (pick UK/Australian or US spelling per item and stay consistent). No typos, placeholders, unfinished text, or markdown.
- No duplicate item content across the bank. No proper names of real living people.
- Numbers/symbols inside audio scripts must be written as spoken ("fifteen percent", not "15%"). Avoid symbols like `%`, `$`, `&` in audio text. `explain` and `text` use normal prose.
- Do not edit any files outside your assigned category paths.

## Validate your work

After writing your files run:

```bash
node scripts/validate-drills.mjs --category <section>/<slug>
```

Fix every error until it prints valid for your category. Then report: category, files written, item count, quiz count, and validator output.
