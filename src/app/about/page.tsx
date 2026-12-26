import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import BandRow from "@/components/BandRow";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Mark Woods is Chief Product Officer at Bullish, with nearly 20 years in finance, technology, and digital assets.",
  path: "/about",
});

const convictions = [
  "Regulated industries can move fast. When they don't, the reason is usually culture rather than compliance.",
  "The exchange that wins in digital assets will win on trust and reliability, not fees.",
  "AI multiplies what a product manager can do. The ones who thrive will keep the judgment calls and delegate the rest.",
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
    <>
      <PageHeader title="Mark Woods" />

      <Section title="Background">
        <div className="space-y-5 text-xl leading-[1.55]">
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
            <Link href="/ipo" className="link">
              NYSE IPO in August 2025
            </Link>
            .
          </p>
          <p>
            Outside of work, I&apos;ve spent more than 20 years as a volunteer mentor and coach
            with The First Tee, which focuses on youth development through golf.
          </p>
        </div>
      </Section>

      <Section title="What I Believe">
        <ul className="space-y-6 text-[clamp(21px,1.9vw,26px)] leading-[1.4]">
          {convictions.map((conviction) => (
            <li key={conviction}>{conviction}</li>
          ))}
        </ul>
      </Section>

      <section className="pt-12 md:pt-16">
        <h2 className="title-md wrap mb-8">Experience</h2>
        <ul>
          {experience.map((role) => (
            <BandRow
              key={role.company + role.period}
              label={
                <>
                  <h3 className="text-2xl leading-tight font-semibold">{role.title}</h3>
                  <p className="mt-2 text-lg leading-snug">
                    {role.companyUrl ? (
                      <a
                        href={role.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-[0.2em] hover:decoration-2"
                      >
                        {role.company}
                      </a>
                    ) : (
                      role.company
                    )}
                  </p>
                  <p className="mt-2 text-base leading-snug">{role.period}</p>
                </>
              }
            >
              <p>{role.description}</p>
              <p className="mt-3 text-base text-muted">{role.location}</p>
              {role.irUrl && (
                <p className="mt-1 text-base">
                  <a href={role.irUrl} target="_blank" rel="noopener noreferrer" className="link">
                    Investor Relations
                  </a>
                </p>
              )}
            </BandRow>
          ))}
          <BandRow label={<h3 className="text-2xl leading-tight font-semibold">Earlier</h3>}>
          <p>
            Earlier career at PPD across finance and project management roles (2008–2017), including
            Senior Financial Analyst in FP&amp;A, Project Cost Analyst, Associate Financial Systems
            Analyst, and several implementation-focused roles. Also founded and operated 12Logics
            LLC (2016–2019), a boutique consultancy in blockchain, software implementation, and financial systems.
            Prior to PPD: Associate at UBS Financial Services (2007–2008).
          </p>
          </BandRow>
        </ul>
      </section>

      <section className="pt-14 pb-12 md:pt-24 md:pb-16">
        <h2 className="title-md wrap mb-8">Education</h2>
        <ul>
          {education.map((degree) => (
            <BandRow
              key={degree.name}
              label={<h3 className="text-2xl leading-tight font-semibold">{degree.name}</h3>}
            >
              <p>Virginia Tech</p>
              <p className="mt-1 text-base text-muted">{degree.period}</p>
            </BandRow>
          ))}
        </ul>
      </section>

      <Section title="Holdings Disclosure">
        <div className="space-y-4">
          <p>
            I personally hold positions in various digital assets, including bitcoin (BTC) and
            ether (ETH). I may hold other digital assets from time to time. My holdings may change
            without notice.
          </p>
          <p>
            Nothing on this site constitutes investment advice or a recommendation to buy, sell, or
            hold any asset.{" "}
            <Link href="/disclaimer" className="link">
              Full disclaimer
            </Link>
          </p>
        </div>
      </Section>
    </>
  );
}
