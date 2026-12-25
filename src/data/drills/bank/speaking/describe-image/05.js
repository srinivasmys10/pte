// Practice bank — speaking/describe-image (items 41–50)
// Original exam-styled visuals authored for the Superior Sprint PTE Academic site.

const items = [
  {
    id: "d-di-41",
    type: "describe-image",
    visual: {
      kind: "bar",
      title: "Weekly hours spent on activities by full-time students, 2025",
      caption: "Average hours per week during term time; survey of 1,500 students",
      unit: "hours per week",
      labels: ["Part-time work", "Sport and gym", "Volunteering", "Student societies", "Caring duties"],
      series: [
        { name: "Hours per week", values: [9.2, 3.8, 2.1, 2.9, 1.6] },
      ],
    },
  },
  {
    id: "d-di-42",
    type: "describe-image",
    visual: {
      kind: "line",
      title: "Unemployment rate in two regions, 2019–2025",
      caption: "Annual average percentage of the labour force",
      unit: "%",
      labels: ["2019", "2020", "2021", "2022", "2023", "2024", "2025"],
      series: [
        { name: "Northvale", values: [5.2, 5.8, 6.4, 5.9, 5.1, 4.6, 4.3] },
        { name: "Southport", values: [7.1, 7.8, 8.5, 7.9, 6.8, 6.1, 5.7] },
      ],
    },
  },
  {
    id: "d-di-43",
    type: "describe-image",
    visual: {
      kind: "pie",
      title: "How a charity spends its income, 2025",
      caption: "Share of total annual expenditure",
      unit: "%",
      centerLabel: "Charity spending",
      labels: ["Community programmes", "Emergency relief", "Education", "Fundraising", "Administration"],
      series: [{ name: "Share of spending", values: [46, 22, 16, 10, 6] }],
    },
  },
  {
    id: "d-di-44",
    type: "describe-image",
    visual: {
      kind: "table",
      title: "Paid leave entitlement by industry, 2025",
      caption: "Average days per year for a full-time employee",
      columns: ["Industry", "Annual leave (days)", "Public holidays (days)", "Total days off"],
      rows: [
        ["Finance", "22", "9", "31"],
        ["Healthcare", "24", "10", "34"],
        ["Construction", "18", "9", "27"],
        ["Retail", "20", "8", "28"],
        ["Information technology", "24", "9", "33"],
        ["Education", "21", "11", "32"],
      ],
    },
  },
  {
    id: "d-di-45",
    type: "describe-image",
    visual: {
      kind: "process",
      title: "How an online retailer handles a returned order",
      caption: "From return request to refund",
      steps: [
        "Customer submits a return request online",
        "Courier collects the parcel or customer drops it off",
        "Warehouse scans the item and checks its condition",
        "Staff clean, repackage or mark down the product",
        "Payment is refunded or store credit issued",
        "Item is restocked and listed for sale again",
      ],
    },
  },
  {
    id: "d-di-46",
    type: "describe-image",
    visual: {
      kind: "bar",
      title: "Annual visitors to five museums, 2023 and 2024",
      caption: "Thousand visitors per year",
      unit: "thousand visitors",
      labels: ["City History Museum", "Maritime Museum", "Modern Art Gallery", "Science Centre", "Natural History Museum"],
      series: [
        { name: "2023", values: [312, 286, 195, 240, 420] },
        { name: "2024", values: [358, 301, 218, 272, 461] },
      ],
    },
  },
  {
    id: "d-di-47",
    type: "describe-image",
    visual: {
      kind: "line",
      title: "Monthly trips on a city's shared bicycle scheme, 2019–2025",
      caption: "Thousand trips per month, annual average",
      unit: "thousand trips",
      labels: ["2019", "2020", "2021", "2022", "2023", "2024", "2025"],
      series: [
        { name: "Shared bikes", values: [28, 36, 44, 52, 63, 74, 86] },
      ],
    },
  },
  {
    id: "d-di-48",
    type: "describe-image",
    visual: {
      kind: "pie",
      title: "Composition of household waste in a city, 2025",
      caption: "Share of total household waste by weight",
      unit: "%",
      centerLabel: "Waste composition",
      labels: ["Food and garden waste", "Paper and cardboard", "Plastics", "Glass", "Metals", "Other"],
      series: [{ name: "Share of waste", values: [36, 22, 17, 10, 6, 9] }],
    },
  },
  {
    id: "d-di-49",
    type: "describe-image",
    visual: {
      kind: "table",
      title: "Air quality monitoring in five city districts, 2025",
      caption: "Annual average pollutant levels and days above the limit",
      columns: ["District", "Fine particles (µg/m³)", "Nitrogen dioxide (ppb)", "Days above limit", "Rating"],
      rows: [
        ["Riverside", "12", "18", "4", "Good"],
        ["Old Town", "19", "27", "22", "Fair"],
        ["Industrial East", "28", "36", "61", "Poor"],
        ["Hillcrest", "9", "12", "2", "Good"],
        ["Airport North", "23", "31", "38", "Fair"],
      ],
    },
  },
  {
    id: "d-di-50",
    type: "describe-image",
    visual: {
      kind: "process",
      title: "How chocolate is made from cocoa pods",
      caption: "From harvested beans to a finished bar",
      steps: [
        "Harvesting and opening ripe cocoa pods",
        "Fermenting and drying the beans in the sun",
        "Roasting and grinding the beans into cocoa mass",
        "Mixing the mass with sugar and cocoa butter",
        "Refining and stirring for a smooth texture",
        "Tempering, moulding and wrapping the chocolate",
      ],
    },
  },
];

export default items;
