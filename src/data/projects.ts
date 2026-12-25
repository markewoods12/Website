export interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Bullish Exchange",
    description:
      "Built the product organization and led strategy for the exchange, covering spot trading, derivatives, custody, and institutional infrastructure. Drove the product roadmap from pre-launch through the NYSE IPO in August 2025.",
    tech: ["Exchange Design", "Derivatives", "Custody", "Product Strategy", "UX"],
    live: "https://bullish.com",
    featured: true,
  },
  {
    title: "CoinDesk",
    description:
      "Led product across CoinDesk Insights (media and events), CoinDesk Data (institutional market data and pricing), and CoinDesk Indices (benchmarks used by ETFs and other financial products globally).",
    tech: ["Media Product", "Market Data", "APIs", "Indices", "Editorial"],
    live: "https://coindesk.com",
    featured: true,
  },
];
