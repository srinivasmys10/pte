const questions = [
  {
    "q": "Why does Summarize Written Text matter to your Reading score?",
    "options": [
      "It only affects Reading if you finish early",
      "It replaces Highlight Incorrect Words",
      "It is a Writing task weighted at 23% of Reading",
      "It is scored only for grammar, not Reading"
    ],
    "answer": 2,
    "explain": "SWT is completed in Writing Part 1, but its result is integrated into Reading (23%) as well as Writing, making it a major Reading lever."
  },
  {
    "q": "Which form rule governs the Reading score you get from SWT?",
    "options": [
      "One paragraph of 50–70 words",
      "Two complete sentences of 25 words each",
      "A bullet list of up to five points",
      "One complete sentence of 5–75 words"
    ],
    "answer": 3,
    "explain": "SWT must be one single complete sentence of 5–75 words. If Form is 0, the other traits are not scored, including the Reading contribution."
  },
  {
    "q": "What is the best strategy for capturing the passage's central meaning in one sentence?",
    "options": [
      "Identify the main claim and its key qualification, then combine them with a subordinator such as 'although'",
      "Copy the first and last sentences joined by 'and'",
      "List every example in a comma-separated sentence",
      "Write your own opinion about the topic in one sentence"
    ],
    "answer": 0,
    "explain": "Find the main claim and its most important qualification or contrast, then combine them in one grammatical sentence that covers the whole passage."
  },
  {
    "q": "Which answer would be penalised for copying?",
    "options": [
      "A paraphrased one-sentence summary of the passage's main claim in your own words",
      "A sentence that names the topic in your own words",
      "A sentence built by copying whole sentences from the passage",
      "A sentence that links two claims with 'because'"
    ],
    "answer": 2,
    "explain": "Copying long strings from the source does not demonstrate comprehension and hurts the Content and Vocabulary criteria. Paraphrase the main claim in your own words."
  },
  {
    "q": "You have four minutes left on an SWT item. What is the best use of the time?",
    "options": [
      "Start writing a second paragraph",
      "Check that it is one sentence, within 5–75 words and grammatically complete",
      "Copy extra details from the passage into the sentence",
      "Replace the sentence with a shorter version without checking its grammar or word count"
    ],
    "answer": 1,
    "explain": "Proofread for sentence form, word count and grammar. One clean sentence with the main claim beats a longer sentence with two errors or an accidental full stop."
  },
  {
    "q": "A response to SWT is exactly 76 words and forms one complete sentence. What Form score does it receive?",
    "options": [
      "1, because it is one sentence",
      "0, because it exceeds the 75-word maximum",
      "1, because the limit is 80 words",
      "0.5, because the excess is minor and only a single word"
    ],
    "answer": 1,
    "explain": "Form requires one sentence of 5–75 words; at 76 words the response falls outside the limit and Form is scored 0."
  },
  {
    "q": "A response is one grammatical sentence of 4 words that captures the topic. What happens to Form?",
    "options": [
      "Form is 1 because it is a complete sentence",
      "Form is 1 if the content is accurate",
      "Form receives 0.5 because it is close to the lower limit",
      "Form is 0 because it is below the 5-word minimum"
    ],
    "answer": 3,
    "explain": "The lower limit is 5 words; a 4-word sentence is outside the permitted range, so Form is scored 0."
  },
  {
    "q": "You write two separate sentences about the passage, each accurate, totalling 40 words. What is the result?",
    "options": [
      "Content is 2 but Form is 0, so the item scores 0 overall",
      "Form is 1 because the total is within 75 words",
      "Grammar is 2 because both sentences are correct",
      "Content is 1 because two sentences cover more detail"
    ],
    "answer": 0,
    "explain": "Form requires exactly one sentence; two sentences make Form 0, and when Form is 0 the other traits are not scored."
  },
  {
    "q": "Which response would receive Form 1?",
    "options": [
      "A list of four bullet points summarising the main claims",
      "A single sentence of 80 words",
      "A single complete sentence of 6–70 words",
      "A short paragraph of three sentences"
    ],
    "answer": 2,
    "explain": "Only one complete sentence whose length sits within 5–75 words satisfies the Form rule and allows the other traits to be scored."
  },
  {
    "q": "Why should you avoid writing bullet points or numbered notes in SWT?",
    "options": [
      "They are counted as extra words only",
      "They automatically count as copying from the passage and lower your score",
      "They are allowed only in the essay",
      "They break the one-sentence form and can make the score zero"
    ],
    "answer": 3,
    "explain": "Bullet points and notes are not one complete sentence, so Form becomes 0 and the whole item, including its Reading contribution, scores 0."
  },
  {
    "q": "A candidate joins two independent clauses with only a comma, producing one long sentence without a full stop. What is the main risk?",
    "options": [
      "Form is automatically 0 because a comma cannot appear in the answer",
      "The answer becomes two sentences and loses all marks",
      "The comma splice is a grammar error even in one sentence",
      "Content is 0 because the passage is misquoted"
    ],
    "answer": 2,
    "explain": "A comma splice is a grammatical error; it may still count as one sentence for Form, but Grammar and clarity suffer."
  },
  {
    "q": "Which answer is a sentence fragment and would lower the Grammar score?",
    "options": [
      "Because transport costs rose sharply.",
      "Transport costs rose sharply last year.",
      "Although transport costs rose, demand remained steady.",
      "Transport costs rose sharply, so demand fell."
    ],
    "answer": 0,
    "explain": "A fragment lacks an independent clause; 'Because transport costs rose sharply.' cannot stand alone as a complete sentence."
  },
  {
    "q": "What is the score effect of an answer that is one sentence and within the word limit but contains several serious grammar errors?",
    "options": [
      "Form is 0 and nothing else is scored",
      "The item is still awarded full Content and Vocabulary because form is met",
      "Only the Reading contribution is removed",
      "Form can still earn 1, but Grammar is likely to score 0"
    ],
    "answer": 3,
    "explain": "Form checks sentence count and length, not accuracy; serious grammar errors can still earn Form 1 while Grammar scores 0."
  },
  {
    "q": "Which response best demonstrates a top-band Content score for SWT?",
    "options": [
      "A list of three examples copied from the middle of the passage to show coverage",
      "A one-sentence summary stating the main claim and its key qualification",
      "A one-sentence personal opinion about the passage's topic",
      "A one-sentence summary of a single minor detail"
    ],
    "answer": 1,
    "explain": "Content rewards an accurate, complete gist of the passage, not isolated details, examples or personal reactions."
  },
  {
    "q": "An SWT answer is grammatically perfect but discusses an unrelated topic. What is the likely result?",
    "options": [
      "Form 1 and Content 0, so the item scores 0",
      "Content 1 because the writing is clear",
      "Vocabulary 2 because the sentence is correct",
      "Grammar 2 and Content 2 because form is met"
    ],
    "answer": 0,
    "explain": "Content scores 0 when the response is irrelevant to the passage; with Content 0 the answer cannot earn credit overall."
  },
  {
    "q": "How should you handle examples and statistics in the passage when writing an SWT summary?",
    "options": [
      "Include all of them to show full coverage",
      "List them in brackets after the main sentence",
      "Omit most examples and data and keep the main claim and key support",
      "Copy them exactly to avoid paraphrasing errors and preserve accuracy"
    ],
    "answer": 2,
    "explain": "Examples and figures support the main idea but are too detailed for a 5–75 word gist; select the central claim and strongest support."
  },
  {
    "q": "Why is copying long phrases from the passage a poor SWT strategy?",
    "options": [
      "The software rejects any word taken from the passage",
      "Copied text is counted twice toward the word limit",
      "It automatically turns the answer into two sentences",
      "It shows little comprehension and lowers Vocabulary and Content quality"
    ],
    "answer": 3,
    "explain": "Long copied strings do not demonstrate understanding and weaken the Vocabulary and Content impression; paraphrase in your own words."
  },
  {
    "q": "You cannot decide which of two supporting points to include in your SWT sentence. What is the best choice?",
    "options": [
      "Include the one that directly supports the main claim",
      "Include the one that contains the most numbers and statistics",
      "Include the one from the final sentence",
      "Include both as separate sentences"
    ],
    "answer": 0,
    "explain": "Select the detail that best supports the central claim; a second sentence would also break Form."
  },
  {
    "q": "Which opening is the most efficient use of words in a one-sentence SWT answer?",
    "options": [
      "In this passage, the writer talks about how...",
      "Rapid urban growth is straining public transport",
      "The article says that many people believe...",
      "This summary will explain the main points of the text about..."
    ],
    "answer": 1,
    "explain": "Go straight to the substantive claim; filler openings such as 'In this passage' waste part of the 75-word limit."
  },
  {
    "q": "What is the best way to include a contrast from the passage in one SWT sentence?",
    "options": [
      "Use two sentences, one for each side",
      "Start the second sentence with 'However'",
      "Use a subordinator such as 'although' or 'while' inside the single sentence",
      "Use a semicolon followed by a full stop to separate the sides"
    ],
    "answer": 2,
    "explain": "Subordination keeps the contrast inside one grammatical sentence, satisfying Form while capturing the qualification."
  },
  {
    "q": "An answer of exactly 75 words is otherwise well written. What is its Form score?",
    "options": [
      "0, because it has reached the upper limit of the word range",
      "0.5, because it is at the boundary",
      "1 only if the last word is removed",
      "1, because 75 words is within the 5–75 range"
    ],
    "answer": 3,
    "explain": "The range is inclusive: 5 and 75 words are both acceptable, so 75 words earns Form 1."
  },
  {
    "q": "How many sentences may a valid SWT response contain?",
    "options": [
      "One",
      "Two",
      "Three",
      "As many as needed within 75 words"
    ],
    "answer": 0,
    "explain": "SWT requires exactly one complete sentence; extra full stops make Form 0."
  },
  {
    "q": "Which is true about the lower word limit for SWT?",
    "options": [
      "There is no lower limit as long as the sentence is complete",
      "Four words are accepted if the main idea is clear",
      "The minimum is five words",
      "The minimum is ten words"
    ],
    "answer": 2,
    "explain": "SWT responses must contain at least 5 words and at most 75 words; a 4-word sentence fails Form."
  },
  {
    "q": "If Form is scored 0 on an SWT item, what happens to Content, Grammar and Vocabulary?",
    "options": [
      "They are scored normally and added to your Reading and Writing scores",
      "Only Content is scored",
      "Only Grammar is scored as compensation",
      "They are not scored and the item receives no credit"
    ],
    "answer": 3,
    "explain": "Form is a gatekeeper: when Form is 0, the other traits are not scored, so the item gives no Writing or Reading credit."
  },
  {
    "q": "Which set of criteria is used to score SWT?",
    "options": [
      "Content, Form, Spelling and Pronunciation",
      "Content, Form, Grammar and Vocabulary",
      "Task fulfilment, Coherence and Fluency",
      "Content, Style and Word Count only"
    ],
    "answer": 1,
    "explain": "SWT is marked on Content, Form, Grammar and Vocabulary, with Form acting as a gatekeeper for the other traits."
  },
  {
    "q": "What is the maximum raw score for a single SWT item?",
    "options": [
      "5 points",
      "6 points",
      "7 points",
      "10 points"
    ],
    "answer": 2,
    "explain": "Content (2), Form (1), Grammar (2) and Vocabulary (2) give a maximum of 7 points for one SWT item."
  },
  {
    "q": "Which feature is most likely to earn full Grammar marks in SWT?",
    "options": [
      "A short simple sentence with no errors",
      "A long sentence with several comma splices",
      "A fragment linked to the main sentence by a dash",
      "A well-controlled sentence using subordination or coordination accurately"
    ],
    "answer": 3,
    "explain": "Top Grammar marks reward accurate, varied sentence structure; errors and fragments lower the score."
  },
  {
    "q": "Which response is most likely to earn Vocabulary 2 in SWT?",
    "options": [
      "Precise academic wording that paraphrases the key ideas",
      "Basic words copied directly from the first sentence of the passage",
      "Informal slang and contractions",
      "A list of technical terms from outside the passage"
    ],
    "answer": 0,
    "explain": "Vocabulary rewards appropriate, varied academic paraphrasing that conveys the passage's meaning."
  },
  {
    "q": "Why should you avoid adding your own opinion to an SWT answer?",
    "options": [
      "Opinions are allowed only in the last ten words",
      "The summary must reflect the passage; opinion can lower Content",
      "Opinion words are always counted as two words",
      "Adding an opinion automatically makes Form 0"
    ],
    "answer": 1,
    "explain": "SWT tests comprehension of the source; personal evaluation is irrelevant and can harm Content."
  },
  {
    "q": "A passage outlines a problem, two proposed solutions and the author's preference. What should the summary prioritise?",
    "options": [
      "Both proposed solutions in equal detail",
      "Only the problem statement",
      "The author's main claim and preference with the key reason",
      "Every statistic and example in the passage, presented in the order given"
    ],
    "answer": 2,
    "explain": "Capture the central claim and its main justification rather than enumerating every detail."
  },
  {
    "q": "How should an SWT answer handle a passage that presents a claim and then a concession?",
    "options": [
      "Summarise only the claim and ignore the concession completely",
      "Summarise only the concession",
      "Write two sentences, one for each",
      "Summarise both the claim and the concession in one sentence"
    ],
    "answer": 3,
    "explain": "A complete gist includes the main claim and its important qualification in one sentence."
  },
  {
    "q": "Which practice best protects your SWT score when you are running short of time?",
    "options": [
      "Draft one concise sentence and proofread it briefly",
      "Write a quick two-sentence answer to save planning time",
      "Skip the item and rely on other Reading questions",
      "Copy the first sentence of the passage exactly"
    ],
    "answer": 0,
    "explain": "A short, accurate one-sentence summary takes little time and preserves both the Writing and Reading credit."
  },
  {
    "q": "What is the recommended time limit for each SWT item?",
    "options": [
      "5 minutes",
      "10 minutes",
      "20 minutes",
      "30 seconds"
    ],
    "answer": 1,
    "explain": "Each SWT item is timed at 10 minutes, which should cover reading, drafting and proofreading."
  },
  {
    "q": "Why does leaving an SWT item completely blank hurt more than leaving a Reorder Paragraph item blank?",
    "options": [
      "Because SWT carries more raw points than any other task in the Reading section",
      "Because blank SWT answers are penalised twice",
      "Because SWT counts for both Writing and Reading; Reorder counts only for Reading",
      "Because SWT cannot be skipped"
    ],
    "answer": 2,
    "explain": "SWT feeds both Writing and Reading scores, whereas Reorder Paragraphs contributes to Reading only."
  },
  {
    "q": "Which strategy helps you finish an SWT response cleanly within 10 minutes?",
    "options": [
      "Memorise the first sentence and copy it",
      "Write down every paragraph's topic in separate sentences",
      "Spend eight minutes reading and one minute writing",
      "Read the passage closely, choose the main claim, draft one sentence and check the word count"
    ],
    "answer": 3,
    "explain": "Use the early minutes to identify the main idea, then draft and check one sentence within the limit."
  },
  {
    "q": "A candidate writes a 25-word summary that captures the main idea accurately and uses clean grammar. What is the likely outcome?",
    "options": [
      "Form 1 with potentially high Content, Grammar and Vocabulary",
      "Form 0 because it is too short",
      "Content 0 because it omits the examples and statistics from the passage",
      "Vocabulary 0 because it is concise"
    ],
    "answer": 0,
    "explain": "25 words is inside 5–75, so Form can earn 1; conciseness does not prevent high scores on the other traits."
  },
  {
    "q": "What happens if you accidentally include two full stops in your SWT sentence?",
    "options": [
      "The second sentence is deleted automatically",
      "Form becomes 0 because the response is treated as two sentences",
      "Only the second sentence is scored",
      "Form stays 1 because the answer is still short"
    ],
    "answer": 1,
    "explain": "Two full stops normally create two sentences, so the response fails the one-sentence Form rule and scores 0 overall."
  },
  {
    "q": "Which approach best paraphrases a passage's key sentence for SWT?",
    "options": [
      "Replace a few words with synonyms while keeping the same structure",
      "Rewrite the idea in your own words while preserving its precise meaning",
      "Copy the sentence and add an example",
      "Translate the sentence into simpler words that change the meaning"
    ],
    "answer": 1,
    "explain": "Good paraphrasing changes wording and structure while keeping the original meaning accurate."
  },
  {
    "q": "Why should an SWT answer not be a single word or short phrase naming the topic?",
    "options": [
      "Topic labels are too difficult to score",
      "They are automatically flagged as plagiarism",
      "Topic labels fail both the 5-word minimum and the need to state the idea in a complete sentence",
      "They count as two sentences"
    ],
    "answer": 2,
    "explain": "A valid summary must be a complete sentence of at least five words that conveys the main claim, not just a label."
  },
  {
    "q": "A passage uses 'however' to qualify its main claim. How should this affect your summary?",
    "options": [
      "Include the qualification within the same sentence",
      "Ignore the qualification and state only the first claim",
      "Add 'however' as a separate sentence",
      "Summarise only the examples after 'however'"
    ],
    "answer": 0,
    "explain": "The concession or qualification is part of the central meaning and should be folded into the single summary sentence."
  },
  {
    "q": "Which is the best proofreading check for SWT just before submitting?",
    "options": [
      "Add more synonyms for variety",
      "Check that every example from the passage is included",
      "Replace the main claim with a stronger personal opinion",
      "Confirm there is one sentence, 5–75 words, and a clear main verb"
    ],
    "answer": 3,
    "explain": "Final checking should focus on Form and sentence completeness so all other traits can be scored."
  },
  {
    "q": "Why is Summarize Written Text described as an integrated-skill task?",
    "options": [
      "Because it is scored by two examiners",
      "Because it requires reading comprehension and written production",
      "Because it mixes speaking and writing",
      "Because it is taken in both Part 1 and Part 2"
    ],
    "answer": 1,
    "explain": "Candidates must read and comprehend a passage and then produce a concise written summary, so the score integrates reading and writing."
  },
  {
    "q": "An SWT response is well written but discusses an unrelated detail instead of the passage's main idea. What is the most likely Content score?",
    "options": [
      "2 for accurate grammar",
      "1 for mentioning a detail that appears somewhere in the passage",
      "0 because it does not convey the passage's main idea",
      "0.5 for partial relevance"
    ],
    "answer": 2,
    "explain": "Content depends on whether the response captures the passage's main idea; unrelated or off-topic detail scores 0."
  },
  {
    "q": "Which habit is most likely to push an SWT answer over the 75-word limit?",
    "options": [
      "Listing several examples and data in the same sentence",
      "Compressing the main claim into a subordinate clause",
      "Paraphrasing the central claim in precise words",
      "Combining the claim and concession with 'although'"
    ],
    "answer": 0,
    "explain": "Packing examples and statistics into the sentence adds length without improving the gist; cut detail to stay within 75 words."
  },
  {
    "q": "You have written 60 words capturing only the first half of the passage. What is the best next step?",
    "options": [
      "Submit as is to avoid wasting time",
      "Add a second sentence to cover the second half",
      "Replace the sentence with a copied concluding sentence",
      "Use the remaining words to add the passage's key qualification or conclusion in the same sentence"
    ],
    "answer": 3,
    "explain": "Use the remaining word allowance to include the missing key point inside the same sentence, not a second sentence."
  },
  {
    "q": "Why is a 70-word sentence with several grammatical errors a weaker choice than a 40-word accurate sentence?",
    "options": [
      "Longer answers are never accepted",
      "Grammar errors reduce the Grammar score, while the shorter answer can score well on all traits",
      "A 40-word answer automatically earns Content 2",
      "The 70-word answer fails Form"
    ],
    "answer": 1,
    "explain": "Both sizes can satisfy Form, but clarity and grammatical accuracy matter more than filling the word allowance."
  },
  {
    "q": "Which response is most likely to fail Form even though it is only 30 words?",
    "options": [
      "One complex sentence about the main claim",
      "One sentence that uses a semicolon to join two clauses",
      "Two short sentences joined by a full stop",
      "One sentence with a subordinate clause"
    ],
    "answer": 2,
    "explain": "Form counts sentences: two sentences separated by a full stop violate the one-sentence rule regardless of word count."
  },
  {
    "q": "What is the safest way to make sure an SWT answer is exactly one sentence?",
    "options": [
      "Use one capital letter and one final full stop only",
      "Write two clauses and separate them with a full stop",
      "Use a question mark mid-sentence",
      "Start each new idea on a new line with a separate capital letter"
    ],
    "answer": 0,
    "explain": "One capital letter and a single terminal full stop keeps the response clearly as one sentence."
  },
  {
    "q": "Why should you read the whole passage before drafting an SWT sentence?",
    "options": [
      "To memorise vocabulary for the essay",
      "To count the exact number of words in the passage",
      "Because the first sentence is always unimportant",
      "Because the main claim may appear after examples or a qualification"
    ],
    "answer": 3,
    "explain": "Main ideas are often developed or qualified later in the text, so reading to the end prevents summarising only an early detail."
  },
  {
    "q": "Which is the best description of a strong SWT answer?",
    "options": [
      "A long paraphrase of every paragraph in one sentence",
      "A single accurate sentence of 5–75 words stating the main idea and key support",
      "A brief phrase naming the topic",
      "A copied topic sentence with a personal comment"
    ],
    "answer": 1,
    "explain": "A strong answer satisfies the one-sentence form and captures the central meaning concisely in its own words."
  }
];

export default questions;
