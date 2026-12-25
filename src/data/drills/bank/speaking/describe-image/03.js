// Practice bank — speaking/describe-image (items 21–30)
// Original exam-styled visuals authored for the Superior Sprint PTE Academic site.

const items = [
  {
    id: "d-di-21",
    type: "describe-image",
    visual: {
      kind: "bar",
      title: "Public library loans by genre, 2024 and 2025",
      caption: "Thousand loans per year across a city library network",
      unit: "thousand loans",
      labels: ["Crime", "Literary fiction", "Children's", "Biography", "Science", "History"],
      series: [
        { name: "2024", values: [142, 128, 210, 96, 74, 88] },
        { name: "2025", values: [156, 121, 224, 104, 69, 92] },
      ],
    },
  },
  {
    id: "d-di-22",
    type: "describe-image",
    visual: {
      kind: "line",
      title: "Carbon dioxide concentration at a mountain observatory, 1995–2025",
      caption: "Annual average in parts per million",
      unit: "ppm",
      labels: ["1995", "2000", "2005", "2010", "2015", "2020", "2025"],
      series: [
        { name: "Carbon dioxide", values: [361, 369, 379, 390, 401, 414, 425] },
      ],
    },
  },
  {
    id: "d-di-23",
    type: "describe-image",
    visual: {
      kind: "pie",
      title: "Where students live during term time, 2025",
      caption: "Survey of 3,400 full-time undergraduates at one university",
      unit: "%",
      centerLabel: "Student housing",
      labels: ["University halls", "Shared private rental", "With parents", "Living alone", "Other"],
      series: [{ name: "Share of students", values: [31, 27, 24, 11, 7] }],
    },
  },
  {
    id: "d-di-24",
    type: "describe-image",
    visual: {
      kind: "table",
      title: "Tourism arrivals and spending in five regions, 2025",
      caption: "International visitors; figures rounded",
      columns: ["Region", "Visitors (millions)", "Average stay (nights)", "Daily spend (USD)"],
      rows: [
        ["Mediterranean", "86", "7.2", "145"],
        ["Caribbean", "32", "8.4", "210"],
        ["Southeast Asia", "128", "6.1", "115"],
        ["Nordic countries", "24", "4.8", "195"],
        ["East Africa", "18", "9.3", "165"],
      ],
    },
  },
  {
    id: "d-di-25",
    type: "describe-image",
    visual: {
      kind: "process",
      title: "How paper for books is made from managed forest",
      caption: "From tree plantation to printed page",
      steps: [
        "Planting and thinning a managed forest",
        "Harvesting mature trees and removing branches",
        "Pulping wood chips into soft fibres",
        "Pressing, drying and rolling the pulp into paper",
        "Printing text and images on large presses",
        "Binding pages into books and distributing them",
      ],
    },
  },
  {
    id: "d-di-26",
    type: "describe-image",
    visual: {
      kind: "bar",
      title: "Average nightly sleep on weekdays by age group, 2024",
      caption: "Self-reported hours per night; national health survey",
      unit: "hours per night",
      labels: ["18–24", "25–34", "35–44", "45–54", "55–64", "65 and over"],
      series: [
        { name: "Hours of sleep", values: [6.7, 6.5, 6.6, 6.8, 7.1, 7.4] },
      ],
    },
  },
  {
    id: "d-di-27",
    type: "describe-image",
    visual: {
      kind: "line",
      title: "Online share of retail sales in two regions, 2018–2024",
      caption: "Percentage of total retail sales made online",
      unit: "%",
      labels: ["2018", "2019", "2020", "2021", "2022", "2023", "2024"],
      series: [
        { name: "Northbridge", values: [12, 14, 17, 21, 25, 27, 29] },
        { name: "Eastport", values: [8, 10, 12, 15, 18, 22, 26] },
      ],
    },
  },
  {
    id: "d-di-28",
    type: "describe-image",
    visual: {
      kind: "pie",
      title: "Household energy use by purpose, 2025",
      caption: "Share of average annual energy consumption in a typical home",
      unit: "%",
      centerLabel: "Energy use",
      labels: ["Space heating", "Water heating", "Appliances", "Cooking", "Lighting"],
      series: [{ name: "Share of energy use", values: [43, 22, 17, 11, 7] }],
    },
  },
  {
    id: "d-di-29",
    type: "describe-image",
    visual: {
      kind: "table",
      title: "Research grants awarded by a science fund, 2021–2025",
      caption: "Annual funding round; amounts in millions of US dollars",
      columns: ["Year", "Applications", "Awards", "Funding (million USD)", "Success rate"],
      rows: [
        ["2021", "1,240", "204", "48", "16%"],
        ["2022", "1,310", "218", "53", "17%"],
        ["2023", "1,425", "221", "57", "16%"],
        ["2024", "1,560", "265", "68", "17%"],
        ["2025", "1,690", "254", "64", "15%"],
      ],
    },
  },
  {
    id: "d-di-30",
    type: "describe-image",
    visual: {
      kind: "process",
      title: "How used cooking oil becomes biodiesel",
      caption: "Turning restaurant waste into transport fuel",
      steps: [
        "Collecting used oil from restaurants in sealed drums",
        "Filtering out food scraps and solid particles",
        "Heating the oil and mixing it with methanol and catalyst",
        "Settling the mixture and draining off glycerol",
        "Washing and drying the finished fuel",
        "Blending the fuel and delivering it to depots",
      ],
    },
  },
];

export default items;
