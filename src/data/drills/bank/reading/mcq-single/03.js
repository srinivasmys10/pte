const items = [
  {
    id: "d-mcqs-r-11",
    type: "mcq-single",
    text: "Data centres consume large amounts of electricity, and most of that energy eventually leaves as heat. In the past this heat was simply expelled into the atmosphere, but several cities now pipe it into district heating networks that warm homes, offices and swimming pools. The idea sounds straightforward, yet the economics are demanding. A data centre must be near enough to potential users for the heat to be delivered without large losses, and heat pumps may be needed to raise the temperature to a useful level. Demand for waste heat is also seasonal, while servers run all year. Early schemes have therefore depended on partnerships between technology firms and local utilities, sometimes supported by public funding. Engineers argue that such projects are most practical when planned into new buildings from the start, rather than added to existing facilities later.",
    prompt: "Why can using waste heat from data centres be difficult?",
    options: [
      "The heat is too hot to be carried through ordinary district pipes.",
      "Data centres operate for only part of the year, creating seasonal demand.",
      "Heat pumps cannot raise temperatures enough for domestic heating.",
      "Heat must be near users, while demand for it is seasonal.",
    ],
    answer: 3,
    explanation:
      "The passage says the data centre must be near enough to users for the heat to be delivered without large losses, and that demand for waste heat is seasonal while servers run all year. It mentions heat pumps as a possible solution, not something incapable of raising temperatures enough.",
  },
  {
    id: "d-mcqs-r-12",
    type: "mcq-single",
    text: "Public health campaigns often set a neat numerical target, such as ten thousand steps a day, because simple goals are easy to remember. But exercise scientists point out that the figure originated in an old advertising slogan rather than in clinical evidence. Reviews of recent studies find that health benefits rise with activity but tend to level off at noticeably lower levels, and that the greatest improvement occurs when people move from very little activity to a moderate amount. In other words, someone who walks for twenty minutes after a largely sedentary day may gain more than a person who already walks five thousand steps and tries to reach ten. The practical message is encouraging: small increases matter. Targets can still help people track progress, but they should not be treated as a sharp dividing line between healthy and unhealthy behaviour.",
    prompt: "What do exercise scientists suggest about small increases in activity?",
    options: [
      "They matter only for people who already walk ten thousand steps a day.",
      "They can produce the largest gains for currently inactive people.",
      "They are less valuable than reaching a fixed daily step target.",
      "They are useful mainly because they are easy for advertisers to promote.",
    ],
    answer: 1,
    explanation:
      "The passage says the greatest improvement occurs when people move from very little activity to a moderate amount, so someone who walks for twenty minutes after a sedentary day may gain more than someone already near ten thousand steps. It also says targets should not be treated as a sharp dividing line.",
  },
  {
    id: "d-mcqs-r-13",
    type: "mcq-single",
    text: "Peatlands cover only a small share of the world's land surface, yet they store roughly twice as much carbon as all the world's forests combined. This storage is possible because peat forms slowly in waterlogged, low-oxygen conditions, where dead plants decay far more slowly than they would in ordinary soil. The same conditions make peatlands vulnerable. When a bog is drained for agriculture, forestry or fuel extraction, oxygen enters the peat and microorganisms begin releasing the stored carbon as carbon dioxide. A drained bog can continue emitting for decades even after the original activity has stopped. Restoration therefore aims first at raising the water table, often by blocking drainage ditches. Reflooding does not restore the original ecosystem quickly, but it can reduce emissions considerably and may allow peat to begin accumulating again over many years.",
    prompt: "Why can a drained peatland keep releasing carbon long after drainage ends?",
    options: [
      "Peat continues to form quickly in drained soils and then releases carbon.",
      "Forests planted on drained bogs store less carbon than the peat once did.",
      "Oxygen entering the dried peat allows microorganisms to break it down.",
      "Water tables rise naturally once the drainage ditches are blocked again.",
    ],
    answer: 2,
    explanation:
      "The passage explains that when a bog is drained, oxygen enters the peat and microorganisms begin releasing the stored carbon as carbon dioxide, which can continue for decades. Blocking ditches is a restoration measure, not the cause of ongoing emissions.",
  },
  {
    id: "d-mcqs-r-14",
    type: "mcq-single",
    text: "A language disappears when its last fluent speakers die, but the process usually begins long before that point. As economic and social opportunities shift toward a dominant language, bilingual parents may use the majority language at home, often with the best intentions, so that their children will do well at school. Children then grow up understanding a little of the family language but speaking it rarely. By the time the third generation arrives, the language may survive only in songs, recipes and a few words. Linguists stress that documenting such languages is urgent, since each one records generations of knowledge about local plants, weather and social customs. Yet they also acknowledge that recordings are not the same as a living community of speakers. Revitalisation, where it succeeds, usually depends on speakers themselves, often through early-childhood schooling and public recognition rather than archival work alone.",
    prompt: "What does the passage say about recordings of endangered languages?",
    options: [
      "They are valuable but cannot replace living speakers.",
      "They are more useful for scientists than for revitalisation programmes.",
      "They are enough to keep a language alive after its last speakers die.",
      "They work best when schools use them instead of local teachers.",
    ],
    answer: 0,
    explanation:
      "The passage says documenting endangered languages is urgent because they record local knowledge, but that recordings are not the same as a living community of speakers. It notes that successful revitalisation usually depends on speakers themselves, through early-childhood schooling and public recognition rather than archival work alone.",
  },
  {
    id: "d-mcqs-r-15",
    type: "mcq-single",
    text: "A four-day working week, in which employees work the same total hours over fewer days, is different from a reduced-hours week, in which they work fewer hours for the same pay. Most public trials in offices and service firms have tested the reduced-hours version, and many reported that output stayed level while staff reported lower stress. The results are striking, but interpreting them requires care. Firms that volunteer for trials may already have efficient systems or may select motivated staff, so the findings may not apply to workplaces with shift work, hospitals or factories where a day's output depends directly on hours present. Some trial organisations also adjusted their practices during the experiment, simplifying meetings or cutting unnecessary reports. Economists therefore argue that the model deserves attention, but that the most useful evidence will come from sectors outside the professional office.",
    prompt: "Why might the trial results not apply to hospitals and factories?",
    options: [
      "Such workplaces already operate with the most efficient systems available.",
      "Their staff generally prefer longer shifts to shorter working weeks.",
      "Most public trials of reduced hours took place in these sectors first.",
      "In these settings, output depends directly on hours worked on site.",
    ],
    answer: 3,
    explanation:
      "The passage says the findings may not apply to workplaces with shift work, hospitals or factories where a day's output depends directly on hours present. It also notes that firms volunteering for trials may already have efficient systems, but that applies to the trial firms rather than to hospitals and factories.",
  },
];
export default items;
