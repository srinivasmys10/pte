const questions = [
  {
    "q": "What share of the Reading score does Fill in the Blanks (Dropdown) carry?",
    "options": ["13%", "20%", "25%", "9%"],
    "answer": 2,
    "explain": "FIB Dropdown accounts for 25% of the Reading score, the largest share of any Reading task; with FIB Drag & Drop it makes up 45%."
  },
  {
    "q": "How is Fill in the Blanks (Dropdown) scored?",
    "options": [
      "All blanks must be correct for any credit",
      "1 point per correct blank, with partial credit",
      "2 points per blank only if the passage is perfect",
      "1 point per blank minus 1 point for each error"
    ],
    "answer": 1,
    "explain": "Each correct blank earns 1 point and partial credit applies, with no negative marking; every blank should therefore be attempted."
  },
  {
    "q": "What is the best first move on a FIB Dropdown passage?",
    "options": [
      "Read every drop-down list before reading the passage",
      "Start with the blank whose options look easiest",
      "Skim the passage to grasp its topic, argument and repeated clues",
      "Translate each option into your first language first"
    ],
    "answer": 2,
    "explain": "A brief skim reveals the topic, argument and repeated vocabulary, after which each option can be judged against context, collocation and grammar."
  },
  {
    "q": "Which pair of phrases is the best example of collocation tested in FIB?",
    "options": [
      "Do a threat / make access to",
      "Take a threat / do access to",
      "Pose an access / gain a threat",
      "Pose a threat / gain access to"
    ],
    "answer": 3,
    "explain": "FIB rewards fixed academic collocations such as 'pose a threat', 'gain access to', 'play a role in' and 'take into account'. Learn words in phrases."
  },
  {
    "q": "You cannot decide between two options that are both grammatical in a FIB Dropdown blank. What should you do?",
    "options": [
      "Choose the longer option",
      "Choose the one that fits the sentence's meaning and local context",
      "Leave the blank empty",
      "Pick the option that appears elsewhere in the passage regardless of meaning"
    ],
    "answer": 1,
    "explain": "When grammar leaves two candidates, meaning and local collocation decide. Re-read the whole sentence and neighbouring clauses, then commit."
  },
  {
    "q": "How many Fill in the Blanks (Dropdown) passages does a typical PTE Academic test contain?",
    "options": ["2–3", "4–5", "5–6", "8–10"],
    "answer": 2,
    "explain": "Pearson's test format lists 5–6 Fill in the Blanks (Dropdown) items per test, each usually containing five or six blanks."
  },
  {
    "q": "Which score is directly affected by Fill in the Blanks (Dropdown)?",
    "options": ["Reading only", "Writing only", "Reading and Writing equally", "Listening and Reading"],
    "answer": 0,
    "explain": "According to Pearson's scoring table, Fill in the Blanks (Dropdown) contributes to the Reading score only, despite its reading-and-writing label."
  },
  {
    "q": "A dropdown passage has six blanks. What is the minimum score for the whole item?",
    "options": ["One point", "Three points", "Six points", "Zero"],
    "answer": 3,
    "explain": "The minimum score is 0 and the maximum is 1 point per blank, so a six-blank item awards up to 6 points with partial credit."
  },
  {
    "q": "You answer four of six dropdown blanks correctly. How many score points do you earn?",
    "options": ["Two", "Four", "Six", "Zero"],
    "answer": 1,
    "explain": "Each correct blank earns 1 point, so four correct blanks out of six earn 4 points because partial credit applies."
  },
  {
    "q": "What happens to points for correct blanks if you select a wrong word in another blank?",
    "options": [
      "Nothing; each blank is scored independently",
      "One point is deducted for the wrong blank",
      "All points for the passage are cancelled",
      "Half of the passage score is lost"
    ],
    "answer": 0,
    "explain": "Blanks are scored independently on a partial-credit basis with no negative marking, so a wrong choice does not reduce credit earned elsewhere."
  },
  {
    "q": "Which description best matches the number of blanks in a FIB Dropdown passage?",
    "options": ["Exactly three", "Five or six", "Eight or nine", "Always ten"],
    "answer": 1,
    "explain": "A Fill in the Blanks (Dropdown) passage typically contains five or six gaps, each with its own drop-down list of options."
  },
  {
    "q": "What is the combined Reading weighting of the two Fill in the Blanks tasks?",
    "options": ["20%", "25%", "30%", "45%"],
    "answer": 3,
    "explain": "Dropdown carries 25% and Drag & Drop carries 20%, so together the two Fill in the Blanks tasks account for 45% of the Reading score."
  },
  {
    "q": "What does each gap in a FIB Dropdown passage have that a FIB Drag & Drop gap does not?",
    "options": [
      "An extra point value",
      "A spoken prompt",
      "A required full sentence",
      "Its own separate list of options"
    ],
    "answer": 3,
    "explain": "In the dropdown format, every gap opens its own short list of options, whereas drag-and-drop uses one shared word bank for the whole passage."
  },
  {
    "q": "How does the option set for one dropdown blank relate to the other blanks?",
    "options": [
      "It is shared with every other blank",
      "It is reused in reverse order later",
      "It contains only words already in the passage",
      "It applies only to that particular blank"
    ],
    "answer": 3,
    "explain": "Each dropdown blank has a dedicated list of options for that gap alone; unlike drag-and-drop, words are not drawn from one common bank."
  },
  {
    "q": "How much time is given for the whole Reading section, including dropdown passages?",
    "options": ["5–10 minutes", "10–15 minutes", "23–30 minutes", "60–75 minutes"],
    "answer": 2,
    "explain": "The Reading section lasts approximately 23–30 minutes in total, and that shared time must cover all five Reading task types."
  },
  {
    "q": "What is a sensible target time for one FIB Dropdown passage?",
    "options": [
      "About 20 seconds",
      "About 2 minutes",
      "About 10 minutes",
      "Leave it until the last minute"
    ],
    "answer": 1,
    "explain": "Because dropdown is the heaviest Reading task at 25%, a practical target is roughly 2 to 2.5 minutes per passage rather than rushing it."
  },
  {
    "q": "A dropdown blank is taking too long. What is the best exam move?",
    "options": [
      "Spend five more minutes on it",
      "Choose the best option and move on",
      "Skip the entire passage",
      "Leave the blank empty and never return"
    ],
    "answer": 1,
    "explain": "Pick the most defensible option, keep moving to protect time for the remaining questions, and avoid leaving any blank unanswered."
  },
  {
    "q": "What should you do first when you open a dropdown passage?",
    "options": [
      "Translate the passage sentence by sentence",
      "Click every dropdown and read all options closely",
      "Skim the passage for topic, argument and repeated vocabulary",
      "Count the blanks and divide 20 minutes among them"
    ],
    "answer": 2,
    "explain": "Skimming first builds a mental model of the topic and repeated terms, so individual option lists can be judged against the passage's meaning."
  },
  {
    "q": "Which clue most directly helps you choose the part of speech needed in a blank?",
    "options": [
      "The words immediately before and after the gap",
      "The total number of paragraphs",
      "The font style of the passage",
      "The length of the option list"
    ],
    "answer": 0,
    "explain": "The grammatical frame around the gap, such as articles, auxiliaries, prepositions and neighbouring nouns, signals which word class is required."
  },
  {
    "q": "A blank follows 'the' and comes before 'of the study'. Which word class is most likely required?",
    "options": ["A verb", "An adverb", "A preposition", "A noun"],
    "answer": 3,
    "explain": "An article ('the') followed by a gap and then 'of' needs a noun to form a noun phrase such as 'the purpose of the study'."
  },
  {
    "q": "A blank comes directly after 'to' and before a noun object. What form is most likely needed?",
    "options": ["A base verb", "A past participle", "A plural noun only", "A comparative adjective"],
    "answer": 0,
    "explain": "After the infinitive marker 'to', the base form of a verb is normally required before its object, as in 'to improve access'."
  },
  {
    "q": "A blank follows 'has' and precedes 'a major change'. Which form fits most naturally?",
    "options": [
      "A base verb such as 'cause'",
      "A past participle such as 'caused'",
      "A gerund only such as 'causing'",
      "A plural noun such as 'causes'"
    ],
    "answer": 1,
    "explain": "The auxiliary 'has' forms the present perfect, which requires a past participle such as 'caused' before the object."
  },
  {
    "q": "Which verb collocates best in 'The policy ___ serious concerns among researchers'?",
    "options": ["rose", "arisen", "risen", "raised"],
    "answer": 3,
    "explain": "'Raise concerns' is the transitive academic collocation; 'rise' and 'arise' are intransitive and cannot take 'serious concerns' as an object."
  },
  {
    "q": "Which option collocates correctly with 'research' in academic English?",
    "options": ["make", "do", "conduct", "create"],
    "answer": 2,
    "explain": "'Conduct research' is the standard academic collocation; 'make research' and 'do research' are less appropriate in formal written English."
  },
  {
    "q": "Which verb collocates best with 'a conclusion'?",
    "options": ["do", "make", "draw", "take"],
    "answer": 2,
    "explain": "'Draw a conclusion' is a fixed academic collocation, and 'reach a conclusion' is another natural alternative in formal writing."
  },
  {
    "q": "Which connector signals contrast between two sentences?",
    "options": ["Therefore", "Moreover", "For example", "However"],
    "answer": 3,
    "explain": "'However' marks a contrast or concession, whereas 'therefore' signals result, 'moreover' adds information and 'for example' introduces an illustration."
  },
  {
    "q": "Which connector signals a result or consequence?",
    "options": ["Nevertheless", "In contrast", "Consequently", "Similarly"],
    "answer": 2,
    "explain": "'Consequently' introduces an effect or result; 'nevertheless' and 'in contrast' signal contrast, while 'similarly' signals comparison."
  },
  {
    "q": "Which connector introduces an additional supporting point?",
    "options": ["Furthermore", "Nonetheless", "Whereas", "Otherwise"],
    "answer": 0,
    "explain": "'Furthermore' adds another supporting point, while 'nonetheless' concedes, 'whereas' contrasts and 'otherwise' introduces a consequence."
  },
  {
    "q": "Which option best completes 'The results were ___ significant that the study was extended'?",
    "options": ["too", "so", "such", "very"],
    "answer": 1,
    "explain": "The pattern 'so + adjective + that' expresses degree and result, giving 'so significant that the study was extended'."
  },
  {
    "q": "Which option fits '___ the heavy rain, the field trial continued'?",
    "options": ["Despite", "Although", "Because", "Whereas"],
    "answer": 0,
    "explain": "'Despite' is a preposition followed by a noun phrase, while 'although' and 'whereas' require a clause and 'because' would reverse the logic."
  },
  {
    "q": "Which word best fills 'The new method is more efficient ___ the old one'?",
    "options": ["then", "than", "that", "as"],
    "answer": 1,
    "explain": "Comparative structures use 'than' to introduce the comparison, so 'more efficient than the old one' is correct; 'then' is a time adverb."
  },
  {
    "q": "Which option correctly completes 'The sample was small; ___, the findings were treated with caution'?",
    "options": ["moreover", "likewise", "therefore", "besides"],
    "answer": 2,
    "explain": "The small sample is the reason for treating findings cautiously, so the result connector 'therefore' fits; the other options add or compare ideas."
  },
  {
    "q": "Which option best completes 'The team worked overnight to ___ the deadline'?",
    "options": ["do", "make", "meet", "take"],
    "answer": 2,
    "explain": "'Meet a deadline' is the standard collocation for completing work by the required time; the other verbs do not form this academic phrase."
  },
  {
    "q": "Which option best completes 'The report ___ that the policy had failed'?",
    "options": ["concluded", "conclusion", "concluding", "conclusive"],
    "answer": 0,
    "explain": "The sentence needs a past-tense verb to report the finding, so 'concluded' fits; the other options are a noun, a participle and an adjective."
  },
  {
    "q": "Which option best completes 'The study produced ___ evidence of long-term harm'?",
    "options": ["conclude", "conclusion", "conclusively", "conclusive"],
    "answer": 3,
    "explain": "An adjective is needed to modify the noun 'evidence', so 'conclusive evidence' is correct; 'conclusively' is an adverb."
  },
  {
    "q": "Which word best completes 'The researchers were ___ about the reliability of the data'?",
    "options": ["sceptical", "scepticism", "sceptically", "sceptic"],
    "answer": 0,
    "explain": "After 'were' a predicate adjective is required, so 'were sceptical about' fits; 'scepticism' and 'sceptic' are nouns and 'sceptically' is an adverb."
  },
  {
    "q": "Which option best fits 'Economic growth slowed ___ the same period'?",
    "options": ["while", "despite", "although", "during"],
    "answer": 3,
    "explain": "'During' is a preposition that takes the noun phrase 'the same period'; 'while' and 'although' need a clause, and 'despite' does not fit the time phrase naturally."
  },
  {
    "q": "Which word best fits 'The government introduced ___ to reduce carbon emissions'?",
    "options": ["policies", "politics", "political", "politically"],
    "answer": 0,
    "explain": "The sentence needs a plural countable noun as the object of 'introduced'; 'policies' fits, while 'politics' is an abstract field and the others are adjective/adverb forms."
  },
  {
    "q": "Which word best fits 'The experiment was repeated to improve ___'?",
    "options": ["accurate", "accurately", "accurateness", "accuracy"],
    "answer": 3,
    "explain": "The object of 'improve' must be a noun, so 'accuracy' is correct; 'accurate' is an adjective and 'accurately' is an adverb."
  },
  {
    "q": "Which option best fills 'The data were analysed ___ than expected'?",
    "options": ["more carefully", "careful", "carefully", "carefulness"],
    "answer": 0,
    "explain": "The comparative structure 'than expected' requires the comparative adverb 'more carefully'; plain 'carefully' cannot combine with 'than' in this way."
  },
  {
    "q": "Which option best fills 'Neither the students nor the teacher ___ satisfied with the timetable'?",
    "options": ["were", "was", "are", "have"],
    "answer": 1,
    "explain": "With 'neither ... nor', the verb agrees with the nearer subject 'the teacher', which is singular, so the past singular 'was' is correct."
  },
  {
    "q": "Which option best fills 'The number of participants ___ increased steadily'?",
    "options": ["have", "were", "has", "are"],
    "answer": 2,
    "explain": "'The number of' takes a singular verb because the subject is 'the number', not 'participants', so 'has increased' is correct."
  },
  {
    "q": "Which option best completes 'The researchers ___ the data before drawing conclusions'?",
    "options": ["analysed", "analysis", "analytical", "analytically"],
    "answer": 0,
    "explain": "A past-tense verb is needed for the main clause, so 'analysed' fits; 'analysis' is a noun and the other two options are adjective and adverb forms."
  },
  {
    "q": "Which word best fits 'There has been a ___ increase in urban population'?",
    "options": ["significance", "significantly", "signify", "significant"],
    "answer": 3,
    "explain": "An adjective is required between the article 'a' and the noun 'increase', so 'significant' is correct; 'significantly' is an adverb."
  },
  {
    "q": "In the sentence 'The medicine had a positive ___ on recovery', which word fits?",
    "options": ["affect", "effect", "effective", "effectively"],
    "answer": 1,
    "explain": "'Have an effect on' is the correct noun collocation; 'affect' is normally a verb, while 'effective' and 'effectively' do not fit after 'a positive'."
  },
  {
    "q": "Which option best fills 'Their ___ of the results differed from ours'?",
    "options": ["interpret", "interpreted", "interpretation", "interpreting"],
    "answer": 2,
    "explain": "A possessive determiner followed by 'of' requires a noun, so 'their interpretation of the results' is correct."
  },
  {
    "q": "Why should you read the full sentence after a blank, not only the words before it?",
    "options": [
      "Clues such as objects and contrasts can follow the gap",
      "The words after a blank are always irrelevant",
      "It helps you count the passage words",
      "It replaces the need to understand meaning"
    ],
    "answer": 0,
    "explain": "Objects, prepositions, connectors and contrast clues after the gap often determine which option fits, so the whole sentence must be checked."
  },
  {
    "q": "An option repeats a word from the passage but breaks the grammar of the sentence. What should you do?",
    "options": [
      "Choose it because repetition signals the answer",
      "Reject it because grammar and meaning must both fit",
      "Choose it only if it is the shortest option",
      "Choose it and change the sentence in your head"
    ],
    "answer": 1,
    "explain": "Word repetition alone is not evidence; the chosen word must satisfy both the grammatical slot and the meaning of the sentence."
  },
  {
    "q": "Why should you avoid leaving a dropdown blank unanswered?",
    "options": [
      "Every blank is scored independently with no penalty for trying",
      "Unanswered blanks earn negative points",
      "Blank answers score double",
      "The interface will not let you continue"
    ],
    "answer": 0,
    "explain": "Because each blank is worth 1 point with partial credit and no penalty for a wrong choice, a reasoned guess is always better than leaving a gap empty."
  },
  {
    "q": "Which habit best prepares you for dropdown collocations?",
    "options": [
      "Memorising isolated word lists only",
      "Recording new words together with their common partners",
      "Reading only short social media posts",
      "Translating every option into your own language"
    ],
    "answer": 1,
    "explain": "Learning words in phrases such as 'pose a threat' or 'draw a conclusion' builds the collocational knowledge that dropdown questions reward."
  }
];

export default questions;
