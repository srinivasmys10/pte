const questions = [
  {
    "q": "Which scores does Highlight Incorrect Words contribute to?",
    "options": [
      "Listening 8% and Reading 13%",
      "Listening 13% and Reading 8%",
      "Listening only 8%",
      "Reading only 13%"
    ],
    "answer": 0,
    "explain": "HIW carries 8% of Listening and 13% of Reading — integrated marks for both sections."
  },
  {
    "q": "You click 3 genuinely incorrect words and 1 word that was actually spoken correctly. What is your item score?",
    "options": [
      "3",
      "1",
      "2",
      "4"
    ],
    "answer": 2,
    "explain": "Each correct click gives +1 and each wrong click gives −1: 3 − 1 = 2. Precision matters more than clicking every suspicion."
  },
  {
    "q": "Which technique best supports Highlight Incorrect Words?",
    "options": [
      "Wait until the end of the audio and click all candidates at once",
      "Read the text in the first 10 seconds for topic and content words, then follow the voice with the cursor and click mismatches",
      "Listen with eyes closed, then click from memory",
      "Click any word that looks uncommon"
    ],
    "answer": 1,
    "explain": "Skim the text first, then follow each word as it is spoken, clicking mismatches immediately in meaning or form (nouns, verbs, adjectives, numbers, negation)."
  },
  {
    "q": "Which words are typical HIW substitutions?",
    "options": [
      "Articles and prepositions whose form sounds identical in every spoken context",
      "Only long technical words with four or more syllables",
      "Punctuation marks that are read aloud with different stress",
      "Nouns, verbs, adjectives, numbers and negation that change the meaning"
    ],
    "answer": 3,
    "explain": "Look for meaning-changing mismatches: nouns, verbs, adjectives, numbers and negation, or similar-sounding words. Avoid clicking on mere style."
  },
  {
    "q": "Why is a 'click every suspicious word' strategy self-defeating on HIW?",
    "options": [
      "Only three words can be clicked per item",
      "Each wrong click deducts a point, so false positives erase real catches",
      "It automatically submits the section",
      "It pauses the audio each time"
    ],
    "answer": 1,
    "explain": "Wrong clicks cost points. Never click a word just because it looks odd or to fill a quota — click only when what you hear actually differs."
  },
  {
    "q": "You hear a displayed word that differs from the audio but choose not to click it. What is the effect on your score?",
    "options": [
      "Your next correct click is cancelled",
      "You lose 1 point for the omission, and the next correct click is cancelled as well",
      "You lose 2 points for the omission",
      "No deduction, but you miss the +1 that word would have earned"
    ],
    "answer": 3,
    "explain": "Skipped errors cost nothing directly, but every unclicked incorrect word forgoes one point, so accuracy and coverage both matter."
  },
  {
    "q": "Which action earns +1 on a Highlight Incorrect Words item?",
    "options": [
      "Clicking a displayed word whose meaning or form clearly differs from the audio",
      "Clicking any word the speaker emphasises or stretches with unusual stress, even if it matches",
      "Clicking an unfamiliar word that matches the audio",
      "Clicking every noun and verb in the passage"
    ],
    "answer": 0,
    "explain": "Only a clicked word that actually differs from what was spoken earns +1; clicking words that match the audio costs a point."
  },
  {
    "q": "You correctly click 5 incorrect words and mistakenly click 2 words that matched the audio. What is your item score?",
    "options": [
      "5",
      "2",
      "3",
      "7"
    ],
    "answer": 2,
    "explain": "Five correct clicks earn +5 and two wrong clicks cost −2, leaving a net score of 3 for the item."
  },
  {
    "q": "You correctly click 2 incorrect words and mistakenly click 2 matching words. What is your item score?",
    "options": [
      "1",
      "4",
      "0",
      "2"
    ],
    "answer": 2,
    "explain": "Two correct clicks give +2 and two wrong clicks give −2, so the two cancel and the item scores 0."
  },
  {
    "q": "You correctly click 4 mismatches and mistakenly click 1 matching word. What is your item score?",
    "options": [
      "3",
      "5",
      "4",
      "2"
    ],
    "answer": 0,
    "explain": "Four correct clicks earn +4 and one false click deducts 1, giving a net score of 3."
  },
  {
    "q": "A passage contains 5 planted errors. You find and click 4 of them, plus 2 words that matched the audio. What is your score?",
    "options": [
      "5",
      "1",
      "4",
      "2"
    ],
    "answer": 3,
    "explain": "Four correct clicks earn +4 and two false clicks deduct 2, for a net score of 2; one error left unclicked simply earns nothing."
  },
  {
    "q": "Why is clicking a long academic-looking word in Highlight Incorrect Words risky?",
    "options": [
      "Clicking long words pauses the recording",
      "It may match the audio perfectly, in which case the click deducts a point",
      "Long words are never scored on this task, so clicking them wastes no points but loses time",
      "The task only scores words of one or two syllables"
    ],
    "answer": 1,
    "explain": "Academic vocabulary can look suspicious but still match what was spoken. A click is only rewarded when the displayed word truly differs from the audio."
  },
  {
    "q": "How many times is the Highlight Incorrect Words recording played?",
    "options": [
      "Twice, with a short pause between plays",
      "Three times on request",
      "Once, followed by a replay button",
      "Once, while the text remains on screen"
    ],
    "answer": 3,
    "explain": "The HIW audio plays once, so mismatches must be detected in real time as you follow the words on screen."
  },
  {
    "q": "What is a sensible time budget for a single Highlight Incorrect Words item?",
    "options": [
      "Exactly ten minutes of preparation",
      "About one and a half to two minutes, then move on",
      "No time limit applies to the item",
      "About six to seven minutes, since each passage needs a full second reading"
    ],
    "answer": 1,
    "explain": "HIW items are relatively short; roughly 90–120 seconds keeps the whole Listening section on schedule without rushing the clicks."
  },
  {
    "q": "Where should your eyes be while the Highlight Incorrect Words audio plays?",
    "options": [
      "On the cursor as it moves word by word through the on-screen text",
      "On the next question tab to save time, since the passage stays available afterwards",
      "Closed, so you can concentrate on the speaker",
      "On the timer at the top of the screen"
    ],
    "answer": 0,
    "explain": "HIW rewards continuous eyes-and-ears matching. Following the spoken words with the cursor keeps you synchronised with the audio."
  },
  {
    "q": "You lose your place halfway through a Highlight Incorrect Words passage. What is the best recovery?",
    "options": [
      "Click every word around where you lost the place",
      "Restart the audio with the replay button",
      "Pick up at the next distinctive word you hear and resume tracking",
      "Skip the rest of the passage and wait for the next item, then answer from memory"
    ],
    "answer": 2,
    "explain": "Random clicking adds penalties. Locating the next distinctive spoken word lets you rejoin the text smoothly and keep catching later errors."
  },
  {
    "q": "Which pair best illustrates the kind of substitution tested in Highlight Incorrect Words?",
    "options": [
      "colour / color",
      "rise / decline",
      "comma / full stop",
      "their / there"
    ],
    "answer": 1,
    "explain": "Meaning-changing substitutions such as rise versus decline are classic HIW traps; punctuation and spelling variants of the same word are not the target."
  },
  {
    "q": "Which change to the on-screen text is most likely to be a planted Highlight Incorrect Words error?",
    "options": [
      "The screen spells the same word in American English while the speaker uses British English",
      "The screen uses a capital letter to begin a sentence",
      "The screen shows 'fifty farms' where the speaker says 'fifteen farms'",
      "The screen adds a comma after a clause"
    ],
    "answer": 2,
    "explain": "Number substitutions such as fifty versus fifteen change meaning and are common planted errors, while case and punctuation do not create word mismatches."
  },
  {
    "q": "Which difference between the audio and the screen is not an incorrect word for Highlight Incorrect Words?",
    "options": [
      "A plural -s added to a displayed noun",
      "An opposite adjective displayed in place of the spoken one, which still fits the sentence",
      "A different number shown on screen from the one spoken",
      "A sentence-initial capital letter on a word that was spoken correctly"
    ],
    "answer": 3,
    "explain": "Capitalisation is not part of word identity for HIW; only a genuinely different word such as a plural change or opposite should be clicked."
  },
  {
    "q": "Why is listening without following the highlighted text risky on Highlight Incorrect Words?",
    "options": [
      "Exact wording is hard to retain, so substitutions are easily missed or misclicked",
      "The text disappears before the audio begins",
      "The speaker reads the passage twice as fast as the text can be followed line by line",
      "The audio is deliberately louder than usual"
    ],
    "answer": 0,
    "explain": "The task checks recognition of specific displayed words, so tracking the text while listening makes mismatches concrete rather than dependent on memory."
  },
  {
    "q": "Which habit most often loses points on Highlight Incorrect Words?",
    "options": [
      "Clicking any word that sounds unfamiliar even though it matches the audio",
      "Looking for changes in word endings, which slows your reading and pulls you off the cursor",
      "Waiting to click until a mismatch is clear",
      "Following the cursor through the passage"
    ],
    "answer": 0,
    "explain": "False positives cost one point each, so clicking on suspicion of difficulty rather than a real mismatch erodes the score."
  },
  {
    "q": "The speaker says 'cannot' but the screen displays 'can'. What should you do in Highlight Incorrect Words?",
    "options": [
      "Click nothing, since 'cannot' is not on screen and the missing syllable cannot be selected",
      "Click the next word in the sentence",
      "Click 'can' twice to mark the missing syllable",
      "Click the displayed word 'can' because it differs from what was spoken"
    ],
    "answer": 3,
    "explain": "The displayed token 'can' does not match the spoken 'cannot', so it is an incorrect word to click."
  },
  {
    "q": "The audio says 'harmful' while the screen shows 'helpful'. What kind of Highlight Incorrect Words error is this?",
    "options": [
      "A spelling variant of the same word",
      "A tense change in the verb",
      "A meaning-changing adjective substitution",
      "A punctuation difference"
    ],
    "answer": 2,
    "explain": "Helpful and harmful are opposing adjectives, so the displayed word differs in meaning from the spoken word."
  },
  {
    "q": "In Highlight Incorrect Words, why should you click as soon as a mismatch registers?",
    "options": [
      "Each click automatically pauses the recording",
      "The audio moves on, so a delayed click can make you lose your place",
      "Clicks are only accepted during the first ten seconds",
      "Delayed clicks are worth double points, so waiting for confirmation improves your score"
    ],
    "answer": 1,
    "explain": "Real-time tracking matters: registering the mismatch immediately lets you stay with the next spoken word instead of falling behind."
  },
  {
    "q": "What is the best cursor technique for Highlight Incorrect Words?",
    "options": [
      "Leave the cursor parked at the start until the audio ends",
      "Move the cursor sentence by sentence ahead of the speaker",
      "Keep the cursor on the current word and move it forward with the voice so each mismatch can be clicked at once",
      "Highlight whole lines with the mouse as the audio plays"
    ],
    "answer": 2,
    "explain": "The cursor is a tracking aid. Moving it word by word with the speaker keeps your eyes exactly where the next mismatch will appear."
  },
  {
    "q": "A classmate clicks every noun and verb in a Highlight Incorrect Words passage hoping to catch all errors. Why is this strategy weak?",
    "options": [
      "The task only allows three clicks per passage",
      "Most clicked words will match the audio, so the penalties overwhelm the genuine catches",
      "Every click resets the passage to the beginning",
      "Nouns and verbs are never incorrect in this task, so clicking them only wastes valuable time"
    ],
    "answer": 1,
    "explain": "HIW rewards precision as much as detection. Blanket clicking creates many −1 penalties and can leave an item with a low or negative net score."
  },
  {
    "q": "What is your score on a Highlight Incorrect Words item if you make no clicks at all?",
    "options": [
      "0",
      "Half of the available points",
      "−1",
      "+1"
    ],
    "answer": 0,
    "explain": "With no clicks there are no positive or negative contributions, so the item earns 0 rather than a penalty."
  },
  {
    "q": "Can you replay the Highlight Incorrect Words audio to confirm a suspicious word you already passed?",
    "options": [
      "Yes, one replay is allowed per passage",
      "Yes, but the replay costs one point",
      "Yes, the audio repeats automatically after the text scrolls",
      "No, the audio plays once, so decide as you hear each word"
    ],
    "answer": 3,
    "explain": "There is no replay in HIW. Decisions must be made in real time while the single recording plays."
  },
  {
    "q": "Why should you avoid looking back at words you have already passed in Highlight Incorrect Words?",
    "options": [
      "Looking back triggers a warning from the test",
      "Only the last sentence is scored, so earlier sentences can be ignored without penalty",
      "Earlier words are removed from the scoring grid",
      "The audio keeps moving and you will lose your place in the text"
    ],
    "answer": 3,
    "explain": "HIW is a continuous tracking task; looking back breaks synchronisation with the speaker and causes later mismatches to be missed."
  },
  {
    "q": "Which statement correctly describes Highlight Incorrect Words scoring?",
    "options": [
      "Each correct click is +1 and each clicked correct word is −1, with partial credit",
      "Two points are given per error with no penalties, and missed errors simply earn nothing",
      "One point is awarded only if every error is found",
      "Each clicked word is worth +1 regardless of whether it was altered"
    ],
    "answer": 0,
    "explain": "HIW is scored word by word with partial credit: +1 per true catch and −1 per false click."
  },
  {
    "q": "Which skill does Highlight Incorrect Words most directly test?",
    "options": [
      "Writing an accurate paraphrase of a lecture and checking its grammar before submitting",
      "Rapid word-by-word matching of heard speech against on-screen text",
      "Recalling a passage after a single listening",
      "Summarising a discussion in one sentence"
    ],
    "answer": 1,
    "explain": "The task asks you to compare displayed words with what is spoken in real time, so fast cross-modal word matching is central."
  },
  {
    "q": "You are about 70% sure that a displayed word differs from the audio. What is the best action?",
    "options": [
      "Click it twice to show confidence",
      "Wait until the passage ends and then click it",
      "Click it, because the expected gain from a likely catch is positive",
      "Skip it, because any uncertainty makes clicking unwise and one wrong click costs a point"
    ],
    "answer": 2,
    "explain": "With +1 for a correct click and −1 for a wrong one, a 70% chance of being right has an expected gain of 0.4 points."
  },
  {
    "q": "You are only about 20% sure that a displayed word differs from the audio. What is the best action?",
    "options": [
      "Click it and rely on the next word to cancel the penalty",
      "Skip it, because the expected value of clicking is negative",
      "Click it, because every click is worth +1",
      "Click it, since skipping always loses a point"
    ],
    "answer": 1,
    "explain": "At 20% confidence the expected value is 0.2(+1) + 0.8(−1), which is −0.6 points, so not clicking is the better choice."
  },
  {
    "q": "Why is one mistaken click not a reason to give up on a Highlight Incorrect Words item?",
    "options": [
      "Scoring is per word, so later correct catches still add points to the item",
      "Mistaken clicks are removed after the item ends, so only genuine catches count in the end",
      "The task is scored only on the last sentence",
      "Giving up resets the penalty to zero"
    ],
    "answer": 0,
    "explain": "Each word contributes independently: a false click costs one point, but several genuine catches can still produce a positive total."
  },
  {
    "q": "Which kind of error is most easily overlooked if you listen only for overall meaning in Highlight Incorrect Words?",
    "options": [
      "A change of speaker voice midway through the audio, which distracts attention from the text",
      "A missing sentence at the end of the passage",
      "A completely different topic introduced by the speaker",
      "A small word-form change such as a plural -s or a past-tense -ed"
    ],
    "answer": 3,
    "explain": "Gist listening can miss small grammatical endings on screen, so track the exact form of each displayed word against what is spoken."
  },
  {
    "q": "In Highlight Incorrect Words, what should you do if an unfamiliar accent makes a word hard to decode?",
    "options": [
      "Stop following the cursor until the accent becomes familiar",
      "Click the word immediately, since any difficulty decoding the accent means it is wrong on screen",
      "Use sentence context plus the sounds you heard, and click only on a clear mismatch",
      "Ignore the rest of that sentence entirely"
    ],
    "answer": 2,
    "explain": "Context plus sound helps resolve accented words. Clicking only on a genuine difference protects against costly false positives."
  },
  {
    "q": "The screen displays 'Their results were consistent' where the audio says 'The results were consistent'. Should you click a word in this sentence?",
    "options": [
      "No, because 'Their' and 'The' are both determiners",
      "Yes, click 'consistent', because the meaning is unclear",
      "Yes, click 'Their', because it replaces the spoken 'The'",
      "No, because the sentence is still grammatical on screen"
    ],
    "answer": 2,
    "explain": "The displayed word 'Their' is not what the speaker said, so it is an incorrect word to click even though the on-screen sentence reads grammatically."
  },
  {
    "q": "Which statement best explains why Highlight Incorrect Words uses partial credit?",
    "options": [
      "Partial credit applies only to the Reading score, never to Listening",
      "Only the first ten words of the passage are scored",
      "You must find every error in the passage before any points are awarded at all",
      "Each correct catch contributes separately to the total"
    ],
    "answer": 3,
    "explain": "HIW awards points per identified error, so finding some errors still earns credit, and missing one does not erase the others."
  },
  {
    "q": "How does Highlight Incorrect Words differ from a spelling test?",
    "options": [
      "It checks whether displayed words match the audio, not how well you spell",
      "It ignores meaning and checks only letter order",
      "It asks you to type the correct spelling of misheard words into an answer box",
      "It awards points for correctly spelled handwritten answers"
    ],
    "answer": 0,
    "explain": "You do not produce text on HIW; you compare a supplied transcript with the audio and click words that were altered."
  },
  {
    "q": "Why should you avoid reading several words ahead of the speaker in Highlight Incorrect Words?",
    "options": [
      "Reading ahead is forbidden by the test software and may invalidate the item",
      "Jumping ahead breaks your synchronisation with the speaker",
      "Words further ahead are not scored",
      "Reading ahead causes the audio to skip"
    ],
    "answer": 1,
    "explain": "Keeping pace, rather than racing ahead, anchors your cursor to the voice so each mismatch is caught at the right moment."
  },
  {
    "q": "Which sign is the clearest reason to click a displayed word in Highlight Incorrect Words?",
    "options": [
      "The spoken word clearly differs in meaning or form from the word on screen",
      "The word is printed in a different tense from the surrounding text, which reads oddly",
      "You did not understand the previous sentence",
      "The word is the longest one on the line"
    ],
    "answer": 0,
    "explain": "A clear mismatch in meaning or form is the only defensible reason to click; appearance or confusion is not evidence of an altered word."
  },
  {
    "q": "Which practice routine best prepares you for Highlight Incorrect Words?",
    "options": [
      "Memorising lists of rare academic vocabulary",
      "Reading along with matched audio and spotting single-word substitutions",
      "Copying full paragraphs by hand for spelling practice, which builds word accuracy slowly",
      "Summarising lectures in exactly 50 words"
    ],
    "answer": 1,
    "explain": "HIW demands real-time comparison of text and speech, so reading while listening for altered words builds the exact skill that is scored."
  },
  {
    "q": "Why is Highlight Incorrect Words described as an integrated-skill task?",
    "options": [
      "It tests speaking and writing in one response",
      "It combines two separate audio recordings that are played back to back during the same item",
      "It requires listening and reading together and contributes to both section scores",
      "It is scored only in the Reading section"
    ],
    "answer": 2,
    "explain": "You read a transcript while listening to speech, and the result feeds both Listening and Reading scores."
  },
  {
    "q": "In Highlight Incorrect Words, what is the risk of clicking from memory after the audio has passed?",
    "options": [
      "Memory clicks are automatically accepted",
      "The text is erased as soon as the audio ends, so you must remember every line",
      "Late clicks are counted twice",
      "Exact wording fades quickly, so late clicks are unreliable"
    ],
    "answer": 3,
    "explain": "Real-time tracking gives you direct evidence for each decision; relying on memory at the end invites false clicks and misses."
  },
  {
    "q": "Why should punctuation differences not drive your clicking decisions in Highlight Incorrect Words?",
    "options": [
      "Only punctuation can be selected on screen",
      "Punctuation changes are worth double points",
      "The software removes all punctuation during scoring and ignores commas and full stops",
      "HIW scores words, not punctuation, and clicks apply to displayed word tokens"
    ],
    "answer": 3,
    "explain": "The task targets word-level substitutions, so a comma or full stop difference is not what you are being asked to identify."
  },
  {
    "q": "You click 4 genuinely incorrect words and 3 matching words in one Highlight Incorrect Words item. What is your score?",
    "options": [
      "7",
      "4",
      "1",
      "0"
    ],
    "answer": 2,
    "explain": "Four correct clicks give +4 and three false clicks deduct 3, leaving a net score of 1 for the item."
  },
  {
    "q": "What is the best response if you realise midway through Highlight Incorrect Words that you have been clicking too eagerly?",
    "options": [
      "Click the remaining words to balance the score",
      "Slow down and click only clear mismatches for the rest of the passage",
      "Reopen the item after submitting the section",
      "Stop clicking for the whole section to avoid any further penalties from false catches"
    ],
    "answer": 1,
    "explain": "Recalibrating to a stricter standard limits further −1 penalties while still allowing genuine catches later in the passage."
  },
  {
    "q": "Which on-screen word should you click if the speaker says 'reduced' but the text reads 'refused'?",
    "options": [
      "'refused', because it is the displayed word that does not match the audio",
      "Neither word, because they sound almost identical and accent differences are ignored",
      "'reduced', because that is what was spoken",
      "Both words, to mark the pair"
    ],
    "answer": 0,
    "explain": "Clicks apply to displayed text, so the incorrect displayed token 'refused' is the word to select."
  },
  {
    "q": "What is the main listening challenge of Highlight Incorrect Words compared with note-taking tasks?",
    "options": [
      "You must stay synchronised with the speaker word by word",
      "You must summarise the speaker's argument in your own words within the time limit",
      "You must answer comprehension questions after the recording",
      "You must write down every word from memory"
    ],
    "answer": 0,
    "explain": "HIW removes note-taking and asks for immediate, continuous comparison of audio and on-screen text."
  },
  {
    "q": "Which statement about the clickable words in Highlight Incorrect Words is correct?",
    "options": [
      "Clicks on verbs count double and clicks on nouns count zero, rewarding content over grammar",
      "Each click is judged against the spoken word at that position",
      "Words must be clicked before the recording starts",
      "Any word on the page awards a point when clicked"
    ],
    "answer": 1,
    "explain": "The transcript supplies the clickable tokens, and each selected token is scored as correct only if it differs from the spoken word."
  }
];

export default questions;
