const questions = [
  {
    "q": "What does Respond to a Situation test?",
    "options": [
      "Speaking only",
      "Reading + Writing only",
      "Speaking + Listening",
      "Listening + Writing"
    ],
    "answer": 0,
    "explain": "Respond to a Situation is scored for Speaking only and carries 13% of the Speaking score."
  },
  {
    "q": "What are the timing rules for Respond to a Situation?",
    "options": [
      "Read a 200-word passage, with two minutes to prepare and two minutes to respond",
      "Hear a lecture; 10 s prep; 40 s response",
      "Read a prompt; 25 s prep; 60 s response",
      "Situation up to 60 words; 10 s prep; 40 s response"
    ],
    "answer": 3,
    "explain": "You read and hear a short situation of up to 60 words, get 10 seconds to prepare, then have 40 seconds to respond as if you were in the situation."
  },
  {
    "q": "The prompt asks you to reply before Friday, but you say you will send it on Sunday. What is the likely effect?",
    "options": [
      "No effect on scoring",
      "Higher Oral Fluency",
      "A Content penalty for misinterpreting the task",
      "Higher Oral Fluency scores because you spoke spontaneously"
    ],
    "answer": 2,
    "explain": "Key facts like deadlines, audiences and constraints are part of the task. Changing them is a misinterpretation that reduces Content."
  },
  {
    "q": "What is a strong structure for a 40-second Respond to a Situation answer?",
    "options": [
      "Describe your personal qualifications and previous experience for thirty seconds",
      "Give your opinion about the policy behind the situation",
      "Acknowledge the situation, state the goal, add two details, close",
      "List all possible options and refuse to choose"
    ],
    "answer": 2,
    "explain": "Aim for 85–100 words in 35–40 seconds: open with acknowledgement, state the goal, support it with two specific details, and finish with a clear close."
  },
  {
    "q": "How should you use the 10 seconds of preparation in Respond to a Situation?",
    "options": [
      "Write a full script and read it back",
      "Note the goal, key constraint and two actions",
      "Rehearse a generic apology template that works for every situation",
      "Skip prep and start speaking to sound fluent"
    ],
    "answer": 1,
    "explain": "Jot down the goal, the hard constraint (deadline, budget, audience) and two concrete actions. That is enough to speak naturally for 40 seconds."
  },
  {
    "q": "What is the maximum length of the situation prompt in Respond to a Situation?",
    "options": [
      "20 words",
      "40 words",
      "60 words",
      "100 words"
    ],
    "answer": 2,
    "explain": "The on-screen situation is short — up to 60 words — and the audio reads exactly the same text."
  },
  {
    "q": "The situation appears on screen and is also played as audio. How many times is the audio played?",
    "options": [
      "Twice",
      "Once",
      "Three times",
      "As many times as you like"
    ],
    "answer": 1,
    "explain": "The situation audio plays once while the text is displayed, so you must capture the key details on that single hearing."
  },
  {
    "q": "What kind of response does Respond to a Situation expect?",
    "options": [
      "A written email typed on screen",
      "A spoken academic lecture on a related topic chosen by the test taker",
      "A spoken response in the role described by the situation",
      "A short yes-or-no answer"
    ],
    "answer": 2,
    "explain": "You respond aloud as though you were in the scenario, addressing the specified person and completing the task set out in the prompt."
  },
  {
    "q": "What proportion of the Speaking score does Respond to a Situation carry?",
    "options": [
      "About 13%",
      "About 5%",
      "About 25%",
      "About 40%"
    ],
    "answer": 0,
    "explain": "Respond to a Situation contributes 13% of the Speaking score and does not feed Reading, Writing or Listening."
  },
  {
    "q": "Should you give your personal opinion about the policy behind the situation?",
    "options": [
      "Yes, your personal opinion is the main criterion used to judge Content in this task",
      "Only if you feel strongly about it",
      "No, focus on responding appropriately and achieving the scenario's goal",
      "Yes, but only in the final sentence"
    ],
    "answer": 2,
    "explain": "The task tests whether you can respond appropriately in context, not whether you hold a particular view on the issue."
  },
  {
    "q": "The situation asks you to apologise for a missed deadline. What should your response include?",
    "options": [
      "A blunt denial of responsibility",
      "A long history of your previous deadlines",
      "A request to change the deadline without explanation",
      "A brief apology, an explanation and a concrete fix"
    ],
    "answer": 3,
    "explain": "An effective apology acknowledges the problem, briefly explains it and states what you will do to put things right."
  },
  {
    "q": "A situation invites you to Friday's team lunch, but you cannot attend. What is the most appropriate reply?",
    "options": [
      "Say 'No' and end the conversation immediately",
      "Thank them, decline politely and suggest another time",
      "Accept and then not turn up",
      "Ignore the invitation and talk about an unrelated work project instead"
    ],
    "answer": 1,
    "explain": "Declining an invitation calls for thanks, a polite refusal, a short reason and a constructive alternative."
  },
  {
    "q": "How should your tone change if the situation asks you to speak to a university professor rather than a close friend?",
    "options": [
      "Use a more formal, respectful register",
      "Use more slang to seem friendly",
      "Speak faster and louder",
      "Refuse to answer because the situation is too formal for you"
    ],
    "answer": 0,
    "explain": "The listener determines the appropriate register, so a professor calls for more formal, respectful language than a friend."
  },
  {
    "q": "What should you do if the situation includes two separate tasks, such as apologising and proposing a solution?",
    "options": [
      "Complete the easier task and ignore the other",
      "Address both tasks clearly within the forty seconds",
      "Spend the whole time apologising and skip the solution",
      "Choose only the task you find more interesting"
    ],
    "answer": 1,
    "explain": "All parts of the scenario are part of the task, so missing one of them reduces your Content score."
  },
  {
    "q": "Why should you not simply read the situation aloud as your answer?",
    "options": [
      "Reading the prompt aloud is forbidden during the Speaking section of the test",
      "The audio is muted while you read",
      "It always exceeds forty seconds",
      "It does not fulfil the task and scores poorly on Content"
    ],
    "answer": 3,
    "explain": "Repeating the prompt does not respond to the scenario; Content rewards a relevant on-task reply, not repetition."
  },
  {
    "q": "Which element of the situation must you preserve accurately in your response?",
    "options": [
      "Your personal opinion of the person who wrote the situation prompt",
      "The exact wording of every sentence",
      "Specific facts such as dates, deadlines and numbers",
      "The names of unrelated people you know"
    ],
    "answer": 2,
    "explain": "Dates, deadlines, numbers and constraints are central details, and altering them counts as misinterpreting the task."
  },
  {
    "q": "How many words should a strong forty-second response contain?",
    "options": [
      "About 20–30 words",
      "About 85–100 words",
      "About 40–50 words",
      "About 180–200 words"
    ],
    "answer": 1,
    "explain": "A fluent response of 85–100 words fills roughly 35–40 seconds at a natural speaking pace."
  },
  {
    "q": "Which note is least useful to write during the 10-second preparation?",
    "options": [
      "The main goal",
      "The deadline",
      "A full word-for-word script",
      "Two key points to cover during the response"
    ],
    "answer": 2,
    "explain": "Writing a full script takes too long and encourages flat reading; brief keywords for goal, constraint and actions are more useful."
  },
  {
    "q": "What is the main danger of writing a full script in the ten-second preparation?",
    "options": [
      "There is not enough time, and reading it aloud sounds unnatural",
      "The note paper is too small",
      "The clock stops while you write",
      "You will forget your own name and all of the key details of the situation"
    ],
    "answer": 0,
    "explain": "Ten seconds is enough only for keywords; reading a script aloud tends to reduce fluency and wastes preparation time."
  },
  {
    "q": "Which closing is most appropriate for a formal request to a manager?",
    "options": [
      "Thanks, bye!",
      "I would appreciate your advice on how to proceed. Thank you.",
      "Whatever, I don't care what you think.",
      "Okay, that is everything I wanted to say to you right now, bye!"
    ],
    "answer": 1,
    "explain": "A formal closing politely signals the end of the request and invites a response in a professional tone."
  },
  {
    "q": "Why should you avoid ending your response with a question that expects a reply?",
    "options": [
      "Questions are strictly banned in this Speaking task",
      "Nobody will reply, so you should state your position and next steps",
      "Questions make the recording stop early",
      "Questions automatically cause the response to be marked as off topic by the system"
    ],
    "answer": 1,
    "explain": "The response is a monologue; a question that requires an answer leaves your response incomplete instead of closing with next steps."
  },
  {
    "q": "If the situation is informal, which greeting is most suitable?",
    "options": [
      "Dear Sir or Madam,",
      "Hi Sam, thanks for the update!",
      "To whom it may concern,",
      "Pursuant to your correspondence,"
    ],
    "answer": 1,
    "explain": "An informal scenario calls for a relaxed greeting and conversational language rather than formal letter conventions."
  },
  {
    "q": "If the situation is a formal complaint to a company, which opening is best?",
    "options": [
      "I am calling to raise a concern about a delayed delivery.",
      "Hey, your service is terrible and nobody has helped me at all",
      "What's up? Quick question.",
      "You people never do anything right."
    ],
    "answer": 0,
    "explain": "A formal complaint should state the purpose politely and specifically, whereas insults or slang are inappropriate."
  },
  {
    "q": "What should you prioritise if you are running out of time in the response?",
    "options": [
      "Repeating the opening sentence",
      "Delivering the remaining key points concisely",
      "Adding three new examples that are only loosely related to the task",
      "Slowing down to think of a perfect phrase"
    ],
    "answer": 1,
    "explain": "When time is short, cover the essential remaining content clearly rather than repeating, adding irrelevant detail or stalling."
  },
  {
    "q": "What does a Content score of zero likely mean for an RTS response?",
    "options": [
      "You spoke with a strong foreign accent that the examiner disliked",
      "You finished ten seconds early",
      "You used the wrong tense once",
      "You gave no response or one unrelated to the situation"
    ],
    "answer": 3,
    "explain": "Content zero reflects a missing or entirely off-topic response, not minor language errors or finishing slightly early."
  },
  {
    "q": "What is the best way to handle a situation that asks you to persuade a colleague to change a meeting time?",
    "options": [
      "Demand the change immediately without giving any reason or listening to their needs",
      "List every meeting you have ever attended",
      "State your reason, acknowledge their needs and propose a specific alternative",
      "Say you cannot decide and end the call"
    ],
    "answer": 2,
    "explain": "Persuasion in a workplace scenario works best with a clear reason, acknowledgement of the other person's position and a concrete proposal."
  },
  {
    "q": "Why is it important to identify the audience or listener from the situation in your opening?",
    "options": [
      "It adds thirty words to your answer",
      "It is the only thing that affects Pronunciation",
      "It lets you avoid addressing the main task",
      "It shows you know who you are addressing and sets the register"
    ],
    "answer": 3,
    "explain": "Knowing whether you are speaking to a manager, a client or a friend determines the tone and formality of your response."
  },
  {
    "q": "How should you handle a situation where a friend asks to borrow money and you want to say no?",
    "options": [
      "Invent a long, elaborate story about a bank error that prevented your transfer",
      "Agree immediately and then avoid them",
      "Shout at them for asking",
      "Decline kindly, give a brief reason and keep the relationship positive"
    ],
    "answer": 3,
    "explain": "A sensitive refusal should be clear and honest but courteous, giving a brief reason and preserving the relationship."
  },
  {
    "q": "Which is a typical exam trap in Respond to a Situation?",
    "options": [
      "Using every single key detail from the prompt in a clear, logical order",
      "Responding to a different scenario than the one described",
      "Keeping the same register as the situation",
      "Finishing within the forty seconds"
    ],
    "answer": 1,
    "explain": "Candidates lose Content marks when they answer a familiar or imagined scenario instead of the specific situation in the prompt."
  },
  {
    "q": "Why should you avoid over-apologising in a workplace situation?",
    "options": [
      "It wastes time and can make you sound less confident",
      "Apologies are never appropriate in English",
      "It automatically changes the topic",
      "Managers score lower if they hear 'sorry'"
    ],
    "answer": 0,
    "explain": "One sincere apology followed by a solution is enough; repeated apologies use up time and obscure the action you are proposing."
  },
  {
    "q": "What should a response to 'give a short update on your group project' include?",
    "options": [
      "Current progress, any issue and the next step",
      "Your whole life story",
      "Only the names and job titles of your group members",
      "A request for a pay rise"
    ],
    "answer": 0,
    "explain": "An effective update gives the current status, highlights any obstacle and states what happens next."
  },
  {
    "q": "Which phrase best signals a polite request in a formal situation?",
    "options": [
      "Would you mind sending me the report by Thursday?",
      "Give me the report now because I need it immediately",
      "Send it or else.",
      "Report. Thursday. Now."
    ],
    "answer": 0,
    "explain": "Modal phrasing such as 'would you mind' makes a request polite and appropriate for a formal context."
  },
  {
    "q": "Why does varying your intonation help in Respond to a Situation?",
    "options": [
      "It increases the total number of words you can say in forty seconds",
      "It changes the scoring criteria to Writing",
      "It makes the speech more engaging and easier to follow",
      "It removes the need for Content"
    ],
    "answer": 2,
    "explain": "Natural variation in stress and pitch keeps the listener engaged and supports clear, fluent delivery."
  },
  {
    "q": "If a situation asks you to explain a problem and suggest two solutions, how should you allocate the forty seconds?",
    "options": [
      "Spend almost all forty seconds describing the problem in great detail without solutions",
      "List ten unrelated problems",
      "Present both solutions without mentioning the problem",
      "Briefly state the problem, then present both solutions and recommend one"
    ],
    "answer": 3,
    "explain": "Both parts of the task must be covered, so state the problem concisely and use most of the time to present and recommend solutions."
  },
  {
    "q": "Why should you use first-person language such as 'I' and 'we' in Respond to a Situation?",
    "options": [
      "It is required by the pronunciation rubric",
      "It makes the response longer",
      "It replaces the need to mention concrete details",
      "It places you convincingly in the assigned role"
    ],
    "answer": 3,
    "explain": "The task is a role-play, so speaking as yourself within the scenario makes the response natural and appropriate."
  },
  {
    "q": "What should you do if you do not know the correct real-world answer to a situation?",
    "options": [
      "Refuse to answer and explain why",
      "Invent convincing statistics and figures so that you sound more authoritative",
      "Give a reasonable, relevant response based on the scenario details",
      "Talk about a similar situation from the news"
    ],
    "answer": 2,
    "explain": "The task assesses communication, not factual knowledge, so a sensible response grounded in the prompt is what earns credit."
  },
  {
    "q": "Which response best handles a situation where a client is angry about a delayed order?",
    "options": [
      "Acknowledge their frustration, apologise and offer a clear next step",
      "Argue that they are overreacting",
      "Read the order number and say nothing else",
      "Promise a full refund immediately without checking the policy or giving any next step"
    ],
    "answer": 0,
    "explain": "A calm, structured reply acknowledges the client's feelings, apologises appropriately and offers a concrete next step."
  },
  {
    "q": "What is the recommended speaking pace for RTS?",
    "options": [
      "As fast as possible to fit more content",
      "Extremely slow, with a long pause after each word",
      "Moderate and natural, with clear phrasing",
      "Whispered so the microphone does not distort"
    ],
    "answer": 2,
    "explain": "A moderate, natural pace lets you cover key points in 40 seconds while keeping your speech clear and fluent."
  },
  {
    "q": "Which behaviour would most damage your Pronunciation score?",
    "options": [
      "Swallowing word endings so key words are unintelligible",
      "Clear articulation of key numbers",
      "Pausing briefly between sentences",
      "Using natural stress and intonation on all the important words"
    ],
    "answer": 0,
    "explain": "Pronunciation is judged on how intelligible your speech is to a listener, so unclear word endings directly reduce the score."
  },
  {
    "q": "Why should you avoid slang in a formal situation?",
    "options": [
      "Slang is not allowed in any Speaking task",
      "Slang makes your pronunciation impossible to score accurately in this task",
      "Formal situations are always silent",
      "It may sound inappropriate for the audience and weaken your response"
    ],
    "answer": 3,
    "explain": "Register should match the audience; slang in a formal context can sound careless or disrespectful and detract from your message."
  },
  {
    "q": "What should you do if the situation gives a budget limit, for example 'under two hundred dollars'?",
    "options": [
      "Ignore the budget to save time",
      "Double the budget so it seems generous",
      "Mention the budget only if you have time at the end",
      "Keep your proposal within the stated budget"
    ],
    "answer": 3,
    "explain": "Stated constraints such as a budget are key details of the task; a proposal that ignores them misinterprets the scenario."
  },
  {
    "q": "Which note best captures the key constraint of a situation?",
    "options": [
      "The weather was nice today",
      "My favourite colour is blue",
      "Deadline: Friday, 5 p.m.",
      "I once visited that building"
    ],
    "answer": 2,
    "explain": "A useful preparation note records the hard constraint, such as a deadline, so your response respects it."
  },
  {
    "q": "How can you make a response sound coherent under time pressure?",
    "options": [
      "Use clear linkers such as 'first', 'because' and 'so'",
      "List random keywords without connecting them or showing how they relate",
      "Speak without any pauses at all",
      "Repeat the prompt after every sentence"
    ],
    "answer": 0,
    "explain": "Linking words show the relationships between ideas, so the listener can follow your reasoning even in a short response."
  },
  {
    "q": "Which is the best way to ask for confirmation at the end of a formal request?",
    "options": [
      "Let me know if this works for you.",
      "Do it.",
      "Whatever.",
      "Reply to me immediately with your final decision on this request"
    ],
    "answer": 0,
    "explain": "A polite confirmation request invites a response and closes the exchange courteously, which suits a formal situation."
  },
  {
    "q": "What should you do if you realise halfway through that you misunderstood the situation?",
    "options": [
      "Panic and stop speaking",
      "Restart the audio recording from the beginning and listen to the prompt again carefully",
      "Ignore the scenario and finish with a generic answer",
      "Briefly adjust your response to address the correct task and keep going"
    ],
    "answer": 3,
    "explain": "A brief, calm adjustment recovers the response and keeps your fluency, whereas stopping or restarting is not possible and loses content."
  },
  {
    "q": "Which kinds of scenarios appear in Respond to a Situation?",
    "options": [
      "Only academic lectures",
      "Only formal debates",
      "Everyday and workplace situations like requests, apologies or invitations",
      "Only read-aloud passages taken from academic textbooks used in university courses"
    ],
    "answer": 2,
    "explain": "The task uses short practical scenarios drawn from everyday, study and workplace contexts."
  },
  {
    "q": "Why should your response avoid long, unrelated background stories?",
    "options": [
      "They automatically change your score to Listening",
      "They make the recording slower",
      "They are impossible to pronounce",
      "They waste the forty seconds and push out relevant content"
    ],
    "answer": 3,
    "explain": "Forty seconds is brief, so digressions crowd out the key information the scenario asks you to convey."
  },
  {
    "q": "What is the role of the preparation phase in RTS?",
    "options": [
      "To write a complete essay-style answer with an introduction and conclusion",
      "To organise key points quickly before speaking",
      "To wait for the next question",
      "To record a practice answer"
    ],
    "answer": 1,
    "explain": "The 10-second preparation period is for planning the goal, constraints and main points, not for writing a full response."
  },
  {
    "q": "If the situation asks you to invite a guest speaker and give two dates, how should you respond?",
    "options": [
      "Give both dates clearly and ask which one suits the guest",
      "Mention only one date and hope it is fine",
      "Talk about the guest's biography and achievements for forty seconds",
      "Say you will send an invitation without any dates"
    ],
    "answer": 0,
    "explain": "Both dates are required details, and politely asking which suits the guest completes the invitation task."
  },
  {
    "q": "Why is finishing a relevant response after about thirty-five seconds better than stopping at ten seconds?",
    "options": [
      "Longer answers always receive full marks regardless of their actual content and fluency",
      "It shows you can develop the situation fully within the time limit",
      "The timer starts only after you speak ten seconds",
      "It prevents the audio from ending early"
    ],
    "answer": 1,
    "explain": "Content rewards full coverage of the scenario, so using most of the 40 seconds to address all key points improves your score."
  }
];

export default questions;
