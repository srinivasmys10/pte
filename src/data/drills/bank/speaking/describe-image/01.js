// Practice bank — speaking/describe-image (items 01–10)
// Original exam-styled visuals authored for the Superior Sprint PTE Academic site.

const items = [
  {
    id: "d-di-01",
    type: "describe-image",
    visual: {
      kind: "bar",
      title: "Global coffee consumption by region, 2015 and 2025",
      caption: "Source: International Coffee Trade Review, 2026",
      unit: "million tonnes",
      labels: ["Europe", "Asia-Pacific", "North America", "South America", "Africa"],
      series: [
        { name: "2015", values: [2.9, 2.2, 1.8, 1.4, 0.7] },
        { name: "2025", values: [3.3, 3.6, 1.9, 1.5, 1.0] },
      ],
    },
  },
  {
    id: "d-di-02",
    type: "describe-image",
    visual: {
      kind: "line",
      title: "Self-reported daily screen time among 15-year-olds, 2016–2022",
      caption: "Hours per day on weekdays and weekends",
      unit: "hours",
      labels: ["2016", "2017", "2018", "2019", "2020", "2021", "2022"],
      series: [
        { name: "Weekdays", values: [3.1, 3.3, 3.6, 3.9, 4.5, 4.9, 5.2] },
        { name: "Weekends", values: [4.2, 4.5, 4.8, 5.2, 5.8, 6.2, 6.6] },
      ],
    },
  },
  {
    id: "d-di-03",
    type: "describe-image",
    visual: {
      kind: "pie",
      title: "Where an average household uses water, 2025",
      caption: "Share of total household water use in a typical city",
      unit: "%",
      centerLabel: "Water use",
      labels: ["Bathroom", "Toilet", "Laundry", "Kitchen", "Garden"],
      series: [{ name: "Share of water use", values: [34, 24, 17, 14, 11] }],
    },
  },
  {
    id: "d-di-04",
    type: "describe-image",
    visual: {
      kind: "table",
      title: "Annual rainfall in five coastal towns, 2025",
      caption: "Records from local weather stations",
      columns: ["Town", "Rainfall (mm)", "Rainy days", "Wettest month"],
      rows: [
        ["Alderport", "1,240", "148", "November"],
        ["Brimsby", "685", "92", "March"],
        ["Calder Bay", "412", "54", "July"],
        ["Dunmore", "968", "121", "October"],
        ["Eastcliff", "1,530", "166", "December"],
      ],
    },
  },
  {
    id: "d-di-05",
    type: "describe-image",
    visual: {
      kind: "process",
      title: "How a bill becomes law in a parliament",
      caption: "Typical stages in a Westminster-style system",
      steps: [
        "Drafting the bill by a government ministry",
        "First reading and public debate in the lower house",
        "Committee review and detailed amendments",
        "Second reading and final vote in the lower house",
        "Review and vote in the upper house",
        "Royal assent, signing and publication",
      ],
    },
  },
  {
    id: "d-di-06",
    type: "describe-image",
    visual: {
      kind: "bar",
      title: "Library visits per person by age group, 2019 and 2024",
      caption: "Annual visits per resident; national household survey",
      unit: "visits",
      labels: ["16–24", "25–34", "35–44", "45–54", "55–64", "65 and over"],
      series: [
        { name: "2019", values: [5.1, 5.8, 6.4, 6.9, 7.6, 8.2] },
        { name: "2024", values: [4.4, 5.2, 5.9, 6.5, 7.4, 8.0] },
      ],
    },
  },
  {
    id: "d-di-07",
    type: "describe-image",
    visual: {
      kind: "line",
      title: "Arctic sea ice extent at the end of summer, 1995–2025",
      caption: "Minimum annual extent in September; millions of square kilometres",
      unit: "million km²",
      labels: ["1995", "2000", "2005", "2010", "2015", "2020", "2025"],
      series: [
        { name: "Sea ice extent", values: [7.3, 6.3, 5.6, 4.9, 4.6, 4.1, 4.4] },
      ],
    },
  },
  {
    id: "d-di-08",
    type: "describe-image",
    visual: {
      kind: "pie",
      title: "Sources of plastic waste entering the ocean, 2024",
      caption: "Estimated share of annual marine plastic waste",
      unit: "%",
      centerLabel: "Plastic waste",
      labels: ["Takeaway packaging", "Fishing gear", "Textiles", "Tyres and road dust", "Microbeads"],
      series: [{ name: "Share of plastic waste", values: [31, 23, 19, 16, 11] }],
    },
  },
  {
    id: "d-di-09",
    type: "describe-image",
    visual: {
      kind: "table",
      title: "Average commute time and cost in six large cities, 2025",
      caption: "Illustrative one-way journey to work; fares in US dollars",
      columns: ["City", "Commute (min)", "Monthly fare (USD)", "Remote work (%)"],
      rows: [
        ["Singapore", "45", "110", "26"],
        ["London", "52", "215", "32"],
        ["Sydney", "41", "180", "30"],
        ["Toronto", "46", "160", "24"],
        ["Berlin", "37", "98", "27"],
        ["Nairobi", "58", "65", "14"],
      ],
    },
  },
  {
    id: "d-di-10",
    type: "describe-image",
    visual: {
      kind: "process",
      title: "How coffee is made from farm to cup",
      caption: "From ripe cherries to the finished drink",
      steps: [
        "Harvesting ripe coffee cherries by hand",
        "Washing, fermenting and drying the beans",
        "Hulling the dried husk and grading by size",
        "Roasting the green beans to develop aroma",
        "Packing and shipping to cafés and shops",
        "Grinding the beans and brewing the drink",
      ],
    },
  },
];

export default items;
