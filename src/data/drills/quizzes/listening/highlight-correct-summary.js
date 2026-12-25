const questions = [
  {
    "q": "Which scores does Highlight Correct Summary contribute to?",
    "options": [
      "Listening only",
      "Listening and Reading",
      "Listening and Writing",
      "Reading only"
    ],
    "answer": 1,
    "explain": "HCS is scored 1/0 for Listening (2%) and Reading (3%). It is an integrated Listening + Reading task."
  },
  {
    "q": "How is Highlight Correct Summary scored?",
    "options": [
      "1 if you choose the best summary, 0 otherwise, with no negative marking",
      "+1/-1 per option selected",
      "Partial credit for every option that contains a true detail",
      "2 points if you finish early"
    ],
    "answer": 0,
    "explain": "Selecting the single option that best summarises the recording earns 1 point; other choices earn 0. There is no negative marking, so always choose."
  },
  {
    "q": "Why should you avoid reading the summary options while the audio is playing?",
    "options": [
      "The options are hidden until the audio ends",
      "Reading competing texts splits attention and hurts listening comprehension",
      "The recording stops if you look away",
      "Reading speeds up the audio"
    ],
    "answer": 1,
    "explain": "There is too much text to read and listen well at once. Take short gist notes during the recording, then evaluate the options against them."
  },
  {
    "q": "Which option is a classic HCS distractor?",
    "options": [
      "A complete paraphrase of the main claim and its supports",
      "An accurate-sounding detail that misses the overall point of the recording",
      "A summary that captures the speaker's conclusion and purpose",
      "A concise sentence covering the main argument and stance"
    ],
    "answer": 1,
    "explain": "Detail-only options, too-broad claims, reversed meanings and word-matching traps are constructed to feel familiar. Choose the complete, faithful gist."
  },
  {
    "q": "You are unsure which of two options is correct at the end of HCS. What should you do?",
    "options": [
      "Leave it blank",
      "Eliminate the option that adds or reverses a claim, then choose the one closer to your gist sentence",
      "Choose the longer option",
      "Select both options"
    ],
    "answer": 1,
    "explain": "Form an ideal one-sentence summary from your notes, then compare each candidate against it. Even if unsure, pick the best remaining option — there is no penalty."
  },
  {
    "q": "How many Highlight Correct Summary items appear in a typical Listening test?",
    "options": [
      "Two or three",
      "Exactly one",
      "Five to seven",
      "Ten to twelve"
    ],
    "answer": 0,
    "explain": "Pearson's Listening section includes 2–3 Highlight Correct Summary items, each based on a short recording."
  },
  {
    "q": "How long is the recording for a Highlight Correct Summary item?",
    "options": [
      "5–10 seconds",
      "3–5 minutes",
      "30–90 seconds",
      "10–15 minutes"
    ],
    "answer": 2,
    "explain": "HCS recordings run for about 30–90 seconds, generally longer than the short clips used in several other Listening tasks."
  },
  {
    "q": "What is the candidate asked to do in a Highlight Correct Summary item?",
    "options": [
      "Type a one-sentence summary of the recording",
      "Choose the best summary of the recording",
      "Highlight words that differ from the audio",
      "Match each paragraph to a different speaker"
    ],
    "answer": 1,
    "explain": "HCS is a selection task: listen to the recording and choose the single paragraph that best summarises it."
  },
  {
    "q": "What are the indicative weightings of Highlight Correct Summary?",
    "options": [
      "8% Listening and 3% Reading",
      "2% Listening and 0% Reading",
      "13% Listening and 8% Reading",
      "2% Listening and 3% Reading"
    ],
    "answer": 3,
    "explain": "HCS carries about 2% of Listening and 3% of Reading, so its Reading contribution is slightly larger than its Listening contribution."
  },
  {
    "q": "About what share of the Overall score does Highlight Correct Summary represent?",
    "options": [
      "Less than 1%",
      "About five percent of the overall score",
      "About ten percent of the overall score",
      "About twenty percent of the overall score"
    ],
    "answer": 0,
    "explain": "At 2% of Listening and 3% of Reading, HCS contributes less than 1% of the Overall score, so it should be time-boxed."
  },
  {
    "q": "A candidate selects a detail-only option in HCS. How is it scored?",
    "options": [
      "Full point because the detail is accurate and true",
      "Half a point for partial understanding of the recording",
      "Zero; only the best summary earns the point",
      "Minus one point, because the answer is misleading"
    ],
    "answer": 2,
    "explain": "Only the single best summary earns the point; a true detail that misses the overall summary receives zero, with no negative mark."
  },
  {
    "q": "Why is leaving an HCS item blank never better than guessing?",
    "options": [
      "Blanks are penalised twice in the final Listening score",
      "No negative marking means a guess may earn the point",
      "Unanswered items double the next item's official weight",
      "The timer pauses while a blank item remains unanswered"
    ],
    "answer": 1,
    "explain": "HCS is scored one or zero with no penalty for a wrong choice, so an answer always has a chance of earning the point while a blank cannot."
  },
  {
    "q": "How many options should you select in Highlight Correct Summary?",
    "options": [
      "All options that contain a true statement",
      "Two, if both seem close",
      "As many as fit the recording",
      "Exactly one, the best summary"
    ],
    "answer": 3,
    "explain": "HCS is a single-choice task: only one option can be selected, even if other options contain accurate details."
  },
  {
    "q": "What kind of notes are most useful during a Highlight Correct Summary recording?",
    "options": [
      "Brief main-claim, purpose and contrast notes",
      "A complete word-for-word transcript of the entire recording",
      "Only the dates and numbers mentioned by the speaker",
      "A list of every adjective and adverb used in the recording"
    ],
    "answer": 0,
    "explain": "HCS rewards overall understanding, so capture the speaker's main claim, stance and key shifts rather than isolated details."
  },
  {
    "q": "What should you do immediately after the HCS recording ends and before evaluating options?",
    "options": [
      "Click the longest option",
      "Read each option aloud",
      "Write a one-sentence gist",
      "Count the options and eliminate randomly"
    ],
    "answer": 2,
    "explain": "A self-generated gist sentence gives you an independent benchmark against which each option can be compared."
  },
  {
    "q": "Which option is most likely the correct summary?",
    "options": [
      "One that repeats the most exact words from the recording",
      "One that states a vivid detail from the middle of the recording",
      "One that adds a broader conclusion than the speaker actually made",
      "One that covers the main claim and key support in a paraphrase"
    ],
    "answer": 3,
    "explain": "The key is complete, faithful gist: main claim plus essential support, expressed as a paraphrase rather than a word-match or a detail."
  },
  {
    "q": "An HCS option accurately reports one example mentioned by the speaker but says nothing about the main claim. What is it?",
    "options": [
      "The correct summary, because the example is accurate",
      "Detail-only distractor",
      "A too-broad summary that overgeneralises the point",
      "A reversed summary that contradicts the speaker"
    ],
    "answer": 1,
    "explain": "A true supporting detail is not a summary; an option that captures only that detail misses the overall point."
  },
  {
    "q": "What is a 'too-broad' HCS distractor?",
    "options": [
      "A sweeping claim that goes beyond what the speaker said",
      "A statement that directly reverses the speaker's overall conclusion",
      "A statement that quotes one accurate number from the audio",
      "A statement that uses simpler vocabulary than the audio"
    ],
    "answer": 0,
    "explain": "Too-broad options feel summary-like but overgeneralise, extending the claim further than the evidence or qualification in the recording."
  },
  {
    "q": "What is a 'reversed' HCS distractor?",
    "options": [
      "A summary that gives only the first half of the recording",
      "An option that contains a minor spelling or grammatical error",
      "An option that keeps the topic but flips the conclusion",
      "An option that paraphrases the recording too simply"
    ],
    "answer": 2,
    "explain": "Reversed options preserve the topic and some wording while contradicting the speaker's actual direction or conclusion."
  },
  {
    "q": "What is a 'word-match' trap in HCS?",
    "options": [
      "An option that copies the audio's grammar exactly",
      "An option that uses too many common everyday words",
      "An option that is noticeably shorter than the other choices",
      "An option that reuses audio words but distorts the claim"
    ],
    "answer": 3,
    "explain": "Familiar words can lure candidates into choosing an option whose overall meaning is wrong; judge the whole proposition, not the vocabulary."
  },
  {
    "q": "The speaker says: 'Although the trial cut energy use, it was too costly to scale.' Which summary best preserves the gist?",
    "options": [
      "The trial reduced energy use but was too costly to expand",
      "The trial cut energy use and should therefore be expanded",
      "The trial cut energy use, so cost was not a limiting factor",
      "The trial was too costly to produce any measurable energy savings"
    ],
    "answer": 0,
    "explain": "The correct option keeps both the concession and the main limitation; the distractors drop or reverse one half of the contrast."
  },
  {
    "q": "Why should a good HCS summary preserve qualifiers such as 'not necessarily' or 'only if'?",
    "options": [
      "Because qualifiers add useful word count to the summary option",
      "Because the audio uses formal academic vocabulary throughout",
      "Because dropping them can make a limited claim absolute",
      "Because qualifiers always carry the speaker's main idea"
    ],
    "answer": 2,
    "explain": "The speaker's degree of certainty shapes the claim; a summary that removes qualifications distorts the meaning."
  },
  {
    "q": "Approximately how long should one HCS item take in total, including audio?",
    "options": [
      "About 10–15 seconds",
      "About 1–2 minutes",
      "About 5–6 minutes",
      "About 10 minutes"
    ],
    "answer": 1,
    "explain": "With a 30–90 second recording and about 35–40 seconds to decide, an HCS item should take roughly 1:10–2:10."
  },
  {
    "q": "How much time should you allow for deciding after an HCS recording ends?",
    "options": [
      "About 5 seconds",
      "At least 3 minutes",
      "Until every option is memorised",
      "About 35–40 seconds"
    ],
    "answer": 3,
    "explain": "A 35–40 second decision window after the audio keeps HCS within its 1–2 minute budget and protects later tasks."
  },
  {
    "q": "Two or three HCS items should take roughly how much of the Listening clock?",
    "options": [
      "30 seconds total",
      "10–15 minutes of the shared Listening clock",
      "2.5–4.5 minutes total",
      "1 minute total"
    ],
    "answer": 2,
    "explain": "At about 1:10–2:10 per item, 2–3 HCS items occupy only around 2.5–4.5 minutes of the shared Listening timer."
  },
  {
    "q": "Why should you resist spending three minutes on one HCS question?",
    "options": [
      "HCS is 2% of Listening; Write From Dictation is 13%",
      "HCS carries a negative marking penalty after two minutes",
      "The summary options change if you wait too long",
      "Reading the options becomes impossible after two minutes"
    ],
    "answer": 0,
    "explain": "HCS is weighted only about 2% in Listening, while WFD is 13%; over-investing in HCS can cost points at the end."
  },
  {
    "q": "Which task comes immediately after Highlight Correct Summary in the Listening section?",
    "options": [
      "Write From Dictation, the final task in the section",
      "Multiple Choice, Single Answer",
      "Summarize Spoken Text",
      "Fill in the Blanks (Type In)"
    ],
    "answer": 1,
    "explain": "In Part 3 Listening, HCS is followed by Multiple Choice, Single Answer, then Select Missing Word and others."
  },
  {
    "q": "Where does Highlight Correct Summary sit in the Listening task order?",
    "options": [
      "First, before Summarize Spoken Text",
      "Last, after Write From Dictation",
      "After Fill in the Blanks (Type In), before MCSA",
      "Between Select Missing Word and Highlight Incorrect Words"
    ],
    "answer": 2,
    "explain": "The order is SST, MCMA, FIB Type In, HCS, MCSA, Select Missing Word, Highlight Incorrect Words, then WFD."
  },
  {
    "q": "How does HCS weighting in Reading compare with its weighting in Listening?",
    "options": [
      "It is identical at 2% in both sections",
      "It is higher in Listening, where it is worth 3% compared with 2% in Reading",
      "It has no weighting in Reading at all",
      "It is slightly higher in Reading (3% vs 2%)"
    ],
    "answer": 3,
    "explain": "HCS contributes about 3% of Reading and 2% of Listening, so its Reading effect is marginally larger."
  },
  {
    "q": "Together, Highlight Correct Summary and Highlight Incorrect Words account for about what share of Reading?",
    "options": [
      "16%",
      "3%",
      "8%",
      "29%"
    ],
    "answer": 0,
    "explain": "HCS contributes about 3% of Reading and HIW about 13%, giving roughly 16% combined."
  },
  {
    "q": "Which skills receive no score from Highlight Correct Summary?",
    "options": [
      "Reading and Listening",
      "Writing and Speaking",
      "Listening and Writing",
      "Reading and Speaking"
    ],
    "answer": 1,
    "explain": "HCS is scored on Listening and Reading only; it does not contribute to Writing or Speaking."
  },
  {
    "q": "Which other PTE task requires producing a summary in your own words rather than choosing one?",
    "options": [
      "Highlight Incorrect Words",
      "Select Missing Word",
      "Summarize Spoken Text",
      "Write From Dictation"
    ],
    "answer": 2,
    "explain": "Summarize Spoken Text asks candidates to write a summary, whereas HCS asks them to select the best summary from options."
  },
  {
    "q": "A candidate missed the HCS recording entirely. What should they do?",
    "options": [
      "Leave the item blank because guessing is penalised",
      "Select the shortest option without reading it carefully",
      "Skip the remaining HCS items in the section",
      "Eliminate weak options and pick the best summary"
    ],
    "answer": 3,
    "explain": "Even without the audio, careful elimination and a sensible choice can earn the point because there is no negative marking."
  },
  {
    "q": "Why is the longest HCS option not automatically correct?",
    "options": [
      "Length does not matter; long options can miss the gist",
      "Correct options are always the shortest of the available choices",
      "Longer options are always too broad to be correct",
      "The software ignores any option above forty words"
    ],
    "answer": 0,
    "explain": "HCS is scored on faithfulness and completeness of the main idea, not on word count; judge content, not length."
  },
  {
    "q": "What should you check first when comparing two plausible HCS options?",
    "options": [
      "Which contains the greatest number of exact words from the recording",
      "Which uses more advanced and formal vocabulary",
      "Which keeps the speaker's claim and stance faithfully",
      "Which is positioned first among the options"
    ],
    "answer": 2,
    "explain": "Accurate gist and stance are the deciding criteria; exact-word overlap and vocabulary level are common traps."
  },
  {
    "q": "What kind of distractor is an option that drops the speaker's main conclusion and keeps only a supporting statistic?",
    "options": [
      "Too broad",
      "Reversed",
      "Word-for-word accurate",
      "Too narrow"
    ],
    "answer": 3,
    "explain": "A supporting statistic without the overall conclusion is a detail-only, too-narrow option rather than a complete summary."
  },
  {
    "q": "The speaker argues that remote work reduces office costs but weakens mentoring. Which option is the faithful gist?",
    "options": [
      "Remote work lowers office costs and improves mentoring",
      "Remote work saves office costs but harms mentoring",
      "Remote work has no measurable costs or benefits",
      "Remote work should be abandoned because mentoring is a minor issue"
    ],
    "answer": 1,
    "explain": "A faithful summary balances both sides of the argument; the other options drop, reverse or overstate one part."
  },
  {
    "q": "What is the main difference between HCS and Multiple Choice, Multiple Answers in Listening?",
    "options": [
      "HCS has one answer; MCMA penalises wrong clicks",
      "HCS is worth considerably more than MCMA in both sections",
      "HCS is scored on Writing as well as Listening and Reading",
      "MCMA recordings are always longer than HCS recordings are"
    ],
    "answer": 0,
    "explain": "HCS is single-choice with no negative marking, whereas MCMA awards points for correct options but deducts for incorrect ones."
  },
  {
    "q": "Why should your HCS notes capture the speaker's stance and purpose, not just the topic?",
    "options": [
      "Because the topic itself is never relevant or scored",
      "Because stance words add to the option's word count",
      "Because options can share a topic yet differ on stance",
      "Because purpose is always stated in the opening sentence"
    ],
    "answer": 2,
    "explain": "Distractors often get the topic right but reverse or shift the speaker's attitude, so notes on stance and purpose help you reject them."
  },
  {
    "q": "What role does a one-sentence gist serve in HCS?",
    "options": [
      "It replaces the need to listen to the recording",
      "It guarantees full marks in Reading",
      "It tells you which option is longest",
      "It provides a benchmark for judging each option"
    ],
    "answer": 3,
    "explain": "Forming your own summary before looking closely at options helps you spot added, reversed or missing information."
  },
  {
    "q": "What does HCS stand for as a PTE Academic task type?",
    "options": [
      "Highlight Correct Sentence",
      "Highlight Central Statement",
      "Highlight Contradictory Summary",
      "Highlight Correct Summary"
    ],
    "answer": 3,
    "explain": "Highlight Correct Summary asks candidates to choose the option that best summarises the recording."
  },
  {
    "q": "Which option best describes the reading load of HCS compared with other Listening tasks?",
    "options": [
      "Options are long paragraphs that take time to read",
      "Options are single words only, shown after the audio",
      "Options are not shown at all",
      "Options are written in the recording"
    ],
    "answer": 0,
    "explain": "HCS presents several paragraph-length summaries, so comparing them after the audio takes deliberate reading time."
  },
  {
    "q": "Which strategy best protects accuracy in HCS?",
    "options": [
      "Memorise every single number and date mentioned during the recording",
      "Choose the option with the most formal academic vocabulary",
      "Use signposts like 'mainly' and 'although' to catch the gist",
      "Read all options carefully before the recording starts"
    ],
    "answer": 2,
    "explain": "Signpost words reveal the speaker's main claim and contrasts, which are exactly what the correct summary must preserve."
  },
  {
    "q": "How much partial credit does an HCS item award for choosing a second-best option?",
    "options": [
      "Half a point for choosing an option that is close to correct",
      "One point for each option that contains an accurate detail",
      "Two points if every true statement is included",
      "No partial credit; only the best summary scores"
    ],
    "answer": 3,
    "explain": "HCS is scored one or zero per item; there is no half credit for a near-miss or a detail-only option."
  },
  {
    "q": "Why is HCS described as a Reading task delivered in Listening?",
    "options": [
      "It involves dense reading options and counts 3% in Reading",
      "The recording is displayed on screen as written text",
      "Candidates must type a one-sentence summary of it",
      "It is scored only for Reading and does not affect Listening at all"
    ],
    "answer": 0,
    "explain": "HCS sits in the Listening section but requires comparing written summaries and feeds both Listening and Reading scores."
  },
  {
    "q": "What is the first thing to identify about an HCS option before choosing it?",
    "options": [
      "Whether it contains the words 'however' or 'although' anywhere",
      "Whether it states the overall claim, not a detail",
      "Whether it is longer than the option before it",
      "Whether it lists all the numbers from the audio"
    ],
    "answer": 1,
    "explain": "Overall claim first: an option that gets the main point wrong or omits it fails even if individual details are accurate."
  },
  {
    "q": "What is the risk of choosing an HCS option just because it sounds most academic?",
    "options": [
      "Academic vocabulary always contradicts the audio",
      "The task rewards informal language only",
      "Long, formal-sounding options are automatically scored zero",
      "Formal wording can hide a reversed or unsupported claim"
    ],
    "answer": 3,
    "explain": "HCS scores meaning, not register; polished wording can make an inaccurate or too-broad summary sound authoritative."
  },
  {
    "q": "A recording explains a problem, evaluates two solutions and ends by favouring the second. Which option is the best summary?",
    "options": [
      "One that describes the problem in great detail but no solutions",
      "One that describes the first solution enthusiastically",
      "One that says both solutions are equally effective",
      "One that states the problem and prefers the second solution"
    ],
    "answer": 3,
    "explain": "The gist must include the problem and the speaker's conclusion; focusing on one part or reversing the conclusion misstates the recording."
  },
  {
    "q": "How should you treat an HCS option that agrees with your personal opinion about the topic?",
    "options": [
      "Judge it only against what the recording actually says",
      "Prefer it, because personal knowledge confirms the summary",
      "Prefer it if it is the longest of the options",
      "Select it and adjust your notes so they match"
    ],
    "answer": 0,
    "explain": "HCS is scored against the recording, not real-world truth or opinion; an option can sound sensible but misrepresent the speaker."
  },
  {
    "q": "What is the best final check before clicking Next on an HCS item?",
    "options": [
      "Does this option contain the greatest number of words?",
      "Did I select two options?",
      "Does it capture the main point without distortion?",
      "Does this option match my personal view?"
    ],
    "answer": 2,
    "explain": "The final filter is fidelity to the overall gist, including qualifications, with no unsupported additions or reversals."
  }
];

export default questions;
