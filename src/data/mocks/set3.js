// Mock Exam Set 3 — Science & Health (Standard+)
// Original exam-style content. Single default export consumed by the mock lab.

const set3 = {
  id: "set3",
  number: 3,
  title: "Science & Health",
  difficulty: "Standard+",
  blurb: "Research, medicine and environment lectures with tighter distractors.",
  sections: {
    speaking: [
      {
        id: "m3-intro",
        type: "personal-intro",
        prompt: "Introduce yourself. Talk about your background, your studies or work, and why you are taking PTE Academic.",
      },
      {
        id: "m3-ra-1",
        type: "read-aloud",
        text: "Living plants and animals continually take in a radioactive form of carbon from their surroundings. Once an organism dies, this carbon begins to decay at a steady rate, roughly halving every five thousand seven hundred years. By measuring how much remains in a piece of bone, wood or charcoal, scientists can estimate its age, though contamination and changing atmospheric levels require careful correction.",
      },
      {
        id: "m3-ra-2",
        type: "read-aloud",
        text: "Coral reefs occupy less than one percent of the ocean floor, yet they shelter roughly a quarter of all marine species. When water temperatures rise unusually high for several weeks, corals expel the algae that live inside their tissues and supply them with energy. The coral turns white, a process known as bleaching, and may slowly recover if cooler conditions return.",
      },
      {
        id: "m3-ra-3",
        type: "read-aloud",
        text: "Sound waves funnelled by the outer ear strike the eardrum and set a chain of tiny bones vibrating. These vibrations pass into a fluid-filled chamber in the inner ear, where hair cells convert them into electrical signals that travel along the auditory nerve to the brain. Prolonged exposure to loud noise can damage these cells, and unlike most other tissues, they do not regenerate.",
      },
      {
        id: "m3-ra-4",
        type: "read-aloud",
        text: "The ozone layer is a thin band of gas high in the atmosphere that absorbs most of the sun's harmful ultraviolet radiation. In the 1980s, scientists detected a sharp seasonal thinning over Antarctica, caused largely by chlorofluorocarbons released from refrigerants and aerosols. An international agreement phased out these chemicals, and the ozone layer has since shown signs of recovery, although full repair will take decades.",
      },
      {
        id: "m3-ra-5",
        type: "read-aloud",
        text: "Bone is living tissue, continually being remodelled as cells break down old material and lay down new. Peak bone strength is usually reached by about thirty years of age, after which density declines gradually. Weight-bearing exercise, adequate calcium and vitamin D help slow this loss, although genetics and hormonal changes also play an important part in later life.",
      },
      {
        id: "m3-ra-6",
        type: "read-aloud",
        text: "A screening test is useful only when it detects a disease early enough to change the outcome. Tests designed to miss very few cases may also flag many healthy people, leading to anxiety and unnecessary treatment. Public health programmes therefore weigh the benefits of earlier detection against the harm caused by false positive results and overdiagnosis.",
      },
      {
        id: "m3-rs-1",
        type: "repeat-sentence",
        audio: [{ voice: "Samantha", text: "Health workers must keep vaccines cold from the factory to the clinic." }],
      },
      {
        id: "m3-rs-2",
        type: "repeat-sentence",
        audio: [{ voice: "Daniel", text: "Rising levels of carbon dioxide are slowly making seawater more acidic." }],
      },
      {
        id: "m3-rs-3",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "Icebergs float because frozen water is less dense than liquid water." }],
      },
      {
        id: "m3-rs-4",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "The liver breaks down toxins and produces bile that helps digest fats." }],
      },
      {
        id: "m3-rs-5",
        type: "repeat-sentence",
        audio: [{ voice: "Daniel", text: "Healthy soil can store large amounts of carbon for many years." }],
      },
      {
        id: "m3-rs-6",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "Overuse of antibiotics allows resistant bacteria to survive and multiply." }],
      },
      {
        id: "m3-rs-7",
        type: "repeat-sentence",
        audio: [{ voice: "Samantha", text: "The Earth's core is made mainly of iron and nickel." }],
      },
      {
        id: "m3-rs-8",
        type: "repeat-sentence",
        audio: [{ voice: "Daniel", text: "Volcanic ash can cool the planet for several years after a major eruption." }],
      },
      {
        id: "m3-rs-9",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "Sensors placed around the city record changes in air quality every minute." }],
      },
      {
        id: "m3-rs-10",
        type: "repeat-sentence",
        audio: [{ voice: "Karen", text: "Regular handwashing can reduce the spread of many common infections." }],
      },
      {
        id: "m3-di-1",
        type: "describe-image",
        visual: {
          kind: "bar",
          title: "Renewable sources as a share of electricity generation, 2019–2024",
          caption: "Illustrative data for a national grid",
          unit: "%",
          labels: ["2019", "2020", "2021", "2022", "2023", "2024"],
          series: [
            { name: "Wind", values: [18, 21, 23, 26, 29, 31] },
            { name: "Solar", values: [4, 5, 7, 9, 12, 15] },
          ],
        },
      },
      {
        id: "m3-di-2",
        type: "describe-image",
        visual: {
          kind: "line",
          title: "Adults meeting weekly physical activity guidelines, 2018–2023",
          caption: "Illustrative survey data",
          unit: "%",
          labels: ["2018", "2019", "2020", "2021", "2022", "2023"],
          series: [
            { name: "Women", values: [41, 43, 45, 42, 47, 50] },
            { name: "Men", values: [52, 53, 55, 51, 56, 59] },
          ],
        },
      },
      {
        id: "m3-di-3",
        type: "describe-image",
        visual: {
          kind: "pie",
          title: "Share of global greenhouse gas emissions by sector",
          caption: "Approximate illustrative breakdown",
          unit: "%",
          labels: ["Electricity and heat", "Agriculture and land use", "Industry", "Transport", "Buildings"],
          series: [
            { name: "Share of emissions", values: [32, 18, 17, 16, 17] },
          ],
        },
      },
      {
        id: "m3-di-4",
        type: "describe-image",
        visual: {
          kind: "table",
          title: "Water quality in four rivers, 2024",
          caption: "Illustrative monitoring data (annual averages)",
          columns: ["River", "Nitrate (mg/L)", "Dissolved oxygen (%)", "Change in nitrate since 2019"],
          rows: [
            ["Alden", "3.2", "86", "-18%"],
            ["Bram", "6.8", "71", "+9%"],
            ["Cove", "4.5", "79", "-4%"],
            ["Dune", "8.1", "64", "+22%"],
          ],
        },
      },
      {
        id: "m3-di-5",
        type: "describe-image",
        visual: {
          kind: "process",
          title: "How a new medicine is tested before approval",
          caption: "Typical stages of clinical development",
          steps: [
            "Laboratory and animal studies",
            "Phase I safety trial in healthy volunteers",
            "Phase II trial for dosage and side effects",
            "Phase III large randomised trial",
            "Regulatory review of all trial data",
            "Approval, manufacturing and post-market monitoring",
          ],
        },
      },
      {
        id: "m3-rl-1",
        type: "retell-lecture",
        topic: "The gut microbiome and immunity",
        audio: [
          {
            voice: "Daniel",
            text: "Good morning. Today I want to explain why the trillions of bacteria living in our intestines matter far beyond digestion. The gut microbiome helps break down complex carbohydrates, produces certain vitamins, and trains the immune system to distinguish harmless substances from dangerous ones. When this community is disturbed, for example by a course of broad-spectrum antibiotics, its diversity often falls sharply, allowing harmful bacteria to multiply. The encouraging news is that diet plays a major role. Fibre-rich foods feed beneficial bacteria, which in turn produce short-chain fatty acids that support the cells lining the gut. Faecal transplants have also proved highly effective against one stubborn intestinal infection, although their wider use for other conditions remains experimental. The key point is that the microbiome behaves less like a collection of passengers and more like an active organ that we can influence through diet and medical practice.",
          },
        ],
      },
      {
        id: "m3-rl-2",
        type: "retell-lecture",
        topic: "Detecting planets beyond the solar system",
        audio: [
          {
            voice: "Samantha",
            text: "Astronomers have now confirmed more than five thousand planets orbiting stars other than our sun. Most were found by one of two indirect methods. The transit method watches for a slight, regular dimming of a star as a planet crosses its face, and it is excellent for measuring a planet's size. The radial velocity method instead detects the tiny wobble induced in the star by the planet's gravity, which reveals the planet's minimum mass. Each technique has blind spots. Transits are visible only when the orbit is aligned almost exactly with our line of sight, and radial velocity is most sensitive to massive planets on short orbits, so combining the two is especially powerful. Even so, astronomers caution that a planet in the so-called habitable zone is not automatically habitable, because factors such as atmospheric composition and magnetic fields may prove decisive.",
          },
        ],
      },
      {
        id: "m3-asq-1",
        type: "answer-short",
        audio: [{ voice: "Karen", text: "Which organ in the human body releases insulin to regulate blood sugar?" }],
        answer: "The pancreas",
        explanation: "Insulin is produced by the beta cells of the pancreas, which release the hormone when blood glucose rises after a meal.",
      },
      {
        id: "m3-asq-2",
        type: "answer-short",
        audio: [{ voice: "Daniel", text: "What is the name of the process in which a solid turns directly into a gas without becoming a liquid?" }],
        answer: "Sublimation",
        explanation: "Sublimation is the direct transition from a solid to a gas without an intermediate liquid phase; dry ice at ordinary pressure is a familiar example.",
      },
      {
        id: "m3-asq-3",
        type: "answer-short",
        audio: [{ voice: "Samantha", text: "What is the name of the hard, protective outer layer of a tooth?" }],
        answer: "Enamel",
        explanation: "Enamel is the mineralised outer covering of the tooth crown and the hardest tissue in the human body.",
      },
      {
        id: "m3-asq-4",
        type: "answer-short",
        audio: [{ voice: "Karen", text: "What is the term for the process by which water vapour leaves a plant's leaves and enters the air?" }],
        answer: "Transpiration",
        explanation: "Transpiration is the loss of water vapour from plant leaves through stomata, and it helps pull water and dissolved minerals up from the roots.",
      },
      {
        id: "m3-asq-5",
        type: "answer-short",
        audio: [{ voice: "Karen", text: "Which vitamin is produced in the skin when it is exposed to sunlight?" }],
        answer: "Vitamin D",
        explanation: "Ultraviolet B radiation converts a cholesterol derivative in the skin into vitamin D3, which supports calcium absorption and bone health.",
      },
      {
        id: "m3-sgd-1",
        type: "summarize-group-discussion",
        topic: "Cooling overheated cities",
        audio: [
          {
            speaker: "Dr. Lena Ortiz",
            voice: "Samantha",
            text: "Let's start with the basic physics. Cities trap heat because dark roofs, asphalt and concrete absorb solar radiation during the day and release it slowly after sunset. The result is that a city can stay several degrees warmer than nearby countryside, especially on still, cloudless nights.",
          },
          {
            speaker: "Tom Becker",
            voice: "Daniel",
            text: "From a planning perspective, the two most practical tools are trees and reflective roofs. Both lower surface temperatures measurably, but trees need irrigation and space, whereas cool roofs work almost immediately on a single building.",
          },
          {
            speaker: "Dr. Lena Ortiz",
            voice: "Samantha",
            text: "That's fair, though I'd add a caveat. Reflective roofs cool the building beneath them, but the effect on street-level air temperature is modest. Shade from mature trees is far more effective where people actually walk.",
          },
          {
            speaker: "Priya Nair",
            voice: "Karen",
            text: "And that's the public health dimension. Heat illness concentrates among older residents, outdoor workers and people in poorly insulated housing. A canopy programme targeted at those neighbourhoods would do more for health than an evenly spread scheme.",
          },
          {
            speaker: "Tom Becker",
            voice: "Daniel",
            text: "I agree targeting matters, but we shouldn't overlook cost. Retrofitting every roof in a dense district is expensive, while young trees take ten or fifteen years to deliver full shade. A funding plan has to cover maintenance, not just planting.",
          },
          {
            speaker: "Dr. Lena Ortiz",
            voice: "Samantha",
            text: "No disagreement there. The evidence also suggests combining measures works best. Trees plus light-coloured surfaces can reduce peak temperatures more than either alone, provided the irrigation demand is met.",
          },
          {
            speaker: "Priya Nair",
            voice: "Karen",
            text: "Then perhaps our shared conclusion is that the goal should be reducing heat exposure where vulnerable people live and work, rather than chasing a single citywide statistic.",
          },
          {
            speaker: "Tom Becker",
            voice: "Daniel",
            text: "I can support that, as long as we are honest that results will take time. The main disagreement is over priority: I would start with roofs and shade structures, while Lena and Priya would start with tree canopy.",
          },
        ],
      },
      {
        "id": "m3-sgd-2",
        "type": "summarize-group-discussion",
        "topic": "Direct-to-consumer genetic testing",
        "audio": [
          {
            "speaker": "Dr. Hannah Lee",
            "voice": "Samantha",
            "text": "Let's be clear about what these tests can and cannot do. Direct-to-consumer kits usually analyse a limited set of common variants, so they can confirm ancestry or flag a few well-known genetic risks. What they cannot do is rule out most inherited conditions, and some results are only statistical associations rather than diagnoses."
          },
          {
            "speaker": "Mark Ellison",
            "voice": "Daniel",
            "text": "I'd add that interpretation is where the danger lies. A customer may learn they carry a variant linked to a higher risk of breast cancer or heart disease and either panic or dismiss it, when what they need is counselling and confirmatory testing in an accredited laboratory."
          },
          {
            "speaker": "Sofia Marquez",
            "voice": "Karen",
            "text": "And we shouldn't forget the data. A person's genetic information is intensely personal and never changes. Once a company holds it, customers need to know who can access it, whether it can be sold or shared with insurers, and how easy it is to have it deleted."
          },
          {
            "speaker": "Dr. Hannah Lee",
            "voice": "Samantha",
            "text": "Those are strong points, and they suggest the answer isn't a simple ban. The technology can genuinely help people, for example by identifying carriers of conditions such as cystic fibrosis before they have children, or by prompting someone with a family history to seek screening earlier."
          },
          {
            "speaker": "Mark Ellison",
            "voice": "Daniel",
            "text": "I agree a ban would be disproportionate, but I would require companies to explain the limits of each result before purchase and to offer counselling when a serious finding is returned, rather than leaving users to search online."
          },
          {
            "speaker": "Sofia Marquez",
            "voice": "Karen",
            "text": "I'd go further. Clear limits and independent oversight should be mandatory, and advertising should not imply medical certainty. But I accept that regulation works better than prohibition, because people will seek these tests anyway, sometimes by sending samples abroad."
          },
          {
            "speaker": "Dr. Hannah Lee",
            "voice": "Samantha",
            "text": "So we agree on informed consent, accurate interpretation and genuine protection of genetic data. Where we differ is emphasis: Mark and I would combine strong consumer information with clinical support, while Sofia would put stricter legal limits and advertising rules first."
          }
        ]
      },
      {
        id: "m3-rts-1",
        type: "respond-to-situation",
        situation: "You need a laboratory technician to repair the incubator in your research lab before a key experiment starts on Monday. It is already Thursday afternoon, and the temperature is drifting. You call the technician and explain the problem.",
        audio: [
          {
            voice: "Daniel",
            text: "You need a laboratory technician to repair the incubator in your research lab before a key experiment starts on Monday. It is already Thursday afternoon, and the temperature is drifting. You call the technician and explain the problem.",
          },
        ],
      },
      {
        id: "m3-rts-2",
        type: "respond-to-situation",
        situation: "You are helping to run a blood-pressure screening stall at a community health festival on Saturday. One of the two volunteers has just cancelled because of illness. You ask a classmate to take the missing two-hour shift and explain why the stall cannot run with only one person.",
        audio: [
          {
            voice: "Karen",
            text: "You are helping to run a blood-pressure screening stall at a community health festival on Saturday. One of the two volunteers has just cancelled because of illness. You ask a classmate to take the missing two-hour shift and explain why the stall cannot run with only one person.",
          },
        ],
      },
    ],
    writing: [
      {
        id: "m3-swt-1",
        type: "summarize-written-text",
        sourceTitle: "Cooling Cities with Vegetation",
        text: "City trees are often promoted as a simple remedy for urban heat, and the enthusiasm is understandable. A mature canopy shades pavement and walls, lowers surface temperatures, and reduces the energy needed for air conditioning. Yet the benefits are neither automatic nor evenly distributed. Species differ widely in how much water they require and how well they tolerate drought, poor soil and confined roots. A tree planted in a small pit beneath paving may struggle for years, while an inappropriate species can release compounds that contribute to ground-level ozone or produce roots that damage pipes and foundations. Irrigation is another constraint: in dry regions, a large canopy can consume water that is scarce elsewhere. Planting targets also tend to favour quantity. Officials can announce thousands of new trees, but if maintenance is underfunded, many will die within a decade. Researchers therefore argue that the measure that matters is not the number planted but the long-term survival of the canopy and the shade it delivers where people actually walk. The most defensible conclusion is that urban vegetation is a valuable cooling tool whose performance depends on careful species selection, reliable watering, community involvement and multi-year funding. Treating tree planting as a publicity event rather than as public infrastructure is likely to disappoint.",
      },
      {
        id: "m3-swt-2",
        type: "summarize-written-text",
        sourceTitle: "Sleep as Active Maintenance",
        text: "Sleep was long regarded as a state of passivity, a nightly shutdown in which the body rested from the demands of waking life. Research over recent decades has overturned that view. Far from switching off, the sleeping brain remains highly active, replaying the patterns of the previous day and strengthening some connections while weakening others. This selective editing helps explain why a night of sleep after learning can improve recall more than an equivalent period of extra study. Sleep also regulates the body in ways that are easy to overlook. During deep sleep, blood pressure and heart rate fall, the immune system consolidates its memory of past infections, and hormones controlling appetite are reset. Meanwhile, the brain clears metabolic by-products through channels that are more active during sleep than during waking. The consequences of losing sleep accumulate. Several nights of restricted sleep impair attention and mood, and habitual short sleep is associated with higher long-term risks of type 2 diabetes, weight gain and cardiovascular disease. What makes these findings striking is that they treat sleep as an active biological process with measurable tasks, not as time subtracted from more important activity.",
      },
      {
        id: "m3-essay",
        type: "write-essay",
        prompt: "Write a 200–300 word essay on the following topic: Some people believe governments should tax sugary drinks to reduce obesity; others argue that education alone is more effective. Discuss both views and give your own opinion.",
      },
    ],
    reading: [
      {
        id: "m3-fibd-1",
        type: "fib-dropdown",
        text: "The human body hosts trillions of microorganisms, most of them bacteria living in the large intestine. For much of the twentieth century, scientists [1] these microbes mainly as harmless passengers or potential threats. Advances in DNA sequencing have [2] that view, revealing a community that helps digest fibre, produces vitamins and trains the immune system. The [3] of this community varies enormously between individuals, shaped by diet, geography and early exposure to antibiotics. Some researchers now argue that this variation is one reason why people respond so [4] to the same diet or drug. A fibre-rich diet tends to [5] the growth of beneficial species, while repeated broad-spectrum antibiotic courses can sharply [6] microbial diversity.",
        blanks: [
          { options: ["regarding", "regard", "regarded", "regards"], answer: 2 },
          { options: ["overstated", "overturned", "overlooked", "overheard"], answer: 1 },
          { options: ["competition", "compression", "compromise", "composition"], answer: 3 },
          { options: ["different", "differently", "differ", "difference"], answer: 1 },
          { options: ["encourage", "discourage", "reduce", "block"], answer: 0 },
          { options: ["promote", "expand", "enhance", "reduce"], answer: 3 },
        ],
      },
      {
        id: "m3-fibd-2",
        type: "fib-dropdown",
        text: "The ocean absorbs roughly a quarter of the carbon dioxide released by human activities, and this [1] has a hidden cost. Dissolved gas reacts with seawater to form carbonic acid, [2] lowering its pH. Since the industrial revolution, surface ocean acidity has risen by about thirty percent. The change threatens marine organisms that build shells from calcium carbonate, including corals, oysters and some plankton. Their shells become thinner and more [3] to dissolve, especially in cold water where carbonate is scarce. [4] some species may adapt or move to new waters, the pace of change is unusually fast. Scientists now monitor pH alongside temperature and oxygen, treating acidification as a [5] stressor that interacts with warming and pollution.",
        blanks: [
          { options: ["abstraction", "assumption", "adoption", "absorption"], answer: 3 },
          { options: ["gradual", "gradually", "graduated", "grade"], answer: 1 },
          { options: ["vulnerable", "invulnerably", "invulnerable", "vulnerability"], answer: 0 },
          { options: ["Because", "Therefore", "Although", "Unless"], answer: 2 },
          { options: ["isolated", "separate", "compound", "single"], answer: 2 },
        ],
      },
      {
        id: "m3-fibd-3",
        type: "fib-dropdown",
        text: "Nearly every cell in the body contains a molecular clock that [1] on a roughly twenty-four-hour cycle. These clocks are coordinated by a small region of the brain that receives signals from the eyes, [2] the body to anticipate dawn and darkness. Light exposure in the evening can [3] this system by suppressing melatonin, the hormone that normally prepares us for sleep. Shift workers and frequent long-distance travellers experience the consequences directly, [4] sleepiness during the day and difficulty concentrating. Over the long term, repeatedly disrupted rhythms have been linked to [5] rates of metabolic and cardiovascular problems. Researchers are now testing whether timing meals and light exposure can help people adapt more quickly.",
        blanks: [
          { options: ["operates", "operate", "operating", "operation"], answer: 0 },
          { options: ["allow", "allows", "allowed", "allowing"], answer: 3 },
          { options: ["stabilise", "strengthen", "disrupt", "advance"], answer: 2 },
          { options: ["reporting", "reports", "reported", "report"], answer: 0 },
          { options: ["lower", "higher", "fewer", "reduced"], answer: 1 },
        ],
      },
      {
        "id": "m3-fibd-4",
        "type": "fib-dropdown",
        "text": "Air quality is usually reported as an index built from several pollutants, but fine particles known as PM2.5 receive most attention because they penetrate deep into the lungs. These particles come from traffic, industry, wood burning and natural dust, and their [1] varies sharply from street to street. Official monitoring stations are accurate but [2] spread, so they can miss hotspots near busy roads. Low-cost sensors partly fill the gap, although their readings must be [3] against reference instruments before they are trusted. Authorities have [4] air quality in many cities by limiting traffic on high-pollution days and by requiring cleaner engines. Such measures work best when they are [5] with long-term changes to housing, transport and energy.",
        "blanks": [
          {
            "options": [
              "concentrate",
              "concentration",
              "concentrated",
              "concentrating"
            ],
            "answer": 1
          },
          {
            "options": [
              "sparse",
              "sparseness",
              "sparsely",
              "sparser"
            ],
            "answer": 2
          },
          {
            "options": [
              "calibrated",
              "calibrate",
              "calibrating",
              "calibration"
            ],
            "answer": 0
          },
          {
            "options": [
              "improve",
              "improving",
              "improved",
              "improvement"
            ],
            "answer": 2
          },
          {
            "options": [
              "combined",
              "combining",
              "combine",
              "combination"
            ],
            "answer": 0
          }
        ]
      },
      {
        id: "m3-fibd-5",
        type: "fib-dropdown",
        text: "Soil holds more carbon than the atmosphere and all vegetation [1]. Much of it is stored in organic matter built up over centuries from dead roots, leaves and microbes. When land is ploughed, the soil is [2] to oxygen and microbes decompose organic matter more quickly, releasing carbon dioxide. Farming practices that disturb the soil less, such as direct drilling and the use of cover crops, can [3] some of that carbon. The size of the benefit is [4] debated. Critics point out that the extra carbon is often unevenly distributed within the soil and may eventually [5] a new equilibrium rather than accumulating indefinitely. Nonetheless, most researchers agree that protecting existing carbon stores is easier than [6] lost carbon from the atmosphere.",
        blanks: [
          { options: ["combining", "combines", "combined", "combine"], answer: 2 },
          { options: ["exposure", "expose", "exposing", "exposed"], answer: 3 },
          { options: ["rebuild", "release", "remove", "reduce"], answer: 0 },
          { options: ["wide", "widely", "widen", "width"], answer: 1 },
          { options: ["reaches", "reached", "reaching", "reach"], answer: 3 },
          { options: ["removing", "remove", "removed", "removal"], answer: 0 },
        ],
      },
      {
        id: "m3-mcqm-r-1",
        type: "mcq-multiple",
        text: "Until recently, the placebo effect was treated as a nuisance in clinical trials: the improvement seen in patients who receive an inactive treatment. Standard trials tried to minimise it so that the true effect of a drug could be isolated. Brain imaging has changed this picture. When patients are told they are receiving a painkiller, regions involved in pain processing become less active, and the brain releases its own opioid-like chemicals. The effect is strongest for symptoms such as pain, nausea and fatigue, which are shaped by expectation, and weaker for objective measures like tumour size. Interestingly, placebos work less well when patients know they are taking one, yet some studies report measurable relief even then. None of this means that treatments are unnecessary. Rather, the ritual of care and the patient's expectations are part of every medical encounter, and researchers argue that clinicians should understand and use them deliberately.",
        prompt: "Which of the following statements about the placebo effect are supported by the passage?",
        options: [
          "Expectation can trigger the brain's own pain-relieving chemicals.",
          "It accounts for most of the benefit produced by active drug treatments.",
          "Placebo responses disappear completely when patients know they are receiving an inert treatment.",
          "It is more consistent for pain and nausea than for objective outcomes such as tumour size.",
          "The author concludes that inactive treatments could replace many proven medicines.",
        ],
        answers: [0, 3],
        explanation: "The passage states that the brain releases its own opioid-like chemicals and that the effect is strongest for expectation-shaped symptoms such as pain and nausea but weaker for objective measures like tumour size. It never says placebos account for most drug benefits, says relief is sometimes measurable even when patients know, and explicitly denies that treatments are unnecessary.",
      },
      {
        "id": "m3-reorder-1",
        "type": "reorder-paragraph",
        "paragraphs": [
          "For centuries, surgeons accepted that infection after an operation was an unavoidable misfortune.",
          "This changed in the nineteenth century, when evidence accumulated that microscopic organisms, not bad air, caused wounds to putrefy.",
          "One surgeon began washing his hands and instruments in carbolic acid and reported far fewer deaths among his patients.",
          "His methods met resistance from colleagues who doubted that invisible agents could be responsible, yet statistics from hospital wards gradually proved persuasive.",
          "By the early twentieth century, sterile technique and public sanitation had transformed surgery and cut death rates from infection."
        ],
        "explanation": "The first paragraph states the traditional belief. 'This changed' introduces the germ theory that overturned it, and the third paragraph gives a concrete example in one surgeon. 'His methods' refers back to that surgeon, and the final paragraph describes the long-term outcome in the early twentieth century."
      },
      {
        id: "m3-reorder-2",
        type: "reorder-paragraph",
        paragraphs: [
          "Ice sheets preserve a year-by-year archive of the atmosphere stretching back hundreds of thousands of years.",
          "As snow falls and is buried, tiny bubbles of air become sealed off in the accumulating layers.",
          "By drilling cores and analysing these trapped bubbles, scientists can measure past concentrations of gases such as carbon dioxide.",
          "The layers also record volcanic ash, dust and isotopes that reveal ancient temperatures and wind patterns.",
          "Together, these signals show that greenhouse gases and temperature have risen and fallen in close step over long cycles.",
        ],
        explanation: "The first paragraph introduces ice sheets as an archive. The second explains how air bubbles are trapped, and the third describes measuring those bubbles in drilled cores. 'The layers also record' adds a second kind of evidence, and 'Together, these signals' in the final paragraph draws both lines together.",
      },
      {
        id: "m3-fibdd-1",
        type: "fib-drag-drop",
        text: "Bacteria reproduce rapidly, and random mutations can occasionally make an individual [1] to a drug that once killed it. When antibiotics are used, these resistant cells survive while susceptible ones die, leaving the survivors to [2]. The result is a population that is difficult to treat. Overuse in medicine and agriculture has [3] the process, and resistant infections now cause hundreds of thousands of deaths each year. Hospitals try to [4] the spread of resistant strains by isolating infected patients and cleaning equipment thoroughly. Researchers are also searching for new compounds and for treatments that [5] the ability of bacteria to form protective films. Yet even the most promising drug will eventually encounter resistance, so careful [6] of existing antibiotics remains essential.",
        bank: ["abundance", "multiply", "limit", "accelerated", "sensitive", "stewardship", "disrupt", "resistant", "accelerate"],
        answers: ["resistant", "multiply", "accelerated", "limit", "disrupt", "stewardship"],
      },
      {
        id: "m3-fibdd-2",
        type: "fib-drag-drop",
        text: "Each autumn, billions of birds travel thousands of kilometres between their breeding grounds and warmer regions. Many navigate by the sun during the day and by the stars at night, while others can [1] the Earth's magnetic field. Before departure they [2] large amounts of fat, which provides fuel for flights that may last several days without rest. Some species cross deserts or oceans in a single [3], guided by inherited routes refined through experience. Scientists track these journeys using light sensors, radar and satellite tags, [4] that migration routes are far more variable than previously assumed. Mismatches between the timing of migration and the availability of food can reduce [5], which is one reason long-distance migrants are especially sensitive to climate change.",
        bank: ["accumulation", "detect", "flight", "reveal", "survival", "accumulate", "detection", "revealing"],
        answers: ["detect", "accumulate", "flight", "revealing", "survival"],
      },
      {
        id: "m3-fibdd-3",
        type: "fib-drag-drop",
        text: "Vaccines protect individuals, but their population-level benefit depends on how many people are immune. When a large enough [1] of a community cannot catch or transmit an infection, the chain of transmission breaks and even unvaccinated people gain some protection. This threshold, known as herd immunity, depends on how [2] the pathogen spreads: measles, one of the most transmissible viruses known, requires roughly ninety-five percent coverage. Coverage that [3] below that level allows outbreaks to return quickly. Achieving high coverage is harder than it sounds, because access, cost and [4] about safety all affect uptake. Health authorities therefore combine free clinics, reminder systems and [5] campaigns that address specific worries. Eradication is possible only when a pathogen has no animal [6] and when immunity lasts long enough.",
        bank: ["concerns", "reservoir", "rapidly", "falls", "proportion", "targeted", "reserving", "rapid", "concerned"],
        answers: ["proportion", "rapidly", "falls", "concerns", "targeted", "reservoir"],
      },
      {
        id: "m3-fibdd-4",
        type: "fib-drag-drop",
        text: "Nutrition advice often makes headlines before the underlying science is settled. Much of the evidence comes from observational studies, in which researchers follow large groups and record what they eat. Such studies can reveal [1] between a food and a health outcome, but they cannot prove cause and effect, because people who choose certain diets may differ in income, activity or other habits. Randomised trials provide stronger evidence, yet they are expensive and often too short to detect slow-developing diseases. Scientists therefore rely on several lines of evidence and look for a [2] pattern across different populations. They also distinguish between a food's [3] content and the overall effect of a diet. Claims that a single nutrient can [4] disease should be treated cautiously, especially when the study was funded by an industry with a commercial interest in the [5].",
        bank: ["nutritional", "associate", "consistent", "prevention", "product", "associations", "prevent", "consistently"],
        answers: ["associations", "consistent", "nutritional", "prevent", "product"],
      },
      {
        id: "m3-mcqs-r-1",
        type: "mcq-single",
        text: "When a new infection appears, epidemiologists estimate how many people one case typically infects in a fully susceptible population. This number, known as the reproduction number, is rarely fixed: it falls as people become immune, change their behaviour or are isolated. Models that divide a population into susceptible, infected and recovered groups can therefore project how an outbreak might unfold, but their forecasts are only as reliable as their assumptions about contact rates and the delay between infection and symptoms. During the early stages of an outbreak, data are incomplete and change quickly, so modellers present ranges rather than single figures. Crucially, a model is not a prediction of the future; it is a tool for comparing scenarios. Used carefully, it can show which interventions would reduce cases most, even when the exact final total remains uncertain.",
        prompt: "Which statement best reflects the writer's view of epidemic models?",
        options: [
          "They can forecast the exact size of an outbreak once the reproduction number is known.",
          "They are unreliable and should play only a minor role in public health decisions.",
          "Their value lies mainly in comparing the likely effects of different interventions.",
          "Their assumptions become more accurate as an outbreak develops.",
        ],
        answer: 2,
        explanation: "The penultimate sentence states that a model 'is not a prediction of the future; it is a tool for comparing scenarios', and the last sentence says it can show which interventions would reduce cases most. Exact totals remain uncertain; the passage calls models useful when used carefully, not unreliable; and it says early data are incomplete, not that assumptions improve over time.",
      },
    ],
    listening: [
      {
        id: "m3-sst-1",
        type: "summarize-spoken-text",
        topic: "Arctic sea ice and climate feedback",
        audio: [
          {
            voice: "Daniel",
            text: "One of the most visible signs of a warming planet is the shrinking cover of sea ice in the Arctic. Unlike the ice sheet on land, sea ice forms from frozen seawater and floats on the ocean surface. Its most important function is not simply to keep the poles cold but to act as a mirror. Bright ice reflects most of the sunlight that reaches it back into space. When the ice retreats, dark open water absorbs that energy instead and warms, which in turn melts more ice. This feedback loop helps explain why the Arctic is warming several times faster than the global average. The consequences extend well beyond the region. Melting sea ice does not raise sea levels much, because it is already floating, but it alters ocean currents, weather patterns and the timing of the plankton blooms on which many marine species depend.",
          },
        ],
      },
      {
        id: "m3-sst-2",
        type: "summarize-spoken-text",
        topic: "Fever as part of the body's defence",
        audio: [
          {
            voice: "Samantha",
            text: "Many people treat a fever as a problem to be suppressed immediately, yet fever is better understood as part of the body's defence. When immune cells detect an infection, they release chemical signals that reset the temperature set-point in the brain. A moderate rise in temperature can make conditions less favourable for some bacteria and viruses, and it appears to help certain immune cells move more quickly to the site of infection. That is why a fever is a symptom rather than the illness itself. This does not mean every fever should be left alone. Very high temperatures are dangerous, particularly in infants, and fever can increase the heart's workload. The practical question is therefore not whether to treat fever at all, but when and why. If medication is used mainly to relieve discomfort, the underlying infection still has to be addressed, and in some cases reducing fever may slightly prolong the illness.",
          },
        ],
      },
      {
        id: "m3-mcqm-l-1",
        type: "mcq-multiple",
        audio: [
          {
            voice: "Daniel",
            text: "Air quality is now monitored by far more devices than most people realise. Alongside official reference stations, thousands of low-cost sensors have been installed by schools, community groups and city councils. These devices are cheap to build and can be deployed on almost any street corner, which produces a much denser picture of pollution than a handful of government sites ever could. But low-cost sensors have a weakness: their readings drift over time and are sensitive to humidity and temperature. Researchers therefore calibrate them against reference instruments and correct their data before drawing conclusions. Used carefully, the dense network is valuable for spotting hotspots and evaluating local policies such as low-emission zones. It does not, however, replace the official monitors that regulators rely on for legal compliance.",
          },
        ],
        prompt: "According to the speaker, what are the advantages and limitations of low-cost air quality sensors?",
        options: [
          "They are accurate enough to replace regulatory monitors.",
          "They provide far more detailed local coverage than official stations.",
          "They are too expensive for community groups to purchase.",
          "Their readings need correction before they can be trusted.",
          "They can help measure the effects of local traffic policies.",
        ],
        answers: [1, 3, 4],
        explanation: "The speaker says cheap sensors can be deployed almost anywhere, producing a denser picture than a handful of official sites, though readings drift and must be calibrated and corrected; they are useful for evaluating local policies such as low-emission zones. They are cheap, and the speaker explicitly says they do not replace official regulatory monitors.",
      },
      {
        id: "m3-mcqm-l-2",
        type: "mcq-multiple",
        audio: [
          {
            voice: "Samantha",
            text: "Some of the most distant galaxies we can see are visible only because of an effect predicted by Einstein's general theory of relativity. A massive object, such as a galaxy cluster, bends the space around it, and light travelling past follows that curve. The cluster therefore acts like a giant lens, magnifying and distorting the image of whatever lies behind it. This gravitational lensing is useful in two directions. It lets astronomers study galaxies that would otherwise be far too faint to detect, and it allows them to map the distribution of dark matter, because the amount of bending reveals mass that emits no light. The lenses are imperfect, of course: images are stretched into arcs or multiple copies, so interpreting them requires careful modelling.",
          },
        ],
        prompt: "What does the speaker say about gravitational lensing?",
        options: [
          "It magnifies background galaxies that would otherwise be hard to detect.",
          "It allows astronomers to observe dark matter directly.",
          "It can be used to map where dark matter is concentrated.",
          "It was discovered before Einstein proposed general relativity.",
          "The distorted images it produces are straightforward to interpret.",
        ],
        answers: [0, 2],
        explanation: "The speaker states that lensing magnifies galaxies that would otherwise be too faint to detect and that the bending reveals the distribution of dark matter. Dark matter emits no light and is mapped indirectly rather than observed directly; the effect was predicted by general relativity, and the speaker says the distorted images require careful modelling.",
      },
      {
        id: "m3-fibl-1",
        type: "fib-type-in",
        text: "A new medicine must pass through several stages of testing before regulators approve it. Early trials focus on safety and on finding a suitable [1]. Later trials compare the drug with a [2] in hundreds or thousands of patients, looking for differences in effectiveness and [3]. Participants must give informed consent, and an independent committee can stop a trial early if the evidence is already clear.",
        audio: [
          {
            voice: "Karen",
            text: "Every new medicine follows a long path before it reaches patients. The first stage, often called phase one, involves a small number of healthy volunteers and is designed mainly to establish safety and a suitable dose. If the results are encouraging, the compound moves into phase two, where it is given to patients with the condition it is meant to treat. Phase three is the largest and most expensive stage. Here, hundreds or even thousands of participants are randomly assigned to receive either the new medicine or a placebo, and researchers compare the two groups for effectiveness and for toxicity. Throughout the process, an independent ethics committee reviews the evidence, and the trial must be paused or stopped if serious problems appear. Only after all of this can a manufacturer apply for regulatory approval.",
          },
        ],
        answers: ["dose", "placebo", "toxicity"],
        explanation: "Phase one establishes safety and a suitable dose; phase three compares the medicine with a placebo and checks effectiveness and toxicity.",
      },
      {
        id: "m3-fibl-2",
        type: "fib-type-in",
        text: "Coral reefs recover slowly from severe bleaching, but restoration projects can speed the process. Scientists collect healthy coral [1] and raise them in underwater nurseries until they are large enough to transplant. Careful site selection matters, because transplanted corals survive best where water quality is good and [2] is moderate. Some projects now use heat-tolerant varieties in the hope that reefs will become more [3] to future warming.",
        audio: [
          {
            voice: "Karen",
            text: "Restoring a damaged coral reef is slow and expensive work, and success depends on understanding local conditions. One common approach begins by collecting small fragments of healthy coral, which are hung from underwater frames in nursery plots. After a year or more, when the fragments have grown into larger colonies, divers attach them to degraded reef areas. Survival rates vary enormously from site to site. Corals do best where water quality is high, where temperatures do not spike too often, and where grazing by fish keeps fast-growing algae from smothering young colonies. Some researchers are also selecting heat-tolerant genotypes, hoping to produce reefs that are more resilient to the warming expected in coming decades. Even so, restoration cannot compensate for the loss of reef on a global scale.",
          },
        ],
        answers: ["fragments", "grazing", "resilient"],
        explanation: "Nurseries raise small coral fragments; fish grazing controls algae that would smother young colonies; heat-tolerant genotypes are intended to make reefs more resilient to warming.",
      },
      {
        id: "m3-hcs-1",
        type: "highlight-correct-summary",
        audio: [
          {
            voice: "Karen",
            text: "Microplastics have been found in seawater, sea ice, fish and even human blood. The term covers particles smaller than five millimetres, from tiny beads deliberately manufactured for cosmetics to fibres shed by synthetic clothing. Most originate on land and reach the sea through rivers and sewage. Once in the ocean they do not simply disappear; sunlight and wave action break larger pieces into smaller ones, so the total number of particles tends to rise even as the mass of plastic remains stable. This matters because smaller particles are accessible to a wider range of organisms, from plankton to shellfish, and can carry chemical additives that are not found naturally in the environment. The full health consequences for people who eat seafood remain uncertain, but the evidence of widespread contamination is no longer in doubt.",
          },
        ],
        options: [
          "Microplastics come mainly from land, and while sunlight and waves fragment larger pieces into ever smaller particles, the health effects of consuming them remain uncertain.",
          "Microplastics are chiefly manufactured beads from cosmetics, and eating seafood has been proven to cause serious illness in people.",
          "As plastic breaks down in the ocean, the total mass of plastic rises sharply, exposing larger animals to chemical additives.",
          "Plastic pollution is widespread, but because the total mass of plastic remains stable, the number of particles in seawater has stopped increasing.",
        ],
        answer: 0,
        explanation: "The recording says most microplastics originate on land and enter the sea through rivers and sewage, that fragmentation raises particle numbers while mass stays stable, and that the full health consequences for seafood eaters remain uncertain. The other options misstate the sources, the mass trend, or the certainty of human harm.",
      },
      {
        "id": "m3-hcs-2",
        "type": "highlight-correct-summary",
        "audio": [
          {
            "voice": "Daniel",
            "text": "Earthquakes cannot be predicted, but their early effects can be detected within seconds. When a fault slips, it sends out two main kinds of waves. The faster primary waves compress and stretch the ground gently; the slower waves that follow shake it far more violently and cause most of the damage. A network of sensors placed near a fault can detect the first arrivals and estimate the size and location of the quake before the destructive waves reach a city. Computers then broadcast an alert through phones, trains and industrial systems, giving people a warning of perhaps ten to sixty seconds. That is enough time to slow trains, stop lifts and let surgeons pause, though not enough to evacuate buildings. Because the warning time shrinks with distance, regions near the epicentre receive almost none."
          }
        ],
        "options": [
          "Primary waves cause most earthquake damage, so sensors near a fault can predict exactly when a quake will strike.",
          "Earthquake early warning detects fast, weak waves to estimate a quake before slower, damaging waves arrive, buying seconds to protect people and infrastructure.",
          "Because warnings arrive before a fault slips, cities can evacuate whole buildings and prevent all damage from secondary waves.",
          "Warning times grow longer the closer a city is to the epicentre, allowing nearby hospitals plenty of time to prepare."
        ],
        "answer": 1,
        "explanation": "The recording explains that fast primary waves are detected first and used to estimate a quake before the slower, more damaging waves arrive, giving seconds to slow trains, stop lifts and pause surgery. It says earthquakes cannot be predicted, that warnings come after the fault slips, and that nearby regions receive almost no warning."
      },
      {
        id: "m3-mcqs-l-1",
        type: "mcq-single",
        audio: [
          {
            voice: "Samantha",
            text: "Bats are not blind, but most species rely on sound to hunt in darkness. They produce short calls and listen for the echoes that return from insects, branches and the ground. By comparing the delay and intensity of echoes from successive calls, a bat builds a detailed picture of its surroundings and can track prey moving through the air. The system is remarkably tolerant of clutter: a bat hunting near a wall can distinguish the faint echo of an insect from the much stronger reflection of the wall itself. Scientists studying bats have also found that some species adjust their calls when hunting near other bats, avoiding interference so that each individual can still hear its own echoes.",
          },
        ],
        prompt: "What does the speaker suggest about echolocation in bats?",
        options: [
          "It allows bats to see in complete darkness using light-sensitive eyes.",
          "It works best in open spaces where there are no obstacles.",
          "It is identical in every bat species and does not change with surroundings.",
          "It helps them distinguish small moving prey from larger background surfaces.",
        ],
        answer: 3,
        explanation: "The speaker says the system is tolerant of clutter and that a bat near a wall can distinguish the faint echo of an insect from the stronger reflection of the wall. Bats are not blind, the system works amid clutter, and some species adjust their calls.",
      },
      {
        id: "m3-smw",
        type: "select-missing-word",
        audio: [
          {
            voice: "Samantha",
            text: "Electricity must be produced at the exact moment it is consumed, yet wind and solar output rise and fall with the weather. Grid operators therefore need ways to move surplus power from sunny or windy afternoons into the evening, when demand peaks. Pumped hydroelectric plants have done this for decades by lifting water to a higher reservoir and releasing it later through turbines. Batteries are now being built on a much larger scale, because they can respond within seconds and can be placed close to where electricity is needed. The main obstacle is cost, though prices have fallen sharply. For a grid with a high share of renewables, the key question is how much storage is needed to cover several days of cloudy, windless weather, and the answer depends on",
          },
        ],
        options: [
          "the age of the oldest power station in the country",
          "the mix of other power sources available",
          "the number of households owning electric cars",
          "the average rainfall in the previous year",
        ],
        answer: 1,
        explanation: "The talk is about how much storage a high-renewables grid needs to cover several windless, cloudy days. That requirement depends on what other generating sources can fill the gap, not on the age of power stations, electric-car ownership or last year's rainfall.",
      },
      {
        "id": "m3-hiw-1",
        "type": "highlight-incorrect-words",
        "audio": [
          {
            "voice": "Samantha",
            "text": "Forests influence rainfall in ways that scientists are only beginning to measure. Trees draw water from the soil and release it through their leaves, creating moisture that can travel hundreds of kilometres inland. When large areas are cleared, this recycling weakens and rainfall downwind may decline. Satellite studies now suggest that tropical forests help sustain rain over farmland far from the coast, which makes their protection an agricultural as well as an environmental concern."
          }
        ],
        "words": [
          "Forests",
          "influence",
          "rainfall",
          "in",
          "ways",
          "that",
          "scientists",
          "are",
          "only",
          "beginning",
          "to",
          "measure.",
          "Trees",
          "draw",
          "water",
          "from",
          "the",
          "soil",
          "and",
          "absorb",
          "it",
          "through",
          "their",
          "leaves,",
          "creating",
          "moisture",
          "that",
          "can",
          "travel",
          "hundreds",
          "of",
          "kilometres",
          "inland.",
          "When",
          "large",
          "areas",
          "are",
          "cleared,",
          "this",
          "recycling",
          "strengthens",
          "and",
          "rainfall",
          "downwind",
          "may",
          "increase.",
          "Satellite",
          "studies",
          "now",
          "suggest",
          "that",
          "temperate",
          "forests",
          "help",
          "sustain",
          "rain",
          "over",
          "farmland",
          "far",
          "from",
          "the",
          "coast,",
          "which",
          "makes",
          "their",
          "protection",
          "an",
          "agricultural",
          "as",
          "well",
          "as",
          "an",
          "environmental",
          "concern."
        ],
        "wrong": [
          19,
          40,
          45,
          51
        ],
        "explanation": "The recording says trees release water through their leaves, that clearing weakens rainfall recycling, that downwind rainfall may decline, and that tropical forests sustain rain over distant farmland. 'Absorb', 'strengthens', 'increase' and 'temperate' reverse or distort those claims."
      },
      {
        "id": "m3-hiw-2",
        "type": "highlight-incorrect-words",
        "audio": [
          {
            "voice": "Samantha",
            "text": "Honeybees and wild bees pollinate a large share of the crops that supply human food, including apples, almonds and many vegetables. Yet bee populations face several pressures at once: loss of wildflowers, exposure to certain pesticides, parasites and increasingly hot weather. Farmers can help by leaving strips of flowering plants along field edges and by reducing unnecessary spraying. Scientists caution that managed honeybee hives cannot simply replace wild pollinators, because wild species fly at different times of day and visit flowers that honeybees ignore."
          }
        ],
        "words": [
          "Honeybees",
          "and",
          "wild",
          "bees",
          "pollinate",
          "a",
          "small",
          "share",
          "of",
          "the",
          "crops",
          "that",
          "supply",
          "human",
          "food,",
          "including",
          "apples,",
          "almonds",
          "and",
          "many",
          "vegetables.",
          "Yet",
          "bee",
          "populations",
          "face",
          "several",
          "pressures",
          "at",
          "once:",
          "loss",
          "of",
          "wildflowers,",
          "exposure",
          "to",
          "certain",
          "pesticides,",
          "parasites",
          "and",
          "increasingly",
          "hot",
          "weather.",
          "Farmers",
          "can",
          "help",
          "by",
          "leaving",
          "strips",
          "of",
          "flowering",
          "plants",
          "along",
          "field",
          "edges",
          "and",
          "by",
          "increasing",
          "unnecessary",
          "spraying.",
          "Scientists",
          "caution",
          "that",
          "managed",
          "honeybee",
          "hives",
          "can",
          "simply",
          "replace",
          "wild",
          "pollinators,",
          "because",
          "wild",
          "species",
          "fly",
          "at",
          "different",
          "times",
          "of",
          "day",
          "and",
          "visit",
          "flowers",
          "that",
          "honeybees",
          "prefer."
        ],
        "wrong": [
          6,
          55,
          64,
          83
        ],
        "explanation": "The recording says bees pollinate a large share of crops, that farmers can help by reducing unnecessary spraying, that managed hives cannot simply replace wild pollinators, and that some wild bees visit flowers honeybees ignore. 'Small', 'increasing', 'can' and 'prefer' reverse or distort those claims."
      },
      {
        id: "m3-wfd-1",
        type: "write-from-dictation",
        text: "Antibiotics do not cure infections caused by viruses.",
        audio: [{ voice: "Samantha", text: "Antibiotics do not cure infections caused by viruses." }],
      },
      {
        id: "m3-wfd-2",
        type: "write-from-dictation",
        text: "Regular exercise can improve both mood and cardiovascular health.",
        audio: [{ voice: "Daniel", text: "Regular exercise can improve both mood and cardiovascular health." }],
      },
      {
        id: "m3-wfd-3",
        type: "write-from-dictation",
        text: "The force of gravity pulls all objects towards the Earth's centre.",
        audio: [{ voice: "Karen", text: "The force of gravity pulls all objects towards the Earth's centre." }],
      },
      {
        id: "m3-wfd-4",
        type: "write-from-dictation",
        text: "Careful record keeping is essential in every laboratory experiment.",
        audio: [{ voice: "Samantha", text: "Careful record keeping is essential in every laboratory experiment." }],
      },
      {
        id: "m3-wfd-5",
        type: "write-from-dictation",
        text: "Researchers analysed the soil samples for traces of heavy metals.",
        audio: [{ voice: "Daniel", text: "Researchers analysed the soil samples for traces of heavy metals." }],
      },
      {
        id: "m3-wfd-6",
        type: "write-from-dictation",
        text: "Sleep deprivation affects memory, immune function and appetite regulation.",
        audio: [{ voice: "Daniel", text: "Sleep deprivation affects memory, immune function and appetite regulation." }],
      },
    ],
  },
};

export default set3;
