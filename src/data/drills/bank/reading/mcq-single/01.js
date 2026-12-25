const items = [
  {
    id: "d-mcqs-r-01",
    type: "mcq-single",
    text: "For much of the twentieth century, city planners treated travel as a problem to be solved with more roads. The results were often self-defeating: wider roads attracted more cars, and neighbourhoods became separated from the shops, schools and workplaces they depended on. A newer approach, often called the fifteen-minute city, reverses the assumption. It asks instead how many everyday destinations a resident can reach without a car in fifteen minutes of walking or cycling. Supporters argue that the measure matters less for the environment alone than for everyday fairness: people who cannot drive, whether because of age, income or disability, benefit most from local services. Critics note that dense, mixed-use neighbourhoods are easier to create in new districts than in sprawling suburbs already built around the car.",
    prompt: "What reason do supporters give for valuing the fifteen-minute city?",
    options: [
      "It guarantees that every resident will own fewer cars.",
      "It is cheaper to build than new roads in expanding suburbs.",
      "It helps people who cannot drive reach daily services more easily.",
      "It removes the need for public transport in even the densest districts.",
    ],
    answer: 2,
    explanation:
      "Supporters emphasise everyday fairness, noting that people unable to drive because of age, income or disability gain most from local services. The passage treats environmental benefits as secondary and never claims that public transport becomes unnecessary.",
  },
  {
    id: "d-mcqs-r-02",
    type: "mcq-single",
    text: "Coral reefs can recover from a severe bleaching event, but the recovery is rarely straightforward. After a heatwave kills many adult corals, the remaining larvae may settle on reefs far away, and the new colonies often take years to grow large enough to provide shelter for fish. Restoration projects have tried to speed up this process by growing coral fragments in underwater nurseries and then transplanting them onto damaged reefs. Early projects measured success by survival rates alone, which could be misleading: a transplanted colony may survive yet remain too small to reproduce. Researchers now prefer to count how many corals reach reproductive size and how many species return. Even so, restoration works only where water quality and temperatures allow; it cannot compensate for repeated warming.",
    prompt: "Why do researchers now measure restoration success differently?",
    options: [
      "Surviving transplants may still be too small to reproduce.",
      "Nursery-grown corals are too fragile to survive transplantation.",
      "Survival counts are too difficult to collect underwater.",
      "Fish populations recover faster than coral colonies do.",
    ],
    answer: 0,
    explanation:
      "The passage says measuring survival alone could be misleading because a transplanted colony may survive yet remain too small to reproduce. Researchers therefore count corals that reach reproductive size and the number of species that return.",
  },
  {
    id: "d-mcqs-r-03",
    type: "mcq-single",
    text: "Roman harbour structures have survived two thousand years of seawater, while many modern concrete piers need repair within decades. For a long time, scholars attributed this durability to a single ingredient, volcanic ash, which the Romans mixed with lime. Recent analysis of drill cores has complicated that explanation. It shows that the concrete contains small lumps of lime that appear to have been incompletely mixed. When a crack forms and seawater seeps in, it dissolves these lumps, and the dissolved calcium can then fill the crack with new minerals. In other words, the material's weakness, uneven mixing, may be a source of its long-term strength. Engineers caution, however, that Roman concrete sets too slowly for many modern uses and that its recipe cannot simply be copied for today's buildings.",
    prompt: "What did the recent analysis of drill cores suggest about Roman concrete?",
    options: [
      "Volcanic ash played no role in the durability of Roman concrete.",
      "Roman builders deliberately added minerals to repair cracks.",
      "Modern concrete could match its durability if it set more slowly.",
      "Uneven mixing may have helped the concrete repair itself.",
    ],
    answer: 3,
    explanation:
      "The cores contained lumps of lime that were incompletely mixed; when seawater dissolves them, the calcium can fill cracks with new minerals. The passage calls uneven mixing a possible source of strength rather than a deliberate repair method, and it complicates rather than dismisses the role of volcanic ash.",
  },
  {
    id: "d-mcqs-r-04",
    type: "mcq-single",
    text: "Students often prefer to study one topic for a long block, believing that concentration is more efficient than switching between subjects. Yet experiments on learning consistently show the opposite: when the same total study time is divided into shorter sessions spread over several days, retention is usually better than when the time is gathered into a single session. This is known as the spacing effect. One explanation is that each spaced session begins with a small amount of forgetting, and retrieving the material again strengthens memory more than rereading it while it is still fresh. The finding does not mean that switching topics is always better; the benefit depends on what is spaced. Spacing practice on distinct skills, such as different types of mathematics problem, helps learners choose the right method later, but spacing very similar items can simply confuse beginners.",
    prompt: "According to the passage, why does spacing improve retention?",
    options: [
      "It reduces the total amount of study time students need to spend.",
      "Each later session requires effortful retrieval.",
      "It prevents students from forgetting anything between sessions.",
      "It makes students concentrate on one skill for longer periods.",
    ],
    answer: 1,
    explanation:
      "The passage explains that each spaced session begins with a small amount of forgetting, and that retrieving the material again strengthens memory more than rereading it while it is still fresh. Spacing does not eliminate forgetting or reduce total study time.",
  },
  {
    id: "d-mcqs-r-05",
    type: "mcq-single",
    text: "Governments increasingly use nudges, small changes to the way choices are presented, to encourage people to save energy, pay taxes or save for retirement. A reminder letter, for example, might tell a household that most neighbours have already reduced their electricity use. Such techniques are cheap compared with subsidies or fines, and some trials report modest but genuine effects. Yet critics raise two objections. First, published trials may overstate success, because teams often test several versions of a message and report only the version that performed best. Second, a nudge that works in one country or for one type of household may fail elsewhere. Supporters respond that nudges are never meant to replace regulations; they are best seen as a low-cost supplement whose results should be tested carefully before being adopted at scale.",
    prompt: "What is the critics' objection to relying on published nudge trials?",
    options: [
      "Nudges are actually far more expensive to deliver than subsidies, fines or tax rebates.",
      "People usually ignore reminders from government departments.",
      "Published results may overstate success because of selective reporting.",
      "Nudges are intended to replace regulation in most cases.",
    ],
    answer: 2,
    explanation:
      "The passage says published trials may overstate success because teams test several versions of a message and report only the best-performing one. It also states that nudges are cheap compared with subsidies or fines and are not meant to replace regulations.",
  },
];
export default items;
