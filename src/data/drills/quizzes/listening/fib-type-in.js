const questions = [
  {
    "q": "What share of the Listening score is Fill in the Blanks (Type In)?",
    "options": [
      "2%",
      "8%",
      "13%",
      "20%"
    ],
    "answer": 1,
    "explain": "FIB Type In is 8% of Listening. It is one of the higher-value objective listening tasks."
  },
  {
    "q": "What is the best way to approach Fill in the Blanks (Type In)?",
    "options": [
      "Type the words while listening and never review",
      "Note the missing words on the noteboard in order, then type them after the audio",
      "Type only the first and last missing words",
      "Write a summary of the recording instead"
    ],
    "answer": 1,
    "explain": "Typing while listening makes you miss the next gap. Jot the words in order on your noteboard, then confirm grammar and spelling before typing."
  },
  {
    "q": "What happens if you miss one gap word during the audio?",
    "options": [
      "The whole item scores 0",
      "Keep listening for later gaps, then make a grammar-based guess for the missed one",
      "Stop and wait for the audio to replay",
      "Type nothing for the remaining gaps"
    ],
    "answer": 1,
    "explain": "Each gap is scored independently. Keep following the audio, capture later words, then return to fill the missed gap with the most plausible word."
  },
  {
    "q": "Which clue set helps you confirm a missing word after the audio ends?",
    "options": [
      "Font size and paragraph length",
      "Grammar, collocation, subject–verb agreement, plural endings and tense",
      "The number of letters in nearby words",
      "The order in which the gaps appear only"
    ],
    "answer": 1,
    "explain": "Audio gives the word; syntax confirms it. Check part of speech, agreement, tense and collocation, then spell it carefully — endings and plurals matter."
  },
  {
    "q": "How long should one FIB Type In item take in total?",
    "options": [
      "About 15 seconds",
      "About 1–2 minutes",
      "About 5 minutes",
      "As long as needed to be perfect"
    ],
    "answer": 1,
    "explain": "Aim for roughly 1:15–1:50 per item: listen and note, type, check syntax and spelling, move on. Do not exhaust the Listening clock."
  },
  {
    "q": "How many Fill in the Blanks (Type In) items can appear in a Listening test?",
    "options": [
      "Two or three",
      "Exactly one",
      "Five to seven",
      "Ten to twelve"
    ],
    "answer": 0,
    "explain": "The Listening section contains 2–3 FIB Type In items, each built around a short recording."
  },
  {
    "q": "How long is the recording for a single FIB Type In item?",
    "options": [
      "5–10 seconds",
      "2–3 minutes",
      "30–60 seconds",
      "10–15 minutes"
    ],
    "answer": 2,
    "explain": "FIB Type In recordings run for about 30–60 seconds, after which you type and check the missing words."
  },
  {
    "q": "How much preparation time is shown before a FIB Type In recording begins?",
    "options": [
      "No preparation time",
      "7 seconds",
      "3 seconds",
      "30 seconds"
    ],
    "answer": 1,
    "explain": "Candidates get a 7-second preview before the audio starts, enough to skim the gapped text for topic and context."
  },
  {
    "q": "Which key moves the cursor from one FIB Type In gap to the next?",
    "options": [
      "Escape",
      "Enter",
      "Shift",
      "Tab"
    ],
    "answer": 3,
    "explain": "Pressing Tab moves between gaps, so you can enter each answer and then check them in order."
  },
  {
    "q": "According to Pearson's Score Guide and weighting report, which skill does Fill in the Blanks (Type In) contribute to?",
    "options": [
      "Listening only",
      "Listening and Writing",
      "Reading and Listening",
      "Reading, Listening and Writing"
    ],
    "answer": 0,
    "explain": "The Score Guide and weighting table attribute FIB Type In to Listening only. Plan your study time on that basis."
  },
  {
    "q": "How is each gap in Fill in the Blanks (Type In) scored?",
    "options": [
      "Two points for any word that fits the sentence grammatically",
      "One point only if every gap is correct",
      "One point for the exact word heard, spelled correctly",
      "Half a point for a close synonym"
    ],
    "answer": 2,
    "explain": "Each correctly spelled word from the recording earns one point for that gap; near-synonyms and misspellings do not."
  },
  {
    "q": "A FIB Type In item has five gaps. You correctly type and spell three of them. What is your score for the item?",
    "options": [
      "Five points",
      "Zero points, because the item is scored all-or-nothing",
      "Two points",
      "Three points"
    ],
    "answer": 3,
    "explain": "Each gap is scored independently at one point for a correctly spelled word, so three correct gaps earn three points."
  },
  {
    "q": "You type a word that fits the gap grammatically but is not the word spoken in the recording. How is that gap scored?",
    "options": [
      "Zero points, because the exact word is required",
      "Half a point for a grammatical fit",
      "One point, because the completed sentence reads correctly",
      "Two points if it is spelled correctly"
    ],
    "answer": 0,
    "explain": "FIB Type In awards a point only for the word actually heard, spelled correctly; a grammatically valid synonym does not match the audio key."
  },
  {
    "q": "You hear the correct word but type it with a spelling mistake. What happens?",
    "options": [
      "The gap earns zero points",
      "The gap still earns one point",
      "The whole item earns zero",
      "One point is deducted from another gap"
    ],
    "answer": 0,
    "explain": "Spelling must be correct for the point to count, but only that gap is affected; there is no penalty on other gaps."
  },
  {
    "q": "What is the marking rule for incorrect or blank answers in FIB Type In?",
    "options": [
      "Each error subtracts one point from the total earned in the item",
      "Two wrong gaps cancel out one correct answer in the same item",
      "No negative marking; a wrong or blank gap simply earns zero",
      "Blank gaps score higher than wrong ones"
    ],
    "answer": 2,
    "explain": "FIB Type In has no negative marking, so a wrong answer cannot reduce points earned for other gaps."
  },
  {
    "q": "Why should you fill every gap in FIB Type In, even with a guess?",
    "options": [
      "Guesses are not scored, but they improve your vocabulary rating",
      "A blank gap is penalised twice",
      "The test requires gaps to be filled before the audio",
      "No penalty for a wrong answer, so a guess can only help"
    ],
    "answer": 3,
    "explain": "With one point per correct gap and no deductions, leaving a gap blank guarantees zero while a guess may earn a point."
  },
  {
    "q": "What is the recommended use of the 7 seconds before the FIB Type In audio?",
    "options": [
      "Skim the gapped text for topic and likely word types",
      "Type possible answers into every gap",
      "Memorise the entire transcript word for word before listening",
      "Read options from the previous task"
    ],
    "answer": 0,
    "explain": "The preview is for context building: identify the topic and repeated terms, and anticipate whether gaps need nouns, verbs or adjectives."
  },
  {
    "q": "Why is it better to note missing words on the noteboard than to type them during the recording?",
    "options": [
      "The answer boxes stay locked until the audio has completely ended",
      "Notes are scored for organisation",
      "Typing splits attention and can make you miss the next word",
      "Typing while the recording plays is not technically possible on the test"
    ],
    "answer": 2,
    "explain": "Jotting words in order keeps your ears on the recording; you then type and check them after the audio ends."
  },
  {
    "q": "When should you normally type your FIB Type In answers into the gaps?",
    "options": [
      "Only before the recording starts, while the preview is displayed",
      "After the audio ends, using ordered notes and grammar checks",
      "Only after clicking Next to leave the current item",
      "While the next listening item is playing its recording"
    ],
    "answer": 1,
    "explain": "The boxes stay editable after the audio, so record words on the noteboard first, then type and check endings and spelling."
  },
  {
    "q": "Why should you number your noteboard notes during a FIB Type In recording?",
    "options": [
      "To submit your notes to Pearson for extra credit at the end",
      "To calculate your score before the audio ends",
      "Because the gaps appear in random order",
      "To match each word to its gap in sequence"
    ],
    "answer": 3,
    "explain": "The missing words are heard in gap order, so numbered shorthand prevents mix-ups when you type them after the audio."
  },
  {
    "q": "Which ending types should you listen for carefully in FIB Type In?",
    "options": [
      "Plural, past-tense and suffix endings such as -ing",
      "Only capital letters at the start of a new sentence",
      "Only prefixes",
      "Only strongly stressed syllables spoken by the speaker"
    ],
    "answer": 0,
    "explain": "Small endings carry meaning and marks: a missing plural -s or past-tense -ed turns a correct word into an incorrect one."
  },
  {
    "q": "Approximately how much of the Listening clock should two or three FIB Type In items take?",
    "options": [
      "About 15–20 minutes",
      "About 30 seconds",
      "About 2.5–4 minutes",
      "About 10 minutes"
    ],
    "answer": 2,
    "explain": "At roughly 1:15–1:50 per item, two or three FIB Type In items should occupy only about 2.5–4 minutes of the shared Listening timer."
  },
  {
    "q": "A candidate spends two minutes checking one FIB Type In item. Why is this a problem?",
    "options": [
      "Checking is only permitted before the audio recording actually begins",
      "The software locks the keyboard after sixty seconds of checking",
      "Extra checking time reduces the item's official weighting",
      "Shared Listening time is lost for later high-value tasks"
    ],
    "answer": 3,
    "explain": "Listening runs on one overall timer; lingering on a low-number task can leave too little time for the high-value Write From Dictation items at the end."
  },
  {
    "q": "How many FIB Type In items, and what share of the Listening score, are typical?",
    "options": [
      "5–6 items, 8% of Listening",
      "2–3 items, 8% of Listening",
      "2–3 items, 20% of Listening",
      "1 item, 2% of Listening"
    ],
    "answer": 1,
    "explain": "A typical test has 2–3 FIB Type In items and the task carries about 8% of the Listening score."
  },
  {
    "q": "How does FIB Type In compare with Select Missing Word in Listening weighting?",
    "options": [
      "They carry exactly the same indicative weight in Listening",
      "About eight times as much (8% versus 1%)",
      "Select Missing Word carries more because it is integrated",
      "About twice as much (8% versus 4%)"
    ],
    "answer": 1,
    "explain": "FIB Type In is 8% of Listening while Select Missing Word is about 1%, so FIB Type In is roughly eight times more valuable."
  },
  {
    "q": "Which other Listening task carries the same indicative weighting as FIB Type In (8%)?",
    "options": [
      "Select Missing Word",
      "Write From Dictation",
      "Highlight Incorrect Words",
      "Highlight Correct Summary"
    ],
    "answer": 2,
    "explain": "Both FIB Type In and Highlight Incorrect Words are weighted at about 8% of Listening; WFD is 13% and HCS 2%."
  },
  {
    "q": "What combined share of Listening do FIB Type In and Highlight Incorrect Words carry?",
    "options": [
      "3%",
      "8%",
      "21%",
      "16%"
    ],
    "answer": 3,
    "explain": "At roughly 8% each, FIB Type In and Highlight Incorrect Words together account for about 16% of Listening."
  },
  {
    "q": "What share of Listening do FIB Type In, Highlight Incorrect Words and Write From Dictation carry together?",
    "options": [
      "29%",
      "16%",
      "21%",
      "39%"
    ],
    "answer": 0,
    "explain": "Their indicative weights are 8%, 8% and 13%, which add up to about 29% of Listening — a substantial share of the section."
  },
  {
    "q": "How does FIB Type In weighting compare with Highlight Correct Summary in the Listening score?",
    "options": [
      "Both are worth exactly 2% of the Listening score",
      "Highlight Correct Summary is worth more in Listening",
      "FIB Type In is worth roughly four times as much",
      "They are equal at about 8% of Listening each"
    ],
    "answer": 2,
    "explain": "FIB Type In carries about 8% of Listening against HCS's 2%, so it deserves more preparation time."
  },
  {
    "q": "Why is FIB Type In considered high-value compared with most other objective Listening tasks?",
    "options": [
      "It is the only Listening task scored on a 0–90 scale",
      "It contributes to three skill scores at the same time",
      "It has no time limit and can be completed at leisure",
      "Its 8% weight exceeds HCS and Select Missing Word"
    ],
    "answer": 3,
    "explain": "FIB Type In's 8% puts it among the heavier objective Listening tasks, well above HCS (2%), MCSA (2%) and Select Missing Word (1%)."
  },
  {
    "q": "Which sequence matches the official Listening task order around FIB Type In?",
    "options": [
      "Highlight Correct Summary → FIB Type In → Multiple Choice, Multiple Answers",
      "Multiple Choice, Multiple Answers → FIB Type In → Highlight Correct Summary",
      "FIB Type In → Multiple Choice, Multiple Answers → Summarize Spoken Text",
      "Select Missing Word → FIB Type In → Write From Dictation"
    ],
    "answer": 1,
    "explain": "In Part 3 Listening, FIB Type In follows Multiple Choice, Multiple Answers and precedes Highlight Correct Summary."
  },
  {
    "q": "According to task instructions, how many words should you normally enter in each FIB Type In gap?",
    "options": [
      "One word",
      "Two or three words",
      "As many as fit the sentence",
      "A full phrase or clause"
    ],
    "answer": 0,
    "explain": "Pearson's instruction asks for the single missing word in each gap, so do not insert a phrase even if one seems to fit."
  },
  {
    "q": "What is visible on screen before the FIB Type In recording plays?",
    "options": [
      "Only four answer choices, with no passage displayed on the screen",
      "A blank noteboard with no text",
      "Transcript with numbered gaps where words are missing",
      "The full audio script with all answers underlined"
    ],
    "answer": 2,
    "explain": "The gapped transcript appears during the 7-second preview and stays on screen, so you can follow it while listening."
  },
  {
    "q": "In what order do the missing words appear in a FIB Type In recording?",
    "options": [
      "In reverse order from the last gap to the first",
      "Alphabetically",
      "In random order unrelated to the text",
      "In the same order as the gaps in the text"
    ],
    "answer": 3,
    "explain": "The recording follows the text, so the words for the gaps are heard in sequence and numbered notes should follow that order."
  },
  {
    "q": "After finishing a FIB Type In item, what should you do next within a few seconds?",
    "options": [
      "Check endings and spelling, then click Next",
      "Close the browser and reopen it to reset the item",
      "Wait for the recording to replay automatically before moving on",
      "Click Next before typing any answers into the gaps"
    ],
    "answer": 0,
    "explain": "There is no replay; after a short check of grammar and spelling, click Next promptly to protect time for the remaining items."
  },
  {
    "q": "Once you click Next after a FIB Type In item, can you return to change an answer?",
    "options": [
      "Yes, at any time before the section ends",
      "Yes, by clicking Back within ten seconds",
      "No, Listening items move forward only",
      "Only if you flag the item"
    ],
    "answer": 2,
    "explain": "PTE Listening does not allow returning to previous items after Next, so check each FIB Type In answer before leaving it."
  },
  {
    "q": "How does FIB Type In differ from Reading's Fill in the Blanks (Dropdown) and (Drag and Drop) tasks?",
    "options": [
      "It gives candidates five words to drag into each gap from a bank",
      "It is scored only on grammar rather than on exact words",
      "It is worth more than all other Listening tasks combined",
      "You type words from the audio instead of choosing from a bank"
    ],
    "answer": 3,
    "explain": "In FIB Type In the answers come from the audio and are typed from memory; Reading FIB tasks provide option banks."
  },
  {
    "q": "Why should you avoid writing a grammatically valid phrase that is longer than the missing word?",
    "options": [
      "Extra words do not match the single-word audio key and can cost the point",
      "Phrases are allowed only in the first gap",
      "The keyboard disables the space bar",
      "Longer answers are always accepted"
    ],
    "answer": 1,
    "explain": "Each gap expects the one word heard; adding words creates a mismatch with the accepted answer even if the sentence reads well."
  },
  {
    "q": "What should you do if you are unsure how to spell a word you heard?",
    "options": [
      "Type your best guess; a misspelling scores zero for that gap only",
      "Leave the gap completely blank to avoid any possibility of a penalty",
      "Restart the recording",
      "Type it in capitals so spelling is ignored"
    ],
    "answer": 0,
    "explain": "There is no negative marking, so a best guess can only help; leaving the gap blank guarantees zero for it."
  },
  {
    "q": "Which listening habit is most likely to cause a candidate to miss several FIB Type In gaps?",
    "options": [
      "Skimming the text carefully before the audio begins",
      "Writing shorthand notes in gap order on the noteboard during the audio",
      "Typing full answers while the audio continues playing",
      "Checking subject–verb agreement after the audio ends"
    ],
    "answer": 2,
    "explain": "Typing during the audio shifts attention away from the speaker; noting words first keeps you synchronised with the next gap."
  },
  {
    "q": "What should your notes for a FIB Type In item capture?",
    "options": [
      "Only the first letter of each word in order",
      "Your translation of the whole passage into your own language",
      "The speaker's accent and tone",
      "Gap words in order, including endings such as -s or -ed"
    ],
    "answer": 3,
    "explain": "Brief ordered notes with the exact ending give you enough to reconstruct each word after the recording, when grammar can help."
  },
  {
    "q": "A FIB Type In item has four gaps. What is the maximum score for the item?",
    "options": [
      "Four points, one per gap",
      "Two points, one for each half",
      "One point for the whole item",
      "Eight points"
    ],
    "answer": 0,
    "explain": "Scoring is one point per correctly spelled missing word, so a four-gap item has a maximum of four points."
  },
  {
    "q": "If an item has five gaps and you leave two blank, why should you fill those two with guessed words?",
    "options": [
      "A blank counts as two errors, while a guess counts as only one",
      "Guessed words improve your Writing score as well as Listening",
      "No negative marking, so a guess may earn a point",
      "Blank gaps are blocked from review at the end of the item"
    ],
    "answer": 2,
    "explain": "With no penalty for wrong answers, any plausible guess has a chance of scoring, whereas a blank is certain to score zero."
  },
  {
    "q": "What should you do during the 7-second preview if the text contains a clearly repeated technical noun?",
    "options": [
      "Type it into every gap immediately",
      "Ignore it and focus only on the first gap in the text",
      "Translate it into your first language before the recording starts",
      "Expect it to reappear and use it as a listening anchor"
    ],
    "answer": 3,
    "explain": "Repeated nouns and proper terms reveal the topic and often surround gaps, so they help you predict and catch missing words."
  },
  {
    "q": "Why does FIB Type In reward careful post-audio checking?",
    "options": [
      "The audio is replayed during the checking phase",
      "A missing ending can turn a heard word into a zero",
      "The software awards bonus points for correct grammar",
      "Checking pauses the shared Listening timer while you type"
    ],
    "answer": 1,
    "explain": "Automated marking requires the exact correctly spelled word; checking endings and spelling against the sentence catches affordable errors before moving on."
  },
  {
    "q": "In the usual pacing guide, how long should the post-audio check take at most?",
    "options": [
      "35–40 seconds",
      "About 3 minutes",
      "About 10 seconds",
      "About 5 minutes"
    ],
    "answer": 0,
    "explain": "A cap of roughly 35–40 seconds for typing and checking keeps each FIB Type In item near 1:15–1:50 including its 30–60 second recording."
  },
  {
    "q": "Which statement about FIB Type In and the Listening timer is correct?",
    "options": [
      "Each FIB Type In item has its own separate countdown timer",
      "The timer stops whenever you type a letter on the keyboard",
      "The item uses the shared Listening timer, so pace matters",
      "There is no timer that applies during FIB Type In items"
    ],
    "answer": 2,
    "explain": "Listening runs on one overall clock; every second spent checking one item reduces the time available for later, higher-value items."
  },
  {
    "q": "What should you do first after the FIB Type In recording finishes?",
    "options": [
      "Immediately click Next without reviewing any answers",
      "Erase all notes before typing anything",
      "Wait for the score to appear on the screen",
      "Type your noted words in gap order and check them"
    ],
    "answer": 3,
    "explain": "Move your ordered notes into the gaps promptly, using syntax, tense and collocation to confirm each word's form."
  },
  {
    "q": "Which candidate is most likely to score well on FIB Type In?",
    "options": [
      "One who notes words in order, fills every gap and checks endings",
      "One who types every answer during the audio and never checks endings",
      "One who leaves unfamiliar gaps blank to avoid errors",
      "One who writes full phrases instead of single words"
    ],
    "answer": 0,
    "explain": "The task rewards full attempts, accurate order and exact spelling; this routine captures all three."
  },
  {
    "q": "A candidate has 20 seconds left in the Listening section and one FIB Type In gap still blank. What should they do?",
    "options": [
      "Leave it blank to avoid any chance of a penalty",
      "Spend the time rereading the whole transcript from the beginning",
      "Change several earlier correct answers to be safe",
      "Type the most plausible sentence-fitting word immediately"
    ],
    "answer": 3,
    "explain": "With no negative marking, filling the gap with a grammar-fitting guess is better than losing the chance to earn a point."
  }
];

export default questions;
