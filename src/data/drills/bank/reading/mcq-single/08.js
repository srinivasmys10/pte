const items = [
  {
    id: "d-mcqs-r-36",
    type: "mcq-single",
    text:
      "People often claim to be skilled at multitasking, yet laboratory studies consistently show that the brain does not perform two demanding tasks at once. Instead, it switches rapidly between them, and each switch carries a small cost in speed and accuracy. The cost is usually invisible to the person concerned, which explains why confidence in multitasking rises with practice while performance does not. Researchers distinguish this from automatic activities, such as walking while talking, which can be combined because one task demands little conscious attention. The practical implication is not that people should abandon technology, but that complicated work benefits from periods of undivided attention. Even brief interruptions, such as checking a message, can leave attention 'stuck' on the interrupting task for several minutes afterwards.",
    prompt: "Why do people tend to overestimate their ability to multitask?",
    options: [
      "Because walking and talking can be done at the same time.",
      "Because they practise switching tasks more often than others.",
      "Because the mental cost of switching is difficult for them to notice.",
      "Because messages are easier to answer than complicated work.",
    ],
    answer: 2,
    explanation:
      "The passage explains that the switch cost is usually invisible to the person concerned, which is why confidence in multitasking rises with practice even though performance does not.",
  },
  {
    id: "d-mcqs-r-37",
    type: "mcq-single",
    text:
      "Advocates of universal basic income argue that regular unconditional payments could simplify welfare systems and give people the security to retrain or care for family members. Critics predict that such payments would reduce incentives to work. Evidence from a large Finnish experiment offers a mixed picture: recipients reported better wellbeing and less stress, and their employment changed only slightly compared with a control group. However, the trial involved people who were already unemployed and tested a payment that replaced existing benefits rather than adding to them. It therefore cannot answer whether a truly universal payment would cause some people to leave work voluntarily. Economists caution that the design of any scheme, especially how it is funded and what it replaces, matters as much as the principle of a basic income itself.",
    prompt: "What is the main limitation of the Finnish basic income experiment?",
    options: [
      "It gave payments only to people who already had full-time jobs.",
      "It showed higher stress among recipients than in the control group.",
      "It added extra income on top of existing benefits rather than replacing them.",
      "It did not test an unconditional payment offered to everyone.",
    ],
    answer: 3,
    explanation:
      "The trial involved people who were already unemployed and replaced existing benefits rather than adding to them, so it cannot show what a truly universal payment would do to voluntary work choices.",
  },
  {
    id: "d-mcqs-r-38",
    type: "mcq-single",
    text:
      "Linguists estimate that around half of the world's seven thousand languages could disappear within a century. The process is rarely sudden. Typically, a generation grows up speaking a dominant language at school and in the media while understanding the ancestral language but answering in the dominant one. Documentation projects can record vocabulary and stories, yet a recording preserves a sample rather than a living community of speakers. Revival is possible when families use the language at home and schools give it status, as has occurred in a few regions. Success depends less on printed dictionaries than on everyday incentives to speak, including employment and local pride. Some governments now recognise this by funding preschool teaching in minority languages rather than restricting support to academic archives alone.",
    prompt: "What does the passage suggest is more important than recording endangered languages?",
    options: [
      "Creating everyday reasons and opportunities to speak the language.",
      "Restricting government funding to university documentation projects.",
      "Replacing minority languages with a well-resourced dominant language.",
      "Publishing comprehensive dictionaries for each endangered language.",
    ],
    answer: 0,
    explanation:
      "The passage says recordings preserve only a sample and that success depends less on dictionaries than on everyday incentives to speak, such as home use, school status, employment and local pride.",
  },
  {
    id: "d-mcqs-r-39",
    type: "mcq-single",
    text:
      "Before air conditioning, builders in hot dry regions relied on thick walls, narrow streets and courtyards to keep homes comfortable. Thick masonry absorbs daytime heat and releases it slowly at night, while shaded courtyards trap cool air and provide a place to sleep outdoors. Modern concrete buildings heat up quickly and depend on mechanical cooling, which consumes electricity and releases heat into the surrounding streets. Architects studying traditional designs have found that several features can be adapted cheaply for new housing, though they work best when combined with careful orientation to the sun. Simply copying decorative elements, such as small windows, without understanding airflow achieves little. The strongest results come from modelling a building's climate before construction rather than adding cooling systems after residents already complain of discomfort.",
    prompt: "What do architects conclude about adapting traditional cooling features to new housing?",
    options: [
      "Copying decorative details such as narrow windows is enough if done carefully.",
      "Their effectiveness depends on understanding climate and airflow, not just appearance.",
      "They work best when mechanical cooling is installed from the start.",
      "Thick masonry walls are too expensive for hot dry regions today.",
    ],
    answer: 1,
    explanation:
      "Architects found such features can be adapted cheaply, but copying decorative elements without understanding airflow achieves little; the best results come from modelling climate and orientation before construction.",
  },
  {
    id: "d-mcqs-r-40",
    type: "mcq-single",
    text:
      "Citizen science projects invite members of the public to collect or classify data for research, from identifying birds to checking satellite images. Their advantage is scale: thousands of volunteers can monitor sites and seasons that no professional team could cover alone. Yet the approach raises questions about data quality. Untrained observers may misidentify species, and people tend to record attractive or unusual sightings more often than common ones. Experienced projects address this by providing clear guides, asking volunteers to submit photographs for verification, and statistically accounting for uneven effort. A further challenge is keeping participants involved after the initial enthusiasm fades. Studies suggest that feedback matters most: volunteers who see how their observations contribute to real findings are more likely to continue, which in turn improves the reliability of the long-term records.",
    prompt: "How do experienced citizen science projects deal with biased observations?",
    options: [
      "They discard all records submitted without a photograph.",
      "They restrict participation to volunteers who already know the species.",
      "They verify records and adjust analysis for uneven recording effort.",
      "They rely on unusual sightings because these are the most useful.",
    ],
    answer: 2,
    explanation:
      "The passage says projects address misidentification and uneven recording by providing guides, asking for photographs for verification, and statistically accounting for uneven effort.",
  },
];

export default items;
