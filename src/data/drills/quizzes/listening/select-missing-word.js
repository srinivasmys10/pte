const questions = [
  {
    "q": "What happens at the end of the Select Missing Word recording?",
    "options": [
      "The final word or phrase is replaced by a beep; it is missing",
      "The entire final sentence is repeated twice",
      "The speaker states the answer explicitly",
      "The audio pauses for you to ask a question"
    ],
    "answer": 0,
    "explain": "The recording is complete except that the final word or short phrase is missing (replaced by a beep). You choose the option that completes the meaning."
  },
  {
    "q": "What share of the Listening score is Select Missing Word?",
    "options": [
      "1%",
      "8%",
      "13%",
      "20%"
    ],
    "answer": 0,
    "explain": "Select Missing Word is 1% of Listening — the smallest Listening weighting. Do not overspend time on it."
  },
  {
    "q": "What is the best strategy for Select Missing Word?",
    "options": [
      "Read the options carefully while the audio plays",
      "Follow the whole argument, predict the missing idea, then test each option by completing the final sentence",
      "Choose the option with the most academic vocabulary",
      "Guess before the audio starts"
    ],
    "answer": 1,
    "explain": "Follow the argument rather than isolated words. Predict the missing idea before reading the options, then check each option for semantic and grammatical fit."
  },
  {
    "q": "Where should you concentrate hardest in a Select Missing Word recording?",
    "options": [
      "The first five seconds",
      "The final ten seconds and the logic leading into the ending",
      "The middle example only",
      "The speaker's accent"
    ],
    "answer": 1,
    "explain": "The missing item completes the last sentence, so listen hardest as the recording closes and track the signposts leading into it."
  },
  {
    "q": "Why should you always select an option, even when unsure?",
    "options": [
      "Wrong answers deduct a point",
      "There is no negative marking and a blank scores zero anyway",
      "Only two options are ever plausible",
      "The task gives partial credit for every option"
    ],
    "answer": 1,
    "explain": "Select Missing Word has no negative marking. Eliminate and choose the best remaining option — it can only help."
  },
  {
    "q": "What exactly does the beep replace in a Select Missing Word recording?",
    "options": [
      "The first word of the recording",
      "The speaker's name and topic",
      "The final word or group of words",
      "The entire last sentence"
    ],
    "answer": 2,
    "explain": "Only the last word or short group of words is replaced by a beep. The rest of the final sentence is still audible and sets up the ending."
  },
  {
    "q": "Select Missing Word is about 1% of Listening while Write from Dictation is 13%. What does this imply for pacing?",
    "options": [
      "Answer promptly and save time for heavier tasks",
      "Spend several minutes checking every SMW option",
      "Skip SMW entirely to save time",
      "Treat SMW as the most important Listening task"
    ],
    "answer": 0,
    "explain": "Because SMW carries little weight on a shared clock, answer efficiently and protect time for high-value tasks such as Write from Dictation."
  },
  {
    "q": "Which skill score does Select Missing Word contribute to?",
    "options": [
      "Reading and Writing",
      "Speaking and Listening",
      "Writing only",
      "Listening only"
    ],
    "answer": 3,
    "explain": "Select Missing Word is a Listening-only task. Your response is scored correct or incorrect for Listening, not for Reading or Writing."
  },
  {
    "q": "How is a Select Missing Word item scored?",
    "options": [
      "Two points for each correct answer",
      "One point if correct and zero otherwise, with no penalty",
      "One point for each option that fits grammatically",
      "Half a point for a close prediction"
    ],
    "answer": 1,
    "explain": "The item is scored correct or incorrect: one point for the right option and zero otherwise. There is no partial credit or negative marking."
  },
  {
    "q": "All four options fit the grammar of the final sentence. What should decide your choice?",
    "options": [
      "Which continues the meaning and direction of the talk",
      "Which option contains the most advanced vocabulary",
      "Which option is listed first on the screen",
      "Which option is the longest one"
    ],
    "answer": 0,
    "explain": "Because all options are grammatically possible, meaning decides. Pick the one that continues the speaker's argument and matches the talk's direction."
  },
  {
    "q": "When do you first see the answer options for Select Missing Word?",
    "options": [
      "Only after you click Next",
      "Only after the beep has finished",
      "Never; the options are spoken aloud",
      "On screen before the recording begins"
    ],
    "answer": 3,
    "explain": "The options are shown during the countdown before the audio starts. Skim them quickly to anticipate the topic and possible direction of the ending."
  },
  {
    "q": "A talk says, 'As batteries became cheaper and charging stations spread, the number of electric cars began to ___'. Which option best completes the ending?",
    "options": [
      "decline",
      "disappear",
      "rise",
      "stagnate"
    ],
    "answer": 2,
    "explain": "Cheaper batteries and more charging stations point upward, so the number of electric cars would begin to rise. The other options contradict that direction."
  },
  {
    "q": "A speaker's tone can hint at the missing word's meaning. Which contrast fits a warm, positive tone?",
    "options": [
      "A warning about failure",
      "A positive outcome or benefit",
      "A neutral definition",
      "A list of dates"
    ],
    "answer": 1,
    "explain": "Tone narrows the meaning of the missing word. A warm, positive delivery is more likely to lead to a positive outcome than a warning."
  },
  {
    "q": "Why is the missing ending usually predictable from the context?",
    "options": [
      "Because the beep is placed at a random point in the talk",
      "Because all options are synonyms",
      "Because speakers always repeat their first sentence",
      "Because it completes a point the talk has been building toward"
    ],
    "answer": 3,
    "explain": "Speech is coherent: the ending completes the argument, comparison or example set up earlier. Following that logic lets you predict it before the beep."
  },
  {
    "q": "What is the best use of the noteboard during Select Missing Word?",
    "options": [
      "Two or three words tracking the talk's direction",
      "A full word-for-word transcript of every sentence",
      "A list of all four options",
      "Nothing; notes are banned"
    ],
    "answer": 0,
    "explain": "A couple of words capturing the direction or stance keeps your attention on the audio. Full transcription would distract you from the ending."
  },
  {
    "q": "What is a common mistake that makes the beep harder to predict?",
    "options": [
      "Skimming options before the audio",
      "Noting the speaker's direction",
      "Zoning out mid-talk and only waiting for the beep",
      "Reading the topic line"
    ],
    "answer": 2,
    "explain": "The ending depends on the whole argument. If you switch off during the talk, you cannot predict what the last sentence is leading toward."
  },
  {
    "q": "After the beep, how long should you spend choosing before moving on?",
    "options": [
      "Several minutes to be certain",
      "About ten to thirty seconds at most",
      "Until the next recording starts by itself",
      "Exactly five seconds"
    ],
    "answer": 1,
    "explain": "There is no per-item timer, but the Listening clock is shared. Aim to choose within about ten to thirty seconds and move on."
  },
  {
    "q": "Why should you listen closely to the structure of the last sentence?",
    "options": [
      "It tells you the speaker's name",
      "It repeats the title of the talk",
      "It contains the answer options",
      "Its grammar sets up the missing word or phrase"
    ],
    "answer": 3,
    "explain": "The clause before the beep determines what part of speech can follow. The sentence structure narrows which option can complete it."
  },
  {
    "q": "The options are all nouns such as 'economy' or 'temperature'. What does this suggest?",
    "options": [
      "The sentence needs a noun phrase at the end",
      "The final sentence ends with an adjective",
      "The talk is about grammar rules",
      "The missing word is a verb"
    ],
    "answer": 0,
    "explain": "If all options are nouns, the beep likely replaces a noun phrase. Listen for the topic or object the speaker is describing at the end."
  },
  {
    "q": "A speaker lists 'First..., second..., finally...' before the beep. What is the ending most likely to do?",
    "options": [
      "Introduce a completely new topic",
      "Abandon the list halfway",
      "Complete the final point in the list",
      "Repeat the speaker's name"
    ],
    "answer": 2,
    "explain": "A list builds toward its final item. After 'finally', the ending most likely completes that last point rather than switching topic."
  },
  {
    "q": "Why are some wrong options in Select Missing Word hard to reject?",
    "options": [
      "They are always grammatically impossible",
      "They fit the grammar but not the talk's direction",
      "They are never related to the topic",
      "They are spoken aloud before the beep"
    ],
    "answer": 1,
    "explain": "Distractors are designed to fit grammatically and sound topical. You reject them by checking whether they match the direction of the whole argument."
  },
  {
    "q": "Why should you avoid choosing an option just because it sounds academic?",
    "options": [
      "Academic words are banned in the exam",
      "Such options are always the shortest",
      "The speaker never uses academic words",
      "An impressive word may not fit this sentence's meaning"
    ],
    "answer": 3,
    "explain": "Impressive vocabulary can mask an option that does not complete the specific sentence. Judge fit with the argument, not how sophisticated a word sounds."
  },
  {
    "q": "A talk contrasts the past with the present using 'whereas' and 'but now'. What kind of ending does this set up?",
    "options": [
      "An ending that mirrors or reverses the earlier point",
      "A list of statistics only",
      "A quotation in a foreign language",
      "A summary of the speaker's qualifications"
    ],
    "answer": 0,
    "explain": "Contrast markers set up a comparison. The ending should complete the present side of that contrast, mirroring or reversing what was said about the past."
  },
  {
    "q": "After the beep, you change your mind about the answer. What can you do?",
    "options": [
      "The item is locked once you click an option",
      "You must restart the recording",
      "Click another option to replace it before moving on",
      "Type the correct word in a box"
    ],
    "answer": 2,
    "explain": "You can change your selection by clicking a different option before proceeding. The item locks only when you move to the next question."
  },
  {
    "q": "What happens after the beep while you are deciding?",
    "options": [
      "The next recording starts immediately",
      "The test closes the item after five seconds",
      "The next recording waits until you click Next",
      "The recording replays once automatically"
    ],
    "answer": 2,
    "explain": "The next recording does not begin until you click Next, so you have a brief window to choose. The shared Listening clock is still running."
  },
  {
    "q": "What does an incorrect choice cost you in Select Missing Word?",
    "options": [
      "One point deducted from Listening",
      "A penalty in both Reading and Writing",
      "Nothing, but you lose the point for the item",
      "Two points deducted from the overall score"
    ],
    "answer": 2,
    "explain": "There is no negative marking. A wrong answer simply earns zero for that item, so an educated guess costs nothing and may gain the point."
  },
  {
    "q": "A talk describes lower costs and better attendance, then ends, 'In short, the policy has been a ___'. Which prediction is best?",
    "options": [
      "failure",
      "rumour",
      "success",
      "delay"
    ],
    "answer": 2,
    "explain": "Lower costs and better attendance are positive results, and 'in short' introduces a conclusion. The natural completion is 'success'."
  },
  {
    "q": "You have predicted the ending before the beep. What should you do next?",
    "options": [
      "Match your prediction against all four options",
      "Select the first option that contains a familiar word",
      "Ignore the options and type your prediction",
      "Replay the audio to check"
    ],
    "answer": 0,
    "explain": "Prediction guides selection, but you still verify against every option. A distractor may be close, so check all four before choosing."
  },
  {
    "q": "A Select Missing Word recording lasts 40 seconds. How much time should the item take in total?",
    "options": [
      "About four seconds",
      "Exactly forty seconds, with no thinking time",
      "Five to ten minutes",
      "Roughly the recording plus ten to thirty seconds to choose"
    ],
    "answer": 3,
    "explain": "The recording plays once, then you need only a short decision window. The audio length plus roughly ten to thirty seconds is a sensible budget."
  },
  {
    "q": "What is the most useful thing to note while the audio plays?",
    "options": [
      "Every number the speaker mentions",
      "A few words capturing the talk's direction",
      "The spelling of technical terms",
      "The exact time each sentence begins"
    ],
    "answer": 1,
    "explain": "Notes should capture the overall direction or stance so you can predict the ending. Isolated numbers or spellings rarely help complete the final sentence."
  },
  {
    "q": "Once the beep sounds, what grammar clue can help you eliminate options?",
    "options": [
      "The speaker's accent",
      "The length of the recording",
      "The part of speech needed to finish the clause",
      "The number of options on screen"
    ],
    "answer": 2,
    "explain": "Work out whether the final clause needs a noun, verb, adjective or phrase. Options that cannot fill that slot can be eliminated immediately."
  },
  {
    "q": "How does Select Missing Word differ from Listening Multiple Choice, Single Answer?",
    "options": [
      "It asks you to predict an ending, not answer a comprehension question",
      "It gives you a full transcript of the audio to read",
      "It is scored with negative marking",
      "It lets you hear the audio twice"
    ],
    "answer": 0,
    "explain": "MCQ-Single tests comprehension of the recording. Select Missing Word asks you to predict the final words that complete the speaker's argument."
  },
  {
    "q": "What does it mean that the audio stops right before the missing word?",
    "options": [
      "The whole recording is unrelated to the options",
      "The answer is always the last option",
      "You must guess without listening",
      "The final sentence sets up an ending you can predict"
    ],
    "answer": 3,
    "explain": "The audible part of the last sentence gives the structure and direction of the ending. You predict from that context rather than guessing blindly."
  },
  {
    "q": "Which option is a typical Select Missing Word distractor?",
    "options": [
      "A word that is grammatically impossible",
      "A phrase that echoes the topic but reverses the conclusion",
      "A word in a different language",
      "A phrase longer than the recording"
    ],
    "answer": 1,
    "explain": "Distractors often sound topical and fit the grammar, but they reverse or contradict the conclusion. Match the direction of the talk."
  },
  {
    "q": "A talk on rising costs ends, 'which led to a sharp ___ in demand'. Which option fits the direction?",
    "options": [
      "increase",
      "recovery",
      "fall",
      "expansion"
    ],
    "answer": 2,
    "explain": "Rising costs would normally reduce demand, so 'a sharp fall' follows logically. The other options point in the opposite direction."
  },
  {
    "q": "Should you focus only on the final sentence or on the whole talk?",
    "options": [
      "Follow the whole argument, especially the ending",
      "Only the first ten seconds matter",
      "Only the final sentence matters, not what came before",
      "Only the options matter once the audio starts"
    ],
    "answer": 0,
    "explain": "The ending makes sense only in light of the whole talk. Follow the full argument, then focus hardest on the last sentence before the beep."
  },
  {
    "q": "The missing word comes after 'to'. Which option is most likely to fit grammatically?",
    "options": [
      "A past-tense verb",
      "A plural noun only",
      "An adjective ending in -ly",
      "A base-form verb or verb phrase"
    ],
    "answer": 3,
    "explain": "'To' followed by a gap usually signals an infinitive. A base-form verb or verb phrase is the most likely grammatical fit after it."
  },
  {
    "q": "Why is it risky to base your choice on one phrase you recognise from earlier in the talk?",
    "options": [
      "Recognised phrases are always mispronounced",
      "Several options may reuse audio words but mean something else",
      "The recording never repeats words",
      "Only options with numbers can be correct"
    ],
    "answer": 1,
    "explain": "Distractors often borrow words from the talk while changing their meaning. Check how the option completes the final sentence, not just whether a word was heard."
  },
  {
    "q": "Your prediction does not match any option exactly. What is the best next step?",
    "options": [
      "Leave the item blank",
      "Choose the last option",
      "Choose the option that continues the talk's direction",
      "Change your notes to match an option"
    ],
    "answer": 2,
    "explain": "If no option matches exactly, choose the closest paraphrase that continues the same direction. Never leave the item blank."
  },
  {
    "q": "What does it mean that the talk 'answers the question before the beep'?",
    "options": [
      "Earlier content signals the likely ending",
      "The beep itself contains a hidden word",
      "The options are read out in the audio",
      "The first sentence states the answer word"
    ],
    "answer": 0,
    "explain": "The content before the beep sets up the ending. If you follow the argument, you can predict the missing word before it is needed."
  },
  {
    "q": "How should you handle unfamiliar technical terms in a Select Missing Word talk?",
    "options": [
      "Stop listening and translate each term",
      "Assume the answer is always technical",
      "Choose the option with the longest technical word",
      "Keep following the overall argument and stance"
    ],
    "answer": 3,
    "explain": "You do not need to understand every term. The overall argument, tone and direction are enough to predict how the talk ends."
  },
  {
    "q": "A talk praises a scheme's results. Which option would be a direction trap?",
    "options": [
      "A conclusion praising its success",
      "A conclusion predicting it will fail",
      "A conclusion about its low cost",
      "A conclusion about its popularity"
    ],
    "answer": 1,
    "explain": "If the talk is consistently positive, a negative conclusion reverses its direction. Direction traps sound topical but contradict the stance."
  },
  {
    "q": "An option fits the grammar but contradicts the talk's conclusion. What should you do?",
    "options": [
      "Choose it because it fits grammatically",
      "Choose it if it is the longest",
      "Reject it, because meaning and direction matter more",
      "Keep it only if it repeats a word from the talk"
    ],
    "answer": 2,
    "explain": "Grammar alone cannot make an option correct. If it contradicts the speaker's conclusion or direction, reject it."
  },
  {
    "q": "Why skim the answer options before the recording starts?",
    "options": [
      "To learn the possible topic and direction to listen for",
      "To memorise all four options in order",
      "To decide the answer before hearing the audio",
      "To count how many words each option has"
    ],
    "answer": 0,
    "explain": "Skimming reveals the topic and the kind of endings offered, giving you a focus for listening. It does not mean choosing before hearing the talk."
  },
  {
    "q": "In the final sentence, which features should you listen for most?",
    "options": [
      "The speaker's accent",
      "Background noise",
      "The total length of the talk",
      "Connectors and words showing direction or contrast"
    ],
    "answer": 3,
    "explain": "Connectors such as 'but', 'so', 'whereas' or 'in short' show which way the sentence is heading. They are strong clues to the missing ending."
  },
  {
    "q": "A conclusion signpost such as 'in short' or 'ultimately' suggests what about the missing word?",
    "options": [
      "It will introduce a new unrelated topic",
      "It will complete a summary or conclusion",
      "It will be a number",
      "It will repeat the title of the talk"
    ],
    "answer": 1,
    "explain": "Signposts like 'in short' and 'ultimately' announce a summary or final judgment. The missing word should complete that concluding statement."
  },
  {
    "q": "A talk says, 'From our earliest ancestors right through to ___'. What is the ending likely to do?",
    "options": [
      "List the speaker's qualifications",
      "Contradict the theory of evolution",
      "Complete the comparison with a present-day example",
      "Return to the speaker's first job"
    ],
    "answer": 2,
    "explain": "'From... right through to...' sets up a span ending in the present. The missing phrase should complete that comparison."
  },
  {
    "q": "The final words before the beep are 'for example'. What is most likely to follow?",
    "options": [
      "An illustration of the point just made",
      "A formal acknowledgement of funding",
      "A list of the speaker's publications",
      "An apology for the recording quality"
    ],
    "answer": 0,
    "explain": "'For example' announces an illustration of the previous point. Predict a concrete case that fits the argument, not an unrelated detail."
  },
  {
    "q": "How can grammar help you eliminate options after the beep?",
    "options": [
      "By showing which option is longest",
      "By revealing the speaker's accent",
      "By ranking options alphabetically",
      "By ruling out options that cannot complete the clause structure"
    ],
    "answer": 3,
    "explain": "The structure before the beep dictates what can follow. Options with the wrong part of speech or clause shape can be ruled out at once."
  },
  {
    "q": "Why is Select Missing Word not worth spending extra minutes on?",
    "options": [
      "It is worth half the Listening score",
      "It is weighted at about 1% of Listening on a shared clock",
      "It has a long per-item timer",
      "It is scored twice for accuracy"
    ],
    "answer": 1,
    "explain": "Select Missing Word is only about 1% of the Listening score. Extra minutes are better saved for heavily weighted tasks later in the section."
  }
];

export default questions;
