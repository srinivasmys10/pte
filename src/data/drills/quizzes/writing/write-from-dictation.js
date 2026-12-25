const questions = [
  {
    "q": "Which two scores does Write From Dictation contribute to?",
    "options": [
      "Listening 13% and Writing 23%",
      "Writing 23% and Reading 13%",
      "Listening 23% and Writing 13%",
      "Writing only 18%"
    ],
    "answer": 0,
    "explain": "WFD is 13% of Listening and 23% of Writing. It is the highest-value Writing task delivered in the Listening part of the test."
  },
  {
    "q": "How is Write From Dictation scored?",
    "options": [
      "All or nothing: full credit only for a perfectly typed sentence",
      "1 point per correctly spelled word, with partial credit",
      "1 point per sentence, minus penalties for each wrong or missing word",
      "2 points for meaning, regardless of spelling"
    ],
    "answer": 1,
    "explain": "Each correctly spelled word earns 1 point. Missing or misspelled words simply earn nothing, and there is no negative marking."
  },
  {
    "q": "What is the most reliable routine for Write From Dictation?",
    "options": [
      "Write every word in longhand first, then type only the words you are sure of",
      "Type remembered words in order, then reconstruct endings and check spelling",
      "Wait for the sentence to end and type only the first and last chunks",
      "Type a memorised template sentence if parts are unclear"
    ],
    "answer": 1,
    "explain": "Missing words earn zero, so reconstruct the full sentence in order using grammar and collocation, then check endings, articles and spelling."
  },
  {
    "q": "How much of the Listening section should you protect for Write From Dictation?",
    "options": [
      "About 30 seconds at the end",
      "About 1 minute total spread across the entire Listening section",
      "Roughly 3.5–4 minutes near the end of the section",
      "The final 8 minutes"
    ],
    "answer": 2,
    "explain": "Aim to enter the WFD block with 3.5–4 minutes left. Each item needs about 55–65 seconds: listen, type, check once, move on."
  },
  {
    "q": "Which check catches the most avoidable Write From Dictation errors?",
    "options": [
      "Changing from British to American spelling conventions halfway through",
      "Checking plural -s, past -ed, articles, prepositions and word endings",
      "Replacing unfamiliar words with simpler synonyms",
      "Writing the sentence in capital letters for clarity"
    ],
    "answer": 1,
    "explain": "Endings and small function words are where points leak. Check -s, -ed, -ing, a/an/the and prepositions, and keep spelling conventions consistent."
  },
  {
    "q": "A Write From Dictation sentence contains 14 words. You type 12 words correctly, misspell one word and omit one word. How many points do you earn?",
    "options": [
      "12 points",
      "11 points",
      "13 points",
      "14 points"
    ],
    "answer": 0,
    "explain": "You earn 1 point for each correctly spelled word. The misspelled and omitted words earn 0, and there is no penalty for them."
  },
  {
    "q": "You type all 12 words of a dictation sentence correctly, then add two extra words that were not spoken. What is your score?",
    "options": [
      "0 points, because the response includes unspoken words",
      "14 points, because all typed words are counted",
      "10 points, because extra words cancel two correct words",
      "12 points, because the extra words earn nothing and are not penalised"
    ],
    "answer": 3,
    "explain": "Only correctly typed spoken words earn points. Extra words give no credit and do not deduct from the 12 correct words."
  },
  {
    "q": "Which small words are most often dropped in Write From Dictation and still cost a point each?",
    "options": [
      "Long content nouns such as photosynthesis and infrastructure",
      "Adjectives ending in -ive",
      "Articles, prepositions and auxiliary verbs",
      "Technical terms repeated twice"
    ],
    "answer": 2,
    "explain": "Small function words such as articles, prepositions and auxiliaries are easy to miss, yet each correctly spelled word is worth 1 point."
  },
  {
    "q": "You are unsure whether the speaker said 'affect' or 'effect'. What is the best action during Write From Dictation?",
    "options": [
      "Leave a blank and move to the next sentence",
      "Write both words so one must be right",
      "Stop and mentally replay the sentence until it is clear",
      "Choose the form that fits the grammar and keep typing"
    ],
    "answer": 3,
    "explain": "Use sentence grammar and meaning to choose the likely form, then keep going. A blank or both words cannot earn the point."
  },
  {
    "q": "What should you do if you miss a word in the middle of a Write From Dictation sentence?",
    "options": [
      "Type a placeholder word in that position and keep going",
      "Erase everything you have typed and restart the whole sentence",
      "Abandon the item and save time for the next one",
      "Type the remaining words from the end backwards"
    ],
    "answer": 0,
    "explain": "A placeholder keeps the surrounding words aligned with their expected positions, and a lucky guess may still earn a point with no penalty."
  },
  {
    "q": "Where does Write From Dictation appear in the PTE Academic test?",
    "options": [
      "At the start of the Writing section",
      "At the very end of the Listening section",
      "In the middle of the Reading section",
      "At the very end of the Speaking section, before Writing begins"
    ],
    "answer": 1,
    "explain": "WFD is the final task of the Listening section. Because it comes last, you cannot recover time once it begins."
  },
  {
    "q": "Write From Dictation contributes to Listening and Writing. Which skill score receives no credit from it?",
    "options": [
      "Writing",
      "Listening",
      "Reading",
      "Writing and Listening"
    ],
    "answer": 2,
    "explain": "WFD is an integrated Listening and Writing task and does not contribute to the Reading score."
  },
  {
    "q": "How many points does a blank Write From Dictation response earn?",
    "options": [
      "Half the sentence's words",
      "0.5 points",
      "-1 point",
      "0 points"
    ],
    "answer": 3,
    "explain": "A blank response contains no correctly spelled words, so it earns 0 points."
  },
  {
    "q": "Which habit best protects your spelling credit in Write From Dictation?",
    "options": [
      "Using one spelling convention and checking word endings",
      "Switching to American spelling for words you find easier",
      "Using your own phonetic spelling for long words",
      "Typing only the words you are certain are spelled correctly"
    ],
    "answer": 0,
    "explain": "Stay with one spelling convention and check endings during your quick review. Omitting uncertain words guarantees losing their points."
  },
  {
    "q": "You reach Write From Dictation with 3 minutes left and 4 items remaining. Roughly how long can you spend per item?",
    "options": [
      "About 20 seconds",
      "About 45 seconds",
      "About 90 seconds",
      "About 3 minutes"
    ],
    "answer": 1,
    "explain": "Three minutes divided across four items gives about 45 seconds per sentence, so type directly and check once."
  },
  {
    "q": "Why is writing a whole Write From Dictation sentence in longhand before typing a poor strategy?",
    "options": [
      "Longhand writing is forbidden during the Listening section",
      "Handwritten notes are scored instead of typed text",
      "It uses time needed for typing and checking the sentence",
      "It prevents you from hearing the sentence clearly"
    ],
    "answer": 2,
    "explain": "Note-taking is allowed, but transcribing the full sentence by hand doubles the work and eats into the 55–65 seconds per item."
  },
  {
    "q": "You type 'large' when the speaker said 'substantial'. How is your word scored?",
    "options": [
      "Full credit, because the meaning is close",
      "Half credit, because it is a synonym",
      "Negative credit, because the word is not an exact match",
      "No credit, because Write From Dictation scores the exact words"
    ],
    "answer": 3,
    "explain": "WFD awards points word by word against the spoken text, so a synonym earns nothing for that word."
  },
  {
    "q": "Why should you type Write From Dictation words in the order spoken?",
    "options": [
      "It keeps each word aligned with its expected position and aids recall",
      "The system automatically sorts out-of-order words into the correct sequence",
      "Alphabetical order earns bonus credit",
      "The task only scores the first and last words"
    ],
    "answer": 0,
    "explain": "Keeping spoken order helps each word match the expected sequence and makes grammar and meaning easier to rebuild."
  },
  {
    "q": "Does Write From Dictation have a word limit like Summarize Spoken Text?",
    "options": [
      "Yes, a strict 50–70 word limit like the written summary task",
      "No, you type the whole sentence you hear",
      "Yes, a 5–75 word limit",
      "Yes, a 16-word maximum"
    ],
    "answer": 1,
    "explain": "WFD has no word limit; you transcribe the complete sentence. Its sentences are short, but that is the input length, not a limit."
  },
  {
    "q": "How does Write From Dictation's Writing weighting compare with Summarize Spoken Text's?",
    "options": [
      "WFD is 5 percentage points lower (18% versus 23%)",
      "They carry the same Writing weighting",
      "WFD is 5 percentage points higher (23% versus 18%)",
      "WFD is 10 percentage points higher (23% versus 13%)"
    ],
    "answer": 2,
    "explain": "WFD contributes 23% of Writing and SST contributes 18%, so WFD is 5 percentage points higher. The 13% figure is WFD's Listening weight."
  },
  {
    "q": "Which other Listening task also contributes to the Writing score?",
    "options": [
      "Highlight Incorrect Words",
      "Multiple Choice, Multiple Answers",
      "Fill in the Blanks (Type In)",
      "Summarize Spoken Text"
    ],
    "answer": 3,
    "explain": "SST is the other Listening task scored for Writing, contributing 18% of Writing alongside WFD's 23%."
  },
  {
    "q": "How many times is each Write From Dictation sentence played?",
    "options": [
      "Once only",
      "Twice",
      "Up to three times",
      "As often as you choose"
    ],
    "answer": 0,
    "explain": "The audio plays once and cannot be replayed, so listen closely and begin typing promptly."
  },
  {
    "q": "How many Write From Dictation sentences usually appear in one PTE Academic Listening section?",
    "options": [
      "1 sentence",
      "3–4 sentences",
      "6–8 sentences",
      "10–12 sentences"
    ],
    "answer": 1,
    "explain": "WFD typically consists of 3–4 sentences at the end of Listening, which is why pacing 55–65 seconds per item matters."
  },
  {
    "q": "What should you do if you cannot recall the opening words of a Write From Dictation sentence?",
    "options": [
      "Skip the sentence entirely",
      "Wait for the recording to replay itself before you start typing anything",
      "Type a placeholder for the opening and continue with recalled words",
      "Type the words you recall in alphabetical order"
    ],
    "answer": 2,
    "explain": "Keep going in order with a plausible opening so the words you did catch can still score."
  },
  {
    "q": "How many points does a misspelled word earn in Write From Dictation?",
    "options": [
      "Half a point",
      "One point if the word is recognisable",
      "-1 point",
      "0 points"
    ],
    "answer": 3,
    "explain": "Only correctly spelled words earn a point. A misspelling gives 0 points and is not penalised further."
  },
  {
    "q": "Why should you attempt every Write From Dictation sentence even if you caught only part of it?",
    "options": [
      "Correct words earn a point and wrong words carry no penalty",
      "Unanswered questions receive a 50% penalty",
      "Partial responses are automatically scaled up to full marks",
      "Attempting all items improves your pronunciation score"
    ],
    "answer": 0,
    "explain": "Partial credit is awarded word by word, so typing the words you know can still earn points without risking deductions."
  },
  {
    "q": "What is the main risk of spending too long checking your first Write From Dictation sentence?",
    "options": [
      "The interface locks after one minute",
      "You lose time needed for later sentences at the end",
      "You might forget the spelling conventions you practised",
      "The system marks earlier edits invalid"
    ],
    "answer": 1,
    "explain": "WFD is the final block, so over-polishing one sentence can leave too little time for the remaining sentences."
  },
  {
    "q": "Which note-taking approach is best during a Write From Dictation sentence?",
    "options": [
      "Write every word in longhand before typing it",
      "Copy the sentence into a separate document first",
      "Jot a few cue words if needed, then type the full sentence",
      "Take no notes at all and type only the keywords you remember"
    ],
    "answer": 2,
    "explain": "A few cue words can help memory, but full longhand notes waste time and typing only keywords loses points."
  },
  {
    "q": "What is the maximum score for one Write From Dictation sentence?",
    "options": [
      "A single point for the whole sentence if complete",
      "5 points",
      "10 points",
      "1 point for each word in the sentence"
    ],
    "answer": 3,
    "explain": "There is no fixed cap per sentence: every correctly spelled word earns 1 point, so longer sentences carry more available points."
  },
  {
    "q": "A misspelled word in Write From Dictation reduces your credit in which scores?",
    "options": [
      "Both Listening and Writing",
      "Writing only",
      "Listening only",
      "Reading and Writing"
    ],
    "answer": 0,
    "explain": "WFD feeds both Listening and Writing, so each lost word hurts both integrated skill scores."
  },
  {
    "q": "Write From Dictation and Summarize Spoken Text together make up what share of the Writing score?",
    "options": [
      "28%",
      "41%",
      "36%",
      "50%"
    ],
    "answer": 1,
    "explain": "WFD contributes 23% of Writing and SST contributes 18%, giving 41% from Listening tasks combined."
  },
  {
    "q": "The speaker says 'in the long term'. Which typed phrase earns word credit?",
    "options": [
      "eventually, in due course",
      "over time, in the end",
      "in the long term",
      "long-term"
    ],
    "answer": 2,
    "explain": "Credit is given for the exact words spoken, not for paraphrases or shorter synonyms."
  },
  {
    "q": "How should punctuation be treated during Write From Dictation?",
    "options": [
      "Each comma earns one point",
      "Missing full stops each deduct one point from the sentence",
      "Punctuation must follow British conventions only",
      "Punctuation adds no points, so prioritise word spelling"
    ],
    "answer": 3,
    "explain": "Scoring is per word, so punctuation does not add points. Spend the time checking spelling and word endings."
  },
  {
    "q": "Which typed word contains a spelling error that would lose its point?",
    "options": [
      "goverment",
      "announcement",
      "policies",
      "decision"
    ],
    "answer": 0,
    "explain": "'goverment' is missing an n; the correct spelling is 'government', so the misspelled word earns 0 points."
  },
  {
    "q": "Why does grasping the meaning of a Write From Dictation sentence help your score?",
    "options": [
      "It lets you paraphrase the sentence for extra writing credit",
      "It helps you remember the sentence and rebuild unclear words",
      "It removes the need to check spelling",
      "Meaning is worth double the word credit"
    ],
    "answer": 1,
    "explain": "Meaning gives you a mental structure for the sentence, making it easier to recall words and reconstruct unclear ones accurately."
  },
  {
    "q": "How does Write From Dictation differ from Repeat Sentence?",
    "options": [
      "WFD is spoken and scored as a whole, while Repeat Sentence is typed and scored per word",
      "Both are typed and scored per word",
      "WFD is typed per word; Repeat Sentence is spoken and scored holistically",
      "Both are spoken and scored holistically"
    ],
    "answer": 2,
    "explain": "WFD is typed and earns partial credit for each correct word; Repeat Sentence is spoken and receives an overall speaking score."
  },
  {
    "q": "What happens if time expires before you type anything for the final Write From Dictation sentence?",
    "options": [
      "You still receive half credit for listening",
      "The item is skipped without affecting your score",
      "You receive credit if you took notes on paper",
      "You lose all points available for that sentence"
    ],
    "answer": 3,
    "explain": "Only typed words are scored, so an empty response earns 0 points and the available word credit is lost."
  },
  {
    "q": "Which practice method best builds Write From Dictation speed and accuracy?",
    "options": [
      "Typing short academic sentences from audio and comparing word by word",
      "Memorising long lists of difficult words and spellings without any audio",
      "Reading transcripts silently",
      "Writing essays on unfamiliar topics"
    ],
    "answer": 0,
    "explain": "Dictation practice with word-by-word comparison trains listening, typing speed and spelling at the same time."
  },
  {
    "q": "Which is a common timing trap in Write From Dictation?",
    "options": [
      "Typing with both hands",
      "Over-polishing one sentence and rushing the rest",
      "Leaving a space between words",
      "Checking your spelling carefully once at the end of each item"
    ],
    "answer": 1,
    "explain": "Over-polishing one sentence starves the remaining items of time; aim for roughly 55–65 seconds per sentence."
  },
  {
    "q": "How should contractions such as 'don't' be typed in Write From Dictation?",
    "options": [
      "Always expanded to 'do not'",
      "With a space, as 'do not'",
      "Exactly as spoken, as 'don't'",
      "In capital letters for clarity"
    ],
    "answer": 2,
    "explain": "Type the words exactly as heard; expanding a contraction changes the spoken word form."
  },
  {
    "q": "Why is self-checking spelling essential in Write From Dictation?",
    "options": [
      "The interface autocorrects British spelling but not American spelling",
      "Audio replays automatically if you make a typo",
      "Spelling errors are highlighted in red as you type",
      "The test interface has no spell-checker to flag errors"
    ],
    "answer": 3,
    "explain": "There is no automatic spell-check, so a quick visual check of endings and tricky words is your main defence."
  },
  {
    "q": "You have typed a Write From Dictation sentence and have 40 seconds left. What should you do?",
    "options": [
      "Check endings, small words and spelling once, then move on",
      "Rewrite the sentence from scratch",
      "Add carefully chosen punctuation marks for extra points",
      "Delete words you are unsure of"
    ],
    "answer": 0,
    "explain": "Use the remaining time for one focused check of endings, function words and spelling, then move to the next item."
  },
  {
    "q": "Which description best matches a Write From Dictation item?",
    "options": [
      "A 60–90 second academic lecture with one main claim",
      "A short academic sentence played once",
      "A discussion with three speakers",
      "A 180–280 word reading passage"
    ],
    "answer": 1,
    "explain": "WFD presents one short sentence of roughly 8–16 words, played once for exact transcription."
  },
  {
    "q": "Are you allowed to take notes during Write From Dictation?",
    "options": [
      "No, note-taking is banned in Listening",
      "Only before the audio begins",
      "Yes, on the erasable booklet, though typing comes first",
      "Only after you have submitted all of your Listening answers"
    ],
    "answer": 2,
    "explain": "The erasable booklet is available throughout Listening, but for WFD typing the sentence promptly matters more than lengthy notes."
  },
  {
    "q": "How can you remember a long Write From Dictation sentence more reliably?",
    "options": [
      "Memorise the first letter of every word in the sentence",
      "Repeat only the first three words",
      "Write it in full while it plays",
      "Focus on its meaning and grammatical structure"
    ],
    "answer": 3,
    "explain": "Meaning and grammar group the sentence into chunks, making the whole sentence easier to hold and reconstruct."
  },
  {
    "q": "How many full checks should you give a Write From Dictation sentence before moving on?",
    "options": [
      "One quick check, then move on",
      "At least four complete checks before moving on",
      "None, to save time",
      "Until the timer ends"
    ],
    "answer": 0,
    "explain": "One quick check catches most avoidable errors without stealing time from later sentences."
  },
  {
    "q": "Why should you glance at the remaining time during Write From Dictation?",
    "options": [
      "To calculate your projected final Writing percentage",
      "To pace yourself across the remaining sentences",
      "To decide which sentences to skip",
      "To wait for the audio to replay"
    ],
    "answer": 1,
    "explain": "Monitoring the clock helps you give every remaining sentence a fair share of your typing and checking time."
  },
  {
    "q": "What should you do if you hear an unfamiliar word you cannot spell confidently?",
    "options": [
      "Leave the rest of the sentence blank",
      "Stop and try every possible spelling until the timer ends",
      "Approximate its spelling from the sounds and keep moving",
      "Replace it with a simpler synonym"
    ],
    "answer": 2,
    "explain": "A sound-based guess may earn the point and costs nothing if wrong, while blanking the rest of the sentence loses certain points."
  },
  {
    "q": "Which task immediately precedes Write From Dictation in the Listening section?",
    "options": [
      "Summarize Spoken Text",
      "Fill in the Blanks (Type In)",
      "Multiple Choice, Single Answer",
      "Highlight Incorrect Words"
    ],
    "answer": 3,
    "explain": "Write From Dictation is the last Listening task, following Highlight Incorrect Words."
  },
  {
    "q": "Which statement best explains why Write From Dictation matters for the Writing score?",
    "options": [
      "Typed words earn Writing credit worth 23% of the Writing score",
      "It is worth 50% of the Writing score",
      "It affects Listening only",
      "It replaces the essay score"
    ],
    "answer": 0,
    "explain": "WFD is not part of the Writing section, yet its typed words contribute 23% of the Writing score."
  }
];

export default questions;
