const questions = [
  {
    "q": "How is Reorder Paragraph scored?",
    "options": [
      "All-or-nothing for a fully correct order",
      "1 point for each correctly ordered adjacent pair",
      "1 point for each paragraph in its correct position",
      "2 points if the topic sentence is first"
    ],
    "answer": 1,
    "explain": "Each correctly ordered adjacent pair earns 1 point, so even an imperfect order can score. Look for confirmed pairs rather than guessing the whole sequence."
  },
  {
    "q": "Which paragraph is most likely to be the topic sentence?",
    "options": [
      "For example, several cities have recently extended their cycle lanes",
      "These changes have reduced congestion in the city centre",
      "Because of this shift, commuting patterns have altered",
      "Public transport investment is reshaping how cities manage growth"
    ],
    "answer": 3,
    "explain": "A topic sentence is broad, self-contained and introduces the subject without backward references. 'For example' and 'these changes' depend on prior text."
  },
  {
    "q": "What signals that one paragraph must follow another?",
    "options": [
      "The second begins 'This decline…' referring to a fall in the first",
      "Both paragraphs contain numbers and statistics from the same period of time",
      "The second is longer than the first",
      "Both paragraphs mention a different city"
    ],
    "answer": 0,
    "explain": "Cohesion chains decide the order: pronouns and reference phrases such as 'this decline', 'these changes' and 'such policies' must follow the idea they point back to."
  },
  {
    "q": "You have two minutes left for two Reorder items worth 9% of Reading. What is the best approach?",
    "options": [
      "Spend all remaining time on the first item to perfect every pair",
      "Leave both blank and move on to FIB",
      "Lock the opener and confident pairs on both items, then submit",
      "Arrange paragraphs by length"
    ],
    "answer": 2,
    "explain": "9% of Reading does not justify sacrificing FIB or SWT time. Find the opener and the strongest adjacent pairs on each item, then lock in partial credit."
  },
  {
    "q": "Which pair is clearly in the correct order?",
    "options": [
      "A: This decline was largest in heavy-industry regions. B: Emissions fell sharply after the tax.",
      "A: Emissions fell sharply after the tax. B: This decline was largest in heavy-industry regions.",
      "A: Emissions fell sharply after the tax. B: For example, the region's coastline is long.",
      "A: In contrast, the tax was popular. B: Emissions fell sharply after the tax."
    ],
    "answer": 1,
    "explain": "'This decline' in B points directly back to 'Emissions fell sharply' in A. The reference phrase must come after the claim it refers to."
  },
  {
    "q": "In a Reorder Paragraph item with five paragraphs, what is the maximum score?",
    "options": [
      "5 points",
      "4 points",
      "3 points",
      "6 points"
    ],
    "answer": 1,
    "explain": "With five paragraphs there are four adjacent pairs, so a fully correct order earns 4 points."
  },
  {
    "q": "A Reorder Paragraph item has four paragraphs. How many points can a fully correct order earn?",
    "options": [
      "4 points",
      "2 points",
      "3 points",
      "1 point"
    ],
    "answer": 2,
    "explain": "A four-paragraph item has three adjacent pairs; each correctly ordered pair earns 1 point, for a maximum of 3."
  },
  {
    "q": "You place the first three paragraphs in the correct order but reverse the last two in a five-paragraph item. How many points do you earn?",
    "options": [
      "2 points",
      "1 point",
      "3 points",
      "4 points"
    ],
    "answer": 0,
    "explain": "Pairs 1–2 and 2–3 are correct, while the reversed final two pairs earn nothing, giving 2 points."
  },
  {
    "q": "Two candidates produce the same three correct adjacent pairs in a five-paragraph Reorder item, but one also gets a fourth pair right. How many more points does the second candidate earn?",
    "options": [
      "3 more points",
      "0 more points",
      "2 more points",
      "1 more point"
    ],
    "answer": 3,
    "explain": "Each correct adjacent pair is worth exactly 1 point, so one extra correct pair adds 1 point."
  },
  {
    "q": "Which statement about negative marking in Reorder Paragraph is correct?",
    "options": [
      "Each wrong pair subtracts one point",
      "Wrong pairs cancel correct pairs",
      "There is no negative marking for incorrect pairs",
      "You lose a point only if the first paragraph is wrong"
    ],
    "answer": 2,
    "explain": "Reorder Paragraph awards points for correct adjacent pairs without deducting points for incorrect ones, so always submit an order."
  },
  {
    "q": "Why should you never leave a Reorder Paragraph item blank?",
    "options": [
      "Blank answers cost double points and cannot be recovered later in the test",
      "A correct adjacent pair earns credit, with no penalty for wrong pairs",
      "The test will not let you move to the next item",
      "Blank answers are scored as one point"
    ],
    "answer": 1,
    "explain": "Scoring is based on correct adjacent pairs, and wrong pairs carry no penalty, so an attempted order can still earn points."
  },
  {
    "q": "Which paragraph is the best candidate for the opening of a Reorder item?",
    "options": [
      "A broad statement introducing the topic with no backward references",
      "A paragraph beginning 'These results therefore confirm...'",
      "A paragraph starting 'For example, the second method...'",
      "A paragraph that opens with 'However, the opposite view has strong support...'"
    ],
    "answer": 0,
    "explain": "An opener introduces the topic without depending on earlier text; backward references or examples need a preceding paragraph."
  },
  {
    "q": "Which opening would most strongly signal that a paragraph is NOT first?",
    "options": [
      "A general definition of the topic",
      "A broad claim about a current trend",
      "A historical overview of the topic that contains no pronouns at all",
      "A sentence beginning 'This pattern, however, soon reversed'"
    ],
    "answer": 3,
    "explain": "'This pattern' points back to something already described, so the paragraph depends on earlier text."
  },
  {
    "q": "A paragraph starts 'Such policies have proved controversial.' Why is it unlikely to be the first paragraph?",
    "options": [
      "It is too short to be an opener because it contains only one short sentence",
      "It contains the word 'controversial'",
      "The phrase 'Such policies' points to policies introduced earlier",
      "The present perfect tense cannot start a paragraph"
    ],
    "answer": 2,
    "explain": "Demonstrative 'such' plus a noun points to a previous description, so the paragraph needs an earlier antecedent."
  },
  {
    "q": "Which sentence best shows a backward reference that pins a paragraph after another?",
    "options": [
      "Cities across the region face rising housing costs.",
      "The report identifies causes of this shortage.",
      "Planners disagree about how to measure demand.",
      "Some residents have moved to smaller towns."
    ],
    "answer": 1,
    "explain": "'This shortage' requires a previously mentioned shortage, so the sentence must follow a paragraph that introduces it."
  },
  {
    "q": "A paragraph contains 'They were later extended to rural areas.' What must an earlier paragraph provide?",
    "options": [
      "A plural noun phrase that 'They' refers to",
      "A date or year that appears in the same sentence as the pronoun",
      "A direct quotation from an official",
      "A contrasting linker such as 'however'"
    ],
    "answer": 0,
    "explain": "The pronoun 'They' needs a clear plural antecedent in the preceding text, which fixes the earlier paragraph's content."
  },
  {
    "q": "Which pair is in the correct order?",
    "options": [
      "A: The charge reduced traffic but angered some drivers. B: The city introduced a congestion charge in 2019.",
      "A: The charge reduced traffic but angered some drivers. B: A different city planted trees along its river.",
      "A: The city introduced a congestion charge in 2019. B: A different city planted trees along its river.",
      "A: The city introduced a congestion charge in 2019. B: The charge reduced traffic but angered some drivers."
    ],
    "answer": 3,
    "explain": "'The charge' in B refers to 'a congestion charge' introduced in A, so A must come before B."
  },
  {
    "q": "Which pair is clearly ordered correctly?",
    "options": [
      "A: This battery can be recharged in ten minutes. B: The device uses a newly designed battery.",
      "A: This battery can be recharged in ten minutes. B: Meanwhile, a local school opened a library.",
      "A: The device uses a newly designed battery. B: This battery can be recharged in ten minutes.",
      "A: The device uses a newly designed battery. B: Meanwhile, a local school opened a library."
    ],
    "answer": 2,
    "explain": "'This battery' in B refers directly to 'a newly designed battery' in A, so A must precede B."
  },
  {
    "q": "A paragraph begins 'For instance, several coastal towns have built sea walls.' Where should it appear?",
    "options": [
      "Before any claim about coastal risks has been introduced anywhere in the passage",
      "Immediately after a paragraph about communities adapting to rising seas",
      "As the concluding paragraph after all evidence",
      "Anywhere because 'For instance' is optional"
    ],
    "answer": 1,
    "explain": "An example must follow the general claim it illustrates; it needs that claim as its antecedent."
  },
  {
    "q": "A paragraph begins 'As a result, urban rents began to rise.' Which paragraph should precede it?",
    "options": [
      "A paragraph explaining that housing supply had fallen sharply",
      "A paragraph listing types of public transport",
      "A paragraph concluding with a future prediction",
      "A paragraph defining the term 'urbanisation' and tracing its history"
    ],
    "answer": 0,
    "explain": "'As a result' introduces a consequence, so the preceding paragraph must state the cause, here a fall in housing supply."
  },
  {
    "q": "A paragraph begins 'By contrast, northern regions experienced mild winters.' What should the previous paragraph describe?",
    "options": [
      "A policy that reduced emissions",
      "A method for measuring temperature",
      "A conclusion about future housing",
      "Severe winters in southern regions"
    ],
    "answer": 3,
    "explain": "A contrast linker signals an opposite case, so the earlier paragraph must describe the contrasting weather pattern."
  },
  {
    "q": "A paragraph starts 'However, the reform also had unintended costs.' What must the preceding paragraph do?",
    "options": [
      "Provide a definition of reform",
      "Introduce a completely unrelated topic with no connection to the reform",
      "Present a benefit or positive result of the reform",
      "List all the costs of the reform"
    ],
    "answer": 2,
    "explain": "'However' contrasts with what came before, so the previous paragraph should present the benefit that the costs qualify."
  },
  {
    "q": "A paragraph begins 'Subsequently, the policy was extended nationwide.' What is the strongest clue to its placement?",
    "options": [
      "The word 'policy' is repeated from the previous paragraph",
      "It describes an event that happens after an earlier stage",
      "It is the longest paragraph in the item",
      "It contains no proper nouns"
    ],
    "answer": 1,
    "explain": "'Subsequently' marks a later stage in a sequence, so it must follow the paragraph describing the earlier stage."
  },
  {
    "q": "Two paragraphs both mention 'the committee'. Which clue best decides their order?",
    "options": [
      "The paragraph introducing the committee with its full name comes first",
      "The longer paragraph always comes first in a well-written academic passage",
      "The paragraph with more numbers comes first",
      "The paragraph containing 'also' comes first"
    ],
    "answer": 0,
    "explain": "Introduce an entity before referring back to it with a definite phrase; the introductory mention must precede later reminders."
  },
  {
    "q": "Why can relying only on repeated keywords be dangerous in Reorder Paragraph?",
    "options": [
      "Keywords are never repeated in well-written items",
      "Keywords always indicate the paragraph is first",
      "The software ignores paragraphs without keywords",
      "Repetition shows topic, not direction; logic does"
    ],
    "answer": 3,
    "explain": "Shared topic words can appear in several paragraphs; cohesion and reference direction determine the order."
  },
  {
    "q": "Which paragraph is most likely the final paragraph?",
    "options": [
      "One introducing the central problem of the passage for the first time",
      "One beginning 'For example, a recent trial showed...'",
      "One defining the key term used throughout the passage",
      "One beginning 'Ultimately, these measures are unlikely to succeed...'"
    ],
    "answer": 3,
    "explain": "A concluding paragraph often evaluates or looks ahead, and 'Ultimately' signals a closing judgement rather than an opener."
  },
  {
    "q": "A paragraph says 'This shift began in the 1990s.' Which earlier paragraph fits best?",
    "options": [
      "One describing the growth of remote work and the resulting shift in commuting",
      "One describing how to cook a traditional dish",
      "One listing names of local festivals",
      "One summarising a completely different study of ocean currents"
    ],
    "answer": 0,
    "explain": "'This shift' needs a prior description of the change it names, so it must follow the paragraph about changes in commuting."
  },
  {
    "q": "A paragraph starts 'The second factor is the cost of land.' What should appear before it?",
    "options": [
      "A paragraph listing all factors at once",
      "A paragraph about the second factor",
      "A paragraph discussing the first factor",
      "A paragraph with no relation to costs or land"
    ],
    "answer": 2,
    "explain": "Ordinal phrases such as 'the second factor' rely on a first factor having been introduced earlier."
  },
  {
    "q": "A passage describes a four-stage process. Which paragraph is likely first?",
    "options": [
      "One describing the final inspection stage",
      "One introducing the process and describing its first stage",
      "One describing the third stage",
      "One summarising the process's outcomes"
    ],
    "answer": 1,
    "explain": "A process description usually opens by naming the process and its first step before moving through later stages."
  },
  {
    "q": "Which transition word pair signals addition rather than contrast?",
    "options": [
      "However / nevertheless",
      "Because / since",
      "Furthermore / in addition",
      "For example / for instance"
    ],
    "answer": 2,
    "explain": "'Furthermore' and 'in addition' add a related point; 'however' and 'nevertheless' mark contrast."
  },
  {
    "q": "Which linker typically connects a cause in one paragraph to a result in the next?",
    "options": [
      "Consequently",
      "Similarly",
      "Meanwhile",
      "For instance"
    ],
    "answer": 0,
    "explain": "'Consequently' signals a result, so the following paragraph continues with the consequence of the previous cause."
  },
  {
    "q": "Which word at the start of a paragraph most clearly signals a summary or conclusion?",
    "options": [
      "Moreover",
      "For example",
      "Nevertheless",
      "Overall"
    ],
    "answer": 3,
    "explain": "'Overall' signals that the writer is drawing the discussion together, which is typical of a final paragraph."
  },
  {
    "q": "You identify two paragraphs that form a strong, unambiguous pair but cannot place three others. What should you do?",
    "options": [
      "Leave the item unanswered to avoid errors",
      "Put the pair randomly and hope for the best",
      "Place the pair correctly and arrange the remaining paragraphs as best you can",
      "Put the pair at the end so it is not disturbed"
    ],
    "answer": 2,
    "explain": "Because scoring is per adjacent pair, locking a confirmed pair earns guaranteed credit even if the remaining order is uncertain."
  },
  {
    "q": "What is the most useful first step when you start a Reorder Paragraph item?",
    "options": [
      "Sort paragraphs by length",
      "Read all paragraphs to identify the topic sentence and overall storyline",
      "Look for the longest paragraph and place it first",
      "Copy the first paragraph into the notes"
    ],
    "answer": 1,
    "explain": "Getting the overall argument or narrative first makes the opener and the cohesion chain much easier to spot."
  },
  {
    "q": "About how much time should you spend on a single Reorder Paragraph item?",
    "options": [
      "Around two to three minutes",
      "Over ten minutes",
      "Exactly thirty seconds",
      "Five seconds"
    ],
    "answer": 0,
    "explain": "A reasonable budget is two to three minutes; lingering risks starving other Reading tasks worth more."
  },
  {
    "q": "You have one minute left and two Reorder items unanswered. What is the best move?",
    "options": [
      "Perfect the first item completely",
      "Leave both for random chance and move on",
      "Skip both because partial credit is unavailable",
      "Place each item's most confident opener and pair, then submit"
    ],
    "answer": 3,
    "explain": "Reorder gives partial credit per adjacent pair and no penalty for errors, so locking confident pairs on both items is better than perfecting one."
  },
  {
    "q": "Why is paragraph length a poor guide to ordering?",
    "options": [
      "Long paragraphs always appear last",
      "Short paragraphs are always the topic sentence",
      "Length does not establish logical or referential links between paragraphs",
      "The test randomises lengths to mislead candidates"
    ],
    "answer": 2,
    "explain": "Order depends on meaning and cohesion; length alone gives no reliable evidence of sequence."
  },
  {
    "q": "A paragraph begins with a question, and another begins 'The answer lies in...'. What does this suggest?",
    "options": [
      "The question paragraph comes last",
      "The question paragraph should immediately precede the answer paragraph",
      "The two paragraphs are unrelated",
      "The answer paragraph should come first"
    ],
    "answer": 1,
    "explain": "A question creates an expectation answered by the next paragraph, forming a strong adjacent pair."
  },
  {
    "q": "Which pair is correctly ordered?",
    "options": [
      "A: The museum reopened after a two-year renovation. B: Its restored roof is now visible from the street.",
      "A: Its restored roof is now visible from the street. B: The museum reopened after a two-year renovation.",
      "A: The museum reopened after a two-year renovation. B: A nearby bakery sells fresh bread.",
      "A: Its restored roof is now visible from the street. B: A nearby bakery sells fresh bread."
    ],
    "answer": 0,
    "explain": "'Its restored roof' and 'now' refer to the reopening in A, so A must come first."
  },
  {
    "q": "Which pair is NOT in a logical order?",
    "options": [
      "A: The factory closed in 2018. B: The empty site was later converted into housing.",
      "A: The factory closed in 2018. B: Its former workers found jobs elsewhere.",
      "A: The company expanded rapidly. B: As a result, it opened three new offices.",
      "A: The empty site was later converted into housing. B: The factory closed in 2018."
    ],
    "answer": 3,
    "explain": "The conversion of the empty site presupposes the factory's closure, so B must follow A, not precede it."
  },
  {
    "q": "A paragraph ends by noting a sharp fall in insect numbers. Which paragraph most plausibly follows?",
    "options": [
      "One describing the history of beekeeping in ancient Egypt",
      "One defining the term 'pollination'",
      "One explaining how the decline affected crop yields",
      "One introducing the topic of urban architecture"
    ],
    "answer": 2,
    "explain": "A consequence paragraph naturally follows the described decline, creating a cause-effect link."
  },
  {
    "q": "A paragraph says 'The experiment produced unexpected results.' Which paragraph most plausibly follows it?",
    "options": [
      "A paragraph listing laboratory safety rules",
      "A paragraph explaining what the unexpected results were",
      "A paragraph summarising the funding history of the laboratory",
      "A paragraph introducing the scientists' names for the first time"
    ],
    "answer": 1,
    "explain": "A sentence announcing unexpected results creates a gap that the next paragraph naturally fills by explaining them."
  },
  {
    "q": "A paragraph starts 'Both approaches, however, share a common weakness.' What must appear earlier?",
    "options": [
      "Two approaches that have already been described and compared",
      "Only one approach mentioned in an unrelated context",
      "A conclusion that repeats the weakness",
      "A list of future funding sources"
    ],
    "answer": 0,
    "explain": "'Both approaches' needs two previously introduced methods, and 'however' marks a shift from their advantages to their shared weakness."
  },
  {
    "q": "What do the first sentences of paragraphs most often provide for ordering?",
    "options": [
      "The author's full biography",
      "Statistical tables",
      "Footnotes",
      "Connective and reference clues to what came before"
    ],
    "answer": 3,
    "explain": "Openings usually contain linkers, pronouns or references that link back, which is why they are the best place to look for pairs."
  },
  {
    "q": "Which paragraph is least likely to open the item?",
    "options": [
      "A paragraph defining the central concept",
      "A paragraph presenting the topic broadly",
      "A paragraph beginning 'In short, the evidence points to...'",
      "A paragraph introducing the debate"
    ],
    "answer": 2,
    "explain": "'In short' presupposes prior evidence to summarise, so this paragraph belongs at or near the end."
  },
  {
    "q": "Which statement about a partially correct order in Reorder Paragraph is true?",
    "options": [
      "It scores zero unless every pair is right",
      "It can still earn points for each correctly ordered adjacent pair",
      "It earns only half a point per pair",
      "It can earn points only if the first and last paragraphs are correct"
    ],
    "answer": 1,
    "explain": "Scoring is pair-based, so even an incomplete order can earn 1 point for each correct adjacent pair."
  },
  {
    "q": "You see two plausible positions for the same paragraph. How should you choose?",
    "options": [
      "Test which position makes the pronouns and linkers work with the neighbouring paragraphs",
      "Choose the first position because earlier is safer",
      "Place it at random and never revisit",
      "Always place it directly before the concluding paragraph"
    ],
    "answer": 0,
    "explain": "Check the cohesion chain in each candidate position; the position where references and linkers make sense is the defensible one."
  },
  {
    "q": "Which word at the start of a paragraph most clearly signals a result following a cause?",
    "options": [
      "For example",
      "Similarly",
      "Meanwhile",
      "Therefore"
    ],
    "answer": 3,
    "explain": "'Therefore' introduces a consequence, so it follows the cause or evidence described earlier."
  },
  {
    "q": "What role does the topic sentence play in a Reorder Paragraph item?",
    "options": [
      "It gives the answer to the passage's question",
      "It is always the longest paragraph",
      "It introduces the main topic and contains no unexplained back-references",
      "It must include a date or statistic"
    ],
    "answer": 2,
    "explain": "The topic sentence sets the context and should stand alone without references to text that does not yet exist."
  },
  {
    "q": "Why should you avoid spending extra minutes trying to perfect the last uncertain pair in Reorder Paragraph?",
    "options": [
      "Extra seconds reduce your Reading score",
      "Reorder items have no partial credit",
      "Paragraphs lock automatically after two minutes",
      "Each pair is worth only 1 point, and other Reading tasks may offer better returns"
    ],
    "answer": 3,
    "explain": "A single pair is worth 1 point; time is better spent securing easier marks elsewhere once confident pairs are locked."
  }
];

export default questions;
