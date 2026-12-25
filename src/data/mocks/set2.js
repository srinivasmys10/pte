const applySwaps = (text, swaps) => text.split(" ").map((w, i) => (i in swaps ? swaps[i] : w));

const hiw1Audio = "The university library has announced that its collection of historical maps will be digitised over the next three years. A specialist team will photograph more than forty thousand sheets, including rare seventeenth-century city plans, and each image will be catalogued with dates and location notes. The library says the originals will remain available to researchers, but they will no longer be brought to the reading room unless a visitor requests them in advance. Funding for the project comes partly from a private donor and partly from a government grant for regional heritage.";
const hiw1Words = applySwaps(hiw1Audio, { 13: "destroyed", 26: "fourteen", 65: "hall", 81: "public" });
const hiw1Wrong = [13, 26, 65, 81];

const hiw2Audio = "From next semester, all first-year students will complete a short online module on academic integrity before submitting their first assignment. The module explains how to cite sources correctly, how to avoid accidental plagiarism and when it is acceptable to use artificial intelligence tools. Students who do not finish it will not be able to see their first set of marks. The university says the aim is to support students rather than penalise them, and the module can be repeated as many times as needed. Tutors will also discuss the topic in tutorials.";
const hiw2Words = applySwaps(hiw2Audio, { 10: "written", 18: "final", 30: "ignore", 71: "praise" });
const hiw2Wrong = [10, 18, 30, 71];

