// Mock Exam Set 5 — Exam Week (Exam-hard). Original content authored for Superior Sprint PTE Academic.

const HIW1_AUDIO =
  "The authentication of a painting is rarely a matter of expert intuition alone. Specialists now combine stylistic analysis with technical evidence, examining the weave of the canvas and the chemical composition of pigments. A portrait attributed to the seventeenth century may contain a synthetic blue pigment that did not exist until the nineteenth. Such discoveries rarely settle the question by themselves, because later restoration can introduce materials absent from the original. Responsible scholars therefore publish their findings in full, accepting that doubt is often the most honest conclusion.";

const HIW2_AUDIO =
  "Second-hand clothing was once dismissed as a marginal trade, but it now occupies a significant share of the fashion market. Online resale platforms have lowered the cost of listing and shipping garments, while consumers concerned about waste have begun to treat resale as a routine habit. The environmental benefits, however, are easily exaggerated. New purchases may simply replace others, and transporting garments across continents generates emissions. Analysts therefore argue that resale should be judged as one component of a broader strategy for reducing consumption, not as an excuse to keep buying.";

const withSlips = (audioText, slips) => {
  const tokens = audioText.split(/\s+/);
  Object.entries(slips).forEach(([index, replacement]) => {
    tokens[Number(index)] = replacement;
  });
  return tokens;
};

