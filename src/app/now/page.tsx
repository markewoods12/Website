import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Now",
  description: "What Mark Woods is focused on, as of February 2026.",
  path: "/now",
});

const sections = [
  {
    title: "Work",
    items: [
      "Running Product Management and Product Design at Bullish, across Bullish Exchange, CoinDesk Insights, CoinDesk Data, and CoinDesk Indices",
      "Leading the next phase of the Bullish Exchange roadmap: more derivatives, deeper institutional infrastructure, and better UX for sophisticated traders",
      "Working with the CoinDesk teams on editorial product, market data quality, and index methodology",
    ],
  },
  {
    title: "Building",
    items: [
      "This site, including the design and how I publish my writing",
    ],
  },
  {
    title: "Writing",
    items: [
      "Essays about digital asset exchanges: what makes a great one, where the industry is headed, and what it takes to build one",
      "How AI tools are changing the way product managers work",
      "Sharing what I'm learning in public, which is new for me",
    ],
  },
  {
    title: "Beyond Work",
    items: [
      "Volunteering with The First Tee. I've mentored kids through golf for more than 20 years, and it's still one of the most important things I do",
      "Playing golf (not just mentoring it)",
      "Living in Radford, Virginia, and working remotely with a team across New York, Hong Kong, and London",
    ],
  },
];

export default function NowPage() {
  return (
    <>
      <PageHeader title={<>What I&apos;m Doing Now</>}>
        <p>Updated February 2026, Radford, VA</p>
      </PageHeader>

      {sections.map((section, i) => (
        <Section key={section.title} title={section.title} tint={i % 2 === 0}>
          <ul className="space-y-5 text-xl leading-[1.5]">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      ))}

      <p className="wrap pt-4 pb-16 text-base text-muted">
        This is a{" "}
        <a
          href="https://nownownow.com/about"
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          /now page
        </a>
        , inspired by Derek Sivers. It&apos;s a snapshot of what I&apos;m focused on.
      </p>
    </>
  );
}
