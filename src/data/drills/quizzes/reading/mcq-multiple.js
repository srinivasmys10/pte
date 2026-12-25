const questions = [
  {
    "q": "How is Reading Multiple Choice (Multiple Answers) scored?",
    "options": [
      "1 point for each correct pick, with no penalty for wrong picks",
      "+1 for each correct pick, −1 for each wrong pick, minimum 0",
      "All-or-nothing: all correct picks required, no partial credit",
      "+2 for every correct option, no wrong-answer penalty"
    ],
    "answer": 1,
    "explain": "Each correct option adds 1 and each wrong pick subtracts 1, with the question not dropping below 0. Precision matters more than selecting more options."
  },
  {
    "q": "What share of the Reading score is Multiple Choice (Multiple Answers)?",
    "options": [
      "5%",
      "13%",
      "25%",
      "9%"
    ],
    "answer": 0,
    "explain": "Reading MCQ-Multiple is just 5% of the Reading score. It is a low-weight task, so do not let it consume minutes that belong to FIB."
  },
  {
    "q": "Which approach best protects against negative marking on a reading MCQ-Multiple item?",
    "options": [
      "Select every option that shares a word with the passage",
      "Read the question first, find the relevant evidence, and select only options directly supported by it",
      "Always select two options because two are usually correct",
      "Choose the longest options to cover more content"
    ],
    "answer": 1,
    "explain": "Exact word matches can be traps. Read the question focus, locate the evidence, and select only options fully supported by that evidence."
  },
  {
    "q": "An option is true according to the passage but does not answer the question asked. What should you do?",
    "options": [
      "Select it anyway because it is factually true",
      "Do not select it — it is not a correct answer to this question",
      "Select it only if another option is definitely wrong",
      "Change the question to match the option"
    ],
    "answer": 1,
    "explain": "Correct options must answer the specific question, not merely be true statements. Re-read the question stem before finalising your selections."
  },
  {
    "q": "You have spent three minutes on one MCQ-Multiple question and are unsure about a fourth option. What should you do?",
    "options": [
      "Add it speculatively — every extra selection helps",
      "Leave it unselected unless you can point to evidence, and move on",
      "Keep searching until the section timer ends",
      "Replace your confident picks with two guesses"
    ],
    "answer": 1,
    "explain": "Adding unsupported options loses a point each and burns the Reading clock. Commit to evidence-backed picks, then move on to protect higher-weight FIB items."
  },
  {
    "q": "On Reading MCQ-Multiple, how many of the five options are correct?",
    "options": [
      "Exactly one",
      "Exactly two",
      "Either two or three",
      "Any number from one to five"
    ],
    "answer": 2,
    "explain": "Reading MCQ-Multiple presents five options, of which two or three are correct. Never assume all five or only one are right."
  },
  {
    "q": "You select two correct options and one incorrect option. What score does the item receive?",
    "options": [
      "0 points",
      "3 points",
      "2 points",
      "1 point"
    ],
    "answer": 3,
    "explain": "The two correct picks add 2 and the incorrect pick subtracts 1, leaving 1 point. The item score never drops below zero."
  },
  {
    "q": "In MCQ-Multiple, what happens if you select all five options?",
    "options": [
      "The score is capped at 1 point if three are correct, and 0 if only two are correct",
      "It guarantees full marks",
      "It scores 0 because selecting more than three is prohibited",
      "It scores full marks minus 1 point"
    ],
    "answer": 0,
    "explain": "Choosing all five adds wrong picks that cancel correct ones: 2 correct gives 2 − 3 = 0, while 3 correct gives 3 − 2 = 1."
  },
  {
    "q": "Which statement about negative marking in Reading MCQ-Multiple is correct?",
    "options": [
      "Wrong picks are penalised only when all correct options are chosen",
      "Every wrong pick subtracts one point, but the item cannot fall below zero",
      "Wrong picks subtract half a point each",
      "There is no penalty for wrong picks, so select every plausible option"
    ],
    "answer": 1,
    "explain": "Each wrong selection costs one point, but the total for the item is floored at zero rather than going negative."
  },
  {
    "q": "You have found three options that are clearly supported by the passage. What should you do with a fourth option you suspect might also be right?",
    "options": [
      "Select it, because a fourth correct answer is possible",
      "Select it and remove one of the first three",
      "Leave it unselected unless you can prove it is correct, since at most three options can be right",
      "Select it only if it is longer than the other options"
    ],
    "answer": 2,
    "explain": "There can be at most three correct options, so any fourth candidate must be a distractor. Select only what you can justify from the passage."
  },
  {
    "q": "Why is selecting an extra option 'just in case' a poor strategy in MCQ-Multiple?",
    "options": [
      "The test charges double for every selection after two",
      "Extra selections are ignored by the scoring system",
      "It reduces the time allowed for the next reading passage",
      "An unsupported pick can cancel a hard-won correct pick, lowering your score"
    ],
    "answer": 3,
    "explain": "A speculative pick earns nothing if wrong and subtracts one point, which can erase a correct selection. Leave unsupported options unselected."
  },
  {
    "q": "A candidate picks all three correct options plus one distractor. What is the item score?",
    "options": [
      "2 points",
      "3 points",
      "4 points",
      "0 points"
    ],
    "answer": 0,
    "explain": "Three correct picks earn 3 and the one distractor subtracts 1, for a total of 2 points."
  },
  {
    "q": "What is the safest rule for deciding whether to add a second or third selection?",
    "options": [
      "Add it if it contains words copied from the passage",
      "Add it if it is the shortest remaining option",
      "Add it only if you can point to specific passage evidence supporting it",
      "Add it if fewer than three options are currently selected"
    ],
    "answer": 2,
    "explain": "Every selected option should be tied to specific evidence in the passage. Selecting on hunches risks the −1 penalty for a wrong pick."
  },
  {
    "q": "What share of the Reading score does MCQ-Multiple carry, and what does that imply for pacing?",
    "options": [
      "13%, so spend about three minutes per item",
      "25%, so treat it as the top priority",
      "3%, so answer it last in the section",
      "5%, so keep each item brief and protect time for higher-weight tasks"
    ],
    "answer": 3,
    "explain": "MCQ-Multiple is worth 5% of Reading, so spending minutes here drains time from higher-weight tasks such as FIB and SWT."
  },
  {
    "q": "Which pairing of Reading tasks and their score shares is correct?",
    "options": [
      "MCQ-Multiple 25% and FIB Dropdown 5%",
      "MCQ-Multiple 5% and FIB Dropdown 25%",
      "MCQ-Multiple 5% and MCQ-Single 13%",
      "MCQ-Multiple 20% and FIB Drag & Drop 5%"
    ],
    "answer": 1,
    "explain": "MCQ-Multiple carries 5% of Reading while FIB Dropdown carries 25%. Keeping these weights straight helps you allocate time."
  },
  {
    "q": "What is a sensible time ceiling for one Reading MCQ-Multiple item?",
    "options": [
      "About one and a half to two minutes",
      "About thirty seconds",
      "About five minutes",
      "No ceiling; finish only when certain"
    ],
    "answer": 0,
    "explain": "At 5% of Reading, an MCQ-Multiple item deserves only about 90–120 seconds. Lingering longer risks leaving higher-value items unfinished."
  },
  {
    "q": "You have already spent almost three minutes on an MCQ-Multiple item and still have two options under consideration. What is the best action?",
    "options": [
      "Keep both selected to avoid missing a point",
      "Restart the passage from the beginning",
      "Choose only the option you can support with evidence, leave the doubtful one, and move on",
      "Wait until the section timer forces submission"
    ],
    "answer": 2,
    "explain": "Only evidence-backed picks earn points; adding a doubtful pick risks −1. Commit what you can support and move on."
  },
  {
    "q": "How should you read the passage for a Reading MCQ-Multiple item?",
    "options": [
      "Memorise every sentence before looking at the options",
      "Read only the first and last sentences",
      "Read the options first and then search for matching words",
      "Read the prompt to identify what it asks, then locate and weigh the relevant evidence"
    ],
    "answer": 3,
    "explain": "Reading the prompt first sets your purpose, then you locate the evidence needed to judge each option against that focus."
  },
  {
    "q": "Which option is the classic exact-word-match trap in MCQ-Multiple?",
    "options": [
      "An option that paraphrases a supported idea",
      "An option that repeats vocabulary from the passage but changes or distorts the relationship",
      "An option that is shorter than the passage sentence",
      "An option that answers the prompt in different words"
    ],
    "answer": 1,
    "explain": "Distractors often reuse exact vocabulary from the passage while changing the relationship or ignoring the prompt. Match for meaning, not shared words."
  },
  {
    "q": "How should you handle an option containing an absolute word such as 'always' or 'never'?",
    "options": [
      "Check whether the passage itself makes that absolute claim; usually it is a distractor",
      "Select it automatically because absolute claims sound academic",
      "Reject it automatically without checking the passage",
      "Select it whenever it is the longest option"
    ],
    "answer": 0,
    "explain": "Absolute qualifiers like 'always' or 'never' often overstate the passage. Verify whether the text itself makes such a strong claim before selecting it."
  },
  {
    "q": "Two options look nearly identical in meaning. What is the best inference for an MCQ-Multiple item?",
    "options": [
      "Both must be correct",
      "Neither can be correct",
      "Usually at most one is correct; compare each against the exact evidence in the passage",
      "Choose the longer of the two"
    ],
    "answer": 2,
    "explain": "If two options say nearly the same thing, both are rarely right at once. Test each against the exact passage wording to see which is supported."
  },
  {
    "q": "A distractor swaps the cause and the effect described in the passage. How can you detect it?",
    "options": [
      "Count the number of words it shares with the prompt",
      "Choose it if it sounds more dramatic",
      "Assume it is correct if it uses academic vocabulary",
      "Check the direction of the relationship against the sentence that states the cause and effect"
    ],
    "answer": 3,
    "explain": "Cause-effect reversal is a common trap; find the sentence stating the relationship and confirm which factor comes first or produces the other."
  },
  {
    "q": "Which option type is safest to select in MCQ-Multiple?",
    "options": [
      "An option whose full meaning is supported by a specific part of the passage",
      "An option that copies a memorable phrase from the passage",
      "An option that adds a reasonable fact not stated in the passage",
      "An option that is broader than the passage's claim"
    ],
    "answer": 0,
    "explain": "Safe selections are fully supported by specific passage evidence, not merely suggested by familiar wording or plausible outside facts."
  },
  {
    "q": "Why might an option that uses outside knowledge be wrong even if the fact is true?",
    "options": [
      "Outside knowledge is banned in the exam hall",
      "The task asks what the passage supports, not what is generally true",
      "Outside facts are always longer than passage facts",
      "The passage must contradict every outside fact"
    ],
    "answer": 1,
    "explain": "The task tests passage comprehension, so an option must be supported by the text even if the fact is true in the wider world."
  },
  {
    "q": "For an inference question in Reading MCQ-Multiple, what makes an option defensible?",
    "options": [
      "It seems possible in real life",
      "It repeats several words from the passage",
      "It follows logically from details stated in the passage without adding unsupported assumptions",
      "It states the most extreme conclusion"
    ],
    "answer": 2,
    "explain": "An inference must follow from stated details without adding extra assumptions. Plausibility alone is not enough."
  },
  {
    "q": "What does the word 'EXCEPT' in a reading question signal?",
    "options": [
      "Select every option that is true",
      "Select the main idea of the passage",
      "Select only options with negative meaning",
      "Select the option that is not supported by the passage while eliminating the supported ones"
    ],
    "answer": 3,
    "explain": "EXCEPT or NOT questions ask for the odd one out. Confirm three options against the passage and eliminate them to isolate the unsupported one."
  },
  {
    "q": "When a question asks for the main idea of a passage, which option should you favour?",
    "options": [
      "One that covers the central claim without focusing on a single supporting detail",
      "One that repeats the first sentence word for word",
      "One that lists one striking statistic",
      "One that is narrower than the passage's argument"
    ],
    "answer": 0,
    "explain": "Main-idea answers must cover the central claim rather than a single detail, copied sentence or narrower side point."
  },
  {
    "q": "When should you re-read a sentence in the passage during an MCQ-Multiple item?",
    "options": [
      "Only after selecting all options",
      "Never, because the first reading is always sufficient",
      "When checking the exact evidence for or against a specific option or relationship",
      "Before reading the question stem"
    ],
    "answer": 2,
    "explain": "Targeted re-reading saves time and verifies exact wording. Recheck the sentence that governs the option you are testing, not the whole passage."
  },
  {
    "q": "What is the best way to deal with a Reading MCQ-Multiple item that feels unusually hard?",
    "options": [
      "Spend six or seven minutes to be sure",
      "Skip reading it and select the longest options",
      "Select three random options to maximise expected points",
      "Make evidence-based selections for the parts you understand, leave unsupported options, and move on to protect time for FIB and SWT"
    ],
    "answer": 3,
    "explain": "Hard items should not consume the section clock. Secure evidence-backed points, skip unsupported options, and preserve time for heavier tasks."
  },
  {
    "q": "Which scoring statement is correct for an item with two correct answers if you select one correct and one incorrect option?",
    "options": [
      "2 points",
      "0 points",
      "−1 point",
      "1 point, with a warning"
    ],
    "answer": 1,
    "explain": "One correct pick earns 1 and the wrong pick costs 1, so the item scores 0. Negative marking cancels the gain."
  },
  {
    "q": "If you select no options on an MCQ-Multiple item, what is the result?",
    "options": [
      "0 points, and you forfeit any partial credit you could have earned",
      "1 point for caution",
      "A penalty of −1",
      "The item is marked correct by default"
    ],
    "answer": 0,
    "explain": "Leaving an item empty earns nothing. Even one supported selection would score 1, so select any options you can justify."
  },
  {
    "q": "Which habit most reduces errors on MCQ-Multiple?",
    "options": [
      "Selecting options as soon as a single word matches",
      "Reading all five options before reading the passage",
      "Matching each option independently against the question's focus and the evidence",
      "Choosing options of similar length"
    ],
    "answer": 2,
    "explain": "Checking each option separately against the prompt and evidence prevents word-match traps and accidental wrong selections."
  },
  {
    "q": "In MCQ-Multiple, why is 'the passage says' not enough reason to select an option?",
    "options": [
      "Because the passage is always unreliable",
      "Because only your opinion matters",
      "Because the option must be the longest",
      "Because the option must both be supported by the passage and answer the specific prompt"
    ],
    "answer": 3,
    "explain": "A selected option must satisfy two conditions: it is supported by the passage and it answers the specific question asked."
  },
  {
    "q": "Which option is the best example of an overgeneralisation trap?",
    "options": [
      "Some cities have reduced car use through congestion charges",
      "Congestion charges always eliminate all traffic problems",
      "A congestion charge can reduce peak-hour traffic",
      "Traffic levels fell after the charge was introduced in one city"
    ],
    "answer": 1,
    "explain": "Words such as 'always' and 'all' overstate the passage's more limited claim, making the option a classic overgeneralisation distractor."
  },
  {
    "q": "You have 90 seconds left and two MCQ-Multiple items remain, both worth 5% of Reading. What should you do?",
    "options": [
      "Select only the options you can confidently support on each item, then submit",
      "Spend all 90 seconds perfecting the first and leave the second blank",
      "Select all five options on both to guarantee points",
      "Re-read both passages from the start"
    ],
    "answer": 0,
    "explain": "With limited time, secure supportable points on both items instead of perfecting one or adding speculative selections that lose points."
  },
  {
    "q": "Which sign usually marks a distractor in a reading MCQ?",
    "options": [
      "It paraphrases the evidence accurately",
      "It answers the prompt directly",
      "It contains a sweeping word like 'only' or 'all' that the passage does not support",
      "It is shorter than the passage sentence"
    ],
    "answer": 2,
    "explain": "Sweeping qualifiers that the passage does not support are a warning sign. Reject options whose certainty exceeds the evidence."
  },
  {
    "q": "What is the best response when an option matches a passage word but the surrounding context changes its meaning?",
    "options": [
      "Select it because exact words earn credit",
      "Select it and hope the marking ignores context",
      "Ignore the context and check only spelling",
      "Reject it if the passage use does not support the option's complete claim"
    ],
    "answer": 3,
    "explain": "Shared vocabulary does not guarantee the option's meaning matches. Check whether the passage's context supports the entire claim."
  },
  {
    "q": "How much time should a candidate typically budget for an MCQ-Multiple item in the Reading section?",
    "options": [
      "A brief window of around one to two minutes",
      "Around four to five minutes",
      "As long as the whole section allows",
      "Around ten seconds"
    ],
    "answer": 0,
    "explain": "MCQ-Multiple is a low-weight task, so roughly one to two minutes per item keeps the section on pace."
  },
  {
    "q": "Why should you not assume that the shortest option is a distractor?",
    "options": [
      "Short options are always correct",
      "Option length does not indicate correctness; judge each option by its support in the passage",
      "The test forbids selecting short options",
      "Length is the main scoring criterion"
    ],
    "answer": 1,
    "explain": "Option length is not a scoring cue; short options can be right and long ones can be wrong. Judge each by its support in the passage."
  },
  {
    "q": "Why should you avoid choosing a pair of options just because they are similar in wording?",
    "options": [
      "Similar options are always both wrong",
      "The exam forbids selecting similar options",
      "Wording similarity is not evidence; each option must be checked separately against the passage",
      "Similar options are always both right"
    ],
    "answer": 2,
    "explain": "Two similar-sounding options may both be wrong or only one may be right. Evidence, not phrasing similarity, decides each selection."
  },
  {
    "q": "What is the best way to use the question stem on an MCQ-Multiple item?",
    "options": [
      "Ignore it and read only the options",
      "Copy it into your notes",
      "Use it only if the passage has no title",
      "Turn its focus into a question you answer from the passage before judging the options"
    ],
    "answer": 3,
    "explain": "The prompt defines what you must look for. Turning it into a focus question before comparing options reduces traps."
  },
  {
    "q": "Which choice best describes partial credit in MCQ-Multiple?",
    "options": [
      "Each supported selection earns a point, so stopping at two solid picks can be better than adding a risky third",
      "Credit is awarded only if every correct option is found",
      "Credit is doubled when all correct options are found",
      "Partial credit applies only to wrong answers"
    ],
    "answer": 0,
    "explain": "Partial credit rewards each supported pick, while a risky extra pick can cost a point. Two solid selections may be the optimal stop."
  },
  {
    "q": "A candidate selects 2 correct and 2 incorrect options. What is the score?",
    "options": [
      "−2 points",
      "2 points",
      "0 points",
      "1 point"
    ],
    "answer": 2,
    "explain": "Two correct picks give +2 and two wrong picks give −2, which totals 0."
  },
  {
    "q": "What should you do if an option is only partly supported by the passage?",
    "options": [
      "Select it because partial support equals full support",
      "Select it and ignore the unsupported part",
      "Select it if it is the longest",
      "Treat it as a distractor and select it only if the passage supports the whole claim"
    ],
    "answer": 3,
    "explain": "An option must be fully defensible to earn its point. Partly supported options act as distractors and risk a penalty."
  },
  {
    "q": "Which ordering of priorities makes sense on Reading MCQ-Multiple?",
    "options": [
      "Read slowly and check every word of the passage before choosing",
      "Read the prompt, skim for focus, check each option against evidence, then submit within the timebox",
      "Choose options first, then skim to justify them",
      "Choose the options that look most academic"
    ],
    "answer": 1,
    "explain": "Efficient item technique is prompt, focus, evidence check, then commit within the timebox. Reading everything slowly steals time from heavier tasks."
  },
  {
    "q": "When answering an MCQ-Multiple item, what should you do with options you have ruled out?",
    "options": [
      "Mentally or physically eliminate them so only defensible candidates remain",
      "Select them as backups",
      "Choose them if the remaining options seem too easy",
      "Recheck them for exact word matches and select those"
    ],
    "answer": 0,
    "explain": "Eliminating ruled-out options narrows the field and reduces the chance of accidentally selecting a distractor later."
  },
  {
    "q": "Why is vocabulary overlap a weak reason to pick an MCQ-Multiple option?",
    "options": [
      "Overlap is impossible in academic passages",
      "Overlap always signals a wrong answer",
      "The test deliberately uses copied words in distractors that misstate the passage",
      "Options without overlap are always wrong"
    ],
    "answer": 2,
    "explain": "Exam writers deliberately echo passage words in distractors that distort meaning. Judge the whole option, not the familiar phrase."
  },
  {
    "q": "Which situation suggests you are overthinking an MCQ-Multiple item?",
    "options": [
      "You can point to a sentence supporting each selected option",
      "You have ruled out two options quickly",
      "You have checked the prompt focus once",
      "You have read the same passage four times and still cannot justify a third pick"
    ],
    "answer": 3,
    "explain": "Repeated rereading without new evidence signals diminishing returns. Commit defensible picks and protect time for the rest of the section."
  },
  {
    "q": "What is the best evidence standard for selecting an option in MCQ-Multiple?",
    "options": [
      "You can identify the specific passage idea that justifies the whole option",
      "The option sounds generally sensible",
      "The option uses sophisticated vocabulary",
      "The option is shorter than the passage sentence"
    ],
    "answer": 0,
    "explain": "Each selected option needs specific textual justification. General plausibility, fancy vocabulary or brevity is not evidence."
  },
  {
    "q": "If a candidate is confident about exactly two options and unsure about the rest on an MCQ-Multiple item, what is the best score-maximising move?",
    "options": [
      "Select all five because partial credit rewards coverage",
      "Select only the two confident options and leave the uncertain ones",
      "Select one confident option and one uncertain option",
      "Leave the item blank to avoid negative marking"
    ],
    "answer": 1,
    "explain": "If only two options are genuinely supported, selecting those earns 2 points; uncertain extras risk cancelling them."
  }
];

export default questions;
