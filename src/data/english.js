// Everyday English practice plan — general speaking + writing, not PTE prep.

export const ENGLISH_FACTS = [
  { value: "35–45", label: "minutes a day" },
  { value: "3–5", label: "phrases captured daily" },
  { value: "8", label: "weeks per cycle" },
];

export const HERO_UPGRADES = [
  {
    plain: "good",
    context: "That was a good email.",
    better: "thoughtful",
    why: "It showed care and attention, not just competence.",
  },
  {
    plain: "nice",
    context: "That was a nice gesture.",
    better: "generous",
    why: "It gave something — time, help, or attention — not just good manners.",
  },
  {
    plain: "good",
    context: "That’s a good idea.",
    better: "practical",
    why: "It would actually solve the problem.",
  },
  {
    plain: "nice",
    context: "It’s a nice café.",
    better: "cozy",
    why: "It’s small, warm, and easy to stay in.",
  },
  {
    plain: "good",
    context: "It’s a good book.",
    better: "gripping",
    why: "It held your attention from the first page.",
  },
  {
    plain: "good",
    context: "He’s a good colleague.",
    better: "dependable",
    why: "You can rely on him when the work gets hard.",
  },
];

export const RECEPTIVE_STRENGTHS = [
  "You understand long conversations, articles, and podcasts without translating.",
  "You recognise precise words in context.",
  "You already have a feel for what sounds natural.",
];

export const PRODUCTIVE_TARGETS = [
  "Retrieving the right word while you speak or write.",
  "Choosing the precise word, not just a correct one.",
  "Collocations, register, and natural phrasing.",
  "Turning what you notice into what you can produce.",
];

export const LOOP_STEPS = [
  {
    id: "notice",
    title: "Notice",
    text: "Catch phrases you understand but would not produce yourself.",
  },
  {
    id: "capture",
    title: "Capture",
    text: "Save the chunk, its meaning, a collocation, and your own sentence.",
  },
  {
    id: "retrieve",
    title: "Retrieve",
    text: "Recall it from a cue — not by rereading a list.",
  },
  {
    id: "produce",
    title: "Produce",
    text: "Say it or write it in a real sentence about your life.",
  },
  {
    id: "correct",
    title: "Correct",
    text: "Use feedback to fix the vague word, the odd collocation, or the repeated error.",
  },
  {
    id: "reuse",
    title: "Reuse",
    text: "Bring it back in conversation and new writing until it feels like yours.",
  },
];

export const PHRASE_BANK_RULES = [
  "Learn chunks and collocations, not isolated synonyms.",
  "Write one sentence about your own life and say it aloud the same day.",
  "Review at day 1, 3, 7, 14, and 30: look only at the cue, recall the phrase, and say a full sentence.",
  "A word is not “learned” until you have used it spontaneously in speech or writing.",
];

export const PHRASE_BANK_EXAMPLE = {
  phrase: "a demanding schedule",
  meaning: "busy in a tiring way",
  collocations: "a demanding job / schedule / client",
  register: "neutral · slightly formal",
  sentence:
    "My new course has a demanding schedule, so I plan my week carefully.",
  cue: "demanding ___",
};

export const REVIEW_DAYS = ["Day 1", "Day 3", "Day 7", "Day 14", "Day 30"];

export const GOOD_NICE_UPGRADES = [
  {
    cue: "A good person",
    options: "kind, thoughtful, considerate, generous, principled",
  },
  {
    cue: "Good at something",
    options: "skilled at, competent at, capable, strong at",
  },
  {
    cue: "A sensible idea",
    options: "practical, sensible, promising, clever, sound",
  },
  {
    cue: "Good quality",
    options: "well-made, durable, reliable, sturdy",
  },
  {
    cue: "A tasty meal",
    options: "delicious, flavorful, filling, satisfying",
  },
  {
    cue: "An enjoyable book or film",
    options: "engaging, gripping, moving, entertaining, well-written",
  },
  {
    cue: "Pleasant weather",
    options: "mild, bright, crisp, pleasant",
  },
  {
    cue: "A warm person",
    options: "friendly, warm, approachable, polite, thoughtful",
  },
  {
    cue: "A comfortable place",
    options: "cozy, inviting, comfortable, charming",
  },
  {
    cue: "A kind gesture",
    options: "thoughtful, generous, kind",
  },
  {
    cue: "A tasteful design or outfit",
    options: "elegant, tasteful, clean, stylish",
  },
  {
    cue: "A supportive comment",
    options: "encouraging, supportive, thoughtful",
  },
];

export const GOOD_NICE_DRILL = [
  "Describe a person, place, meal, or memory for 60 seconds without good or nice.",
  "When you get stuck, say “I don’t have the word,” note the gap, and look it up afterwards.",
  "Review your transcript or recording: underline every good, nice, thing, stuff, very, and really.",
  "Upgrade at least half of them — then say the improved sentences aloud.",
];

