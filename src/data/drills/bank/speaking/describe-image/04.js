// Practice bank — speaking/describe-image (items 31–40)
// Original exam-styled visuals authored for the Superior Sprint PTE Academic site.

const items = [
  {
    id: "d-di-31",
    type: "describe-image",
    visual: {
      kind: "bar",
      title: "Monthly grocery spending by household size, 2025",
      caption: "Average monthly spending in US dollars; city and town households",
      unit: "USD per month",
      labels: ["1 person", "2 people", "3 people", "4 people", "5 or more"],
      series: [
        { name: "City centre", values: [310, 520, 680, 830, 1010] },
        { name: "Small town", values: [260, 430, 570, 700, 860] },
      ],
    },
  },
  {
    id: "d-di-32",
    type: "describe-image",
    visual: {
      kind: "line",
      title: "Annual sales of electric cars in one country, 2018–2024",
      caption: "Thousand new electric vehicles registered per year",
      unit: "thousand vehicles",
      labels: ["2018", "2019", "2020", "2021", "2022", "2023", "2024"],
      series: [
        { name: "Electric cars", values: [25, 48, 82, 140, 230, 340, 450] },
      ],
    },
  },
  {
    id: "d-di-33",
    type: "describe-image",
    visual: {
      kind: "pie",
      title: "Advertising spending by medium, 2025",
      caption: "Share of total global advertising expenditure",
      unit: "%",
      centerLabel: "Ad spending",
      labels: ["Search and social", "Television", "Out-of-home", "Print newspapers", "Radio", "Other"],
      series: [{ name: "Share of spending", values: [41, 22, 13, 10, 7, 7] }],
    },
  },
  {
    id: "d-di-34",
    type: "describe-image",
    visual: {
      kind: "table",
      title: "Museum visitors by ticket category, 2020–2024",
      caption: "Annual visitor numbers at a city history museum",
      columns: ["Year", "Adults", "Students", "Children", "Free entry"],
      rows: [
        ["2020", "42,100", "9,800", "12,400", "5,200"],
        ["2021", "58,300", "13,100", "17,900", "7,600"],
        ["2022", "81,500", "19,400", "24,600", "11,200"],
        ["2023", "96,200", "22,700", "29,800", "13,500"],
        ["2024", "104,800", "24,900", "32,100", "15,400"],
      ],
    },
  },
  {
    id: "d-di-35",
    type: "describe-image",
    visual: {
      kind: "process",
      title: "How sunlight is turned into electricity in a solar panel",
      caption: "From purified silicon to rooftop installation",
      steps: [
        "Melting purified silicon in a high-temperature furnace",
        "Growing a single crystal ingot slowly from the melt",
        "Slicing the ingot into thin wafers",
        "Cleaning and treating the wafers to conduct electricity",
        "Connecting cells into panels with metal wiring",
        "Testing panels and installing them on roofs",
      ],
    },
  },
  {
    id: "d-di-36",
    type: "describe-image",
    visual: {
      kind: "bar",
      title: "Household ownership of selected appliances, 2005 and 2025",
      caption: "Percentage of households owning at least one of each item",
      unit: "% of households",
      labels: ["Smartphone", "Washing machine", "Air conditioner", "Dishwasher", "Home solar system"],
      series: [
        { name: "2005", values: [5, 72, 18, 28, 4] },
        { name: "2025", values: [92, 88, 63, 58, 21] },
      ],
    },
  },
  {
    id: "d-di-37",
    type: "describe-image",
    visual: {
      kind: "line",
      title: "Average concentration of fine particles in city air, 2019–2025",
      caption: "Annual mean PM2.5 at urban monitoring stations",
      unit: "micrograms/m³",
      labels: ["2019", "2020", "2021", "2022", "2023", "2024", "2025"],
      series: [
        { name: "PM2.5", values: [42, 39, 36, 34, 31, 29, 27] },
      ],
    },
  },
  {
    id: "d-di-38",
    type: "describe-image",
    visual: {
      kind: "pie",
      title: "Main mode of travel to work in one town, 2025",
      caption: "Share of working residents aged 16–64",
      unit: "%",
      centerLabel: "Commuting",
      labels: ["Car alone", "Car with others", "Bus", "Train", "Bicycle", "On foot"],
      series: [{ name: "Share of commuters", values: [42, 12, 14, 12, 8, 12] }],
    },
  },
  {
    id: "d-di-39",
    type: "describe-image",
    visual: {
      kind: "table",
      title: "Book sales by format for one publisher, 2021–2025",
      caption: "Thousand copies sold per year",
      columns: ["Year", "Paperback", "Hardcover", "E-book", "Audiobook"],
      rows: [
        ["2021", "1,420", "310", "680", "190"],
        ["2022", "1,380", "295", "720", "260"],
        ["2023", "1,510", "280", "705", "340"],
        ["2024", "1,465", "260", "730", "420"],
        ["2025", "1,390", "245", "710", "505"],
      ],
    },
  },
  {
    id: "d-di-40",
    type: "describe-image",
    visual: {
      kind: "process",
      title: "How a planning application for a new building is assessed",
      caption: "Stages in a typical local council review",
      steps: [
        "Applicant submits drawings, forms and a fee",
        "Planning officers check the application is complete",
        "Neighbours are notified and public comments collected",
        "Officers assess traffic, drainage and design",
        "Committee approves the plan, with conditions or refuses it",
        "Building permits are issued and an appeal period opens",
      ],
    },
  },
];

export default items;
