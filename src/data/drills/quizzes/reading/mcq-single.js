const questions = [
  {
    "q": "What share of the Reading score is Multiple Choice (Single Answer)?",
    "options": [
      "3%",
      "9%",
      "13%",
      "20%"
    ],
    "answer": 0,
    "explain": "Reading MCQ-Single is worth 3% of Reading. It is a minor task; roughly a minute is the right timebox."
  },
  {
    "q": "You are unsure of the answer to a reading MCQ-Single item. Should you guess?",
    "options": [
      "No — wrong answers receive a negative penalty",
      "Yes — there is no negative marking, so eliminate and choose the best remaining option",
      "Only if the question mentions numbers",
      "No — leave it blank to protect accuracy"
    ],
    "answer": 1,
    "explain": "MCQ-Single is scored 1 or 0 with no negative marking. Eliminating even one option makes a guess worthwhile, and a blank guarantees zero."
  },
  {
    "q": "What is the best first step on an MCQ-Single item?",
    "options": [
      "Read the passage twice before looking at the question",
      "Read the question to identify its focus (cause, detail, inference, purpose), then read with that focus",
      "Compare the options by length",
      "Select the option containing the most words from the passage"
    ],
    "answer": 1,
    "explain": "Reading the question first tells you what to look for. This saves time and stops you being pulled toward word-matching traps."
  },
  {
    "q": "Which option is the classic MCQ-Single trap?",
    "options": [
      "An option that paraphrases the correct idea in different words",
      "An option copied almost verbatim from the passage but that distorts the relationship or answers a different question",
      "An option that is shorter than the others",
      "An option that summarises the whole passage accurately"
    ],
    "answer": 1,
    "explain": "Verbatim overlap is a lure. Test each option against the question focus and the passage's actual meaning."
  },
  {
    "q": "How long should you spend on a reading MCQ-Single question?",
    "options": [
      "About 1 minute",
      "About 4 minutes",
      "Until you are completely certain",
      "About 6 minutes"
    ],
    "answer": 0,
    "explain": "At 3% of Reading, roughly one minute is the sensible ceiling. Guessing after elimination is better than draining time from FIB or SWT."
  },
  {
    "q": "In Reading MCQ-Single, how many options are provided, and how many are correct?",
    "options": [
      "Four options, two correct",
      "Five options, one correct",
      "Four options, exactly one correct",
      "Three options, exactly one correct"
    ],
    "answer": 2,
    "explain": "Reading MCQ-Single gives four options with only one correct answer. Unlike MCQ-Multiple, there are no extra correct selections to find."
  },
  {
    "q": "How is a Reading MCQ-Single item scored?",
    "options": [
      "+1 per correct pick, −1 per wrong pick",
      "All-or-nothing over four selections",
      "Partial credit for each plausible option",
      "1 point for the correct answer and 0 otherwise, with no negative marking"
    ],
    "answer": 3,
    "explain": "The item is scored 1 for the right option and 0 otherwise; wrong picks do not subtract points."
  },
  {
    "q": "You have narrowed an MCQ-Single item to two options and time is nearly up. What should you do?",
    "options": [
      "Choose the one better supported by the passage and submit — there is no wrong-answer penalty",
      "Leave it blank to avoid losing a point",
      "Select both options",
      "Wait for the timer to expire without answering"
    ],
    "answer": 0,
    "explain": "Wrong answers are not penalised, so an educated choice can earn 1 while a blank earns 0. Commit and move on."
  },
  {
    "q": "Why is it never advantageous to leave a Reading MCQ-Single question unanswered?",
    "options": [
      "Blank answers receive a small partial credit",
      "Unanswered questions are marked as correct",
      "A blank guarantees zero, while an educated guess has a chance of earning one point",
      "The software penalises blank answers"
    ],
    "answer": 2,
    "explain": "No points are deducted for a wrong answer, so an educated guess has value, whereas a blank is always zero."
  },
  {
    "q": "What is the best first step when approaching a Reading MCQ-Single item?",
    "options": [
      "Memorise the whole passage before looking at the prompt",
      "Read the question stem to identify whether it asks for a detail, main idea, inference or purpose",
      "Read all four options and choose the longest",
      "Look for an option that repeats the most passage words"
    ],
    "answer": 1,
    "explain": "The prompt reveals the question type and focus, which tells you what evidence to look for while reading."
  },
  {
    "q": "What is the most common distractor design in MCQ-Single?",
    "options": [
      "A correct paraphrase of the passage in different words",
      "An option that directly answers the question",
      "An option that is shorter than the others",
      "An option that borrows words from the passage but changes the meaning or answers a different question"
    ],
    "answer": 3,
    "explain": "Classic distractors quote or echo passage vocabulary while twisting the logic or answering a different question. Check meaning against the prompt."
  },
  {
    "q": "Why should you not spend four minutes on a single MCQ-Single item?",
    "options": [
      "Because it is worth only 3% of Reading, so that time is better spent on higher-weight tasks",
      "Because the section ends automatically after one minute",
      "Because MCQ-Single answers cannot be changed",
      "Because longer answers are penalised"
    ],
    "answer": 0,
    "explain": "MCQ-Single is only 3% of Reading, so spending four minutes on it takes time from FIB tasks worth far more."
  },
  {
    "q": "What does the word 'infer' in an MCQ-Single question ask you to do?",
    "options": [
      "Find a sentence copied exactly from the passage",
      "Give your personal opinion on the topic",
      "Draw a conclusion that is logically supported by clues in the passage",
      "Identify the longest option"
    ],
    "answer": 2,
    "explain": "Inference questions require a conclusion that the passage's clues support, not a copied line or personal opinion."
  },
  {
    "q": "When an MCQ-Single question asks for the main idea, which option is usually correct?",
    "options": [
      "An option that describes one vivid example",
      "An option that captures the central point covering the whole passage",
      "An option that repeats the first sentence exactly",
      "An option that is narrower than the passage's argument"
    ],
    "answer": 1,
    "explain": "A main-idea answer should capture the overall claim of the passage rather than one example, a copied sentence or a narrow detail."
  },
  {
    "q": "A question asks 'Which of the following is NOT mentioned in the passage?' How should you proceed?",
    "options": [
      "Select the first option that sounds plausible",
      "Choose the option that is longest",
      "Ignore the word NOT and answer normally",
      "Check each option against the passage and select the one that has no textual support"
    ],
    "answer": 3,
    "explain": "NOT questions require the one option with no support in the passage, so verify all four options individually."
  },
  {
    "q": "What should you do when a question asks for the meaning of a word in context?",
    "options": [
      "Replace the word with each option in the original sentence and check which keeps the meaning",
      "Choose the most common dictionary meaning of the word",
      "Choose the answer with the same spelling pattern",
      "Rely on whether the word sounds academic"
    ],
    "answer": 0,
    "explain": "Testing each option in the original sentence shows which replacement preserves the intended meaning in context."
  },
  {
    "q": "What does an option with extreme wording such as 'completely proves' usually signal in MCQ-Single?",
    "options": [
      "It is always the correct answer",
      "It is a paraphrase of the passage",
      "It overstates the passage and is likely a distractor",
      "It means the passage is unreliable"
    ],
    "answer": 2,
    "explain": "Extreme wording such as 'completely proves' typically overstates what the passage says and is a common trap."
  },
  {
    "q": "Why can an option that is true in real life still be wrong on an MCQ-Single item?",
    "options": [
      "Because real-life facts are never tested",
      "Because the item asks what the passage states, not what you know from outside",
      "Because true options are always longer",
      "Because the passage contradicts all outside facts"
    ],
    "answer": 1,
    "explain": "Reading items are passage-based; outside knowledge cannot make a factually true option correct if the passage does not support it."
  },
  {
    "q": "What should you do if two MCQ-Single options both seem defensible?",
    "options": [
      "Select the longer one",
      "Select the one that uses more passage vocabulary",
      "Select both",
      "Return to the exact passage evidence and compare the slight difference in meaning between the two"
    ],
    "answer": 3,
    "explain": "Close options usually differ in one detail; returning to the exact sentence lets you see which difference is supported."
  },
  {
    "q": "On a Reading MCQ-Single item, how should you read the passage?",
    "options": [
      "Skim to understand structure, then read closely around the evidence relevant to the question focus",
      "Read every sentence aloud in your head three times",
      "Read only the options and guess",
      "Read only the first sentence"
    ],
    "answer": 0,
    "explain": "Skimming for structure followed by targeted close reading matches the specific question focus and saves time."
  },
  {
    "q": "Which option is a characteristic of a correct paraphrase answer in MCQ-Single?",
    "options": [
      "It copies a full sentence from the passage",
      "It uses unrelated sophisticated vocabulary",
      "It restates the passage's idea accurately in different words",
      "It adds new information not in the passage"
    ],
    "answer": 2,
    "explain": "A correct answer often paraphrases the passage's idea accurately without copying strings or adding new claims."
  },
  {
    "q": "You have spent three minutes on one MCQ-Single item and cannot decide. What is the best move?",
    "options": [
      "Keep re-reading until certainty appears",
      "Leave it blank and move on",
      "Change the passage in your notes",
      "Eliminate clearly wrong options and guess, then move to the next item"
    ],
    "answer": 3,
    "explain": "After three minutes, further reading rarely helps. Eliminate the distractors, choose the best remaining option and move on."
  },
  {
    "q": "What is the best way to use the four options to your advantage in MCQ-Single?",
    "options": [
      "Choose the option with the most words from the passage",
      "Eliminate options that contradict the passage, add outside information or fail to answer the prompt",
      "Choose the shortest option",
      "Avoid reading the options until the end of the section"
    ],
    "answer": 1,
    "explain": "Process of elimination removes options contradicted by the text or irrelevant to the prompt, increasing the chance of choosing well."
  },
  {
    "q": "What does a 'purpose' question in MCQ-Single typically ask?",
    "options": [
      "Why the author wrote the passage or included a particular detail",
      "Where the author was born",
      "How many words are in the passage",
      "What the reader's opinion should be"
    ],
    "answer": 0,
    "explain": "Purpose questions ask why the author wrote or included something, which requires reading for function not just facts."
  },
  {
    "q": "When a question asks what a pronoun such as 'this' refers to, where should you look?",
    "options": [
      "Later in the following paragraph only",
      "In the options rather than the passage",
      "In the sentence or clause immediately before the pronoun",
      "In the title only"
    ],
    "answer": 2,
    "explain": "Pronoun references normally point back to a nearby noun phrase, usually in the preceding sentence or clause."
  },
  {
    "q": "What is the best final check before submitting an MCQ-Single answer?",
    "options": [
      "Check whether the option is the longest",
      "Check whether the option repeats the prompt",
      "Count the words in the passage",
      "Confirm the chosen option answers the exact question asked, not merely a true statement"
    ],
    "answer": 3,
    "explain": "An option can be true yet still be wrong if it does not answer the exact question asked. Check prompt alignment before submitting."
  },
  {
    "q": "Why is an option that merely repeats words from the passage often a trap?",
    "options": [
      "Repetition is always proof of correctness",
      "The option may quote words while distorting their relationship or ignoring the question focus",
      "Words from the passage are never relevant",
      "The exam does not test reading"
    ],
    "answer": 1,
    "explain": "Echoing passage words is a known distractor technique. The option may quote while altering the relationship or evading the focus."
  },
  {
    "q": "Which question type asks you to distinguish what the passage suggests from what it explicitly states?",
    "options": [
      "An inference question",
      "A vocabulary question",
      "A reference question",
      "A main-idea question"
    ],
    "answer": 0,
    "explain": "Inference questions test what the passage implies rather than what it states directly, requiring logical support."
  },
  {
    "q": "What is the main risk of choosing the longest MCQ-Single option by default?",
    "options": [
      "Long options are always wrong",
      "Long options are always right",
      "Length is unrelated to correctness, and longer distractors often pack in plausible but unsupported detail",
      "The test removes long options"
    ],
    "answer": 2,
    "explain": "Length is not a clue to correctness; long distractors can bury unsupported claims in plausible wording."
  },
  {
    "q": "A passage describes a study and its limitations. An option states the study's conclusion without mentioning its limits. What should you check?",
    "options": [
      "Whether the option is the shortest",
      "Whether the option repeats a number",
      "Whether the option sounds positive",
      "Whether the question asks for the conclusion or for a qualified assessment; match the option to that exact focus"
    ],
    "answer": 3,
    "explain": "Match the option to the exact focus of the prompt. A conclusion-only option may fail when the question asks for a qualified judgement."
  },
  {
    "q": "What is the best way to handle an MCQ-Single item where all options seem plausible?",
    "options": [
      "Choose the one that shares the most words with the question stem",
      "Recheck the passage's exact wording and evidence to see how each option is supported or contradicted",
      "Choose the first option",
      "Leave it blank"
    ],
    "answer": 1,
    "explain": "When options look plausible, go back to the exact evidence and test each option's support rather than relying on familiarity."
  },
  {
    "q": "What does the term 'negative marking' mean for Reading MCQ-Single?",
    "options": [
      "There is none; incorrect answers do not subtract points",
      "Each wrong answer subtracts one point",
      "Two wrong answers subtract one point",
      "Only blank answers are penalised"
    ],
    "answer": 0,
    "explain": "MCQ-Single has no negative marking: wrong answers score zero rather than subtracting points."
  },
  {
    "q": "What should you do when the prompt asks 'According to the passage'?",
    "options": [
      "Use your general knowledge of the topic",
      "Choose the most scientifically accurate option",
      "Find the specific statement in the passage that directly supports one option",
      "Choose the longest option"
    ],
    "answer": 2,
    "explain": "According-to-the-passage questions are answered from the text itself, so locate the supporting sentence rather than reasoning from memory."
  },
  {
    "q": "Which situation is best handled by ruling out options in MCQ-Single?",
    "options": [
      "When the answer is obvious from the first option",
      "When the passage is unreadable",
      "When you want to avoid reading the passage",
      "When two remaining options are close, compare each against the exact evidence to eliminate the weaker one"
    ],
    "answer": 3,
    "explain": "Ruling out options is most useful when two candidates remain; compare each against the exact evidence to eliminate the weaker."
  },
  {
    "q": "How should outside knowledge be used in Reading MCQ-Single?",
    "options": [
      "As the primary basis for the answer",
      "Only to understand vocabulary, never to override what the passage says",
      "To select options that sound more advanced",
      "To reject the passage's claims"
    ],
    "answer": 1,
    "explain": "Outside knowledge can help you understand terms, but answers must be justified by what the passage actually says."
  },
  {
    "q": "Why does the low weighting of MCQ-Single matter strategically?",
    "options": [
      "At 3% of Reading, spending too long on it steals time from higher-scoring tasks like FIB and SWT",
      "Because it should be answered before all other tasks",
      "Because it is worth more than FIB",
      "Because it is not scored at all"
    ],
    "answer": 0,
    "explain": "MCQ-Single is worth 3% of Reading, so over-investing in it reduces time available for high-weight FIB and SWT items."
  },
  {
    "q": "What is the difference between a detail question and a main-idea question?",
    "options": [
      "Detail questions are always harder",
      "Main-idea questions always contain numbers",
      "A detail question targets a specific fact, while a main-idea question targets the overall claim",
      "There is no difference"
    ],
    "answer": 2,
    "explain": "Detail questions target specific facts, whereas main-idea questions target the overall claim of the passage."
  },
  {
    "q": "When a question asks for the author's attitude, which evidence is most useful?",
    "options": [
      "The length of the passage",
      "The number of paragraphs",
      "The font style in the exam",
      "Evaluative words and phrases in the passage that show the author's stance"
    ],
    "answer": 3,
    "explain": "Attitude questions are answered from evaluative language that reveals the author's stance, not from passage length."
  },
  {
    "q": "What should you do if the passage uses a contrast word such as 'although' or 'however'?",
    "options": [
      "Pay attention to the contrast, since questions often test the qualification rather than the first claim alone",
      "Ignore it because it is only style",
      "Select any option that repeats the first clause",
      "Assume both clauses mean the same thing"
    ],
    "answer": 0,
    "explain": "Contrast markers like 'although' often introduce the qualification that questions test, so do not focus only on the first clause."
  },
  {
    "q": "Why should you read all four options before committing to an MCQ-Single answer?",
    "options": [
      "The longest option is usually correct",
      "The first option that sounds right may be a trap, while another option may be better supported",
      "Reading options replaces reading the passage",
      "It guarantees no negative marking"
    ],
    "answer": 1,
    "explain": "The first plausible option may be a trap; reading all four lets you compare support and choose the best one."
  },
  {
    "q": "What kind of option should be rejected immediately in an MCQ-Single item?",
    "options": [
      "An option that paraphrases the passage accurately",
      "An option that answers the question",
      "An option that contradicts a directly stated fact in the passage",
      "An option that is shorter than the passage"
    ],
    "answer": 2,
    "explain": "An option that directly contradicts a stated fact in the passage cannot be correct, regardless of how plausible it sounds."
  },
  {
    "q": "Why is it useful to identify the question type before reading closely?",
    "options": [
      "It lets you skip reading the passage",
      "It tells you which option is longest",
      "It guarantees the first option is correct",
      "It tells you what evidence to look for, such as a detail, inference, reference or purpose"
    ],
    "answer": 3,
    "explain": "Knowing whether the question asks for detail, inference, reference or purpose tells you which evidence to search for."
  },
  {
    "q": "What does an answer choice that is 'too broad' mean in a main-idea question?",
    "options": [
      "It makes a wider claim than the passage supports",
      "It is shorter than the passage",
      "It mentions an example from the passage",
      "It uses simple vocabulary"
    ],
    "answer": 0,
    "explain": "A too-broad option makes a larger claim than the passage supports, so it fails a main-idea question despite sounding related."
  },
  {
    "q": "What should a candidate do if an MCQ-Single option seems right only because it sounds impressive?",
    "options": [
      "Select it because academic tone is enough",
      "Select it and ignore the passage",
      "Treat that as a warning sign and verify it against the passage evidence",
      "Select it only if it is the longest"
    ],
    "answer": 2,
    "explain": "An impressive tone is not evidence. Verify the option against the passage before selecting it."
  },
  {
    "q": "Which statement about Reading MCQ-Single is accurate?",
    "options": [
      "It requires selecting two or three correct options",
      "It has negative marking for incorrect answers",
      "It is worth 25% of Reading",
      "It has one correct option out of four and no penalty for guessing"
    ],
    "answer": 3,
    "explain": "MCQ-Single has four options, one correct answer and no negative marking, so guessing after elimination is sensible."
  },
  {
    "q": "What is the best reason to eliminate an option in MCQ-Single?",
    "options": [
      "It has fewer words than another option",
      "It is contradicted by, or not supported by, the passage",
      "It uses simple language",
      "It appears first in the list"
    ],
    "answer": 1,
    "explain": "Options are eliminated because the passage contradicts or fails to support them, not because of their length, simplicity or position."
  },
  {
    "q": "A question asks what can be inferred about a trend. Which option should you reject?",
    "options": [
      "An option supported by combining two stated facts",
      "An option that follows logically from the data in the passage",
      "An option that requires an assumption the passage never makes",
      "An option that paraphrases the conclusion"
    ],
    "answer": 2,
    "explain": "Reject an inference that needs assumptions the passage never makes. Conclusions must be supported by stated clues."
  },
  {
    "q": "What is the best strategy when a Reading MCQ-Single passage has many technical terms?",
    "options": [
      "Translate every term before reading the question",
      "Skip the passage and guess",
      "Select the option with the most technical terms",
      "Focus on the logical structure and the terms needed by the question, using context for unfamiliar words"
    ],
    "answer": 3,
    "explain": "Technical passages can be navigated by following logic and context, using the question to decide which terms matter."
  },
  {
    "q": "Why should you avoid changing an answer just because another option 'feels' better at the last second?",
    "options": [
      "Last-second switches are often driven by surface familiarity rather than new evidence",
      "Answers can only be changed before reading the passage",
      "The first option is always right",
      "Changing answers is technically impossible"
    ],
    "answer": 0,
    "explain": "Late switches often reflect surface familiarity or anxiety rather than new evidence, so change only if you find real textual support."
  },
  {
    "q": "Which habit best fits the scoring of Reading MCQ-Single?",
    "options": [
      "Skip difficult items blank to protect accuracy",
      "Answer every item, eliminating options and choosing the best remaining one",
      "Choose the most verbose option",
      "Select the option with the most exact word matches"
    ],
    "answer": 1,
    "explain": "Because there is no negative marking, answer every item by eliminating options and selecting the best remaining one."
  }
];

export default questions;