export const EVERYDAY_SENTENCES = [
  {
    id: "morning",
    label: "Morning & routine",
    items: [
      {
        plain: "I woke up very late today.",
        better: "I overslept this morning.",
        note: "One precise verb replaces “very late”.",
      },
      {
        plain: "I have a lot of things to do today.",
        better: "My day is packed today.",
        note: "Packed = completely full, often in a tiring way.",
      },
      {
        plain: "I need to clean my room a bit.",
        better: "I need to tidy up my room.",
        note: "Tidy up is the everyday phrasal verb for small cleaning.",
      },
    ],
  },
  {
    id: "work",
    label: "Work & study",
    items: [
      {
        plain: "I have a lot of work to do.",
        better: "I’m swamped with work today.",
        note: "Swamped is informal and means overwhelmed with work.",
      },
      {
        plain: "I don’t understand this part.",
        better: "I’m stuck on this section.",
        note: "Stuck on = unable to get past a problem.",
      },
      {
        plain: "I will finish it as soon as possible.",
        better: "I’ll get it done by the end of the day.",
        note: "A real deadline sounds clearer than “as soon as possible”.",
      },
    ],
  },
  {
    id: "food",
    label: "Food & shopping",
    items: [
      {
        plain: "I want to eat something.",
        better: "I’m craving something spicy.",
        note: "Craving = a strong, specific desire for food.",
      },
      {
        plain: "This is too expensive.",
        better: "That’s a bit steep.",
        note: "Steep = expensive. Informal, so use it with friends.",
      },
      {
        plain: "I will take this one.",
        better: "I’ll go with this one.",
        note: "Go with = choose. It sounds more natural in a shop or café.",
      },
    ],
  },
  {
    id: "plans",
    label: "Plans & invitations",
    items: [
      {
        plain: "Do you want to come with me?",
        better: "Would you like to join me?",
        note: "Join me sounds more like an invitation than a question.",
      },
      {
        plain: "I am busy on Saturday.",
        better: "I’m tied up on Saturday.",
        note: "Tied up = busy and unable to do something else. Informal.",
      },
      {
        plain: "I will tell you later.",
        better: "I’ll let you know later.",
        note: "Let you know is the natural chunk for sharing news later.",
      },
    ],
  },
  {
    id: "feelings",
    label: "Feelings & opinions",
    items: [
      {
        plain: "I am very tired.",
        better: "I’m worn out.",
        note: "Worn out = exhausted after effort. Stronger than “very tired”.",
      },
      {
        plain: "I don’t care.",
        better: "It doesn’t bother me.",
        note: "Softer and less dismissive than “I don’t care”.",
      },
      {
        plain: "I feel bad for him.",
        better: "I really feel for him.",
        note: "Feel for someone = sympathise with their situation.",
      },
    ],
  },
  {
    id: "out",
    label: "Out & about",
    items: [
      {
        plain: "Where is the bus stop?",
        better: "Could you point me to the bus stop?",
        note: "Could you point me to… is a polite way to ask directions.",
      },
      {
        plain: "The traffic was very bad.",
        better: "We got stuck in traffic.",
        note: "Get stuck in traffic is the everyday phrase.",
      },
      {
        plain: "It is raining a lot.",
        better: "It’s pouring.",
        note: "Pouring = raining heavily. One word, vivid picture.",
      },
    ],
  },
];

export const GOOD_NICE_GUARDRAILS = [
  {
    title: "Don’t raid a thesaurus",
    body: "Use only words you would genuinely say and know how to place in a sentence. Precision beats decoration.",
  },
  {
    title: "Nice isn’t banned",
    body: "Keep nice when it is genuinely the best choice. Aim for a conscious choice, not a ban on the word.",
  },
];

export const DAILY_SESSIONS = {
  full: {
    id: "full",
    label: "Full session",
    range: "35–45 min",
    note: "The default. Protect this on most days.",
    blocks: [
      {
        id: "review",
        time: "5 min",
        title: "Review",
        body: "Recall five phrases from memory and say a sentence with each.",
      },
      {
        id: "harvest",
        time: "10–15 min",
        title: "Harvest",
        body: "Take three phrases from today’s reading or podcast and write your own sentence.",
      },
      {
        id: "output",
        time: "15–20 min",
        title: "Output",
        body: "Speak or write — alternate days. Use the three phrases you collected.",
      },
      {
        id: "close",
        time: "3 min",
        title: "Close",
        body: "Log one win, one gap, and tomorrow’s target.",
      },
    ],
  },
  minimum: {
    id: "minimum",
    label: "Minimum dose",
    range: "15 min",
    note: "For busy days. Keep the streak alive.",
    blocks: [
      {
        id: "review",
        time: "3 min",
        title: "Review",
        body: "Recall five phrases from memory, one sentence each.",
      },
      {
        id: "output",
        time: "7 min",
        title: "Output",
        body: "Record a quick answer or write 80 words using three target phrases.",
      },
      {
        id: "correct",
        time: "5 min",
        title: "Correct",
        body: "Fix or re-record one thing. Log one gap for tomorrow.",
      },
    ],
  },
};

