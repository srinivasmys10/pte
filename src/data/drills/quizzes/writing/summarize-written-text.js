const questions = [
  {
    "q": "What combined share of Writing and Reading does Summarize Written Text carry?",
    "options": [
      "28% of Writing and 23% of Reading",
      "23% of Writing and 28% of Reading",
      "18% of Writing and 23% of Reading",
      "31% of Writing and 9% of Reading"
    ],
    "answer": 0,
    "explain": "SWT contributes 28% of the Writing score and 23% of the Reading score, making it a heavily weighted integrated task."
  },
  {
    "q": "Which Form rule must a Summarize Written Text answer satisfy?",
    "options": [
      "Two sentences totalling 50–70 words, linked with a full stop",
      "One single complete sentence of 5–75 words",
      "One sentence of at least 100 words",
      "A short paragraph of 30–50 words"
    ],
    "answer": 1,
    "explain": "Form 1 requires one single complete sentence of 5–75 words; two sentences, a fragment or an out-of-range response earns Form 0 and no trait points."
  },
  {
    "q": "How long do you have for each Summarize Written Text item?",
    "options": [
      "5 minutes",
      "10 minutes",
      "15 minutes",
      "20 minutes"
    ],
    "answer": 1,
    "explain": "Each SWT item has its own 10-minute timer that covers reading the passage, drafting the sentence and checking it."
  },
  {
    "q": "Your SWT answer has two sentences separated by a full stop. What happens?",
    "options": [
      "Form 0, but other traits are still scored",
      "Form 0 and no other trait is scored",
      "Only the Grammar score is reduced",
      "Nothing — two sentences are allowed if the total is under 75 words"
    ],
    "answer": 1,
    "explain": "One single sentence is a hard Form requirement; a full stop creates two sentences, so Form is 0 and the response earns no trait points."
  },
  {
    "q": "The passage makes two related claims. Which sentence combines them while staying within the one-sentence rule?",
    "options": [
      "The report is important. It says housing is expensive.",
      "Although the report notes rising housing costs, it argues that transport savings offset them for most households.",
      "The report says housing is expensive and also there are many other things about transport and families and budgets that matter.",
      "Firstly the report discusses housing costs, secondly it discusses transport."
    ],
    "answer": 1,
    "explain": "A subordinating structure such as 'Although' packs both claims into one grammatical sentence with clear relationships, which is what SWT compression rewards."
  },
  {
    "q": "On Summarize Written Text, which trait receives human expert review in addition to AI scoring?",
    "options": [
      "Content",
      "Grammar",
      "Form",
      "Vocabulary"
    ],
    "answer": 0,
    "explain": "Since the 2025 scoring update, SWT Content is reviewed by both AI and a human expert, while Grammar, Vocabulary and Form remain AI-scored."
  },
  {
    "q": "What score range is used for Content on Summarize Written Text?",
    "options": [
      "0–2",
      "0–4",
      "0–6",
      "0–1"
    ],
    "answer": 1,
    "explain": "Content on SWT is scored 0–4, Grammar and Vocabulary 0–2 each, and Form 0–1."
  },
  {
    "q": "What is the maximum raw score available across all Summarize Written Text traits?",
    "options": [
      "7 points",
      "8 points",
      "9 points",
      "12 points"
    ],
    "answer": 2,
    "explain": "The four traits add up to 9 raw points: Content 0–4, Form 0–1, Grammar 0–2 and Vocabulary 0–2."
  },
  {
    "q": "How is a Summarize Written Text response written entirely in capital letters treated?",
    "options": [
      "It still earns Form 1 because every word is legible",
      "Only the Vocabulary score is reduced",
      "It is accepted if it stays within 75 words",
      "It earns Form 0 and receives no trait points"
    ],
    "answer": 3,
    "explain": "Writing the summary in capital letters fails the Form descriptor, so Form is 0 and the response scores zero across its traits."
  },
  {
    "q": "Which response breaks the one-sentence rule for Summarize Written Text?",
    "options": [
      "Costs rose sharply. The scheme nevertheless continued.",
      "Although costs rose sharply, the scheme continued.",
      "Costs rose sharply; the scheme nevertheless continued.",
      "While costs rose sharply, the scheme continued and savings grew."
    ],
    "answer": 0,
    "explain": "A full stop creates two separate sentences, whereas a subordinator, conjunction or semicolon can keep the ideas inside one sentence."
  },
  {
    "q": "Which punctuation mark can correctly join two independent clauses into one SWT sentence?",
    "options": [
      "A full stop",
      "A line break",
      "A semicolon",
      "A colon followed by a new paragraph"
    ],
    "answer": 2,
    "explain": "A semicolon links two independent clauses within a single sentence, while a full stop or line break would split the response into two sentences."
  },
  {
    "q": "A candidate writes 76 words in one complete sentence. What is the result?",
    "options": [
      "Form 1, because the response is only one word over the limit",
      "Form is unaffected, but Content is capped at 2",
      "Form 1, provided the sentence is grammatical",
      "Form 0 and the response earns no trait points"
    ],
    "answer": 3,
    "explain": "The valid range is 5–75 words, so 76 words earns Form 0 and no points on any trait."
  },
  {
    "q": "A response is exactly 75 words long and forms one complete sentence. Which outcome applies?",
    "options": [
      "Form 0 because the maximum allowed length is 70 words for this task",
      "Form 1 if content, grammar and vocabulary are sound",
      "Half Form credit because it sits on the upper limit",
      "Form 0 because 75 words is too close to the cap"
    ],
    "answer": 1,
    "explain": "The 75-word upper limit is inclusive, so a grammatical single sentence of exactly 75 words can earn Form 1."
  },
  {
    "q": "What is the minimum number of words for a valid Summarize Written Text response?",
    "options": [
      "5 words",
      "10 words",
      "20 words",
      "1 word"
    ],
    "answer": 0,
    "explain": "A summary with fewer than 5 words receives Form 0 and no trait points, just like one over 75 words."
  },
  {
    "q": "In the exam, roughly how long is the reading passage for Summarize Written Text?",
    "options": [
      "About 50 words",
      "About 100 words",
      "About 500 words, roughly matching a full essay prompt",
      "About 200–300 words"
    ],
    "answer": 3,
    "explain": "SWT passages are typically 200–300 words long and must be condensed into one sentence within 10 minutes."
  },
  {
    "q": "How many Summarize Written Text items does a standard PTE Academic test contain?",
    "options": [
      "One",
      "Two",
      "Three",
      "Five"
    ],
    "answer": 1,
    "explain": "The current test format includes two SWT items in Part 1, each with a 10-minute timer."
  },
  {
    "q": "Which communicative skill scores does Summarize Written Text contribute to?",
    "options": [
      "Writing only",
      "Listening and Writing",
      "Reading and Writing",
      "Reading, Writing and Speaking"
    ],
    "answer": 2,
    "explain": "SWT is an integrated task that feeds both Reading (23%) and Writing (28%) and does not count toward Listening or Speaking."
  },
  {
    "q": "What share of the Reading score does Summarize Written Text contribute?",
    "options": [
      "23%",
      "28%",
      "31%",
      "18%"
    ],
    "answer": 0,
    "explain": "SWT carries 23% of Reading as well as 28% of Writing, making it the second-largest Reading contributor."
  },
  {
    "q": "Which statement correctly describes Summarize Written Text's weight in the Writing score?",
    "options": [
      "It is the largest Writing contributor at 31%",
      "It contributes 28% of Writing, second only to Write Essay's 31%",
      "It contributes 23% of Writing, behind Write Essay and Write from Dictation",
      "It contributes 18% of Writing, level with Summarize Spoken Text"
    ],
    "answer": 1,
    "explain": "SWT accounts for 28% of Writing; Write Essay is the largest at 31%, while Write from Dictation (23%) and Summarize Spoken Text (18%) are smaller."
  },
  {
    "q": "Roughly what share of the overall PTE Academic score does Summarize Written Text represent?",
    "options": [
      "About 28%",
      "About 15%",
      "About 7%",
      "About 2%"
    ],
    "answer": 2,
    "explain": "SWT contributes roughly 7% of the overall score, drawn from its 28% Writing and 23% Reading weightings."
  },
  {
    "q": "What is the best use of the first two or three minutes of a Summarize Written Text item?",
    "options": [
      "Start typing immediately so the answer is finished well before the timer ends",
      "Copy the first sentence of the passage as the summary",
      "Plan a five-paragraph response and draft a title",
      "Read the passage and identify the central claim and key supports"
    ],
    "answer": 3,
    "explain": "Reading and mapping the main ideas first produces a focused one-sentence summary and stops minor details crowding out the core message."
  },
  {
    "q": "Which approach best earns Content marks on Summarize Written Text?",
    "options": [
      "Paraphrasing the main ideas and removing extraneous detail",
      "Copying the topic sentence word for word",
      "Listing every example and statistic from the passage in a single sentence",
      "Adding a personal opinion at the end"
    ],
    "answer": 0,
    "explain": "Content rewards accurate synthesis of all main ideas in your own words, with minor examples and personal opinions left out."
  },
  {
    "q": "Why should you avoid adding your own opinion to a Summarize Written Text response?",
    "options": [
      "Opinions automatically turn the response into two separate sentences, which fails Form",
      "Opinions are only allowed in the final five words",
      "Personal views do not earn Content credit because SWT requires a faithful summary",
      "Opinions always break the 75-word limit"
    ],
    "answer": 2,
    "explain": "SWT assesses accurate summarising, not argument; personal evaluation can reduce Content because it is not part of the source's message."
  },
  {
    "q": "A candidate submits a familiar memorised template that barely mentions the passage. How is Content scored?",
    "options": [
      "Full marks because the template is grammatically flawless and well organised",
      "Content 2 because templates are accepted if under 75 words",
      "Content is unaffected as long as Form is 1",
      "Content 0 because the response does not demonstrate comprehension"
    ],
    "answer": 3,
    "explain": "Content 0 applies to responses that are too limited or irrelevant, including those dominated by pre-prepared or memorised material."
  },
  {
    "q": "Which detail should usually be left out of a Summarize Written Text answer?",
    "options": [
      "The passage's central claim, which is the most important idea in the text",
      "An isolated date or figure from a minor example",
      "A key cause behind the main development",
      "The passage's main conclusion"
    ],
    "answer": 1,
    "explain": "Content rewards synthesis of main ideas and removal of extraneous detail, so isolated supporting facts should be omitted."
  },
  {
    "q": "You meet an unfamiliar word while reading the SWT passage. What is the best strategy?",
    "options": [
      "Infer its meaning from context and keep following the main argument",
      "Stop reading and search the on-screen menus for a dictionary tool to look it up",
      "Include the unknown word unchanged in your summary",
      "Skip the rest of that paragraph entirely"
    ],
    "answer": 0,
    "explain": "There is no dictionary during the timed item, so context clues are the practical way to keep pace and follow the main argument."
  },
  {
    "q": "Which response structure is valid for Summarize Written Text?",
    "options": [
      "A bulleted list of three main points",
      "A short heading followed by one sentence",
      "Two short sentences separated by a line break instead of a full stop",
      "One complete sentence with a main clause and a subordinate clause"
    ],
    "answer": 3,
    "explain": "The response must be one complete sentence; bullets, headings and line breaks that split sentences breach the Form rule."
  },
  {
    "q": "Why is a compound-complex sentence useful in Summarize Written Text?",
    "options": [
      "It automatically increases the word count to the recommended target range",
      "It links several ideas while remaining one grammatical sentence",
      "It guarantees full Content marks regardless of accuracy",
      "It removes the need to paraphrase the source"
    ],
    "answer": 1,
    "explain": "Conjunctions and subordinate clauses let you combine several main points inside the single-sentence requirement."
  },
  {
    "q": "Which connective best signals a contrast between two main claims in one SWT sentence?",
    "options": [
      "Because",
      "For example",
      "Although",
      "In addition"
    ],
    "answer": 2,
    "explain": "'Although' introduces a concession or contrast within one sentence, while 'because' shows cause, 'for example' illustrates and 'in addition' adds."
  },
  {
    "q": "Which sentence is a fragment and therefore fails the SWT Form rule?",
    "options": [
      "Although the report notes that urban parks improve public health.",
      "The report argues that urban parks improve public health.",
      "Urban parks improve public health, and they also reduce summer heat.",
      "The report found that urban parks improve health while lowering city temperatures."
    ],
    "answer": 0,
    "explain": "A clause beginning with 'Although' has no main clause, so it is a fragment rather than a complete sentence."
  },
  {
    "q": "Which option contains a comma splice?",
    "options": [
      "The policy reduced emissions, yet industrial output still rose.",
      "The policy reduced emissions, industrial output still rose.",
      "The policy reduced emissions; however, industrial output still rose.",
      "Although the policy reduced emissions, industrial output still rose."
    ],
    "answer": 1,
    "explain": "A comma splice joins two independent clauses with only a comma; use a conjunction, semicolon or subordinator instead."
  },
  {
    "q": "Which condition does NOT cause a Form 0 on Summarize Written Text?",
    "options": [
      "The response is only four words long and therefore too short to assess",
      "The response is written in two sentences",
      "The response joins two clauses with a correct semicolon",
      "The response is written entirely in capital letters"
    ],
    "answer": 2,
    "explain": "A correctly used semicolon keeps the response as one sentence; the other options all fail the Form descriptor."
  },
  {
    "q": "When does the 10-minute Summarize Written Text timer begin?",
    "options": [
      "After you finish reading the passage",
      "Only when you type the first word",
      "After both SWT passages have been displayed together on a split screen",
      "As soon as the item appears, covering reading and writing"
    ],
    "answer": 3,
    "explain": "The single 10-minute timer covers reading the passage, planning, typing and checking, so reading time must be budgeted."
  },
  {
    "q": "How can you check your word count during a Summarize Written Text item?",
    "options": [
      "Use the Total Word Count counter below the response box",
      "Press a help button to display a pop-up word count for the response",
      "Word count is only shown after the timer ends",
      "SWT does not display a word counter"
    ],
    "answer": 0,
    "explain": "The response area shows a live Total Word Count counter, helping you stay within the 5–75 word range."
  },
  {
    "q": "Which editing tools are available in the SWT response box?",
    "options": [
      "No editing tools; all text must be retyped",
      "Spellcheck only, with no clipboard functions",
      "On-screen cut, copy and paste buttons",
      "A grammar checker and synonym suggestions"
    ],
    "answer": 2,
    "explain": "On-screen cut, copy and paste buttons are provided, though copying long passages verbatim is poor paraphrasing."
  },
  {
    "q": "Which trait is NOT separately scored on Summarize Written Text?",
    "options": [
      "Content",
      "Form",
      "Vocabulary",
      "Spelling"
    ],
    "answer": 3,
    "explain": "SWT's scored traits are Content, Form, Grammar and Vocabulary; there is no separate Spelling trait on this task."
  },
  {
    "q": "Which pair of SWT traits is each scored on a 0–2 scale?",
    "options": [
      "Content and Form",
      "Grammar and Vocabulary",
      "Form and Grammar",
      "Content and Vocabulary, which both use wider scales"
    ],
    "answer": 1,
    "explain": "Grammar and Vocabulary are each scored 0–2, while Content uses 0–4 and Form uses 0–1."
  },
  {
    "q": "If the AI and human reviewer disagree on an SWT Content score, what happens?",
    "options": [
      "A second human expert resolves the disagreement",
      "The higher of the two scores is automatically used",
      "The response is discarded and scored zero",
      "The AI score always stands"
    ],
    "answer": 0,
    "explain": "Under double marking, unresolved disagreements on Content are referred to a second human expert for adjudication."
  },
  {
    "q": "Which sentence best paraphrases: 'Because funding was delayed, the council postponed the bridge repair'?",
    "options": [
      "The council cancelled the bridge repair after funding arrived early.",
      "The council repaired the bridge once funding was delayed.",
      "The bridge repair was delayed for reasons the council refused to give.",
      "Funding delays led the council to put off fixing the bridge."
    ],
    "answer": 3,
    "explain": "The correct option preserves both the cause (delayed funding) and the action (postponed repair) in fresh wording."
  },
  {
    "q": "A passage argues that city trees significantly cool streets but are expensive to maintain. Which sentence best summarises both main points?",
    "options": [
      "City trees cool streets, so their maintenance costs are always worthwhile.",
      "Although urban trees help cool cities, maintaining them is costly.",
      "Cities spend heavily on planting trees mainly for ornamental reasons.",
      "Trees are expensive to maintain because they grow very slowly."
    ],
    "answer": 1,
    "explain": "The correct option captures both the cooling benefit and the maintenance cost without adding opinion or unsupported detail."
  },
  {
    "q": "Which response would most likely lose Content marks despite being grammatically correct?",
    "options": [
      "A sentence that reports the central claim and two key supports in your own words",
      "A sentence that accurately paraphrases the passage's conclusion using new wording",
      "A sentence that adds 'and I believe this policy is the best ever' to a summary",
      "A sentence that clearly identifies the main problem and the proposed solution"
    ],
    "answer": 2,
    "explain": "Personal evaluation is not part of a faithful summary and can reduce Content credit even when the grammar is flawless."
  },
  {
    "q": "How much detail should a Summarize Written Text answer include?",
    "options": [
      "The central claim and key supporting ideas",
      "Every example and statistic from the passage",
      "Only the first paragraph's main point",
      "At least five separate points from across the passage"
    ],
    "answer": 0,
    "explain": "Content rewards comprehensive coverage of the main ideas, not exhaustive detail; minor examples and figures should be removed."
  },
  {
    "q": "Why do many high-scoring SWT answers fall around 35–55 words?",
    "options": [
      "The exam automatically rejects any answer that falls below 50 words in length",
      "Form 1 requires at least 50 words",
      "It balances covering main ideas with grammar control and the 75-word cap",
      "Extra words automatically increase Content"
    ],
    "answer": 2,
    "explain": "The valid range is 5–75 words; a middle length usually captures key ideas without risking grammar errors or exceeding the cap."
  },
  {
    "q": "What is the most important final check before submitting a Summarize Written Text response?",
    "options": [
      "That at least ten advanced academic words have been included in the sentence",
      "That your personal opinion is stated clearly",
      "That the passage title is repeated at the start",
      "That it is one sentence, 5–75 words, with no stray full stop"
    ],
    "answer": 3,
    "explain": "A final Form check prevents avoidable zero scores, since sentence count and word count are hard pass-or-fail conditions."
  },
  {
    "q": "Which feature best demonstrates effective paraphrasing in Summarize Written Text?",
    "options": [
      "Using synonyms and a new sentence structure while preserving the meaning",
      "Repeating the opening sentence of the passage with only one word changed",
      "Listing keywords from the passage separated by commas instead of full clauses",
      "Rewriting the passage in informal conversational language as if explaining it to a friend"
    ],
    "answer": 0,
    "explain": "Paraphrasing restates the source's meaning in your own words and structure; keyword lists and informal rewrites do not summarise effectively."
  },
  {
    "q": "Which opening is most appropriate for an SWT summary sentence?",
    "options": [
      "In my opinion, the author is wrong to claim...",
      "I will summarise the three main points as follows...",
      "The article argues that...",
      "Once upon a time, a study found that..."
    ],
    "answer": 2,
    "explain": "A neutral reporting frame such as 'The article argues that' focuses on the source's claim without adding opinion or meta-commentary."
  },
  {
    "q": "What happens if the timer reaches zero before you finish a Summarize Written Text item?",
    "options": [
      "You receive a two-minute grace period to finish typing",
      "Your response is deleted and scored zero",
      "The next task is cancelled to give you more time",
      "The response is submitted automatically as it stands"
    ],
    "answer": 3,
    "explain": "Each SWT item has a fixed 10-minute timer; when it expires the current response is submitted, so finish with time to check."
  },
  {
    "q": "What is the primary purpose of the Summarize Written Text task?",
    "options": [
      "To test comprehension and concise paraphrasing of a written passage",
      "To test the ability to build a persuasive, well-structured five-paragraph argument",
      "To test accurate transcription of spoken English",
      "To test knowledge of advanced academic vocabulary only"
    ],
    "answer": 0,
    "explain": "SWT assesses whether you can understand a passage and express its main ideas accurately and concisely in one sentence."
  },
  {
    "q": "Which SWT trait evaluates whether word choice is accurate and appropriate?",
    "options": [
      "Content, which checks the accuracy of the main ideas",
      "Grammar",
      "Vocabulary",
      "Form"
    ],
    "answer": 2,
    "explain": "Vocabulary (0–2) judges accurate, appropriate word choice, while Grammar judges sentence structure and Form checks the one-sentence rule."
  },
  {
    "q": "What does the Form trait directly check on Summarize Written Text?",
    "options": [
      "Whether the main ideas are accurate, complete and well paraphrased",
      "Whether vocabulary is varied, precise and appropriate to the passage",
      "Whether grammar is free of errors",
      "Whether it is one complete sentence of 5–75 words"
    ],
    "answer": 3,
    "explain": "Form checks sentence completeness and length; Content, Vocabulary and Grammar are assessed separately."
  }
];

export default questions;
