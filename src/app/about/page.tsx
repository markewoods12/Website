import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Mark Woods is Chief Product Officer at Bullish, with nearly 20 years in finance, technology, and digital assets.",
  path: "/about",
});

const convictions = [
  "Regulated industries can move fast. The constraint is usually culture, not compliance.",
  "The exchange that wins in digital assets will win on trust and reliability, not fees.",
  "AI is a multiplier, not a replacement. The product managers who thrive will keep the judgment calls and delegate the rest.",
  "Great products are built by people who care more about the outcome than the process.",
  "Writing publicly makes you a better thinker, because explaining something shows you the gaps.",
];

const experience = [
  {
    title: "Chief Product Officer",
    company: "Bullish",
    companyUrl: "https://bullish.com",
    irUrl: "https://bullish.com/investors",
    location: "Radford, VA (remote)",
    period: "From Jan 2027",
    description:
      "Leads the Product Management and Product Design organizations across Bullish Group.",
  },
  {
    title: "Head of Product",
    company: "Bullish",
    companyUrl: "https://bullish.com",
    irUrl: "https://bullish.com/investors",
    location: "Radford, VA (remote)",
    period: "Jan 2022 — Dec 2026",
    description:
      "Led the Product Management and Product Design organizations across all of Bullish Group (Bullish Exchange, CoinDesk Insights, CoinDesk Data, and CoinDesk Indices), including through the exchange's NYSE IPO in August 2025 ($BLSH).",
  },
  {
    title: "Vice President, Product Management",
    company: "Bullish",
    companyUrl: "https://bullish.com",
    location: "Blacksburg, VA",
    period: "Jul 2021 — Dec 2021",
    description:
      "Led multiple teams building the blockchain-based systems supporting the Bullish exchange platform, including Custody, Authentication & Authorization, and Core Blockchain, while also supporting Block.one.",
  },
  {
    title: "Vice President, Product Management",
    company: "Block.one",
    location: "Blacksburg, VA",
    period: "Nov 2019 — Dec 2021",
    description:
      "Defined and operated the Block.one Product Management Process. Built and managed teams of Product Managers, Business Analysts, and UX designers. Drove the internal five-quarter Product Roadmap across all product lines.",
  },
  {
    title: "Director, Finance Innovation",
    company: "PPD",
    location: "Wilmington, NC",
    period: "Aug 2017 — Oct 2019",
    description:
      "Owned product and release management, roadmaps, and software implementations across the GCD Finance organization, PPD's largest business unit by revenue. Led major initiatives including an ASC 605-to-606 systems conversion, a cloud-native month-end controls platform, and an Oracle Cloud ERP implementation.",
  },
];

