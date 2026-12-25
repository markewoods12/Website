import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Now",
  description: "What Mark Woods is focused on, as of February 2026.",
  path: "/now",
});

const sections = [
  {
    number: "01",
    title: "Work",
    items: [
      "Running Product Management and Product Design at Bullish, across Bullish Exchange, CoinDesk Insights, CoinDesk Data, and CoinDesk Indices",
      "Leading the next phase of the Bullish Exchange roadmap: more derivatives, deeper institutional infrastructure, and better UX for sophisticated traders",
      "Working with the CoinDesk teams on editorial product, market data quality, and index methodology",
    ],
  },
  {
    number: "02",
    title: "Building",
    items: [
      "This site, including the design and how I publish my writing",
    ],
  },
  {
    number: "03",
    title: "Writing",
    items: [
      "Essays about digital asset exchanges: what makes a great one, where the industry is headed, and what it takes to build one",
      "How AI tools are changing the way product managers work",
      "Sharing what I'm learning in public, which is new for me",
    ],
  },
  {
    number: "04",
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
    <div className="mx-auto max-w-3xl px-6 py-24">
      <div className="mb-16 border-b border-border pb-12">
        <span className="font-mono text-[10px] tracking-widest uppercase text-accent/60 block mb-4">
          /now
        </span>
        <h1
          className="font-heading italic text-foreground"
          style={{ fontSize: "clamp(3rem, 8vw, 5rem)", lineHeight: "0.95" }}
        >
          What I&apos;m Doing Now
        </h1>
        <p className="font-mono text-[10px] tracking-widest uppercase text-muted mt-6">
          Updated February 2026 · Radford, VA
        </p>
      </div>

      <div className="space-y-16">
        {sections.map((section) => (
          <section key={section.number}>
            <div className="flex items-center gap-4 mb-6 border-b border-border pb-4">
              <span className="font-mono text-[10px] tracking-widest uppercase text-accent/40">
                {section.number}
              </span>
              <h2 className="font-heading text-2xl italic text-foreground">
                {section.title}
              </h2>
            </div>
            <ul className="space-y-4">
              {section.items.map((item, i) => (
                <li key={i} className="flex gap-4">
                  <span className="font-mono text-accent/40 text-[10px] mt-1.5 shrink-0">◆</span>
                  <p className="text-base leading-relaxed text-muted">{item}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-16 pt-8 border-t border-border">
        <p className="font-mono text-[10px] tracking-wider uppercase text-muted/50">
          This is a{" "}
          <a
            href="https://nownownow.com/about"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent/60 hover:text-accent transition-colors"
          >
            /now page
          </a>
          , inspired by Derek Sivers. It&apos;s a snapshot of what I&apos;m focused on.
        </p>
      </div>
    </div>
  );
}
