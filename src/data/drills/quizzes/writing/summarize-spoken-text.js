const questions = [
  {
    "q": "Which two scores does Summarize Spoken Text contribute to?",
    "options": [
      "Listening 10% and Writing 18%",
      "Writing 23% and Listening 13%",
      "Listening 18% and Writing 10%",
      "Writing only 18%"
    ],
    "answer": 0,
    "explain": "SST carries 18% of Writing and 10% of Listening. Together with WFD it makes 41% of Writing come from the Listening section."
  },
  {
    "q": "Which word count earns full Form marks for Summarize Spoken Text?",
    "options": [
      "30–49 words",
      "40–60 words",
      "50–70 words",
      "70–100 words"
    ],
    "answer": 2,
    "explain": "50–70 words earns Form 2. 40–49 or 71–100 earns Form 1; under 40 or over 100 earns Form 0."
  },
  {
    "q": "What is the timing structure of a Summarize Spoken Text item?",
    "options": [
      "Listen once (60–90 s), then write within the same 10-minute item timer",
      "Listen once, then write for 20 minutes",
      "Listen twice, then write for 5 minutes",
      "Read a full passage, then summarise it in a 10-minute writing window"
    ],
    "answer": 0,
    "explain": "The recording plays once and runs 60–90 seconds. The item's 10-minute timer covers listening and writing, leaving roughly eight to nine minutes to compose and check."
  },
  {
    "q": "What happens if your SST answer is mostly memorised filler unrelated to the lecture?",
    "options": [
      "Form drops to 1, but Content and other traits still score",
      "Content scores 0, so the response earns no meaningful credit",
      "Only Spelling is affected",
      "Fluency points compensate for weak content"
    ],
    "answer": 1,
    "explain": "Pre-prepared or irrelevant content scores 0 for Content. SST is an integrated task graded on relevance and comprehension, not template delivery."
  },
  {
    "q": "You have two minutes left and your SST answer is 82 words. What should you do first?",
    "options": [
      "Add one more supporting example to strengthen the summary",
      "Trim it into the 50–70 word range while fixing errors",
      "Leave it — 82 words is close enough",
      "Rewrite it from scratch in bullet points"
    ],
    "answer": 1,
    "explain": "82 words earns only Form 1; 71–100 loses Form 2. Cut repetition to land at 55–68 words, then use any remaining time to check spelling and sentences."
  },
  {
    "q": "What is the total maximum score for Summarize Spoken Text across its five traits?",
    "options": [
      "8 points",
      "10 points",
      "11 points",
      "12 points"
    ],
    "answer": 3,
    "explain": "Content is scored 0–4, while Form, Grammar, Vocabulary and Spelling are each scored 0–2, giving a maximum of 12 points."
  },
  {
    "q": "Which Summarize Spoken Text trait is scored on a 0–4 scale while the other four are scored 0–2?",
    "options": [
      "Content",
      "Form",
      "Grammar",
      "Spelling"
    ],
    "answer": 0,
    "explain": "Content uses a 0–4 scale, and Form, Grammar, Vocabulary and Spelling each use a 0–2 scale."
  },
  {
    "q": "Which five traits are used to score Summarize Spoken Text?",
    "options": [
      "Content, Fluency, Grammar, Vocabulary and Spelling",
      "Content, Form, Grammar, Vocabulary and Spelling",
      "Content, Form, Structure, Vocabulary and Spelling",
      "Content, Form, Grammar, Pronunciation and Spelling"
    ],
    "answer": 1,
    "explain": "SST is scored on Content, Form, Grammar, Vocabulary and Spelling, with no separate fluency or pronunciation trait."
  },
  {
    "q": "In the current PTE Academic Listening section, how many Summarize Spoken Text recordings are there?",
    "options": [
      "3",
      "2",
      "1",
      "4"
    ],
    "answer": 2,
    "explain": "The current Listening section contains one Summarize Spoken Text item, placed at the start of the section."
  },
  {
    "q": "How long is the Summarize Spoken Text recording?",
    "options": [
      "About 15–30 seconds",
      "About 2–3 minutes",
      "About 4–5 minutes",
      "About 60–90 seconds"
    ],
    "answer": 3,
    "explain": "The recording lasts about 60–90 seconds and plays once, so take concise notes while it plays."
  },
  {
    "q": "How many times can you play the Summarize Spoken Text recording during the test?",
    "options": [
      "Once only",
      "Twice",
      "Up to three times",
      "As often as needed"
    ],
    "answer": 0,
    "explain": "The audio plays once only and cannot be replayed, so capture the main ideas and key supports on your first listen."
  },
  {
    "q": "Where does Summarize Spoken Text appear in the PTE Academic test?",
    "options": [
      "At the start of the Writing section",
      "As the first task of the Listening section",
      "In the middle of the Reading section",
      "At the end of the Speaking section"
    ],
    "answer": 1,
    "explain": "SST is the first task of the Listening section, even though its score also feeds Writing."
  },
  {
    "q": "Summarize Spoken Text is delivered in Listening. Which skill receives no credit from it?",
    "options": [
      "Writing",
      "Listening",
      "Reading",
      "Writing and Listening"
    ],
    "answer": 2,
    "explain": "SST scores only Listening and Writing; it does not contribute to the Reading score."
  },
  {
    "q": "Your SST summary is 35 words. What is the result under the scoring rules?",
    "options": [
      "Form 2, with other traits scored normally",
      "Form 1, with other traits scored normally",
      "Form 0, but Content and language traits are still scored",
      "It scores zero on all five traits"
    ],
    "answer": 3,
    "explain": "A response under 40 words receives Form 0 and earns no points on any of the five traits."
  },
  {
    "q": "Your SST summary is 105 words. What happens?",
    "options": [
      "It scores zero on all five traits",
      "Form 1 and other traits are still marked",
      "Only Form drops to 1",
      "Only Spelling and Grammar are marked"
    ],
    "answer": 0,
    "explain": "A response over 100 words gets Form 0 and receives no score points on all five factors."
  },
  {
    "q": "Your SST summary is 85 words and well written. What Form score does it earn?",
    "options": [
      "Form 2",
      "Form 1",
      "Form 0",
      "Form 3"
    ],
    "answer": 1,
    "explain": "A length of 71–100 words falls in the Form 1 band, even if the writing is otherwise strong."
  },
  {
    "q": "Your SST summary is exactly 70 words. What Form score does it earn?",
    "options": [
      "Form 0",
      "Form 1",
      "Form 2",
      "Form 3"
    ],
    "answer": 2,
    "explain": "Exactly 70 words is inside the 50–70 band, so it earns full Form marks: Form 2."
  },
  {
    "q": "Your SST summary is exactly 40 words. What Form score does it earn?",
    "options": [
      "Form 2",
      "Form 0",
      "No score at all",
      "Form 1"
    ],
    "answer": 3,
    "explain": "Exactly 40 words sits in the 40–49 band and earns Form 1; the other four traits are still scored normally."
  },
  {
    "q": "Your SST summary is exactly 50 words. What Form score does it earn?",
    "options": [
      "Form 2",
      "Form 1",
      "Form 0",
      "Half of Form 2"
    ],
    "answer": 0,
    "explain": "Exactly 50 words is within the 50–70 band, so it earns Form 2."
  },
  {
    "q": "Your SST summary is exactly 100 words. What Form score does it earn?",
    "options": [
      "Form 2",
      "Form 1",
      "Form 0",
      "No score at all"
    ],
    "answer": 1,
    "explain": "Exactly 100 words falls in the 71–100 band and earns Form 1, with the other traits still scored."
  },
  {
    "q": "You have 8 minutes left and your SST draft is 46 words. What is the best next step?",
    "options": [
      "Submit it, because 46 words is close enough",
      "Cut it to under 40 words for conciseness",
      "Add key supports to reach 50–70 words, then check accuracy",
      "Rewrite it as bullet points for clarity"
    ],
    "answer": 2,
    "explain": "46 words earns only Form 1. Add essential supporting detail to reach 50–70 words, then check language and spelling."
  },
  {
    "q": "Which response format is safest for Summarize Spoken Text?",
    "options": [
      "A concise list of bullet points covering every key point",
      "A single long sentence of 5–75 words without paragraphs",
      "All capital letters for clarity",
      "A coherent paragraph of complete sentences with punctuation"
    ],
    "answer": 3,
    "explain": "Complete sentences with normal punctuation and capitalisation support Form, Grammar and coherence. Bullet-only and all-caps responses get Form 0."
  },
  {
    "q": "What happens to Form if your SST response is written entirely in capital letters?",
    "options": [
      "Form is scored 0",
      "Form is scored 1",
      "Form is scored 2 if the word count is 50–70",
      "Only Spelling is reduced"
    ],
    "answer": 0,
    "explain": "All-capital responses receive Form 0 regardless of word count, so write in normal sentence case."
  },
  {
    "q": "What happens to Form if your SST response consists only of bullet points?",
    "options": [
      "Form is scored 2 if within 50–70 words",
      "Form is scored 0",
      "Form is scored 1",
      "Only Grammar is reduced"
    ],
    "answer": 1,
    "explain": "A response consisting only of bullet points earns Form 0; use complete sentences in a paragraph."
  },
  {
    "q": "Which trait is reviewed by a human expert before the final SST score is confirmed?",
    "options": [
      "Spelling",
      "Form",
      "Content",
      "Vocabulary"
    ],
    "answer": 2,
    "explain": "Pearson states that Content is reviewed by a human expert alongside automated scoring before the score is finalised."
  },
  {
    "q": "Your SST summary is relevant but omits the main idea and lists disconnected excerpts. Which Content score fits?",
    "options": [
      "0",
      "2",
      "3",
      "1"
    ],
    "answer": 3,
    "explain": "Content 1 describes a relevant response that is not meaningfully summarised, with main ideas omitted and ideas disconnected."
  },
  {
    "q": "Your SST summary misrepresents the lecture's topic and purpose. What happens to your score?",
    "options": [
      "It scores zero on all five traits",
      "Only Content is reduced to 0",
      "Only Form and Content are reduced",
      "It scores 1 for effort"
    ],
    "answer": 0,
    "explain": "If a summary misinterprets the topic or purpose of the lecture, Pearson awards no points on any of the five factors."
  },
  {
    "q": "Which trait rewards paraphrasing the lecture's main ideas and key supporting points in your own words?",
    "options": [
      "Form",
      "Content",
      "Vocabulary",
      "Grammar"
    ],
    "answer": 1,
    "explain": "Content evaluates how well the main ideas and essential supports are selected, synthesised and paraphrased."
  },
  {
    "q": "How is the Spelling trait scored in Summarize Spoken Text?",
    "options": [
      "2 for one error, 1 for two errors, 0 for three or more errors",
      "1 for no errors and 0 for any error",
      "2 for no errors, 1 for one error, 0 for more than one error",
      "Spelling is not scored separately in SST"
    ],
    "answer": 2,
    "explain": "Spelling earns 2 with no errors, 1 with one error and 0 with more than one error, so proofread carefully."
  },
  {
    "q": "Which spelling approach is safest in Summarize Spoken Text?",
    "options": [
      "Mix British and American forms to show range",
      "Use British spellings only",
      "Use phonetic spellings for difficult words",
      "Stick to one convention (British, American, Australian or Canadian) throughout"
    ],
    "answer": 3,
    "explain": "Any one of the accepted spelling conventions is fine, but mixing conventions creates unnecessary spelling errors."
  },
  {
    "q": "How are the Grammar and Vocabulary traits scored in Summarize Spoken Text?",
    "options": [
      "Each is scored 0–2: 1 for non-blocking errors, 0 for blocking errors",
      "Each is scored on a 0–4 scale, with partial credit awarded for minor errors",
      "Grammar is scored but Vocabulary is not",
      "Both traits are all-or-nothing"
    ],
    "answer": 0,
    "explain": "Grammar and Vocabulary each use a 0–2 scale: 2 for correct/appropriate use, 1 for errors that do not hinder meaning, and 0 for errors that could hinder communication."
  },
  {
    "q": "What is the main advantage of aiming for 55–68 words rather than exactly 70?",
    "options": [
      "It earns bonus Content points",
      "A small edit will not push you outside 50–70 words",
      "It allows bullet points",
      "It removes the need to check spelling"
    ],
    "answer": 1,
    "explain": "Staying a few words below 70 gives a safety margin, so cutting or adding a word during editing will not drop Form to 1."
  },
  {
    "q": "You have completed a 60-word SST summary with 4 minutes left. What is the best use of the remaining time?",
    "options": [
      "Add two more supporting examples to fill out the word count",
      "Rewrite it in bullet points",
      "Check grammar, spelling and word count; fix essential errors",
      "Submit immediately and move on"
    ],
    "answer": 2,
    "explain": "The word count already earns Form 2, so the remaining time is best spent proofreading grammar, spelling and punctuation."
  },
  {
    "q": "In SST, what should you do during the 60–90 second recording?",
    "options": [
      "Write your final 50–70 word summary while listening to the audio",
      "Copy every sentence verbatim",
      "Stay silent and plan from memory",
      "Take concise notes on the main idea and key supporting points"
    ],
    "answer": 3,
    "explain": "Listen for the main claim and two or three key supports, and record them concisely; compose the summary after the audio."
  },
  {
    "q": "Which note-taking method is most effective for Summarize Spoken Text?",
    "options": [
      "Use keywords, abbreviations and symbols for main ideas and links",
      "Write full sentences in the erasable booklet during the talk",
      "Record every statistic you hear",
      "Write notes only after the audio ends"
    ],
    "answer": 0,
    "explain": "Concise keywords, abbreviations and symbols record the structure and main points quickly without distracting you from listening."
  },
  {
    "q": "You have 6 minutes left and 120 words of fragmentary notes. What should you do?",
    "options": [
      "Copy all the notes into the response box to preserve detail",
      "Select the main idea and two or three key supports, then paraphrase them",
      "Translate only the first sentence and repeat it",
      "Paste the notes and delete all verbs"
    ],
    "answer": 1,
    "explain": "Notes are not the answer. Choose the main idea and essential supports, then write a fresh 50–70 word summary in complete sentences."
  },
  {
    "q": "Why should you avoid copying long stretches of the lecture word for word in SST?",
    "options": [
      "Verbatim copying always scores zero",
      "Copying guarantees full Content marks",
      "Copied excerpts without synthesis lower Content; paraphrasing shows understanding",
      "Copying is penalised for spelling"
    ],
    "answer": 2,
    "explain": "Content rewards a synthesised paraphrase. Lists of copied excerpts without context show limited comprehension."
  },
  {
    "q": "Which is the best structure for a 50–70 word SST response?",
    "options": [
      "List every example first, then state the topic at the very end",
      "Write one long sentence with no punctuation and no paragraph breaks",
      "Start with your opinion, then describe the lecture",
      "State the main idea first, then add essential supporting points in a coherent paragraph"
    ],
    "answer": 3,
    "explain": "Leading with the main idea and supporting it concisely in linked sentences makes the summary easy to follow and covers the key points."
  },
  {
    "q": "How many supporting points should a typical 50–70 word SST summary include?",
    "options": [
      "Two or three key points explaining the main idea",
      "Every detail and example mentioned in the recording",
      "One isolated minor detail",
      "At least six separate points"
    ],
    "answer": 0,
    "explain": "In 50–70 words you can state the main idea and briefly cover two or three essential supporting points."
  },
  {
    "q": "Why should you include only key statistics or examples from the lecture?",
    "options": [
      "Examples and statistics are never allowed in a Summarize Spoken Text response",
      "The tight word limit fits essentials only; minor details crowd out main points",
      "Statistics are not scored in Content",
      "Examples replace the main idea"
    ],
    "answer": 1,
    "explain": "Minor details waste the tight word allowance and dilute the main idea, so include only details essential to the argument."
  },
  {
    "q": "What should you do if the recording contains a technical term you do not know?",
    "options": [
      "Invent a plausible meaning for the unknown term and continue writing",
      "Ignore the whole section that contains the term",
      "Keep central terms accurately; describe others in plain English",
      "Replace every technical term with 'something'"
    ],
    "answer": 2,
    "explain": "Accuracy matters more than showing off vocabulary: retain key terms you caught, and paraphrase around them without guessing."
  },
  {
    "q": "Should you add information you know about the topic but did not hear in the recording?",
    "options": [
      "Yes, extra facts help show your vocabulary range",
      "Yes, if the word count is below 50",
      "Only if the extra facts are statistics",
      "No; Content is judged on faithfulness to the recording"
    ],
    "answer": 3,
    "explain": "SST assesses comprehension of the recording, so outside facts are not required and can reduce relevance."
  },
  {
    "q": "What should your summary do if the speaker presents two contrasting views and a conclusion?",
    "options": [
      "Cover both views briefly and the conclusion",
      "Summarise only the first of the two views",
      "Take one side and argue against the opposing view",
      "Ignore the conclusion to save words"
    ],
    "answer": 0,
    "explain": "A faithful summary reflects the structure of the lecture, including both views and the conclusion, within the word limit."
  },
  {
    "q": "What is the biggest difference between Summarize Spoken Text and Summarize Written Text?",
    "options": [
      "SST has no word limit while SWT has one",
      "SST summarises a recording; SWT summarises a reading in one sentence",
      "SST is scored only for Writing, while SWT is scored for both Reading and Writing",
      "SST allows bullet points while SWT forbids them"
    ],
    "answer": 1,
    "explain": "SST summarises a recording and accepts multiple complete sentences in 50–70 words; SWT summarises a reading passage in one 5–75 word sentence."
  },
  {
    "q": "Which statement about sentence count in Summarize Spoken Text is correct?",
    "options": [
      "It must be exactly one sentence",
      "It must be exactly five sentences",
      "No fixed count; write complete sentences in a coherent summary",
      "Fragments are acceptable if the word count fits"
    ],
    "answer": 2,
    "explain": "SST has no single-sentence rule. Use as many complete, connected sentences as needed within 50–70 words."
  },
  {
    "q": "How much is Summarize Spoken Text worth in each of its two skill scores?",
    "options": [
      "13% of Listening and 23% of Writing",
      "18% of Listening and 10% of Writing",
      "23% of Listening and 13% of Writing",
      "10% of Listening and 18% of Writing"
    ],
    "answer": 3,
    "explain": "SST contributes 10% of the Listening score and 18% of the Writing score; the 13%/23% figures belong to Write From Dictation."
  },
  {
    "q": "Approximately how much writing time is available within the SST item?",
    "options": [
      "Most of the 10-minute timer, roughly eight to nine minutes after audio",
      "Exactly 20 minutes after the recording",
      "About 2 minutes, including the audio",
      "About ten minutes after the recording ends, with no separate checking time"
    ],
    "answer": 0,
    "explain": "The item allows 10 minutes in total to listen and write. After a 60–90 second recording, you have roughly eight to nine minutes to compose and check."
  },
  {
    "q": "You realise your 58-word SST summary omits the lecture's main idea. What should you do?",
    "options": [
      "Submit it as it is because supporting detail matters most",
      "Revise the opening to state the main idea and trim minor detail",
      "Add the main idea at the end and keep every supporting detail",
      "Rewrite from memory without notes"
    ],
    "answer": 1,
    "explain": "Content rewards the main idea plus key supports. Put the main idea in the opening and trim minor detail to stay within 50–70 words."
  },
  {
    "q": "What should you do in the final minute of your SST item?",
    "options": [
      "Add more examples to sound academic",
      "Rewrite the summary in all capitals for emphasis",
      "Check word count, grammar, spelling and punctuation",
      "Convert the summary into bullet points"
    ],
    "answer": 2,
    "explain": "Use the last minute to proofread language and confirm the word count is within 50–70; all caps and bullet points would hurt Form."
  },
  {
    "q": "Which statement best summarises how Summarize Spoken Text is scored?",
    "options": [
      "All or nothing, based only on the final word count",
      "Three traits: Content, Grammar and Spelling only",
      "Only Content and Form are scored in SST",
      "Five traits with partial credit: Content 0–4 and four 0–2 traits"
    ],
    "answer": 3,
    "explain": "SST uses five traits with partial credit: Content (0–4) plus Form, Grammar, Vocabulary and Spelling (0–2 each)."
  }
];

export default questions;