// Mock Exam Set 2 — "Campus & City" (Standard)
// Original exam-style content authored for Superior Sprint PTE Academic.
const set2 = {
  id: "set2",
  number: 2,
  title: "Campus & City",
  difficulty: "Standard",
  blurb: "University and urban-life topics across all four sections. Slightly denser passages.",
  sections: {
    speaking: [
      {
        id: "m2-intro",
        type: "personal-intro",
        prompt: "Introduce yourself. Talk about your background, your studies or work, and why you are taking PTE Academic.",
      },
      {
        id: "m2-ra-1",
        type: "read-aloud",
        text: "University libraries are changing faster than many people expect. Instead of storing rows of printed journals, they now offer collaborative workspaces, media studios and expert advice on data management. Students still read, of course, but they also record podcasts, build prototypes and meet in small groups, and librarians have become partners in research rather than simply guardians of the shelves.",
      },
      {
        id: "m2-ra-2",
        type: "read-aloud",
        text: "Street trees do more than soften the look of a city. On a hot afternoon, a mature canopy can lower the temperature of the pavement beneath it by several degrees, while slowing rainwater runoff and giving pedestrians a reason to linger. Yet young trees need years of careful watering before they deliver those benefits, so planting programmes must plan for maintenance as well as for digging holes.",
      },
      {
        id: "m2-ra-3",
        type: "read-aloud",
        text: "Rising rents near campus have pushed many students further from the lecture halls they attend every day. Some universities have responded by building affordable accommodation on land they already own, while others have negotiated discounted travel cards to make longer journeys bearable. Neither solution is cheap, and both require cities and institutions to cooperate more closely than they traditionally have.",
      },
      {
        id: "m2-ra-4",
        type: "read-aloud",
        text: "When a city replaces a busy motorway with a riverside park, the change rarely happens overnight. Public consultations, legal challenges and construction delays can stretch the project across a decade. Early plans are often revised as residents point out overlooked details, from bus connections to flood drainage. The finished park, supporters argue, justifies both the expense and the long wait.",
      },
      {
        id: "m2-ra-5",
        type: "read-aloud",
        text: "Most first-year students arrive at university believing that successful study means reading everything on the list. Experienced tutors suggest a different approach: read selectively, question the argument and write brief notes in your own words. The habit of summarising a chapter in three sentences, they point out, makes revision far easier and shows examiners that you have genuinely engaged with the material.",
      },
      {
        id: "m2-ra-6",
        type: "read-aloud",
        text: "Cycle lanes provoke strong opinions in almost every city. Drivers complain that lanes reserved for bicycles worsen traffic, while cyclists say that painted strips without physical barriers offer little protection. Studies of cities that installed protected lanes report that the lanes are usually busier within two years, and nearby shops often benefit from customers who stop on foot rather than driving past.",
      },
      {
        id: "m2-rs-1",
        type: "repeat-sentence",
        audio: [{ voice: "Samantha", text: "The library will stay open late during the examination period." }],
      },
      {
        id: "m2-rs-2",
        type: "repeat-sentence",
        audio: [{ voice: "Daniel", text: "A new free shuttle connects the science park to the main station." }],
      },
      {
        id: "m2-rs-3",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "Students must submit their research proposals by Friday afternoon." }],
      },
      {
        id: "m2-rs-4",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "The new sports centre offers discounted membership to all enrolled students." }],
      },
      {
        id: "m2-rs-5",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "Rents in the city centre have risen faster than wages." }],
      },
      {
        id: "m2-rs-6",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "Residents are invited to comment on the draft transport plan." }],
      },
      {
        id: "m2-rs-7",
        type: "repeat-sentence",
        audio: [{ voice: "Samantha", text: "All visitors must wear protective glasses inside the chemistry laboratory." }],
      },
      {
        id: "m2-rs-8",
        type: "repeat-sentence",
        audio: [{ voice: "Daniel", text: "Tutors normally return marked essays within two working weeks." }],
      },
      {
        id: "m2-rs-9",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "Community gardens can improve both food security and neighbourhood cohesion." }],
      },
      {
        id: "m2-rs-10",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "The seminar has been moved to the larger lecture theatre." }],
      },
      {
        id: "m2-di-1",
        type: "describe-image",
        visual: {
          kind: "bar",
          title: "How Commuters Travel to Work in Fairview (2019–2023)",
          caption: "Share of surveyed commuters, Fairview City Council",
          unit: "%",
          labels: ["2019", "2020", "2021", "2022", "2023"],
          series: [
            { name: "Public transport", values: [38, 34, 37, 42, 46] },
            { name: "Private car", values: [52, 57, 51, 47, 43] },
          ],
        },
      },
      {
        id: "m2-di-2",
        type: "describe-image",
        visual: {
          kind: "line",
          title: "University Library Use, 2018–2023",
          caption: "Annual visits and loans, in thousands",
          unit: "thousand",
          labels: ["2018", "2019", "2020", "2021", "2022", "2023"],
          series: [
            { name: "In-person visits", values: [420, 405, 380, 210, 265, 310] },
            { name: "Online loans", values: [180, 205, 240, 310, 355, 390] },
          ],
        },
      },
      {
        id: "m2-di-3",
        type: "describe-image",
        visual: {
          kind: "pie",
          title: "Where Meadowville Households Send Their Waste (2024)",
          caption: "Share of household waste by destination",
          unit: "%",
          labels: ["Recycling", "Composting", "Landfill", "Energy recovery", "Other"],
          series: [{ name: "Share of waste", values: [34, 22, 28, 13, 3] }],
        },
      },
      {
        id: "m2-di-4",
        type: "describe-image",
        visual: {
          kind: "table",
          title: "Average Monthly Rent for a One-Bedroom Flat",
          caption: "City centre and outer suburbs, 2021–2024",
          columns: ["City", "2021", "2023", "2024"],
          rows: [
            ["Harborview", "$1,450", "$1,680", "$1,790"],
            ["Meadowville", "$1,210", "$1,390", "$1,470"],
            ["Northgate", "$1,050", "$1,180", "$1,260"],
            ["Riverton", "$1,320", "$1,510", "$1,620"],
          ],
        },
      },
      {
        id: "m2-di-5",
        type: "describe-image",
        visual: {
          kind: "process",
          title: "How a University Library Processes Returned Books",
          caption: "From drop-off to the returns shelf",
          steps: [
            "Drop-off at the main desk",
            "Automatic sorting by spine code",
            "Condition check and repairs",
            "Re-shelving by section",
            "Catalogue record update",
            "Returns shelf for reserve requests",
          ],
        },
      },
      {
        id: "m2-rl-1",
        type: "retell-lecture",
        topic: "Vertical farming and urban food production",
        audio: [
          {
            voice: "Daniel",
            text: "Good morning. Today I want to explain vertical farming, a method of growing food in stacked layers indoors, often in cities where land is expensive. Plants are usually grown without soil in nutrient-rich water, under LED lights whose colour and timing growers can control precisely. This system uses far less water than field farming because most of it is recirculated rather than lost to rain or evaporation. It also allows crops to grow all year, close to the customers who buy them. However, the approach has clear limits. Lighting and cooling require large amounts of electricity, so vertical farms make most economic sense for lightweight, high-value produce such as lettuce, herbs and strawberries. They are much less suitable for staples such as wheat or rice, which need large areas and yield a low price per kilogramme. In short, vertical farming is not a replacement for conventional agriculture, but a complement to it, supplying fresh produce in dense urban areas where transport costs and spoilage are high.",
          },
        ],
      },
      {
        id: "m2-rl-2",
        type: "retell-lecture",
        topic: "The shift to open-access research publishing",
        audio: [
          {
            voice: "Samantha",
            text: "In this talk I will outline the move towards open-access publishing in universities. Traditionally, researchers gave their articles to commercial journals for free, and then libraries paid large subscriptions to read them back. That model is now under pressure because many research funders require the results they pay for to be freely available online. Open access has clear benefits. Doctors, teachers and small companies can read the latest findings without an expensive licence, which speeds up practical innovation. However, the transition is not simple. Many journals charge authors an article-processing fee, and early-career researchers may struggle to pay it. There is also a risk that weaker journals will accept poor work simply to collect fees, so stronger peer review is essential. The key point is this: open access works best when funding agencies and universities share the cost and insist on rigorous quality checks.",
          },
        ],
      },
      {
        id: "m2-asq-1",
        type: "answer-short",
        audio: [{ voice: "Karen", text: "What do we call the money students borrow to pay tuition and living costs?" }],
        answer: "A student loan",
        explanation: "Money borrowed by students to cover tuition and living expenses is a student loan, which is repaid after graduation.",
      },
      {
        id: "m2-asq-2",
        type: "answer-short",
        audio: [{ voice: "Samantha", text: "What do we call the senior academic who leads a university department?" }],
        answer: "A head of department",
        explanation: "The senior academic responsible for leading a university department is its head of department, sometimes called the chair.",
      },
      {
        id: "m2-asq-3",
        type: "answer-short",
        audio: [{ voice: "Karen", text: "Which form of public transport runs on rails along city streets and carries passengers between stops?" }],
        answer: "A tram",
        explanation: "A tram is a rail vehicle that runs along tracks laid in city streets and picks up passengers at stops.",
      },
      {
        id: "m2-asq-4",
        type: "answer-short",
        audio: [{ voice: "Samantha", text: "What do we call the gradual movement of people from rural areas into cities?" }],
        answer: "Urbanisation",
        explanation: "Urbanisation is the process by which a growing share of a population moves from the countryside to live in cities.",
      },
      {
        id: "m2-asq-5",
        type: "answer-short",
        audio: [{ voice: "Daniel", text: "What do we call the list of sources cited at the end of an academic paper?" }],
        answer: "A reference list",
        explanation: "The list at the end of an academic paper giving full details of every cited source is the reference list, also called the bibliography.",
      },
      {
        id: "m2-sgd-1",
        type: "summarize-group-discussion",
        topic: "Extending weekend library hours",
        audio: [
          {
            speaker: "Dr. Lena Ortiz",
            voice: "Samantha",
            text: "Thanks for coming, both of you. The question on the table is whether the main library should open on Saturday and Sunday evenings during term. The current closing time of six on weekends is becoming a complaint, and I would like us to weigh the cost against the benefit.",
          },
          {
            speaker: "Tom Becker",
            voice: "Daniel",
            text: "From the student side, the need is real. Many postgraduates share flats without quiet desk space, and the public library closes at four on Sundays. Extended weekend hours would give them somewhere reliable to write before deadlines.",
          },
          {
            speaker: "Dr. Lena Ortiz",
            voice: "Samantha",
            text: "I don't doubt the demand. My worry is staffing. Four extra hours each weekend would require a rota covering the desk, security and cleaning, and our budget is already committed to the new science building.",
          },
          {
            speaker: "Priya Nair",
            voice: "Karen",
            text: "We could start smaller. A pilot running until eight on Sundays for the first semester would tell us whether usage justifies the full extension. We could offer the extra hours on a volunteer basis and review the numbers in January.",
          },
          {
            speaker: "Tom Becker",
            voice: "Daniel",
            text: "Eight might be too early for students who travel home late. Could we keep one floor and a study room open until ten, rather than the whole building? That would reduce the cost of lighting and security.",
          },
          {
            speaker: "Dr. Lena Ortiz",
            voice: "Samantha",
            text: "That is a sensible compromise. One floor with a single entrance and a security guard is much cheaper than opening the whole building, and it still answers the main complaint. Priya, could your team run a trial until the mid-semester break?",
          },
          {
            speaker: "Priya Nair",
            voice: "Karen",
            text: "Yes, provided we survey users in the first three weeks. If the study room is empty by seven, we should not continue simply because it was planned. I would also want the students' association to help publicise the trial.",
          },
          {
            speaker: "Dr. Lena Ortiz",
            voice: "Samantha",
            text: "Agreed. We will pilot a single floor until ten, review the survey in six weeks, and ask Tom to advertise it. Thank you both.",
          },
        ],
      },
      {
        id: "m2-sgd-2",
        type: "summarize-group-discussion",
        topic: "Replacing a downtown car park with a public square",
        audio: [
          {
            speaker: "Councillor Maya Chen",
            voice: "Daniel",
            text: "The council has a rare chance to buy the old multistorey car park on Market Street. I would like to knock it down and build a public square with trees, a small stage and room for a weekend market. Before we commit, I want your honest reactions.",
          },
          {
            speaker: "Samir Haddad",
            voice: "Karen",
            text: "As an architect, I like the idea, but the site holds three hundred parking spaces. If we remove them all at once, drivers will circle the side streets, and nearby shops may lose customers who stop on their way home. We should phase the change and keep some parking underground.",
          },
          {
            speaker: "Helen Brooks",
            voice: "Samantha",
            text: "That is my concern. I run a bakery on Market Street. My deliveries arrive at six, and the loading bay is already too small. A square could bring more foot traffic at weekends, but only if van drivers can still get in and regular customers have somewhere to park.",
          },
          {
            speaker: "Councillor Maya Chen",
            voice: "Daniel",
            text: "Could the loading bay be widened as part of the design, and could we offer free short-stay parking in the new underground level? The finance team believes market stalls would help repay the construction loan.",
          },
          {
            speaker: "Samir Haddad",
            voice: "Karen",
            text: "Possibly, but the underground option adds considerable cost and may not be viable on this soil. A cheaper first stage would be a square covering half the site, with the rest kept as parking until market traders have signed up. That gives us evidence before we spend the full budget.",
          },
          {
            speaker: "Helen Brooks",
            voice: "Samantha",
            text: "A staged approach sounds sensible. I would also ask for a temporary loading area during construction, because businesses cannot close for a year.",
          },
          {
            speaker: "Councillor Maya Chen",
            voice: "Daniel",
            text: "That is fair. Let us agree on a pilot: half the site becomes a square next summer, with a temporary loading zone and the remaining parking untouched. We will review traffic and trader income after six months before deciding on stage two.",
          },
          {
            speaker: "Samir Haddad",
            voice: "Karen",
            text: "Agreed. And let us include residents in the design workshops so the square is actually used.",
          },
        ],
      },
      {
        id: "m2-rts-1",
        type: "respond-to-situation",
        situation: "You are the student representative on the library committee. Write a short message to the library director explaining why the reading room should remain open on Sunday mornings, and suggest one practical way to staff it.",
        audio: [
          {
            voice: "Samantha",
            text: "You are the student representative on the library committee. Write a short message to the library director explaining why the reading room should remain open on Sunday mornings, and suggest one practical way to staff it.",
          },
        ],
      },
      {
        id: "m2-rts-2",
        type: "respond-to-situation",
        situation: "You are a member of a city cycling group invited to speak at a council meeting. Explain why a protected bike lane should be added to Bridge Street and address one objection that shop owners might raise.",
        audio: [
          {
            voice: "Daniel",
            text: "You are a member of a city cycling group invited to speak at a council meeting. Explain why a protected bike lane should be added to Bridge Street and address one objection that shop owners might raise.",
          },
        ],
      },
    ],
    writing: [
      {
        id: "m2-swt-1",
        type: "summarize-written-text",
        sourceTitle: "The 15-Minute Neighbourhood",
        text: "The idea of the fifteen-minute neighbourhood has spread quickly through city planning circles. Its promise is simple: residents should be able to reach most daily necessities, including shops, schools, clinics, parks and public transport, within a short walk or cycle from home. Supporters argue that this model reduces car dependence, cuts carbon emissions and strengthens local businesses, because money spent nearby stays in the district. It may also improve health, as people walk more when destinations are close. Yet the concept has critics. Some warn that mixed-use development can raise property prices and push out the very residents it is meant to serve. Others point out that many jobs cannot be relocated to the corner shop, so residents will still travel across the city for work. Planners therefore stress that the model is not about isolating neighbourhoods, but about giving people the option to meet everyday needs locally while remaining connected to the wider city. The decisive factor, most researchers agree, is not the design of any single street but the availability of affordable housing and frequent public transport. Without those foundations, the fifteen-minute neighbourhood risks becoming a slogan for wealthy districts rather than a citywide strategy.",
      },
      {
        id: "m2-swt-2",
        type: "summarize-written-text",
        sourceTitle: "Undergraduates in the Lab",
        text: "Undergraduate research is no longer reserved for final-year honours students. Across many universities, first- and second-year students are now invited to join laboratory teams, assist with fieldwork or analyse survey data for academics. The trend has clear benefits. Students who take part report greater confidence in their own judgement and a stronger understanding of how knowledge is actually produced, rather than merely received. Institutions benefit too, because junior researchers often bring fresh questions and technical skills to established projects. However, simply adding students to a lab does not guarantee learning. Studies of undergraduate research programmes find that the quality of the experience depends heavily on supervision. Students need clear tasks, regular feedback and a realistic sense of what a project can achieve in a single semester. Unpaid placements, in particular, can exclude those who must work to support themselves, turning an opportunity into a privilege. The most effective schemes therefore offer funded places, train academic staff to mentor beginners and assess research work as part of the degree. In short, early research experience is valuable, but only when universities design it as structured teaching rather than cheap assistance.",
      },
      {
        id: "m2-essay",
        type: "write-essay",
        prompt: "Write a 200–300 word essay on the following topic: Some people believe universities should focus on vocational skills for employment, while others argue that broad academic education is more valuable. Discuss both views and give your opinion.",
      },
    ],
    reading: [
      {
        id: "m2-fibd-1",
        type: "fib-dropdown",
        text: "Many university cafeterias have begun to weigh the food they throw away each week. The results are often surprising: even a modest dining hall can discard several hundred kilograms of edible food in a single term. In response, some managers have [1] smaller plates and removed trays, encouraging students to take only what they will eat. Others have put up [2] signs that explain how leftovers are composted. The most successful schemes, however, go further by involving students in the [3] of the waste data, from weighing trays to plotting weekly trends. When diners see how much their own hall produces, they tend to [4] their portions and to report problems with the menu. Waste audits also give managers evidence for changing suppliers and cooking [5] to match demand, so that fewer meals are prepared late in the day.",
        blanks: [
          { options: ["invented", "invaded", "invested", "introduced"], answer: 3 },
          { options: ["narrow", "ancient", "clear", "quiet"], answer: 2 },
          { options: ["analysis", "emphasis", "diagnosis", "synthesis"], answer: 0 },
          { options: ["deduct", "decline", "reduce", "subtract"], answer: 2 },
          { options: ["recipes", "quantities", "containers", "qualities"], answer: 1 },
        ],
      },
      {
        id: "m2-fibd-2",
        type: "fib-dropdown",
        text: "Public libraries were once regarded as quiet warehouses for books, run by staff whose main task was to guard the collection. In the late nineteenth century, however, many cities began to [1] grand public buildings, treating them as civic centres with lecture halls, reading rooms and art galleries under one roof. This [2] reflected a belief that access to knowledge should not depend on wealth. Today the same principle survives, although its [3] has changed: visitors now borrow laptops, attend job workshops and use meeting rooms for community groups. Librarians argue that these services [4] the library's core purpose rather than distract from it, because reading and learning take many forms. Funding, of course, remains [5]: when budgets fall, opening hours are usually the first thing to be cut.",
        blanks: [
          { options: ["construct", "construction", "constructive", "constructed"], answer: 0 },
          { options: ["budget", "shift", "balance", "pattern"], answer: 1 },
          { options: ["furniture", "fiction", "fortune", "form"], answer: 3 },
          { options: ["protect", "support", "replace", "suspect"], answer: 1 },
          { options: ["generous", "voluntary", "precarious", "abundant"], answer: 2 },
        ],
      },
      {
        id: "m2-fibd-3",
        type: "fib-dropdown",
        text: "For over a century, electric trams shaped the streets of many cities. They were fast, clean and [1] for large numbers of passengers, and tracks themselves signalled which districts were growing. After the Second World War, however, many networks were dismantled in favour of buses and private cars. City planners of the period [2] trams as old-fashioned and assumed that cars would soon dominate. That [3] proved costly. Reintroducing tramways today requires builders to dig up streets that were not designed for rails, and the work often [4] businesses along the route for months. Even so, several cities have concluded that the long-term [5] of cleaner air and lower noise clearly outweigh the disruption.",
        blanks: [
          { options: ["unsuitable", "suitable", "suitably", "suitability"], answer: 1 },
          { options: ["resembled", "reminded", "regarded", "responded"], answer: 2 },
          { options: ["decision", "decline", "defence", "defeat"], answer: 0 },
          { options: ["corrupts", "erupts", "interrupts", "disrupts"], answer: 3 },
          { options: ["benefits", "beneficial", "beneficiary", "benefitted"], answer: 0 },
        ],
      },
      {
        id: "m2-fibd-4",
        type: "fib-dropdown",
        text: "Universities increasingly encourage students to volunteer in local schools, shelters and community gardens. Advocates argue that such work develops practical skills and [1] graduates for the workplace, while also strengthening ties between the campus and its neighbours. Critics, however, warn that volunteering can become a [2] for paid employment if institutions rely on unpaid student labour to deliver public services. The most [3] schemes therefore offer proper training, clear supervision and recognition that appears on a student's transcript. A recent review found that students who completed a sustained placement were more likely to [4] in community life after graduation. The authors conclude that the aim should not be to [5] volunteering with cheap labour; genuine participation requires its own budget for training and support.",
        blanks: [
          { options: ["prepares", "sets", "makes", "supports"], answer: 0 },
          { options: ["subsidy", "substance", "substitute", "submission"], answer: 2 },
          { options: ["affective", "effortless", "effective", "extensive"], answer: 2 },
          { options: ["persist", "specialise", "intervene", "participate"], answer: 3 },
          { options: ["replace", "equate", "charge", "credit"], answer: 1 },
        ],
      },
      {
        id: "m2-fibd-5",
        type: "fib-dropdown",
        text: "City noise is often treated as an unavoidable nuisance, yet researchers increasingly link prolonged exposure to serious health problems. People who live beside busy roads or under flight paths are more likely to report poor sleep, high blood pressure and difficulty concentrating. The damage is not [1] to the ears: chronic stress caused by constant sound appears to increase the risk of heart disease. European cities have [2] several strategies in response, from low-noise road surfaces to night-time delivery restrictions. Some have also [3] quiet routes for pedestrians and cyclists away from main arteries. Campaigners argue that noise should be [4] alongside air pollution in urban planning rules, since both come largely from traffic. Yet [5] opposition from freight companies remains strong, and monitoring is often [6]. Progress therefore depends on sustained political commitment.",
        blanks: [
          { options: ["restricted", "restrictive", "restriction", "restricting"], answer: 0 },
          { options: ["adapted", "admitted", "adopted", "adjusted"], answer: 2 },
          { options: ["designated", "blocked", "resigned", "signalled"], answer: 0 },
          { options: ["traced", "traded", "treasured", "treated"], answer: 3 },
          { options: ["persistent", "persuasive", "persuading", "persuaded"], answer: 0 },
          { options: ["patching", "patchy", "patch", "patched"], answer: 1 },
        ],
      },
      {
        id: "m2-mcqm-r-1",
        type: "mcq-multiple",
        text: "Pedestrianising a city centre is often dismissed as an attack on drivers, yet the evidence from cities that have done it is more encouraging than critics expect. When through-traffic is removed from a central shopping street, sales at nearby shops typically hold steady or rise, because shoppers who walk tend to visit more stores than those who drive past looking for parking. The changes to air quality are immediate: nitrogen dioxide levels on the street fall sharply once cars and vans are diverted. Less obvious is the effect on public space. Pavements widen, outdoor seating appears, and the street begins to function as a meeting place rather than a corridor. That transformation takes time, and it rarely succeeds when businesses are not consulted early. Where traders are involved in the design from the start, opposition usually softens, and the trial period is treated as a shared experiment rather than an imposed decision.",
        prompt: "Which TWO benefits of pedestrianising a city centre are mentioned in the passage?",
        options: [
          "Shoppers on foot tend to visit more shops than drivers do.",
          "Delivery costs for businesses in the street fall.",
          "Levels of nitrogen dioxide drop quickly once vehicles are diverted.",
          "More residents choose to move into the city centre.",
          "Parking on nearby side streets becomes cheaper.",
        ],
        answers: [0, 2],
        explanation: "The passage states that shoppers who walk visit more stores than those who drive past, and that nitrogen dioxide levels fall sharply once cars and vans are diverted. Delivery costs, migration to the centre and cheaper side-street parking are never mentioned.",
      },
      {
        id: "m2-reorder-1",
        type: "reorder-paragraph",
        paragraphs: [
          "Every spring, the university's music society stages a free outdoor festival on the main lawn, and the committee begins planning it eight months in advance.",
          "First, the members agree on a theme and draft a budget, since the sound equipment, lighting and performers all depend on the sum the students' union agrees to provide.",
          "Once that sum is confirmed, they approach local bands and apply for a noise permit, a step that must be completed at least six weeks before the event.",
          "Only after these arrangements are settled does the society advertise the date, and it always recruits volunteers for the day itself.",
          "When the last amplifier is packed away, the committee meets to review attendance and costs, and that record shapes the following year's plan.",
        ],
        explanation: "The first paragraph introduces the festival and the committee's early planning; 'First' begins the steps, 'Once that sum is confirmed' follows the budget, 'Only after these arrangements' follows the permit, and the final paragraph looks back at the finished event.",
      },
      {
        id: "m2-reorder-2",
        type: "reorder-paragraph",
        paragraphs: [
          "When a university archive receives a collection of old letters, staff first check the papers for mould, insect damage and fragile folds before anything is catalogued.",
          "Each item is then photographed and described in a database, and the cataloguer records names, dates and any physical damage that needs repair.",
          "After the description is complete, conservators clean the pages and mend tears with thin tissue, while researchers are given access only to digital copies.",
          "Finally, the finding aid is published online, allowing historians everywhere to request the originals for supervised reading-room visits.",
        ],
        explanation: "The sequence follows the archive's workflow: checking incoming papers 'first', describing 'each item ... then', conserving 'after the description is complete', and publishing the finding aid 'finally'.",
      },
      {
        id: "m2-fibdd-1",
        type: "fib-drag-drop",
        text: "A good study space is harder to design than it looks. Students need quiet zones for deep reading, but they also need [1] areas where groups can talk without disturbing others. Lighting matters too: dim corners make people drowsy, while [2] overhead lamps can cause glare on screens. Since the pandemic, universities have added more [3] furniture so that chairs and tables can be moved for different tasks. Libraries have also begun to publish live [4] of which seats are free, helping students avoid a wasted journey across campus. Yet the most popular rooms remain [5], and bookings are now required at peak times.",
        bank: ["communal", "harsh", "flexible", "updates", "crowded", "private", "outdated", "measured"],
        answers: ["communal", "harsh", "flexible", "updates", "crowded"],
      },
      {
        id: "m2-fibdd-2",
        type: "fib-drag-drop",
        text: "More than a century and a half ago, the world's first underground railway opened in London. Steam locomotives pulled wooden carriages through tunnels built just below the streets, and passengers complained of smoke and heat. Despite these [1], the line was an immediate success, carrying far more people than its [2] had predicted. Other cities soon followed, although they waited until [3] trains made deep tunnels safe and clean. Construction was expensive, and early routes often required houses above them to be [4]. Even so, governments came to see rapid transit as a public [5] rather than a private luxury.",
        bank: ["problems", "engineers", "electric", "demolished", "amenity", "inventors", "steam", "postponed"],
        answers: ["problems", "engineers", "electric", "demolished", "amenity"],
      },
      {
        id: "m2-fibdd-3",
        type: "fib-drag-drop",
        text: "Many students take part-time jobs during term, not only to cover living costs but also to gain experience that employers [1]. Yet working long hours can [2] with study, and research suggests that students who exceed fifteen hours a week sleep less and miss more classes. Careers advisers therefore recommend that jobs be chosen for their [3] to a future career rather than simply for pay. Universities can help by offering [4] hours around examination periods and by training managers to treat student staff fairly. In return, employers often find that students bring fresh ideas and a willingness to learn, especially when the work is [5] to their field.",
        bank: ["value", "interfere", "relevance", "flexible", "related", "compete", "rigid", "pressure"],
        answers: ["value", "interfere", "relevance", "flexible", "related"],
      },
      {
        id: "m2-fibdd-4",
        type: "fib-drag-drop",
        text: "Citizen science projects invite ordinary residents to collect data that professional researchers could not gather alone. In one scheme, volunteers in several cities recorded the temperature of their neighbourhoods at fixed times each day, using cheap sensors attached to balconies and lamp posts. The resulting [1] showed that streets with fewer trees were consistently warmer at night. Organisers stress that participants need clear instructions, or readings may be [2] by shadows or faulty equipment. They also [3] on sharing the data openly, so that local councils can use it when planning new parks. Such projects do more than save money: they build [4] between universities and residents, and they give people a [5] stake in decisions about their own streets.",
        bank: ["measurements", "affected", "insist", "trust", "personal", "tension", "measured", "requests"],
        answers: ["measurements", "affected", "insist", "trust", "personal"],
      },
      {
        id: "m2-mcqs-r-1",
        type: "mcq-single",
        text: "Laptops are now common in lecture halls, yet several classroom studies suggest that students who take notes by hand understand concepts better than those who type. The difference seems to come from speed: a typist can record a lecture almost word for word, while a writer must decide quickly what matters and how ideas connect. That selection process, researchers argue, forces deeper processing of the material. Typed notes are longer, but they are often closer to a transcript than a summary. None of this means laptops should be banned; they are valuable for diagrams, accessibility tools and collaborative work. What the findings challenge is the assumption that more complete notes automatically produce better learning. Students who type may need to pause deliberately, close the laptop and restate the key argument in their own words.",
        prompt: "What do the studies suggest is the main advantage of taking notes by hand?",
        options: [
          "Handwritten notes are usually shorter and quicker to review.",
          "Laptops tend to distract other students sitting nearby.",
          "Handwriting is faster than typing for most students.",
          "Writers must select and connect ideas while they listen.",
        ],
        answer: 3,
        explanation: "The passage says the advantage comes from speed: because handwriting is slower, writers must decide what matters and how ideas connect, which forces deeper processing. Shorter review and distraction are not the stated advantage, and handwriting is described as slower than typing.",
      },
    ],
    listening: [
      {
        id: "m2-sst-1",
        type: "summarize-spoken-text",
        topic: "Converting empty offices into housing",
        audio: [
          {
            voice: "Daniel",
            text: "Today I want to discuss what cities can do with the office buildings that have been left half empty since more people began working from home. Converting older offices into apartments sounds like an obvious solution to housing shortages, and in some cities it has already produced hundreds of new flats. But the conversion is rarely straightforward. Deep office floors often have windows only at the edges, leaving the middle of the building dark and difficult to ventilate. Plumbing and heating systems designed for a full weekday workforce also need substantial redesign. The cities that have moved fastest are those that changed planning rules first, allowing builders to bypass lengthy approval processes when a fixed proportion of the flats is let at below-market rents. Funding mattered as well: grants for architects and surveys helped small developers test whether a building was suitable before committing to a purchase. The lesson is that empty offices are not automatically homes; they become homes only when regulation, finance and design work together.",
          },
        ],
      },
      {
        id: "m2-sst-2",
        type: "summarize-spoken-text",
        topic: "Peer review as a learning tool",
        audio: [
          {
            voice: "Karen",
            text: "Many university courses now ask students to review each other's drafts before final submission. At first glance this looks like a way for teachers to save time, but the evidence suggests something more interesting. Reviewing another student's essay forces the reader to notice how arguments are structured, where evidence is missing and whether paragraphs actually connect. These are exactly the skills students need when they revise their own work. Writing improves too, because students who know their draft will be read by a peer often prepare more carefully. The benefits, however, depend on clear criteria. When students are simply told to comment on a classmate's paper without a checklist, feedback tends to be vague and polite, focused on spelling rather than reasoning. The strongest results come from courses that train reviewers, give them a rubric, and ask them to explain their comments in a short face-to-face discussion. In short, peer review works as a learning activity only when the university treats it as teaching rather than as free marking.",
          },
        ],
      },
      {
        id: "m2-mcqm-l-1",
        type: "mcq-multiple",
        audio: [
          {
            voice: "Samantha",
            text: "Before you leave, I would like to tell you about the new campus bike scheme launching next month. Forty bicycles will be parked at five points around campus, including the sports centre and the main library. The first thirty minutes of every ride will be free, and after that you will pay a small charge to your student account. You do not need to return the bike to the station where you picked it up; any docking point on campus will do. To register, simply download the app and use your student number. We are also offering two short safety sessions each week for the first month, although you are not required to attend them. The scheme will run as a six-month trial, and your feedback at the end will help us decide whether to make it permanent.",
          },
        ],
        prompt: "Which TWO features of the new campus bike scheme does the speaker mention?",
        options: [
          "Registration must be completed in person at the sports centre.",
          "Bikes may be returned to any docking point on campus.",
          "Attendance at a safety session is compulsory before the first ride.",
          "Rides longer than half an hour attract a small charge.",
          "The scheme is guaranteed to become permanent after six months.",
        ],
        answers: [1, 3],
        explanation: "The speaker says any docking point on campus will do and that the first thirty minutes are free, with a small charge after that. Registration is done through the app, safety sessions are optional, and the scheme is only a trial whose future depends on feedback.",
      },
      {
        id: "m2-mcqm-l-2",
        type: "mcq-multiple",
        audio: [
          {
            voice: "Karen",
            text: "Last night the council presented the results of its six-month night bus pilot, and the figures are rather surprising. The two routes that ran after midnight carried around forty thousand passengers in total, which is roughly double the original estimate. Most of those passengers were hospital staff, cleaners and hospitality workers finishing late shifts. The buses also reduced complaints about illegal minicabs in the city centre, since people had a licensed alternative. On the downside, the pilot cost far more than projected, mainly because often only two or three people were on board. Councillors therefore rejected the idea of running the service every night. Instead, they propose keeping both routes on Fridays and Saturdays, when demand is highest, and adding a smaller vehicle for weekday nights.",
          },
        ],
        prompt: "Which TWO findings from the night bus pilot does the council mention?",
        options: [
          "Passenger numbers were roughly double the original estimate.",
          "The service will now operate on every night of the week.",
          "Hospital staff made up the majority of passengers.",
          "Running costs were lower than the council had expected.",
          "Complaints about illegal minicabs fell in the city centre.",
        ],
        answers: [0, 4],
        explanation: "The council reports about forty thousand passengers, roughly double the estimate, and fewer complaints about illegal minicabs. Nightly operation was rejected because costs were higher than projected, and passengers were a mix of hospital staff, cleaners and hospitality workers rather than mostly hospital staff.",
      },
      {
        id: "m2-fibl-1",
        type: "fib-type-in",
        text: "The students' association runs a free walking escort service from the library to nearby halls of residence every evening during term. Volunteers work in pairs and must complete a short [1] session on personal safety and listening skills before their first shift. They wear bright jackets so that callers can recognise them easily, and they carry a radio linked to campus security. The service is especially busy after dark in winter, when many students prefer not to walk home alone. Organisers say the scheme has reduced reports of harassment near the library entrance, and users can book an escort by phone or through the [2] app.",
        audio: [
          {
            voice: "Karen",
            text: "The students' association runs a free walking escort service from the library to nearby halls of residence every evening during term. Volunteers work in pairs and must complete a short training session on personal safety and listening skills before their first shift. They wear bright jackets so that callers can recognise them easily, and they carry a radio linked to campus security. The service is especially busy after dark in winter, when many students prefer not to walk home alone. Organisers say the scheme has reduced reports of harassment near the library entrance, and users can book an escort by phone or through the mobile app. The service is funded by the students' association and is free for everyone with a valid student card.",
          },
        ],
        answers: ["training", "mobile"],
        explanation: "Volunteers complete a short training session, and users can book an escort through the mobile app.",
      },
      {
        id: "m2-fibl-2",
        type: "fib-type-in",
        text: "The city council has launched a campaign to explain what can and cannot be placed in household recycling bins. When the wrong items, such as plastic bags and food scraps, are mixed with paper and glass, the whole load may be rejected. Contamination rates in the city have risen to nearly a third of all collections. The council hopes that clearer labels on bins and regular [1] to households will reduce the problem. Residents are also being asked to rinse containers and to leave them [2] before putting them in the bin.",
        audio: [
          {
            voice: "Daniel",
            text: "The city council has launched a campaign to explain what can and cannot be placed in household recycling bins. When the wrong items, such as plastic bags and food scraps, are mixed with paper and glass, the whole load may be rejected. Contamination rates in the city have risen to nearly a third of all collections. The council hopes that clearer labels on bins and regular reminders to households will reduce the problem. Residents are also being asked to rinse containers and to leave them loose before putting them in the bin. Collection crews will report badly sorted bins, and households that repeatedly ignore the rules may be visited by an adviser.",
          },
        ],
        answers: ["reminders", "loose"],
        explanation: "The council plans regular reminders to households and asks residents to leave rinsed containers loose in the bin.",
      },
      {
        id: "m2-hcs-1",
        type: "highlight-correct-summary",
        audio: [
          {
            voice: "Samantha",
            text: "Imagine you have just finished a difficult problem set. If your tutor returns comments the same week, while your reasoning is still fresh, you are likely to read them carefully and try the problem again. If the marked work arrives three weeks later, most students glance at the grade and file the paper away. Research on feedback timing confirms this pattern. The sooner feedback arrives, the more it improves later performance, but only when it tells students what to do next rather than simply awarding a score. Delayed feedback is not worthless, however. Once students have had time to compare their answers with classmates, a later discussion can help them see the bigger picture. The practical advice for teachers is therefore straightforward: return short comments quickly, and save the longer conversation for the end of the unit.",
          },
        ],
        options: [
          "Marked work returned late is worthless, because students simply check the grade and never think about the subject again.",
          "Students benefit from feedback only if it is delayed until they have compared answers with classmates and grasped the bigger picture.",
          "Feedback works best when it arrives soon after the work and explains how to improve, while longer discussion can wait.",
          "Teachers should mark each assignment twice, first quickly for a grade and later at length to explain the wider unit.",
        ],
        answer: 2,
        explanation: "The talk's main claim is that feedback should be returned quickly and tell students what to do next, with longer discussion saved for later. Option 0 is too absolute, option 1 reverses the timing advice, and option 3 invents a second round of marking.",
      },
      {
        id: "m2-hcs-2",
        type: "highlight-correct-summary",
        audio: [
          {
            voice: "Daniel",
            text: "Every city wants more green space, and mayors are usually happy to be photographed opening a new park. The harder question is who pays for it in year five, when the novelty has gone. A study of parks in twelve cities found that those with dedicated maintenance budgets retained their trees, play equipment and footpaths in good condition, while parks funded only by occasional grants deteriorated quickly. Closed toilets and broken benches are not minor inconveniences; once a park looks neglected, visitors stop coming, and the space can attract anti-social behaviour. The researchers argue that opening a park is the easy part. What determines whether a neighbourhood gains lasting health and social benefits is a reliable annual sum for staff, repairs and planting, written into the council budget rather than raised through sponsorship.",
          },
        ],
        options: [
          "New parks usually fail because mayors are interested only in the opening ceremony and not in what happens afterwards.",
          "Parks stay in good condition when councils fund regular maintenance, because neglected spaces lose visitors and can attract anti-social behaviour.",
          "Sponsorship is the most reliable way to pay for park repairs, since public budgets are cut every year.",
          "Cities should stop opening any new parks until every existing park has been fully repaired and properly staffed.",
          "Dedicated maintenance budgets matter less than the quality of trees and play equipment installed when a park is first built.",
        ],
        answer: 1,
        explanation: "The speaker's main point is that parks need reliable annual maintenance funding; neglected parks lose visitors and may attract anti-social behaviour. The other options overstate or reverse the argument, or recommend sponsorship, which the speaker specifically rejects.",
      },
      {
        id: "m2-mcqs-l-1",
        type: "mcq-single",
        audio: [
          {
            voice: "Karen",
            text: "Last term the university library tried something unusual: for two weeks it cancelled all fines on overdue books, no questions asked. The aim was to recover long-lost items, and it worked better than staff dared to hope. More than nine hundred books came back, including a rare atlas borrowed in 1998. The library estimated that the amnesty saved it thousands of pounds in replacement costs. What surprised librarians most was who responded: almost half the returns came from staff and postgraduate students, not undergraduates as expected. As a result, the library will repeat the scheme every September, but it will no longer publicise the exact dates, because a few people admitted waiting until an amnesty was announced before returning books.",
          },
        ],
        prompt: "What surprised the library staff about the fine amnesty?",
        options: [
          "The rare atlas had disappeared completely.",
          "Only undergraduates used the amnesty.",
          "Staff and postgraduate students accounted for almost half the returns.",
          "Fewer books came back than the staff had expected.",
        ],
        answer: 2,
        explanation: "The speaker says librarians were most surprised by who responded: almost half the returns came from staff and postgraduates, not undergraduates as expected. The amnesty recovered more books than hoped, including the rare atlas, and the scheme will be repeated.",
      },
      {
        id: "m2-smw",
        type: "select-missing-word",
        audio: [
          {
            voice: "Samantha",
            text: "The university's annual sustainability report, published this morning, shows that campus carbon emissions have fallen for the third year in a row. Most of the reduction has come from switching the main heating system from gas to electricity and from encouraging staff to attend meetings online. Recycling rates have improved as well, although the report notes that food waste from dining halls remains stubbornly high. The authors warn that further cuts will be harder to achieve, because the remaining emissions come largely from student travel and from older buildings that are expensive to insulate. The committee has therefore recommended that the next budget prioritise",
          },
        ],
        options: [
          "building a new science complex as soon as possible",
          "raising tuition fees to cover rising energy costs",
          "replacing the current recycling contractor",
          "reducing student travel and retrofitting older buildings",
        ],
        answer: 3,
        explanation: "The report says the remaining emissions come mainly from student travel and older buildings that are costly to insulate, so the budget should prioritise those two areas.",
      },
      {
        id: "m2-hiw-1",
        type: "highlight-incorrect-words",
        audio: [{ voice: "Daniel", text: hiw1Audio }],
        words: hiw1Words,
        wrong: hiw1Wrong,
        explanation: "The recording says the maps will be digitised (not destroyed), more than forty thousand sheets (not fourteen), brought to the reading room (not hall), and funded partly by a private donor (not public).",
      },
      {
        id: "m2-hiw-2",
        type: "highlight-incorrect-words",
        audio: [{ voice: "Daniel", text: hiw2Audio }],
        words: hiw2Words,
        wrong: hiw2Wrong,
        explanation: "The recording describes a short online module (not written), before submitting their first assignment (not final), how to avoid accidental plagiarism (not ignore), and support students rather than penalise them (not praise).",
      },
      {
        id: "m2-wfd-1",
        type: "write-from-dictation",
        text: "Most tutorial groups will meet in the new teaching building.",
        audio: [{ voice: "Samantha", text: "Most tutorial groups will meet in the new teaching building." }],
      },
      {
        id: "m2-wfd-2",
        type: "write-from-dictation",
        text: "Students should bring their identification cards to every examination.",
        audio: [{ voice: "Daniel", text: "Students should bring their identification cards to every examination." }],
      },
      {
        id: "m2-wfd-3",
        type: "write-from-dictation",
        text: "The city council plans to build more affordable housing near the station.",
        audio: [{ voice: "Karen", text: "The city council plans to build more affordable housing near the station." }],
      },
      {
        id: "m2-wfd-4",
        type: "write-from-dictation",
        text: "Applications for the research scholarship must be submitted before the end of March.",
        audio: [{ voice: "Samantha", text: "Applications for the research scholarship must be submitted before the end of March." }],
      },
      {
        id: "m2-wfd-5",
        type: "write-from-dictation",
        text: "Lecture recordings are available online for one week after each class.",
        audio: [{ voice: "Samantha", text: "Lecture recordings are available online for one week after each class." }],
      },
      {
        id: "m2-wfd-6",
        type: "write-from-dictation",
        text: "The survey found that most residents supported the new cycle lanes.",
        audio: [{ voice: "Daniel", text: "The survey found that most residents supported the new cycle lanes." }],
      },
    ],
  },
};

export default set2;
