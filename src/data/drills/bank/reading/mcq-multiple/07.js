const items = [
  {
    id: "d-mcqm-r-31",
    type: "mcq-multiple",
    text:
      "Much of the world's archaeological record is hidden beneath forest canopy or has been smoothed over by centuries of ploughing. Since the early twenty-first century, archaeologists have increasingly turned to lidar, a remote-sensing technique that fires rapid pulses of laser light from an aircraft and measures their return. By filtering out reflections from trees and vegetation, researchers can build detailed models of the ground surface below, revealing walls, roads, field boundaries and platforms that are hard to see on foot. The approach has transformed survey in heavily forested regions. In parts of Central America and Southeast Asia, lidar has uncovered extensive networks of settlements and canals that had gone unnoticed despite decades of ground excavation nearby. The technique has limits. Scans can be expensive, results require careful interpretation, and a newly revealed outline does not reveal its age or what people did there. Archaeologists therefore treat lidar as a way of deciding where to dig, not as a substitute for excavation and local knowledge.",
    prompt: "According to the passage, which of the following statements about lidar in archaeology are correct?",
    options: [
      "Lidar sends out pulses of laser light and measures their return to model the ground.",
      "Lidar has made excavation unnecessary in forested regions.",
      "Lidar directly determines the age of any structure it discovers.",
      "Once reflections from vegetation are removed, lidar can reveal walls, roads and platforms.",
      "Lidar surveys are quick and inexpensive, so they are used everywhere without limits.",
    ],
    answers: [0, 3],
    explanation:
      "The passage describes lidar firing laser pulses from an aircraft and filtering out vegetation reflections to map ground features such as walls, roads and platforms. It stresses that lidar helps archaeologists choose where to excavate rather than replacing excavation, and notes costs, interpretation challenges and the fact that a revealed outline gives no age.",
  },
  {
    id: "d-mcqm-r-32",
    type: "mcq-multiple",
    text:
      "Microfinance began in the 1970s with small loans to poor borrowers, mainly women, who lacked collateral and were shut out of conventional banks. Early reports were widely celebrated: tiny sums seemed enough to start a market stall, buy a sewing machine or pay school fees, and repayment rates were high. International institutions and donors poured money into the model, which expanded into savings accounts, insurance and mobile banking. Rigorous evaluations have since produced a more sober picture. Studies that compared communities offered microcredit with similar communities without it generally found modest increases in business activity, but little average change in household income, children's schooling or women's control over family spending. Researchers caution that averages can hide variation; some borrowers undoubtedly benefit, while others fall into debt or take loans to cover previous repayments. The lesson most specialists now draw is that credit is useful but not a cure for poverty on its own. Access to savings, insurance and stable public services matters too.",
    prompt: "According to the passage, which of the following statements about microfinance are supported?",
    options: [
      "Microfinance originally served poor borrowers who often had no collateral.",
      "Rigorous evaluations have found only modest average increases in business activity.",
      "Rigorous studies consistently show large gains in household income for all borrowers.",
      "Every borrower who receives microcredit is shown to benefit financially.",
      "Specialists now argue that credit needs to be combined with services such as savings and insurance.",
    ],
    answers: [0, 1, 4],
    explanation:
      "The passage says microfinance began with small loans to poor borrowers, mainly women, without collateral, and that rigorous evaluations found modest average increases in business activity with little average change in income or schooling. It notes that some borrowers fall into debt and that specialists now see credit as insufficient without savings, insurance and stable public services.",
  },
  {
    id: "d-mcqm-r-33",
    type: "mcq-multiple",
    text:
      "Steel and concrete have dominated tall building construction for more than a century, but a material made from wood is now appearing at heights once thought impossible for timber. Cross-laminated timber, or CLT, is produced by gluing layers of sawn boards together at right angles. The alternating direction gives the panels strength in two directions, much as plywood does, and they can be cut in factories into large floors and walls and assembled on site. Proponents highlight two advantages. Building with timber is often faster and lighter than using concrete, which reduces the size of foundations, and the timber used stores carbon that would otherwise remain in the atmosphere. Critics raise fire and durability questions, although tests in which CLT panels are charred show that the material forms a protective layer and burns predictably. Concerns also remain about how the panels behave when wet during construction and about the scale of forest management needed to supply growing demand. Regulations in many countries still limit timber buildings by height, but several cities now permit wooden blocks above ten storeys.",
    prompt: "According to the passage, which of the following statements about cross-laminated timber are correct?",
    options: [
      "CLT is made by gluing layers of boards all in the same direction.",
      "Timber buildings require larger foundations than concrete ones because the material is heavier.",
      "Alternating the direction of board layers gives CLT strength in two directions.",
      "Timber stores carbon, and lighter timber buildings can need smaller foundations.",
      "Fire tests show that CLT fails instantly when exposed to flames.",
    ],
    answers: [2, 3],
    explanation:
      "The passage explains that the boards are glued at right angles so the panels are strong in two directions, and that lighter timber construction can reduce foundation size while storing carbon. It says CLT is lighter, not heavier, and that charring forms a protective layer and burns predictably in tests.",
  },
  {
    id: "d-mcqm-r-34",
    type: "mcq-multiple",
    text:
      "Seagrasses are flowering plants that grow in shallow coastal waters, forming meadows that shelter young fish, filter water and slow the waves that erode shorelines. They also store carbon in their roots and in the sediment beneath them, in some places at rates comparable to or higher than tropical forests per hectare. Despite these benefits, meadows have declined in many regions because of polluted runoff, dredging and damage from anchors. In recent years restoration groups have moved beyond simply transplanting shoots. Collecting seeds by hand, raising seedlings in nurseries and spreading them from boats have all been tested, with mixed results. The key obstacle is often site quality: if water clarity or sediment chemistry remains poor, new plants die quickly. Successful projects therefore usually begin by reducing the original pressure, such as improving sewage treatment or restricting anchoring, before replanting. Large-scale efforts remain costly and slow, and the meadows they create may take decades to store carbon at rates similar to undisturbed ones.",
    prompt: "According to the passage, which of the following statements about seagrass meadows are correct?",
    options: [
      "Seagrass meadows shelter young fish, filter water and help reduce coastal erosion.",
      "Restoration projects usually succeed even when water clarity and sediment quality remain poor.",
      "Seagrass meadows can store carbon in roots and sediment, sometimes at high rates per hectare.",
      "Successful restoration often starts by easing the original pressure, such as pollution or anchoring.",
      "Newly planted meadows store carbon as quickly as long-established ones from the start.",
    ],
    answers: [0, 2, 3],
    explanation:
      "The passage lists the shelter, filtering and wave-damping services of seagrass meadows and their carbon storage in roots and sediment, and says successful projects usually reduce the original pressure before replanting. It warns that new plants die if water clarity or sediment chemistry stays poor, and that restored meadows may take decades to store carbon at undisturbed rates.",
  },
  {
    id: "d-mcqm-r-35",
    type: "mcq-multiple",
    text:
      "For most of the twentieth century, advertising was sold by reach. A newspaper or television channel charged for how many people might see an advertisement, and advertisers accepted that most of those people would ignore it. Digital platforms changed the basis of the bargain. Instead of selling an audience, they began selling measurable responses, charging advertisers only when a user clicked, installed an app or completed a purchase. At first this appeared to favour small businesses, which could set a modest budget and track results closely. Economists note, however, that the system creates its own distortions. Because platforms control the data used to measure success, advertisers find it difficult to verify whether a click represented genuine interest or an accident. The constant measurement of responses can also encourage content designed to provoke rather than inform. The result is an industry with far more data than the one it replaced, yet no simpler way to judge whether advertising serves its audience well.",
    prompt: "According to the passage, which of the following claims are made about response-based digital advertising?",
    options: [
      "Advertisers cannot easily check whether a click reflected genuine interest.",
      "It charges advertisers according to how many people might see an advertisement.",
      "Measuring every response may reward content that provokes rather than informs.",
      "It was initially rejected by small businesses because of its cost.",
      "It provides a straightforward way to judge whether advertising benefits its audience.",
    ],
    answers: [0, 2],
    explanation:
      "The passage says platforms control the measurement data, so advertisers struggle to tell genuine interest from an accidental click, and that constant measurement may encourage provocative content over informative content. It says the model initially seemed to favour small businesses and offers no simpler way to judge whether advertising serves its audience.",
  },
];

export default items;