export const SPEAKING_DAY = [
  "Choose a prompt: a place I’d take a visitor, a person I admire, a decision I changed my mind about, or the last podcast I heard.",
  "Record a 2-minute answer from three bullet-point cues — not a script.",
  "Transcribe 60 seconds.",
  "Mark vague words, long pauses, and repeated errors.",
  "Re-record a better 60–90 second version using 2–3 new phrases.",
];

export const WRITING_DAY = [
  "Write 100–150 words in one sitting without stopping: a review, an opinion, a summary, or a comparison.",
  "Use at least three target phrases.",
  "Edit for precision: replace vague words, check collocations, tighten sentences.",
  "Twice a week, get focused feedback and rewrite three weak sentences.",
];

export const SEPARATE_MODES =
  "Separate modes: in deliberate practice, slow down and search for the precise word. In real conversation, prioritise flow and review the recording afterwards. Don’t interrogate every sentence while you speak.";

export const WEEKLY_RHYTHM = [
  {
    when: "5 days / week",
    what: "Daily routine",
    detail: "Use the 15-minute minimum when the day is full.",
  },
  {
    when: "2× / week",
    what: "20-minute conversation",
    detail:
      "With a partner, tutor, or AI voice coach. Bring five target phrases and ask for feedback afterwards.",
  },
  {
    when: "1× / week",
    what: "Podcast retell",
    detail:
      "Listen to a 60-second clip, retell it in your own words, then compare what you said with the original.",
  },
  {
    when: "1× / week",
    what: "Deep session",
    detail:
      "Three-minute recorded monologue plus review and re-record; one 250-word piece with feedback and rewrite.",
  },
  {
    when: "1× / week",
    what: "Weekly review",
    detail:
      "Scorecard, prune the phrase bank, choose five phrases to keep using next week.",
  },
];

export const FEEDBACK_PROMPTS = [
  {
    id: "writing",
    title: "Writing feedback prompt",
    audience: "For a tutor or AI",
    prompt:
      "I’m working on precision, collocations, and register. Do not rewrite my whole text. Mark the five most important issues, give one natural alternative for each, and ask me to revise it myself. Then review my revision.",
  },
  {
    id: "speaking",
    title: "Speaking practice prompt",
    audience: "For an AI voice coach",
    prompt:
      "I’m practising precise, natural spoken English. Discuss this topic with me for 10 minutes and let me finish my answers. Afterwards, give me three natural word upgrades and two grammar corrections, then ask me to repeat the corrected sentences myself.",
  },
];

export const FEEDBACK_RULES = [
  "Always write or record your own version first.",
  "Ask for focused feedback, not a full rewrite.",
  "Keep an error log with no more than three recurring errors a week.",
  "Produce the revised version yourself — that is where the learning happens.",
];

export const ROADMAP = [
  {
    weeks: "Week 1",
    title: "Baseline and setup",
    points: [
      "Record three 2-minute speaking answers and write two 150-word samples.",
      "Count good/nice, vague words, and target phrases per 100 words.",
      "Build your first list of 10 replacements and start the daily loop.",
    ],
  },
  {
    weeks: "Weeks 2–3",
    title: "Precision",
    points: [
      "Do the 5-minute no-good/nice drill daily.",
      "Collect 15–20 active phrases and use them in speech and writing.",
    ],
  },
  {
    weeks: "Weeks 4–5",
    title: "Collocations and verbs",
    points: [
      "Learn chunks with verbs, not only adjectives.",
      "Retell audio and write opinion pieces; use phrases in new contexts.",
    ],
  },
  {
    weeks: "Weeks 6–7",
    title: "Nuance and register",
    points: [
      "Say the same idea casually, neutrally, and formally.",
      "Summarise, compare, and recommend — and reduce the errors you already know.",
    ],
  },
  {
    weeks: "Week 8",
    title: "Retest and reset",
    points: [
      "Repeat the same baseline tasks and compare your numbers.",
      "Keep the phrases that still feel useful; drop the rest.",
    ],
  },
];

export const SCORECARD = [
  {
    measure: "good/nice per 100 words",
    baseline: "Record it",
    week4: "Cut by half",
    week8: "Mostly intentional",
  },
  {
    measure: "Active phrases used spontaneously each week",
    baseline: "Record it",
    week4: "10+",
    week8: "20+",
  },
  {
    measure: "2-minute speaking",
    baseline: "Record it",
    week4: "Fewer long pauses",
    week8: "Finish with ≤3 long pauses, no script",
  },
  {
    measure: "Recurring errors",
    baseline: "Top 3",
    week4: "Reduce them",
    week8: "New top 3 only after the old ones are fixed",
  },
];

export const START_TODAY = [
  "Record two minutes on “A place I like and why.”",
  "Write a 150-word review of the last podcast or book you finished.",
  "Count how often good and nice appear in both.",
  "Pick your first 10 replacements from the lookup above.",
  "Put five of them into a 60-second re-recording of the same topic.",
];
