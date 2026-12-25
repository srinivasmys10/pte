const items = [
  {
    id: "d-mcqm-l-16",
    type: "mcq-multiple",
    audio: [
      {
        voice: "Daniel",
        text: "Traffic noise does more than annoy people. For birds, it can mask the sounds they rely on to find mates and warn each other of danger. Researchers studying great tits in a city found that males living near busy roads sang at a higher pitch than birds in quieter areas. Higher songs are easier to hear through low-frequency engine noise. The birds did not seem to change the number of songs they sang, only their frequency. A second study found that some birds simply started singing earlier in the morning, before the rush hour began. Both responses help communication, but they may carry costs. Singing at a higher pitch can make a male less attractive to females, and birds that begin earlier may get less sleep and feed their young less often.",
      },
    ],
    prompt: "What did the research on birds and traffic noise find?",
    options: [
      "Males near busy roads sang a greater number of songs.",
      "Males near busy roads sang at a higher pitch.",
      "Singing at a higher pitch may make males more attractive to females.",
      "Some birds began singing earlier in the morning, before rush hour.",
      "Birds that began earlier were found to get more sleep than other birds.",
    ],
    answers: [1, 3],
    explanation:
      "Males near busy roads sang at a higher pitch while the number of songs stayed the same, and some birds started singing earlier before rush hour. A higher pitch may make a male less attractive to females, and earlier singers may get less sleep and feed their young less often.",
  },
  {
    id: "d-mcqm-l-17",
    type: "mcq-multiple",
    audio: [
      {
        voice: "Samantha",
        text: "Governments increasingly use small changes in the design of choices, known as nudges, to encourage healthier behaviour. A well-known example comes from workplace cafeterias. In one trial, simply placing fruit at eye level next to the till increased fruit sales sharply, while moving crisps lower down reduced their sales. No price changed and nothing was banned. Some policy advisers now prefer nudges because they leave people free to choose. Critics argue that nudges can be manipulative and that their effects are often small and short-lived. In the cafeteria trial, for instance, fruit sales drifted back towards their old level after a few months, especially when staff were busy at lunchtime and paid less attention to the display. Researchers now recommend combining nudges with changes to prices or convenience if lasting habits are the goal.",
      },
    ],
    prompt: "What does the speaker say about nudges in the cafeteria trial?",
    options: [
      "Fruit placed at eye level near the till sold better.",
      "The cafeteria lowered the price of fruit during the trial.",
      "The rise in fruit sales lasted at its new level permanently.",
      "Sales drifted back towards old levels after a few months.",
      "Critics claim that nudges can be manipulative and their effects brief.",
    ],
    answers: [0, 3, 4],
    explanation:
      "Placing fruit at eye level near the till raised fruit sales, the effect drifted back towards old levels after a few months, and critics argue nudges can be manipulative and short-lived. Prices did not change, and the effect faded rather than lasting permanently.",
  },
  {
    id: "d-mcqm-l-18",
    type: "mcq-multiple",
    audio: [
      {
        voice: "Karen",
        text: "Libraries have spent the past two decades scanning books, newspapers and photographs so that people can consult them online. At first, many librarians assumed that digitisation would save space and eventually replace physical collections. Experience has been more complicated. Digital copies are expensive to maintain: files must be checked for damage, moved to new formats and kept secure, and the cost continues every year. Researchers also found that a scanned page is not the same as a searchable text. Images alone cannot be searched by keyword, so some projects now add transcripts, which demands skilled human labour. Most importantly, use of the physical library did not collapse. Borrowing of printed books has remained steady, and visitors come for quiet study space, advice from staff and access to materials that have never been scanned.",
      },
    ],
    prompt: "What does the speaker say about the digitisation of library collections?",
    options: [
      "Digital copies are cheap and need little maintenance once scanned.",
      "Digital files need ongoing checks, format changes and security, which cost money every year.",
      "Adding searchable transcripts calls for skilled human labour.",
      "Borrowing of printed books has fallen sharply with online access.",
      "Libraries have now replaced most printed collections with scans.",
    ],
    answers: [1, 2],
    explanation:
      "Digital files need ongoing checks, migration to new formats and security, all costing money every year, and searchable transcripts require skilled human labour. Scanned images alone cannot be searched by keyword, borrowing of printed books remained steady, and most physical collections have not been replaced by scans.",
  },
  {
    id: "d-mcqm-l-19",
    type: "mcq-multiple",
    audio: [
      {
        voice: "Daniel",
        text: "Muscle mass normally declines from about the age of forty, and the loss accelerates after seventy. This matters because weak muscles increase the risk of falls, which are a leading cause of injury among older adults. For years, doctors advised older people mainly to walk or swim. Resistance training, using weights or elastic bands, was thought to be risky for them. A review of more than thirty trials has challenged that view. Older adults who trained with resistance two or three times a week gained strength and improved their balance, and the programs caused few serious injuries when properly supervised. The benefits came from challenging the muscles to work against resistance, not simply from moving more. The review recommends starting with light weights and increasing the load gradually as strength improves.",
      },
    ],
    prompt: "What does the speaker say about resistance training for older adults?",
    options: [
      "Walking and swimming build strength more effectively than resistance training.",
      "Muscle loss speeds up after the age of seventy.",
      "Resistance training two or three times a week improved strength and balance.",
      "Properly supervised programmes caused few serious injuries.",
      "Older adults should begin with heavy weights to build strength quickly.",
    ],
    answers: [1, 2, 3],
    explanation:
      "Resistance training two or three times a week improved strength and balance, and properly supervised programmes caused few serious injuries. Muscle loss accelerates after seventy, and the review advises starting with light weights and increasing the load gradually, not beginning with heavy weights.",
  },
  {
    id: "d-mcqm-l-20",
    type: "mcq-multiple",
    audio: [
      {
        voice: "Samantha",
        text: "Vertical farms grow crops in stacked trays inside buildings, usually under LED lights and without soil. Because the growing conditions are controlled, these farms use up to ninety-five percent less water than open fields and need no pesticides. They can also supply fresh greens to nearby cities within a day of harvest. The crops most commonly grown are leafy vegetables and herbs, which are light, sell quickly and have a high price per kilogram. Wheat, rice and apples are a different matter. They need much more light and space, so vertical farms cannot yet compete with fields on cost. Energy is the main weakness of the whole model. Lighting and climate control demand large amounts of electricity, so the environmental benefits depend heavily on how that power is generated. Several early companies have struggled when electricity prices rose.",
      },
    ],
    prompt: "What does the speaker say about vertical farms?",
    options: [
      "Vertical farms use much less water than fields and need no pesticides.",
      "Wheat and rice can already be grown more cheaply indoors than in fields.",
      "Leafy vegetables and herbs are popular because they are light and get a high price per kilogram.",
      "Rising electricity prices helped several early companies expand.",
      "The environmental benefits do not depend on how the electricity is made.",
    ],
    answers: [0, 2],
    explanation:
      "Vertical farms use up to ninety-five percent less water than fields and need no pesticides, and leafy vegetables and herbs are favoured because they are light and command a high price per kilogram. Wheat and rice cannot yet compete on cost, early firms struggled when electricity prices rose, and the environmental benefits depend heavily on how the power is generated.",
  },
];

export default items;
