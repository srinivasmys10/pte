// Practice bank — speaking/describe-image (items 11–20)
// Original exam-styled visuals authored for the Superior Sprint PTE Academic site.

const items = [
  {
    id: "d-di-11",
    type: "describe-image",
    visual: {
      kind: "bar",
      title: "Visitors to a national park by origin, 2022–2025",
      caption: "Thousand visitors per year; park entry records",
      unit: "thousand visitors",
      labels: ["2022", "2023", "2024", "2025"],
      series: [
        { name: "Domestic", values: [512, 605, 683, 742] },
        { name: "Overseas", values: [98, 141, 196, 244] },
      ],
    },
  },
  {
    id: "d-di-12",
    type: "describe-image",
    visual: {
      kind: "line",
      title: "Median monthly rent for a two-bedroom flat in two districts, 2018–2024",
      caption: "Advertised rent in US dollars per month",
      unit: "USD",
      labels: ["2018", "2019", "2020", "2021", "2022", "2023", "2024"],
      series: [
        { name: "Harbour", values: [1450, 1520, 1560, 1640, 1780, 1920, 2050] },
        { name: "Westfield", values: [1180, 1220, 1250, 1310, 1420, 1530, 1640] },
      ],
    },
  },
  {
    id: "d-di-13",
    type: "describe-image",
    visual: {
      kind: "pie",
      title: "Volunteer hours donated by activity, 2025",
      caption: "Share of total hours logged by a regional volunteering centre",
      unit: "%",
      centerLabel: "Volunteer hours",
      labels: ["Community kitchens", "Environmental clean-ups", "Youth mentoring", "Elder support", "Fundraising"],
      series: [{ name: "Share of hours", values: [29, 24, 21, 16, 10] }],
    },
  },
  {
    id: "d-di-14",
    type: "describe-image",
    visual: {
      kind: "table",
      title: "University applications and offers by field of study, 2025",
      caption: "Undergraduate admissions at one public university",
      columns: ["Field", "Applications", "Offers", "Acceptance rate"],
      rows: [
        ["Engineering", "4,820", "1,350", "28%"],
        ["Medicine", "3,640", "730", "20%"],
        ["Education", "2,150", "1,140", "53%"],
        ["Business", "5,310", "2,600", "49%"],
        ["Arts", "2,760", "1,630", "59%"],
      ],
    },
  },
  {
    id: "d-di-15",
    type: "describe-image",
    visual: {
      kind: "process",
      title: "How a city treats and delivers drinking water",
      caption: "From reservoir to household tap",
      steps: [
        "Drawing raw water from a river or reservoir",
        "Screening to remove leaves and large debris",
        "Coagulation and filtration to clear fine particles",
        "Chlorination to kill remaining bacteria",
        "Storage in covered service reservoirs",
        "Pumping through mains to homes and businesses",
      ],
    },
  },
  {
    id: "d-di-16",
    type: "describe-image",
    visual: {
      kind: "bar",
      title: "Average age at first marriage in five countries, 2000 and 2023",
      caption: "Mean age of women at first marriage; national statistics, rounded",
      unit: "years",
      labels: ["Japan", "Italy", "Germany", "United Kingdom", "United States"],
      series: [
        { name: "2000", values: [27.0, 28.2, 27.5, 27.7, 25.1] },
        { name: "2023", values: [30.4, 33.2, 32.1, 32.4, 28.4] },
      ],
    },
  },
  {
    id: "d-di-17",
    type: "describe-image",
    visual: {
      kind: "line",
      title: "Share of journeys made by bicycle in two towns, 2012–2024",
      caption: "Commuting trips recorded in annual household travel surveys",
      unit: "%",
      labels: ["2012", "2015", "2018", "2021", "2024"],
      series: [
        { name: "Riverside", values: [8, 11, 15, 19, 24] },
        { name: "Hillcrest", values: [3, 4, 6, 8, 11] },
      ],
    },
  },
  {
    id: "d-di-18",
    type: "describe-image",
    visual: {
      kind: "pie",
      title: "Main reason for moving to a new city, 2025",
      caption: "Survey of 2,000 adults who moved in the past five years",
      unit: "%",
      centerLabel: "Reasons to move",
      labels: ["Work", "Education", "Family", "Lifestyle", "Housing costs", "Other"],
      series: [{ name: "Share of movers", values: [34, 19, 17, 15, 10, 5] }],
    },
  },
  {
    id: "d-di-19",
    type: "describe-image",
    visual: {
      kind: "table",
      title: "Climate averages for six cities, 2024",
      caption: "Long-term average values recorded at city weather stations, rounded",
      columns: ["City", "January mean (°C)", "July mean (°C)", "Rainfall (mm)"],
      rows: [
        ["Reykjavik", "0.2", "11.4", "870"],
        ["Lisbon", "11.6", "23.5", "780"],
        ["Singapore", "26.7", "28.3", "2,340"],
        ["Cairo", "14.5", "29.0", "25"],
        ["Melbourne", "20.9", "10.1", "650"],
        ["Montreal", "-10.2", "21.2", "1,000"],
      ],
    },
  },
  {
    id: "d-di-20",
    type: "describe-image",
    visual: {
      kind: "process",
      title: "How used electric-car batteries are recycled",
      caption: "Closed-loop recovery of valuable metals",
      steps: [
        "Collecting used batteries from dealers and garages",
        "Discharging and dismantling battery packs by hand",
        "Shredding cells into a fine black mass",
        "Separating plastics, copper and aluminium",
        "Extracting cobalt, nickel and lithium chemically",
        "Making new battery cells from recovered metals",
      ],
    },
  },
];

export default items;
