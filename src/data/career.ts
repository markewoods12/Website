export interface CareerRow {
  place: string;
  detail: string;
  technical: string[];
  nonTechnical: string[];
  /** On phones the columns stack; set this to show the non-technical side first. */
  nonTechnicalFirst?: boolean;
}

export const career: CareerRow[] = [
  {
    place: "Bullish",
    detail: "Chief Product Officer, previously Head of Product. 2022 to now.",
    technical: ["Spot trading, derivatives, custody, market data, and indices"],
    nonTechnical: ["A media brand, an NYSE IPO, and the product and design organizations"],
  },
  {
    place: "Bullish",
    detail: "Vice President, Product Management. 2021.",
    technical: ["Custody, authentication and authorization, and core blockchain"],
    nonTechnical: ["Several teams at once, while also supporting Block.one"],
  },
  {
    place: "Block.one",
    detail: "Vice President, Product Management. 2019 to 2021.",
    technical: ["One five-quarter roadmap across every product line"],
    nonTechnical: ["A product management function built from scratch"],
  },
  {
    place: "PPD",
    detail: "Finance and project roles, then Director, Finance Innovation. 2008 to 2019.",
    technical: ["An Oracle Cloud ERP and a cloud-native controls platform"],
    nonTechnical: ["A revenue accounting conversion for the largest business unit"],
  },
  {
    place: "Virginia Tech",
    detail: "Graduated 2007. Returned 2017 to 2020.",
    technical: [
      "Master’s in information technology",
      "Minor in computer science and business",
    ],
    nonTechnical: ["B.A. in economics"],
    nonTechnicalFirst: true,
  },
];
