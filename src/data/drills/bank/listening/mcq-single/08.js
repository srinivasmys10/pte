const items = [
  {
    id: "d-mcqs-l-36",
    type: "mcq-single",
    audio: [
      {
        voice: "Karen",
        text: "Cattle dung covers millions of hectares of pasture, and left alone it takes months to break down, smothering grass and breeding flies. Dung beetles tackle the problem in a few days. Some species roll the dung into balls and bury it, while others tunnel directly beneath the pat. Their underground work drags organic matter into the soil, improves water absorption and lets nutrients such as nitrogen reach plant roots. A study of grazed fields found that where more beetle species were present, less dung remained on the surface after a week and the grass grew back faster. The insects also reduce breeding sites for flies and other pests. Farmers can protect them by avoiding unnecessary use of certain livestock drugs, which remain in dung and harm beetle larvae.",
      },
    ],
    prompt: "What did the study of grazed fields find?",
    options: [
      "Fields with more beetle species required farmers to use more livestock drugs.",
      "Dung disappeared more slowly in fields where several beetle species lived.",
      "Grass grew back faster where dung was left lying on the surface.",
      "More beetle species meant less dung on the surface and faster regrowth.",
    ],
    answer: 3,
    explanation:
      "The study found that where more beetle species were present, less dung remained on the surface after a week and the grass grew back faster. Livestock drugs harm beetle larvae, and beetles speed up rather than slow the breakdown of dung.",
  },
  {
    id: "d-mcqs-l-37",
    type: "mcq-single",
    audio: [
      {
        voice: "Samantha",
        text: "Why do you hardly notice the sound of your own footsteps? Neuroscientists call the phenomenon sensory attenuation. When the brain sends a command to a muscle, it also sends a copy of that command to the sensory areas, effectively predicting what the movement will sound and feel like. The brain then turns down its response to the expected sensation, so attention is freed for unexpected events. In one experiment, volunteers pressed a button that made a tone sound. When the tone was caused by their own press, they rated it as quieter than an identical tone played by the machine alone. Brain scans confirmed that the auditory response was weaker for self-generated sounds. The same mechanism may explain why some people find it hard to judge how loudly they speak or sing.",
      },
    ],
    prompt: "How does the brain reduce its response to a sensation caused by your own movement?",
    options: [
      "It blocks the muscles so that the movement becomes silent.",
      "It predicts the sensation and turns down the response to it.",
      "It moves attention away from the body and towards other people.",
      "It increases the strength of the signal arriving from the ears.",
    ],
    answer: 1,
    explanation:
      "The brain sends a copy of the movement command to the sensory areas, predicts the resulting sensation and turns down its response to it. The experiment showed that self-generated tones were rated quieter and produced a weaker auditory response, so the signal is not increased.",
  },
  {
    id: "d-mcqs-l-38",
    type: "mcq-single",
    audio: [
      {
        voice: "Daniel",
        text: "For a long time, historians assumed that farming spread across Europe mainly because local hunter-gatherers gradually copied the ideas of their neighbours. Ancient DNA has changed that picture. By extracting genetic material from skeletons buried thousands of years ago, researchers have found that the earliest farmers in central Europe shared a clear genetic signature with people from Anatolia, the region we now call Turkey. Their DNA was quite different from that of the hunter-gatherers already living in Europe. The transition, it seems, involved substantial migration of farming communities who brought their crops, animals and building styles with them. In many regions the two groups later mixed, and modern Europeans carry genetic contributions from both. The findings do not mean that ideas never travelled; rather, they show that people themselves moved on a large scale.",
      },
    ],
    prompt: "What do the ancient DNA findings suggest about the spread of farming in Europe?",
    options: [
      "Hunter-gatherers taught farming to newcomers from Anatolia.",
      "Farming ideas spread without any movement of people.",
      "Farming communities migrated into Europe from Anatolia.",
      "Early European farmers had no genetic links to other groups.",
    ],
    answer: 2,
    explanation:
      "Ancient DNA shows that the earliest central European farmers shared a genetic signature with people from Anatolia and differed from local hunter-gatherers, indicating substantial migration of farming communities. The speaker also says the two groups later mixed.",
  },
  {
    id: "d-mcqs-l-39",
    type: "mcq-single",
    audio: [
      {
        voice: "Karen",
        text: "Fact-checkers often assume that when a newspaper corrects a false claim, readers update their beliefs and the damage is undone. Psychologists have found that this is only partly true. In a typical study, participants read a report saying that a warehouse fire had started because of stored paint, and later a correction explained that investigators had found no evidence for this. Although participants could repeat the correction when asked directly, many still relied on the original claim when they later made judgements about the event, such as whether the building should be closed. This pattern is called the continued influence effect. It is strongest when the correction gives no alternative explanation; people seem to need a clear story to replace the one they have already absorbed, and simple retractions leave a gap.",
      },
    ],
    prompt: "What does the continued influence effect show about corrections?",
    options: [
      "People may still use a corrected claim when making later judgements.",
      "People usually cannot remember that a correction was ever issued.",
      "Corrections are most effective when they simply state that a claim is false.",
      "Readers reject a correction if it comes from the original newspaper.",
    ],
    answer: 0,
    explanation:
      "Participants could repeat the correction when asked directly, yet many still relied on the original claim in later judgements, which is the continued influence effect. The effect is strongest when a correction offers no alternative explanation, so simple retractions are weakest.",
  },
  {
    id: "d-mcqs-l-40",
    type: "mcq-single",
    audio: [
      {
        voice: "Samantha",
        text: "Walk into any old library and you may notice that the spines of some nineteenth-century books are brown and crumbling, while books from the eighteenth century are often in better condition. The culprit is not age alone but the method used to make paper. From the middle of the nineteenth century, manufacturers began treating wood pulp with a chemical called alum, which helped ink dry and made paper bright. Over time, however, the alum reacts with moisture in the air to produce acid, and the acid slowly breaks down the long fibres that give paper its strength. Modern publishers avoid this by using acid-free paper, which is made in a slightly alkaline environment and should last for centuries. Conservators also slow the damage by controlling humidity and storing rare volumes in cool, dry conditions.",
      },
    ],
    prompt: "What mainly caused the deterioration of many nineteenth-century books?",
    options: [
      "They were made from cotton fibres that had never been cleaned.",
      "They were stored in libraries that were too cool and dry.",
      "Their pages were printed with ink that became strongly acidic.",
      "Alum in the paper reacted with moisture to form damaging acid.",
    ],
    answer: 3,
    explanation:
      "The speaker says manufacturers treated wood pulp with alum, which reacted with moisture in the air to produce acid that broke down the paper fibres. Acid-free paper and cool, dry storage are presented as ways to slow the damage, not its cause.",
  },
];
export default items;
