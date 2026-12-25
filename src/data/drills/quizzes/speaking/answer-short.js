const questions = [
  {
    "q": "Which score does Answer Short Question contribute to?",
    "options": [
      "Listening only",
      "Speaking only",
      "Speaking and Listening",
      "Listening and Reading"
    ],
    "answer": 0,
    "explain": "Answer Short Question is scored 1/0 for Listening only (4% of Listening). It does not add to your Speaking score."
  },
  {
    "q": "How should you answer an Answer Short Question?",
    "options": [
      "In a full sentence with an explanation",
      "In one word or a short phrase, straight away",
      "After listing two or three possible answers",
      "Only after you are certain of the answer"
    ],
    "answer": 1,
    "explain": "Answer immediately with the shortest accurate response. Do not explain or repeat the question, and do not wait if an idea comes to mind."
  },
  {
    "q": "What happens if you stay silent for about three seconds on Answer Short Question?",
    "options": [
      "You earn a partial score",
      "The question replays automatically",
      "The microphone closes and the item ends",
      "You are allowed to retry once"
    ],
    "answer": 2,
    "explain": "The microphone closes after roughly three seconds of silence. Say something relevant immediately, even if you are not fully sure."
  },
  {
    "q": "You are unsure of the exact answer to an Answer Short Question. What is the best move?",
    "options": [
      "Leave it blank to avoid a wrong-answer penalty",
      "Explain why you are unsure",
      "Ask for the question to be repeated",
      "Give a short, relevant guess"
    ],
    "answer": 3,
    "explain": "There is no penalty for an incorrect answer, so a quick relevant guess can only help. Silence guarantees zero."
  },
  {
    "q": "What should you do while listening to an Answer Short Question?",
    "options": [
      "Listen for the key noun or concept being defined",
      "Take detailed notes of every word",
      "Prepare a full sentence framework",
      "Cover the microphone to avoid background noise"
    ],
    "answer": 0,
    "explain": "These are single-step definition or identification questions. Focus on the keyword and answer at once; notes are unnecessary and slow you down."
  },
  {
    "q": "Approximately what percentage of the Listening score does Answer Short Question contribute?",
    "options": [
      "About 4%",
      "About 13%",
      "About 25%",
      "About 40%"
    ],
    "answer": 0,
    "explain": "Answer Short Question is worth about 4% of the Listening score. It does not contribute to the Speaking score."
  },
  {
    "q": "How is each Answer Short Question scored?",
    "options": [
      "Partial marks for a close answer",
      "One mark if correct, zero if not",
      "Half a mark for each key word",
      "Marks based on answer length"
    ],
    "answer": 1,
    "explain": "Each item is scored as 1 for a correct answer or 0 otherwise. There are no partial marks for close guesses or long answers."
  },
  {
    "q": "Does Answer Short Question add to your Speaking score?",
    "options": [
      "Yes, it is worth 4% of Speaking",
      "Yes, it is worth 13% of Speaking",
      "No, it is scored for Listening only",
      "No, it is scored for Reading only"
    ],
    "answer": 2,
    "explain": "Despite sitting in the Speaking section, Answer Short Question contributes only to Listening (about 4%) and not to Speaking."
  },
  {
    "q": "What kind of credit do you get for a partly correct or incomplete Answer Short Question response?",
    "options": [
      "Half credit for a close answer",
      "Partial credit for each key word",
      "Full credit if the idea is close",
      "None; the item is scored 1 or 0"
    ],
    "answer": 3,
    "explain": "The scoring is all-or-nothing: one mark for a correct answer and zero otherwise. An incomplete answer earns no partial credit."
  },
  {
    "q": "What does a blank or silent response to an Answer Short Question earn?",
    "options": [
      "Zero marks",
      "Partial marks",
      "Half a mark",
      "One mark"
    ],
    "answer": 0,
    "explain": "Silence earns no mark, and the microphone closes after about three seconds anyway. Always say a short relevant answer."
  },
  {
    "q": "Why does Answer Short Question appear in the Speaking section if it only scores Listening?",
    "options": [
      "It tests pronunciation of long passages",
      "It requires a spoken response recorded by microphone",
      "It is scored by the Speaking examiner",
      "It prepares you for the essay task"
    ],
    "answer": 1,
    "explain": "You answer aloud, so the task is delivered in the Speaking section, but the 1/0 result is reported under Listening only."
  },
  {
    "q": "Which response format is expected for Answer Short Question?",
    "options": [
      "A full paragraph with an introduction and conclusion",
      "A detailed explanation with examples",
      "A word or short phrase that answers directly",
      "A repeat of the question plus your answer"
    ],
    "answer": 2,
    "explain": "The prompt asks for a simple, short answer; often one or a few words is enough. Long explanations add nothing to the 1/0 score."
  },
  {
    "q": "How many seconds do you have to answer after hearing an Answer Short Question?",
    "options": [
      "Three seconds",
      "Five seconds",
      "Fifteen seconds",
      "Ten seconds"
    ],
    "answer": 3,
    "explain": "You have a 10-second response window after the question. Within it, about three seconds of silence closes the microphone."
  },
  {
    "q": "Is there separate preparation time for Answer Short Question?",
    "options": [
      "No; answer as soon as the question ends",
      "Yes; ten seconds of preparation",
      "Yes; thirty seconds of preparation",
      "Yes; one minute of preparation"
    ],
    "answer": 0,
    "explain": "Answer Short Question has no preparation stage. The question ends and you should answer immediately within the response window."
  },
  {
    "q": "When should you begin answering an Answer Short Question item?",
    "options": [
      "After writing a brief outline",
      "As soon as the question finishes",
      "After the three-second silence prompt",
      "Once you have checked your answer twice"
    ],
    "answer": 1,
    "explain": "Start as soon as the question ends. There is nothing to plan and about three seconds of silence will close the microphone."
  },
  {
    "q": "Can you replay an Answer Short Question audio clip?",
    "options": [
      "Yes, once",
      "Yes, as many times as needed",
      "No, it is played only once",
      "Yes, if you click the replay button"
    ],
    "answer": 2,
    "explain": "The question is played once only. Listen closely the first time because there is no replay option."
  },
  {
    "q": "What happens after you finish answering an Answer Short Question item?",
    "options": [
      "You can revisit it later in the section",
      "The same question is repeated for confirmation",
      "You are asked to repeat your answer clearly",
      "The test moves on and you cannot change it"
    ],
    "answer": 3,
    "explain": "Once the response is submitted or the time ends, the test moves to the next item. You cannot return to change an earlier answer."
  },
  {
    "q": "How is an Answer Short Question answered?",
    "options": [
      "Spoken into the microphone",
      "Typed into a text box",
      "Selected from four on-screen options",
      "Written on paper and handed in"
    ],
    "answer": 0,
    "explain": "You speak your short answer into the microphone; there are no on-screen options or typing. Keep the spoken answer brief and clear."
  },
  {
    "q": "When does the microphone open for your Answer Short Question response?",
    "options": [
      "As soon as the section begins",
      "After the question audio finishes",
      "Halfway through the question audio",
      "Only after you press record"
    ],
    "answer": 1,
    "explain": "The question audio plays first, then the response window opens. You cannot answer before hearing the question."
  },
  {
    "q": "Is there any reward for using the full ten-second limit on Answer Short Question?",
    "options": [
      "Yes, longer answers score higher",
      "Yes, it shows greater fluency",
      "No, a prompt correct answer is enough",
      "No, answers over three seconds are ignored"
    ],
    "answer": 2,
    "explain": "Scoring depends only on whether your answer is correct, not how long you speak. Give the right answer promptly."
  },
  {
    "q": "You know the answer to an Answer Short Question, but it is a single technical word. Should you add a sentence?",
    "options": [
      "Yes, full sentences always score higher",
      "Yes, it proves you understand the topic",
      "No, but you must repeat the question first",
      "No, the short answer is exactly what is wanted"
    ],
    "answer": 3,
    "explain": "The task expects a word or short phrase. Adding a sentence or repeating the question is unnecessary and risks clouding your answer."
  },
  {
    "q": "Should you repeat the question before answering it?",
    "options": [
      "No, it wastes time and is not needed",
      "Yes, it improves clarity for scoring",
      "Yes, but only for definition questions",
      "Yes, if the question contains a number"
    ],
    "answer": 0,
    "explain": "Repeating the question earns no marks and uses part of the short response window. Answer directly and concisely."
  },
  {
    "q": "Should you explain your reasoning in an Answer Short Question response?",
    "options": [
      "Yes, it can earn extra marks",
      "No, only the answer itself is scored",
      "Yes, if the answer is uncertain",
      "No, explanations are not allowed in Speaking"
    ],
    "answer": 1,
    "explain": "Only the correctness of the answer counts, so reasoning earns nothing. A brief, direct answer is the safest approach."
  },
  {
    "q": "Which scoring penalty applies to an incorrect Answer Short Question answer?",
    "options": [
      "One mark is deducted",
      "Half a mark is deducted",
      "There is no penalty, so always guess",
      "The whole section score is reduced"
    ],
    "answer": 2,
    "explain": "A wrong answer simply earns zero for that item; no marks are subtracted. Guessing quickly is therefore better than silence."
  },
  {
    "q": "Why should you always attempt an Answer Short Question item even when unsure?",
    "options": [
      "A wrong answer lowers your score",
      "You can request a second attempt",
      "Unanswered items lose double marks",
      "There is no penalty and a guess may be correct"
    ],
    "answer": 3,
    "explain": "Wrong answers are not penalised, so a quick relevant guess gives a chance of one mark. Silence guarantees zero."
  },
  {
    "q": "What should you listen for first in an Answer Short Question?",
    "options": [
      "The question word and key noun",
      "The speaker's accent and tone",
      "The number of words in the sentence",
      "The background sound level"
    ],
    "answer": 0,
    "explain": "Identifying the question word and key noun tells you what kind of information is needed and points to the answer."
  },
  {
    "q": "The question begins 'Where would you most likely find...' What kind of answer is expected?",
    "options": [
      "A number",
      "A place or location",
      "A date",
      "A person's name"
    ],
    "answer": 1,
    "explain": "The question word 'where' calls for a place or location. Answer with that place directly rather than a full sentence."
  },
  {
    "q": "The question begins 'How many...?' What kind of answer is expected?",
    "options": [
      "A reason",
      "A definition",
      "A number or quantity",
      "A comparison"
    ],
    "answer": 2,
    "explain": "'How many' asks for a number or quantity. Say the number clearly as your short answer."
  },
  {
    "q": "The question begins 'Why...?' What kind of answer is expected?",
    "options": [
      "A single date",
      "A place",
      "A person's job",
      "A short reason or purpose"
    ],
    "answer": 3,
    "explain": "'Why' asks for a reason or purpose, expressed in a few words. There is no need for a full explanation."
  },
  {
    "q": "The question asks 'What do we call a person who...?' What kind of answer is expected?",
    "options": [
      "A job or role name",
      "A number",
      "A date",
      "A country"
    ],
    "answer": 0,
    "explain": "This structure defines a role and asks for its name, such as a profession or title. Give that single term."
  },
  {
    "q": "The audio gives a definition and asks for the term. What should you say?",
    "options": [
      "The definition again in full",
      "The term itself",
      "An example of the term",
      "Your opinion of the term"
    ],
    "answer": 1,
    "explain": "When you hear a definition followed by 'What do we call this?', the required answer is the term being defined."
  },
  {
    "q": "The audio gives a term and asks what it means. What should you say?",
    "options": [
      "The term repeated slowly",
      "The spelling of the term",
      "A short definition or synonym",
      "A sentence about where you heard it"
    ],
    "answer": 2,
    "explain": "If the question asks for the meaning of a term, respond with a brief definition or synonym rather than repeating the term."
  },
  {
    "q": "A question asks you to name one example of a renewable energy source. What is the best response?",
    "options": [
      "Coal, oil and natural gas",
      "A long explanation of energy policy",
      "You cannot answer because there are several",
      "One clear example, such as solar power"
    ],
    "answer": 3,
    "explain": "The question asks for one example, so give a single valid one. Listing the wrong examples or explaining policy would not score."
  },
  {
    "q": "How should you handle a question containing a technical term you do not know?",
    "options": [
      "Use the surrounding words to make a sensible guess",
      "Stop and wait for the next question",
      "Spend the remaining time analysing the term",
      "Repeat the term back as your answer"
    ],
    "answer": 0,
    "explain": "Context words often reveal enough to guess the answer. Do not freeze or waste the response window on the unknown word."
  },
  {
    "q": "Should you take detailed notes during an Answer Short Question item?",
    "options": [
      "Yes, notes are needed for longer questions",
      "No, it is a single quick question and notes slow you down",
      "Yes, but only for numbers",
      "No, the test provides paper only for Answer Short Question"
    ],
    "answer": 1,
    "explain": "Answer Short Question is a single quick question, so noting words delays your answer. Listen and reply immediately instead."
  },
  {
    "q": "The question asks for the capital of Australia. Which answer is correct?",
    "options": [
      "Sydney",
      "Melbourne",
      "Canberra",
      "Perth"
    ],
    "answer": 2,
    "explain": "Canberra is the capital of Australia, even though Sydney and Melbourne are larger cities. Answer with the capital itself."
  },
  {
    "q": "Which answer best responds to 'What is the process by which plants make food from sunlight?'",
    "options": [
      "Respiration",
      "Digestion",
      "Evaporation",
      "Photosynthesis"
    ],
    "answer": 3,
    "explain": "Photosynthesis is the process plants use to convert sunlight into food. One clear term is the ideal Answer Short Question response."
  },
  {
    "q": "Which answer best responds to 'What instrument measures atmospheric pressure?'",
    "options": [
      "Barometer",
      "Thermometer",
      "Hygrometer",
      "Anemometer"
    ],
    "answer": 0,
    "explain": "A barometer measures atmospheric pressure; a thermometer measures temperature. Give the instrument name directly."
  },
  {
    "q": "Which answer best responds to 'What do we call animals that feed only on plants?'",
    "options": [
      "Carnivores",
      "Herbivores",
      "Omnivores",
      "Predators"
    ],
    "answer": 1,
    "explain": "Herbivores are animals that eat only plants. Carnivores eat animals and omnivores eat both."
  },
  {
    "q": "Which answer best responds to 'What is the largest organ of the human body?'",
    "options": [
      "Liver",
      "Brain",
      "Skin",
      "Lungs"
    ],
    "answer": 2,
    "explain": "The skin is the largest organ of the human body. The liver is the largest internal organ, so read the question carefully."
  },
  {
    "q": "Which answer best responds to 'What do we call the layer of gases surrounding Earth?'",
    "options": [
      "Lithosphere",
      "Hydrosphere",
      "Biosphere",
      "Atmosphere"
    ],
    "answer": 3,
    "explain": "The atmosphere is the layer of gases surrounding Earth. The other terms name the solid Earth, water and living systems."
  },
  {
    "q": "Which answer best responds to 'What is the term for the variety of living things in an ecosystem?'",
    "options": [
      "Biodiversity",
      "Biomass",
      "Habitat",
      "Ecosystem"
    ],
    "answer": 0,
    "explain": "Biodiversity is the variety of life in an ecosystem. Biomass is total organic matter and a habitat is a home environment."
  },
  {
    "q": "Which answer best responds to 'What is the term for the general rise in prices over time?'",
    "options": [
      "Interest",
      "Inflation",
      "Revenue",
      "Taxation"
    ],
    "answer": 1,
    "explain": "Inflation is the general increase in prices over time. Interest is the cost of borrowing and revenue is income."
  },
  {
    "q": "Which answer best responds to 'What do we call the natural home of a plant or animal?'",
    "options": [
      "Niche",
      "Ecosystem",
      "Habitat",
      "Biome"
    ],
    "answer": 2,
    "explain": "A habitat is the natural home of a plant or animal. A niche is its role, and a biome is a large regional community."
  },
  {
    "q": "Which answer best responds to 'What is the term for a word with the same meaning as another?'",
    "options": [
      "Antonym",
      "Homonym",
      "Acronym",
      "Synonym"
    ],
    "answer": 3,
    "explain": "A synonym is a word with the same or similar meaning as another. An antonym has the opposite meaning."
  },
  {
    "q": "Which answer best responds to 'What do we call the study of past societies through their remains?'",
    "options": [
      "Archaeology",
      "Geology",
      "Palaeontology",
      "History"
    ],
    "answer": 0,
    "explain": "Archaeology studies past human societies through physical remains. Geology studies rocks and palaeontology studies fossils."
  },
  {
    "q": "Which answer best responds to 'What is the name of the gas plants absorb for photosynthesis?'",
    "options": [
      "Oxygen",
      "Carbon dioxide",
      "Nitrogen",
      "Hydrogen"
    ],
    "answer": 1,
    "explain": "Plants absorb carbon dioxide from the air for photosynthesis and release oxygen. Answer with the gas name only."
  },
  {
    "q": "Which answer best responds to 'What do we call a doctor who treats children?'",
    "options": [
      "Dermatologist",
      "Cardiologist",
      "Paediatrician",
      "Neurologist"
    ],
    "answer": 2,
    "explain": "A paediatrician treats children. A dermatologist treats skin and a cardiologist treats the heart."
  },
  {
    "q": "Which answer best responds to 'What do we call money borrowed from a bank that must be repaid with interest?'",
    "options": [
      "Deposit",
      "Pension",
      "Salary",
      "Loan"
    ],
    "answer": 3,
    "explain": "A loan is money borrowed that must be repaid, usually with interest. A deposit is money paid into an account."
  },
  {
    "q": "Which answer best responds to 'What do we call the process by which cities grow as people move there from the countryside?'",
    "options": [
      "Deforestation",
      "Urbanisation",
      "Globalisation",
      "Irrigation"
    ],
    "answer": 1,
    "explain": "Urbanisation is the growth of cities as people move from rural areas to urban ones. Deforestation is forest clearing."
  }
];

export default questions;
