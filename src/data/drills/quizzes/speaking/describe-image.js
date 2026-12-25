const questions = [
  {
    q: "What share of the Speaking score does Describe Image carry?",
    options: [
      "9%",
      "13%",
      "19%",
      "31%"
    ],
    answer: 3,
    explain: "Describe Image is the single largest Speaking task at 31% of the Speaking score. It deserves the most practice time."
  },
  {
    q: "How long do you have to prepare and respond in Describe Image?",
    options: [
      "25 s prep; 40 s response",
      "10 s prep; 30 s response",
      "30 s prep; 40 s response",
      "40 s prep; 60 s response"
    ],
    answer: 0,
    explain: "You get 25 seconds to prepare and 40 seconds to respond. In prep, note the image type, title, headline numbers and one comparison."
  },
  {
    q: "Which opening is most likely to protect your Content score?",
    options: [
      "A memorised template about economic trends",
      "The bar chart compares average commute times across four cities",
      "This picture is very interesting and has many numbers",
      "As can be seen from the given image, there are various interesting things"
    ],
    answer: 1,
    explain: "Name the image type, subject, units and timeframe specifically. Generic templates and memorised material can score Content 0."
  },
  {
    q: "Your Describe Image response is fluent but is a memorised generic template with no image-specific content. What happens?",
    options: [
      "Content scores 0 and no other trait is scored",
      "It earns full Pronunciation and Fluency points",
      "Content scores 3 but delivery is capped",
      "It is sent for human review and credited"
    ],
    answer: 0,
    explain: "Content is a gatekeeper. Memorised or irrelevant responses score Content 0, and Pronunciation and Oral Fluency are not scored either."
  },
  {
    q: "For a process diagram, which approach best covers the Content rubric?",
    options: [
      "List every label in alphabetical order",
      "Describe the input, key stages and outcome",
      "Give your opinion on whether the process is useful",
      "Spend 20 seconds naming the diagram’s colours, shapes and arrows"
    ],
    answer: 1,
    explain: "For processes, cover the overall purpose, the key stages in sequence and the outcome. Cover main features rather than reading every label."
  },
  {
    q: "Which traits are used to score Describe Image?",
    options: [
      "Content, Oral Fluency and Pronunciation",
      "Content, Grammar and Vocabulary, with no delivery traits",
      "Content and Listening only",
      "Fluency, Pronunciation and Spelling"
    ],
    answer: 0,
    explain: "Describe Image is scored on Content, Oral Fluency and Pronunciation only; grammar and vocabulary are not separate scoring traits in Speaking."
  },
  {
    q: "Which Describe Image task requirement is correct?",
    options: [
      "You must give your personal opinion of whether the image is convincing",
      "You describe the image in English within 40 seconds",
      "You must write a summary before speaking",
      "You listen to a recording before describing the image"
    ],
    answer: 1,
    explain: "The image is displayed on screen and you speak your description in English during the 40-second response window; there is no accompanying audio."
  },
  {
    q: "What is the maximum Content score for Describe Image?",
    options: [
      "3",
      "4",
      "5",
      "6"
    ],
    answer: 2,
    explain: "The Describe Image Content rubric runs from 0 to 5, with top marks for covering all the key information and relevant implications accurately."
  },
  {
    q: "How long is the Describe Image response window?",
    options: [
      "20 seconds",
      "30 seconds",
      "40 seconds",
      "60 seconds"
    ],
    answer: 2,
    explain: "After 25 seconds of preparation you have 40 seconds to describe the image; the recording stops when the response timer ends."
  },
  {
    q: "What happens if your Describe Image answer is off-topic and unrelated to the image?",
    options: [
      "Pronunciation scores 5 because fluency is intact",
      "Content scores 1 but delivery is still scored",
      "Content scores 0 and delivery traits are not scored",
      "It is sent for human review and credited with partial marks"
    ],
    answer: 2,
    explain: "Irrelevant or memorised responses receive Content 0, and in that case Pronunciation and Oral Fluency are not scored either."
  },
  {
    q: "Which item is LEAST useful to include in your Describe Image response?",
    options: [
      "Your opinion on whether the data is convincing",
      "The highest and lowest values",
      "The image type and title",
      "A comparison between two categories or time periods"
    ],
    answer: 0,
    explain: "Marks come from accurate description of the image, not personal opinions; spending response time on opinion reduces the content you can cover."
  },
  {
    q: "How should you use the 25 seconds of preparation time?",
    options: [
      "Write a complete word-for-word script that you can read aloud",
      "Note the type, title, key figures and one comparison",
      "Wait calmly without looking at the image",
      "Write down every number in the image"
    ],
    answer: 1,
    explain: "Preparation should produce a short list of keywords and key figures that guide a flexible structure, not a script that you read aloud."
  },
  {
    q: "Which structure best matches what the Content rubric rewards?",
    options: [
      "Type and title, key features, comparisons and a summary",
      "Personal reaction, a recommendation and then a full description",
      "A list of every label in the order shown",
      "Apology, description of colours, then thanks"
    ],
    answer: 0,
    explain: "High Content scores come from accurate coverage of main features, comparisons and the overall message, so structure the answer around those elements."
  },
  {
    q: "What is the main problem with reading a prepared script word-for-word during Describe Image?",
    options: [
      "Scripts are strictly forbidden by the official test rules",
      "It makes Pronunciation impossible to score",
      "It automatically limits Content to 1",
      "It sounds unnatural and wastes preparation time"
    ],
    answer: 3,
    explain: "You only have 25 seconds to prepare, so writing a script is unrealistic; reading aloud also produces flat, unnatural delivery that lowers Oral Fluency."
  },
  {
    q: "When describing a line graph, which set of features should you prioritise?",
    options: [
      "Overall trends, endpoints and peak or trough values",
      "The colour of each line",
      "Every single data point plotted on every line in the graph",
      "The order of the legend entries"
    ],
    answer: 0,
    explain: "Line graphs are scored well when you describe the main directions of change, endpoints and notable highs or lows rather than listing every plotted point."
  },
  {
    q: "For a bar chart comparing several categories, what is the strongest content move?",
    options: [
      "Describe the chart’s border and font",
      "Read every bar value from left to right",
      "Name the highest and lowest categories and compare them",
      "Guess which category is most important in real life and explain why"
    ],
    answer: 2,
    explain: "Naming extremes and pointing out meaningful differences shows you have understood the main information, which the Content rubric rewards."
  },
  {
    q: "For a pie chart, which details should a strong response include?",
    options: [
      "Every slice’s exact percentage, read in order from largest to smallest",
      "The largest and smallest shares and the overall picture",
      "The radius and colours of the pie",
      "Only the title of the chart"
    ],
    answer: 1,
    explain: "A strong pie-chart answer highlights dominant and minor shares and the overall picture; reading every percentage wastes time without adding much value."
  },
  {
    q: "What is the best approach for a table with many rows?",
    options: [
      "Read every cell carefully from left to right and top to bottom",
      "Ignore the column headings",
      "Describe the table’s grid lines and shading",
      "Highlight the highest and lowest entries and one difference"
    ],
    answer: 3,
    explain: "Tables reward selective coverage: point out extremes, a striking comparison and the units, rather than mechanically reading each cell."
  },
  {
    q: "For a process diagram with no numerical data, what should you focus on?",
    options: [
      "The purpose, main stages in order, and the outcome",
      "Inventing plausible data to sound specific",
      "The shape and colour of the arrows only",
      "Giving your opinion on whether the process is efficient"
    ],
    answer: 0,
    explain: "Non-numeric diagrams are scored on how well you explain the process: its purpose, the sequence of key stages and the final result."
  },
  {
    q: "How should you handle a map or picture in Describe Image?",
    options: [
      "State that maps are not scored",
      "Give historical facts about the place from your own memory",
      "Describe the main visible features and their locations",
      "Only read the title and stop"
    ],
    answer: 2,
    explain: "Maps and pictures have no required numerical data, so cover the prominent features, their locations or actions, and the overall impression accurately."
  },
  {
    q: "Which is the best way to mention a number you can only read approximately?",
    options: [
      "Ignore all numbers completely to avoid any factual errors",
      "Invent an exact decimal value",
      "Say ‘approximately’ or ‘just over’ before the figure",
      "Spell the number digit by digit"
    ],
    answer: 2,
    explain: "Hedging with words such as 'approximately' or 'just over' is accurate and natural; inventing false precision or omitting all figures weakens content."
  },
  {
    q: "Why should you check the axes and units before you start speaking?",
    options: [
      "Units are not scored, but reading them makes you sound prepared",
      "The axes determine the preparation time",
      "The wrong unit or scale makes your figures inaccurate",
      "The chart type can only be identified from the axes"
    ],
    answer: 2,
    explain: "Content depends on accurate interpretation, so checking what the numbers measure and their scale prevents you from misstating values or trends."
  },
  {
    q: "In the Describe Image Content rubric, what distinguishes a top-band response?",
    options: [
      "It describes every colour, shape and label in fine detail",
      "It accurately covers key information and implications",
      "It uses the longest possible sentences",
      "It repeats the title several times"
    ],
    answer: 1,
    explain: "The highest Content band rewards accurate coverage of the main information and its implications, delivered within the response time."
  },
  {
    q: "Your response is fluent and confident, but the image turns out to be a table and you describe it as a line graph. What is the main effect?",
    options: [
      "Pronunciation drops immediately to zero for the whole response",
      "The recording is automatically deleted",
      "The factual mismatch weakens Content accuracy",
      "Oral Fluency is capped at 1"
    ],
    answer: 2,
    explain: "Naming the wrong image type misrepresents the visual, which counts against Content accuracy even if the delivery is smooth."
  },
  {
    q: "Why should you avoid giving reasons for the trends that are not shown in the image?",
    options: [
      "Speculation uses time and may not match the image",
      "Only opinion words are penalised, so causes are safe to add",
      "The rubric requires exactly one cause per chart",
      "Reasons must be given in your first language"
    ],
    answer: 0,
    explain: "Scoring is based on accurate description of what is presented; invented causes spend your 40 seconds on unsupported claims and reduce useful coverage."
  },
  {
    q: "What should you do if you realise you just said the wrong figure mid-response?",
    options: [
      "Stop the recording and start again",
      "Correct it loudly several times so the examiner notices",
      "Apologise and end the response",
      "Continue smoothly with the remaining key features"
    ],
    answer: 3,
    explain: "A brief slip is better ignored than turned into a long self-correction, which damages Oral Fluency and cuts the time left for content."
  },
  {
    q: "Which delivery pattern best supports a high Oral Fluency score?",
    options: [
      "Short phrases separated by frequent ‘um’, ‘er’ and long pauses",
      "A steady pace with clear linking words and natural pauses",
      "Speaking as fast as possible for 40 seconds",
      "Reading each word with equal stress"
    ],
    answer: 1,
    explain: "Oral Fluency rewards smooth, connected speech at a natural pace with sensible phrasing; fillers, long pauses and rushed, flat delivery reduce the score."
  },
  {
    q: "What does the Pronunciation score in Describe Image assess?",
    options: [
      "Whether you speak with a British or an American accent",
      "The volume of your voice only",
      "Clarity of sounds, word stress and intonation",
      "How many technical terms you know"
    ],
    answer: 2,
    explain: "Pronunciation is about intelligibility: clear sounds, appropriate word stress and natural intonation. Accent alone is not penalised."
  },
  {
    q: "How long should a strong Describe Image response last?",
    options: [
      "About 10 seconds",
      "About 20 seconds",
      "Until the examiner interrupts you",
      "Most of the 40-second limit"
    ],
    answer: 3,
    explain: "Using most of the 40 seconds gives you time to cover the main features and a summary, while still finishing cleanly before the timer cuts you off."
  },
  {
    q: "You still have 15 seconds left after covering the main points. What is the best use of that time?",
    options: [
      "Repeat the title and wait",
      "State that you have finished and stop",
      "Add another key feature or summarise the pattern",
      "Give your personal opinion about the topic shown in the image"
    ],
    answer: 2,
    explain: "Extra relevant, accurate description can strengthen Content coverage; repeating yourself or adding opinions adds no value, and stopping early wastes available marks."
  },
  {
    q: "Why is it risky to start with a long, generic phrase like 'This is a very interesting picture'?",
    options: [
      "It is grammatically incorrect",
      "It wastes response time without adding specific content",
      "It reduces your Pronunciation score to zero immediately",
      "It forces the answer into the wrong image type"
    ],
    answer: 1,
    explain: "Generic filler delays meaningful description; the 40 seconds are best spent naming the image, its subject and its key features."
  },
  {
    q: "Which words help make comparisons in a Describe Image answer sound precise?",
    options: [
      "‘Good’ and ‘bad’ for judging the data",
      "‘Very’ and ‘really’ to emphasise the key numbers",
      "‘Maybe’ and ‘perhaps’ when guessing figures",
      "Links like ‘whereas’ and ‘in contrast’"
    ],
    answer: 3,
    explain: "Comparative connectors such as 'whereas' and 'in contrast' make relationships between figures explicit, helping Content and giving the speech a coherent flow."
  },
  {
    q: "A line graph has one line that rises overall but dips in one month. Which detail should you include?",
    options: [
      "The overall rise and the notable dip",
      "Only the final value at the end of the line",
      "Only the dip and ignore the trend",
      "The colour of the line"
    ],
    answer: 0,
    explain: "A strong description gives the overall trend and highlights notable exceptions such as a brief dip, showing you have read the graph accurately."
  },
  {
    q: "What happens to your response when the 40-second response timer reaches zero?",
    options: [
      "You may keep speaking for another 10 seconds",
      "The recording stops automatically at the limit",
      "The response is erased completely if it is unfinished",
      "The preparation timer restarts"
    ],
    answer: 1,
    explain: "The recording ends automatically at 40 seconds, so anything you plan to say should be delivered within that window."
  },
  {
    q: "Why is using a flexible framework better than a completely memorised template?",
    options: [
      "Frameworks are exempt from scoring",
      "Framework answers do not need to mention the title",
      "Memorised templates are relaxed and guarantee full Content marks in every case",
      "A framework organises real content; a memorised template can score 0"
    ],
    answer: 3,
    explain: "A framework gives structure, but the words must respond to the actual image; memorised generic responses are treated as irrelevant and earn Content 0."
  },
  {
    q: "For a chart with two series on the bars, what should a complete answer include?",
    options: [
      "Only the taller series, because it is the easier one to read",
      "A comparison of both series, not just one",
      "The total number of bars only",
      "The colour of the two series"
    ],
    answer: 1,
    explain: "When two series are shown, comparing how they differ across categories shows fuller coverage of the main information and supports a higher Content score."
  },
  {
    q: "Which of these is a good concluding sentence for a Describe Image response?",
    options: [
      "Thank you for listening to my description of this chart",
      "Overall, the two cities followed opposite trends after 2020.",
      "I think this chart is valid and convincing because I like statistics",
      "That is the end of my description, so please give me a high score for it"
    ],
    answer: 1,
    explain: "A concise conclusion that states the overall pattern summarises the image's main message and uses the final seconds productively."
  },
  {
    q: "Why should you glance at the image while speaking rather than only at your notes?",
    options: [
      "The examiner checks whether you look at the image often",
      "Looking at notes is against test rules",
      "It helps you keep track of features and details",
      "It prevents the preparation timer from running"
    ],
    answer: 2,
    explain: "Your notes are only prompts; checking the image keeps your details accurate and helps you move to another feature if you lose your place."
  },
  {
    q: "Which approach is best if you blank out halfway through your description?",
    options: [
      "Stop speaking and wait for the task to end",
      "Describe the image’s colours in detail",
      "Start the whole description again from the title and continue",
      "Use a linking phrase and move to another key feature"
    ],
    answer: 3,
    explain: "Keeping the flow with a transition to another feature protects Oral Fluency and Content; silence or restarting from the beginning causes greater penalties."
  },
  {
    q: "Which element should you mention early in your response?",
    options: [
      "Every data point in reverse order",
      "Your final apology for any mistakes you made while speaking",
      "The date you took the test",
      "The units and what the chart measures"
    ],
    answer: 3,
    explain: "Naming the title, chart type and units early establishes the context and satisfies listeners quickly, leaving time for key features and comparisons."
  },
  {
    q: "What is the best response if an image contains a category label you cannot pronounce confidently?",
    options: [
      "Use an accurate short phrase such as ‘the smallest category’",
      "Spell the label out letter by letter for at least five seconds",
      "Skip the chart and describe another one",
      "Say the label in your first language"
    ],
    answer: 0,
    explain: "Referring to a category by its position or meaning keeps the description accurate and fluent; struggling over a difficult name wastes time and hurts delivery."
  },
  {
    q: "Why is saying 'the number increased' without naming the category and period vague?",
    options: [
      "It is too vague because it lacks any specific data or category",
      "It uses too many technical words",
      "Numbers are not scored in Describe Image",
      "The rubric rewards naming the category, period and size"
    ],
    answer: 3,
    explain: "Specific references to which category, over what period and by how much give the listener the main information the Content rubric rewards."
  },
  {
    q: "In a table with units at the top of each column, what common trap should you avoid?",
    options: [
      "Reading a value without stating or respecting its unit",
      "Mentioning the column headings",
      "Highlighting the highest row and comparing it with others",
      "Using ‘approximately’ for rounded figures in the table"
    ],
    answer: 0,
    explain: "Ignoring units or mixing them up misstates the data; matching each figure to the correct column unit keeps Content accurate."
  },
  {
    q: "Which describes the official image types that may appear in Describe Image?",
    options: [
      "Only bar charts and pie charts with clearly labelled axes",
      "Charts, tables, process diagrams, maps and pictures",
      "Only written passages with no visuals",
      "Only photographs of people"
    ],
    answer: 1,
    explain: "Describe Image can show bar charts, line graphs, pie charts, tables, process or cycle diagrams, maps or pictures, so practise each visual type."
  },
  {
    q: "What is the effect of a long silence during your Describe Image response?",
    options: [
      "It raises Pronunciation because calm pauses sound confident",
      "It allows the image to be shown again",
      "It gives you extra preparation time",
      "It wastes response time and lowers Oral Fluency"
    ],
    answer: 3,
    explain: "Long pauses reduce Oral Fluency, and every second of silence is a second you could use describing key features within the 40-second limit."
  },
  {
    q: "How should you name the chart type in your opening?",
    options: [
      "Always call every image a ‘picture’",
      "Use a precise term such as ‘bar chart’ or ‘line graph’",
      "Use two or three different type names in case one is right",
      "Avoid naming the type because it is never scored"
    ],
    answer: 1,
    explain: "Correctly identifying the visual type and subject shows accurate understanding and sets up an organised description; names should match the image shown."
  },
  {
    q: "Why should your response avoid a phrase like 'as can be seen, there are many things in this image'?",
    options: [
      "It is empty filler that names nothing specific",
      "It is impolite",
      "It is too long for Pronunciation to score accurately",
      "It repeats the title word-for-word"
    ],
    answer: 0,
    explain: "Empty phrases give no information about the image and burn response time; concrete references to the title, figures and patterns earn Content credit."
  },
  {
    q: "On a bar chart with six categories, which categories should you usually mention?",
    options: [
      "All six with every value",
      "The categories you personally find most interesting or surprising",
      "Only the first and last bars",
      "The highest, lowest and any clear outlier"
    ],
    answer: 3,
    explain: "The Content rubric rewards coverage of main information, so highlighting extremes and notable differences is more effective than reading every bar mechanically."
  },
  {
    q: "Which statement about the role of grammar in Describe Image is correct?",
    options: [
      "Grammar is a separate score reported alongside Content and Fluency",
      "Grammar errors automatically give Content 0",
      "Grammar is not separately scored, but clear sentences help content",
      "Only perfect grammar earns Pronunciation marks"
    ],
    answer: 2,
    explain: "The three scored traits are Content, Oral Fluency and Pronunciation; grammar is not a separate trait, though coherent sentences help convey information clearly."
  },
  {
    q: "You have 25 seconds to prepare and the image has a long title. What is the best time plan?",
    options: [
      "Note the type, a short title and two or three key features",
      "Spend the whole preparation memorising the title",
      "Start speaking during the preparation time",
      "Write a detailed essay plan with five complete topic sentences"
    ],
    answer: 0,
    explain: "Preparation is brief, so capture a few prompts quickly: the chart type, the topic, and the two or three most important features you plan to cover."
  }
];

export default questions;
