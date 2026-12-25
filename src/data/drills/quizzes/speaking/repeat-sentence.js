const questions = [
  {
    q: "Which two scores does Repeat Sentence contribute to?",
    options: [
      "Listening and Writing",
      "Speaking and Listening",
      "Speaking and Reading",
      "Speaking only, with no contribution to other skills"
    ],
    answer: 1,
    explain: "Repeat Sentence is an integrated task worth 16% of Speaking and 17% of Listening. It is one of the highest-value speaking tasks."
  },
  {
    q: "You repeat exactly half of a sentence's words in the correct sequence with no extra words. What Content score do you earn?",
    options: [
      "1",
      "3",
      "0",
      "2"
    ],
    answer: 3,
    explain: "At least 50% of the words in the correct sequence earns Content 2. Content 3 requires every word in the right order; below 50% drops to Content 1."
  },
  {
    q: "Which technique best supports memory during Repeat Sentence?",
    options: [
      "Translate the whole sentence into your first language before speaking",
      "Chunk it into meaningful phrases and mirror the stress",
      "Write every word down on the note board as you hear it",
      "Repeat the first word silently while listening to the rest"
    ],
    answer: 1,
    explain: "Chunk meaning rather than individual words and mirror the speaker's stress and intonation. Copying rhythm helps both content and fluency."
  },
  {
    q: "You lose one word in the middle of the sentence. What is the best recovery?",
    options: [
      "Restart the sentence from the beginning",
      "Skip it and continue in sequence",
      "Stop speaking so you are not penalised",
      "Say 'repeat please' and wait"
    ],
    answer: 1,
    explain: "Stay in sequence. A restart creates extra words and confusion; skipping a word usually preserves the surrounding sequence for partial credit."
  },
  {
    q: "The recording ends and the microphone opens. When should you start repeating?",
    options: [
      "Only once you have reconstructed every word",
      "After a 3-second pause to organise your notes and calm down",
      "Immediately, using the first chunk as a cue",
      "After writing the first letters of each word"
    ],
    answer: 2,
    explain: "Start immediately when the microphone opens. The response window is brief, and hesitation or silence costs Oral Fluency points."
  },
  {
    q: "How many times do you hear the sentence in Repeat Sentence?",
    options: [
      "Once, while the audio plays",
      "Twice, with a short gap",
      "As many times as needed within 15 seconds",
      "Once before preparation and once after"
    ],
    answer: 0,
    explain: "The sentence is played a single time and the microphone opens straight after it ends, so there is no replay or preparation window."
  },
  {
    q: "How long is the response window after the Repeat Sentence audio finishes?",
    options: [
      "About 5 seconds",
      "About 40 seconds",
      "About 25 seconds of preparation plus 40 to respond",
      "About 15 seconds"
    ],
    answer: 3,
    explain: "You have roughly 15 seconds to record your repetition. At a normal pace this is enough for a sentence of about 10–20 words."
  },
  {
    q: "Which traits are scored in Repeat Sentence?",
    options: [
      "Fluency and Vocabulary only",
      "Content and Grammar",
      "Content, Fluency, Pronunciation and Vocabulary",
      "Content, Oral Fluency and Pronunciation"
    ],
    answer: 3,
    explain: "Repeat Sentence is scored only on Content, Oral Fluency and Pronunciation; grammar and vocabulary are not separate traits in Speaking."
  },
  {
    q: "In the Repeat Sentence Content rubric, what earns the top score of 3?",
    options: [
      "The main meaning paraphrased accurately",
      "More than half the words in any order",
      "All words repeated in the correct order",
      "Every key noun and verb, with linking words omitted"
    ],
    answer: 2,
    explain: "Content 3 requires every word of the sentence in the correct sequence. Paraphrasing or reordering words does not earn full Content marks."
  },
  {
    q: "You repeat all the words of a sentence but miss out one short word in the middle. Assuming the rest is clear, what is the highest Content score you can receive?",
    options: [
      "2",
      "1",
      "0",
      "3"
    ],
    answer: 0,
    explain: "Content 3 requires every word in the correct order, so omitting a word caps Content at 2 as long as at least half the sentence is correct in sequence."
  },
  {
    q: "You repeat about 70% of the sentence correctly and skip the rest. What Content score does this earn?",
    options: [
      "3",
      "2",
      "0",
      "1"
    ],
    answer: 1,
    explain: "At least 50% of the words in the correct sequence earns Content 2, but full marks need every word in order."
  },
  {
    q: "You repeat only 30% of a sentence in the correct sequence, with no other intelligible words. What Content score do you earn?",
    options: [
      "1",
      "0",
      "2",
      "3"
    ],
    answer: 0,
    explain: "Less than 50% of the sentence in the correct sequence scores Content 1, while Content 0 is reserved for silence or irrelevant speech."
  },
  {
    q: "Which change has the greatest negative effect on Repeat Sentence Content?",
    options: [
      "Using the speaker’s natural rhythm and sentence stress",
      "Speaking with a mild, clear non-native accent that is easy to follow",
      "Replacing several words with synonyms of similar meaning",
      "Pausing briefly between two meaningful phrases"
    ],
    answer: 2,
    explain: "Content is matched on the words reproduced, not on meaning, so substituting synonyms counts as incorrect words even if the message is similar."
  },
  {
    q: "In Repeat Sentence, what happens if you speak during the audio rather than waiting for it to end?",
    options: [
      "Your voice is recorded normally and fully credited for Content",
      "The system plays the sentence a second time",
      "Your speech is not recorded, so it earns no credit",
      "You are moved automatically to the next task"
    ],
    answer: 2,
    explain: "The microphone records only during the response window after the audio ends, so speaking over the prompt cannot earn any score."
  },
  {
    q: "You finish repeating a sentence well before the 15-second window closes. What should you do?",
    options: [
      "Repeat the sentence again to fill the time",
      "Add a comment on how difficult it was",
      "Stop speaking and wait for the next task",
      "Keep repeating key words one by one"
    ],
    answer: 2,
    explain: "Repeating the sentence again adds extra words that can lower Content and Fluency; stop cleanly once you have finished."
  },
  {
    q: "Why is restarting a sentence after an early slip usually a poor choice?",
    options: [
      "The microphone cuts off after the first slip",
      "It prevents Pronunciation from being scored",
      "The system only accepts complete sentences with no missing words",
      "It adds extra words and makes the sequence harder to follow"
    ],
    answer: 3,
    explain: "Starting over inserts extra words before the correct sequence, which can lower Content and creates a hesitation that reduces Oral Fluency."
  },
  {
    q: "Which delivery is most likely to score well on Oral Fluency?",
    options: [
      "Smooth phrasing with natural stress and minimal hesitation",
      "A fast monotone delivery that rushes the words",
      "Speaking one word at a time with equal stress on every syllable",
      "Frequent fillers such as ‘um’ while recalling words"
    ],
    answer: 0,
    explain: "Oral Fluency rewards smooth, natural speech with appropriate phrasing and rhythm; monotone, word-by-word or filler-heavy delivery is penalised."
  },
  {
    q: "What does the Pronunciation score in Repeat Sentence mainly judge?",
    options: [
      "Whether the speaker has a British or American accent",
      "The speed of the response only",
      "Clarity of sounds, word stress and intonation",
      "How many words are spoken in the window"
    ],
    answer: 2,
    explain: "Pronunciation judges how clearly and naturally you produce sounds, stress and intonation; a non-native accent is not penalised if speech is intelligible."
  },
  {
    q: "Why should you avoid inserting filler words such as 'um' or 'er' in Repeat Sentence?",
    options: [
      "They are automatically deleted from the recording",
      "They lower your vocabulary score",
      "They count as extra words and disrupt fluency",
      "They make the response ineligible for Content scoring"
    ],
    answer: 2,
    explain: "Fillers are not part of the sentence, so they can count as extra words and make delivery sound hesitant, hurting both Content and Oral Fluency."
  },
  {
    q: "What is the best reason to mirror the speaker's sentence stress and rhythm?",
    options: [
      "It slows the playback of the recording so you can catch up",
      "It adds dramatic emphasis worth extra marks",
      "It allows you to skip unstressed words",
      "It supports memory and produces natural-sounding delivery"
    ],
    answer: 3,
    explain: "Copying the stress pattern groups words into memorable chunks and matches the natural rhythm that Fluency and Pronunciation reward."
  },
  {
    q: "During the audio in Repeat Sentence, what should you be doing?",
    options: [
      "Writing every word carefully on the note board for later review",
      "Listening and holding the sentence in meaningful chunks",
      "Translating each word into your first language",
      "Repeating words aloud as you hear them"
    ],
    answer: 1,
    explain: "The audio plays once and the response follows immediately, so active listening and chunking are the best use of the brief listening time."
  },
  {
    q: "Why is translating the sentence into your first language a risky strategy?",
    options: [
      "Translation is not allowed in the test room",
      "It uses up memory and makes exact wording harder to recall",
      "The recording only accepts English words spoken in alphabetical order",
      "It automatically lowers the Pronunciation score to zero"
    ],
    answer: 1,
    explain: "Translation adds extra mental steps and stores the meaning rather than the exact English words, so you may paraphrase and lose Content marks."
  },
  {
    q: "What should you do if you fail to understand the meaning of the sentence?",
    options: [
      "Stay silent so you are not penalised for an incorrect answer",
      "Ask the invigilator to replay the audio clip once more",
      "Guess a different sentence on a similar topic",
      "Repeat the words you heard in their original order"
    ],
    answer: 3,
    explain: "Content is based on the words repeated in sequence, not comprehension, so reproducing the sounds you caught can still earn partial credit."
  },
  {
    q: "You did not hear the first few words of the sentence but caught the rest clearly. What is the best response?",
    options: [
      "Wait for the next question to start fresh",
      "Start from the first word you caught and keep going in order",
      "Repeat the last word three times to show you understood the idea",
      "Invent a plausible opening that fits the topic and continue"
    ],
    answer: 1,
    explain: "Reproducing the words you did catch in order can still earn Content 2 if they make up at least half the sentence; staying silent scores zero."
  },
  {
    q: "Which statement about note-taking in Repeat Sentence is correct?",
    options: [
      "There is no prep time, so full notes are impractical",
      "Notes are scored as part of Content if they are accurate",
      "Writing notes is mandatory before you may speak",
      "Notes let you replay the audio a second time"
    ],
    answer: 0,
    explain: "The response begins straight after the single audio clip, leaving no time for useful note-taking; attempting to write every word distracts from listening."
  },
  {
    q: "What happens to Repeat Sentence Content if you repeat the sentence in your first language?",
    options: [
      "Content 0 because no English words match",
      "Full Content marks if the meaning is exact",
      "Content 2 for a faithful paraphrase",
      "Content is unaffected as long as fluency is good"
    ],
    answer: 0,
    explain: "The task requires repeating the English sentence, so a response in another language contains none of the target words and scores Content 0."
  },
  {
    q: "How should you pace your Repeat Sentence response?",
    options: [
      "As fast as possible to beat the timer",
      "Slowly, one syllable at a time, with equal stress on each word",
      "At a steady, natural pace like the speaker’s",
      "Loudly at the start, then fading away"
    ],
    answer: 2,
    explain: "A steady, natural pace supports clear pronunciation and smooth fluency within the response window; rushing or word-by-word speech reduces clarity."
  },
  {
    q: "What is the effect of adding extra words that were not in the audio?",
    options: [
      "They earn bonus Content points",
      "They can lower Content because the sequence no longer matches",
      "They are silently ignored by the scoring system as long as fluency is good",
      "They only affect the Listening score"
    ],
    answer: 1,
    explain: "Content compares your words with the original sequence, so extra words break the match and may lower the Content score; they can also hurt Oral Fluency."
  },
  {
    q: "Why should you finish the sentence with confident volume rather than trailing off?",
    options: [
      "Fading volume can make the last words unclear and hurt delivery",
      "The last words carry double weight",
      "Quiet endings are automatically deleted",
      "Volume is the only factor that the Pronunciation rater ever considers"
    ],
    answer: 0,
    explain: "The scoring system must recognise every word clearly; fading volume can make final words unclear, lowering Pronunciation and Content."
  },
  {
    q: "In Repeat Sentence, how are errors in word order treated?",
    options: [
      "Order is ignored as long as the overall meaning of the sentence is correct",
      "Only the first reordered sentence is penalised",
      "Reordering earns full Content but lowers Pronunciation",
      "Reordered words count as incorrect sequence for Content"
    ],
    answer: 3,
    explain: "Content rewards words in the correct sequence; if words are moved out of order, the matched sequence is shorter and the Content score drops."
  },
  {
    q: "Which practice habit best prepares you for Repeat Sentence?",
    options: [
      "Reading the transcript before listening",
      "Memorising a long list of common academic sentences from prep books",
      "Shadowing sentences and recalling them in chunks",
      "Practising typing sentences as fast as possible"
    ],
    answer: 2,
    explain: "Repeat Sentence is a listening-and-recall task, so practising chunked listening and immediate spoken recall builds the exact skills being scored."
  },
  {
    q: "Suppose the speaker reads a 14-word sentence with two commas. What should your chunking follow?",
    options: [
      "One continuous chunk for the whole fourteen-word sentence",
      "Individual words in alphabetical order",
      "Only the words before the first comma",
      "Meaningful phrases marked by pauses and stress"
    ],
    answer: 3,
    explain: "Natural phrase boundaries and stress patterns are easier to hold in memory than isolated words and help you reproduce the sentence smoothly."
  },
  {
    q: "Which response is most likely to receive Content 3?",
    options: [
      "Exact repetition of every word in the original order",
      "A clear and accurate summary of the sentence’s main idea",
      "Most words repeated in the wrong order",
      "The key terms followed by a brief explanation of their meaning"
    ],
    answer: 0,
    explain: "Only exact reproduction of every word in the original sequence receives Content 3; explaining or summarising changes the target words."
  },
  {
    q: "What is the recommended strategy if you realise mid-sentence that you used the wrong word?",
    options: [
      "Stop and start the whole sentence again",
      "Continue smoothly without highlighting the slip",
      "Correct the word loudly and repeat the whole phrase twice",
      "Say ‘sorry’ and wait for the timer to end"
    ],
    answer: 1,
    explain: "Stopping to self-correct adds disfluency and extra words; continuing smoothly protects Fluency and the remaining sequence."
  },
  {
    q: "What does a zero Content score in Repeat Sentence mean?",
    options: [
      "No words from the sentence, or only irrelevant speech",
      "You made one or two pronunciation errors",
      "You repeated fewer than half of the sentence’s words in order",
      "You spoke with a strong accent"
    ],
    answer: 0,
    explain: "Content 0 is given when there is no response or nothing relevant to the sentence; partial wording below 50% still earns Content 1."
  },
  {
    q: "Which two speaking traits are scored on a 0–5 scale in Repeat Sentence, alongside a 0–3 Content scale?",
    options: [
      "Fluency and Pronunciation",
      "Grammar and Vocabulary",
      "Pronunciation and Spelling",
      "Reading and Listening"
    ],
    answer: 0,
    explain: "Content is scored from 0 to 3, while Oral Fluency and Pronunciation are each scored from 0 to 5 on the Speaking rubric."
  },
  {
    q: "Why is repeating a long sentence in a single breathless rush a poor tactic?",
    options: [
      "It guarantees Content 3",
      "It saves Pronunciation from being scored",
      "It may blur word endings and reduce clarity",
      "The microphone only records the first five words"
    ],
    answer: 2,
    explain: "Rushing can merge sounds, make word endings unclear and reduce Pronunciation, while also sounding unnatural to the Fluency rater."
  },
  {
    q: "How can you use the opening words of a Repeat Sentence while listening?",
    options: [
      "As an instruction to start writing",
      "As a cue to recall the following chunks",
      "As proof that the sentence is complete",
      "As a reason to skip the middle of the sentence"
    ],
    answer: 1,
    explain: "The opening words anchor the sentence; linking them to the next meaningful chunk helps you retrieve the full sequence when the microphone opens."
  },
  {
    q: "Which is a likely consequence of long hesitation before you begin repeating?",
    options: [
      "Lower Fluency and less time to finish",
      "Extra Content credit for making a serious attempt",
      "Higher Pronunciation score",
      "The task restarts from the beginning"
    ],
    answer: 0,
    explain: "Oral Fluency penalises unnatural pauses, and hesitation eats into the short response window, leaving less time to deliver the sentence."
  },
  {
    q: "What should you do if you only remember isolated words from the middle and end of the sentence?",
    options: [
      "Say each word twice to increase the word count",
      "Say them in alphabetical order",
      "Say them in the order you remember them",
      "Stay silent because partial answers cannot earn any score"
    ],
    answer: 2,
    explain: "Reproducing remembered words in their original order preserves the sequence as far as possible and can still earn partial Content; staying silent earns zero."
  },
  {
    q: "Why is comparing Repeat Sentence with Write From Dictation useful for exam strategy?",
    options: [
      "Both are scored on writing only",
      "Both use the same audio but one is spoken and the other typed",
      "Repeat Sentence allows replay while Write From Dictation does not",
      "Both contribute to the Reading score"
    ],
    answer: 1,
    explain: "In both tasks you hear a sentence once, but Repeat Sentence is spoken and feeds Speaking and Listening, while Write From Dictation is typed and feeds Listening and Writing."
  },
  {
    q: "What happens if you continue speaking after the 15-second response window ends?",
    options: [
      "The recording has stopped, so those words are lost",
      "Your extra words are captured and stored as bonus Content points",
      "You lose all Pronunciation marks",
      "The task is marked as void"
    ],
    answer: 0,
    explain: "The response window closes automatically, so anything said after it ends is not recorded or scored; aim to finish naturally within the window."
  },
  {
    q: "Which error is most likely to lower Content without affecting the meaning of the sentence?",
    options: [
      "Pausing briefly between two phrases of the sentence",
      "Using natural intonation",
      "Keeping a steady pace",
      "Changing ‘increase’ to ‘rise’"
    ],
    answer: 3,
    explain: "Content is matched against the exact words spoken in the audio, so replacing a word with a synonym removes a matched word even though the meaning survives."
  },
  {
    q: "Which describes the correct order of events in a Repeat Sentence item?",
    options: [
      "Audio plays, followed by 10 seconds of preparation, then the response window",
      "Audio plays once, then the response window opens immediately",
      "A preparation screen appears, then the audio plays twice",
      "The response window opens first, then the audio plays"
    ],
    answer: 1,
    explain: "There is no preparation phase in Repeat Sentence: the sentence is heard once and the microphone opens straight away for about 15 seconds."
  },
  {
    q: "What is the best way to handle an unfamiliar technical term in the repeat sentence?",
    options: [
      "Skip the whole sentence",
      "Replace it with a common general word like ‘thing’",
      "Approximate its sounds and keep moving",
      "Spell it out letter by letter"
    ],
    answer: 2,
    explain: "Replacing or skipping terms breaks the sequence, while approximating the sounds keeps the sentence flowing and may still earn credit for surrounding words."
  },
  {
    q: "Why does speaking at a very slow, syllable-by-syllable pace hurt your score?",
    options: [
      "It forces the system to replay the audio",
      "It automatically changes your Content score to zero",
      "It is treated as a different language",
      "It breaks natural rhythm and may run out of time"
    ],
    answer: 3,
    explain: "Unnatural rhythm lowers Oral Fluency, and stretching the sentence can push the ending past the brief response window, losing Content for the final words."
  },
  {
    q: "In Repeat Sentence, which words are most important to reproduce accurately?",
    options: [
      "Only the stressed content words and important numbers",
      "All words in the sentence, in order",
      "Only the first and last words",
      "Only numbers and names"
    ],
    answer: 1,
    explain: "Content scoring tracks the sentence as a sequence of all its words, so both content and function words matter for a full score."
  },
  {
    q: "You hear a sentence clearly but have time to repeat only the first half before the beep. What is the outcome?",
    options: [
      "Content 2 if that half is at least 50% in order",
      "Content 0 because the sentence is incomplete",
      "Content 3 because every word you said was correct",
      "Pronunciation is cancelled"
    ],
    answer: 0,
    explain: "Covering at least half the sentence in the correct sequence earns Content 2; Content 3 requires the entire sentence in order."
  },
  {
    q: "Why should you avoid practising Repeat Sentence by reading sentences aloud from a book?",
    options: [
      "Reading is not permitted in the test",
      "Written sentences are always longer than audio ones",
      "Read-aloud practice somehow lowers your pronunciation score",
      "Reading does not train listening recall from audio"
    ],
    answer: 3,
    explain: "In the real task the sentence is heard once with no text, so reading practice fails to build the listening memory and chunking skills you need."
  },
  {
    q: "What is the main reason to keep your sentence complete rather than just saying the main idea?",
    options: [
      "The main idea is worth full Content marks",
      "Summaries earn credit on the Listening score only",
      "The system automatically translates your answer into English",
      "Only exact wording in sequence earns Content credit"
    ],
    answer: 3,
    explain: "Repeat Sentence is not a summary task; Content rewards exact words in order, so a gist paraphrase will not receive full marks."
  }
];

export default questions;
