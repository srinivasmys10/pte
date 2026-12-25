const questions = [
  {
    "q": "In the Listening section, how much is Summarize Spoken Text worth?",
    "options": [
      "10% of Listening and 18% of Writing",
      "18% of Listening and 10% of Writing",
      "10% of Listening only",
      "18% of Listening only"
    ],
    "answer": 0,
    "explain": "SST contributes 10% of Listening and 18% of Writing. It is an integrated task scored in both sections."
  },
  {
    "q": "What Form rule applies to Summarize Spoken Text?",
    "options": [
      "One sentence of 5–75 words",
      "50–70 words in a paragraph",
      "100–150 words in two paragraphs",
      "Any length under 100 words"
    ],
    "answer": 1,
    "explain": "50–70 words earns full Form. 40–49 or 71–100 earns Form 1; under 40 or over 100 earns Form 0, which gates other traits."
  },
  {
    "q": "How should you use the 10 minutes on an SST item?",
    "options": [
      "Write for ten minutes and skip checking",
      "Listen once, plan the main claim and supports, write 55–65 words, then spend the final minutes checking",
      "Write as much as possible to cover every detail",
      "Transcribe the lecture as fully as you can"
    ],
    "answer": 1,
    "explain": "Aim for a concise 55–65 word paragraph: main claim plus two or three supports, then use the last two minutes for spelling, grammar and word count."
  },
  {
    "q": "What happens if your SST answer copies memorised template sentences that do not fit the lecture?",
    "options": [
      "It still earns Form and Grammar marks",
      "Content is 0 and it does not earn meaningful credit",
      "It only loses Spelling marks",
      "It earns partial Content for fluency"
    ],
    "answer": 1,
    "explain": "SST Content requires an accurate summary of the recording. Memorised or irrelevant content earns Content 0 and undermines the response."
  },
  {
    "q": "Your SST answer is 78 words with two minutes left. What is the priority?",
    "options": [
      "Add a supporting example from the lecture",
      "Trim repetition to bring it inside 50–70 words, then proofread",
      "Leave it and spend the time on the next item",
      "Rewrite it as two paragraphs"
    ],
    "answer": 1,
    "explain": "71–100 words earns only Form 1. Cut redundant phrases to reach 55–68 words, then check spelling and sentence boundaries."
  },
  {
    "q": "During a Summarize Spoken Text item, how many times can you play the recording?",
    "options": [
      "Once only, with no replay",
      "Twice, then the answer box opens",
      "As many times as needed within ten minutes",
      "Once, plus a second play if you skip the timer"
    ],
    "answer": 0,
    "explain": "The recording plays once and cannot be paused or replayed, so note-taking must happen during that single listen."
  },
  {
    "q": "How long does the SST recording itself normally last?",
    "options": [
      "20–30 seconds",
      "60–90 seconds",
      "3–5 minutes",
      "10 minutes"
    ],
    "answer": 1,
    "explain": "The talk runs roughly 60–90 seconds, and the separate 10-minute timer covers writing and checking."
  },
  {
    "q": "When does the 10-minute timer start on an SST item?",
    "options": [
      "Before the recording begins",
      "Only after you type the first sentence",
      "Once the recording has finished",
      "When you press a 'start writing' button"
    ],
    "answer": 2,
    "explain": "You listen to the recording first; the 10-minute response timer then covers planning, writing and proofreading."
  },
  {
    "q": "Which set of five traits is scored in Summarize Spoken Text?",
    "options": [
      "Content, Oral Fluency, Pronunciation, Grammar, Vocabulary",
      "Content, Form, Reading, Vocabulary, Spelling",
      "Content, Logic, Grammar, Vocabulary, Spelling",
      "Content, Form, Grammar, Vocabulary, Spelling"
    ],
    "answer": 3,
    "explain": "SST is an integrated writing task scored on Content, Form, Grammar, Vocabulary and Spelling, each on a 0–2 scale."
  },
  {
    "q": "What is the maximum raw score across the five SST traits?",
    "options": [
      "10",
      "2",
      "5",
      "8"
    ],
    "answer": 0,
    "explain": "Five traits (Content, Form, Grammar, Vocabulary and Spelling) are each scored 0–2, giving a maximum raw total of 10."
  },
  {
    "q": "Your SST response is 36 words. What Form score does it receive?",
    "options": [
      "Form 2",
      "Form 1",
      "Form 0",
      "Form 2 because the content is accurate"
    ],
    "answer": 2,
    "explain": "Any response under 40 words earns Form 0, which prevents the other traits from earning credit."
  },
  {
    "q": "Your SST response is 45 words. Which Form outcome applies?",
    "options": [
      "Form 2, because it is under 50 words",
      "Form 1, because 40–49 words earns partial Form",
      "Form 0, because it is below 50 words",
      "No Form score is awarded until you reach the full 100-word upper limit"
    ],
    "answer": 1,
    "explain": "40–49 words earns Form 1; adding a relevant supporting clause to reach 50–70 words would raise Form to 2."
  },
  {
    "q": "A response of 78 words receives which Form score?",
    "options": [
      "Form 2",
      "Form 0",
      "Form 2 if the sentences are accurate",
      "Form 1"
    ],
    "answer": 3,
    "explain": "71–100 words falls in the Form 1 band, so trimming to 50–70 words is needed for full Form marks."
  },
  {
    "q": "What Form score does an SST response of 104 words earn?",
    "options": [
      "Form 2",
      "Form 1",
      "Form 0",
      "Form 1 if all sentences are grammatical"
    ],
    "answer": 2,
    "explain": "Responses over 100 words earn Form 0, which gates the other traits; the answer must be cut to 50–70 words."
  },
  {
    "q": "Which word range earns the top Form score on SST?",
    "options": [
      "50–70 words",
      "35–45 words",
      "40–49 words",
      "71–90 words"
    ],
    "answer": 0,
    "explain": "Only 50–70 words earns Form 2; the two neighbouring bands (40–49 and 71–100) earn Form 1."
  },
  {
    "q": "What happens when an SST response receives Form 0?",
    "options": [
      "The other traits are still marked normally",
      "Only Spelling is still marked",
      "Content is doubled to compensate",
      "The other traits do not earn credit"
    ],
    "answer": 3,
    "explain": "Form 0 gates the remaining traits, so an answer outside the accepted length limits loses far more than the Form point alone."
  },
  {
    "q": "Why does aiming for 55–65 words help on SST?",
    "options": [
      "The software does not count words inside that preferred range",
      "It guarantees full Content marks",
      "It keeps you safely inside 50–70 words with room to edit",
      "It removes the need to proofread"
    ],
    "answer": 2,
    "explain": "A buffer inside 50–70 protects Form 2 if you later need to remove repetition or add a short supporting phrase."
  },
  {
    "q": "Your SST answer is 49 words with three minutes left. What is the best move?",
    "options": [
      "Leave it — 49 words is inside the full-Form range",
      "Add one relevant supporting clause to reach at least 50 words",
      "Delete a sentence to make it crisper",
      "Copy the topic sentence to add words quickly"
    ],
    "answer": 1,
    "explain": "49 words still earns only Form 1, so adding a genuine supporting point reaches the 50–70 band without padding."
  },
  {
    "q": "What should you do if your SST answer is 74 words?",
    "options": [
      "Add a concluding sentence",
      "Rewrite it as a bulleted list so the main points stand out",
      "Leave it because 71–100 also earns Form 2",
      "Cut redundant words to bring it to 50–70 words"
    ],
    "answer": 3,
    "explain": "71–100 words earns Form 1; removing about five to ten redundant words restores the 50–70 full-Form range."
  },
  {
    "q": "Should you include a title or heading above your SST paragraph?",
    "options": [
      "No; it spends words and does not strengthen the summary",
      "Yes, a short heading helps the examiner see your structure",
      "Yes, but only if it is under five words",
      "Only when the lecture gives a title"
    ],
    "answer": 0,
    "explain": "A heading uses up part of the 50–70 word allowance without conveying the lecture's main claim and supports."
  },
  {
    "q": "Which format should an SST response take?",
    "options": [
      "Five short bullet points",
      "A numbered list with headings",
      "A single coherent paragraph in complete sentences",
      "A single sentence of 5–75 words"
    ],
    "answer": 2,
    "explain": "SST expects a paragraph of complete sentences; bullet lists and numbered notes undermine Form and Grammar."
  },
  {
    "q": "How should you handle spelling on SST?",
    "options": [
      "Trust the automatic spellchecker built into the test interface to fix errors",
      "Invent shorter spellings when unsure",
      "Spelling is not part of the SST score",
      "Use only words you can spell reliably and check them manually"
    ],
    "answer": 3,
    "explain": "Spelling is one of the five scored traits and there is no automatic correction, so choose words you can spell and proofread them."
  },
  {
    "q": "Which spelling convention is acceptable in an SST answer?",
    "options": [
      "Consistent UK spelling or consistent US spelling",
      "A mix of UK and US spellings within the same paragraph",
      "US spelling only, never UK spelling",
      "Phonetic spelling when the exact form is unknown"
    ],
    "answer": 0,
    "explain": "PTE accepts both UK and US spellings, though consistency within one answer is good practice; phonetic guesses count as errors."
  },
  {
    "q": "Why should you avoid long verbatim copies from the lecture in SST?",
    "options": [
      "Verbatim copying of whole sentences is automatically penalised with Form 0",
      "Copied sentences cannot be counted by the word counter",
      "Paraphrasing shows comprehension and uses your own language range",
      "Writing copied text takes longer than paraphrasing"
    ],
    "answer": 2,
    "explain": "The task asks you to summarise, so expressing the lecture's ideas in your own words shows comprehension and uses your language range."
  },
  {
    "q": "What is the most useful note-taking method during the SST recording?",
    "options": [
      "Writing complete sentences from the talk",
      "Capturing the main claim plus key supports with keywords and symbols",
      "Copying every number and date",
      "Drafting your final summary in the answer box while the speaker is still talking"
    ],
    "answer": 1,
    "explain": "Notes should capture the central claim and a few key supports using abbreviations and arrows, leaving full sentences for the writing stage."
  },
  {
    "q": "The speaker says 'The main point is...' early in the talk. Why is that phrase valuable?",
    "options": [
      "It means the rest of the talk can be ignored",
      "It signals an example that should be copied verbatim",
      "It guarantees full Content marks if repeated in your answer",
      "It marks the central claim you should build the summary around"
    ],
    "answer": 3,
    "explain": "Signposts such as 'the main point is' identify the gist that Content scorers look for, though the supports still matter."
  },
  {
    "q": "A lecture lists four examples in a row. What should your summary do with them?",
    "options": [
      "Compress them into a supporting point rather than listing each one",
      "List all four examples in detail so that your summary covers every point raised",
      "Use the examples only if the question asks for them",
      "Omit the main claim and keep the examples"
    ],
    "answer": 0,
    "explain": "A 50–70 word summary cannot list every example; compress the examples into one supporting statement so the main claim stays central."
  },
  {
    "q": "Your summary includes personal advice the speaker never gave. How does this affect your score?",
    "options": [
      "It earns extra Vocabulary marks because original ideas show language range",
      "It is ignored as long as the grammar is correct",
      "It may reduce Content because the summary must reflect the recording",
      "It raises Form to 2 if it adds enough words"
    ],
    "answer": 2,
    "explain": "Content is judged on accurate coverage of what was said, so adding your own opinion or advice can weaken relevance and accuracy."
  },
  {
    "q": "You did not understand one technical term in the lecture but followed the overall argument. What is the best approach?",
    "options": [
      "Give up on the details and write a generic summary",
      "Paraphrase the argument in simpler accurate words and include it",
      "Spell the term phonetically and build the whole summary around that spelling",
      "Write only the term three times to earn Content"
    ],
    "answer": 1,
    "explain": "Content rewards an accurate summary of the main idea, so convey the argument in simple words you understand rather than inventing technical details."
  },
  {
    "q": "What should you do if you miss a supporting detail during the SST recording?",
    "options": [
      "Invent a plausible detail that sounds consistent with the rest of the talk",
      "Stop taking notes and wait for the timer",
      "Write about a different topic you know well",
      "Summarise what you did hear and keep the main claim accurate"
    ],
    "answer": 3,
    "explain": "A slightly narrower but accurate summary still scores, while invented content or an off-topic response damages Content."
  },
  {
    "q": "How much time should you leave for proofreading in the SST 10 minutes?",
    "options": [
      "Roughly the last one to two minutes",
      "No time; submit as soon as you reach 50 words",
      "The first five minutes",
      "Proofreading is unnecessary because of spellcheck"
    ],
    "answer": 0,
    "explain": "A common split is a minute planning, six to seven minutes writing, and the final one to two minutes checking spelling, grammar and word count."
  },
  {
    "q": "Why is it risky to spend all 10 minutes writing and never check?",
    "options": [
      "The system deletes unedited text",
      "Checking is only useful for Speaking tasks, not for written summaries",
      "Small spelling and grammar slips can lower scored traits",
      "The timer starts only after you proofread"
    ],
    "answer": 2,
    "explain": "Spelling and Grammar are separately scored, and the test has no reliable spellchecker, so an unchecked paragraph often loses easy marks."
  },
  {
    "q": "Which sentence contains an SST style problem that could hurt Grammar?",
    "options": [
      "The lecturer argues that remote work reduces commuting, yet it can isolate new staff.",
      "The lecturer argues remote work reduces commuting. But can isolate new staff.",
      "Although remote work cuts commuting, the lecturer notes that it may isolate new staff.",
      "Remote work cuts commuting, but the lecturer warns that new employees may feel isolated."
    ],
    "answer": 1,
    "explain": "The second option contains a fragment ('But can isolate new staff') and should be joined to a complete clause to protect Grammar marks."
  },
  {
    "q": "Which word count earns Form 1 for SST?",
    "options": [
      "38 words",
      "58 words",
      "108 words",
      "48 words"
    ],
    "answer": 3,
    "explain": "Form 1 covers 40–49 words and 71–100 words; 38 and 108 earn Form 0, while 58 earns Form 2."
  },
  {
    "q": "You have written 68 words and still have two minutes. What should you do?",
    "options": [
      "Proofread spelling, grammar, and sentence boundaries",
      "Add one more example from the lecture",
      "Rewrite the paragraph to reach exactly 70 words",
      "Delete a sentence to leave a safety margin"
    ],
    "answer": 0,
    "explain": "At 68 words the response is already in the Form 2 band, so the remaining time is most valuable for checking the scored language traits."
  },
  {
    "q": "During the SST recording, what should you focus on first?",
    "options": [
      "Remembering the exact wording of each sentence so you can copy it later",
      "Planning your word count for each sentence",
      "Understanding the main claim and how the supports connect",
      "Choosing advanced vocabulary from memory"
    ],
    "answer": 2,
    "explain": "Comprehension of the gist and structure comes first; notes on the main claim and supports give you material to paraphrase after the audio ends."
  },
  {
    "q": "Which content earns Content 2 on SST?",
    "options": [
      "A list of every detail from the lecture",
      "A grammatically perfect paragraph on a related topic",
      "A memorised template packed with impressive keywords taken from the lecture topic",
      "An accurate main claim with key supporting points in your own words"
    ],
    "answer": 3,
    "explain": "Top Content marks require an accurate summary that covers the main idea and important supports, not a detail list, a template, or an off-topic paragraph."
  },
  {
    "q": "Why can a fluent memorised template backfire on SST?",
    "options": [
      "Content depends on the specific recording, so generic wording may score 0",
      "Templates are explicitly banned by the test software and score zero automatically",
      "Templates always exceed 100 words",
      "Templates only affect Pronunciation"
    ],
    "answer": 0,
    "explain": "Content is tied to the actual lecture; a polished but generic template that ignores the recording receives no meaningful Content credit."
  },
  {
    "q": "What is the main difference between SST and Summarize Written Text?",
    "options": [
      "SST requires one sentence of 5–75 words, while SWT requires a paragraph",
      "SST has a 20-minute timer, while SWT has 10 minutes",
      "SST summarises audio in 50–70 words, while SWT summarises a reading passage",
      "SST contributes only to Writing, while SWT contributes only to Listening"
    ],
    "answer": 2,
    "explain": "SST summarises a spoken recording in 50–70 words; SWT summarises a written passage in a single sentence of 5–75 words."
  },
  {
    "q": "Of which two scores is Summarize Spoken Text a component?",
    "options": [
      "Writing and Reading",
      "Listening and Writing",
      "Listening and Speaking",
      "Reading and Speaking"
    ],
    "answer": 1,
    "explain": "SST contributes 10% of Listening and 18% of Writing, making it a key integrated task for both sections."
  },
  {
    "q": "Why is it worth investing care in an SST answer rather than rushing it?",
    "options": [
      "Because it is worth 50% of Speaking",
      "Because the system gives bonus points for length",
      "Because it replaces the essay and counts twice in the Writing section",
      "Because it carries 18% of Writing as well as 10% of Listening"
    ],
    "answer": 3,
    "explain": "SST is weighted 18% of Writing and 10% of Listening, so its integrated weight is much larger than its 10% Listening share alone suggests."
  },
  {
    "q": "Which listening skill is most directly tested by SST?",
    "options": [
      "Identifying the gist and key supporting ideas of a short talk",
      "Pronouncing the lecture accurately",
      "Memorising exact sentences",
      "Detecting mispronounced words"
    ],
    "answer": 0,
    "explain": "SST tests whether you can understand a talk's main claim and supports and express them accurately in writing."
  },
  {
    "q": "Which trap most often weakens Content in SST answers?",
    "options": [
      "Using too many linking words",
      "Writing the summary in the present tense",
      "Retelling one example in detail while missing the main claim",
      "Mixing British and American spellings within the same paragraph"
    ],
    "answer": 2,
    "explain": "A summary must prioritise the main claim and key supports; focusing on one detail or example can leave Content limited even if the sentence is accurate."
  },
  {
    "q": "What should you do if the speaker presents a problem and then a solution?",
    "options": [
      "Summarise only the problem",
      "Summarise only the solution",
      "List every example used to illustrate the problem",
      "Summarise both the problem and the main solution"
    ],
    "answer": 3,
    "explain": "A complete gist includes the central issue and the key response or conclusion, so omitting either half can reduce Content."
  },
  {
    "q": "How should you choose between two possible wordings while writing SST?",
    "options": [
      "Choose the accurate wording you can spell and use grammatically",
      "Choose the more complex wording because it should impress the Vocabulary scorer",
      "Choose whichever is longer to fill the word count",
      "Choose a direct copy of the speaker's phrase"
    ],
    "answer": 0,
    "explain": "Vocabulary and Grammar are judged on accurate, natural use, so a precise phrase you can spell and control earns more than an ambitious phrase with errors."
  },
  {
    "q": "What does the SST 'Form' trait actually measure?",
    "options": [
      "How clearly the summary is organised into logical paragraphs and sections",
      "Whether the response falls inside the required word-count bands",
      "Whether the answer is written in full sentences",
      "How many spelling errors the response contains"
    ],
    "answer": 1,
    "explain": "Form is purely the word-count band: 50–70 earns 2, 40–49 or 71–100 earns 1, and under 40 or over 100 earns 0."
  },
  {
    "q": "You have drafted 52 words but your summary omits the speaker's conclusion. What should you do?",
    "options": [
      "Leave it as it is so the response stays at 52 words and keeps Form 2",
      "Add the conclusion and accept 72 words",
      "Delete the main claim to make room",
      "Swap a minor detail for the conclusion within 50–70 words"
    ],
    "answer": 3,
    "explain": "Content rewards the main claim plus key supports, so swap a minor detail for the conclusion without crossing the 70-word boundary."
  },
  {
    "q": "Why should you avoid contractions such as 'don't' and 'it's' in SST?",
    "options": [
      "The system always counts each contraction as two separate words",
      "They trigger a Form 0 penalty",
      "Formal academic writing favours their full forms",
      "They are only allowed in bullet points"
    ],
    "answer": 2,
    "explain": "Academic summaries use formal register, so expanded forms like 'do not' and 'it is' read more appropriately, although register is judged within the language traits rather than Form."
  },
  {
    "q": "Your 10-minute SST timer has 30 seconds left and your answer is 64 words with two misspelled words. What should you do?",
    "options": [
      "Fix the two spellings and check the word count is still in range",
      "Rewrite the whole paragraph to improve the Vocabulary score before submitting",
      "Add a concluding clause and submit",
      "Delete a sentence to make the paragraph shorter"
    ],
    "answer": 0,
    "explain": "With 64 words already in the Form 2 band, the highest-value final action is correcting the obvious spelling errors without disturbing the word count."
  },
  {
    "q": "Why is precise word counting important near the end of SST?",
    "options": [
      "The answer is rejected if the count is not shown on screen",
      "Every word over 70 subtracts one Content point",
      "Word count only matters for the essay",
      "Crossing from 70 to 71 words drops Form from 2 to 1"
    ],
    "answer": 3,
    "explain": "The Form bands have hard boundaries, so a 70-word answer earns Form 2 while a 71-word answer earns Form 1."
  }
];

export default questions;
