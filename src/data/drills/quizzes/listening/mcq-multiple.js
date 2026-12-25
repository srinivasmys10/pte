const questions = [
  {
    "q": "How is Listening Multiple Choice (Multiple Answers) scored?",
    "options": [
      "No penalty for wrong picks; each correct pick adds 1",
      "+1 per correct pick and −1 per wrong pick, minimum 0",
      "All-or-nothing with no partial credit",
      "2 points per correct pick and no penalty"
    ],
    "answer": 1,
    "explain": "Wrong picks cost a point each. Select only options you can defend from the recording; speculative selections can cancel real correct picks."
  },
  {
    "q": "What share of the Listening score is MCQ-Multiple?",
    "options": [
      "3%",
      "10%",
      "13%",
      "20%"
    ],
    "answer": 0,
    "explain": "Listening MCQ-Multiple is 3% of Listening. It is a low-weight task: avoid spending WFD time chasing it."
  },
  {
    "q": "What is the best way to handle the options on a listening MCQ-Multiple item?",
    "options": [
      "Read all five options carefully while the audio plays",
      "Take notes during the audio, then match each option to a specific note",
      "Select the options that repeat exact words from the speaker",
      "Choose the three longest options"
    ],
    "answer": 1,
    "explain": "Reading options while listening splits attention. Take short notes on main points, supports and stance, then check each option against your notes."
  },
  {
    "q": "An option is mentioned by the speaker but is presented as an opposing view the speaker rejects. Should you select it?",
    "options": [
      "Yes, because the words were spoken",
      "No — it does not reflect what the speaker actually claims",
      "Yes, if no other option is obviously correct",
      "Only if the question asks for a detail"
    ],
    "answer": 1,
    "explain": "Options must match the speaker's actual claim. Reversed positions and rejected views are classic distractors."
  },
  {
    "q": "You have 25 seconds left to decide and feel unsure about a third option. What is the best move?",
    "options": [
      "Select it in case it is correct",
      "Leave it unselected unless the evidence is clear, then move on",
      "Wait until the section timer ends",
      "Change your two confident picks to guesses"
    ],
    "answer": 1,
    "explain": "Selecting an unsupported option risks losing a point. Keep evidence-backed picks, skip speculative ones, and move on to protect other items."
  },
  {
    "q": "On a Listening Multiple Choice (Multiple Answers) item, how many options are shown and how many are usually correct?",
    "options": [
      "Five options; two or three correct",
      "Four options; exactly one correct",
      "Five options; exactly three correct",
      "Four options; two or three correct"
    ],
    "answer": 0,
    "explain": "Each item offers five options and requires you to select the two or three that are correct according to the recording."
  },
  {
    "q": "What is the maximum raw score available on one MCQ-Multiple item?",
    "options": [
      "1",
      "3",
      "2",
      "5"
    ],
    "answer": 1,
    "explain": "An item can have up to three correct options, so selecting all three with no wrong picks earns 3 points."
  },
  {
    "q": "You select all three correct options and one incorrect option. What is your score for that item?",
    "options": [
      "4",
      "3",
      "2",
      "1"
    ],
    "answer": 2,
    "explain": "Three correct picks give +3 and the one wrong pick subtracts 1, for a net score of 2."
  },
  {
    "q": "An item has two correct options. You select both plus two wrong options. What is your score?",
    "options": [
      "2",
      "1",
      "−2",
      "0"
    ],
    "answer": 3,
    "explain": "Two correct picks give +2 and two wrong picks subtract 2, leaving 0; scores never fall below zero."
  },
  {
    "q": "An item has three correct options. You confidently select two and leave the third unselected. What is your score?",
    "options": [
      "2",
      "1",
      "3",
      "0"
    ],
    "answer": 0,
    "explain": "Missing a correct option earns nothing, but it is not penalised, so two backed picks still score 2."
  },
  {
    "q": "You select one correct option and two wrong options on an item with three correct answers. What is your score?",
    "options": [
      "−1",
      "1",
      "0",
      "2"
    ],
    "answer": 2,
    "explain": "One correct pick (+1) is outweighed by two wrong picks (−2), which would give −1 but is floored at 0."
  },
  {
    "q": "You select all five options and three of them are correct. What is your score?",
    "options": [
      "0",
      "1",
      "3",
      "5"
    ],
    "answer": 1,
    "explain": "Three correct picks (+3) minus two wrong picks (−2) leaves 1, far below the 3 available for selecting only the correct options."
  },
  {
    "q": "What is the lowest score an MCQ-Multiple item can contribute?",
    "options": [
      "−3",
      "−1",
      "1",
      "0"
    ],
    "answer": 3,
    "explain": "Each wrong pick subtracts a point, but the item score is floored at 0 rather than going negative."
  },
  {
    "q": "You select two correct options and one wrong option. What is the net result?",
    "options": [
      "0 points",
      "2 points",
      "1 point",
      "3 points"
    ],
    "answer": 2,
    "explain": "Two correct picks (+2) minus one wrong pick (−1) gives 1 point, so the unsupported choice cost you a point."
  },
  {
    "q": "Which statement about the weighting of Listening MCQ-Multiple is correct?",
    "options": [
      "It is 3% of Listening only",
      "It is 3% of Listening and 3% of Reading",
      "It is 5% of Listening only",
      "It is 13% of Listening only"
    ],
    "answer": 0,
    "explain": "Listening MCQ-Multiple contributes 3% of the Listening score and nothing to Reading or Writing."
  },
  {
    "q": "Why should you avoid spending too long on one MCQ-Multiple item?",
    "options": [
      "Each extra minute automatically erases one correct pick from your score",
      "The section has no timer once the audio ends",
      "Items with five options cannot be reviewed",
      "It is worth only 3% of Listening, so do not overspend time"
    ],
    "answer": 3,
    "explain": "With just 3% of Listening at stake, a single item should not consume time needed for heavier tasks such as SST or WFD."
  },
  {
    "q": "What is the sensible order of actions for an MCQ-Multiple item?",
    "options": [
      "Read all five options before listening, then listen for word matches",
      "Select options as soon as you hear a matching word",
      "Note the main points, then match each option to your notes",
      "Predict the answers from the topic before the audio plays"
    ],
    "answer": 2,
    "explain": "Listen actively for main ideas and stance, take brief notes, and then test each option against that evidence after the recording."
  },
  {
    "q": "Why is it a mistake to read all five options continuously while the audio is playing?",
    "options": [
      "The options disappear after ten seconds",
      "It splits attention and can make you miss how ideas connect",
      "Reading options is only allowed after the timer ends",
      "The software blocks the audio playback while you read the options"
    ],
    "answer": 1,
    "explain": "Options can echo isolated words, so reading them during the recording fragments attention; note the argument first, then evaluate options."
  },
  {
    "q": "The question asks for the speaker's main ideas. One option accurately describes a supporting example. Should you select it?",
    "options": [
      "Yes, because it is factually true according to the recording",
      "Yes, if no other option looks stronger",
      "Only if the example contains a number",
      "No, because a supporting example is not a main idea"
    ],
    "answer": 3,
    "explain": "Correct options must answer the specific question; a true but minor supporting detail does not satisfy a main-ideas question."
  },
  {
    "q": "An option copies a phrase from the recording, but the speaker used that phrase to describe a view she later rejects. What should you do?",
    "options": [
      "Reject it because it reverses the speaker's actual position",
      "Select it because the exact words were spoken in the recording",
      "Select it only if it is the longest option",
      "Reject it only if another option is longer"
    ],
    "answer": 0,
    "explain": "Exact vocabulary is not proof of correctness; options must reflect the claim the speaker actually endorses, not a view she opposes."
  },
  {
    "q": "The speaker says a policy 'may reduce traffic'. Which option is supported?",
    "options": [
      "The policy will eliminate traffic",
      "The policy has reduced traffic in every city",
      "The policy may reduce traffic",
      "The policy cannot affect traffic"
    ],
    "answer": 2,
    "explain": "Correct options preserve the speaker's degree of certainty; turning 'may reduce' into 'will eliminate' overstates the claim."
  },
  {
    "q": "The speaker attributes view X to critics and view Y to her own research. An option states that the speaker supports X. What is this?",
    "options": [
      "A correct paraphrase of the speaker's own research",
      "A main idea if X was mentioned first",
      "A detail question that must be selected",
      "An attribution trap that should be rejected"
    ],
    "answer": 3,
    "explain": "Options that attach a view to the wrong person or group are attribution traps; track who holds each position as you listen."
  },
  {
    "q": "The speaker compares two cities, and an option swaps a feature of one city onto the other. What should you do?",
    "options": [
      "Reject it because the comparison is reversed",
      "Select it if both cities were mentioned",
      "Select it if the option is shorter than the others",
      "Reject it only if the speaker gave statistics"
    ],
    "answer": 0,
    "explain": "Comparison questions often test whether you kept the two cases and their features in the right order; swapped attribution is a classic distractor."
  },
  {
    "q": "The speaker presents a cause-and-effect chain, but an option treats the effect as the cause. What kind of distractor is this?",
    "options": [
      "A true supporting detail",
      "A direct restatement",
      "A reversed relationship",
      "A correct inference"
    ],
    "answer": 2,
    "explain": "Options that invert cause and effect contradict the recording's logic and should not be selected."
  },
  {
    "q": "The speaker says 'most large firms', and an option says 'all large firms'. Why should you reject the option?",
    "options": [
      "It is too narrow because it refers only to some firms",
      "It makes an unsupported absolute claim",
      "It repeats too many words",
      "It gives too much detail"
    ],
    "answer": 1,
    "explain": "Quantifiers matter: 'all' claims far more than 'most', so the option distorts the speaker's evidence."
  },
  {
    "q": "An option sounds plausible from general knowledge but the speaker never says it. What should you do?",
    "options": [
      "Select it if no other option fits",
      "Select it with one confident option to balance the score",
      "Select it if it uses academic vocabulary",
      "Leave it unselected because it is not in the recording"
    ],
    "answer": 3,
    "explain": "Options must be supported by the recording itself; outside knowledge can lead you to pick something the speaker did not claim."
  },
  {
    "q": "During the recording, what is the most useful note-taking focus for MCQ-Multiple?",
    "options": [
      "Recording main points, the speaker's stance, and key contrasts",
      "Writing down every single word of the recording in full sentences",
      "Copying the options from the screen",
      "Counting how many times each keyword is repeated"
    ],
    "answer": 0,
    "explain": "Brief notes on main ideas, attitude and contrasts give you evidence to check options once the audio finishes."
  },
  {
    "q": "The prompt asks 'What does the speaker say about remote work?' One option is true about remote work but does not answer what the speaker says. Should you select it?",
    "options": [
      "Yes, because the statement is accurate according to the recording",
      "Yes, if it is the longest option",
      "No, because it does not match the question focus",
      "Only if another option is obviously wrong"
    ],
    "answer": 2,
    "explain": "The correct options must both be true according to the recording and directly address the question focus."
  },
  {
    "q": "Two options are both stated in the recording, but the question asks only about the main causes of a problem. One option is a minor consequence. What should you do?",
    "options": [
      "Select both because both were stated",
      "Select only the option that answers the question about main causes",
      "Select neither and leave the item blank",
      "Select the consequence because consequences are usually easier to recall"
    ],
    "answer": 1,
    "explain": "Filter options through the question stem; a true statement that does not answer the focus is a distractor."
  },
  {
    "q": "What is the main reason for taking notes during a Listening MCQ-Multiple recording?",
    "options": [
      "To write a complete word-for-word transcript of the talk for later reading",
      "To fill the on-screen answer box while listening",
      "To count the seconds left in the recording",
      "To have evidence to match against options after the audio"
    ],
    "answer": 3,
    "explain": "Notes preserve the speaker's main claims and stance so you can check each option against what was actually said."
  },
  {
    "q": "An option repeats several academic words from the audio but changes the relationship between them. What is the best response?",
    "options": [
      "Check whether its meaning matches the speaker's point",
      "Select it because of the repeated words",
      "Select it if it is the second-longest option",
      "Reject it automatically because it repeats words from the speaker"
    ],
    "answer": 0,
    "explain": "Word-matching traps recycle vocabulary while distorting logic; verify the meaning against your notes rather than trusting shared words."
  },
  {
    "q": "You have two confident correct picks on an item. A third option feels familiar but you cannot link it to any note. What is the safest choice?",
    "options": [
      "Select it so you might gain a third point",
      "Replace one of your confident picks with the familiar option",
      "Leave it unselected to protect your 2 points",
      "Select it only if it is the longest option"
    ],
    "answer": 2,
    "explain": "Adding an unsupported wrong pick would cut your score from 2 to 1, so keep only picks backed by evidence."
  },
  {
    "q": "Compared with Summarize Spoken Text's 10% Listening weighting, how is MCQ-Multiple weighted?",
    "options": [
      "Higher, at 13% of the Listening score",
      "About a third as much, at 3%",
      "The same, at 10%",
      "Lower, at 1%"
    ],
    "answer": 1,
    "explain": "MCQ-Multiple is 3% of Listening, roughly a third of SST's 10% Listening share, so it deserves much less time."
  },
  {
    "q": "Which score is affected by Listening Multiple Choice (Multiple Answers)?",
    "options": [
      "Reading only",
      "Writing and Listening",
      "Listening, Reading and Writing",
      "Listening only"
    ],
    "answer": 3,
    "explain": "Unlike integrated tasks such as SST, Listening MCQ-Multiple contributes only to the Listening score, at 3%."
  },
  {
    "q": "What is the correct way to treat an option that contradicts the speaker's final conclusion?",
    "options": [
      "Reject it because it conflicts with the speaker's conclusion",
      "Select it if the idea appears earlier in the talk before the conclusion",
      "Select it if it contains the most detail",
      "Reject it only if it uses simple vocabulary"
    ],
    "answer": 0,
    "explain": "A correct option must be consistent with the speaker's conclusion, even if a similar idea was raised earlier as a counterargument."
  },
  {
    "q": "You briefly lose concentration and miss part of an MCQ-Multiple recording. What is the best recovery when the audio ends?",
    "options": [
      "Assume the missing section was unimportant and select all five options",
      "Pick the options that contain the most academic vocabulary",
      "Work from your notes and select only options you can justify",
      "Leave the entire item blank automatically"
    ],
    "answer": 2,
    "explain": "After a missed section, work from the notes you did capture and select only evidence-backed options; random picks risk cancelling correct ones."
  },
  {
    "q": "What does a question asking 'What are the main ideas?' require you to identify?",
    "options": [
      "Every supporting example mentioned anywhere in the talk",
      "Only the first sentence of the recording",
      "The speaker's exact wording",
      "The central claims that organise the talk"
    ],
    "answer": 3,
    "explain": "Main-idea questions target the central claims, not every detail or example, so prioritise the speaker's key points."
  },
  {
    "q": "The speaker lists three factors and an option combines two of them into a false cause-effect statement. Why is the option wrong?",
    "options": [
      "Because the recording never says one factor causes the other",
      "Because it mentions two of the three factors without explaining them",
      "Because three factors cannot fit in a summary",
      "Because the option is too short"
    ],
    "answer": 0,
    "explain": "Options that invent a causal link between facts the speaker merely listed are unsupported and should be rejected."
  },
  {
    "q": "How should you use the question stem when checking options?",
    "options": [
      "Ignore it because the options alone reveal the topic being tested",
      "Read it only after selecting options",
      "Use its focus to judge which true statements answer the question",
      "Choose options that repeat the stem's words"
    ],
    "answer": 2,
    "explain": "The stem defines the focus, such as cause, attitude or main idea, so it determines which factually true options are correct."
  },
  {
    "q": "An option states a detail that is true but too narrow to represent the speaker's argument as a whole. On a 'main ideas' question, what is it?",
    "options": [
      "A correct answer simply because the statement is true",
      "A detail distractor rather than a main idea",
      "A correct answer if it appears last",
      "An inference that must be selected"
    ],
    "answer": 1,
    "explain": "True but narrow details do not capture the central argument and are distractors when the question asks for main ideas."
  },
  {
    "q": "What does the negative marking on MCQ-Multiple imply about guessing?",
    "options": [
      "Every guess is free, so select all five options always",
      "You should never select more than one option",
      "Guessing is required because blank answers lose two points",
      "Unsupported guesses can cancel correct picks, so avoid them"
    ],
    "answer": 3,
    "explain": "A wrong pick subtracts one point and can wipe out the gain from a correct pick, so evidence should drive each selection."
  },
  {
    "q": "A question asks for the speaker's attitude towards a proposal. Which evidence should guide your selection?",
    "options": [
      "Evaluative words like 'promising', 'risky' or 'unproven'",
      "The number of statistics in the recording",
      "The length and grammatical complexity of each of the five options",
      "The first option in the list"
    ],
    "answer": 0,
    "explain": "Attitude questions hinge on evaluative language and qualifiers, not on the topic vocabulary or where an option sits."
  },
  {
    "q": "During the audio, the speaker says 'On the one hand... on the other hand...' and later states which side she favours. How should you note this?",
    "options": [
      "Record only the first side of the argument that is mentioned",
      "Ignore the contrast because it is only style",
      "Record both sides and mark the speaker's final position",
      "Write down every word of both sides"
    ],
    "answer": 2,
    "explain": "Contrast signposts often organise the correct options; noting both sides and the speaker's verdict prevents reversed-claim traps."
  },
  {
    "q": "An MCQ-Multiple item has five options and you are certain two are correct, while no other option has support. Should you hunt for a third correct option?",
    "options": [
      "Yes, because every item is guaranteed to contain three correct answers",
      "Yes, selecting a third option is risk-free",
      "No, you must select all five to earn credit",
      "No, items can have only two correct answers, so submit your two"
    ],
    "answer": 3,
    "explain": "Some items have two correct options and some have three; if only two are supported, submit those without adding a guess."
  },
  {
    "q": "What is the main risk of choosing the longest option on MCQ-Multiple?",
    "options": [
      "Length does not prove correctness; long options add claims",
      "Longer options are always wrong because they contain extra words",
      "Long options are penalised by the word counter",
      "The longest option is always a word-match trap"
    ],
    "answer": 0,
    "explain": "Correctness depends on evidence from the recording, not option length; longer options can smuggle in extra claims that distort the speaker's point."
  },
  {
    "q": "The speaker says a result is 'preliminary' and 'needs replication'. Which option is faithful?",
    "options": [
      "The result is already proven and final, needing no further work",
      "The result is early and needs further testing",
      "The result has been replicated many times",
      "The result is irrelevant to the topic"
    ],
    "answer": 1,
    "explain": "Faithful options preserve hedges such as 'preliminary' and 'needs replication' rather than turning them into confident claims."
  },
  {
    "q": "You realise after selecting three options that one of them contradicts a note you took. What should you do?",
    "options": [
      "Keep it because you have already clicked it on screen",
      "Add a fourth option to compensate",
      "Clear all selections and leave the item blank",
      "Deselect it and keep only note-supported options"
    ],
    "answer": 3,
    "explain": "Review before submitting; removing an option that conflicts with your notes avoids a −1 penalty and protects the supported picks."
  },
  {
    "q": "Why is MCQ-Multiple described as a low-weight but still worthwhile task?",
    "options": [
      "It is worth half of the Listening score",
      "It awards bonus points for selecting all options",
      "It is only 3% of Listening and quick with disciplined notes",
      "It replaces Write From Dictation in the Listening section"
    ],
    "answer": 2,
    "explain": "At 3% of Listening, each item matters modestly; an efficient listen-note-match routine keeps it from stealing time from heavier tasks."
  },
  {
    "q": "A speaker mentions a problem, two failed solutions, and one successful solution. Which option is most likely a correct main idea?",
    "options": [
      "A successful solution followed earlier failed attempts",
      "The first failed solution solved the problem",
      "The problem no longer exists",
      "The two failed solutions were never actually tried at all"
    ],
    "answer": 0,
    "explain": "Main-idea options should reflect the overall narrative; options that contradict the eventual outcome or the facts are wrong."
  },
  {
    "q": "In the final seconds of an MCQ-Multiple item, which selection is best?",
    "options": [
      "Every option that shares even one word or phrase with the recording",
      "All five options to guarantee partial credit",
      "Only one option because only one can be correct",
      "Only options supported by specific evidence from your notes"
    ],
    "answer": 3,
    "explain": "Evidence-backed picks maximise gain and limit −1 penalties; selecting all or keyword-matching options risks cancellations."
  }
];

export default questions;
