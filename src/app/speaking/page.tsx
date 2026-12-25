import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import BandRow from "@/components/BandRow";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";

export const metadata = pageMetadata({
  title: "Speaking",
  description:
    "Mark Woods speaks on digital assets, product management in regulated industries, AI and product, and building high-performing teams.",
  path: "/speaking",
});

const topics = [
  {
    title: "The Future of Digital Asset Exchanges",
    description:
      "What will separate the exchanges that last from the ones that don't, covering architecture, trust, regulation, and what institutions need from the product.",
  },
  {
    title: "Product Management in Regulated Industries",
    description:
      "How to ship fast when compliance is non-negotiable, and the culture and decision-making that make it possible.",
  },
  {
    title: "AI × Product: What's Actually Changing",
    description:
      "What AI is doing to product management today: which workflows are changing, and which decisions still need a person.",
  },
  {
    title: "Building High-Performing Product Organizations",
    description:
      "How to hire, structure, and lead product teams as they grow, and how to spot a process that only feels like it works before it costs you a year.",
  },
  {
    title: "Writing and Thinking in Public",
    description:
      "Why executives in technical industries should write publicly, how to do it responsibly in a regulated company, and what explaining your thinking does to it.",
  },
];

export default function SpeakingPage() {
  return (
    <>
      <PageHeader title="Speaking">
        <p>
          I speak about digital assets, product management in regulated industries, how AI is changing
          product teams, and building product organizations. The talks come from my own work, and I
          leave out the buzzwords.
        </p>
      </PageHeader>

      <section>
        <h2 className="title-md wrap mb-8">Topics</h2>
        <ul>
          {topics.map((topic) => (
            <BandRow
              key={topic.title}
              label={<h3 className="text-2xl leading-tight font-semibold">{topic.title}</h3>}
            >
              <p>{topic.description}</p>
            </BandRow>
          ))}
        </ul>
      </section>

      <Section title="Invite Me to Speak">
        <p className="text-xl leading-[1.55]">
          I speak at conferences, company offsites, and private events. If you&apos;d like me to talk
          about one of these topics, or something close to it, get in touch.
        </p>
        <Link
          href="/contact?subject=Speaking"
          className="mt-7 inline-block bg-accent px-7 py-3.5 font-semibold text-white hover:bg-foreground"
        >
          Get in touch
        </Link>
      </Section>

      <Section title="Past Appearances">
        <p className="text-xl">Coming soon.</p>
      </Section>
    </>
  );
}
