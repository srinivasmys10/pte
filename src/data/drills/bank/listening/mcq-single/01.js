const items = [
  {
    id: "d-mcqs-l-01",
    type: "mcq-single",
    audio: [
      {
        voice: "Daniel",
        text: "On a summer afternoon, the centre of a large city can be several degrees warmer than the parks on its edges. You might assume this is simply because cities sit closer to the equator, but latitude is not the explanation. The real cause is the surfaces we build with. Dark asphalt and concrete absorb sunlight during the day and release that heat slowly after sunset, while tall buildings trap warm air in the narrow streets between them. Trees, by contrast, cool the air as water evaporates from their leaves. This is why planners now map which districts have the fewest trees, since those areas are often the hottest and the most dangerous during heatwaves.",
      },
    ],
    prompt: "What does the speaker identify as the main cause of higher temperatures in city centres?",
    options: [
      "Dark building materials store heat and tall buildings trap warm air.",
      "They are generally closer to the equator than surrounding parks.",
      "They receive more hours of direct sunlight than surrounding rural areas.",
      "Heat from traffic and factories is trapped in the narrow streets.",
    ],
    answer: 0,
    explanation:
      "The speaker rejects latitude and names the surfaces cities are built from: asphalt and concrete absorb heat and release it slowly, while tall buildings trap warm air. Traffic heat and sunlight hours are not mentioned.",
  },
  {
    id: "d-mcqs-l-02",
    type: "mcq-single",
    audio: [
      {
        voice: "Karen",
        text: "Students often ask whether it is worth losing sleep to study through the night. A growing body of research suggests the answer is no. During deep sleep, the brain replays the patterns of activity it produced while learning, and this replay appears to move fresh memories from temporary storage into longer-term regions. In one experiment, volunteers who learned a list of word pairs and then slept for eight hours recalled considerably more the next morning than those who stayed awake for the same period. The researchers also found that the sleeping group recognised connections between the pairs that they had not been taught, suggesting sleep helps reorganise knowledge rather than merely preserve it.",
      },
    ],
    prompt: "What did the experiment suggest about the role of sleep in learning?",
    options: [
      "It protects memories from being forgotten but cannot create new links between ideas.",
      "It strengthens memories and helps people discover relationships between them.",
      "It allows people to learn new material faster than they could while awake.",
      "It only benefits memory when people sleep for more than eight hours.",
    ],
    answer: 1,
    explanation:
      "The sleeping group recalled more and recognised connections they had not been taught, so sleep reorganises knowledge rather than only preserving it; the other options contradict or add unsupported conditions.",
  },
  {
    id: "d-mcqs-l-03",
    type: "mcq-single",
    audio: [
      {
        voice: "Samantha",
        text: "A forager bee that has found a rich patch of flowers returns to the hive and performs what looks like a fit of excitement: a figure-of-eight movement with a rapid wiggle along its middle. For decades, sceptics argued that other bees simply smelt the nectar on the dancer and followed it out. The dance hypothesis was tested in a clever way. Researchers set up feeders at a fixed distance and direction from the hive, then trained bees to visit them. When a returning bee danced on a horizontal surface, newcomers flew to the precise location, even when the wind was blowing the scent away. The angle of the wiggle, the evidence suggests, encodes direction relative to the sun, and its duration encodes distance.",
      },
    ],
    prompt: "What did the experiment with horizontal dances help to show?",
    options: [
      "Bees can find food by following the scent carried on a dancer's body.",
      "Bees can learn the direction and distance of food from the dance alone.",
      "Bees prefer to dance on horizontal surfaces rather than vertical ones.",
      "Bees can only communicate direction accurately when the wind is calm.",
    ],
    answer: 1,
    explanation:
      "Newcomers reached the precise location even when wind blew the scent away, supporting the view that the dance itself encodes direction through its angle and distance through its duration. Scent-following was the sceptics' alternative, and the other options misread details.",
  },
  {
    id: "d-mcqs-l-04",
    type: "mcq-single",
    audio: [
      {
        voice: "Daniel",
        text: "Modern concrete usually cracks within fifty to a hundred years unless it is carefully maintained. Yet Roman harbours built two thousand years ago are still standing, and engineers have long wondered why. The answer, it turns out, is partly in the volcanic ash the Romans mixed with lime. When seawater seeped into the walls, it reacted with the ash to form a rare mineral that actually fills cracks as they appear. In other words, the concrete became stronger over time when exposed to salt water, which sounds like a weakness in most materials. Researchers are now trying to copy this self-repairing chemistry in modern mixtures, although the process is slower than conventional construction schedules would like.",
      },
    ],
    prompt: "Why does the speaker mention a rare mineral formed inside Roman harbour walls?",
    options: [
      "To explain how seawater helped the concrete seal its own cracks.",
      "To show that Roman builders deliberately chose materials that would crack.",
      "To argue that volcanic ash should no longer be used in modern concrete.",
      "To demonstrate that ancient concrete was cheaper than modern concrete.",
    ],
    answer: 0,
    explanation:
      "The mineral formed when seawater reacted with volcanic ash fills cracks as they appear, explaining the concrete's self-repairing strength. The speaker praises the chemistry rather than rejecting volcanic ash, and cost is not discussed.",
  },
  {
    id: "d-mcqs-l-05",
    type: "mcq-single",
    audio: [
      {
        voice: "Karen",
        text: "People who grow up using two languages are often thought to be naturally better at logic, but the evidence for any general advantage in intelligence is thin. What researchers do reliably find is a benefit in what they call executive control: the ability to switch attention between tasks and ignore distractions. Because bilinguals must constantly decide which language to use and suppress the other, they get a great deal of practice at selecting relevant information. One widely reported study found that bilingual children performed better on a card-sorting game where the rule for sorting changed halfway through. However, the effect is modest, and some attempts to replicate these findings with adults have produced weaker results than expected.",
      },
    ],
    prompt: "What is the speaker's attitude toward claims that bilingual people have a general mental advantage?",
    options: [
      "Interested in the evidence but careful not to overstate it.",
      "Fully convinced that bilinguals are better at every mental task.",
      "Dismissive of any difference between bilinguals and monolinguals.",
      "Concerned that bilingual children are being tested unfairly at school.",
    ],
    answer: 0,
    explanation:
      "The speaker notes that evidence for a general intelligence advantage is thin, calls the executive-control effect modest and mentions weaker replications, which shows measured caution rather than outright dismissal or full endorsement.",
  },
];
export default items;
