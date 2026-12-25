const questions = [
  {
    "q": "What share of the Writing score does Write Essay carry?",
    "options": [
      "18%",
      "28%",
      "31%",
      "23%"
    ],
    "answer": 2,
    "explain": "Write Essay is 31% of Writing, the largest single contribution. It also has a 20-minute time limit."
  },
  {
    "q": "Which word count earns full Form marks for Write Essay?",
    "options": [
      "120–199 words",
      "200–300 words",
      "301–380 words",
      "Anything over 200 words"
    ],
    "answer": 1,
    "explain": "200–300 words earns Form 2. 120–199 or 301–380 earns Form 1; under 120 or over 380 earns Form 0."
  },
  {
    "q": "Your essay has 310 words and is well developed. What Form score does it earn?",
    "options": [
      "Form 2, full marks",
      "Form 1",
      "Form 0",
      "Form is not scored on length"
    ],
    "answer": 1,
    "explain": "301–380 words earns Form 1 — partial credit for length. Stay inside 200–300, ideally around 240–280, to keep full Form."
  },
  {
    "q": "Which essay traits are reviewed by a human rather than auto-scored?",
    "options": [
      "Grammar, Vocabulary Range and Spelling",
      "Content, Development/Structure/Coherence and General Linguistic Range",
      "Form and Spelling only",
      "All essay traits are scored entirely by AI, with no human examiner involvement"
    ],
    "answer": 1,
    "explain": "Content, Development/Structure/Coherence and General Linguistic Range receive expert human review. Grammar, Vocabulary Range, Spelling and Form are AI-scored."
  },
  {
    "q": "You have three minutes left and 235 words written. What is the highest-value use of the time?",
    "options": [
      "Add a second conclusion to repeat your main points and reach about 260 words",
      "Proofread for grammar, spelling, agreement and clear paragraphing",
      "Add more advanced vocabulary throughout",
      "Rewrite the introduction from scratch"
    ],
    "answer": 1,
    "explain": "Form and language traits are live marks: a focused check catches agreement, spelling and punctuation slips. Only add words if the argument is missing a conclusion."
  },
  {
    "q": "How much time is allowed for the Write Essay task?",
    "options": [
      "20 minutes",
      "30 minutes",
      "15 minutes",
      "10 minutes"
    ],
    "answer": 0,
    "explain": "Write Essay has a 20-minute timer covering planning, writing and proofreading."
  },
  {
    "q": "How many Write Essay items does a standard PTE Academic test contain?",
    "options": [
      "Two",
      "One",
      "Three",
      "Four"
    ],
    "answer": 1,
    "explain": "There is one Write Essay item per test, worth 31% of the Writing score."
  },
  {
    "q": "Which word count earns Form 0 on Write Essay?",
    "options": [
      "215 words",
      "375 words",
      "119 words",
      "125 words"
    ],
    "answer": 2,
    "explain": "Form 0 applies below 120 words or above 380 words; 120–199 and 301–380 earn Form 1."
  },
  {
    "q": "An essay of exactly 120 words earns which Form score?",
    "options": [
      "Form 2",
      "Form 0",
      "Form is not awarded below 150 words",
      "Form 1"
    ],
    "answer": 3,
    "explain": "The partial Form band begins at 120 words, so exactly 120 words earns Form 1."
  },
  {
    "q": "Which Write Essay traits are scored by AI only?",
    "options": [
      "Form, Grammar, Vocabulary and Spelling",
      "Content and General Linguistic Range",
      "Development, Structure and Coherence and Form",
      "Content, Form and Spelling"
    ],
    "answer": 0,
    "explain": "Form, Grammar, Vocabulary and Spelling are AI-scored; Content, Development/Structure/Coherence and General Linguistic Range also get human expert review."
  },
  {
    "q": "Which Write Essay traits are each scored on a 0–6 scale?",
    "options": [
      "Content, Grammar, Vocabulary and Spelling, which are all scored by AI",
      "Form, Grammar and Spelling",
      "Content, Development/Structure/Coherence and General Linguistic Range",
      "Content, Form and Development/Structure/Coherence, each scored by a human expert"
    ],
    "answer": 2,
    "explain": "Content, Development/Structure/Coherence and General Linguistic Range use 0–6 rubrics; Form, Grammar, Vocabulary and Spelling use 0–2."
  },
  {
    "q": "What is the maximum raw score across all seven Write Essay traits?",
    "options": [
      "18 points",
      "22 points",
      "30 points",
      "26 points"
    ],
    "answer": 3,
    "explain": "Adding the traits gives 6 + 2 + 6 + 2 + 6 + 2 + 2 = 26 raw points."
  },
  {
    "q": "What does the General Linguistic Range trait assess on Write Essay?",
    "options": [
      "Logical paragraphing, cohesion and the overall progression of ideas",
      "Range and flexibility of vocabulary and sentence structures used to convey ideas",
      "Accuracy of spelling, punctuation, grammar and the overall word count in the finished response",
      "Relevance and development of the argument"
    ],
    "answer": 1,
    "explain": "General Linguistic Range (0–6) assesses the variety and precision of vocabulary and grammatical structures, while DSC covers organisation."
  },
  {
    "q": "What does Development, Structure and Coherence assess on Write Essay?",
    "options": [
      "Logical organisation, paragraphing and progression of ideas",
      "Spelling accuracy, grammatical range and the number of errors in the response",
      "The number of examples in the introduction",
      "Word count and formal layout"
    ],
    "answer": 0,
    "explain": "DSC (0–6) evaluates how logically the essay is organised, paragraphed and linked, not word count or spelling."
  },
  {
    "q": "What does a high Content score on Write Essay reward?",
    "options": [
      "Using as many long, sophisticated words as possible throughout the essay",
      "Writing exactly 200 words with no examples",
      "A memorised template that fits any topic",
      "Relevant, well-developed ideas that address all parts of the prompt"
    ],
    "answer": 3,
    "explain": "Content (0–6) rewards relevant ideas that fully address the prompt and are developed with explanation and support."
  },
  {
    "q": "A prompt says 'discuss both views and give your own opinion'. What must the essay do?",
    "options": [
      "Discuss one view only and leave the other unmentioned",
      "Present both views, then state and support your own position",
      "State your opinion first and ignore the opposing view",
      "Compare the views using bullet points only and avoid a prose conclusion"
    ],
    "answer": 1,
    "explain": "Content rewards addressing every part of the prompt, so cover both views and make your own position clear."
  },
  {
    "q": "An essay answers a completely different topic from the one on screen. How is Content scored?",
    "options": [
      "Full Content marks if the writing is fluent",
      "Content 1 because Form and Grammar still count",
      "Content 0",
      "Content is unaffected; only Form drops"
    ],
    "answer": 2,
    "explain": "Content evaluates relevance and development against the set prompt, so an off-topic essay receives Content 0."
  },
  {
    "q": "Which breakdown correctly lists the Writing score's main contributors?",
    "options": [
      "Write Essay 31%, Summarize Written Text 28%, Write from Dictation 23%, Summarize Spoken Text 18%",
      "Write Essay 28%, Summarize Written Text 31%, Write from Dictation 18%, Summarize Spoken Text 23%",
      "Write Essay 31%, Summarize Written Text 23%, Write from Dictation 28%, Summarize Spoken Text 18%",
      "Write Essay 50%, Summarize Written Text 25%, Write from Dictation 15%, Summarize Spoken Text 10%"
    ],
    "answer": 0,
    "explain": "Writing is built from Write Essay (31%), SWT (28%), Write from Dictation (23%) and Summarize Spoken Text (18%)."
  },
  {
    "q": "Which communicative skill does Write Essay contribute to?",
    "options": [
      "Writing and Reading",
      "Writing only",
      "Writing and Listening",
      "Writing, Reading and Listening"
    ],
    "answer": 1,
    "explain": "Write Essay counts toward Writing alone (31%), unlike integrated tasks such as SWT or Write from Dictation."
  },
  {
    "q": "Roughly what share of the overall PTE Academic score does Write Essay represent?",
    "options": [
      "About 31%",
      "About 18%",
      "About 7%",
      "About 2%"
    ],
    "answer": 2,
    "explain": "Write Essay is 31% of Writing and roughly 7% of the overall score."
  },
  {
    "q": "Which time plan best fits the 20-minute Write Essay limit?",
    "options": [
      "Spend 10 minutes planning and 10 minutes writing",
      "Write for 5 minutes and spend the remaining 15 minutes checking your work carefully",
      "Start writing immediately and skip proofreading",
      "Plan for 2–4 minutes, write for 13–15, leave 2–3 to proofread"
    ],
    "answer": 3,
    "explain": "Budgeting planning, writing and proofreading fits a complete, accurate essay into the 20 minutes."
  },
  {
    "q": "What is the best strategy for the introduction of an essay?",
    "options": [
      "Paraphrase the topic, state your position clearly and preview your main reasons",
      "Copy the prompt word for word and stop",
      "Give three detailed examples before stating any personal view and leave the introduction until the end",
      "Apologise for your limited English and promise to try harder"
    ],
    "answer": 0,
    "explain": "An introduction should restate the topic in your own words, state your position and signal the essay's direction."
  },
  {
    "q": "How should a body paragraph be developed?",
    "options": [
      "List as many unrelated ideas as possible",
      "Repeat the thesis in different words several times without giving any examples",
      "Develop one clear idea with explanation and a specific example",
      "Write one very long sentence with no paragraph break"
    ],
    "answer": 2,
    "explain": "Content and DSC reward body paragraphs that develop a single point with clear explanation and supporting examples."
  },
  {
    "q": "What should a conclusion do?",
    "options": [
      "Introduce a brand-new argument",
      "Repeat the introduction verbatim word for word, including the same examples and wording",
      "Leave the question open without stating a view",
      "Summarise the main points and restate your position without new ideas"
    ],
    "answer": 3,
    "explain": "A conclusion reinforces the thesis and main points; new arguments belong in body paragraphs."
  },
  {
    "q": "Which formatting approach is appropriate for Write Essay?",
    "options": [
      "One solid block of text with no breaks between ideas or sections",
      "Clear prose paragraphs separated by a blank line",
      "Bullet points for each argument",
      "A heading before every paragraph"
    ],
    "answer": 1,
    "explain": "DSC rewards clear paragraphing; use ordinary prose paragraphs separated by blank lines, without bullet lists or headings."
  },
  {
    "q": "Which language choice suits the academic tone of Write Essay?",
    "options": [
      "Avoid contractions and slang; use full forms and precise vocabulary",
      "Use as many contractions and informal phrases as possible to reach the word count",
      "Use slang to show a broad linguistic range",
      "Use contractions only in the conclusion"
    ],
    "answer": 0,
    "explain": "Formal academic register favours full forms and precise vocabulary over casual contractions and slang."
  },
  {
    "q": "How should you use the on-screen word counter during Write Essay?",
    "options": [
      "Ignore it because word count is not scored",
      "Aim for about 400 words so that the essay looks substantial and well developed",
      "Check it only after the test ends",
      "Monitor it to finish within 200–300 words and leave time for edits"
    ],
    "answer": 3,
    "explain": "The counter helps you stay inside the 200–300 word Form 2 band; exceeding 300 earns only Form 1."
  },
  {
    "q": "You have 180 words written and four minutes left. What is the best action?",
    "options": [
      "Submit immediately because 180 words is close enough to the minimum required word count for Form 2",
      "Develop an existing body point with a clear explanation or example to reach 200–300 words",
      "Add five new unrelated points in a single sentence",
      "Delete the conclusion to save time"
    ],
    "answer": 1,
    "explain": "At 180 words the essay earns only Form 1; expanding a relevant point with support moves it into the Form 2 range."
  },
  {
    "q": "Your essay has 350 words and three minutes left. What should you do?",
    "options": [
      "Keep adding examples and details to reach 400 words before the timer runs out",
      "Delete the introduction and stop",
      "Trim repetition to move closer to 300 words and proofread",
      "Change nothing, because 350 words is inside Form 2"
    ],
    "answer": 2,
    "explain": "301–380 words earns Form 1, so trimming repetition toward 300 recovers Form 2 while proofreading protects language traits."
  },
  {
    "q": "Which writing style best supports a high General Linguistic Range score?",
    "options": [
      "Varied sentence structures and precise, topic-appropriate vocabulary",
      "Only short simple sentences with basic vocabulary",
      "Very long sentences packed with rare words used loosely and without clear purpose",
      "Repeated template phrases used for every topic"
    ],
    "answer": 0,
    "explain": "GLR rewards flexibility and precision, not sentence length or obscure words used inaccurately."
  },
  {
    "q": "What is the safest approach to spelling in Write Essay?",
    "options": [
      "Mix British and American spellings freely throughout to add variety to the essay",
      "Use one spelling convention consistently and check common errors",
      "Use informal spellings to save typing time",
      "Ignore spelling because it is not a scored trait"
    ],
    "answer": 1,
    "explain": "Spelling is a separately scored 0–2 trait, so consistency and proofreading prevent avoidable loss."
  },
  {
    "q": "Which kind of support is most appropriate in an argumentative essay?",
    "options": [
      "Invented statistics presented as established facts and attributed to unnamed studies",
      "A long list of claims with no explanation",
      "Logical reasoning and clearly framed plausible examples",
      "Personal insults directed at people who disagree"
    ],
    "answer": 2,
    "explain": "Content rewards relevant explanation and plausible examples; fabricated data or unsupported lists weaken the argument."
  },
  {
    "q": "You run out of ideas halfway through a body paragraph. What is the best move?",
    "options": [
      "Repeat the prompt in different words several times to fill the remaining space",
      "Switch to bullet points for the rest of the essay",
      "Stop writing at 150 words and submit",
      "Add a counter-argument or concrete example for a point you already made"
    ],
    "answer": 3,
    "explain": "Adding a counter-argument or example keeps development relevant and helps reach the Form 2 word range."
  },
  {
    "q": "A candidate memorises one essay and submits it regardless of the prompt. What is the main risk?",
    "options": [
      "Content can receive 0 because the essay may not address the set prompt",
      "Form automatically becomes 0 for any memorised essay, regardless of length",
      "Only Spelling is affected",
      "Nothing, because fluent writing always earns Content marks"
    ],
    "answer": 0,
    "explain": "Content is judged against the specific prompt; memorised material that ignores it does not demonstrate relevant development."
  },
  {
    "q": "Where does Write Essay appear in the PTE Academic test?",
    "options": [
      "In Part 2: Reading",
      "In Part 3: Listening",
      "At the end of Part 1: Speaking and Writing",
      "After the optional scheduled break, at the start of the Reading section"
    ],
    "answer": 2,
    "explain": "Write Essay is the final task of Part 1 (Speaking and Writing), immediately before the optional break."
  },
  {
    "q": "An essay is 250 words but written as one continuous block with no paragraph breaks. Which trait is most directly affected?",
    "options": [
      "Spelling only",
      "Form only, because paragraphing belongs to Form",
      "Content only, because no examples are visible",
      "Development, Structure and Coherence"
    ],
    "answer": 3,
    "explain": "DSC assesses logical structure and paragraphing, and 250 words already satisfies the Form 2 length rule."
  },
  {
    "q": "Which trait is most directly weakened if every sentence begins with 'I think' and vocabulary is repetitive?",
    "options": [
      "Form, because repetition reduces the word count",
      "General Linguistic Range",
      "Spelling, because repeated words are easy to misspell",
      "Content only"
    ],
    "answer": 1,
    "explain": "GLR assesses the range and flexibility of vocabulary and sentence structures, so repetitive patterns lower it."
  },
  {
    "q": "How should you respond to instruction words such as 'discuss', 'evaluate' or 'compare' in an essay prompt?",
    "options": [
      "Follow them so the essay addresses the exact task set",
      "Ignore them and write a general essay on the topic using familiar memorised material",
      "Copy them as the title and start writing",
      "Mention them only in the conclusion"
    ],
    "answer": 0,
    "explain": "Instruction words define what Content must cover, such as discussing both views or evaluating a claim."
  },
  {
    "q": "What is the main benefit of a clear thesis statement early in the essay?",
    "options": [
      "It guarantees full Content marks by itself",
      "It replaces the need for body paragraphs",
      "It increases the word count without adding any real content or argument",
      "It signals your position and gives the essay a clear direction"
    ],
    "answer": 3,
    "explain": "A clear thesis guides the structure and helps the reader follow the argument; development still has to follow in the body."
  },
  {
    "q": "Which cohesive device best introduces a counter-argument?",
    "options": [
      "In addition",
      "On the other hand",
      "As a direct result of this",
      "For example"
    ],
    "answer": 1,
    "explain": "'On the other hand' signals contrast or an opposing view; the other phrases show addition, consequence or illustration."
  },
  {
    "q": "Which sentence uses appropriate academic hedging when evidence is limited?",
    "options": [
      "This proves beyond any reasonable doubt that every single student cheats on important exams.",
      "Everyone knows the system is completely useless.",
      "The available evidence suggests that some students may struggle with the new system.",
      "Absolutely nobody supports the policy."
    ],
    "answer": 2,
    "explain": "Academic writing qualifies claims when evidence is limited, using cautious verbs and quantifiers rather than absolutes."
  },
  {
    "q": "What role should examples play in an essay body paragraph?",
    "options": [
      "They should illustrate and support the paragraph's topic sentence",
      "They should be unrelated to the paragraph's point to show the breadth of your knowledge",
      "They should replace the need for explanation",
      "They should appear only in the introduction"
    ],
    "answer": 0,
    "explain": "Specific examples clarify and support the point, strengthening both Content and Development, Structure and Coherence."
  },
  {
    "q": "Which is the strongest thesis statement for an essay on remote work?",
    "options": [
      "Remote work is a topic that many people discuss today.",
      "Remote work is good and bad.",
      "Remote work boosts flexibility, but employers should combine it with regular office days to protect collaboration.",
      "In this essay I will write about remote work and explain why it is an important topic for many people today."
    ],
    "answer": 2,
    "explain": "A strong thesis makes a clear, arguable position and signals the essay's direction; vague statements merely announce the topic."
  },
  {
    "q": "A prompt asks for your opinion, but the essay lists pros and cons without taking a position. What is the effect?",
    "options": [
      "Content is unchanged because both sides of the argument are mentioned clearly",
      "Only Grammar is affected",
      "Form becomes 0",
      "Content suffers because a required part of the prompt is not addressed"
    ],
    "answer": 3,
    "explain": "Content rewards addressing all parts of the prompt; if an opinion is required, failing to state one leaves the task incomplete."
  },
  {
    "q": "Which sentence is punctuated correctly for an academic essay?",
    "options": [
      "The policy failed; however, costs rose.",
      "The policy failed, however, costs rose.",
      "The policy failed however costs rose.",
      "The policy failed, however costs rose."
    ],
    "answer": 0,
    "explain": "A semicolon before 'however' and a comma after it correctly separates two independent clauses."
  },
  {
    "q": "Which sentence is a run-on?",
    "options": [
      "Many commuters support the new rail line, but they worry about the cost.",
      "Although many commuters support the new rail line, they worry about the cost.",
      "Many commuters support the new rail line they worry about the cost.",
      "Many commuters support the new rail line; nevertheless, they worry about the cost."
    ],
    "answer": 2,
    "explain": "Two independent clauses joined with no conjunction or punctuation form a run-on; a comma plus conjunction, semicolon or subordinator fixes it."
  },
  {
    "q": "Which Write Essay trait checks grammatical accuracy and sentence structure?",
    "options": [
      "Content",
      "Development, Structure and Coherence",
      "General Linguistic Range",
      "Grammar"
    ],
    "answer": 3,
    "explain": "Grammar (0–2) judges grammatical accuracy, while General Linguistic Range covers the variety of structures and vocabulary."
  },
  {
    "q": "Which statement about Spelling on Write Essay is correct?",
    "options": [
      "It is a separate trait scored 0–2 by AI.",
      "It is included only within the Form score.",
      "It is scored 0–6 by a human expert.",
      "It is not scored on the essay task."
    ],
    "answer": 0,
    "explain": "Spelling is a separate AI-scored trait on a 0–2 scale, alongside Grammar and Vocabulary."
  },
  {
    "q": "If the AI and human reviewers disagree on an essay's Content score, what happens?",
    "options": [
      "The AI score automatically stands",
      "The essay is voided and scored zero",
      "The higher of the two scores is used as the final Content score",
      "A second human expert adjudicates the disagreement"
    ],
    "answer": 3,
    "explain": "Double marking refers unresolved disagreements on Content to a second human expert for a final decision."
  },
  {
    "q": "Your essay is 305 words with one minute left. What is the best action?",
    "options": [
      "Cut a repetitive sentence to reach 300 or fewer words and keep Form 2",
      "Submit unchanged, because 305 words is close enough for Form 2 in the examiner's view",
      "Add another sentence to make the conclusion stronger",
      "Delete the conclusion instead of trimming repetition"
    ],
    "answer": 0,
    "explain": "At 301 words the essay drops into Form 1, so trimming a few redundant words recovers Form 2."
  }
];

export default questions;
