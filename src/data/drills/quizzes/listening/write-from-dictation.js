const questions = [
  {
    "q": "What share of Listening and Writing does Write From Dictation carry?",
    "options": [
      "23% of Listening and 13% of Writing",
      "13% of Listening and 23% of Writing",
      "10% of Listening and 18% of Writing",
      "18% of Listening and 28% of Writing"
    ],
    "answer": 1,
    "explain": "WFD is worth 13% of Listening and 23% of Writing. It is the single biggest Listening-section contributor to Writing."
  },
  {
    "q": "In Listening, how are Write From Dictation words credited?",
    "options": [
      "2 points per sentence for accurate meaning",
      "1 point per sentence, minus 1 per missing word",
      "1 point per sentence only when every word is correct",
      "1 point per correctly spelled word, with partial credit"
    ],
    "answer": 3,
    "explain": "Every correctly spelled word in the right place earns 1 point on both Listening and Writing. There is no negative marking for errors."
  },
  {
    "q": "What is the safest routine when the sentence plays?",
    "options": [
      "Wait for the next prompt to repeat the sentence before you begin typing anything at all on screen",
      "Write nothing and memorise until the audio ends",
      "Type while listening or use shorthand, then reconstruct every word and check endings",
      "Type only the words you are certain of"
    ],
    "answer": 2,
    "explain": "Use the approach that captures the most words without losing the end. Then reconstruct grammar, articles, plurals and prepositions before moving on."
  },
  {
    "q": "How much of the Listening section should you leave for WFD?",
    "options": [
      "Roughly 3.5–4 minutes near the end",
      "About 30 seconds",
      "About 10 minutes",
      "No time — WFD is untimed"
    ],
    "answer": 0,
    "explain": "Reserve 3.5–4 minutes at the end for the WFD block. If less remains, stop polishing earlier items and start typing WFD answers."
  },
  {
    "q": "You are unsure whether the speaker said 'affect' or 'effect'. What is the best action?",
    "options": [
      "Stop the sentence and wait for a replay",
      "Write both words side by side and decide later which one fits the sentence grammar",
      "Decide from the sentence's grammar (verb vs noun) and type the word immediately",
      "Leave the word out entirely"
    ],
    "answer": 2,
    "explain": "Use the sentence structure: 'affect' is usually a verb and 'effect' a noun. Type your best decision immediately — a missing word guarantees zero, while a sensible choice may earn the point."
  },
  {
    "q": "In Write From Dictation, what happens if one word in your sentence is misspelled?",
    "options": [
      "Only that word loses its point; the other correct words still score",
      "The Writing score is removed for that item while Listening still awards partial credit",
      "The entire sentence scores zero",
      "A penalty is subtracted for the misspelling"
    ],
    "answer": 0,
    "explain": "WFD awards points word by word with no negative marking, so a single spelling error does not cancel the correctly spelled words."
  },
  {
    "q": "How many times can you hear the Write From Dictation sentence?",
    "options": [
      "Twice, with a pause in between",
      "Once only, before you type your answer",
      "Three times, including a final repeat",
      "As many times as you like within the timer"
    ],
    "answer": 1,
    "explain": "Each WFD sentence is played once, so capture as much as possible on the single hearing and reconstruct afterwards."
  },
  {
    "q": "Which action earns credit on a Write From Dictation item?",
    "options": [
      "Typing a summary of the sentence in your own words",
      "Typing only the main content words correctly",
      "Typing a synonym that keeps the original meaning",
      "Typing the exact word the speaker used in the right position and spelling it correctly"
    ],
    "answer": 3,
    "explain": "Scoring is word-specific: exact, correctly spelled words in the spoken order earn points, while synonyms and omissions do not."
  },
  {
    "q": "In Write From Dictation, what is the effect of typing an extra word that the speaker did not say?",
    "options": [
      "It causes the whole answer to be rejected by the scoring system and scores zero",
      "It deducts one point from the item",
      "It doubles the score of the next correct word",
      "It earns nothing and wastes checking time, though no points are deducted"
    ],
    "answer": 3,
    "explain": "There is no negative marking on WFD, but extra words add no credit and take time away from accurate transcription."
  },
  {
    "q": "Why is paraphrasing a Write From Dictation sentence a poor strategy?",
    "options": [
      "Paraphrasing changes the sentence's grammar score to full marks while word credit is lost",
      "Only the exact words spoken are scored, so synonyms earn no points",
      "The software compares synonyms automatically",
      "Paraphrasing is required to show understanding"
    ],
    "answer": 1,
    "explain": "WFD is a dictation test, not a summary task: the marker compares your words with the original sentence."
  },
  {
    "q": "You cannot recall a word in the middle of a Write From Dictation sentence. What should you do?",
    "options": [
      "Leave a gap, keep typing, then rebuild the word from grammar and collocation",
      "Skip the whole sentence and move to the next item",
      "Write the first word that rhymes with it and move on",
      "Stop typing until the word comes back to you, then resume from where you stopped"
    ],
    "answer": 0,
    "explain": "Capturing the rest preserves the words you know, and the sentence's grammar often supplies the missing word during the check."
  },
  {
    "q": "Why is jotting the first letters of words on the erasable booklet useful during Write From Dictation?",
    "options": [
      "It replaces the need to check word endings",
      "It is required by the PTE scoring engine",
      "It keeps pace with the audio and gives you cues to rebuild the full words afterwards",
      "It lets you avoid typing the sentence later"
    ],
    "answer": 2,
    "explain": "Brief shorthand preserves more words under time pressure, and the initials act as retrieval cues when you reconstruct the sentence."
  },
  {
    "q": "You fall behind while typing a Write From Dictation sentence. What is the best recovery?",
    "options": [
      "Note the first letters of lagging words, keep listening, then rebuild the sentence",
      "Stop listening and finish typing the words you have, then move on to the next item quickly",
      "Restart the audio to hear the missed section",
      "Type only the final three words of the sentence"
    ],
    "answer": 0,
    "explain": "Abandoning the audio loses the rest of the sentence; shorthand keeps the remaining words and listening intact for later reconstruction."
  },
  {
    "q": "Which behaviour is most likely to lower your Write From Dictation score even though you understood the sentence?",
    "options": [
      "Pausing to check an ending after the audio ends, which is always safe",
      "Using one spelling convention consistently",
      "Omitting small words and endings while copying only the meaning",
      "Typing a slightly uncertain spelling of a heard word"
    ],
    "answer": 2,
    "explain": "Skipping articles, prepositions and endings loses a point for each omitted word; a reasoned attempt at spelling risks nothing extra."
  },
  {
    "q": "Which feature of your typed Write From Dictation answer is actually scored?",
    "options": [
      "The neatness of any handwritten notes",
      "Each correctly spelled word in the correct position",
      "The number of complex vocabulary items you use",
      "The punctuation marks included in the answer"
    ],
    "answer": 1,
    "explain": "WFD credit depends on correctly spelled words placed in the spoken order; punctuation and style are not what is scored."
  },
  {
    "q": "A candidate runs out of time and leaves the final Write From Dictation item blank. Why is this costly?",
    "options": [
      "The blank only affects the Writing score",
      "A blank WFD item costs one point in total",
      "The blank is replaced by an automatic answer",
      "Every untyped word loses credit in both Listening and Writing"
    ],
    "answer": 3,
    "explain": "WFD feeds both sections heavily, so leaving a sentence blank forfeits points twice over for every missing word."
  },
  {
    "q": "Why should you never leave a Write From Dictation item blank even when unsure?",
    "options": [
      "Blank answers are randomly assigned partial credit from the words remaining in the sentence",
      "Only blank answers can be replayed later",
      "There is no negative marking, so any correctly typed word can still earn points",
      "A blank is treated as a penalty against the Writing score"
    ],
    "answer": 2,
    "explain": "Since wrong words are not penalised, typing your best reconstruction gives a chance of credit at no cost."
  },
  {
    "q": "What is the best time allocation per item in the final Write From Dictation block?",
    "options": [
      "As long as needed, since WFD is untimed",
      "Three to four minutes per sentence",
      "About ten seconds per sentence",
      "About one minute: listen, type, make one focused check and move on"
    ],
    "answer": 3,
    "explain": "Roughly a minute per item keeps the final block on track while leaving time for one quick accuracy check."
  },
  {
    "q": "You have four minutes left for four Write From Dictation items. What should you do?",
    "options": [
      "Give each item about a minute, typing at once and not over-polishing",
      "Spend two minutes on the first two and rush the remaining items at the end",
      "Skip the first item to save time for the last",
      "Write each sentence in the booklet before typing it"
    ],
    "answer": 0,
    "explain": "Even pacing ensures every item gets an attempt and a short check instead of one sentence being perfected while others are lost."
  },
  {
    "q": "You are near the end of the Listening section and fear you cannot finish both remaining Write From Dictation items. What is the best move?",
    "options": [
      "Leave both blank to avoid typing errors",
      "Attempt both items by typing the key words you hear in each",
      "Wait for the timer to reset before answering",
      "Complete the first item perfectly and leave the second blank to save checking time"
    ],
    "answer": 1,
    "explain": "Every correctly typed word can earn credit, so giving each remaining item an attempt beats sacrificing one for a flawless other."
  },
  {
    "q": "Why must you type Write From Dictation words in the order you heard them?",
    "options": [
      "Order matters only for the Writing component",
      "Scoring compares words in sequence, so order matters for credit",
      "Alphabetical order is easier to check",
      "Only the first half of the sentence is scored"
    ],
    "answer": 1,
    "explain": "WFD compares your answer with the original sentence word by word, so words placed out of order will not match their positions."
  },
  {
    "q": "The sentence context calls for a possessive before a noun, and the speaker uses the sound /ðeə/. Which spelling should you type?",
    "options": [
      "their",
      "there",
      "they're",
      "thier"
    ],
    "answer": 0,
    "explain": "The possessive determiner before a noun is 'their'; using grammar and meaning resolves homophones that sound alike."
  },
  {
    "q": "Why should you check the ends of nouns and verbs right after the Write From Dictation audio ends?",
    "options": [
      "Endings change the sentence's topic score",
      "Endings must be written in capital letters",
      "Endings are the only words that are scored, so content words can be skipped",
      "Dropped plural -s, -ed or -ing endings each cost a word point"
    ],
    "answer": 3,
    "explain": "Typists often hear the word but omit its ending; because each word must be spelled correctly, checking endings recovers easy points."
  },
  {
    "q": "Which habit helps protect your Write From Dictation spelling score?",
    "options": [
      "Replace words you cannot spell with simpler synonyms",
      "Mix British and American spellings freely for variety",
      "Use one spelling convention consistently and double-check tricky words before submitting",
      "Shorten difficult words to their first few letters"
    ],
    "answer": 2,
    "explain": "Consistent spelling and a quick check of difficult words prevent avoidable per-word spelling errors."
  },
  {
    "q": "Which type of word is easiest to drop when typing a Write From Dictation sentence quickly?",
    "options": [
      "Long technical nouns at the end of the sentence, where memory often fades",
      "Words with capital letters at the start",
      "Words with three or more syllables",
      "Short function words such as articles, auxiliaries and prepositions"
    ],
    "answer": 3,
    "explain": "Speakers rush through unstressed function words, and typists often skip them; they still count as individual words for scoring."
  },
  {
    "q": "Why should you keep listening until the very last word of the Write From Dictation sentence?",
    "options": [
      "The audio repeats only the final phrase",
      "Earlier words are deleted from your answer at the end if you keep editing",
      "The final words are still scored and are easy to miss while checking",
      "The final word is worth double points"
    ],
    "answer": 2,
    "explain": "Checking mid-sentence while the audio continues causes the closing words to be lost, and every one of them carries a point."
  },
  {
    "q": "What should you do immediately before submitting a Write From Dictation answer?",
    "options": [
      "Add extra academic words to show range",
      "Make one quick pass for missing words, endings and articles, then move on",
      "Rewrite the sentence in your own words",
      "Delete any words you are unsure of"
    ],
    "answer": 1,
    "explain": "A single focused check catches omissions and endings; deleting uncertain words or paraphrasing throws away possible credit."
  },
  {
    "q": "Which Write From Dictation error costs the most points in total?",
    "options": [
      "Leaving words out, because each one loses credit in both sections",
      "Putting a full stop in the wrong place, which breaks the sentence structure",
      "Starting the sentence with a lowercase letter",
      "Typing a word in capitals for emphasis"
    ],
    "answer": 0,
    "explain": "Each missing word forgoes its point in both sections, whereas punctuation and capitalisation do not determine WFD word credit."
  },
  {
    "q": "A 12-word Write From Dictation sentence is typed with 9 correctly spelled words. How many raw Listening points does it earn?",
    "options": [
      "9",
      "3",
      "6",
      "12"
    ],
    "answer": 0,
    "explain": "WFD gives one Listening point for each correctly spelled word, so 9 accurate words earn 9."
  },
  {
    "q": "A candidate types 10 words correctly, misspells 1 word and omits 1 spoken word. What is the raw Listening score for the item?",
    "options": [
      "12",
      "10",
      "9",
      "11"
    ],
    "answer": 1,
    "explain": "Only the 10 correctly spelled words earn points; the misspelled and omitted words each simply earn zero."
  },
  {
    "q": "Which two areas of language does Write From Dictation most directly assess?",
    "options": [
      "Reading speed together with essay organisation",
      "Speaking fluency together with pronunciation and oral grammar under time pressure in a retell",
      "Listening accuracy together with spelling and sentence-level grammar in Writing",
      "Vocabulary range together with summarising skill"
    ],
    "answer": 2,
    "explain": "WFD integrates careful listening with accurate written transcription, which is why it feeds both Listening and Writing scores."
  },
  {
    "q": "Why does Write From Dictation's position at the end of Listening matter for time management?",
    "options": [
      "The final task is not timed, so lateness is harmless",
      "Earlier tasks stop being scored once the final block of the section begins",
      "It is worth the fewest points in Listening",
      "Its heavy weighting means arriving late hurts both Listening and Writing"
    ],
    "answer": 3,
    "explain": "Because WFD is worth 13% of Listening and 23% of Writing, rushing earlier tasks and losing WFD time is doubly expensive."
  },
  {
    "q": "What is the best use of the erasable booklet during Write From Dictation?",
    "options": [
      "List synonyms for words you might need later",
      "Write the complete sentence neatly before typing it",
      "Jot brief shorthand such as initials or endings to hold the sentence, then type the full words",
      "Copy the question instructions for reference"
    ],
    "answer": 2,
    "explain": "Shorthand keeps pace with the single audio play; writing full sentences in the booklet wastes the typing time."
  },
  {
    "q": "Should you write the whole Write From Dictation sentence in the booklet before typing it?",
    "options": [
      "Yes, because handwriting is scored alongside typing and can earn extra spelling credit",
      "No, because writing everything twice burns time you need to finish the block",
      "Yes, because typed answers cannot be edited",
      "Yes, because the audio waits for you to finish"
    ],
    "answer": 1,
    "explain": "Transcribing twice doubles the workload under a tight clock; type directly, using the booklet only for quick cues."
  },
  {
    "q": "You hear an unfamiliar word in Write From Dictation. What is the best approach?",
    "options": [
      "Sound it out using the sentence's grammar and type your best spelling immediately",
      "Type a familiar synonym in its place",
      "Write the first letter only and abandon the sentence",
      "Leave a dash and move on without returning"
    ],
    "answer": 0,
    "explain": "A reasoned spelling attempt can still earn the word point, whereas a gap or synonym cannot; grammar helps narrow plausible forms."
  },
  {
    "q": "You realise you missed the opening words of a Write From Dictation sentence. What should you do?",
    "options": [
      "Wait for the audio to restart from the beginning",
      "Skip the item because the sentence cannot score",
      "Type a generic opening phrase that fits any sentence and hope it matches the audio",
      "Type from the first word you caught, then rebuild the opening from grammar"
    ],
    "answer": 3,
    "explain": "Partial answers still earn per-word credit, and the remaining phrase often reveals the grammatical shape of the opening."
  },
  {
    "q": "Which punctuation approach is best for Write From Dictation?",
    "options": [
      "Add commas and semicolons generously to show range",
      "Leave out all capital letters to save keystrokes",
      "Punctuate only if the speaker pauses clearly",
      "Capitalise the first word and use a simple final full stop without spending time on punctuation"
    ],
    "answer": 3,
    "explain": "Punctuation is not what earns WFD points, so keep sentence conventions simple and spend the saved time on words and endings."
  },
  {
    "q": "What happens if you type only the key content words of a Write From Dictation sentence?",
    "options": [
      "Every omitted word loses its point, so the score drops sharply",
      "Only the Writing score is affected, not Listening",
      "The software expands keywords into a full sentence",
      "You receive full content marks for identifying the main ideas of the sentence"
    ],
    "answer": 0,
    "explain": "WFD scores every word, so a keyword outline forfeits points for all the words left out even if the gist is correct."
  },
  {
    "q": "Why is subject–verb agreement worth checking in Write From Dictation?",
    "options": [
      "Subject–verb agreement has no effect on WFD word credit",
      "A missing -s or wrong verb form makes that word incorrect and loses the point",
      "Agreement errors cancel the entire sentence score in both Listening and Writing components",
      "Only the Grammar section of the test checks agreement"
    ],
    "answer": 1,
    "explain": "Each typed word must match the spoken word exactly, so an omitted plural or tense ending costs the point for that word."
  },
  {
    "q": "You are unsure whether the speaker said 'a' or 'the' before a noun in Write From Dictation. What is the safest approach?",
    "options": [
      "Leave the article out to avoid a penalty",
      "Type both articles together to cover the options",
      "Type the article that fits the sentence's grammar and keep moving",
      "Stop and wait for the replay before continuing, since the article must be exact"
    ],
    "answer": 2,
    "explain": "Omitting the word guarantees no credit, and there is no penalty for a wrong attempt, so a grammatically sensible choice is the best gamble."
  },
  {
    "q": "During the Write From Dictation check, you notice you typed 'develop' where the speaker said 'developed'. What should you do?",
    "options": [
      "Delete the word to avoid a penalty, because a missing word is safer than a wrong form",
      "Change it to 'developed', because word forms must match the audio",
      "Add 'ed' as a separate word after it",
      "Leave it, because the meaning is unchanged"
    ],
    "answer": 1,
    "explain": "The typed word must match the spoken form exactly, so restoring the missing -ed recovers the point for that word."
  },
  {
    "q": "How does Write From Dictation differ from a single-answer Listening multiple-choice item?",
    "options": [
      "It includes negative marking for incorrect words",
      "It gives no credit unless the whole sentence is perfect, with no partial marks",
      "It awards partial credit for each correctly spelled word",
      "It is scored only in the Writing section"
    ],
    "answer": 2,
    "explain": "WFD is a word-by-word production task with partial credit, so accurate fragments still contribute to the score."
  },
  {
    "q": "Why should you avoid pre-typing a memorised sentence on Write From Dictation?",
    "options": [
      "Memorised sentences are detected and penalised, so you should always paraphrase",
      "Only sentences from the practice bank appear in the test",
      "The timer stops while you edit a memorised answer",
      "Each item is a new sentence, so a memorised answer earns nothing"
    ],
    "answer": 3,
    "explain": "WFD prompts are unpredictable; typing a rehearsed sentence does not match the audio and leaves no time to record the real words."
  },
  {
    "q": "Which clue best helps you reconstruct a word you did not clearly hear in Write From Dictation?",
    "options": [
      "The surrounding grammar and collocation that the missing word must fit",
      "The number of letters likely to be in the word, estimated from its sound shape",
      "The topic's general importance in the sentence",
      "The alphabetical position of the word"
    ],
    "answer": 0,
    "explain": "Sentence structure and common word partnerships narrow the plausible word, letting you make a scored guess without delaying the next item."
  },
  {
    "q": "What should you do if you think a word you typed is in the wrong position within the Write From Dictation sentence?",
    "options": [
      "Recheck phrase structure and move it into the grammatically logical order before submitting",
      "Add the same word again at the end of the sentence",
      "Leave it in place, since word order is not scored",
      "Delete it to avoid a penalty for misordering"
    ],
    "answer": 0,
    "explain": "WFD credit is tied to word positions, so restoring the spoken order recovers points for words that would otherwise fail to match."
  },
  {
    "q": "Why is 'type first, polish later' better than perfecting each word before hearing the rest of the Write From Dictation sentence?",
    "options": [
      "Polish-time is unlimited, but typing space is limited",
      "The first typed version is what is scored, even if edited",
      "Perfecting words early boosts the Oral Fluency score and reduces mistakes",
      "The audio keeps moving, so perfecting one word costs several later words"
    ],
    "answer": 3,
    "explain": "Chasing one spelling while the sentence continues trades one word for many; capture everything first, then fix details in the check."
  },
  {
    "q": "What happens if the timer runs out while you are still typing a Write From Dictation sentence?",
    "options": [
      "The test automatically completes the sentence for you",
      "The item is voided and removed from both scores if the sentence is incomplete",
      "Only words already typed can earn credit; the rest are lost",
      "You receive full credit for words still in your notes"
    ],
    "answer": 2,
    "explain": "WFD is scored on the submitted text, so time lost mid-sentence forfeits all words not yet typed."
  },
  {
    "q": "Which statement best summarises an effective Write From Dictation strategy?",
    "options": [
      "Memorise past sentences and type them if the topic matches",
      "Capture every word, rebuild with grammar, check endings, and never leave an item blank",
      "Type only the words you can spell confidently and skip the rest",
      "Write a polished paraphrase slowly and check it twice for grammar and spelling before submitting"
    ],
    "answer": 1,
    "explain": "WFD rewards complete, accurate transcription with partial credit, so capturing, reconstructing, checking and attempting every item maximises points."
  },
  {
    "q": "Why is it still worth typing a preposition you only half heard in Write From Dictation?",
    "options": [
      "Function words are worth double points",
      "Small words score individually, and context predicts which one fits",
      "Only function words are included in the Writing score, not content words",
      "Faint sounds are ignored by the scorer anyway"
    ],
    "answer": 1,
    "explain": "Articles and prepositions must match the original to earn credit, and grammar plus collocation gives a reliable basis for choosing them."
  },
  {
    "q": "A candidate has two minutes left and one Write From Dictation item remaining. What is the best use of the time?",
    "options": [
      "Wait until the final thirty seconds to begin typing",
      "Practise typing the hardest word several times before starting",
      "Type the full sentence immediately, then check endings in the last seconds",
      "Draft the sentence in the booklet first, then type it if time allows before the timer ends"
    ],
    "answer": 2,
    "explain": "Getting a full version down early preserves every possible word, while the remaining seconds are best spent on a targeted accuracy check."
  }
];

export default questions;
