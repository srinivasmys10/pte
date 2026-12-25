const items = [
  {
    id: "d-sgd-16",
    type: "summarize-group-discussion",
    topic: "Whether restaurants should be required to display calorie information on menus",
    audio: [
      {
        speaker: "Dr. Clara Jensen",
        voice: "Samantha",
        text:
          "Several cities now require restaurants to print calorie counts on their menus. Marco, you run a small chain of cafes. Has the rule been useful?",
      },
      {
        speaker: "Marco Bianchi",
        voice: "Daniel",
        text:
          "Useful is a strong word. We had to measure every recipe, which was expensive for a small kitchen, and some popular dishes looked unappealing with a number beside them. Customers still ordered them, but they felt guilty. I don't think the labels changed what people actually wanted to eat.",
      },
      {
        speaker: "Maya Hernandez",
        voice: "Karen",
        text: "So you see the labels as a burden that doesn't change behaviour.",
      },
      {
        speaker: "Marco Bianchi",
        voice: "Daniel",
        text:
          "Mostly, yes. People go to a cafe for a treat, not a health calculation. And the numbers can be misleading, because a dish made by a different cook may vary by a hundred calories. I'd rather the money went into training staff and offering lighter options that still taste good."
      },
      {
        speaker: "Maya Hernandez",
        voice: "Karen",
        text:
          "I understand the cost, but I think you underestimate the labels. Even if people don't change their order every time, they learn which foods are surprisingly high in energy. The labels also push restaurants to reformulate recipes, which affects everyone who eats there, whether they read the numbers or not."
      },
      {
        speaker: "Dr. Clara Jensen",
        voice: "Samantha",
        text: "So you see both a consumer effect and an industry effect?",
      },
      {
        speaker: "Maya Hernandez",
        voice: "Karen",
        text:
          "Exactly. The reformulation is probably the larger benefit. But I'd keep the rule simple and limit it to larger chains, since small family restaurants can't afford the analysis. The information should also be visible where people choose, not hidden in a corner."
      },
      {
        speaker: "Marco Bianchi",
        voice: "Daniel",
        text:
          "A threshold for small businesses would make it easier to accept. I'd also want clear guidance on portion sizes, because they vary between branches. With those safeguards, I could live with the policy, even if I doubt it will transform public health alone."
      },
      {
        speaker: "Dr. Clara Jensen",
        voice: "Samantha",
        text:
          "So we agree that calorie labels can raise awareness and nudge restaurants to improve recipes, provided small businesses are exempt, though you remain sceptical about how much individual behaviour will change."
      },
    ],
  },
  {
    id: "d-sgd-17",
    type: "summarize-group-discussion",
    topic: "Whether cities should uncover and restore rivers buried under roads",
    audio: [
      {
        speaker: "Dr. Andrew Cook",
        voice: "Daniel",
        text:
          "Many cities built roads over their rivers in the last century. Isabel, your department is restoring one such river. Is it worth the cost?",
      },
      {
        speaker: "Isabel Navarro",
        voice: "Samantha",
        text:
          "I think so, though we had to be honest about the price. Reopening the channel cost more than a new drainage system, and the road had to be narrowed. But the river now takes storm water during heavy rain, and the park above it is busy every weekend. We also created a route to work that doesn't need a car.",
      },
      {
        speaker: "Sarah Kemp",
        voice: "Karen",
        text: "So the engineering case is stronger than people assume.",
      },
      {
        speaker: "Isabel Navarro",
        voice: "Samantha",
        text:
          "Much stronger. A buried river is invisible until it floods a basement. Bringing it back doesn't solve every flood, but it gives the water somewhere to go and the neighbourhood a green space in one move.",
      },
      {
        speaker: "Sarah Kemp",
        voice: "Karen",
        text:
          "I agree, and I'd stress the community side. When residents walked along the restored bank for the first time, people said they felt proud of their street again. Local businesses gained customers, and children had a safe place to play. Those benefits never appear in a simple cost spreadsheet.",
      },
      {
        speaker: "Dr. Andrew Cook",
        voice: "Daniel",
        text: "So you'd say the social value should be counted more seriously?",
      },
      {
        speaker: "Sarah Kemp",
        voice: "Karen",
        text:
          "Definitely. But I'd also insist that restoration be planned with residents. In one district, new riverside apartments pushed up rents and the original families left. Green projects should create shared public space, not just raise property values.",
      },
      {
        speaker: "Isabel Navarro",
        voice: "Samantha",
        text:
          "That's an important warning. We included affordable housing and kept most of the bank as public park, but it needed political will, not just an engineering plan.",
      },
      {
        speaker: "Dr. Andrew Cook",
        voice: "Daniel",
        text:
          "So we agree that restoring buried rivers can deliver flood control, green space and community pride, while warning that the benefits depend on affordable housing and a genuine public park rather than a private development.",
      },
    ],
  },
  {
    id: "d-sgd-18",
    type: "summarize-group-discussion",
    topic: "Whether employers should use personality tests when hiring",
    audio: [
      {
        speaker: "Dr. Fiona Grant",
        voice: "Karen",
        text:
          "Personality questionnaires are popular with some employers. David, do you use them in recruitment?",
      },
      {
        speaker: "David Moss",
        voice: "Daniel",
        text:
          "We do, but as one small part of the process. A test helps us understand how a candidate prefers to work, and it's cheaper than interviewing everyone at length. We never reject anyone on the test alone, though. The score just helps us ask better questions.",
      },
      {
        speaker: "Dr. Samira Karimi",
        voice: "Samantha",
        text: "So you treat it as a conversation starter, not a verdict.",
      },
      {
        speaker: "David Moss",
        voice: "Daniel",
        text:
          "That's the intention. I also like that it gives quieter candidates a chance to show something beyond the interview. But I accept that tests can be misused by managers who treat a label as the whole person.",
      },
      {
        speaker: "Dr. Samira Karimi",
        voice: "Samantha",
        text:
          "And misuse is common. Many popular tests have weak scientific support, and they can penalise people who cannot guess what the right answer is. Worse, they may simply measure how well someone wants to present themselves. Unless the tool predicts job performance and is checked for bias, using it is risky.",
      },
      {
        speaker: "Dr. Fiona Grant",
        voice: "Karen",
        text: "So you'd restrict it to tools with proper evidence?",
      },
      {
        speaker: "Dr. Samira Karimi",
        voice: "Samantha",
        text:
          "Yes, and only for things connected to the role. If a job needs teamwork, test teamwork directly with a group task rather than inferring it from a personality profile. Candidates should also be told how the results are used and be given the chance to challenge them.",
      },
      {
        speaker: "David Moss",
        voice: "Daniel",
        text:
          "I'd accept that, though small firms rarely have the resources to validate tests. Maybe the answer is independent advice and approved tools, rather than asking a busy owner to become a psychometrician.",
      },
      {
        speaker: "Dr. Fiona Grant",
        voice: "Karen",
        text:
          "So we agree that personality tests can be useful for structuring interviews, but only with sound evidence and transparency, and they should never become a shortcut for deciding who gets a job.",
      },
    ],
  },
  {
    id: "d-sgd-19",
    type: "summarize-group-discussion",
    topic: "Whether cities should make public transport free for all residents",
    audio: [
      {
        speaker: "Dr. Martin Hughes",
        voice: "Daniel",
        text:
          "Some cities have made buses and trams free. Elena, does the evidence support charging nothing at all?",
      },
      {
        speaker: "Elena Costa",
        voice: "Samantha",
        text:
          "The evidence is more modest than the headlines suggest. Free fares do increase bus use, but mostly among people who already took the bus for some journeys. A city that removes fares while cutting routes will not attract many drivers. And the lost ticket revenue has to be replaced from taxes, which means less money for the services themselves.",
      },
      {
        speaker: "Prof. Evelyn Brooks",
        voice: "Karen",
        text: "So you see it as a transfer of cost rather than a new benefit.",
      },
      {
        speaker: "Elena Costa",
        voice: "Samantha",
        text:
          "For the typical commuter, yes. I'd rather target support at low-income households and young people, and spend the rest on frequency. A bus that arrives every twenty minutes puts far more people off than a small fare does.",
      },
      {
        speaker: "Prof. Evelyn Brooks",
        voice: "Karen",
        text:
          "I take the point about frequency, but I'd argue free transport changes how people think about the city. When fares are removed, taking the bus becomes a normal choice rather than a transaction. Everyone benefits: older residents, school students, families, and workers in low-paid jobs. It also removes the cost of collecting fares and reduces fare evasion disputes that consume police time."
      },
      {
        speaker: "Dr. Martin Hughes",
        voice: "Daniel",
        text: "So you'd start with free travel everywhere, rather than targeted discounts?",
      },
      {
        speaker: "Prof. Evelyn Brooks",
        voice: "Karen",
        text:
          "Yes, and then expand capacity. The mistake is to treat the fare as the only barrier. But a universal scheme is simple to understand and genuinely reduces anxiety for people on low incomes. I'd fund it from a hotel or parking levy and accept that the first few years will cost more than they return."
      },
      {
        speaker: "Elena Costa",
        voice: "Samantha",
        text:
          "I could accept piloting a universal scheme in one district, provided we measure crowding and route reliability as well as ridership. My worry is that cities announce free fares, win the headline, and never fix the timetable.",
      },
      {
        speaker: "Dr. Martin Hughes",
        voice: "Daniel",
        text:
          "So we agree that free fares alone won't solve urban transport, while disagreeing about whether a universal scheme or targeted support and better frequency should come first."
      },
    ],
  },
  {
    id: "d-sgd-20",
    type: "summarize-group-discussion",
    topic: "Whether peer review is still effective for evaluating scientific research",
    audio: [
      {
        speaker: "Dr. Rebecca Shaw",
        voice: "Samantha",
        text:
          "Peer review has been the gold standard for assessing research, yet critics say it is slow, biased and overloaded. Anton, as someone who reviews for several journals, is it still fit for purpose?",
      },
      {
        speaker: "Dr. Anton Weber",
        voice: "Daniel",
        text:
          "I'd say it's necessary but imperfect. Reviewers work unpaid on top of their own jobs, so delays are inevitable. Still, most reviewers take it seriously, and their comments usually improve the paper. The problem is that we expect two or three overworked volunteers to catch every flaw.",
      },
      {
        speaker: "Dr. Amira Yusuf",
        voice: "Karen",
        text: "So the weakness is in the system's design rather than in individuals.",
      },
      {
        speaker: "Dr. Anton Weber",
        voice: "Daniel",
        text:
          "Exactly. And the system rewards novelty over rigour. Reviewers rarely have time to check the data thoroughly, so obvious errors sometimes slip through, especially in fashionable fields with huge numbers of submissions.",
      },
      {
        speaker: "Dr. Amira Yusuf",
        voice: "Karen",
        text:
          "I agree with that diagnosis, and I'd go further. Peer review can give a false sense of certainty, because anonymity protects reviewers who are careless or hostile to new ideas. I'd prefer open reports, so authors and readers can see who said what, plus post-publication review where the whole community can respond.",
      },
      {
        speaker: "Dr. Rebecca Shaw",
        voice: "Samantha",
        text: "So you'd open the process up rather than abandon it?",
      },
      {
        speaker: "Dr. Amira Yusuf",
        voice: "Karen",
        text:
          "Open it up, yes. Full open review has risks, since junior reviewers may fear offending senior colleagues, but signed reports and published responses generally improve accountability. And we should reward reviewers properly, perhaps with formal recognition, so the work isn't invisible.",
      },
      {
        speaker: "Dr. Anton Weber",
        voice: "Daniel",
        text:
          "I could live with signed reports. I'm less sure about immediate publishing, because studies must be checked before they inform policy or medicine. A hybrid system, with more openness and better checks, seems wiser than throwing away review entirely.",
      },
      {
        speaker: "Dr. Rebecca Shaw",
        voice: "Samantha",
        text:
          "So we agree that traditional peer review needs reform, not abolition, and that openness, proper recognition and stronger checks would make it more trustworthy.",
      },
    ],
  },
];

export default items;
