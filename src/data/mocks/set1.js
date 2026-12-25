// Mock Exam Set 1 — Baseline (Foundation)
// Original exam-style content authored for the Superior Sprint PTE Academic site.

const set1 = {
  id: "set1",
  number: 1,
  title: "Baseline",
  difficulty: "Foundation",
  blurb: "A full exam-shaped diagnostic. Sit it cold to see where the 10 days should go.",
  sections: {
    speaking: [
      {
        id: "m1-intro",
        type: "personal-intro",
        prompt:
          "Introduce yourself. Talk about your background, your studies or work, and why you are taking PTE Academic.",
      },
      {
        id: "m1-ra-1",
        type: "read-aloud",
        text:
          "Urban parks do more than decorate a city. They cool surrounding streets during summer, absorb rainwater that would otherwise flood drains, and give residents a free place to exercise. Cities that invest in well-maintained green space often report healthier communities and stronger local economies as a direct result of that investment.",
      },
      {
        id: "m1-ra-2",
        type: "read-aloud",
        text:
          "Every year, millions of tonnes of plastic waste reach the ocean, where sunlight and waves break it into tiny fragments. These particles are now found in sea ice, deep sediments and even drinking water. Scientists warn that the problem is growing faster than current cleanup efforts alone can now manage.",
      },
      {
        id: "m1-ra-3",
        type: "read-aloud",
        text:
          "The library of the ancient world was rarely a quiet place for solitary reading. Scholars gathered there to debate, copy manuscripts and listen to public lectures. Because books were scarce and expensive, knowledge spread mainly through conversation, and the library served as a social centre as much as an archive.",
      },
      {
        id: "m1-ra-4",
        type: "read-aloud",
        text:
          "During deep sleep, the brain replays the events of the day and strengthens newly formed memories. Researchers have shown that students who sleep well after studying recall more of what they learned than those who stay awake. This may explain why all-night revision before an examination so often produces disappointing results.",
      },
      {
        id: "m1-ra-5",
        type: "read-aloud",
        text:
          "Volcanoes form where molten rock rises from deep inside the Earth and breaks through the surface. Most sit near the edges of tectonic plates, where the crust is thin. Although eruptions can destroy settlements, volcanic soil is unusually fertile, which is why millions of people continue to farm on the slopes of active volcanoes.",
      },
      {
        id: "m1-ra-6",
        type: "read-aloud",
        text:
          "The invention of the printing press transformed Europe in the fifteenth century. Before it, a single book could take months to copy by hand and cost as much as a small house. Within fifty years, printing workshops had appeared in more than two hundred towns, driving down prices and widening access to ideas.",
      },
      {
        id: "m1-rs-1",
        type: "repeat-sentence",
        audio: [
          {
            voice: "Samantha",
            text: "Many coastal cities are now investing in wetlands to protect against flooding.",
          },
        ],
      },
      {
        id: "m1-rs-2",
        type: "repeat-sentence",
        audio: [
          {
            voice: "Daniel",
            text: "The lecture on Thursday will examine how cities manage their water supplies.",
          },
        ],
      },
      {
        id: "m1-rs-3",
        type: "repeat-sentence",
        audio: [
          {
            voice: "Karen",
            text: "Researchers recorded the highest temperatures ever measured in the region last summer.",
          },
        ],
      },
      {
        id: "m1-rs-4",
        type: "repeat-sentence",
        audio: [
          {
            voice: "Karen",
            text: "Most students find that reviewing their notes weekly improves their exam results.",
          },
        ],
      },
      {
        id: "m1-rs-5",
        type: "repeat-sentence",
        audio: [
          {
            voice: "Karen",
            text: "The museum's new exhibition explores the history of medicine from ancient times.",
          },
        ],
      },
      {
        id: "m1-rs-6",
        type: "repeat-sentence",
        audio: [
          {
            voice: "Samantha",
            text: "Economic growth in the region has slowed because of falling demand for exports.",
          },
        ],
      },
      {
        id: "m1-rs-7",
        type: "repeat-sentence",
        audio: [
          {
            voice: "Samantha",
            text: "Please submit your research proposal before the end of the month.",
          },
        ],
      },
      {
        id: "m1-rs-8",
        type: "repeat-sentence",
        audio: [
          {
            voice: "Daniel",
            text: "The professor suggested that we compare the two studies before drawing a conclusion.",
          },
        ],
      },
      {
        id: "m1-rs-9",
        type: "repeat-sentence",
        audio: [
          {
            voice: "Karen",
            text: "Public transport networks are being expanded to reduce traffic congestion in the city.",
          },
        ],
      },
      {
        id: "m1-rs-10",
        type: "repeat-sentence",
        audio: [
          {
            voice: "Karen",
            text: "A balanced diet and regular exercise can significantly lower the risk of heart disease.",
          },
        ],
      },
      {
        id: "m1-di-1",
        type: "describe-image",
        visual: {
          kind: "bar",
          title: "Public transport trips per person per year, selected cities",
          caption: "Source: City Transport Survey, 2025",
          unit: "trips",
          labels: ["Singapore", "Tokyo", "Berlin", "Sydney", "Houston"],
          series: [{ name: "Trips per person", values: [156, 142, 118, 96, 54] }],
        },
      },
      {
        id: "m1-di-2",
        type: "describe-image",
        visual: {
          kind: "line",
          title: "Household recycling rate, 2018–2023",
          caption: "Percentage of household waste recycled",
          unit: "%",
          labels: ["2018", "2019", "2020", "2021", "2022", "2023"],
          series: [
            { name: "North district", values: [32, 35, 39, 44, 48, 52] },
            { name: "South district", values: [28, 29, 31, 34, 36, 38] },
          ],
        },
      },
      {
        id: "m1-di-3",
        type: "describe-image",
        visual: {
          kind: "pie",
          title: "Electricity generation by source, 2025",
          caption: "Share of total generation",
          unit: "%",
          labels: ["Coal", "Gas", "Hydro", "Wind", "Solar"],
          series: [{ name: "Share of generation", values: [38, 24, 16, 13, 9] }],
        },
      },
      {
        id: "m1-di-4",
        type: "describe-image",
        visual: {
          kind: "table",
          title: "Average weekly study hours by subject",
          caption: "Survey of 1,200 first-year students",
          columns: ["Subject", "Lectures", "Independent study", "Total"],
          rows: [
            ["Engineering", "14", "21", "35"],
            ["Medicine", "18", "24", "42"],
            ["History", "9", "16", "25"],
            ["Economics", "12", "18", "30"],
          ],
        },
      },
      {
        id: "m1-di-5",
        type: "describe-image",
        visual: {
          kind: "process",
          title: "How a city recycles used glass",
          caption: "From street bin to new bottle",
          steps: [
            "Collection from street bins",
            "Sorting by colour",
            "Crushing into fine cullet",
            "Melting in a furnace",
            "Moulding new bottles and jars",
            "Distribution to retailers",
          ],
        },
      },
      {
        id: "m1-rl-1",
        type: "retell-lecture",
        topic: "The urban heat island effect and how cities can reduce it",
        audio: [
          {
            voice: "Daniel",
            text:
              "Good morning. Today I want to look at why cities are often several degrees warmer than the countryside around them. This difference is called the urban heat island effect, and it has three main causes. First, dark surfaces such as asphalt and concrete absorb sunlight and release it slowly at night, so the city never cools down properly. Second, there is less vegetation, which means fewer plants are evaporating water and cooling the air. Third, tall buildings trap heat between them and reduce the flow of wind. The consequences are serious. During heatwaves, hospitals in densely built areas see more cases of heat exhaustion, and electricity demand rises as people switch on air conditioning. But the good news is that cities can act. Planting trees along streets, painting roofs white and creating small parks can lower local temperatures by two or three degrees, which is why many planners now treat shade as essential infrastructure.",
          },
        ],
      },
      {
        id: "m1-rl-2",
        type: "retell-lecture",
        topic: "How honeybees communicate the location of food through dance",
        audio: [
          {
            voice: "Karen",
            text:
              "Today's lecture is about one of the most remarkable communication systems in the animal kingdom: the dance of the honeybee. When a worker bee finds a rich source of nectar, she returns to the hive and performs a figure-eight movement on the honeycomb. The angle of the dance relative to the sun tells the other bees which direction to fly, while the duration of the dance indicates how far away the food is. One second of dancing, roughly speaking, corresponds to a kilometre of flight. What's fascinating is that bees can adjust for the movement of the sun over the course of the day, so their instructions remain accurate even hours later. Researchers have tested this by moving food sources and watching how the bees changed their dance. The discovery won a Nobel Prize in the nineteen seventies, and it changed how we think about animal intelligence, showing that even a tiny brain can process and share complex spatial information.",
          },
        ],
      },
      {
        id: "m1-asq-1",
        type: "answer-short",
        audio: [
          {
            voice: "Karen",
            text: "What is the name of the gas that plants absorb from the air during photosynthesis?",
          },
        ],
        answer: "Carbon dioxide",
        explanation:
          "Photosynthesis uses carbon dioxide and water to produce glucose and oxygen, so carbon dioxide is the gas absorbed from the air.",
      },
      {
        id: "m1-asq-2",
        type: "answer-short",
        audio: [
          {
            voice: "Daniel",
            text: "A person who studies the weather and prepares forecasts is known as what?",
          },
        ],
        answer: "A meteorologist",
        explanation:
          "A meteorologist studies the atmosphere and weather patterns and uses that knowledge to produce forecasts.",
      },
      {
        id: "m1-asq-3",
        type: "answer-short",
        audio: [
          {
            voice: "Samantha",
            text: "What do we call the process by which water changes from a liquid into a gas?",
          },
        ],
        answer: "Evaporation",
        explanation:
          "Evaporation is the change of state in which water absorbs heat and becomes water vapour.",
      },
      {
        id: "m1-asq-4",
        type: "answer-short",
        audio: [
          {
            voice: "Karen",
            text: "In a library, what term describes a book that cannot be borrowed and must be read on site?",
          },
        ],
        answer: "A reference book",
        explanation:
          "Reference books are kept for consultation in the library rather than borrowed, so they can be used on site by any reader.",
      },
      {
        id: "m1-asq-5",
        type: "answer-short",
        audio: [
          {
            voice: "Karen",
            text: "What is the imaginary line around the middle of the Earth that divides it into two hemispheres?",
          },
        ],
        answer: "The equator",
        explanation:
          "The equator is the imaginary line at zero degrees latitude that circles the Earth midway between the poles.",
      },
      {
        id: "m1-sgd-1",
        type: "summarize-group-discussion",
        topic: "Whether university lectures should be recorded and posted online",
        audio: [
          {
            speaker: "Dr. Lena Ortiz",
            voice: "Samantha",
            text:
              "Let's start with the question our faculty raised last month: should all lectures be recorded and posted online? Tom, you ran the pilot in your economics course. What did you find?",
          },
          {
            speaker: "Tom Becker",
            voice: "Daniel",
            text:
              "Honestly, I was sceptical at first, but the recordings helped more than I expected. Attendance didn't drop, and students who missed class through illness could catch up. What surprised me was that the strongest students used the recordings to review difficult sections.",
          },
          {
            speaker: "Dr. Lena Ortiz",
            voice: "Samantha",
            text: "So your view is that the benefits outweigh the risks.",
          },
          {
            speaker: "Tom Becker",
            voice: "Daniel",
            text:
              "Yes, with one condition. Release the recordings only after the live session, otherwise some students will simply stop coming.",
          },
          {
            speaker: "Priya Nair",
            voice: "Karen",
            text:
              "I take a different view. My concern is classroom discussion. In my seminars, students only speak freely because they trust that what they say won't be played back weeks later. If every session is recorded, quieter students become even more reluctant to contribute.",
          },
          {
            speaker: "Dr. Lena Ortiz",
            voice: "Samantha",
            text: "So is the problem the recording itself, or the way it is used?",
          },
          {
            speaker: "Priya Nair",
            voice: "Karen",
            text:
              "Mostly the way it's used. I'd be comfortable with audio only, or with recordings deleted after a month. What I object to is a permanent public archive of every word.",
          },
          {
            speaker: "Tom Becker",
            voice: "Daniel",
            text:
              "I can see that for seminars. Our pilot was restricted to large lectures, where there's very little back-and-forth anyway. Perhaps the policy should depend on the format.",
          },
          {
            speaker: "Dr. Lena Ortiz",
            voice: "Samantha",
            text:
              "That sounds like a sensible middle ground. Recorded lectures for large classes, and no recording, or short-term audio, for small discussions. Priya, could you live with that?",
          },
          {
            speaker: "Priya Nair",
            voice: "Karen",
            text:
              "Yes, provided students are told clearly at the start of each course, and provided the recordings aren't used to monitor attendance. Agreed, Tom?",
          },
          {
            speaker: "Tom Becker",
            voice: "Daniel",
            text: "Agreed. That seems like a workable compromise.",
          },
        ],
      },
      {
        id: "m1-sgd-2",
        type: "summarize-group-discussion",
        topic: "Whether urban beekeeping benefits the environment",
        audio: [
          {
            speaker: "Dr. Hannah Cole",
            voice: "Daniel",
            text:
              "Today we're looking at the rise of urban beekeeping and whether keeping hives on city rooftops actually helps the environment. Samir, you've studied pollinator populations in several cities.",
          },
          {
            speaker: "Samir Patel",
            voice: "Karen",
            text:
              "Thanks, Hannah. The evidence is mixed. Hives raise public awareness of pollinators, and city honey can be surprisingly good. But the number of hives has grown so quickly in some cities that managed honeybees now compete with wild bees for the same flowers. Wild bees are the ones we should really worry about, because they pollinate many plants that honeybees ignore.",
          },
          {
            speaker: "Dr. Hannah Cole",
            voice: "Daniel",
            text: "So more hives doesn't automatically mean more pollination.",
          },
          {
            speaker: "Samir Patel",
            voice: "Karen",
            text:
              "Exactly. In one study, areas with the highest hive density had fewer species of wild bee than areas with no hives at all.",
          },
          {
            speaker: "Grace Liu",
            voice: "Samantha",
            text:
              "I agree with Samir about the competition, but I wouldn't dismiss beekeeping entirely. The problem is that we treat it as a stand-alone solution. If a company installs six hives but covers its roof with gravel and keeps the surrounding streets free of plants, it's mostly a public relations exercise. The hives would do far more good if the same building also planted flowering trees and left part of its lawn unmown.",
          },
          {
            speaker: "Dr. Hannah Cole",
            voice: "Daniel",
            text: "So the value depends on what comes with the hives.",
          },
          {
            speaker: "Grace Liu",
            voice: "Samantha",
            text:
              "Yes, and on the species. Some beekeepers are now keeping stingless native bees, which are far less competitive with local wild populations and still do useful work in gardens.",
          },
          {
            speaker: "Samir Patel",
            voice: "Karen",
            text:
              "That's true. And I'd add that simply planting more flowers, even in small patches along roads and railway lines, is probably the cheapest way to support all pollinators, not just the ones that make honey.",
          },
          {
            speaker: "Dr. Hannah Cole",
            voice: "Daniel",
            text:
              "So we seem to agree that the hives themselves are neither the problem nor the answer. The real question is how much good habitat we provide around them. That seems like a useful note to finish on.",
          },
        ],
      },
      {
        id: "m1-rts-1",
        type: "respond-to-situation",
        situation:
          "You are a first-year student and you will miss tomorrow's biology laboratory session because you have a medical appointment. You need the lab notes and want to know how to submit the assignment by Friday. Leave a voicemail for your lecturer, Dr. Patel.",
        audio: [
          {
            voice: "Samantha",
            text:
              "You are a first-year student and you will miss tomorrow's biology laboratory session because you have a medical appointment. You need the lab notes and want to know how to submit the assignment by Friday. Leave a voicemail for your lecturer, Dr. Patel.",
          },
        ],
      },
      {
        id: "m1-rts-2",
        type: "respond-to-situation",
        situation:
          "You are sharing an apartment with a friend, and the electricity bill is much higher than usual this month. You think an old heater is responsible. Ask your roommate to help you check the appliance this evening and suggest calling the landlord if it is faulty.",
        audio: [
          {
            voice: "Daniel",
            text:
              "You are sharing an apartment with a friend, and the electricity bill is much higher than usual this month. You think an old heater is responsible. Ask your roommate to help you check the appliance this evening and suggest calling the landlord if it is faulty.",
          },
        ],
      },
    ],
    writing: [
      {
        id: "m1-swt-1",
        type: "summarize-written-text",
        sourceTitle: "Why Cities Are Restoring Their Wetlands",
        text:
          "Many cities built along rivers have traditionally treated water as an enemy to be channelised. Concrete embankments and underground drains move floodwater out of the city as quickly as possible, and for much of the twentieth century this engineering approach seemed successful. Yet as storms have become more intense, engineers have begun to question whether walls and pipes alone can protect growing populations. A growing movement now argues that restoring natural wetlands is a cheaper and more effective defence. Wetlands absorb rainfall like a sponge, holding water in the soil and releasing it slowly over days rather than hours. A single hectare of healthy marsh can store thousands of cubic metres of floodwater, reducing the peak flow that reaches city streets. Unlike concrete walls, wetlands are also cheap to maintain, because plants and micro-organisms break down pollutants naturally and the system repairs itself over time. The benefits go beyond flooding. Wetlands create habitat for birds, fish and insects, which is valuable in cities where green space is scarce. They also offer popular spaces for walking and education, raising property values nearby. Critics note that wetlands require land that could be used for housing, and that they work best on a large scale. Even so, several cities have shown that carefully designed wetlands can fit alongside new development. The argument for restoration is therefore not simply romantic: it is practical, economical and increasingly urgent.",
      },
      {
        id: "m1-swt-2",
        type: "summarize-written-text",
        sourceTitle: "The Hidden Machinery of Habit",
        text:
          "Most people believe that breaking a bad habit is a matter of willpower, yet research on behaviour suggests otherwise. Habits are mental shortcuts: when a familiar cue appears, the brain automatically runs a learned routine because it expects a reward. After repetition, this loop becomes so efficient that the behaviour continues with little conscious thought. That is why people drive home on autopilot or reach for a snack whenever they sit down to watch television. The implication is important. Attempts to change habits that rely on determination alone usually fail, because willpower is unreliable and the old cues remain. Effective interventions therefore focus on altering the environment and the cue rather than the person's character. Studies have found that removing unhealthy snacks from visible kitchen counters, for example, changes eating behaviour more strongly than repeated warnings. In workplaces, placing stairs near entrances and designing them to look attractive encourages walking more successfully than posters about exercise. Similarly, people who want to read more often succeed by leaving a book on the pillow rather than by intending to try harder. Habit change is slow. Replacements must be convenient and rewarding, and lapses should be expected. Yet the evidence suggests that simple, repeated adjustments to our surroundings can reshape behaviour more reliably than willpower alone.",
      },
      {
        id: "m1-essay",
        type: "write-essay",
        prompt:
          "Write a 200–300 word essay on the following topic: Some people believe that remote work harms young employees, while others think it offers them a better work-life balance. Discuss both views and give your opinion.",
      },
    ],
    reading: [
      {
        id: "m1-fibd-1",
        type: "fib-dropdown",
        text:
          "The modern bicycle was not an overnight [1]. Its earliest ancestor, the velocipede, had no pedals, so riders pushed themselves along with their feet. In the eighteen sixties, pedals were attached directly to the front wheel, which made the machine faster but [2]; falls from a great height were common. Engineers therefore looked for a safer [3], and in the eighteen eighties the chain-driven rear wheel appeared, [4] by a much lower frame. Pneumatic tyres soon improved comfort further. By the end of the century, cycling had become a [5] form of transport for workers, and campaigners argued that it gave women greater [6].",
        blanks: [
          { options: ["invention", "decision", "solution", "production"], answer: 0 },
          { options: ["popular", "familiar", "unstable", "affordable"], answer: 2 },
          { options: ["material", "journey", "design", "advertisement"], answer: 2 },
          { options: ["replaced", "accompanied", "completed", "avoided"], answer: 1 },
          { options: ["occasional", "expensive", "difficult", "widespread"], answer: 3 },
          { options: ["responsibility", "independence", "isolation", "obedience"], answer: 1 },
        ],
      },
      {
        id: "m1-fibd-2",
        type: "fib-dropdown",
        text:
          "Ocean currents move enormous quantities of heat around the planet. The best known system, sometimes called the great conveyor belt, begins in the North Atlantic, where cold, salty water [1] to the ocean floor. This dense water then flows south through the Atlantic and spreads around Antarctica. Elsewhere, warm surface water moves in the [2] direction, releasing heat into the atmosphere as it travels. Scientists believe that this circulation keeps northern Europe several degrees warmer than its latitude would [3] allow. Recent measurements suggest, however, that the system is [4], possibly because melting ice is diluting the salt content of the northern seas. A slower conveyor could [5] rainfall patterns across whole continents, which is why climate models now pay close attention to the [6] circulation.",
        blanks: [
          { options: ["rises", "sinks", "expands", "freezes"], answer: 1 },
          { options: ["same", "similar", "opposite", "upward"], answer: 2 },
          { options: ["always", "otherwise", "never", "already"], answer: 1 },
          { options: ["strengthening", "stabilising", "weakening", "disappearing"], answer: 2 },
          { options: ["alter", "preserve", "predict", "ignore"], answer: 0 },
          { options: ["oceanic", "solar", "annual", "coastal"], answer: 0 },
        ],
      },
      {
        id: "m1-fibd-3",
        type: "fib-dropdown",
        text:
          "Museums are expensive to run, and debate often [1] on who should pay for them. Several countries have made national museums free to enter, arguing that public collections should be [2] to everyone. Supporters claim that admission charges discourage exactly the visitors museums most want to attract: young people, families and those on low incomes. Critics, however, [3] that free entry hides the true cost, and that governments rarely [4] institutions for the lost ticket income. Research on museum visits produces a mixed picture. Free admission does increase the number of first-time visitors, but it does not necessarily [5] the audience, because people who already feel at home in museums are the ones most likely to take advantage of a free afternoon.",
        blanks: [
          { options: ["relies", "centres", "falls", "agrees"], answer: 1 },
          { options: ["visible", "valuable", "accessible", "profitable"], answer: 2 },
          { options: ["announce", "mention", "counter", "protest"], answer: 2 },
          { options: ["reward", "refund", "compensate", "support"], answer: 2 },
          { options: ["diversify", "advertise", "monitor", "simplify"], answer: 0 },
        ],
      },
      {
        id: "m1-fibd-4",
        type: "fib-dropdown",
        text:
          "Teenagers are often described as lazy because they struggle to get out of bed in the morning. Biology tells a different story. At puberty, the body's internal [1] shifts later by up to two hours, so most teenagers cannot fall asleep before eleven at night. Schools that start at eight therefore ask adolescents to learn when their brains are still in a [2] state. The consequences go beyond grogginess. Chronic sleep [3] is associated with poorer concentration, weaker memory and lower grades. Some districts have responded by moving the first bell to half past eight or later, and early results are [4]: attendance rises and car accidents involving teenage drivers decline. Critics worry about the cost of changing bus timetables and after-school activities, but supporters argue that the [5] to health and learning easily outweigh the inconvenience, particularly when the change is [6] gradually.",
        blanks: [
          { options: ["clock", "calendar", "battery", "alarm"], answer: 0 },
          { options: ["creative", "drowsy", "cheerful", "aggressive"], answer: 1 },
          { options: ["deprivation", "enrichment", "improvement", "activity"], answer: 0 },
          { options: ["surprising", "worrying", "encouraging", "temporary"], answer: 2 },
          { options: ["damages", "benefits", "treatments", "requirements"], answer: 1 },
          { options: ["introduced", "postponed", "rejected", "repeated"], answer: 0 },
        ],
      },
      {
        id: "m1-fibd-5",
        type: "fib-dropdown",
        text:
          "Roughly seven thousand languages are spoken today, but linguists estimate that half of them may [1] within a century. The main cause is not hostility but economics: parents encourage children to learn the dominant language because it offers better access to education and jobs. When a language stops being spoken at home, its [2] can be rapid, even if dictionaries and recordings survive. Why should this matter? Languages are not simply different sets of words; each one contains a unique way of [3] knowledge, from the names of medicinal plants to the details of local ecosystems. Some communities have therefore begun immersion programmes in which children learn the ancestral language for several hours a day. These efforts are [4] compared with the scale of the loss, but they show that a language can be brought back into daily use when families and schools act together. Even when full [5] proves impossible, recording elders' speech preserves valuable evidence for future research.",
        blanks: [
          { options: ["disappear", "compete", "merge", "return"], answer: 0 },
          { options: ["growth", "decline", "translation", "popularity"], answer: 1 },
          { options: ["ignoring", "discovering", "organising", "replacing"], answer: 2 },
          { options: ["impressive", "unnecessary", "modest", "equal"], answer: 2 },
          { options: ["revival", "punishment", "payment", "training"], answer: 0 },
        ],
      },
      {
        id: "m1-mcqm-r-1",
        type: "mcq-multiple",
        text:
          "Predictions that digital screens would make printed books obsolete have not come true. Sales of physical books have remained steady, while e-readers have settled into a modest share of the market. Analysts offer several explanations. For many readers, a printed book offers a pause from screens and notifications, and research on comprehension suggests that people absorb long texts slightly better on paper, especially when they need to navigate back and forth. Print also carries emotional and social value: a bookshelf displays identity, and books are popular gifts. Publishers, for their part, have found that physical and digital formats reinforce each other, since a reader who enjoys an author in one format often buys another title in the other. None of this means that digital reading is in retreat. It remains dominant for short texts, travel and instant purchases. The more accurate conclusion is that the two formats have divided into different roles rather than one replacing the other, and publishers now plan for both.",
        prompt: "According to the passage, which of the following are given as reasons why printed books have remained popular?",
        options: [
          "A printed book offers readers a break from screens.",
          "Printing costs have fallen sharply in recent years.",
          "A bookshelf can communicate a reader's identity.",
          "E-readers have been withdrawn from most markets.",
          "Physical and digital formats can encourage sales of each other.",
        ],
        answers: [0, 2, 4],
        explanation:
          "The passage cites the pause from screens, the way a bookshelf displays identity, and the fact that the two formats reinforce each other; it says nothing about falling printing costs or e-readers being withdrawn.",
      },
      {
        id: "m1-reorder-1",
        type: "reorder-paragraph",
        paragraphs: [
          "Public libraries were once judged mainly by the size of their book collections, but in many cities that measure has become less meaningful.",
          "As online information became easier to find at home, librarians began to notice that visitors were seeking something else: a quiet space, reliable internet and help with complex forms.",
          "Many responded by redesigning their buildings, adding study rooms, job-search services and evening classes alongside the traditional shelves.",
          "These changes have not pleased every reader, yet borrowing figures in well-funded districts show that libraries remain among the most trusted public institutions.",
        ],
        explanation:
          "The first paragraph introduces the topic and the phrase 'that measure'; the second explains the shift in visitors' needs, the third shows how librarians ('Many') responded, and the fourth evaluates the outcome with 'These changes'.",
      },
      {
        id: "m1-reorder-2",
        type: "reorder-paragraph",
        paragraphs: [
          "Before the nineteen fifties, loading a cargo ship was slow, expensive work in which dockworkers carried goods on and off piece by piece.",
          "An American trucking entrepreneur proposed a simpler idea: pack goods into standard steel boxes that could move from truck to ship without being unpacked.",
          "The boxes, now called containers, allowed a ship to be loaded in hours rather than days, and ports that adopted them quickly gained an advantage.",
          "Because the boxes were the same size everywhere, cranes and trucks could be designed once and used across the world, lowering the cost of moving almost everything.",
          "The result was a global trading system in which manufactured goods travelled cheaply between continents, and port cities that refused to adapt lost their former importance.",
        ],
        explanation:
          "The sequence moves from the problem (slow manual loading), to the proposed box system, to its immediate effect on shipping, to the standardisation that followed, and finally to the global consequence introduced by 'The result'.",
      },
      {
        id: "m1-fibdd-1",
        type: "fib-drag-drop",
        text:
          "Greenhouse gases make the Earth [1] rather than freezing. They let sunlight pass through the atmosphere to warm the surface, but they [2] some of the heat that would otherwise escape into space. The natural greenhouse effect keeps the planet about thirty degrees warmer than it would be without the greenhouse effect. The problem today is that human activities, especially burning coal, oil and gas, have [3] the concentration of these gases. As a result, more heat is retained, and global average temperatures are rising. Scientists measure changes in [4] carbon dioxide at remote stations, far from local pollution. Evidence from ice cores shows that current levels are higher than at any time in hundreds of thousands of years. Reducing emissions while protecting living standards is therefore one of the most [5] challenges facing governments.",
        bank: ["habitable", "trap", "increased", "atmospheric", "pressing", "release", "ancient"],
        answers: ["habitable", "trap", "increased", "atmospheric", "pressing"],
        explanation:
          "Greenhouse gases keep the planet habitable, trap outgoing heat, and have increased in concentration; 'atmospheric' describes carbon dioxide and 'pressing' collocates with 'challenges'.",
      },
      {
        id: "m1-fibdd-2",
        type: "fib-drag-drop",
        text:
          "When a virus enters the body, the immune system does not always act [1]. It needs time to recognise the invader and produce antibodies. A vaccine works by presenting a harmless part of the virus in [2], so that the body can prepare its defences without the danger of a real infection. If the virus returns later, memory cells respond so [3] that the illness is often prevented altogether. The same principle has been used to control diseases such as smallpox and polio, which once killed millions. [4], vaccines only protect a population when enough people receive them, because fewer people then become able to [5] the infection to others. This effect, known as herd immunity, is [6] important for newborn babies and patients whose immune systems are weak.",
        bank: [
          "immediately",
          "advance",
          "rapidly",
          "However",
          "transmit",
          "especially",
          "slowly",
          "rarely",
          "prevent",
        ],
        answers: ["immediately", "advance", "rapidly", "However", "transmit", "especially"],
        explanation:
          "The immune system does not act immediately, vaccines prepare the body in advance, memory cells respond rapidly, 'However' signals the contrast, and people transmit infection; 'especially' intensifies the point about vulnerable groups.",
      },
      {
        id: "m1-fibdd-3",
        type: "fib-drag-drop",
        text:
          "Many cities now count trees as part of their public [1] rather than as decoration. A mature street tree can shade a building enough to reduce air-conditioning costs, and it absorbs pollutants that would otherwise reach residents' lungs. Trees also slow the [2] of rainwater into storm drains, reducing floods during heavy storms. Yet urban trees are under [3] from construction, disease and drought. Cities that plan carefully choose species suited to the local climate and give each tree enough soil for its roots to [4]. They also [5] for long-term maintenance, because a neglected young tree rarely survives to provide shade. The benefits arrive slowly, but they last for decades.",
        bank: ["infrastructure", "flow", "pressure", "spread", "budget", "decline", "instant"],
        answers: ["infrastructure", "flow", "pressure", "spread", "budget"],
        explanation:
          "Trees function as public infrastructure, slow the flow of rainwater, come under pressure, need soil for roots to spread, and cities must budget for maintenance; 'decline' and 'instant' fit neither grammar nor meaning.",
      },
      {
        id: "m1-fibdd-4",
        type: "fib-drag-drop",
        text:
          "Archaeologists cannot read dates from the ground itself, so they [1] on several independent methods. The most familiar is radiocarbon dating, which measures the decay of carbon in organic materials such as bone or wood. Because that decay happens at a steady [2], the remaining carbon indicates how long ago the organism died. A second method examines the layers of soil: objects found deeper are usually [3], provided the layers have not been disturbed by later building work. Pottery styles and coins can also suggest an age that is [4], although they date a site no more precisely than the period when such objects were in circulation. The most [5] conclusions come when several techniques agree, as each one has its own [6].",
        bank: [
          "rely",
          "rate",
          "older",
          "approximate",
          "reliable",
          "limitations",
          "newer",
          "guaranteed",
          "decorative",
        ],
        answers: ["rely", "rate", "older", "approximate", "reliable", "limitations"],
        explanation:
          "Archaeologists rely on several methods; decay occurs at a steady rate; deeper objects are older; pottery gives an approximate age; agreement makes conclusions reliable, since each technique has limitations.",
      },
      {
        id: "m1-mcqs-r-1",
        type: "mcq-single",
        text:
          "The placebo effect, long dismissed as a nuisance, is now taken seriously by researchers. When patients receive an inactive treatment but believe it may help, many report real reductions in pain, nausea and fatigue. Brain imaging suggests that this is not merely politeness: expectations can trigger the release of natural pain-relieving chemicals. The effect is strongest for symptoms that patients themselves report, such as pain or anxiety, and weaker for objective measures like blood-test results. This does not mean that fake treatments cure disease. Antibiotics still kill bacteria whether or not the patient expects them to. Yet it does mean that the ritual of care matters: a doctor's manner, the colour of a pill and even the price attached to a treatment can all shape how much benefit a patient feels.",
        prompt: "What does the passage suggest about the placebo effect?",
        options: [
          "It works mainly on conditions measured by blood tests.",
          "It can relieve some symptoms by changing patients' expectations.",
          "It cures diseases as effectively as conventional drugs.",
          "It is best explained by patients trying to please their doctors.",
        ],
        answer: 1,
        explanation:
          "The passage states that expectations can trigger natural pain-relieving chemicals and reduce reported symptoms, while explicitly denying that placebos cure disease or are merely politeness; it also says the effect is weaker for blood-test measures.",
      },
    ],
    listening: [
      {
        id: "m1-sst-1",
        type: "summarize-spoken-text",
        topic: "Handwritten notes versus laptop notes in university lectures",
        audio: [
          {
            voice: "Daniel",
            text:
              "Many universities now assume that laptops are simply a faster way to take notes, but a series of classroom experiments suggests that the pen may still have an advantage. In one study, students watched the same lecture and were randomly assigned to type or write their notes. The laptop group recorded more words, almost verbatim, yet when both groups were tested a week later on factual questions and on questions requiring them to explain concepts, the handwritten group performed better, particularly on the conceptual questions. The researchers argue that writing by hand is slower, and that this limitation is actually useful. Because students cannot capture everything, they must listen, select and rephrase, which forces them to notice structure and meaning. Typing encourages shallow transcription. The finding does not mean that laptops are harmful in every setting; for some subjects, and for students with particular needs, they remain valuable. But it does suggest that the tool shapes the thinking, and that speed is not the same as understanding.",
          },
        ],
      },
      {
        id: "m1-sst-2",
        type: "summarize-spoken-text",
        topic: "Urban subsidence caused by groundwater extraction",
        audio: [
          {
            voice: "Samantha",
            text:
              "Today I want to talk about a hazard that is easy to ignore because it happens so slowly: the sinking of the land beneath our cities. Several large coastal cities have sunk by tens of centimetres over the past century, and in some places by several metres. The main cause is usually the extraction of groundwater. As cities grow, they pump more water from the aquifers below them, and the soft sediments left behind compact under the weight of the buildings above. The process is gradual, but its consequences are not: streets crack, pipelines break and the risk of flooding rises, because the city sits lower relative to the sea. The encouraging news is that subsidence is largely preventable. Cities that have moved heavy industry away from groundwater and recycled their water have seen the rate of sinking slow dramatically. The lesson is that the ground under a city is not a fixed foundation. It responds to how we manage resources above it, and careful planning can keep it stable.",
          },
        ],
      },
      {
        id: "m1-mcqm-l-1",
        type: "mcq-multiple",
        audio: [
          {
            voice: "Karen",
            text:
              "Over the past thirty years, beavers have been reintroduced to hundreds of rivers across Europe, and ecologists are now studying what happens to the landscape around them. Beavers build dams that slow the flow of streams, creating chains of small ponds. These ponds trap soil washed down from farmland, store water during dry summers and provide habitat for insects, amphibians and fish. In one river catchment, researchers recorded sixteen species of dragonfly where there had been only four before the dams appeared. The dams can also reduce flooding downstream by holding back water after heavy rain. Not everyone is pleased. Farmers complain when ponds flood valuable fields, and some anglers fear that dams will block the movement of migratory fish. Managers have therefore begun to pair reintroductions with small payments to landowners and with devices that keep water levels within agreed limits.",
          },
        ],
        prompt: "What benefits of beaver reintroduction does the speaker mention?",
        options: [
          "Their dams store water and can reduce flooding downstream.",
          "They filter fertiliser directly out of river water.",
          "They make streams flow faster during dry summers.",
          "Their ponds support a wider variety of species.",
          "They provide food for migratory fish.",
        ],
        answers: [0, 3],
        explanation:
          "The speaker says beaver ponds store water in dry summers, provide habitat that raised dragonfly species from four to sixteen, and reduce flooding downstream; no filtering of fertiliser, faster flow or food for fish is mentioned.",
      },
      {
        id: "m1-mcqm-l-2",
        type: "mcq-multiple",
        audio: [
          {
            voice: "Samantha",
            text:
              "Since about twenty twenty, a number of companies have experimented with a four-day working week at the same pay. The early evidence is cautiously encouraging. In one trial involving more than sixty firms, most reported that output stayed level or improved, while staff reported lower stress and fewer days taken off sick. The companies that did best tended to make three changes rather than simply cutting a day. They shortened meetings, gave teams more control over their own schedules, and measured results instead of hours spent at a desk. There are limits, however. The model is easier to introduce in offices than in hospitals, restaurants and factories, where a person's presence is tied to a shift. Some firms also found the first few months difficult. The lesson seems to be that the number of days matters less than how work is organised.",
          },
        ],
        prompt: "According to the speaker, what did the most successful companies in the trial do?",
        options: [
          "They reduced salaries in proportion to the shorter week.",
          "They cut the number and length of meetings.",
          "They gave teams greater control over their schedules.",
          "They asked staff to work longer shifts.",
          "They tracked hours at desks more closely.",
        ],
        answers: [1, 2],
        explanation:
          "The speaker lists three practices of the best-performing firms: shorter meetings, more team control over schedules, and measuring results rather than desk hours; salaries were unchanged and desk hours were not tracked more closely.",
      },
      {
        id: "m1-fibl-1",
        type: "fib-type-in",
        text:
          "Fresh water is scarce in many dry coastal regions, so some governments turn to the sea. Desalination plants force seawater through membranes that remove salt, producing water that is safe to drink. The process is [1], however, because it demands large amounts of energy. Engineers are trying to reduce this cost by combining desalination with solar power. A newer approach also recovers valuable minerals from the leftover salty water, turning a waste product into an additional source of [2].",
        audio: [
          {
            voice: "Karen",
            text:
              "Coastal cities in dry parts of the world are increasingly looking to the sea for their drinking water. A modern desalination plant pushes seawater through extremely fine membranes that hold back the salt, leaving water that is clean and safe. The technology works reliably, but it is expensive, mainly because pumping water at high pressure uses a great deal of electricity. Some plants are now powered by solar farms, which cuts running costs during the day. Engineers have also found that the concentrated salty water left behind contains useful minerals such as magnesium. Selling these minerals creates an additional source of income, and it reduces the amount of waste that must be pumped back into the sea.",
          },
        ],
        answers: ["expensive", "income"],
        explanation:
          "The recording says the process is 'expensive' because of its energy demand and that selling recovered minerals creates an additional source of 'income'.",
      },
      {
        id: "m1-fibl-2",
        type: "fib-type-in",
        text:
          "Scientific research increasingly depends on members of the public. In citizen science projects, [1] collect observations of birds, insects or weather and send them to professional researchers. The approach allows scientists to gather data across vast areas and long periods at modest cost. Its weakness is that amateurs may record observations inconsistently, so projects provide clear instructions, photographs and simple training to keep the data [2]. When these checks are in place, the results can be reliable enough for academic journals.",
        audio: [
          {
            voice: "Samantha",
            text:
              "Many important scientific projects now rely on ordinary people rather than paid staff. In a typical citizen science programme, volunteers observe birds, insects or local weather and upload what they see to a shared database. This approach lets researchers gather information over huge areas and many years when a professional team could never afford to do so. The obvious worry is quality: an untrained observer may count the same bird twice or record flowering on the wrong date. Projects therefore provide short guides, clear photographs and online tutorials, and they ask participants to repeat key measurements. With these checks in place, the data are usually reliable enough to appear in serious academic journals. The result is a partnership in which the public contributes both time and local knowledge.",
          },
        ],
        answers: ["volunteers", "reliable"],
        explanation:
          "The speaker names ordinary people who contribute as 'volunteers' and says the checks make the data 'reliable' enough for academic journals.",
      },
      {
        id: "m1-hcs-1",
        type: "highlight-correct-summary",
        audio: [
          {
            voice: "Samantha",
            text:
              "Long before air conditioning existed, builders in hot countries kept interiors comfortable using design alone. In desert regions, thick walls slowed the transfer of heat during the day, while small windows and narrow shaded streets limited sunlight. Some buildings used wind towers, tall openings that caught passing breezes and directed cool air down into rooms and basements. Others placed a pool of water in an open courtyard, so that evaporation cooled the air as it flowed indoors. These methods fell out of fashion in the twentieth century, when cheap electricity made mechanical cooling seem easier. Today, as cities face more frequent heatwaves and rising energy costs, architects are studying these older techniques again. Engineers have found that combining thick walls, shaded courtyards and natural ventilation can reduce the need for air conditioning by a third or more, provided that residents are willing to accept slightly warmer indoor temperatures in exchange for lower bills.",
          },
        ],
        options: [
          "Builders in hot regions used thick walls and wind towers mainly because mechanical air conditioning was forbidden by local laws.",
          "Evaporation from courtyard pools was the only cooling technique available to builders before mechanical air-conditioning systems were invented in the twentieth century.",
          "Traditional passive-cooling methods are being reconsidered because they can cut air conditioning use by a third, provided residents accept slightly warmer interiors.",
          "Modern engineers have shown that traditional building designs cannot significantly reduce energy demand in large cities where summers are becoming hotter.",
          "Wind towers cooled rooms by collecting rainwater from the roofs and releasing it slowly into the building during the hottest part of the day.",
        ],
        answer: 2,
        explanation:
          "The talk's main point is that older design methods are returning because they can cut air conditioning by a third or more, if occupants tolerate slightly warmer rooms; the other options reverse the claim or invent reasons and mechanisms.",
      },
      {
        id: "m1-hcs-2",
        type: "highlight-correct-summary",
        audio: [
          {
            voice: "Daniel",
            text:
              "In the middle of the nineteenth century, every town kept its own local time, based on the position of the sun. This was inconvenient, but it became dangerous once railways spread. A train travelling east had to adjust to a new time at almost every station, and timetables were so confusing that collisions sometimes occurred. Railway companies therefore began to use a single standard time along each of their lines, and in eighteen eighty-four, delegates from many countries agreed to divide the world into time zones. Local resistance was considerable. Some cities refused for years to adopt the new system, and in a few places a town still keeps its own clock alongside national time. The episode is a useful reminder that standard measurements are not discovered in nature; they are negotiated among people who need to coordinate their activities.",
          },
        ],
        options: [
          "Standard time spread because local solar time made railway timetables confusing and unsafe, even though some towns resisted the change for years.",
          "Every town in the nineteenth century was required by law to keep the same standard clock as its neighbours.",
          "The world was divided into time zones in eighteen eighty-four, and every city adopted them immediately without objection.",
          "Time zones were first proposed by astronomers who wanted a more accurate way of measuring the movement of the sun.",
        ],
        answer: 0,
        explanation:
          "The talk explains that railway confusion and collisions led companies and then governments to adopt standard time zones, despite considerable local resistance; the other options contradict the recording.",
      },
      {
        id: "m1-mcqs-l-1",
        type: "mcq-single",
        audio: [
          {
            voice: "Daniel",
            text:
              "People often assume that so little plastic is recycled because consumers put the wrong items in their bins. That matters, but it is not the biggest obstacle. Plastic is not one material but dozens, and each type melts at a different temperature. A single bottle of the wrong plastic can spoil an entire batch, so sorting facilities work hard to separate packaging by type and colour. Even then, recycled plastic is usually weaker than new material, so manufacturers prefer virgin plastic for products that need strength. When oil is cheap, new plastic costs less than recycled plastic. Much of the plastic collected from households is therefore shipped abroad or burned for energy. Campaigners argue that the solution lies in designing packaging that can actually be recycled.",
          },
        ],
        prompt: "What does the speaker identify as the main obstacle to recycling plastic?",
        options: [
          "Consumers fail to sort their household waste correctly.",
          "Recycled plastic is usually shipped abroad at great cost.",
          "There are too few recycling facilities in most countries.",
          "Plastic comes in many types that are hard to separate and weaken when recycled.",
        ],
        answer: 3,
        explanation:
          "The speaker says consumer sorting 'matters, but it is not the biggest obstacle' and identifies the dozens of plastic types, the need for separation and the weaker quality of recycled material as the central problem.",
      },
      {
        id: "m1-smw",
        type: "select-missing-word",
        audio: [
          {
            voice: "Samantha",
            text:
              "Most of us carry a phone into every spare moment, filling queues, lifts and bus journeys with messages and videos. Psychologists have started to ask what all this activity costs us. In one experiment, participants were given a deliberately dull task, sorting a long list of numbers, and then asked to think of possible uses for a pair of plastic cups. Those who had been left to sit quietly with nothing to do produced noticeably more original ideas than those who had spent the same time reading or watching short videos. The researchers concluded that moments of boredom are not wasted time but a signal that the mind is ready to",
          },
        ],
        options: [
          "return to the task it was given.",
          "seek out even more stimulation.",
          "start exploring new ideas.",
          "avoid all forms of entertainment.",
        ],
        answer: 2,
        explanation:
          "The experiment links boredom with producing more original ideas, so the conclusion must be that a bored mind is ready to start exploring new ideas; the other endings either reverse the finding or add unsupported absolutes.",
      },
      {
        id: "m1-hiw-1",
        type: "highlight-incorrect-words",
        audio: [
          {
            voice: "Samantha",
            text:
              "Most shoppers never notice the striped label on every product they buy. The bar code was designed in the nineteen seventies to speed up checkout queues and reduce errors in pricing. Early scanners were slow and expensive, and many retailers doubted that the system would ever be reliable. Within twenty years, however, nearly every package carried one, and the same pattern now tracks goods across ships and warehouses as well as supermarkets.",
          },
        ],
        words: [
          "Most",
          "shoppers",
          "rarely",
          "notice",
          "the",
          "striped",
          "label",
          "on",
          "every",
          "product",
          "they",
          "need.",
          "The",
          "bar",
          "code",
          "was",
          "designed",
          "in",
          "the",
          "nineteen",
          "seventies",
          "to",
          "speed",
          "up",
          "checkout",
          "queues",
          "and",
          "reduce",
          "errors",
          "in",
          "packaging.",
          "Early",
          "scanners",
          "were",
          "slow",
          "and",
          "expensive,",
          "and",
          "many",
          "retailers",
          "believed",
          "that",
          "the",
          "system",
          "would",
          "ever",
          "be",
          "reliable.",
          "Within",
          "twenty",
          "years,",
          "however,",
          "nearly",
          "every",
          "package",
          "contained",
          "one,",
          "and",
          "the",
          "same",
          "pattern",
          "now",
          "tracks",
          "goods",
          "across",
          "ships",
          "and",
          "warehouses",
          "as",
          "well",
          "as",
          "supermarkets.",
        ],
        wrong: [2, 11, 30, 40, 55],
        explanation:
          "The recording says 'never', 'buy', 'pricing', 'doubted' and 'carried'; the displayed words at those positions replace them with 'rarely', 'need', 'packaging', 'believed' and 'contained'.",
      },
      {
        id: "m1-hiw-2",
        type: "highlight-incorrect-words",
        audio: [
          {
            voice: "Daniel",
            text:
              "Each autumn, millions of birds leave northern forests for warmer regions. Many species travel after sunset, when the air is cooler and predators are less active. They navigate using the position of the stars, the Earth's magnetic field and remembered landmarks. City lights confuse some of them, drawing them towards tall buildings, so several towns now switch off unnecessary lighting during the migration season. The savings for birds are considerable.",
          },
        ],
        words: [
          "Each",
          "autumn,",
          "thousands",
          "of",
          "birds",
          "leave",
          "northern",
          "forests",
          "for",
          "warmer",
          "regions.",
          "Many",
          "species",
          "travel",
          "after",
          "sunset,",
          "when",
          "the",
          "air",
          "is",
          "drier",
          "and",
          "predators",
          "are",
          "more",
          "active.",
          "They",
          "navigate",
          "using",
          "the",
          "position",
          "of",
          "the",
          "stars,",
          "the",
          "Earth's",
          "magnetic",
          "field",
          "and",
          "remembered",
          "landmarks.",
          "City",
          "lights",
          "attract",
          "some",
          "of",
          "them,",
          "drawing",
          "them",
          "towards",
          "tall",
          "buildings,",
          "so",
          "several",
          "towns",
          "now",
          "switch",
          "off",
          "essential",
          "lighting",
          "during",
          "the",
          "migration",
          "season.",
          "The",
          "savings",
          "for",
          "birds",
          "are",
          "considerable.",
        ],
        wrong: [2, 20, 24, 43, 58],
        explanation:
          "The recording says 'millions', 'cooler', 'less', 'confuse' and 'unnecessary'; the transcript substitutes 'thousands', 'drier', 'more', 'attract' and 'essential'.",
      },
      {
        id: "m1-wfd-1",
        type: "write-from-dictation",
        text: "The new library will open to students at the beginning of next term.",
        audio: [
          {
            voice: "Samantha",
            text: "The new library will open to students at the beginning of next term.",
          },
        ],
      },
      {
        id: "m1-wfd-2",
        type: "write-from-dictation",
        text: "Researchers have identified several factors that influence the speed of language learning.",
        audio: [
          {
            voice: "Daniel",
            text: "Researchers have identified several factors that influence the speed of language learning.",
          },
        ],
      },
      {
        id: "m1-wfd-3",
        type: "write-from-dictation",
        text: "Please leave your references at the front desk before entering the archive.",
        audio: [
          {
            voice: "Karen",
            text: "Please leave your references at the front desk before entering the archive.",
          },
        ],
      },
      {
        id: "m1-wfd-4",
        type: "write-from-dictation",
        text: "The report recommends that the council invest more in cycle lanes and footpaths.",
        audio: [
          {
            voice: "Daniel",
            text: "The report recommends that the council invest more in cycle lanes and footpaths.",
          },
        ],
      },
      {
        id: "m1-wfd-5",
        type: "write-from-dictation",
        text: "Although the experiment failed, the team gained useful data for future trials.",
        audio: [
          {
            voice: "Samantha",
            text: "Although the experiment failed, the team gained useful data for future trials.",
          },
        ],
      },
      {
        id: "m1-wfd-6",
        type: "write-from-dictation",
        text: "Students are advised to check the course website daily for important updates.",
        audio: [
          {
            voice: "Karen",
            text: "Students are advised to check the course website daily for important updates.",
          },
        ],
      },
    ],
  },
};

export default set1;
