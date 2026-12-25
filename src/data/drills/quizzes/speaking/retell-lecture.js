const questions = [
  {
    "q": "Which scores does Retell Lecture contribute to?",
    "options": [
      "Speaking only",
      "Listening and Writing",
      "Speaking and Listening",
      "Speaking and Reading"
    ],
    "answer": 2,
    "explain": "Retell Lecture is an integrated Listening + Speaking task worth 13% of Speaking and 13% of Listening."
  },
  {
    "q": "What is the timing for Retell Lecture?",
    "options": [
      "No prep; 30 s response",
      "10 s prep; 40 s response",
      "25 s prep; 40 s response",
      "10 s prep; 2 min response"
    ],
    "answer": 1,
    "explain": "You hear a lecture of up to 90 seconds, get 10 seconds to prepare, then have 40 seconds to retell it in your own words."
  },
  {
    "q": "Which note structure helps you retell a lecture coherently?",
    "options": [
      "Full transcript in sentences",
      "Main claim, 2–3 supporting points, and the conclusion",
      "A list of every number you heard",
      "Only the speaker's first and last sentences"
    ],
    "answer": 1,
    "explain": "Capture the main claim, two or three supports, and the conclusion. Retelling three points with one detail each is stronger than a fragmented list."
  },
  {
    "q": "What should you do with the 10 seconds of preparation?",
    "options": [
      "Write a word-for-word script",
      "Choose three points and a closing line",
      "Replay the lecture in your head from the start",
      "Read the next task's instructions"
    ],
    "answer": 1,
    "explain": "Prep is for selecting three points and deciding your first sentence. You do not have time to script the whole response."
  },
  {
    "q": "Which response is likely to earn the higher Content score?",
    "options": [
      "A detailed retell of one example you remember well",
      "A transcript-like listing of every phrase you understood",
      "The main claim, two supports and a conclusion in your own words",
      "Your personal opinion on the lecture topic"
    ],
    "answer": 2,
    "explain": "The rubric rewards main ideas, supporting detail and coherent synthesis. Memorised lines, transcripts and your own opinion do not belong in the retell."
  },
  {
    "q": "Roughly what share of your Speaking score does Retell Lecture contribute?",
    "options": [
      "About 13%",
      "About 4%",
      "About 25%",
      "About 40%"
    ],
    "answer": 0,
    "explain": "Retell Lecture contributes roughly 13% of the Speaking score, along with 13% of the Listening score."
  },
  {
    "q": "Which three aspects of a Retell Lecture response are scored?",
    "options": [
      "Grammar, spelling and vocabulary",
      "Content, oral fluency and pronunciation",
      "Content, grammar and range of vocabulary",
      "Fluency, coherence and task completion"
    ],
    "answer": 1,
    "explain": "Retell Lecture is scored on Content, Oral Fluency and Pronunciation. Grammar and vocabulary are not separate criteria for this task."
  },
  {
    "q": "What does the Content score for Retell Lecture reward?",
    "options": [
      "Clear pronunciation and a natural speaking rate",
      "Accurate grammar and an academic vocabulary",
      "Key ideas and details from the lecture",
      "A full forty-second response without pauses"
    ],
    "answer": 2,
    "explain": "Content rewards the key ideas and supporting details you take from the lecture. Delivery is scored separately under fluency and pronunciation."
  },
  {
    "q": "What happens to your Content score if your retell is off topic?",
    "options": [
      "It is capped at half marks",
      "It drops by one point only",
      "It is reduced but not zero",
      "It scores zero for that item"
    ],
    "answer": 3,
    "explain": "Content is judged on relevance to the lecture. An off-topic response receives no Content credit."
  },
  {
    "q": "How is a memorised, pre-prepared response likely to be scored for Content?",
    "options": [
      "It earns little or no Content credit",
      "It earns full Content marks if delivered fluently",
      "It earns extra marks for good pronunciation",
      "It only loses marks if it is too short"
    ],
    "answer": 0,
    "explain": "Content marks depend on ideas actually taken from the lecture. A memorised response that does not reflect the audio earns little or nothing."
  },
  {
    "q": "What should you do if you cannot recall a specific word from the lecture?",
    "options": [
      "Stop and wait until it comes to you",
      "Restart the response from the beginning",
      "Spell the word out slowly into the microphone",
      "Paraphrase the idea and keep speaking"
    ],
    "answer": 3,
    "explain": "Paraphrasing keeps your delivery fluent and still conveys the idea. Stopping or restarting damages fluency and loses content."
  },
  {
    "q": "Which response style usually earns a stronger Oral Fluency score?",
    "options": [
      "Frequent long pauses while choosing words",
      "Very fast speech with frequent restarts",
      "Smooth speech with natural pauses at phrases",
      "Reading your notes aloud word for word"
    ],
    "answer": 2,
    "explain": "Oral Fluency rewards smooth, natural phrasing and rhythm. Long pauses, restarts and word-by-word reading disrupt the flow."
  },
  {
    "q": "What does the Pronunciation score in Retell Lecture mainly assess?",
    "options": [
      "Whether your accent sounds native",
      "How clearly your speech is understood",
      "How quickly you can speak",
      "Whether you use complex vocabulary"
    ],
    "answer": 1,
    "explain": "Pronunciation is judged on intelligibility and clarity of sounds, not on removing your accent."
  },
  {
    "q": "Your retell is fluent and clearly pronounced but includes only minor details and no main idea. What is the likely result?",
    "options": [
      "A strong score because fluency carries all the marks",
      "A high Pronunciation score with zero fluency",
      "A full score for good pronunciation alone",
      "A low Content score despite good delivery"
    ],
    "answer": 3,
    "explain": "Content and delivery are scored separately. Strong fluency and pronunciation cannot compensate for missing the lecture's main idea."
  },
  {
    "q": "Which note-taking approach is most useful while the lecture plays?",
    "options": [
      "An outline of keywords, arrows and abbreviations",
      "A complete word-for-word transcript of the speaker",
      "A single list of every number and date mentioned",
      "Only the first sentence and the final sentence"
    ],
    "answer": 0,
    "explain": "A structured keyword outline captures relationships between ideas quickly. Full transcripts and unstructured lists are too slow or miss the argument."
  },
  {
    "q": "Why should you avoid trying to write every word during a Retell Lecture?",
    "options": [
      "Writing is not permitted during the listening phase",
      "Notes are collected and marked by the examiner",
      "You cannot write fast enough and will miss key ideas",
      "Only numbers and dates are worth writing down"
    ],
    "answer": 2,
    "explain": "The lecture plays once at natural speed. Trying to transcribe it makes you fall behind and miss the main points."
  },
  {
    "q": "The speaker says 'There are three main reasons'. What should you note?",
    "options": [
      "The exact wording of the speaker's introduction",
      "Three numbered reasons with a keyword for each",
      "Only the first reason the speaker gives",
      "A personal response to each reason"
    ],
    "answer": 1,
    "explain": "Signposting tells you the structure of the lecture. Numbering each reason with a keyword gives you a ready-made retell outline."
  },
  {
    "q": "How should you use your notes during the 40-second response?",
    "options": [
      "Read every line aloud from start to finish",
      "Recopy them neatly as you speak",
      "Ignore them completely and improvise",
      "Glance at them to recall your structure"
    ],
    "answer": 3,
    "explain": "Notes should prompt your memory, not become a script. Glancing at keywords helps you speak naturally while staying organised."
  },
  {
    "q": "What is the main purpose of noting signpost phrases such as 'however' and 'therefore'?",
    "options": [
      "To track how the argument develops and turns",
      "To copy the speaker's grammar exactly",
      "To fill the response with linking words",
      "To estimate how long the lecture will last"
    ],
    "answer": 0,
    "explain": "Signposts reveal contrast, cause and conclusion in the argument. Noting them helps you retell the logic of the lecture rather than isolated facts."
  },
  {
    "q": "The speaker spends a long time on one detailed example. What is the best note?",
    "options": [
      "Every statistic mentioned in the example",
      "Nothing at all from that section",
      "A short label and the point it illustrates",
      "Your own opinion about the example"
    ],
    "answer": 2,
    "explain": "Examples support a main point, so record a brief label and what it illustrates. You do not need every statistic from a long example."
  },
  {
    "q": "Which opening sentence is best for a Retell Lecture response?",
    "options": [
      "This lecture was really interesting and I agree with it.",
      "The lecture focused on ... and argued that ...",
      "I did not hear the beginning, so I will skip it.",
      "The speaker used many words to explain a topic."
    ],
    "answer": 1,
    "explain": "A strong opening states the topic and main claim clearly, giving your retell a focus. Personal reactions and vague remarks earn no Content credit."
  },
  {
    "q": "What should you do if you realize you have misstated a point halfway through your retell?",
    "options": [
      "Restart the entire response from the beginning",
      "Stop speaking and wait for the next question",
      "Repeat the previous sentence until time expires",
      "Correct it briefly and keep moving"
    ],
    "answer": 3,
    "explain": "A brief correction keeps your response coherent and preserves fluency. Restarting wastes time and disrupts the flow."
  },
  {
    "q": "What should you do if you miss the first few seconds of the audio?",
    "options": [
      "Stay calm and capture the main ideas that follow",
      "Give up on the item and wait quietly",
      "Guess the topic and invent supporting details",
      "Ask the invigilator to replay the clip"
    ],
    "answer": 0,
    "explain": "The audio is played only once. Staying calm and listening for the main claim and supports that follow salvages the item."
  },
  {
    "q": "How many times is the Retell Lecture audio played?",
    "options": [
      "Twice only",
      "Three times",
      "As many times as you request",
      "Once only"
    ],
    "answer": 3,
    "explain": "The lecture is played once only, so you must listen actively and take structured notes the first time."
  },
  {
    "q": "Which statement about preparation time in Retell Lecture is correct?",
    "options": [
      "There is no preparation time before you speak",
      "You get 10 seconds to organise your points",
      "You get 40 seconds to prepare a written script",
      "You get one minute to discuss with a partner"
    ],
    "answer": 1,
    "explain": "After the audio ends you have 10 seconds of preparation time before the 40-second response timer starts."
  },
  {
    "q": "What happens immediately after the 10-second preparation countdown ends?",
    "options": [
      "The next lecture begins automatically",
      "You must click a button to begin recording",
      "You hear a tone and recording starts",
      "You are given ten more seconds"
    ],
    "answer": 2,
    "explain": "A tone signals that the microphone is open and your 40-second response time has begun, so start speaking straight away."
  },
  {
    "q": "Should you read the on-screen instruction aloud as your response?",
    "options": [
      "Yes, it adds useful fluency marks",
      "No, it is not lecture content",
      "Yes, but only for the first ten seconds",
      "No, reading aloud is prohibited in the test"
    ],
    "answer": 1,
    "explain": "Reading the instruction does not retell the lecture and earns no Content credit. Use the response time for the lecture's ideas."
  },
  {
    "q": "What should you do with any time remaining after you have covered your main points?",
    "options": [
      "Add another relevant supporting detail",
      "Repeat your first sentence more slowly",
      "Talk about your own experience of the topic",
      "End the recording early to save time"
    ],
    "answer": 0,
    "explain": "Use remaining time to add relevant detail or reinforce the conclusion. Repetition and personal stories do not add Content marks."
  },
  {
    "q": "Why is it important to state the lecture's main claim early in your response?",
    "options": [
      "It automatically earns full pronunciation marks",
      "It lets you skip all supporting details later",
      "It proves you listened to the entire lecture",
      "It gives your retell a clear focus for the listener"
    ],
    "answer": 3,
    "explain": "Stating the main claim early frames your retell and helps the listener follow your supports. It does not replace supporting detail."
  },
  {
    "q": "Which of these should you generally leave out of a Retell Lecture response?",
    "options": [
      "Your personal opinion on the topic",
      "The speaker's main conclusion at the end",
      "A key supporting example from the lecture",
      "A brief mention of the topic"
    ],
    "answer": 0,
    "explain": "The task asks you to retell what the speaker said. Your own opinion is not lecture content and earns no Content marks."
  },
  {
    "q": "A lecture gives one main claim, two supporting reasons and a conclusion. Which response structure best matches the task?",
    "options": [
      "A list of isolated words in random order",
      "Only the conclusion repeated twice",
      "Claim, two supports, then the conclusion",
      "A personal story loosely inspired by the topic"
    ],
    "answer": 2,
    "explain": "Following the lecture's own structure of claim, supports and conclusion produces a coherent retell with strong Content coverage."
  },
  {
    "q": "What is the best way to fill a pause when you cannot think of the next point?",
    "options": [
      "Stop speaking until the timer ends",
      "Use a brief natural filler and move on",
      "Switch to an unrelated topic you know well",
      "Repeat the last word several times"
    ],
    "answer": 1,
    "explain": "A very brief filler is acceptable, but long pauses or unrelated content damage fluency and content. Move to your next noted point."
  },
  {
    "q": "How should you deliver your Retell Lecture to support good Pronunciation marks?",
    "options": [
      "Speak as softly as possible to avoid errors",
      "Exaggerate your accent to sound confident",
      "Rush through difficult words to hide them",
      "Speak clearly with natural stress and clear sounds"
    ],
    "answer": 3,
    "explain": "Pronunciation rewards clear, intelligible speech with natural stress. Speaking too softly or rushing through words lowers clarity."
  },
  {
    "q": "What is the recommended way to handle a technical term you do not understand during the lecture?",
    "options": [
      "Note where it appears and listen for its context",
      "Memorise the word and repeat it later",
      "Ignore the whole section that mentions it",
      "Spend the rest of the lecture working it out"
    ],
    "answer": 0,
    "explain": "Context often explains a technical term well enough to retell the idea. Do not let one unknown word derail your listening."
  },
  {
    "q": "Which note layout makes it easiest to retell three points without getting lost?",
    "options": [
      "A dense paragraph copied from the screen",
      "A circle of random words in the margin",
      "A short vertical list of numbered keywords",
      "A full sentence for every minute of audio"
    ],
    "answer": 2,
    "explain": "A numbered vertical list mirrors the order of your response, so you can glance and move from one point to the next smoothly."
  },
  {
    "q": "What should you note when the speaker says that a second study produced a different result?",
    "options": [
      "Only the first study's findings",
      "The contrast and the reason given for it",
      "The date the speaker first read the studies",
      "Your own guess about which study is right"
    ],
    "answer": 1,
    "explain": "The contrast is a key part of the lecture's argument. Record the difference and the explanation the speaker gives for it."
  },
  {
    "q": "Which phrase best signals to the listener that you are moving to a supporting point?",
    "options": [
      "In conclusion, ...",
      "To summarise my own personal view, ...",
      "For my own part, ...",
      "First, the lecture notes that ..."
    ],
    "answer": 3,
    "explain": "Ordinal signposts such as 'First' introduce a supporting point clearly. Conclusion phrases and personal remarks do not frame lecture content."
  },
  {
    "q": "What should you do before the audio begins?",
    "options": [
      "Read the prompt carefully and get ready to listen",
      "Start writing a generic template response",
      "Cover your notes and close your eyes",
      "Press the pause button on your headset"
    ],
    "answer": 0,
    "explain": "Use the moments before playback to read the task prompt and focus your attention. Generic templates written in advance will not fit the lecture."
  },
  {
    "q": "Which is the strongest reason to use your own words rather than memorised phrases?",
    "options": [
      "It guarantees a perfect Content score",
      "It removes the need to mention supporting details",
      "It shows understanding and fits the task's wording",
      "It lets you speak for longer than forty seconds"
    ],
    "answer": 2,
    "explain": "The task asks you to retell in your own words, and paraphrasing shows understanding. Memorised chunks may not match the lecture content."
  },
  {
    "q": "In Retell Lecture, how is Oral Fluency different from Pronunciation?",
    "options": [
      "They are two names for the same single score",
      "Smooth flow versus clarity of sounds",
      "Fluency is only speed; pronunciation is only accent",
      "Pronunciation is scored only in tasks without audio"
    ],
    "answer": 1,
    "explain": "Oral Fluency assesses smooth rhythm, flow and pausing, while Pronunciation assesses how clearly individual sounds and words are produced."
  },
  {
    "q": "Which habit most likely lowers your Oral Fluency score?",
    "options": [
      "Pausing briefly between major ideas",
      "Using natural contractions",
      "Stressing important words",
      "Self-correcting every small word error"
    ],
    "answer": 3,
    "explain": "Constant self-correction breaks the flow of speech. Brief natural pauses and stress on key words support fluency."
  },
  {
    "q": "What is the best response if you genuinely cannot remember any supporting details from the lecture?",
    "options": [
      "State the main idea and add whatever you recall",
      "Invent several details that sound plausible",
      "Speak only about your own opinion for 40 seconds",
      "Remain silent to avoid saying something wrong"
    ],
    "answer": 0,
    "explain": "Stating the main idea clearly still has Content value. Inventing details or speaking off topic does not, and silence earns nothing."
  },
  {
    "q": "Which statement about using a pre-learned template in Retell Lecture is accurate?",
    "options": [
      "Templates are required to earn full fluency marks",
      "Templates replace the need to listen carefully",
      "Templates aid structure but need lecture content",
      "Templates score zero for the whole response"
    ],
    "answer": 2,
    "explain": "A template can provide useful signposting and structure, but it must be filled with ideas from the actual lecture to earn Content marks."
  },
  {
    "q": "When does the Retell Lecture response timer begin?",
    "options": [
      "Before the lecture audio starts",
      "As soon as the preparation time ends",
      "Halfway through the lecture audio",
      "After you finish your first sentence"
    ],
    "answer": 1,
    "explain": "The 40-second response timer starts when the 10-second preparation countdown ends, not when you begin speaking."
  },
  {
    "q": "A lecture explains that city trees lower temperatures through shade and evaporation. Which retell best meets the Content criteria?",
    "options": [
      "I think every city should plant more trees because they are nice.",
      "Trees, cool, cities, shade, evaporation, parks, summer, heat.",
      "The speaker said trees are good and then talked for a long time.",
      "City trees cool urban areas through shade and evaporation."
    ],
    "answer": 3,
    "explain": "The strongest retell states the lecture's main idea and key mechanisms in own words. Opinion, word lists and vague remarks miss the content."
  },
  {
    "q": "Why should you avoid reading your notes word for word in Retell Lecture?",
    "options": [
      "Read speech sounds unnatural and reduces fluency",
      "It is not allowed to look at notes while speaking",
      "The microphone only picks up natural speech",
      "Notes never contain useful keywords"
    ],
    "answer": 0,
    "explain": "Reading aloud in a halting, written style hurts oral fluency and sounds unnatural. Notes should be prompts for spontaneous speech."
  },
  {
    "q": "What should you do during the first few seconds of the preparation time?",
    "options": [
      "Write down every word of the introduction",
      "Check whether the next item has loaded",
      "Decide your opening sentence and key points",
      "Translate the lecture topic into your first language"
    ],
    "answer": 2,
    "explain": "Preparation time is short, so choose your opening line and the key points you will cover. There is no time for full sentences or translation."
  },
  {
    "q": "How should you respond if you hear a lecture on a topic you already know very well?",
    "options": [
      "Retell only what the speaker actually said",
      "Add facts you learned elsewhere to show expertise",
      "Skip the lecture and answer from memory",
      "Challenge the speaker's claims in your response"
    ],
    "answer": 0,
    "explain": "Content is based on the lecture actually played. Extra facts from outside the audio do not earn marks and may crowd out key points."
  },
  {
    "q": "Which situation is most likely to reduce your Content score?",
    "options": [
      "Paraphrasing the speaker's main idea",
      "Using signposting phrases such as 'first'",
      "Pausing briefly to check your notes",
      "Adding your own opinion instead of lecture points"
    ],
    "answer": 3,
    "explain": "Content marks come from lecture ideas, so replacing them with personal opinion lowers Content. Brief pauses and signposting do not."
  },
  {
    "q": "What is the overall recommended approach to a Retell Lecture item?",
    "options": [
      "Note key points, then retell them in your own words",
      "Write everything down, then read your notes aloud",
      "Speak immediately when the audio starts to save time",
      "Memorise a model answer on a likely lecture topic"
    ],
    "answer": 0,
    "explain": "Listen actively, capture an outline of key points, and retell them fluently in your own words during the 40-second response."
  }
];

export default questions;
