const items = [
  {
    id: "d-mcqm-l-01",
    type: "mcq-multiple",
    audio: [
      {
        voice: "Daniel",
        text: "Over the last decade, beekeeping has moved from the countryside to the roofs of city office blocks and hotels. Supporters argue that rooftop hives help urban gardens and balcony plants set fruit, because bees travel between scattered green spaces that a single hive could not otherwise connect. In one survey of twelve cities, however, honey produced in dense districts contained a wider range of pollens than expected, suggesting that small parks and street trees are more valuable than planners had assumed. The same study warned that adding hives too quickly can harm wild bees, which compete for the same limited flowers. Ecologists therefore recommend planting more flowers before installing new colonies.",
      },
    ],
    prompt: "What points does the speaker make about urban beekeeping?",
    options: [
      "Rooftop hives can pollinate plants across scattered city green spaces.",
      "Honey from central districts came from a wider variety of plants than researchers expected.",
      "Adding many hives quickly may put pressure on wild bee species.",
      "Urban honey was found to contain more pollutants than rural honey.",
      "Hives on roofs produce more honey per colony than hives in fields.",
    ],
    answers: [0, 1, 2],
    explanation:
      "The speaker says bees link scattered green spaces, that honey from dense districts contained a wider range of pollens than expected, and that adding hives too quickly can harm wild bees through competition. No comparison of pollution levels or honey yields is made.",
  },
  {
    id: "d-mcqm-l-02",
    type: "mcq-multiple",
    audio: [
      {
        voice: "Samantha",
        text: "Sleep researchers have long suspected that the sleeping brain continues to process the day's experiences. In a recent experiment, volunteers learned a list of word pairs in the afternoon and were then asked to recall them the next morning. Those who slept for at least seven hours remembered about twenty percent more pairs than those who were kept awake. Brain recordings taken during sleep showed brief bursts of activity that replayed the same patterns seen during learning. The researchers think these bursts help move new information from the hippocampus, where memories form quickly, into longer-term storage in the cortex. The study also found that late-night study sessions followed by too little sleep produced almost no improvement.",
      },
    ],
    prompt: "What does the speaker say about the experiment on sleep and memory?",
    options: [
      "Volunteers who slept at least seven hours recalled more pairs than those who stayed awake.",
      "Sleepers recalled more pairs than they had originally learned the previous afternoon.",
      "Brain recordings showed brief bursts that replayed patterns from learning.",
      "Late-night study followed by too little sleep produced a clear gain in recall.",
      "The hippocampus was found to store memories permanently during sleep.",
    ],
    answers: [0, 2],
    explanation:
      "Sleepers who had at least seven hours recalled about twenty percent more pairs than those kept awake, and recordings showed brief bursts replaying learning patterns. Recall was tested against the list learned the previous afternoon, late-night study with little sleep gave almost no gain, and the hippocampus forms memories quickly rather than storing them permanently.",
  },
  {
    id: "d-mcqm-l-03",
    type: "mcq-multiple",
    audio: [
      {
        voice: "Karen",
        text: "Roman harbours built more than two thousand years ago still stand in the sea, and engineers have long wondered why. Modern concrete usually cracks and weakens when salt water reaches its reinforcing steel. Roman builders used no steel bars. Instead they mixed lime, volcanic ash and pieces of rubble, and they often dropped large stones into the centre of the walls. A recent analysis found that seawater actually strengthens this material over time. It dissolves some of the volcanic ash, and the resulting minerals grow into cracks and seal them. The process is slow and works only in certain conditions, so researchers do not claim that Roman concrete is a simple replacement for modern mixes. They suggest, however, that it offers ideas for structures exposed to the sea.",
      },
    ],
    prompt: "What does the speaker say about Roman concrete?",
    options: [
      "Roman builders used steel bars to reinforce their harbour walls.",
      "Seawater dissolves some volcanic ash, and minerals then seal cracks.",
      "Salt water actually makes the material stronger over time.",
      "Engineers now consider it a simple replacement for modern concrete.",
      "Roman builders mixed only lime and sand, without rubble or ash.",
    ],
    answers: [1, 2],
    explanation:
      "The Romans used no steel bars and mixed lime, volcanic ash and rubble, so claims about steel reinforcement or a lime-and-sand-only mix are false. The analysis found that seawater dissolves volcanic ash and that minerals then grow into cracks, strengthening the material; the speaker explicitly rejects the idea that this makes it a simple replacement for modern concrete.",
  },
  {
    id: "d-mcqm-l-04",
    type: "mcq-multiple",
    audio: [
      {
        voice: "Daniel",
        text: "When people discuss plastic pollution, they usually picture the ocean. Far more plastic, however, ends up in the soil. Sewage sludge spread on farmland carries tiny fibres from washing machines, and plastic mulch used to warm crop beds slowly breaks into fragments. In a laboratory study, earthworms exposed to soil with high levels of these fragments gained less weight than a control group. The researchers also noticed that the worms withdrew into their burrows more often and left behind more fragmented soil. They caution that laboratory doses were higher than typical field levels, but they argue that the results show a need to monitor soils as closely as rivers. Simple changes, such as switching to biodegradable mulch, may already reduce the load.",
      },
    ],
    prompt: "What findings about microplastics in soil does the speaker report?",
    options: [
      "Sewage sludge spread on farmland carries tiny plastic fibres.",
      "Earthworms exposed to high levels of the fragments gained less weight.",
      "Plastic mulch stays intact for many decades and does not break up.",
      "Researchers found that field doses on farms were higher than their laboratory doses.",
      "The team argues that soils need to be monitored as closely as rivers.",
    ],
    answers: [0, 1, 4],
    explanation:
      "Sludge spread on farmland carries plastic fibres, worms exposed to high fragment levels gained less weight, and the team argues soils deserve monitoring as close as rivers. Plastic mulch breaks into fragments, laboratory doses were higher than typical field levels, and the worms withdrew into burrows more often without abandoning them.",
  },
  {
    id: "d-mcqm-l-05",
    type: "mcq-multiple",
    audio: [
      {
        voice: "Samantha",
        text: "Most employers still rely on the traditional job interview, where managers chat with candidates and form an overall impression. Occupational psychologists have repeatedly found, however, that this approach predicts future performance poorly. In one long-running review of dozens of studies, unstructured interviews explained only about a fifth of the variation in how well new staff later performed. Structured interviews did much better. In these, every candidate answers the same questions in the same order, and the answers are scored against a fixed set of criteria. Structured interviews also reduced the influence of an interviewer's first impressions. Critics point out that they take longer to design and can feel stiff to candidates. Yet the evidence suggests that the extra preparation pays off in better hiring decisions.",
      },
    ],
    prompt: "What advantages of structured job interviews does the speaker mention?",
    options: [
      "They predict later job performance better than unstructured interviews do.",
      "They ask every candidate the same questions in the same order, scored against fixed criteria.",
      "They take longer to design and can feel stiff to candidates.",
      "They give managers more freedom to follow their own interests.",
      "They explain about a fifth of the variation in how new staff later perform.",
    ],
    answers: [0, 1],
    explanation:
      "Structured interviews predicted performance better and asked every candidate the same questions in the same order, scored against fixed criteria. The longer design time and stiff feel are drawbacks, not advantages; the fifth-of-the-variation figure describes unstructured interviews, and extra managerial freedom is not mentioned.",
  },
];

export default items;