const education = [
  {
    name: "Master’s Degree, Information Technology",
    period: "2017 — 2020",
  },
  {
    name: "B.A. Economics",
    period: "December 2007",
  },
  {
    name: "Minor, Computer Science & Business",
    period: "December 2007",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-24">
      {/* Page header */}
      <div className="mb-16 border-b border-border pb-12">
        <span className="font-mono text-[10px] tracking-widest uppercase text-accent/60 block mb-4">
          About
        </span>
        <h1
          className="font-heading italic text-foreground"
          style={{ fontSize: "clamp(3rem, 8vw, 5rem)", lineHeight: "0.95" }}
        >
          Mark Woods
        </h1>
      </div>

      {/* Bio */}
      <section className="mb-20">
        <div className="flex items-center gap-4 mb-8 border-b border-border pb-4">
          <span className="font-mono text-[10px] tracking-widest uppercase text-accent/40">01</span>
          <h2 className="font-heading text-2xl italic text-foreground">Background</h2>
        </div>
        <div className="space-y-4 text-base leading-relaxed text-muted max-w-2xl">
          <p>
            I&apos;m Chief Product Officer at Bullish, based in Radford, Virginia.
          </p>
          <p>
            I lead Product Management and Product Design across Bullish Group: Bullish Exchange (a
            regulated digital asset exchange), CoinDesk Insights, CoinDesk Data, and CoinDesk
            Indices. One role covers an exchange, a crypto media brand, institutional market data,
            and benchmark indices used by ETFs around the world. I&apos;ve spent my career building
            toward it.
          </p>
          <p>
            I started down the path of getting an engineering degree, but my real strength was
            bridging the technical and non-technical worlds. I finished in economics with a
            computer science minor, and later went back for a master&apos;s in information
            technology.
          </p>
          <p>
            What I was doing was basically product management before the term really took off. It
            became the niche I carved out for myself, and I&apos;ve worked in it my whole career.
            Now it&apos;s a formal discipline, and I lead it at Bullish.
          </p>
          <p>
            Before crypto, I worked in enterprise software and clinical research. I spent years at
            PPD managing financial systems and large project portfolios, then built the product
            management function at Block.one from scratch. I joined Bullish as a VP and was Head of
            Product when the exchange had its{" "}
            <Link href="/ipo" className="text-accent/80 hover:text-accent transition-colors">
              NYSE IPO in August 2025
            </Link>
            .
          </p>
          <p>
            Outside of work, I&apos;ve spent more than 20 years as a volunteer mentor and coach
            with The First Tee, which focuses on youth development through golf.
          </p>
        </div>
      </section>

      {/* What I Believe */}
      <section className="mb-20">
        <div className="flex items-center gap-4 mb-8 border-b border-border pb-4">
          <span className="font-mono text-[10px] tracking-widest uppercase text-accent/40">02</span>
          <h2 className="font-heading text-2xl italic text-foreground">What I Believe</h2>
        </div>
        <ul className="space-y-5">
          {convictions.map((conviction, i) => (
            <li key={i} className="flex gap-5">
              <span className="font-mono text-accent/40 text-[10px] mt-1.5 shrink-0">◆</span>
              <p className="text-base leading-relaxed text-muted">{conviction}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Experience */}
      <section className="mb-20">
        <div className="flex items-center gap-4 mb-8 border-b border-border pb-4">
          <span className="font-mono text-[10px] tracking-widest uppercase text-accent/40">03</span>
          <h2 className="font-heading text-2xl italic text-foreground">Experience</h2>
        </div>
        <div className="space-y-0">
          {experience.map((role, i) => (
            <div
              key={i}
              className="group relative border-b border-border py-8 last:border-b-0"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-heading text-lg italic text-foreground">{role.title}</h3>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="font-mono text-[10px] tracking-wider uppercase text-accent">
                      {role.companyUrl ? (
                        <a
                          href={role.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-accent-light transition-colors"
                        >
                          {role.company}
                        </a>
                      ) : (
                        role.company
                      )}
                    </span>
                    {role.irUrl && (
                      <>
                        <span className="text-border">·</span>
                        <a
                          href={role.irUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[10px] tracking-wider uppercase text-muted/60 hover:text-accent transition-colors"
                        >
                          Investor Relations
                        </a>
                      </>
                    )}
                    <span className="text-border">·</span>
                    <span className="font-mono text-[10px] tracking-wider text-muted/60">
                      {role.location}
                    </span>
                  </div>
                </div>
                <span className="font-mono text-[10px] tracking-wider uppercase text-muted/50 shrink-0">
                  {role.period}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted">{role.description}</p>
            </div>
          ))}
        </div>

        {/* Earlier roles — one sentence */}
        <div className="mt-8 pt-8 border-t border-border">
          <span className="font-mono text-[10px] tracking-widest uppercase text-muted/40 block mb-4">
            Earlier
          </span>
          <p className="text-sm leading-relaxed text-muted max-w-2xl">
            Earlier career at PPD across finance and project management roles (2008–2017), including
            Senior Financial Analyst in FP&amp;A, Project Cost Analyst, Associate Financial Systems
            Analyst, and several implementation-focused roles. Also founded and operated 12Logics
            LLC (2016–2019), a boutique consultancy in blockchain, software implementation, and financial systems.
            Prior to PPD: Associate at UBS Financial Services (2007–2008).
          </p>
        </div>
      </section>

      {/* Education */}
      <section className="mb-20">
        <div className="flex items-center gap-4 mb-8 border-b border-border pb-4">
          <span className="font-mono text-[10px] tracking-widest uppercase text-accent/40">04</span>
          <h2 className="font-heading text-2xl italic text-foreground">Education</h2>
        </div>
        <div className="space-y-8">
          {education.map((degree) => (
            <div
              key={degree.name}
              className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2"
            >
              <div>
                <h3 className="font-heading text-lg italic text-foreground">{degree.name}</h3>
                <span className="font-mono text-[10px] tracking-wider uppercase text-accent">
                  Virginia Tech
                </span>
              </div>
              <span className="font-mono text-[10px] tracking-wider uppercase text-muted shrink-0">
                {degree.period}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Holdings Disclosure */}
      <section>
        <div className="flex items-center gap-4 mb-6 border-b border-border pb-4">
          <span className="font-mono text-[10px] tracking-widest uppercase text-accent/40">05</span>
          <h2 className="font-heading text-2xl italic text-foreground">Holdings Disclosure</h2>
        </div>
        <div className="space-y-3 text-sm leading-relaxed text-muted/70 max-w-2xl">
          <p>
            I personally hold positions in various digital assets, including bitcoin (BTC) and
            ether (ETH). I may hold other digital assets from time to time. My holdings may change
            without notice.
          </p>
          <p>
            Nothing on this site constitutes investment advice or a recommendation to buy, sell, or
            hold any asset.{" "}
            <Link href="/disclaimer" className="text-accent/70 hover:text-accent transition-colors">
              Full disclaimer →
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
