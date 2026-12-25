const questions = [
  {
    "q": "How is Listening Multiple Choice (Single Answer) scored?",
    "options": [
      "+1 for the right answer, 0 otherwise, with no negative marking",
      "+1 for right, −1 for wrong",
      "2 points for a correct answer and 1 for a plausible one",
      "All-or-nothing across the whole block"
    ],
    "answer": 0,
    "explain": "Each MCQ-Single item gives 1 point for the correct option and 0 otherwise. There is no negative marking, so never leave it blank."
  },
  {
    "q": "What should you do in the first few seconds of a listening MCQ-Single item?",
    "options": [
      "Read the options before the audio starts",
      "Read the question stem and identify its focus: cause, detail, inference, purpose or attitude",
      "Write down every word from the prompt",
      "Predict the correct option without listening"
    ],
    "answer": 1,
    "explain": "Identify what the question is asking before the audio starts. That narrows your listening to the signposts that matter."
  },
  {
    "q": "Which listening signpost helps when the question asks for a cause?",
    "options": [
      "'For example'",
      "'Because', 'due to', 'the main reason'",
      "'In conclusion'",
      "'On the other hand'"
    ],
    "answer": 1,
    "explain": "Cause-and-effect questions hinge on causal signposts such as 'because', 'due to', 'as a result' and 'the main reason'. Listen for those."
  },
  {
    "q": "An option repeats several words from the recording. What should you do?",
    "options": [
      "Choose it — exact words prove it is correct",
      "Verify whether the option matches what the speaker actually means",
      "Reject it automatically",
      "Choose it only if it is the longest option"
    ],
    "answer": 1,
    "explain": "Word-matching traps are common. The option must reflect the speaker's meaning, not merely echo vocabulary from the audio."
  },
  {
    "q": "How long should a listening MCQ-Single item usually take?",
    "options": [
      "Roughly 55–90 seconds: audio, 5 seconds' thought, about 20–25 seconds to decide",
      "About 4 minutes",
      "About 10 seconds",
      "As long as it takes to be certain"
    ],
    "answer": 0,
    "explain": "Budget around a minute per item: listen for the focus, briefly check the options against your notes, then choose and move on."
  },
  {
    "q": "What is the weighting of Listening Multiple Choice, Single Answer in the Listening score?",
    "options": [
      "About 2% of Listening and under 1% of the overall score",
      "About 8% of Listening and 3% of the overall score",
      "About 13% of Listening and 5% of the overall score",
      "About 25% of Listening and 10% of the overall score"
    ],
    "answer": 0,
    "explain": "Listening MCQ-Single is weighted at roughly 2% of the Listening score and under 1% overall, so it matters but should not consume disproportionate time."
  },
  {
    "q": "A speaker says, 'Unlike earlier studies, which blamed diet, this research points to sleep.' What is the speaker doing?",
    "options": [
      "Summarising two studies that reached the same conclusion",
      "Giving an example of a healthy diet",
      "Contrasting earlier explanations with a new cause",
      "Asking the audience to choose between diet and sleep"
    ],
    "answer": 2,
    "explain": "'Unlike' contrasts the earlier explanation with the new one. The speaker is replacing diet with sleep as the cause."
  },
  {
    "q": "The question asks, 'What was the consequence of the new bus lanes?' Which signpost group should you listen for?",
    "options": [
      "For example, such as, including",
      "First, next, finally",
      "Although, despite, whereas",
      "As a result, consequently, which led to"
    ],
    "answer": 3,
    "explain": "A consequence question needs result signposts such as 'as a result', 'consequently' or 'which led to'. Cause words answer a different question."
  },
  {
    "q": "The question asks what the speaker implies about a museum's future. Which should you listen for?",
    "options": [
      "Exact dates and ticket prices",
      "Indirect signals such as 'if this continues' or 'unless'",
      "The number of visitors mentioned",
      "The exact pronunciation of the museum's name"
    ],
    "answer": 1,
    "explain": "Implication questions are answered by hedged or conditional language. Words like 'if this continues' and 'unless' reveal the speaker's unstated prediction."
  },
  {
    "q": "An option says, 'The scheme was completely successful.' The audio says, 'It was largely successful, though some residents objected.' Why is the option wrong?",
    "options": [
      "It repeats the speaker's exact words",
      "It confuses a cause with an effect",
      "It describes a different scheme",
      "It overstates the result and ignores the concession"
    ],
    "answer": 3,
    "explain": "'Completely' overstates 'largely' and drops the objection the speaker acknowledged. Strong absolute wording is a common distractor flaw."
  },
  {
    "q": "Two options paraphrase the same part of the recording. How should you choose between them?",
    "options": [
      "Pick the one that uses more academic vocabulary",
      "Pick the longer one because it contains more detail",
      "Pick the one that directly answers the question stem",
      "Pick the one that repeats the most words from the audio"
    ],
    "answer": 2,
    "explain": "Both may be true, but only one answers the specific question asked. Match the option to the focus of the stem, not to surface features."
  },
  {
    "q": "The audio says, 'The project was expensive. However, it reduced traffic by a third.' The question asks for the main benefit. Which option is correct?",
    "options": [
      "Traffic fell by about a third",
      "The project cost less than expected",
      "Residents strongly supported the project",
      "A third of residents objected to the cost"
    ],
    "answer": 0,
    "explain": "'However' signals the benefit after the drawback. Reduced traffic by a third is the stated benefit, while cost is the drawback."
  },
  {
    "q": "What is the main risk of writing full sentences while the MCQ-Single audio plays?",
    "options": [
      "The recording will restart automatically",
      "You may miss the next signpost while writing",
      "Notes are not allowed in this task",
      "It makes the correct option harder to read"
    ],
    "answer": 1,
    "explain": "Writing complete sentences takes your attention from the audio, so the next signpost or answer can pass unnoticed. Jot only key words."
  },
  {
    "q": "The speaker says, 'Adults need between seven and nine hours of sleep, though six may be enough for some.' The question asks for the generally recommended minimum. Which option is correct?",
    "options": [
      "Six hours",
      "Nine hours",
      "Seven hours",
      "Ten hours"
    ],
    "answer": 2,
    "explain": "The general recommendation starts at seven hours; six is only a possible exception for some. The exception is the distractor."
  },
  {
    "q": "The question asks about the speaker's attitude toward the proposal. Which cue matters most?",
    "options": [
      "The number of examples given",
      "The dates mentioned in the lecture",
      "The order of the speaker's slides",
      "Tone, evaluative adjectives and hedging"
    ],
    "answer": 3,
    "explain": "Attitude is carried by tone and evaluative language such as 'promising', 'doubtful' or 'unfortunately', not by dates or example counts."
  },
  {
    "q": "A speaker mentions 'funding cuts' only as an example, but says the main cause of the closure was low enrolment. The question asks for the main cause. Which option is the word-match trap to avoid?",
    "options": [
      "Funding cuts",
      "Low enrolment",
      "Rising rents nearby",
      "A change of leadership"
    ],
    "answer": 0,
    "explain": "'Funding cuts' echoes the audio but is only an example. Low enrolment is the stated main cause, so choose the meaning match."
  },
  {
    "q": "One option repeats words from the audio, while another uses a synonym paraphrase that matches the meaning. Which should guide your choice?",
    "options": [
      "Prefer the option with exact words from the speaker",
      "Prefer the meaning match, even when it is paraphrased",
      "Prefer the option with the most technical terms",
      "Prefer whichever option is placed first"
    ],
    "answer": 1,
    "explain": "Correct options often paraphrase the speaker. Exact repetition can be a trap, so judge by meaning rather than shared vocabulary."
  },
  {
    "q": "How many times can you hear the recording for a Listening MCQ-Single item in the exam?",
    "options": [
      "Once only",
      "Twice, if needed",
      "Three times",
      "As many times as you like"
    ],
    "answer": 0,
    "explain": "Each listening recording plays once only. Listen actively the first time and rely on your notes rather than expecting a replay."
  },
  {
    "q": "What is the most effective use of notepaper during a Listening MCQ-Single item?",
    "options": [
      "Transcribe every sentence of the recording word for word",
      "Write out all four options in full",
      "Jot key words tied to the question focus",
      "Draw a diagram of the speaker's argument"
    ],
    "answer": 2,
    "explain": "Brief notes tied to the question focus help you verify options without stealing attention from the audio. Full transcription is too costly."
  },
  {
    "q": "Why should you compare all four options before choosing?",
    "options": [
      "The first option on screen is usually incorrect",
      "Options must be read alphabetically",
      "Longer options are always the intended answer",
      "A distractor can seem right until you compare it"
    ],
    "answer": 3,
    "explain": "A plausible distractor may sound correct in isolation. Comparing all four against the audio exposes overstatement, reversal or missing scope."
  },
  {
    "q": "Two options both seem plausible. What usually separates the correct one?",
    "options": [
      "It uses more complex grammar",
      "It matches the speaker's degree of certainty and scope",
      "It is mentioned earlier in the recording than the others",
      "It is the only option with a number in it"
    ],
    "answer": 1,
    "explain": "The right option preserves the speaker's certainty and scope. A stronger claim or narrower detail may be true in part but inaccurate as an answer."
  },
  {
    "q": "The question asks for the main reason a project failed. One option describes a supporting detail; another gives the central cause. What should you choose?",
    "options": [
      "The option stating the central cause",
      "The supporting detail, because it is memorable",
      "Whichever option is shortest",
      "The option with the most formal wording"
    ],
    "answer": 0,
    "explain": "A 'main reason' question requires the central cause, not a supporting detail. Details are often included to distract from the main point."
  },
  {
    "q": "A speaker says, 'First, I'll outline the problem. Then I'll discuss two solutions.' What does this signal?",
    "options": [
      "A single cause-and-effect relationship between variables",
      "A quotation from another researcher",
      "A sequence of points that will follow in order",
      "The end of the lecture"
    ],
    "answer": 2,
    "explain": "'First' and 'then' are sequence signposts. They tell you the talk is organised into ordered parts and help you track where the answer will appear."
  },
  {
    "q": "What does a question that asks what can be inferred require?",
    "options": [
      "A personal opinion about the topic",
      "An exact quote from the speaker",
      "A full summary of every point in the recording",
      "A conclusion supported by clues in the audio"
    ],
    "answer": 3,
    "explain": "Inference questions ask for a conclusion the speaker implies rather than states directly. The correct option must be supported by clues in the audio."
  },
  {
    "q": "A speaker says, 'Not everyone agrees; critics argue that the cost is too high.' Why is this included?",
    "options": [
      "To prove that the cost has remained low for years",
      "To raise an objection the speaker may answer",
      "To provide a historical date for the project",
      "To signal that the topic is finished"
    ],
    "answer": 1,
    "explain": "Mentioning critics introduces a counterargument. Listen for whether the speaker then concedes or rebuts the objection."
  },
  {
    "q": "The audio says 'fifteen percent' and an option says '15%'. How should you treat this?",
    "options": [
      "As the same fact in another form",
      "As a contradiction, so reject it",
      "As a word-match trap",
      "As an example rather than a fact"
    ],
    "answer": 0,
    "explain": "Numbers and symbols written as figures are equivalent to the spoken form. Paraphrase includes converting spoken numbers to digits."
  },
  {
    "q": "During response time, what is the best order of steps?",
    "options": [
      "Choose the longest option, then check the stem",
      "Replay the audio mentally, then guess",
      "Eliminate clearly wrong options, then compare the rest",
      "Read the next item before answering this one"
    ],
    "answer": 2,
    "explain": "Elimination narrows the field quickly, then compare remaining options with your notes and the question focus before selecting."
  },
  {
    "q": "A speaker says, 'The commonly held view is X. But our data show Y.' What is the speaker's purpose?",
    "options": [
      "To repeat a widely accepted fact",
      "To list the steps of an experiment",
      "To define an unfamiliar term",
      "To challenge a common belief with new data"
    ],
    "answer": 3,
    "explain": "'But our data show' signals a challenge to the common view. Purpose questions often hinge on these contrast markers."
  },
  {
    "q": "A Listening MCQ-Single recording lasts about 45 seconds. Roughly how long should the whole item take?",
    "options": [
      "Ten to twenty seconds",
      "Under a minute and a half",
      "Four to five minutes",
      "As long as needed to be sure"
    ],
    "answer": 1,
    "explain": "The audio takes about 45 seconds, leaving only a short response window. A minute to a minute and a half per item is a sensible budget."
  },
  {
    "q": "The speaker says, 'That said, the evidence remains limited.' What does 'That said' signal?",
    "options": [
      "A concession or contrast with what came before",
      "A list of supporting examples that will follow",
      "A direct quotation from another researcher",
      "The start of a completely new topic"
    ],
    "answer": 0,
    "explain": "'That said' introduces a qualification or contrast after a previous point. It often marks the speaker's real reservation."
  },
  {
    "q": "Why does Listening MCQ-Single deserve less time than Write from Dictation?",
    "options": [
      "It is only available in the Speaking section",
      "It has negative marking that slows you down",
      "It carries about 2% of Listening versus 13% for dictation",
      "It cannot be answered without notes"
    ],
    "answer": 2,
    "explain": "MCQ-Single is worth roughly 2% of the Listening score, while Write from Dictation is about 13%. Give the heavier task your best time."
  },
  {
    "q": "The audio ends before you have finished reading the options. What should you do?",
    "options": [
      "Wait for the recording to replay",
      "Skip the item without answering",
      "Choose the option that repeats the most words",
      "Use your notes and predicted focus to choose"
    ],
    "answer": 3,
    "explain": "There is no replay, and skipping guarantees zero. Use the question focus and any notes to make the best supported choice."
  },
  {
    "q": "Audio: 'Electric cars are promising, but charging infrastructure remains a hurdle.' Question: What does the speaker suggest about electric cars?",
    "options": [
      "They are already cheaper than petrol cars",
      "Adoption depends on solving charging problems",
      "They offer no real environmental benefits at all",
      "They will soon replace all public transport"
    ],
    "answer": 1,
    "explain": "The speaker calls them promising but notes a hurdle. The implication is that wider adoption depends on overcoming charging infrastructure problems."
  },
  {
    "q": "Why should you be wary of options containing words like 'always' or 'never'?",
    "options": [
      "Speakers often qualify claims, so extremes distort them",
      "Such options are grammatically incorrect in every case",
      "Extreme words only appear in questions",
      "Those words are never used in academic English"
    ],
    "answer": 0,
    "explain": "Academic speech is usually qualified. Absolute options often overstate the evidence and make poor paraphrases of hedged claims."
  },
  {
    "q": "What is a paraphrase in a correct MCQ-Single option?",
    "options": [
      "A direct copy of the speaker's sentence",
      "A list of unrelated examples",
      "A different word order with new facts",
      "The same meaning expressed in different words"
    ],
    "answer": 3,
    "explain": "A paraphrase keeps the speaker's meaning but changes the wording. It should not introduce new facts or contradict the audio."
  },
  {
    "q": "The question asks for an example the speaker gives. Where in the audio is it most likely to appear?",
    "options": [
      "Before the speaker introduces the topic",
      "In the final sentence only",
      "After signposts like 'for example' or 'such as'",
      "Only inside the question prompt"
    ],
    "answer": 2,
    "explain": "Examples usually follow signposts such as 'for example', 'for instance' or 'such as'. Listen for the marker and note what follows."
  },
  {
    "q": "A speaker says, 'The trial lasted six months, or rather, six weeks.' Which detail should you trust?",
    "options": [
      "Six months, because it came first",
      "Six weeks, the corrected version",
      "Both figures equally",
      "Neither figure, because the speaker hesitated"
    ],
    "answer": 1,
    "explain": "'Or rather' introduces a self-correction. The corrected figure, six weeks, replaces the earlier slip."
  },
  {
    "q": "An option that is true according to the audio but does not answer the question is called what?",
    "options": [
      "A synonym paraphrase",
      "A main-idea summary",
      "A supported inference",
      "A true-but-irrelevant distractor"
    ],
    "answer": 3,
    "explain": "A true-but-irrelevant distractor is accurate but off target. Always check the option against the exact question stem."
  },
  {
    "q": "You know nothing about the lecture topic, astrophysics. How should you approach the MCQ-Single?",
    "options": [
      "Focus on the question and structural signposts",
      "Give up and choose option A",
      "Use outside knowledge to ignore the audio",
      "Translate every technical term before answering"
    ],
    "answer": 0,
    "explain": "Specialist knowledge is not required. The question focus and discourse signposts let you locate the answer even in an unfamiliar field."
  },
  {
    "q": "What is the main role of the question stem in a Listening MCQ-Single item?",
    "options": [
      "To provide the correct answer in disguise",
      "To summarise the entire recording",
      "To tell you what to listen for",
      "To test your reading speed"
    ],
    "answer": 2,
    "explain": "The stem defines the focus, such as cause, purpose or attitude. Use it to filter what matters in the recording and in the options."
  },
  {
    "q": "After you have selected your answer for an MCQ-Single item, what should you do?",
    "options": [
      "Replay the audio in your mind until certain",
      "Move on and preview the next question stem",
      "Change your answer at least once",
      "Write a summary of the recording"
    ],
    "answer": 1,
    "explain": "The shared clock keeps running. Once you choose, move on and use the next countdown to read the following question stem."
  },
  {
    "q": "The audio says a bridge was delayed by flooding at the site. Which option is the 'too broad' distractor?",
    "options": [
      "Bad weather across the region",
      "Flooding at the construction site",
      "A shortage of steel",
      "A change of contractor"
    ],
    "answer": 0,
    "explain": "'Bad weather across the region' generalises the specific site flooding. Too-broad options are loosely related but not accurately scoped."
  },
  {
    "q": "Two speakers disagree on several points. The question asks what both agree on. What should you listen for?",
    "options": [
      "Each speaker's strongest criticism",
      "The topic introduced first",
      "Any statistic either speaker mentions",
      "A shared point or concession both accept"
    ],
    "answer": 3,
    "explain": "For an agreement question, listen for common ground and concessions. Separate criticisms may be true but do not answer what both accept."
  },
  {
    "q": "What is the main risk of choosing the first option that sounds familiar?",
    "options": [
      "It is almost always the shortest option on screen",
      "It cannot be changed once you have read it",
      "It may be a word-match trap that ignores the question",
      "It will make the following recording harder to hear"
    ],
    "answer": 2,
    "explain": "Familiar wording can trigger a quick choice, but the option may echo the audio while missing the question focus. Check meaning against the stem."
  },
  {
    "q": "A speaker says, 'This is not to say that costs are irrelevant.' What does the speaker mean?",
    "options": [
      "Costs do not matter at all",
      "Costs still matter, though not the main point",
      "The speaker has forgotten the costs",
      "Costs are the only issue that matters here"
    ],
    "answer": 1,
    "explain": "'This is not to say' narrows a previous claim rather than cancelling it. Costs remain relevant even if they are not the central issue."
  },
  {
    "q": "The question asks for a cause, but the speaker never says 'because'. Which phrases should you track?",
    "options": [
      "First, second, finally",
      "For instance, such as, like",
      "However, although, despite",
      "Triggered, stemmed from, stems from"
    ],
    "answer": 3,
    "explain": "Cause can be expressed by verbs as well as conjunctions. 'Triggered' and 'stemmed from' identify causes without using 'because'."
  },
  {
    "q": "Why should you pay attention when a speaker repeats a key phrase?",
    "options": [
      "Repetition often marks the central idea",
      "Repeated words are always distractors",
      "It means the recording is about to end",
      "It shows the speaker has made a mistake"
    ],
    "answer": 0,
    "explain": "Speakers repeat ideas they consider important. Repetition is a strong clue to main-idea answers, though the option may paraphrase the phrase."
  },
  {
    "q": "Two options are worded very similarly. What is the best way to separate them?",
    "options": [
      "Choose the one that appears first",
      "Choose the one with more words",
      "Compare exact differences in scope and certainty",
      "Assume both are wrong and guess"
    ],
    "answer": 2,
    "explain": "Near-identical options usually differ in one small qualifier, scope or strength. Compare those differences against the speaker's exact claim."
  },
  {
    "q": "What should you do with an option that is only partly supported by the audio?",
    "options": [
      "Select it if no other option is longer",
      "Select it because partial support counts",
      "Treat it as correct if it sounds academic",
      "Reject it and look for one fully supported"
    ],
    "answer": 3,
    "explain": "A partly supported option is a near-miss distractor. The correct option must be fully defensible from what the speaker actually said."
  },
  {
    "q": "What is the final check before you select an option?",
    "options": [
      "That it contains the most words",
      "That it repeats the speaker's first sentence",
      "That it answers the stem and fits the audio",
      "That it matches your personal view"
    ],
    "answer": 2,
    "explain": "Confirm two things: the option answers the question asked and the audio supports it. Personal opinion and length are irrelevant."
  }
];

export default questions;