const set5 = {
  id: "set5",
  number: 5,
  title: "Exam Week",
  difficulty: "Exam-hard",
  blurb: "The dress rehearsal. Hardest vocabulary and the least forgiving distractors.",
  sections: {
    speaking: [
      {
        id: "m5-intro",
        type: "personal-intro",
        prompt: "Introduce yourself. Talk about your background, your studies or work, and why you are taking PTE Academic.",
      },
      {
        id: "m5-ra-1",
        type: "read-aloud",
        text: "Medieval craft guilds were far more than trade associations. They regulated training, set quality standards and cared for members in sickness or old age. Their surviving records, though fragmentary, reveal how ordinary people negotiated wages, apprenticeships and status within a world governed by custom rather than contract.",
      },
      {
        id: "m5-ra-2",
        type: "read-aloud",
        text: "The acoustics of a concert hall depend on far more than its seating capacity. Ceiling reflections, the texture of plaster and even the resonant properties of timber shape how listeners experience sound. Architects therefore collaborate closely with acousticians long before the first stone is laid, testing scale models and adjusting volumes to prevent echoes.",
      },
      {
        id: "m5-ra-3",
        type: "read-aloud",
        text: "In common-law systems, a judgment is rarely confined to the parties in dispute. The reasoning on which it rests may bind later courts, lending stability to legal practice while also inviting gradual revision. Judges distinguish earlier cases on their facts, and through this disciplined conversation between past and present the law adapts without losing continuity.",
      },
      {
        id: "m5-ra-4",
        type: "read-aloud",
        text: "Psychologists once assumed that long-term memories became fixed shortly after encoding. More recent research suggests that each act of recall can temporarily render a memory malleable, so that new information may be woven into it before it is stored again. This process, known as reconsolidation, helps explain why testimony shifts over time.",
      },
      {
        id: "m5-ra-5",
        type: "read-aloud",
        text: "Linguists estimate that several thousand languages are currently spoken, yet many are no longer being learned by children. When a language loses its last generation of fluent speakers, it takes with it an intricate classification of landscape, kinship and memory. Revitalisation programmes succeed only when communities themselves control the agenda and the funding.",
      },
      {
        id: "m5-ra-6",
        type: "read-aloud",
        text: "Climate change is increasingly reshaping patterns of human mobility, though most displacement occurs within borders rather than across them. Farmers facing repeated drought may move first to nearby towns, while longer-term migration often follows the slow erosion of livelihoods. Policymakers are only beginning to design legal frameworks that match this reality.",
      },
      {
        id: "m5-rs-1",
        type: "repeat-sentence",
        audio: [{ voice: "Samantha", text: "Public broadcasters are increasingly judged on how well they serve underserved audiences." }],
      },
      {
        id: "m5-rs-2",
        type: "repeat-sentence",
        audio: [{ voice: "Daniel", text: "The museum lent several contested artefacts to institutions in the countries that requested them." }],
      },
      {
        id: "m5-rs-3",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "Engineers are designing batteries that can be recycled without losing their storage capacity." }],
      },
      {
        id: "m5-rs-4",
        type: "repeat-sentence",
        audio: [{ voice: "Samantha", text: "Researchers must obtain informed consent before collecting data from vulnerable participants." }],
      },
      {
        id: "m5-rs-5",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "Schools that delay formal grading often report greater student engagement in the early years." }],
      },
      {
        id: "m5-rs-6",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "Rising ocean temperatures have forced many fish species to migrate towards cooler waters." }],
      },
      {
        id: "m5-rs-7",
        type: "repeat-sentence",
        audio: [{ voice: "Samantha", text: "Pilot programmes testing unconditional cash payments have produced mixed but instructive results." }],
      },
      {
        id: "m5-rs-8",
        type: "repeat-sentence",
        audio: [{ voice: "Daniel", text: "Conservators removed layers of yellowed varnish to reveal the painting's original colours." }],
      },
      {
        id: "m5-rs-9",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "Overuse of antibiotics in livestock remains a major contributor to drug resistance." }],
      },
      {
        id: "m5-rs-10",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "Ranked-choice voting can reduce wasted ballots but confuses some first-time voters." }],
      },
      {
        id: "m5-di-1",
        type: "describe-image",
        visual: {
          kind: "bar",
          title: "Renewable electricity generation by region, 2019 and 2023",
          caption: "Share of total electricity generated from renewable sources. Illustrative data.",
          unit: "%",
          labels: ["Europe", "North America", "East Asia", "South Asia", "Latin America"],
          series: [
            { name: "2019", values: [32, 18, 15, 14, 46] },
            { name: "2023", values: [44, 26, 24, 21, 55] },
          ],
        },
      },
      {
        id: "m5-di-2",
        type: "describe-image",
        visual: {
          kind: "line",
          title: "Average daily minutes spent with selected media, 2015–2023",
          caption: "Illustrative survey data for adults aged 18–34.",
          unit: "minutes",
          labels: ["2015", "2017", "2019", "2021", "2023"],
          series: [
            { name: "Streaming video", values: [24, 36, 58, 82, 96] },
            { name: "Print newspapers", values: [28, 22, 17, 13, 10] },
          ],
        },
      },
      {
        id: "m5-di-3",
        type: "describe-image",
        visual: {
          kind: "pie",
          title: "Sources of university research funding, 2024",
          caption: "Share of total research income across surveyed universities. Illustrative data.",
          unit: "%",
          labels: ["Government grants", "Industry contracts", "Student fees", "Endowments", "International agencies"],
          series: [{ name: "Share of total funding", values: [38, 24, 18, 12, 8] }],
        },
      },
      {
        id: "m5-di-4",
        type: "describe-image",
        visual: {
          kind: "table",
          title: "Endangered languages by region, 2024",
          caption: "Illustrative linguistic survey data.",
          columns: ["Region", "Endangered languages", "With active teaching programmes", "Average remaining speakers"],
          rows: [
            ["Oceania", "412", "38", "240"],
            ["Africa", "318", "64", "1,900"],
            ["Americas", "246", "52", "670"],
            ["Asia", "189", "41", "3,400"],
            ["Europe", "44", "19", "120"],
          ],
        },
      },
      {
        id: "m5-di-5",
        type: "describe-image",
        visual: {
          kind: "process",
          title: "How a municipal archive preserves a paper record",
          caption: "Standard conservation workflow for fragile documents.",
          steps: [
            "Accession and condition check",
            "Cleaning and flattening",
            "Neutralisation of acidity",
            "Repair with Japanese tissue",
            "Encapsulation and storage",
            "Catalogue entry and digitisation",
          ],
        },
      },
      {
        id: "m5-rl-1",
        type: "retell-lecture",
        topic: "Persuasion shortcuts: reciprocity and scarcity",
        audio: [
          {
            voice: "Daniel",
            text: "Good morning. Today I want to challenge the assumption that persuasion depends mainly on the strength of an argument. More than half a century of research suggests that people often decide quickly, using simple shortcuts, and then justify those decisions afterwards. One of the most powerful shortcuts is reciprocity: when someone gives us a small favour, we feel obliged to return it, even if we never asked for anything. The second is scarcity. When a choice appears limited, whether because of a deadline or a restricted supply, its perceived value rises sharply. Charities exploit both principles when they send unsolicited address labels or announce that matching funds will expire at midnight. My point is not that these tactics are always unethical, but that their effectiveness should make us cautious. Recognising the mechanism is the first step towards resisting it.",
          },
        ],
      },
      {
        id: "m5-rl-2",
        type: "retell-lecture",
        topic: "Hospital design and patient recovery",
        audio: [
          {
            voice: "Karen",
            text: "The lecture examined why the design of a hospital can influence how quickly patients recover. The speaker first described a classic study in which patients with a view of trees left hospital sooner and needed fewer painkillers than patients facing a brick wall. She cautioned that the study is often oversimplified, since many variables were not controlled, but argued that the underlying idea has since been tested more rigorously. Natural light helps regulate sleep cycles, and quiet, well-oriented corridors reduce stress for staff as well as patients. The key claim was that good hospital architecture is not a luxury. Because buildings shape behaviour and mood every day, they should be treated as part of clinical care rather than as a merely aesthetic concern.",
          },
        ],
      },
      {
        id: "m5-asq-1",
        type: "answer-short",
        audio: [{ voice: "Samantha", text: "In economics, what term describes a market in which there is only one seller?" }],
        answer: "A monopoly",
        explanation: "A monopoly is a market with a single seller; an oligopoly, by contrast, has only a few large sellers.",
      },
      {
        id: "m5-asq-2",
        type: "answer-short",
        audio: [{ voice: "Samantha", text: "In architecture, what is the name of the curved structure that spans an opening and supports the weight above it?" }],
        answer: "An arch",
        explanation: "An arch is a curved structure that spans an opening and transfers the load above it to its supports.",
      },
      {
        id: "m5-asq-3",
        type: "answer-short",
        audio: [{ voice: "Karen", text: "What term describes false or misleading information spread inadvertently, without the intention to deceive?" }],
        answer: "Misinformation",
        explanation: "Misinformation is false information shared without intent to deceive; disinformation is spread deliberately.",
      },
      {
        id: "m5-asq-4",
        type: "answer-short",
        audio: [{ voice: "Daniel", text: "What is the name of the process by which green plants convert light energy into chemical energy?" }],
        answer: "Photosynthesis",
        explanation: "Photosynthesis uses light energy to convert carbon dioxide and water into glucose and oxygen.",
      },
      {
        id: "m5-asq-5",
        type: "answer-short",
        audio: [{ voice: "Samantha", text: "In scientific research, what do we call a testable statement that predicts the relationship between variables?" }],
        answer: "A hypothesis",
        explanation: "A hypothesis is a testable, falsifiable prediction about the relationship between variables.",
      },
      {
        id: "m5-sgd-1",
        type: "summarize-group-discussion",
        topic: "Museums and the restitution of contested artefacts",
        audio: [
          { speaker: "Dr. Amara Okafor", voice: "Samantha", text: "The question before us is whether museums holding artefacts acquired during the colonial period should return them automatically. I think the burden of proof should sit with the institution, not the claimant community." },
          { speaker: "Julian Reyes", voice: "Daniel", text: "I agree the burden is misplaced, but automatic return worries me. Some objects were legally purchased at the time, and museums can offer conservation and public access that the original community may lack." },
          { speaker: "Dr. Amara Okafor", voice: "Samantha", text: "Access is not ownership, Julian. And the argument that communities cannot care for their own heritage strikes me as paternalistic. Many claims concern ancestral remains and sacred objects that were never meant to be displayed at all." },
          { speaker: "Professor Ingrid Halvorsen", voice: "Karen", text: "I'd separate two categories. For sacred objects and human remains, return should be the default. For ordinary antiquities, long-term loans and shared custody are often more realistic and can build trust over time." },
          { speaker: "Julian Reyes", voice: "Daniel", text: "Shared custody sounds sensible, but who pays for it? Smaller museums fear that restitution will empty their galleries and that funding for new acquisitions will disappear." },
          { speaker: "Dr. Amara Okafor", voice: "Samantha", text: "That fear is real, but it is a problem of funding models, not of ethics. The public is also more likely to trust museums that acknowledge how their collections were assembled." },
          { speaker: "Professor Ingrid Halvorsen", voice: "Karen", text: "Then we agree on transparency at least. Institutions should publish provenance research, even when it embarrasses them, and set timescales for responding to claims." },
          { speaker: "Julian Reyes", voice: "Daniel", text: "Yes, and I would add that funders should support both sides of a restitution process, so that returning objects does not simply transfer the cost to poorer institutions." },
        ],
      },
      {
        id: "m5-sgd-2",
        type: "summarize-group-discussion",
        topic: "Regulating artificial intelligence in schools",
        audio: [
          { speaker: "Dr. Priya Menon", voice: "Karen", text: "Let us focus on whether secondary schools should permit generative artificial intelligence in written assignments. My view is that an outright ban is both unenforceable and educationally backward." },
          { speaker: "Marcus Webb", voice: "Daniel", text: "I am not convinced. Students who rely on these tools early may never develop the habit of struggling with a first draft, and teachers already lack the time to verify what is original." },
          { speaker: "Sofia Almeida", voice: "Samantha", text: "Could we treat it like a calculator? The calculator did not destroy mathematics teaching; it changed what was worth testing. Perhaps we should assess process and reasoning rather than the final product." },
          { speaker: "Dr. Priya Menon", voice: "Karen", text: "Exactly. If we design tasks that require justification and revision, the tool becomes visible in the work rather than hidden behind it." },
          { speaker: "Marcus Webb", voice: "Daniel", text: "That assumes well-resourced schools. In underfunded classrooms, a ban may be the only realistic safeguard, and the students most likely to be penalised are those without private tutors or reliable internet at home." },
          { speaker: "Sofia Almeida", voice: "Samantha", text: "That is a fair point about equity, but bans tend to punish honest students while others use the tools discreetly. Clear disclosure rules seem fairer than prohibition." },
          { speaker: "Dr. Priya Menon", voice: "Karen", text: "So we agree on disclosure and on redesigning assessment, but we disagree on whether restriction has any legitimate place." },
          { speaker: "Marcus Webb", voice: "Daniel", text: "I would accept a temporary restriction for younger pupils, provided schools invest in teaching critical use before lifting it." },
        ],
      },
      {
        id: "m5-rts-1",
        type: "respond-to-situation",
        situation: "You missed a compulsory laboratory session because of a sudden illness. Record a message for your course coordinator explaining your absence, apologising politely, and requesting an opportunity to complete the missed work before the end of the week.",
        audio: [{ voice: "Samantha", text: "You missed a compulsory laboratory session because of a sudden illness. Record a message for your course coordinator explaining your absence, apologising politely, and requesting an opportunity to complete the missed work before the end of the week." }],
      },
      {
        id: "m5-rts-2",
        type: "respond-to-situation",
        situation: "You coordinate volunteers at a community library. The guest conservator for Saturday's book-repair workshop has cancelled due to illness. Record a message for registered participants explaining the change, apologising, and telling them how to rebook for the following month.",
        audio: [{ voice: "Daniel", text: "You coordinate volunteers at a community library. The guest conservator for Saturday's book-repair workshop has cancelled due to illness. Record a message for registered participants explaining the change, apologising, and telling them how to rebook for the following month." }],
      },
    ],
    writing: [
      {
        id: "m5-swt-1",
        type: "summarize-written-text",
        sourceTitle: "Measuring What Matters: The Limits of GDP",
        text: "Gross domestic product, the total market value of goods and services produced within an economy, is the most widely reported indicator of national success. Yet it was never intended to serve as a comprehensive measure of wellbeing. One of its architects warned in the 1930s that national income could not reveal much about the health of a society, and decades of criticism have confirmed the point. GDP counts a hospital admission and a motorway expansion as growth, but it assigns no value to unpaid care, volunteering or the erosion of a wetland. It also says nothing about how income is distributed among households, so a country can record steady growth while most citizens experience stagnant living standards. Some critics conclude that GDP should be abandoned altogether. That would be a mistake. Because GDP is calculated using a consistent international framework, it remains indispensable for comparing economies and tracking short-term swings in demand. The wiser course is to retain it as one measure among several and to publish parallel accounts of household income, environmental depletion and unpaid work. New Zealand's wellbeing budget and similar experiments illustrate how this can be done. The goal is not to dethrone GDP, but to stop treating it as a summary of everything that matters.",
      },
      {
        id: "m5-swt-2",
        type: "summarize-written-text",
        sourceTitle: "Preserving Art That Has No Fixed Form",
        text: "The preservation of born-digital art has become one of the most urgent problems in cultural heritage. Works created on obsolete software, early websites or interactive installations often survive only as long as the hardware and code that support them. Unlike a painting, which may be restored centuries later, a digital work can vanish the moment a format is no longer supported. Museums have responded by treating the artwork as a set of instructions rather than a fixed object. Conservators interview the artist, document the code and emulate old operating systems so that the work can be experienced again. Each decision alters the original in some way: an emulator may reproduce the image but not the sluggishness of an early machine, and an artist may accept changes that a curator would not. Critics argue that this approach turns preservation into interpretation and that institutions are quietly rewriting works while claiming to save them. Others reply that every restoration involves interpretation and that waiting for perfect fidelity would guarantee loss. The debate has practical consequences, because funding for digital conservation is scarce and collections compete for it. What is clear is that the old distinction between preserving an object and preserving its meaning breaks down when the object is a sequence of instructions.",
      },
      {
        id: "m5-essay",
        type: "write-essay",
        prompt: "Write a 200–300 word essay on the following topic: Should governments be required to publish the algorithms used in public decision-making, even when private companies hold the code?",
      },
    ],
    reading: [
      {
        id: "m5-fibd-1",
        type: "fib-dropdown",
        text: "The modern museum has a curiously commercial ancestry. Its earliest [1] were the private collections of wealthy families, displayed in a single room known as a cabinet of curiosities. Visitors were usually [2] by invitation, and the objects were arranged to provoke wonder rather than to illustrate a systematic argument. During the eighteenth century, collecting practices gradually became more [3], as naturalists began classifying specimens and cataloguing them in ways that [4] the methods of the laboratory. The opening of public collections transformed the institution once more. Access was still [5] by class and dress, yet the idea that a nation's treasures should be seen by its citizens took root. By the nineteenth century, the museum had become an instrument of public instruction, and its displays were expected to [6] a particular account of history.",
        blanks: [
          { options: ["spectators", "predecessors", "successors", "publishers"], answer: 1 },
          { options: ["excluded", "summoned", "admitted", "appointed"], answer: 2 },
          { options: ["systematic", "sporadic", "theatrical", "lenient"], answer: 0 },
          { options: ["contradicted", "replaced", "delayed", "mirrored"], answer: 3 },
          { options: ["expanded", "restricted", "funded", "monitored"], answer: 1 },
          { options: ["conceal", "transcribe", "convey", "repeat"], answer: 2 },
        ],
      },
      {
        id: "m5-fibd-2",
        type: "fib-dropdown",
        text: "Embodied cognition is the view that mental processes are shaped, in fundamental ways, by the body and its interactions with the environment. Traditional accounts treated the mind as a kind of computer, [1] information from sensory input and computing responses according to internal rules. Embodied theorists reject this picture as too [2], arguing that perception is not a passive record of the world but an activity [3] to action. On their account, we perceive a chair as something to sit on before we perceive it as a collection of edges and surfaces. Critics object that the theory is often [4] imprecise to be tested, since it is unclear which bodily processes count as genuinely cognitive. Supporters reply that the framework has generated [5] predictions about how posture, gesture and even temperature influence judgement. The debate remains unresolved, but it has [6] psychologists to take bodily experience more seriously.",
        blanks: [
          { options: ["processing", "processed", "processes", "to process"], answer: 0 },
          { options: ["concrete", "abstract", "literal", "modest"], answer: 1 },
          { options: ["opposed", "bound", "geared", "indifferent"], answer: 2 },
          { options: ["too", "so", "very", "quite"], answer: 0 },
          { options: ["redundant", "identical", "cautious", "novel"], answer: 3 },
          { options: ["prevented", "forbade", "prompted", "discouraged"], answer: 2 },
        ],
      },
      {
        id: "m5-fibd-3",
        type: "fib-dropdown",
        text: "Vernacular architecture refers to buildings produced without formal architects, using local materials and craft knowledge passed down through generations. Because such structures evolve slowly, they often [1] remarkably well to climate: thick earth walls moderate desert heat, while steep roofs shed heavy rain and snow. This responsiveness has attracted renewed attention as designers search for low-carbon alternatives to energy-[2] modern buildings. Yet vernacular traditions are not static relics. Builders adapt them when new materials become [3], and migration frequently introduces hybrid forms that combine imported techniques with local practice. Preservationists warn that rapid urbanisation can [4] these traditions before they are documented, while tourism can freeze them into performances for outsiders. The challenge, therefore, is to [5] the practical intelligence embedded in local building traditions without romanticising poverty or resisting necessary change.",
        blanks: [
          { options: ["object", "adapt", "appeal", "resort"], answer: 1 },
          { options: ["efficient", "abundant", "neutral", "intensive"], answer: 3 },
          { options: ["available", "scarce", "expensive", "obsolete"], answer: 0 },
          { options: ["preserve", "document", "erase", "renew"], answer: 2 },
          { options: ["discard", "harness", "export", "romanticise"], answer: 1 },
        ],
      },
      {
        id: "m5-fibd-4",
        type: "fib-dropdown",
        text: "Restorative justice offers an alternative to conventional criminal procedure by bringing offenders, victims and community members into direct dialogue. Rather than asking simply what law has been broken and how the offender should be punished, it asks who has been harmed, what needs have [1] and who bears responsibility for repair. Supporters argue that this reframing can [2] genuine accountability, because offenders must confront the human consequences of their actions rather than merely listen to a lawyer. Critics, however, contend that face-to-face meetings may [3] pressure on victims to forgive, and that the process assumes a willingness to remorse that many offenders lack. Empirical evidence is mixed but not discouraging: completed agreements are often [4] more frequently than conventional sentences, and participants tend to report greater satisfaction with the outcome. The approach is therefore best [5] as a supplement to, rather than a replacement for, formal justice. Its success depends heavily on skilled facilitators and on the [6] of resources that many jurisdictions struggle to provide.",
        blanks: [
          { options: ["fallen", "resolved", "arisen", "vanished"], answer: 2 },
          { options: ["foster", "undermine", "simulate", "postpone"], answer: 0 },
          { options: ["relieve", "remove", "divert", "place"], answer: 3 },
          { options: ["ignored", "fulfilled", "negotiated", "rejected"], answer: 1 },
          { options: ["dismissed", "rejected", "understood", "concealed"], answer: 2 },
          { options: ["availability", "cost", "distribution", "absence"], answer: 0 },
        ],
      },
      {
        id: "m5-fibd-5",
        type: "fib-dropdown",
        text: "News organisations once assumed that their editorial judgement would determine what readers saw each morning. Algorithmic distribution has [1] that assumption. Platforms now rank stories according to signals such as click-through rates and engagement, creating incentives that can favour the provocative over the significant. Defenders argue that personalisation is [2] neutral: it merely matches supply to heterogeneous demand, allowing readers with niche interests to find relevant reporting. Critics respond that the metrics are anything but neutral, since they [3] a particular model of attention that rewards outrage and brevity. The consequence is not merely commercial but epistemic. When the same article is shown to some readers and [4] from others, public debate fragments, and it becomes difficult to establish a shared factual basis for political argument. Some newsrooms have begun to experiment with ‘editorially curated’ feeds, in which human judgement [5] the algorithm rather than the reverse.",
        blanks: [
          { options: ["confirmed", "preserved", "echoed", "undermined"], answer: 3 },
          { options: ["hardly", "entirely", "scarcely", "never"], answer: 1 },
          { options: ["encode", "overcome", "conceal", "reverse"], answer: 0 },
          { options: ["delivered", "disclosed", "withheld", "offered"], answer: 2 },
          { options: ["follows", "guides", "replicates", "disables"], answer: 1 },
        ],
      },
      {
        id: "m5-mcqm-r-1",
        type: "mcq-multiple",
        text: "In multilingual communities, speakers frequently alternate between languages within a single conversation, a practice linguists call code-switching. Early researchers treated the phenomenon as evidence of linguistic confusion or incomplete mastery, but detailed recordings of actual speech overturned that view. Studies of bilingual children show that code-switching follows systematic grammatical rules rather than random mixing: speakers tend to switch at clause boundaries, and the grammar of each language constrains the other. Sociolinguistic work has added that switching also carries social meaning. A speaker may move into a heritage language to signal intimacy, or into a majority language to mark a formal or public stance. The practice is therefore best understood as a resource rather than a deficit. Even so, the widespread belief that mixing languages harms academic development persists in some schools, despite evidence that strong competence in a first language supports the acquisition of a second.",
        prompt: "Which of the following statements are supported by the passage?",
        options: [
          "Early researchers based their negative view of code-switching on detailed recordings of real conversation.",
          "Code-switching is constrained by the grammatical systems of both languages involved.",
          "Bilingual children mix languages mainly because they cannot yet distinguish between them.",
          "Speakers may use language choice to manage intimacy and formality.",
          "Strong evidence shows that mixing languages damages academic development.",
        ],
        answers: [1, 3],
        explanation: "The passage states that the grammar of each language constrains the other, and that switching can signal intimacy or a formal stance. It says the opposite of options A, C and E: recordings overturned the early negative view, switching follows systematic rules, and first-language competence supports second-language acquisition.",
      },
      {
        id: "m5-reorder-1",
        type: "reorder-paragraph",
        paragraphs: [
          "Papermaking emerged in China around the second century, where mulberry bark and plant fibres were beaten into a pulp and pressed into thin sheets.",
          "For centuries the technique remained largely confined to the region, but the westward expansion of Islamic commerce gradually carried it into Central Asia and then the Middle East.",
          "By the thirteenth century, paper mills had appeared in Italy, where water-powered machinery allowed craftsmen to increase production well beyond earlier methods.",
          "From these Italian workshops, the craft travelled north across the Alps, reaching German towns whose merchants needed cheap material for accounts and correspondence.",
          "The resulting abundance of writing material transformed administration, scholarship and eventually printing, demonstrating how a single manufacturing process can reshape intellectual life.",
        ],
        explanation: "The sequence moves chronologically and geographically from China to Central Asia and the Middle East, then to Italy, north across the Alps to German towns, and finally to the consequences. Each step picks up the location or product introduced in the previous one.",
      },
      {
        id: "m5-reorder-2",
        type: "reorder-paragraph",
        paragraphs: [
          "In the 1970s, atmospheric chemists warned that chlorofluorocarbons, widely used in refrigerators and aerosols, were thinning the ozone layer.",
          "Their warning prompted unusual scientific and diplomatic urgency, because a thinner ozone layer allowed more ultraviolet radiation to reach the surface.",
          "In 1987, governments signed the Montreal Protocol, agreeing to phase out ozone-depleting substances and to review the timetable as new evidence emerged.",
          "The treaty was later strengthened repeatedly, and the ozone layer is now on a slow path to recovery, although progress depends on compliance by every producer.",
        ],
        explanation: "The first sentence introduces the problem and its cause; the second states the consequence and the urgency it created; the third names the 1987 treaty response; the fourth describes the treaty's later strengthening and results.",
      },
      {
        id: "m5-fibdd-1",
        type: "fib-drag-drop",
        text: "Stoicism originated in Athens around the third century BCE and later flourished in Rome, where its practical ethical advice attracted soldiers, senators and enslaved people alike. Its central claim is that we should focus on what is within our [1] and accept what is not. Health, reputation and wealth, the Stoics argued, are not genuine goods, because they can be lost and because [2] on them makes us vulnerable to anxiety. What matters instead is the exercise of reason: acting [3] and judging events according to their true nature. Death, illness and poverty are not misfortunes, the Stoic maintains, but simply material for a [4] response. This does not mean passivity. Stoic texts repeatedly [5] civic duty and insist that a wise person should engage in public life. The aim is not to withdraw from the world but to act within it without being [6] by its outcomes.",
        bank: ["control", "dependence", "rationally", "reasoned", "emphasise", "disturbed", "approval", "rapidly", "ignore"],
        answers: ["control", "dependence", "rationally", "reasoned", "emphasise", "disturbed"],
      },
      {
        id: "m5-fibdd-2",
        type: "fib-drag-drop",
        text: "Linear perspective is a technique for representing three-dimensional space on a flat surface by making parallel lines appear to [1] at a single vanishing point. Although the underlying geometry was understood in antiquity, most art historians credit its systematic use to early fifteenth-century Florence, where practitioners began to [2] the technique as a branch of applied mathematics. The innovation was more than a technical [3]. It placed the viewer at a definite position and made painting seem like a window onto a measurable world. Contemporary critics sometimes describe it as merely conventional, [4] that other cultures had represented depth quite differently. Yet for several centuries European painters found the system indispensable, and it shaped not only art but also staging, cartography and [5] drawing. Only with the arrival of photography and modernism was its authority seriously [6].",
        bank: ["converge", "treat", "device", "noting", "architectural", "challenged", "obstacle", "divide", "restored"],
        answers: ["converge", "treat", "device", "noting", "architectural", "challenged"],
      },
      {
        id: "m5-fibdd-3",
        type: "fib-drag-drop",
        text: "In the late 1960s, an influential essay argued that shared resources are inevitably degraded when rational individuals act in their own [1]. Its parable of herders overstocking a common pasture became a staple of environmental policy and seemed to justify either privatisation or state [2]. The argument, however, rests on a hidden assumption: that users cannot communicate or devise rules. Detailed field studies later showed that communities frequently [3] locally agreed limits on grazing, fishing and irrigation, enforcing them through [4] as well as formal penalties. The real tragedy, these researchers suggest, is not inherent in shared ownership but occurs when institutions [5] to adapt to changing conditions. One lesson for policy is that external regulators should be [6] of local knowledge and should design rules that communities can monitor themselves. Where trust is already [7], outside intervention is more likely to be tolerated.",
        bank: ["interest", "regulation", "impose", "censure", "fail", "mindful", "established", "profit", "cautious", "eroded"],
        answers: ["interest", "regulation", "impose", "censure", "fail", "mindful", "established"],
      },
      {
        id: "m5-fibdd-4",
        type: "fib-drag-drop",
        text: "The ‘right to be forgotten’ allows individuals to request that search engines remove links to information that is outdated, irrelevant or [1] in relation to their current lives. The principle was established in the European Union after a court ruled that a Spanish man could ask for links to a newspaper notice about his repossessed home to be [2] from search results, even though the notice itself remained online. Supporters regard the ruling as a necessary defence of privacy in an age of [3] memory. Critics see it as a threat to the historical record and to freedom of expression, arguing that it allows public figures to [4] embarrassing coverage. In practice, search engines must weigh the public interest in access against the individual's right to privacy, a balancing exercise that is often [5] and rarely transparent.",
        bank: ["inaccurate", "removed", "persistent", "suppress", "subjective", "restored", "publish", "fragile"],
        answers: ["inaccurate", "removed", "persistent", "suppress", "subjective"],
      },
      {
        id: "m5-mcqs-r-1",
        type: "mcq-single",
        text: "Rewilding is often pictured as the simple reintroduction of large animals, yet its practitioners generally define it more broadly as the restoration of ecological processes. The distinction matters. Returning a predator to a landscape is only the beginning of a chain of effects that may take decades to unfold. When wolves were returned to Yellowstone in the mid-1990s, data mapped by researchers showed that deer browsed less in some valleys, allowing willow and aspen to regenerate. Yet the familiar claim that wolves ‘saved the ecosystem’ overstates the evidence: drought, changing fire regimes and a recovering beaver population also influenced vegetation. Proponents now emphasise humility, arguing that rewilding should be understood as an experiment whose outcomes cannot be fully predicted, rather than as a restoration of some fixed historical baseline. That reframing is uncomfortable for fundraisers, but it is scientifically more honest.",
        prompt: "Which of the following best captures the author's main point about rewilding?",
        options: [
          "Reintroducing predators is a reliable first step towards predictable ecological recovery.",
          "Rewilding should be dismissed because ecosystems can never return to a fixed historical baseline.",
          "It is best understood as restoring ecological processes, with outcomes treated as uncertain.",
          "Its success has already been demonstrated by the regeneration of willow and aspen at Yellowstone.",
        ],
        answer: 2,
        explanation: "The author defines rewilding broadly as restoring ecological processes and argues that its results are uncertain experiments rather than a return to a fixed baseline. The other options either reverse or overstate points the passage qualifies.",
      },
    ],
    listening: [
      {
        id: "m5-sst-1",
        type: "summarize-spoken-text",
        topic: "The administrative origins of writing in Mesopotamia",
        audio: [
          {
            voice: "Daniel",
            text: "The invention of writing in ancient Mesopotamia was driven less by poetry than by administration. As early cities grew, officials needed to record quantities of grain, livestock and labour, and they developed clay tokens and then tablets as memory aids. The earliest tablets, from around thirty-two hundred BCE, contain lists and accounts rather than narratives. Over centuries, scribes simplified the pictures into wedge-shaped marks and began using signs to represent sounds as well as objects, which allowed them to record names and eventually complex sentences. The remarkable point is that writing was not invented to express philosophical ideas. It emerged to track obligations and to make economic relationships visible and enforceable. Once it existed, however, it was quickly turned to religious, legal and literary purposes, including the Babylonian epic of Gilgamesh. My argument is that the origins of literacy lie in accounting, and that the later flourishing of literature depended on the administrative framework invented to count sheep.",
          },
        ],
      },
      {
        id: "m5-sst-2",
        type: "summarize-spoken-text",
        topic: "Why the learning-styles theory fails empirical tests",
        audio: [
          {
            voice: "Daniel",
            text: "For decades, teacher-training courses have taught that some students learn best visually, others by listening and others through movement. The theory is intuitively attractive, and many teachers report that it matches their experience. Yet when researchers have tested it directly, by sorting students according to their preferred style and then teaching them in both matching and mismatching formats, the predicted advantage has not appeared. Students do tend to enjoy lessons delivered in their preferred style, which perhaps explains the belief, but enjoyment is not the same as understanding. What does matter is matching the method to the content: a geography lesson may require maps, a music lesson may require sound. The lecture therefore argued that the label ‘visual learner’ should not determine how a child is taught. Instead, teachers should use multiple representations for every student, and decide by subject and task rather than by diagnosing a supposedly fixed learning style.",
          },
        ],
      },
      {
        id: "m5-mcqm-l-1",
        type: "mcq-multiple",
        audio: [
          {
            voice: "Daniel",
            text: "The idea of the fifteen-minute city has become a favourite of mayors, but it is often misunderstood. It does not mean that residents should never travel further than fifteen minutes from home. It means that their daily needs, such as work, schools, shops and health care, should be reachable within that time on foot, by bicycle or by public transport. The benefit is not only reduced congestion. When neighbourhoods mix uses, streets stay active at different hours and residents commute less. The critics make two serious points, though. First, the model works well for dense cities and poorly for sprawling suburbs built around the car. Second, improving a few streets can raise rents and displace the very people it was meant to serve. The speaker concluded that the concept is useful, but only if paired with affordable housing policy.",
          },
        ],
        prompt: "According to the speaker, which of the following are valid criticisms or limitations of the fifteen-minute city?",
        options: [
          "It assumes that residents should never travel beyond their own neighbourhood.",
          "It is better suited to dense cities than to car-dependent suburbs.",
          "Improving local streets can drive up rents and displace residents.",
          "It offers no benefits beyond reducing traffic congestion.",
          "It depends on residents using public transport exclusively.",
        ],
        answers: [1, 2],
        explanation: "The speaker names two serious criticisms: the model suits dense cities better than car-dependent suburbs, and street improvements can raise rents and displace residents. Option A is a misunderstanding the speaker explicitly rejects, while D and E are unsupported claims.",
      },
      {
        id: "m5-mcqm-l-2",
        type: "mcq-multiple",
        audio: [
          {
            voice: "Karen",
            text: "Local newspapers used to be profitable because they controlled two markets at once: readers and classified advertising. The arrival of online platforms broke that arrangement. Classifieds migrated to specialist websites, and national and global outlets absorbed much of their audience. The result has been a wave of closures and the emergence of what researchers call ‘news deserts’, communities with no professional reporting on council meetings, courts or local services. Some public funds now support local reporting, and non-profit newsrooms have grown, but the digital advertising market still rewards reach rather than depth. The speaker argued that the decline is not only a media story. When local reporting disappears, she noted, voter turnout tends to fall and public spending on local infrastructure becomes less accountable. She therefore proposed tax credits for small newsrooms rather than a one-off grant that would vanish after launch.",
          },
        ],
        prompt: "Which of the following does the speaker identify as features or consequences of the decline in local newspapers?",
        options: [
          "Classified advertising moved to specialist online platforms.",
          "National outlets stopped reporting on local councils because they lost staff.",
          "Readers now pay more for local news than they did for print editions.",
          "Many communities lost professional reporting on courts and local services.",
          "Lower voter turnout and weaker accountability for local spending are linked to the loss of local reporting.",
        ],
        answers: [0, 3, 4],
        explanation: "The speaker says classifieds moved to specialist websites, that ‘news deserts’ lack reporting on courts and local services, and that lower turnout and weaker accountability follow the loss of local reporting. B and C are not stated in the recording.",
      },
      {
        id: "m5-fibl-1",
        type: "fib-type-in",
        text: "Coral reefs are among the most [1] ecosystems on Earth, yet rising sea temperatures have caused repeated mass bleaching events. Restoration projects now grow coral fragments in underwater nurseries and transplant them onto degraded reefs. Researchers caution, however, that such efforts can succeed only where [2] and pollution are brought under control; planting corals in warm, dirty water is unlikely to produce lasting recovery.",
        audio: [
          {
            voice: "Karen",
            text: "Coral reefs occupy less than one percent of the ocean floor, but they support roughly a quarter of all marine species, making them among the most biodiverse habitats on Earth. In recent decades, rising sea temperatures have caused repeated mass bleaching, and some reefs may never recover without help. Restoration projects collect coral fragments and grow them in underwater nurseries before transplanting them onto degraded reefs. The approach has produced encouraging results in the Caribbean, but researchers stress that it is not a substitute for tackling the causes of decline. Corals can survive high temperatures only if other pressures are also reduced. In particular, overfishing removes the fish that graze on algae and keep reefs clean, and nutrients from untreated sewage further weaken the coral. Planting fragments in warm, polluted water is therefore unlikely to produce lasting recovery. Restoration should be understood as a complement to emissions reduction, not a replacement for it.",
          },
        ],
        answers: ["biodiverse", "overfishing"],
        explanation: "The recording describes reefs as among the most biodiverse habitats and identifies overfishing as a pressure that removes algae-grazing fish.",
      },
      {
        id: "m5-fibl-2",
        type: "fib-type-in",
        text: "When a wooden ship sinks, its timbers survive for centuries because lack of oxygen slows decay. Once the wreck is raised, however, the wood is [1] with water and collapses unless treated. Conservators immerse it in solutions that replace the water inside the cell walls with a waxy solid, a process that may take years. Even after drying, the timber remains [2], so museums usually display it in climate-controlled cases. Without such care, the object would [3] within weeks.",
        audio: [
          {
            voice: "Karen",
            text: "Shipwrecks in cold, deep water can preserve wooden hulls for centuries, but the wood that emerges is extraordinarily delicate. Because oxygen is scarce at the bottom of the sea, bacteria that would normally break down timber work very slowly. Yet the wood is saturated with water, and the moment it dries out, the cell walls collapse and the hull shrinks and warps beyond recognition. Conservators therefore replace the water, molecule by molecule, with a synthetic wax or resin. The treated timber is then freeze-dried and can be handled with care, but it remains fragile and sensitive to changes in humidity. Museums keep such finds behind glass in climate-controlled cases, and researchers warn that a sudden power failure or a damp storeroom could make the object crumble within weeks. Waterlogged wood is one of the clearest examples of why excavation and conservation must be planned as a single process.",
          },
        ],
        answers: ["saturated", "fragile", "crumble"],
        explanation: "The timber is saturated with water, remains fragile after treatment, and would crumble within weeks without climate-controlled care.",
      },
      {
        id: "m5-hcs-1",
        type: "highlight-correct-summary",
        audio: [
          {
            voice: "Daniel",
            text: "In 2015, an international team of psychologists repeated one hundred well-known experiments from the leading journals in the field. Less than half produced the same result as the original studies. The finding caused alarm, and it is sometimes reported as proof that psychology is a failed science. That conclusion goes too far. The replication project also showed that studies with larger samples and pre-registered methods were much more likely to hold up, which suggests the problem lies with specific research practices rather than with the discipline as a whole. The speaker argued that generous flexibility in analysing data had allowed researchers to find patterns that were not really there. Requiring researchers to publish their hypotheses and analysis plans in advance makes this kind of accidental invention far harder. The lesson, she suggested, applies beyond psychology: any field that rewards novel results over careful verification must build in checks on its own enthusiasm.",
          },
        ],
        options: [
          "The replication project proved that psychology is a completely failed science and that most published experiments are fraudulent.",
          "Repeating one hundred experiments showed that half were never published, and that pre-registration matters only in smaller fields.",
          "The project found that larger samples and pre-registration made results less likely to replicate, confirming that journals should reward novelty.",
          "Although fewer than half of the experiments replicated, the problem reflects flexible practices that larger samples and pre-registration can correct.",
        ],
        answer: 3,
        explanation: "The speaker says fewer than half replicated but explicitly rejects the conclusion that psychology is a failed science, pointing to larger samples and pre-registration as correctives for flexible research practices. The other options distort or reverse those claims.",
      },
      {
        id: "m5-hcs-2",
        type: "highlight-correct-summary",
        audio: [
          {
            voice: "Samantha",
            text: "Policymakers have fallen in love with nudges: small changes to the way choices are presented, such as making a pension scheme automatic or placing fruit at eye level in a cafeteria. The appeal is obvious. They are cheap, they preserve freedom of choice and they can be evaluated more easily than large spending programmes. But the speaker warned against treating nudges as a universal remedy. In practice, their effects are often modest and tend to fade when attention is drawn elsewhere. More importantly, governments can become comfortable with symbolic interventions that win praise without addressing the underlying problem. A reminder letter may slightly increase the number of people who donate organs, but it cannot settle the ethical question of how organs should be allocated. The speaker did not oppose nudges; she argued merely that they should be judged by the same standards as other policies, including transparency about who is being steered and towards what.",
          },
        ],
        options: [
          "Nudges are cheap, popular and easy to evaluate, so they should eventually replace large, expensive public programmes altogether.",
          "Nudges can help, but their modest and fragile effects do not make them a substitute for addressing problems.",
          "Behavioural interventions always fail because ordinary citizens strongly prefer large government spending to small changes in choice architecture.",
          "The speaker fundamentally opposes nudges because they secretly restrict citizens' freedom of choice and bypass open democratic debate.",
        ],
        answer: 1,
        explanation: "The speaker accepts that nudges are cheap, evaluable and freedom-preserving, but warns that their effects are modest and can distract from underlying problems. She does not oppose them; she asks that they be judged by ordinary standards of transparency.",
      },
      {
        id: "m5-mcqs-l-1",
        type: "mcq-single",
        audio: [
          {
            voice: "Daniel",
            text: "Before the railways, every town kept its own local time, calculated from the sun. That was tolerable when a journey between two cities took several days, but it became dangerous once trains could cover the distance in hours and several companies shared the same track. Timetables issued in local time led to confusion, missed connections and occasional collisions. Railway companies therefore began to standardise time along their routes, and in Britain a single national railway time was adopted in the 1840s, long before the law required towns to follow it. The change was resisted at first as an unnatural interference with nature. Yet the economic argument proved decisive: a coordinated network could not function unless distant places agreed on what the clock said.",
          },
        ],
        prompt: "Why did the spread of railways make standardised time increasingly difficult to resist?",
        options: [
          "Rail companies wanted to reduce the wages of station staff.",
          "Local clocks in most towns were known to be calculated inaccurately.",
          "Shared tracks and tight timetables made independent local times unsafe and inefficient.",
          "Parliament had required every town to adopt railway time before the 1840s.",
        ],
        answer: 2,
        explanation: "The recording stresses that once several companies shared tracks and trains covered long distances in hours, local timetables caused confusion and collisions, making a coordinated national time necessary. The law followed the practice, not the reverse.",
      },
      {
        id: "m5-smw",
        type: "select-missing-word",
        audio: [
          {
            voice: "Samantha",
            text: "Young children learning English often say things like ‘goed’ and ‘mouses’ instead of ‘went’ and ‘mice’. For decades, this pattern puzzled parents, who assumed their children were simply copying mistakes they had heard. Yet children produce these errors with common irregular words, and they rarely hear adults say ‘goed’ at all. The errors also appear at a predictable stage of development and then disappear, even without correction. Linguists conclude that the child is not imitating but actively working out the patterns of the language. When a regular rule has been acquired, it is applied too broadly to irregular words until the exceptions are learned separately. In other words, these charming mistakes are evidence that the child is",
          },
        ],
        options: [
          "actively constructing grammatical rules",
          "copying adult pronunciation",
          "memorising whole sentences",
          "avoiding irregular words",
        ],
        answer: 0,
        explanation: "The speaker argues that errors such as ‘goed’ show children over-applying a regular past-tense rule they have inferred, so the missing phrase must be ‘actively constructing grammatical rules’. The other options repeat the imitation explanation the speaker rejects.",
      },
      {
        id: "m5-hiw-1",
        type: "highlight-incorrect-words",
        audio: [{ voice: "Samantha", text: HIW1_AUDIO }],
        words: withSlips(HIW1_AUDIO, {
          12: "itself.",
          20: "opinion,",
          43: "natural",
          78: "brief,",
        }),
        wrong: [12, 20, 43, 78],
        explanation: "The recording says the work is rarely a matter of expert intuition ‘alone’ (not ‘itself’), combines stylistic analysis with technical ‘evidence’ (not ‘opinion’), describes a ‘synthetic’ blue pigment (not ‘natural’), and says findings are published in ‘full’ (not ‘brief’).",
      },
      {
        id: "m5-hiw-2",
        type: "highlight-incorrect-words",
        audio: [{ voice: "Samantha", text: HIW2_AUDIO }],
        words: withSlips(HIW2_AUDIO, {
          12: "dominates",
          24: "raised",
          52: "overlooked.",
          79: "narrower",
        }),
        wrong: [12, 24, 52, 79],
        explanation: "The recording says resale ‘occupies’ a significant share (not ‘dominates’), that online platforms have ‘lowered’ costs (not ‘raised’), that environmental benefits are easily ‘exaggerated’ (not ‘overlooked’), and refers to a ‘broader’ strategy (not ‘narrower’).",
      },
      {
        id: "m5-wfd-1",
        type: "write-from-dictation",
        text: "The restoration of the old library revealed traces of an earlier stone frontage.",
        audio: [{ voice: "Daniel", text: "The restoration of the old library revealed traces of an earlier stone frontage." }],
      },
      {
        id: "m5-wfd-2",
        type: "write-from-dictation",
        text: "Algorithms increasingly determine which stories reach the public and which remain unseen.",
        audio: [{ voice: "Samantha", text: "Algorithms increasingly determine which stories reach the public and which remain unseen." }],
      },
      {
        id: "m5-wfd-3",
        type: "write-from-dictation",
        text: "The tribunal ruled that the evidence had been obtained unlawfully.",
        audio: [{ voice: "Karen", text: "The tribunal ruled that the evidence had been obtained unlawfully." }],
      },
      {
        id: "m5-wfd-4",
        type: "write-from-dictation",
        text: "Participants consistently overestimated how widely others shared their opinions.",
        audio: [{ voice: "Daniel", text: "Participants consistently overestimated how widely others shared their opinions." }],
      },
      {
        id: "m5-wfd-5",
        type: "write-from-dictation",
        text: "International agreements alone cannot reverse the loss of biodiversity.",
        audio: [{ voice: "Karen", text: "International agreements alone cannot reverse the loss of biodiversity." }],
      },
      {
        id: "m5-wfd-6",
        type: "write-from-dictation",
        text: "The manuscript's marginal notes offer a rare glimpse into medieval life.",
        audio: [{ voice: "Karen", text: "The manuscript's marginal notes offer a rare glimpse into medieval life." }],
      },
    ],
  },
};

export default set5;
