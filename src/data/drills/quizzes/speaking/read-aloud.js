const questions = [
  {
    "q": "On current PTE Academic, which scores does Read Aloud contribute to?",
    "options": [
      "Speaking only",
      "Speaking and Reading",
      "Reading only",
      "Listening and Speaking"
    ],
    "answer": 0,
    "explain": "Since the 2025 update Read Aloud is scored for Speaking only (9% of Speaking). Notes claiming it also feeds Reading are outdated."
  },
  {
    "q": "In Read Aloud, what is counted as an error?",
    "options": [
      "Only skipped words",
      "Every replacement, omission or insertion",
      "Only mispronounced long words",
      "Only repeated phrases"
    ],
    "answer": 1,
    "explain": "Each replacement, omission or insertion counts as one error. Content accuracy carries partial credit, so keep going after a slip."
  },
  {
    "q": "What is the best use of the 30–40 seconds of preparation?",
    "options": [
      "Read silently at speed once",
      "Write the passage down word for word",
      "Practise a generic opening sentence",
      "Chunk the passage into 3–5 meaning groups and rehearse tricky words"
    ],
    "answer": 3,
    "explain": "Slash the text into sense groups and quietly rehearse names, numbers or technical words. Phrasing and accuracy matter more than speed."
  },
  {
    "q": "About how fast should you read a Read Aloud passage?",
    "options": [
      "As fast as you can without pausing",
      "Around 90 words per minute",
      "Around 140 words per minute",
      "Around 220 words per minute"
    ],
    "answer": 2,
    "explain": "A natural academic pace is roughly 130–150 words per minute. Sixty words at 140 wpm takes about 26 seconds, safely inside the response window."
  },
  {
    "q": "You mispronounce a word halfway through Read Aloud. What should you do?",
    "options": [
      "Keep going smoothly from where you are",
      "Restart the passage from the beginning",
      "Stop and wait for the next item",
      "Spell the word aloud and continue"
    ],
    "answer": 0,
    "explain": "Never restart: that adds omissions and broken fluency. Keep reading naturally — one error costs far less than a restart."
  },
  {
    "q": "Which three criteria are used to score Read Aloud?",
    "options": [
      "Content, Oral Fluency and Pronunciation",
      "Grammar, Vocabulary and Pronunciation",
      "Content, Grammar and Oral Fluency",
      "Pronunciation, Vocabulary and Spelling"
    ],
    "answer": 0,
    "explain": "Each Read Aloud response is judged on Content, Oral Fluency and Pronunciation. Grammar and vocabulary are not separate criteria for this task."
  },
  {
    "q": "You read a passage smoothly but replace one key word with a synonym. Which criterion does this directly reduce?",
    "options": [
      "Pronunciation",
      "Content",
      "Oral Fluency",
      "Vocabulary"
    ],
    "answer": 1,
    "explain": "Replacing a word with a synonym is a replacement error, so it reduces Content. Smooth delivery may still keep Oral Fluency and Pronunciation strong."
  },
  {
    "q": "You read every word correctly but pause repeatedly and stumble over phrasing. Which score is most affected?",
    "options": [
      "Content",
      "Pronunciation",
      "Oral Fluency",
      "Reading"
    ],
    "answer": 2,
    "explain": "Oral Fluency reflects smooth rhythm, phrasing and hesitation. Accurate words do not prevent a low fluency score if delivery is choppy."
  },
  {
    "q": "Your delivery is smooth and accurate, but several vowel sounds are unclear. Which criterion is most affected?",
    "options": [
      "Content",
      "Oral Fluency",
      "Listening",
      "Pronunciation"
    ],
    "answer": 3,
    "explain": "Pronunciation assesses vowel and consonant sounds, stress and intonation. Smoothness alone cannot compensate for unclear sounds."
  },
  {
    "q": "Does speaking with a non-native accent automatically lower your Read Aloud score?",
    "options": [
      "No, intelligible speech can score well regardless of accent",
      "Yes, native pronunciation is required",
      "Only for the Pronunciation criterion",
      "Yes, unless you slow down"
    ],
    "answer": 0,
    "explain": "Pronunciation is judged on clarity, stress and intonation, not on removing your accent. Clear, consistent speech can score highly with an accent."
  },
  {
    "q": "Where does Read Aloud sit in the Speaking section?",
    "options": [
      "After all the other speaking tasks",
      "It is the first scored speaking task, after Personal Introduction",
      "It comes after Reading",
      "It is an unscored warm-up"
    ],
    "answer": 1,
    "explain": "Read Aloud follows the unscored Personal Introduction and is the first task that earns Speaking marks. Starting strongly sets up the rest of the section."
  },
  {
    "q": "Under the current format, how much is Read Aloud worth within Speaking?",
    "options": [
      "About 30% of Speaking",
      "About 50% of Speaking",
      "About 9% of Speaking",
      "It carries no weight in Speaking"
    ],
    "answer": 2,
    "explain": "In the current format Read Aloud accounts for about 9% of the Speaking score. It does not contribute to Reading or Listening."
  },
  {
    "q": "What happens if you add words that are not printed in the passage?",
    "options": [
      "They improve your fluency",
      "They are ignored by the scoring system",
      "They are accepted as paraphrase",
      "Each extra word counts as an insertion error"
    ],
    "answer": 3,
    "explain": "Any addition is an insertion error under Content. Even small filler words you add yourself can lower accuracy."
  },
  {
    "q": "You omit small words such as 'a' and 'of' while reading quickly. How are they treated?",
    "options": [
      "Each omission counts as a content error",
      "Only content words are checked",
      "Small words are ignored by the microphone",
      "They improve your oral fluency"
    ],
    "answer": 0,
    "explain": "Every word in the passage counts, including short function words. Dropping them is an omission error and reduces Content."
  },
  {
    "q": "You realise you just said the wrong word but have not lost momentum. What is the best response?",
    "options": [
      "Repeat the sentence from the beginning",
      "Keep going without repeating the word",
      "Say the correction loudly, then continue",
      "Stop for a moment and start the paragraph again"
    ],
    "answer": 1,
    "explain": "Repeating or correcting adds extra words and breaks fluency. Continuing smoothly limits the damage to a single error."
  },
  {
    "q": "Why does restarting a passage usually cost more marks than a single slip?",
    "options": [
      "The system stops recording after one mistake",
      "Restarting doubles your preparation time",
      "Restarting adds omissions, insertions and broken fluency",
      "Restarting changes the passage on screen"
    ],
    "answer": 2,
    "explain": "A restart means the earlier words are not part of a continuous reading, and repeated words count as errors. Maintaining natural flow is always safer."
  },
  {
    "q": "Filling pauses with 'um' and 'uh' mainly harms which score?",
    "options": [
      "Content",
      "Pronunciation",
      "Reading",
      "Oral Fluency"
    ],
    "answer": 3,
    "explain": "Fillers disrupt the smooth rhythm assessed under Oral Fluency. A brief pause is less damaging than repeated filler sounds."
  },
  {
    "q": "Which way of handling a difficult, unfamiliar word is best?",
    "options": [
      "Attempt it confidently and keep moving",
      "Skip it silently and carry on",
      "Spell it out letter by letter",
      "Stop until you can work out its pronunciation"
    ],
    "answer": 0,
    "explain": "A confident attempt keeps your rhythm and may still be accepted as correct. Skipping or spelling aloud creates clear errors and breaks fluency."
  },
  {
    "q": "What should you do if you lose your place on the screen mid-passage?",
    "options": [
      "Begin the passage again from the top",
      "Pause very briefly, find the line and continue",
      "Guess the rest of the passage from memory",
      "Wait for the timer to end"
    ],
    "answer": 1,
    "explain": "A short pause to re-locate the line is far better than restarting. Then continue smoothly from the point you find."
  },
  {
    "q": "How should commas in a Read Aloud passage guide your reading?",
    "options": [
      "Take a long pause as if a sentence has ended",
      "Ignore all punctuation and keep a flat tone",
      "Brief pause and continue with natural phrasing",
      "Repeat the phrase before the comma"
    ],
    "answer": 2,
    "explain": "Commas usually mark a short pause or a shift in phrasing within a sentence. They do not signal a full stop or a repetition."
  },
  {
    "q": "Why should you stress content words more than grammatical words?",
    "options": [
      "Grammatical words are not scored",
      "Content words must be read more loudly to be recognised at all",
      "It makes the passage shorter to read",
      "It reflects natural English rhythm and aids clarity"
    ],
    "answer": 3,
    "explain": "English speech naturally stresses key content words and weakens function words. This rhythm supports both Pronunciation and Oral Fluency."
  },
  {
    "q": "Which delivery is most likely to lower your Pronunciation score?",
    "options": [
      "Reading in a flat, monotonous tone with rising sentence endings",
      "Varying your intonation at phrase boundaries",
      "Using a slight accent while speaking clearly",
      "Pausing briefly at full stops"
    ],
    "answer": 0,
    "explain": "Pronunciation includes stress and intonation, so flat rhythm or unnatural endings sound less clear. Natural variation in pitch supports a better score."
  },
  {
    "q": "What should you do if you finish reading the passage with time still left?",
    "options": [
      "Repeat the final sentence more clearly",
      "Stop speaking and wait quietly",
      "Read the passage again to fill the time",
      "Summarise the passage in your own words"
    ],
    "answer": 1,
    "explain": "Extra speech risks insertions, repetition and confusion. Finish cleanly and wait for the recording window to close."
  },
  {
    "q": "Which habit best protects your microphone pickup during Read Aloud?",
    "options": [
      "Move closer as you get louder",
      "Turn your head to check the screen",
      "Keep a consistent distance and steady volume",
      "Speak more softly at difficult words"
    ],
    "answer": 2,
    "explain": "Consistent distance and volume help the microphone capture every word reliably. Moving around can cause sudden changes in sound levels."
  },
  {
    "q": "A passage contains a long technical noun you have never seen. What should you do during preparation?",
    "options": [
      "Write it out several times",
      "Skip the passage and focus on the next one",
      "Plan to replace it with an easier word",
      "Break it into syllables and quietly rehearse its stress"
    ],
    "answer": 3,
    "explain": "Preparation is the moment to work out the word's syllables and stress quietly. Rehearsing it reduces hesitations once the recording starts."
  },
  {
    "q": "What is the best reason to slow down slightly if you are reading too fast?",
    "options": [
      "A natural pace reduces omissions and slurred endings",
      "Slower reading is always rewarded with higher fluency",
      "It keeps the recording under ten seconds",
      "It allows you to think about the meaning of each word"
    ],
    "answer": 0,
    "explain": "Clarity and accurate words matter more than raw speed. A controlled natural pace also supports smoother phrasing."
  },
  {
    "q": "Which phrase best describes an ideal Oral Fluency score in Read Aloud?",
    "options": [
      "Continuous speech with no pauses at all",
      "Smooth, natural phrasing with appropriate pauses",
      "Constant fast reading with occasional slips",
      "Word-by-word reading with clear sounds"
    ],
    "answer": 1,
    "explain": "Fluency means smooth rhythm and sensible grouping of words, not an absence of pauses. Word-by-word or rushed delivery sounds less fluent."
  },
  {
    "q": "You begin reading too quickly and stumble over the first sentence. What is the best recovery?",
    "options": [
      "Go back to the start and read more slowly",
      "Stop and wait for the next task",
      "Adjust to a steadier pace and keep going",
      "Speak louder to cover the stumble"
    ],
    "answer": 2,
    "explain": "Adjusting your pace mid-passage preserves flow and limits damage. Restarting or stopping would create many more errors."
  },
  {
    "q": "Why should you avoid reading a contraction such as 'don't' as 'do not'?",
    "options": [
      "The microphone only recognises contractions",
      "Two words are always easier to read",
      "Contractions are not part of the academic register",
      "Expanding it adds words not on screen and creates an insertion"
    ],
    "answer": 3,
    "explain": "The scoring compares what you say with the printed text. Saying the expanded form replaces one word with two, creating errors."
  },
  {
    "q": "What should you do before you start reading aloud when the response timer begins?",
    "options": [
      "Begin promptly with a calm breath and steady voice",
      "Wait until you feel completely certain of every word",
      "Read the instructions on the screen aloud",
      "Finish rehearsing the whole passage silently first"
    ],
    "answer": 0,
    "explain": "Start promptly, using the preparation you already did. Further silent rehearsal wastes the response window and may leave you with too little time."
  },
  {
    "q": "Which mistake is more damaging overall: one mispronounced word or a restart?",
    "options": [
      "One mispronounced word, because it affects pronunciation",
      "A restart, because it creates multiple errors and breaks fluency",
      "They are equally damaging",
      "Neither is counted in Read Aloud"
    ],
    "answer": 1,
    "explain": "A single mispronunciation is one isolated error. Restarting adds omissions, insertions and lost rhythm across a whole stretch of text."
  },
  {
    "q": "What kind of text is used in Read Aloud?",
    "options": [
      "A short diagram to describe",
      "A two-speaker dialogue to role-play",
      "An academic passage of around 45–68 words",
      "A list of isolated sentences"
    ],
    "answer": 2,
    "explain": "Read Aloud uses short academic passages of roughly 45–68 words. They are designed to be read aloud in one continuous response."
  },
  {
    "q": "Which part of the Read Aloud passage should you attempt to read?",
    "options": [
      "Only the first paragraph",
      "Only the words you can pronounce confidently",
      "The opening and closing sentences",
      "The whole passage at a natural pace"
    ],
    "answer": 3,
    "explain": "Reading only parts of the passage creates omissions and lowers Content. Attempt the whole passage smoothly; do not skip sentences."
  },
  {
    "q": "What is the effect of hesitations and long pauses on your Read Aloud score?",
    "options": [
      "They lower Oral Fluency",
      "They raise Pronunciation",
      "They improve Content",
      "They have no effect at all"
    ],
    "answer": 0,
    "explain": "Oral Fluency penalises hesitant, uneven delivery. Short natural pauses at phrase boundaries are fine, but long hesitations are not."
  },
  {
    "q": "Your passage has several multi-syllable technical terms. What is the best preparation strategy?",
    "options": [
      "Read the passage at full speed to test yourself",
      "Quietly practise the terms and mark phrase pauses",
      "Guess that they will not be scored",
      "Skip those sentences when the response starts"
    ],
    "answer": 1,
    "explain": "Rehearse difficult words quietly and plan where to pause at phrase boundaries. Full-speed test runs during preparation can be noisy and do not improve phrasing."
  },
  {
    "q": "Why should you pronounce final consonants and plural endings clearly?",
    "options": [
      "They are the only part that is scored",
      "They make you sound faster",
      "Dropped endings can be heard as omissions and blur words",
      "The microphone ignores word endings"
    ],
    "answer": 2,
    "explain": "Unclear endings may be heard as missing sounds or missing words. Clear articulation supports both Pronunciation and Content."
  },
  {
    "q": "What does the Content score of Read Aloud measure?",
    "options": [
      "How interesting your voice sounds",
      "How fast you finish the passage",
      "How well you understand the topic",
      "How accurately your speech matches the printed words"
    ],
    "answer": 3,
    "explain": "Content reflects how accurately the spoken words match the passage, using replacements, omissions and insertions. Understanding the topic is not directly scored."
  },
  {
    "q": "Why is a steady, natural pace better than reading at top speed?",
    "options": [
      "It reduces slurred words and missed words",
      "The response timer runs more slowly",
      "It guarantees a perfect score",
      "It lets you skip preparation time"
    ],
    "answer": 0,
    "explain": "Accuracy and clarity drop when you rush, causing omissions and unclear pronunciation. A steady pace gives better Content and clearer speech."
  },
  {
    "q": "What should you do during the 30–40 seconds of preparation if the passage contains a difficult name?",
    "options": [
      "Plan to leave it out",
      "Rehearse its syllables quietly and plan to attempt it",
      "Ask the examiner how to pronounce it",
      "Replace it with a similar name while reading"
    ],
    "answer": 1,
    "explain": "Quiet rehearsal gives you a better chance of pronouncing the name correctly. Replacing or omitting it would count as an error."
  },
  {
    "q": "Why should you avoid speaking louder than normal during Read Aloud?",
    "options": [
      "Louder speech reduces your Content score",
      "The timer only counts normal volume",
      "Shouting can distort your voice and reduce clarity",
      "It makes the passage harder to see"
    ],
    "answer": 2,
    "explain": "Straining to project distorts vowels and consonants and can hurt Pronunciation. The microphone only needs a clear, steady voice."
  },
  {
    "q": "Read Aloud is best described as which kind of task?",
    "options": [
      "A comprehension question task",
      "An unscored icebreaker",
      "A writing summary task",
      "A scored speaking task that reproduces a printed passage"
    ],
    "answer": 3,
    "explain": "Read Aloud is a scored speaking task in which you read a printed passage aloud. It is assessed automatically on Content, Oral Fluency and Pronunciation."
  },
  {
    "q": "You have prepared your phrasing but feel nervous as the recording begins. What should you do?",
    "options": [
      "Take a quiet breath and start at a steady pace",
      "Wait several seconds before starting",
      "Start very quickly to get it over with",
      "Whisper the first sentence to test the microphone"
    ],
    "answer": 0,
    "explain": "A quiet breath helps steady your voice before you begin. Waiting or rushing both create hesitation or errors in the early part of the passage."
  },
  {
    "q": "Which preparation action is least helpful for Read Aloud?",
    "options": [
      "Marking phrase boundaries",
      "Quietly rehearsing tricky words",
      "Writing out the entire passage word for word",
      "Skimming the passage for overall meaning"
    ],
    "answer": 2,
    "explain": "Copying the whole passage takes too long and leaves no time for rehearsal. Marking phrases and practising difficult words makes better use of the short preparation."
  },
  {
    "q": "How should you read a sentence that contains a semicolon or dash?",
    "options": [
      "Pause and re-read the clause",
      "Group the ideas naturally with a brief pause",
      "Read both clauses as fast as possible",
      "Ignore everything after the punctuation mark"
    ],
    "answer": 1,
    "explain": "Semicolons and dashes signal a pause between related ideas. A brief pause supports natural phrasing and comprehension."
  },
  {
    "q": "What happens to your response when the Read Aloud response timer reaches zero?",
    "options": [
      "The recording stops automatically",
      "You receive extra time to finish",
      "The passage reappears for a second attempt",
      "Your score is cancelled"
    ],
    "answer": 0,
    "explain": "The response window is fixed and recording ends when time runs out. Aim to read at a natural pace so the passage fits comfortably inside it."
  },
  {
    "q": "Which statement about repeating a phrase you read incorrectly is true?",
    "options": [
      "It always improves your Content score",
      "It is required to correct errors",
      "It is ignored if you speak quickly",
      "It adds words and disrupts fluency, so it usually hurts"
    ],
    "answer": 3,
    "explain": "Repeating or self-correcting inserts extra words into the recorded response. Continuing smoothly after a slip is the recommended strategy."
  },
  {
    "q": "Why does an academic Read Aloud passage need natural sentence stress?",
    "options": [
      "It lets you skip grammatical words",
      "It makes the passage shorter",
      "It is required only for the final sentence",
      "It helps listeners and the scoring system take in the intended words"
    ],
    "answer": 3,
    "explain": "Natural stress places emphasis on key words and weakens function words, making speech clearer. This supports Pronunciation and Fluency."
  },
  {
    "q": "What should you do if you have only five seconds left and two sentences to read?",
    "options": [
      "Read them both as fast as possible",
      "Keep a steady pace and read as far as you can",
      "Stop immediately and wait",
      "Skip the last sentence on purpose"
    ],
    "answer": 1,
    "explain": "Speeding up dramatically causes slurring and missed words. Maintaining a controlled pace gives the best chance of accurate, clear speech."
  },
  {
    "q": "How should you treat the 30–40 seconds of preparation time for each passage?",
    "options": [
      "Prepare once for the whole section",
      "Ignore it and read cold",
      "Use it to plan phrasing and rehearse difficult words",
      "Spend it memorising the passage word for word"
    ],
    "answer": 2,
    "explain": "Each passage has its own short preparation window. Use it to mark sense groups and quietly practise challenging words, not to memorise the whole text."
  },
  {
    "q": "Which habit is most likely to earn a high Read Aloud score?",
    "options": [
      "Rushing to finish well before the timer",
      "Reading each word separately with equal stress",
      "Reading slightly quieter to avoid errors",
      "Reading accurately with smooth phrasing and clear pronunciation"
    ],
    "answer": 3,
    "explain": "High scores come from accurate words delivered with natural fluency and clear pronunciation. Speed, volume and word-by-word reading are not goals in themselves."
  }
];

export default questions;
