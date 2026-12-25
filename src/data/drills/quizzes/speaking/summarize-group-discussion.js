const questions = [
  {
    "q": "Which two scores does Summarize Group Discussion feed?",
    "options": [
      "Speaking and Listening",
      "Listening and Reading",
      "Speaking, Reading and Writing",
      "Speaking only"
    ],
    "answer": 0,
    "explain": "Summarize Group Discussion is worth 19% of Speaking and 20% of Listening — 39% of weighted contribution across two sections."
  },
  {
    "q": "What is the task format for Summarize Group Discussion?",
    "options": [
      "One lecturer speaking for 90 seconds, then 40 seconds to retell",
      "A written passage followed by ten minutes to summarise",
      "A two-person interview with no preparation time and a 40-second response",
      "Three speakers (up to 3 min); 10 s prep; up to 2 min response"
    ],
    "answer": 3,
    "explain": "Three speakers discuss an academic topic for up to three minutes. You get 10 seconds to prepare and up to two minutes to summarise."
  },
  {
    "q": "Which note layout is most useful during Summarize Group Discussion?",
    "options": [
      "A single running transcript of everything said",
      "Only the first speaker's main points",
      "Topic columns per speaker: claim, detail, stance",
      "A full word-for-word transcript with timestamps for every speaker"
    ],
    "answer": 2,
    "explain": "Column notes (Topic | Speaker 1 | Speaker 2 | Speaker 3) preserve each speaker's position and make agreements and disagreements visible."
  },
  {
    "q": "What earns credit in the Summarize Group Discussion rubric?",
    "options": [
      "Quoting each speaker word for word throughout",
      "Listing every example mentioned in the order given",
      "Your own detailed solution to the problem discussed by the group",
      "Each speaker's contribution, how views relate, and a synthesis"
    ],
    "answer": 3,
    "explain": "Content rewards each speaker's contribution, how their views relate, and an overall synthesis. Verbatim lists and personal opinions do not earn those marks."
  },
  {
    "q": "How should you pace a two-minute Summarize Group Discussion response?",
    "options": [
      "Finish the minimum possible in about thirty seconds",
      "Spend the whole two minutes expanding on the first speaker's opening point",
      "Speak as fast as possible to fit in every detail",
      "Cover all three speakers in about 100–120 seconds"
    ],
    "answer": 3,
    "explain": "Two minutes at about 130 words per minute is roughly 260 words. A strong answer covers all three speakers and the conclusion in around 100–120 seconds."
  },
  {
    "q": "At most, how long does the group discussion audio last?",
    "options": [
      "Three minutes",
      "Thirty seconds",
      "One minute",
      "Five minutes"
    ],
    "answer": 0,
    "explain": "In Summarize Group Discussion you hear three speakers discuss a topic for up to three minutes before your preparation time begins."
  },
  {
    "q": "For how long can you speak in your Summarize Group Discussion response?",
    "options": [
      "Two minutes",
      "Forty seconds",
      "One minute",
      "Ninety seconds"
    ],
    "answer": 0,
    "explain": "After the discussion and the 10-second preparation period, you have up to two minutes to deliver your summary."
  },
  {
    "q": "Why should you not try to write down every word of the discussion?",
    "options": [
      "It leaves too little time to track ideas and stances",
      "Notes are not allowed during this task",
      "The speakers speak too quietly to hear",
      "The test screen hides your notes whenever a new speaker begins talking"
    ],
    "answer": 0,
    "explain": "Writing every word distracts you from identifying each speaker's main claim and stance, which is what the summary must capture."
  },
  {
    "q": "What should you do during the 10-second preparation period?",
    "options": [
      "Mark your notes to show the order you will follow",
      "Write out your entire response word for word on the note paper",
      "Ask the invigilator for more preparation time",
      "Close your eyes and wait for the beep without planning"
    ],
    "answer": 0,
    "explain": "Ten seconds is only enough to organise your notes, mark the order of speakers and decide how you will open and close."
  },
  {
    "q": "During the audio, which feature of a speaker's turn is most important to capture?",
    "options": [
      "Every date and number mentioned",
      "The speaker's exact opening sentence",
      "The total number of words spoken",
      "The speaker's main claim and stance"
    ],
    "answer": 3,
    "explain": "Your summary is judged on each speaker's contribution and position, so the main claim and stance matter more than isolated details."
  },
  {
    "q": "A speaker says, 'I take your point, but I see it differently.' What should your notes record?",
    "options": [
      "Agreement only",
      "That the speaker was off topic",
      "That the speaker simply repeated an earlier fact from the discussion",
      "Disagreement with the earlier speaker"
    ],
    "answer": 3,
    "explain": "The phrase 'but I see it differently' signals partial acknowledgement followed by disagreement, which you should represent accurately."
  },
  {
    "q": "Which response opening best shows you understood the discussion as a whole?",
    "options": [
      "'The group debated remote work: two agreed and one dissented.'",
      "'The first speaker spoke for a long time about many different things.'",
      "'I think remote work is a bad idea for most companies.'",
      "'In this discussion, the speakers talked about a topic.'"
    ],
    "answer": 0,
    "explain": "A strong opening names the topic and the overall pattern of agreement or disagreement, giving the listener a clear map of the summary."
  },
  {
    "q": "What happens if your response discusses a topic unrelated to the discussion you heard?",
    "options": [
      "It still earns full Content marks because your fluency is strong",
      "It is treated as off-topic and scores zero for Content",
      "It only loses Pronunciation marks",
      "It earns credit for concision"
    ],
    "answer": 1,
    "explain": "Content scores require a relevant summary of the discussion. An off-topic or silent response receives zero for Content."
  },
  {
    "q": "Should you include your personal opinion on the discussion topic?",
    "options": [
      "Yes, it replaces the need to describe speakers' views",
      "No, you should summarise the speakers' views instead",
      "Yes, it is the main thing scored",
      "Yes, provided you state it clearly before summarising any speaker"
    ],
    "answer": 1,
    "explain": "The task asks you to summarise what the speakers said, not to argue your own view, so personal opinions use time without earning Content marks."
  },
  {
    "q": "Which three factors are used to score the Summarize Group Discussion response?",
    "options": [
      "Content, grammar and vocabulary",
      "Fluency, spelling and task completion",
      "Pronunciation, grammar accuracy and clear content coverage",
      "Content, oral fluency and pronunciation"
    ],
    "answer": 3,
    "explain": "Like other Speaking tasks, Summarize Group Discussion is scored on Content, Oral Fluency and Pronunciation rather than separate grammar marks."
  },
  {
    "q": "How is oral fluency judged in this task?",
    "options": [
      "By smooth delivery, rhythm and limited hesitation",
      "By how many words per minute you can shout",
      "By using a different accent for each speaker",
      "By speaking continuously without ever pausing for breath or hesitation"
    ],
    "answer": 0,
    "explain": "Oral Fluency reflects the smooth flow of speech, including rhythm and phrasing, with only limited hesitation or repetition."
  },
  {
    "q": "Why is speaking at an extremely fast pace risky in Summarize Group Discussion?",
    "options": [
      "The microphone stops recording above a set speed",
      "Fast speech automatically counts as off-topic",
      "The system lowers your Content score if you exceed a fixed words-per-minute limit",
      "It can reduce clarity and fluency, and the score rewards natural delivery"
    ],
    "answer": 3,
    "explain": "Rushing tends to blur pronunciation and produce choppy phrasing; a natural, controlled pace supports both fluency and intelligibility."
  },
  {
    "q": "Which behaviour is most likely to lower your Oral Fluency score?",
    "options": [
      "Pausing repeatedly to search for words and filling gaps with 'um'",
      "Using linking phrases such as 'however', 'in contrast' and 'overall' to organise ideas",
      "Speaking at a moderate, steady pace",
      "Briefly self-correcting one word"
    ],
    "answer": 0,
    "explain": "Frequent long pauses and filler sounds interrupt the flow of speech and reduce Oral Fluency, while brief signposting and steady pacing help."
  },
  {
    "q": "Why is a memorised template with little task-specific content a poor strategy?",
    "options": [
      "Templates are banned in the Speaking section",
      "Examiners can detect them and give zero for Pronunciation",
      "Generic wording misses the actual claims and lowers Content",
      "It makes the response run past two minutes"
    ],
    "answer": 2,
    "explain": "Content marks depend on accurately covering the specific speakers' claims and their relationships, which a generic template cannot do."
  },
  {
    "q": "How should you distribute your speaking time among the three speakers?",
    "options": [
      "Spend most of the time on the first speaker's opening remarks",
      "Mention only the speaker you agree with",
      "Describe only the final speaker's conclusion",
      "Give all three speakers roughly balanced coverage"
    ],
    "answer": 3,
    "explain": "Content rewards coverage of each speaker's contribution plus a synthesis, so ignoring or over-weighting one speaker loses marks."
  },
  {
    "q": "What should you do if you fail to hear one supporting detail clearly?",
    "options": [
      "Invent a plausible supporting detail to fill the gap in your notes",
      "Stop speaking and wait for the timer",
      "Leave it out and summarise what you did understand",
      "Ask the speakers to repeat it"
    ],
    "answer": 2,
    "explain": "Fabricating details risks inaccuracy, and the recording cannot respond. Omitting an unclear minor detail and keeping the main points is safest."
  },
  {
    "q": "What is the best way to handle a discussion that ends with all three speakers disagreeing?",
    "options": [
      "Pretend they agreed to simplify your answer",
      "Say only that the group disagreed with each other and give no further details",
      "Summarise each position and note that no consensus was reached",
      "Choose one speaker and ignore the other two"
    ],
    "answer": 2,
    "explain": "A faithful synthesis reports the range of positions and the lack of agreement instead of inventing consensus or omitting content."
  },
  {
    "q": "Which sentence best demonstrates a relationship between speakers?",
    "options": [
      "'Speaker one made a point and then speaker two made a separate point about the same topic.'",
      "'Unlike the second speaker, the third speaker supported lower fees.'",
      "'The first speaker spoke first, followed by the second speaker.'",
      "'All three speakers were in the room together.'"
    ],
    "answer": 1,
    "explain": "Contrasting one speaker's position with another's explicitly shows how their views relate, which is part of the Content criteria."
  },
  {
    "q": "What is the role of the final sentence of a strong Summarize Group Discussion response?",
    "options": [
      "To provide a concise overall synthesis of the group's positions",
      "To introduce a brand-new topic that none of the speakers mentioned",
      "To repeat the first speaker's name",
      "To apologise for going over time"
    ],
    "answer": 0,
    "explain": "A closing synthesis ties the speakers' contributions together and shows the overall outcome of the discussion."
  },
  {
    "q": "Which note-taking habit best supports a coherent summary?",
    "options": [
      "Writing every point as a full sentence in strict chronological order",
      "Using abbreviations and arrows to link claims to speakers",
      "Recording only the speakers' names",
      "Writing down every example in complete detail"
    ],
    "answer": 1,
    "explain": "Abbreviations save time, and arrows make agreements, contrasts and speaker links visible when you plan your response."
  },
  {
    "q": "You hear one speaker cite a small survey as evidence. What should you do?",
    "options": [
      "Spend thirty seconds explaining the survey's methodology",
      "Mention the survey briefly only if it supports a key claim",
      "Ignore the speaker's main point entirely",
      "Repeat every survey figure and percentage word for word for ten seconds"
    ],
    "answer": 1,
    "explain": "Supporting evidence matters only as it relates to a main claim; spending time on methodology or figures crowds out other speakers."
  },
  {
    "q": "How should you refer to the participants in your summary?",
    "options": [
      "By their full names and job titles",
      "As 'he', 'she' and 'they' without introducing who each person is",
      "As 'the first speaker', 'the second speaker' and so on",
      "As 'someone' and 'another person'"
    ],
    "answer": 2,
    "explain": "Clear labels such as 'the first speaker' attribute each claim reliably; names and job titles are usually not given in the recording."
  },
  {
    "q": "Which is a common reason a candidate scores zero for Content in this task?",
    "options": [
      "They give a response that is completely off topic or stay silent",
      "They speak for only ninety seconds",
      "They summarise only two of the three speakers and omit the third person's view",
      "They paraphrase the speakers' views"
    ],
    "answer": 0,
    "explain": "Content zero is reserved for no response, an off-topic response or one that fails to engage with the discussion at all."
  },
  {
    "q": "What should you focus on listening for during the first few seconds of the discussion?",
    "options": [
      "The exact number of turns each speaker will take",
      "The speakers' accents and ages",
      "The background sound in the recording",
      "The topic and the speakers' initial positions"
    ],
    "answer": 3,
    "explain": "Identifying the topic and early positions gives you the frame for your notes and helps you follow how the discussion develops."
  },
  {
    "q": "How does Summarize Group Discussion differ from Retell Lecture?",
    "options": [
      "It involves only one speaker and allows a forty-second response with no preparation",
      "It involves three speakers and allows up to two minutes to respond",
      "It is answered in writing rather than speech",
      "It gives no preparation time at all"
    ],
    "answer": 1,
    "explain": "Retell Lecture has one speaker and a 40-second response, whereas Summarize Group Discussion has three speakers and up to two minutes."
  },
  {
    "q": "What is the main risk of reading a full script you wrote during the 10-second preparation?",
    "options": [
      "The script will be too short to fill the time",
      "Your delivery becomes flat and less fluent, and you may run out of prep time",
      "The microphone turns off while you read",
      "The test software blocks your microphone if it detects that you are reading aloud"
    ],
    "answer": 1,
    "explain": "Ten seconds is too short to draft a full script, and reading aloud tends to sound flat and reduces Oral Fluency."
  },
  {
    "q": "Why should you avoid copying long stretches of the speakers' words verbatim?",
    "options": [
      "Quotations are never accepted in a summary",
      "The speakers' words are removed from the recording",
      "Paraphrasing shows comprehension and leaves time to cover all three speakers",
      "Verbatim speech is automatically penalised under Pronunciation by the scoring system"
    ],
    "answer": 2,
    "explain": "Paraphrasing demonstrates understanding and is more time-efficient than trying to reproduce exact wording from memory."
  },
  {
    "q": "Which planning sequence fits the 10-second preparation best?",
    "options": [
      "Jot a one-line topic, a key point per speaker and the overall outcome",
      "Write out a full introduction, three body paragraphs and a conclusion in your notes",
      "List every example from the discussion in order",
      "Memorise a generic answer about group discussions"
    ],
    "answer": 0,
    "explain": "In ten seconds you can only sketch a skeleton: topic, one key point per speaker and the conclusion you will state at the end."
  },
  {
    "q": "Why are signposting phrases such as 'first', 'in contrast' and 'in summary' useful?",
    "options": [
      "They add to your word count score",
      "They make the structure and relationships easy to follow",
      "They replace the need to mention what each of the speakers actually claimed",
      "They make your pronunciation score automatically higher"
    ],
    "answer": 1,
    "explain": "Signposting guides the listener through your summary and highlights contrasts and synthesis, supporting coherence."
  },
  {
    "q": "What should you do if you realise you have misattributed a claim to the wrong speaker?",
    "options": [
      "Ignore it and continue without correcting",
      "Restart your entire response from the beginning",
      "Stop speaking for the remaining time",
      "Briefly correct the attribution and move on"
    ],
    "answer": 3,
    "explain": "A quick, natural correction keeps the summary accurate without derailing fluency, whereas restarting or stopping harms your score."
  },
  {
    "q": "Which statement about the preparation timer in this task is correct?",
    "options": [
      "It lasts thirty seconds",
      "You can pause it while you think of what to say next",
      "You can restart it by pressing a button",
      "It is timed automatically and cannot be paused"
    ],
    "answer": 3,
    "explain": "The 10-second preparation countdown runs automatically once the discussion ends and cannot be paused or restarted."
  },
  {
    "q": "Which type of content earns the highest Content score?",
    "options": [
      "A detailed biography of each speaker and their professional background",
      "A list of every minor example mentioned",
      "Accurate coverage of all speakers' main points and how they relate",
      "A personal critique of the discussion topic"
    ],
    "answer": 2,
    "explain": "High Content scores go to responses that accurately capture each speaker's main contribution, the relationships between views and a synthesis."
  },
  {
    "q": "What should you avoid doing when one speaker interrupts another?",
    "options": [
      "Noting the interruption as a sign of disagreement or enthusiasm",
      "Mentioning both speakers' positions in your summary",
      "Dropping the interrupted speaker's point completely",
      "Using the relationship between them in your synthesis"
    ],
    "answer": 2,
    "explain": "An interruption often reveals a relationship between views, so both the interrupted point and the interruption are worth capturing."
  },
  {
    "q": "If you have spare time at the end of your two-minute response, what is the best use of it?",
    "options": [
      "Repeat the first speaker's main point",
      "Add a brief synthesis or a key relationship not yet stated",
      "Start a new unrelated topic",
      "Stop speaking immediately because any extra speech is penalised"
    ],
    "answer": 1,
    "explain": "Use any remaining time to strengthen the synthesis or clarify a relationship, rather than repeating content or going off topic."
  },
  {
    "q": "Why is clear pronunciation of key terms important in Summarize Group Discussion?",
    "options": [
      "Only British pronunciation is accepted",
      "Pronunciation scores double in this task",
      "Listeners must be able to recognise the topic's key vocabulary",
      "Key terms must be spelled aloud letter by letter for the listener"
    ],
    "answer": 2,
    "explain": "Pronunciation is judged on intelligibility, so key terms must be clear enough for the listener to recognise them."
  },
  {
    "q": "Which response is likely to earn the weakest Content score?",
    "options": [
      "A clear summary of three distinct positions",
      "A fluent speech about your own weekend",
      "A summary that notes two agreements and one disagreement",
      "A concise answer covering all speakers"
    ],
    "answer": 1,
    "explain": "A response is scored on Content only if it summarises the discussion; fluent speech on an unrelated topic earns no Content credit."
  },
  {
    "q": "Which note-taking symbol is most efficient for showing disagreement?",
    "options": [
      "A long dashed line",
      "A full sentence quoting exactly what the speaker said",
      "A cross or 'vs' beside the relevant claim",
      "A drawing of the speaker's face"
    ],
    "answer": 2,
    "explain": "A compact symbol such as a cross or 'vs' marks disagreement instantly and leaves time to keep listening."
  },
  {
    "q": "Why should you mention that one speaker agreed with another?",
    "options": [
      "Relationships between speakers are part of what Content rewards",
      "It fills the two-minute time limit",
      "Agreement is the only thing assessed in the Content score for this task",
      "It allows you to skip that speaker's actual claim"
    ],
    "answer": 0,
    "explain": "Showing where speakers agree or disagree demonstrates how their contributions relate, which is explicitly rewarded in Content."
  },
  {
    "q": "What is the effect of long silences during the response?",
    "options": [
      "They reduce Oral Fluency and may leave content uncovered",
      "They raise Content because you seem thoughtful",
      "They have no effect at all on any Speaking score or on Content",
      "They improve Pronunciation by resting your voice"
    ],
    "answer": 0,
    "explain": "Long gaps break the flow of speech and reduce Oral Fluency while also using up time you need for content."
  },
  {
    "q": "Which is the best way to prepare for Summarize Group Discussion?",
    "options": [
      "Memorise one answer and use it for every topic",
      "Practise writing full transcripts of discussions",
      "Avoid listening practice completely and focus only on reading aloud",
      "Practise taking structured notes on three-speaker recordings"
    ],
    "answer": 3,
    "explain": "Regular practice with three-speaker audio builds the note-taking and synthesis skills the task requires."
  },
  {
    "q": "A speaker's tone changes from supportive to critical halfway through a turn. What does that signal?",
    "options": [
      "The recording has ended",
      "The speaker's final stance may differ from the opening stance",
      "The speaker has forgotten the topic",
      "The speaker is quoting another person's view rather than giving their own"
    ],
    "answer": 1,
    "explain": "Stance can shift within a turn, so track the speaker's final position rather than relying only on their opening remarks."
  },
  {
    "q": "What is the best approach if the discussion topic is unfamiliar to you?",
    "options": [
      "Refuse to answer and ask for a new topic",
      "Talk about a familiar topic instead of the one in the recording",
      "Summarise what the speakers said using their main points",
      "Guess the speakers' views from the topic alone"
    ],
    "answer": 2,
    "explain": "You are not expected to know the topic in advance; you are scored on how accurately you summarise what the speakers actually said."
  },
  {
    "q": "Which element is least important to include in your summary?",
    "options": [
      "Each speaker's main position",
      "The speakers' exact word choices",
      "The overall outcome or synthesis",
      "Key points of agreement or disagreement"
    ],
    "answer": 1,
    "explain": "Content rewards main positions, relationships and synthesis. Exact wording is not required and trying to recall it wastes time."
  },
  {
    "q": "How does the two-minute response limit affect your answer's length?",
    "options": [
      "You must reach at least 300 words to pass",
      "There is no need to consider length at all",
      "Aim for a concise summary of roughly 200–260 words",
      "You should stop after roughly 50 words to sound more fluent"
    ],
    "answer": 2,
    "explain": "At a natural speaking pace of about 130 words per minute, two minutes gives roughly 260 words for a complete, concise summary."
  },
  {
    "q": "Why should you avoid filling your summary with 'um' and 'uh' while thinking?",
    "options": [
      "The microphone mutes those sounds",
      "They automatically make the response off topic",
      "Excessive fillers reduce perceived fluency",
      "They count towards the two-minute limit twice"
    ],
    "answer": 2,
    "explain": "Filler sounds are one sign of hesitant delivery and lower your Oral Fluency score when they become frequent."
  }
];

export default questions;
