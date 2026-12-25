const questions = [
  {
    "q": "What share of the Reading score does Fill in the Blanks (Drag & Drop) carry?",
    "options": ["20%", "25%", "13%", "6%"],
    "answer": 0,
    "explain": "FIB Drag & Drop is 20% of Reading; together with the 25% dropdown task, the two Fill in the Blanks types account for 45%."
  },
  {
    "q": "How many extra distractor words are typically added to the FIB Drag & Drop bank beyond the number of blanks?",
    "options": [
      "None; there are exactly as many words as blanks",
      "One extra word only",
      "Two to four extra words",
      "Ten extra words"
    ],
    "answer": 2,
    "explain": "The bank contains the correct words plus 2–4 extra distractors, so there are always more words in the box than gaps to fill."
  },
  {
    "q": "Each word in the FIB Drag & Drop bank can be used how many times?",
    "options": [
      "As many times as needed",
      "Up to twice",
      "Only in the first half of the passage",
      "Only once"
    ],
    "answer": 3,
    "explain": "The word bank is single-use: once a word is placed in a gap it cannot be used again, which is why a wrong early placement can steal a later answer."
  },
  {
    "q": "What should you identify for each gap before dragging words from the bank?",
    "options": [
      "The number of letters in the gap's sentence",
      "The part of speech and tense or number the gap requires",
      "The font size of the bank words",
      "The alphabetical position of the answer"
    ],
    "answer": 1,
    "explain": "Deciding whether each gap needs a noun, verb, adjective or adverb, and in which tense or number, narrows the bank and filters out distractors."
  },
  {
    "q": "You have placed five words and two gaps remain, but the remaining bank words do not fit grammatically. What is the best move?",
    "options": [
      "Leave both gaps blank",
      "Re-check earlier placements because a wrong word may have consumed the word needed later",
      "Use one word twice even though the bank is single-use",
      "Cross out the sentence as irrelevant"
    ],
    "answer": 1,
    "explain": "Because each word is used once, one wrong placement steals a needed word; re-check earlier gaps against collocation and grammar, then fix the chain."
  },
  {
    "q": "What is the best final check on a FIB Drag & Drop passage?",
    "options": [
      "Count the letters in each word",
      "Check only the first and last blanks",
      "Reread the completed passage for coherence and confirm each word is used once",
      "Recopy the passage from memory"
    ],
    "answer": 2,
    "explain": "Read the completed passage end-to-end as a paragraph: each gap must sound natural and cohesive, and every bank word may be used only once."
  },
  {
    "q": "How many FIB Drag & Drop passages appear in a typical PTE Academic exam?",
    "options": ["1–2", "2–3", "3–4", "4–5"],
    "answer": 3,
    "explain": "Pearson's test format lists 4–5 Reading: Fill in the Blanks (Drag & Drop) items in a typical test, with several gaps in each passage."
  },
  {
    "q": "Which score is affected by FIB Drag & Drop?",
    "options": ["Reading only", "Writing only", "Reading and Writing", "Listening and Reading"],
    "answer": 0,
    "explain": "According to Pearson's score guide, Fill in the Blanks (Drag & Drop) contributes to the Reading score only; it does not affect Writing, Speaking or Listening."
  },
  {
    "q": "How is each blank in FIB Drag & Drop scored?",
    "options": [
      "2 points if the whole passage is correct",
      "1 point only when every blank is right",
      "Minus 1 point for each wrong word",
      "1 point per correct blank, with partial credit"
    ],
    "answer": 3,
    "explain": "Each correctly completed blank earns 1 point with partial credit and a minimum of zero for the item; there is no negative marking."
  },
  {
    "q": "A drag-drop passage has five blanks and seven bank words. How many words will remain unused?",
    "options": ["One", "Two", "Five", "Seven"],
    "answer": 1,
    "explain": "Seven bank words minus five blanks leaves two unused words; extra bank words are normal distractors, not gaps that still need filling."
  },
  {
    "q": "Why does the FIB Drag & Drop bank contain extra words?",
    "options": [
      "To fill space in the interface",
      "To allow words to be used twice",
      "To distract candidates with plausible but unused words",
      "To replace missing punctuation"
    ],
    "answer": 2,
    "explain": "Extra bank words are distractors that often share a part of speech with a missing word, so candidates must rely on meaning and collocation rather than grammar alone."
  },
  {
    "q": "Which interface action lets you remove a word you placed in the wrong gap?",
    "options": [
      "Drag it back to the word bank",
      "Press the space bar twice",
      "Delete the whole passage",
      "Click the timer"
    ],
    "answer": 0,
    "explain": "In the drag-and-drop interface, dragging a placed word back to the blue box removes it from the gap so it can be used elsewhere."
  },
  {
    "q": "In FIB Drag & Drop, can you move a word from one gap directly to another gap?",
    "options": [
      "No, you must retype it",
      "Yes, you can drag words between gaps",
      "Only after submitting the section",
      "Only if the word is a noun"
    ],
    "answer": 1,
    "explain": "The interface allows words to be dragged between gaps as well as back to the bank, which makes re-checking and rearranging easy."
  },
  {
    "q": "Why should you group the bank words by part of speech?",
    "options": [
      "To make the bank look shorter",
      "To ensure every word is used",
      "To decide the passage's topic",
      "To match each gap's grammatical requirement faster and spot distractors"
    ],
    "answer": 3,
    "explain": "Sorting words into nouns, verbs, adjectives and adverbs lets you match gaps by grammatical slot quickly and recognise distractors that fail the slot test."
  },
  {
    "q": "After filling every gap, one or two bank words remain in the box. What should you conclude?",
    "options": [
      "Every blank must be rechecked because all bank words must be used",
      "You have failed the item automatically",
      "This is expected because the bank includes unused distractors, though you should still recheck coherence",
      "The remaining words must be swapped in for correct answers"
    ],
    "answer": 2,
    "explain": "Unused words are built into the task, so leftovers are normal; still reread the completed passage to confirm that the placed words, not the leftovers, fit best."
  },
  {
    "q": "What is the best use of the passage's title or first sentence in FIB Drag & Drop?",
    "options": [
      "Predict the topic and vocabulary before placing words",
      "Decide the answer by word length",
      "Skip it because only gaps matter",
      "Count the number of distractors"
    ],
    "answer": 0,
    "explain": "The title and opening sentence activate the topic and likely academic vocabulary, helping you judge which bank words belong in the passage."
  },
  {
    "q": "Which clue is most useful for distinguishing 'economic' from 'economical' in a drag-drop bank?",
    "options": [
      "The number of syllables in each word",
      "Alphabetical order in the bank",
      "Which word is longer",
      "The grammatical slot and the intended meaning in context"
    ],
    "answer": 3,
    "explain": "Both words are adjectives, so the grammatical slot alone is not enough; the sentence's meaning decides whether 'economic' (relating to the economy) or 'economical' (thrifty) is intended."
  },
  {
    "q": "A gap follows 'was' and needs a past participle to form a passive. Which bank word family should you look for?",
    "options": [
      "A base form such as 'analyse'",
      "A past participle such as 'analysed'",
      "A plural noun such as 'analyses'",
      "An adverb such as 'analytically'"
    ],
    "answer": 1,
    "explain": "The passive pattern 'was + past participle' requires a form such as 'analysed'; a base form, plural noun or adverb would break the grammar."
  },
  {
    "q": "What is the main advantage of placing the most confident answers first in FIB Drag & Drop?",
    "options": [
      "It reduces the bank and clarifies which words remain for harder gaps",
      "It guarantees a perfect score",
      "It changes the item's weighting",
      "It stops the timer"
    ],
    "answer": 0,
    "explain": "Placing certain words removes them from the single-use bank, leaving a smaller set of candidates for the gaps that are harder to decide."
  },
  {
    "q": "Why is matching a long word to a long gap a poor strategy?",
    "options": [
      "Gaps are all the same length",
      "Long words are always distractors",
      "Word length does not reliably indicate grammatical fit or meaning",
      "The interface forbids it"
    ],
    "answer": 2,
    "explain": "A word's length is irrelevant to whether it satisfies the grammar and meaning of a gap; relying on length is a guessing habit that distractors exploit."
  },
  {
    "q": "What should you do if two bank words fit a gap grammatically but only one fits the collocation?",
    "options": [
      "Choose the longer word",
      "Use both words in the same gap",
      "Leave the gap blank",
      "Choose the word that forms the natural collocation with nearby words"
    ],
    "answer": 3,
    "explain": "When grammar leaves two candidates, the fixed phrase or collocation with nearby words decides; the other word may be a distractor reserved for another gap."
  },
  {
    "q": "Which of these is a classic drag-drop distractor technique?",
    "options": [
      "Providing the same word twice",
      "Including a word that fits grammatically but not contextually",
      "Making the bank words rhyme",
      "Removing all verbs from the bank"
    ],
    "answer": 1,
    "explain": "Distractors often match the part of speech of a missing word but clash with the passage's meaning or collocation, so grammar alone is not enough."
  },
  {
    "q": "How many points are deducted for an incorrect drag-drop placement?",
    "options": ["None; there is no negative marking", "1 point", "2 points", "All points for the passage"],
    "answer": 0,
    "explain": "Drag & Drop uses partial credit per correct blank with no penalty for wrong placements, so every gap should receive a reasoned attempt."
  },
  {
    "q": "What is a sensible target time for one FIB Drag & Drop passage?",
    "options": [
      "About 15 seconds",
      "About 8 minutes",
      "About 1.5 to 2 minutes",
      "As long as needed, ignoring other tasks"
    ],
    "answer": 2,
    "explain": "A practical pace is roughly 1.5 to 2 minutes per drag-and-drop passage, since its 20% Reading weight deserves attention but must share the section timer."
  },
  {
    "q": "How much time does the Reading section give in total?",
    "options": ["45–60 minutes", "10–12 minutes", "Unlimited", "23–30 minutes"],
    "answer": 3,
    "explain": "The whole Reading section runs for approximately 23–30 minutes and is shared across all five task types, so time must be budgeted deliberately."
  },
  {
    "q": "Why should you read the whole passage before placing any words?",
    "options": [
      "The interface requires it",
      "Later sentences and repeated terms reveal the topic and help resolve ambiguous gaps",
      "It is the only way to see the timer",
      "Reading first uses up extra words"
    ],
    "answer": 1,
    "explain": "Reading the full passage first builds coherence and meaning, which helps resolve gaps that could otherwise accept more than one bank word."
  },
  {
    "q": "A gap comes after 'many' and before a plural noun phrase. Which bank word is likely needed?",
    "options": ["A singular verb", "An adverb", "A plural countable noun", "A past participle"],
    "answer": 2,
    "explain": "'Many' modifies a plural countable noun, so the gap needs a plural noun form that agrees with the following phrase and the context."
  },
  {
    "q": "In the sentence 'The results ___ that the policy worked', which bank word is the best fit?",
    "options": ["suggestion", "suggestive", "suggestively", "suggest"],
    "answer": 3,
    "explain": "The subject 'results' needs a finite verb, and the plural subject takes the base form 'suggest'; the other options are noun, adjective and adverb forms."
  },
  {
    "q": "In the sentence 'The team conducted a ___ of the soil', which bank word fits?",
    "options": ["analysis", "analyse", "analytical", "analytically"],
    "answer": 0,
    "explain": "After 'conducted a' a singular noun is required, so 'analysis' fits; 'analyse' is a verb and the other options are adjective and adverb forms."
  },
  {
    "q": "In the sentence 'The new law had a significant ___ on small firms', which bank word fits?",
    "options": ["affect", "effect", "effective", "effectively"],
    "answer": 1,
    "explain": "The pattern 'have an effect on' requires the noun 'effect'; 'affect' is normally a verb and the remaining options are adjective and adverb forms."
  },
  {
    "q": "In the sentence 'The population has ___ rapidly since 2010', which bank word fits?",
    "options": ["grow", "growth", "grown", "growing"],
    "answer": 2,
    "explain": "The present perfect 'has + past participle' requires 'grown'; 'grow' is the base form, 'growth' is a noun and 'growing' is a present participle."
  },
  {
    "q": "In the sentence 'The researchers were ___ by the unexpected result', which bank word fits?",
    "options": ["surprise", "surprising", "surprisingly", "surprised"],
    "answer": 3,
    "explain": "The passive structure 'were surprised by' describes the researchers' reaction, so the past participle 'surprised' fits; 'surprising' describes the thing causing the reaction."
  },
  {
    "q": "In the sentence 'The museum will ___ the exhibition until June', which bank word fits?",
    "options": ["extend", "extension", "extensive", "extensively"],
    "answer": 0,
    "explain": "Modal 'will' requires a base verb, so 'extend' is correct; 'extension' is a noun and 'extensive' and 'extensively' are adjective and adverb forms."
  },
  {
    "q": "In the sentence 'The study found a strong ___ between income and health', which bank word fits?",
    "options": ["correlate", "correlation", "correlated", "correlational"],
    "answer": 1,
    "explain": "The adjective 'strong' and article 'a' require a singular noun, so 'correlation' fits; the other forms are verb, participle and adjective."
  },
  {
    "q": "In the sentence 'The company decided to ___ its operations overseas', which bank word fits?",
    "options": ["expansion", "expansive", "expand", "expansively"],
    "answer": 2,
    "explain": "After 'decided to' a base verb is required, so 'expand' fits; 'expansion' is a noun and the other two options are adjective and adverb forms."
  },
  {
    "q": "Which bank word best fits 'The volunteers were asked to ___ the survey anonymously'?",
    "options": ["completion", "completed", "completely", "complete"],
    "answer": 3,
    "explain": "The infinitive structure 'asked to' needs a base verb, so 'complete' is correct; 'completed' is a past form, 'completion' a noun and 'completely' an adverb."
  },
  {
    "q": "Which bank word best fits 'The lecture was ___ attended by students'?",
    "options": ["widely", "wide", "width", "widen"],
    "answer": 0,
    "explain": "An adverb is needed to modify the participle 'attended', so 'widely attended' fits; the other options are an adjective, a noun and a verb."
  },
  {
    "q": "Which bank word best fits 'The evidence was not ___ to prove the claim'?",
    "options": ["sufficiency", "sufficient", "sufficiently", "suffice"],
    "answer": 1,
    "explain": "After 'was not' a predicate adjective is required before 'to prove', so 'sufficient' fits; 'sufficiency' is a noun, 'sufficiently' an adverb and 'suffice' a verb."
  },
  {
    "q": "What is a key difference between FIB Dropdown and FIB Drag & Drop?",
    "options": [
      "Dropdown uses a shared bank for all gaps",
      "Drag & Drop has no distractors",
      "Drag & Drop has a single shared bank of words for all gaps; Dropdown lists options separately for each gap",
      "Dropdown is not part of the Reading section"
    ],
    "answer": 2,
    "explain": "Drag & Drop draws from one shared, single-use bank that includes extra words, whereas Dropdown gives each gap its own independent list of options."
  },
  {
    "q": "Which statement about unused bank words in FIB Drag & Drop is correct?",
    "options": [
      "They must all be placed in gaps",
      "They are scored as extra credit",
      "They are always adverbs",
      "They are meant to remain unused"
    ],
    "answer": 3,
    "explain": "There are more bank words than gaps, so some words are designed to stay unused; forcing every word into a gap would create errors."
  },
  {
    "q": "If an early gap could take two bank words, why should you consider later gaps before choosing?",
    "options": [
      "Later gaps may need one of those words, so you should choose the placement that fits the whole passage",
      "Later gaps are never scored",
      "Bank words can be reused later",
      "The first gap is not scored"
    ],
    "answer": 0,
    "explain": "Because each word is single-use, reserving a word for a later gap can resolve the choice; the placement that makes the entire passage work is best."
  },
  {
    "q": "Why should you check for singular/plural endings and verb tenses in the bank?",
    "options": [
      "They affect how words are pronounced only",
      "Those endings are common ways distractors are made to look similar",
      "The interface uses them to sort words",
      "Only adjectives carry endings"
    ],
    "answer": 1,
    "explain": "Distractors often differ only by an ending such as -s, -ed or -ing, so matching the exact grammatical form required by the gap is essential."
  },
  {
    "q": "Which strategy helps when you are stuck on one gap in FIB Drag & Drop?",
    "options": [
      "Leave the whole passage unanswered",
      "Force any remaining word into the gap",
      "Move to another gap and return with the narrowed bank",
      "Reuse a word from an earlier gap"
    ],
    "answer": 2,
    "explain": "Placing easier words first shrinks the single-use bank, which often makes the stuck gap's answer obvious when you return to it."
  },
  {
    "q": "What does 'single-use bank' mean in FIB Drag & Drop?",
    "options": [
      "Each gap must be filled twice",
      "Only one gap is scored",
      "The bank is used for only one exam",
      "Each bank word may be placed in at most one gap"
    ],
    "answer": 3,
    "explain": "A single-use bank means each word can fill only one gap; reusing a word is impossible and can steal the answer from a later gap."
  },
  {
    "q": "Why is it important not to leave drag-drop gaps empty before moving on?",
    "options": [
      "Unanswered gaps risk losing points that partial credit would have awarded",
      "The screen will lock immediately",
      "Empty gaps count as double points",
      "Bank words disappear after one minute"
    ],
    "answer": 0,
    "explain": "Partial credit is awarded per correct blank with no penalty for a wrong attempt, so an empty gap simply forfeits a chance to score."
  },
  {
    "q": "Which option describes the correct order of a good drag-drop approach?",
    "options": [
      "Drag random words first, then read the passage for the first time",
      "Read the passage, predict the gap types, scan the bank, place confidently, then recheck coherence",
      "Count letters, place longest words first, ignore meaning",
      "Leave all gaps blank until the timer ends"
    ],
    "answer": 1,
    "explain": "A sound workflow moves from whole-passage meaning to grammatical prediction, bank matching, confident placements and a final coherence check."
  },
  {
    "q": "Why can the same distractor word be tempting for several gaps?",
    "options": [
      "It is always the longest word in the bank",
      "It appears in the passage title",
      "It shares the same part of speech but fits only one gap's meaning",
      "It is the only verb in the bank"
    ],
    "answer": 2,
    "explain": "A distractor may match the word class needed in several gaps, but only one gap's meaning and collocation accept it; meaning resolves the choice."
  },
  {
    "q": "What should you do after completing a drag-drop passage?",
    "options": [
      "Submit immediately without checking",
      "Count how many words are left in the box",
      "Restart the passage",
      "Reread it as continuous text to check each word fits the surrounding grammar and logic"
    ],
    "answer": 3,
    "explain": "Reading the completed passage as continuous prose checks that every word fits its neighbours grammatically and logically and that none is reused."
  },
  {
    "q": "Which is the best way to manage the bank visually while working?",
    "options": [
      "Cross off or mentally track words already placed to avoid reusing them",
      "Move every word into a gap at once",
      "Ignore the bank until the end",
      "Assume the first word always fits the first gap"
    ],
    "answer": 0,
    "explain": "Tracking which bank words have already been placed prevents accidental reuse and shows more clearly which candidates remain for unresolved gaps."
  },
  {
    "q": "FIB Drag & Drop is worth 20% of Reading, so how should it be treated in time allocation?",
    "options": [
      "As an optional warm-up with almost no time",
      "As a high-priority task that deserves a fair share of Reading time",
      "As less important than Multiple Choice Single Answer",
      "As extra practice only after the timer ends"
    ],
    "answer": 1,
    "explain": "At 20% of Reading, drag-and-drop is a major scoring task second only to dropdown, so it warrants a fair share of the shared Reading time."
  }
];

export default questions;
