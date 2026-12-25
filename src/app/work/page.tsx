import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import BandRow from "@/components/BandRow";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { projects } from "@/data/projects";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Products Mark Woods has led at Bullish and CoinDesk.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHeader title={<>What I&apos;ve Built</>}>
        <p>
          The products I&apos;ve led, from a regulated digital asset exchange to a crypto media brand.
        </p>
      </PageHeader>

      <section>
        <h2 className="title-md wrap mb-8">Product Leadership</h2>
        <ul>
          {projects.map((project) => (
            <BandRow
              key={project.title}
              label={
                <h3 className="text-[clamp(26px,2.6vw,36px)] leading-tight font-semibold tracking-[-0.015em]">
                  {project.title}
                </h3>
              }
            >
              <p className="text-xl leading-[1.55]">{project.description}</p>
              <p className="mt-4 text-base text-muted">{project.tech.join(", ")}</p>
              {project.live && (
                <p className="mt-4">
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="link">
                    Visit {project.title}
                  </a>
                </p>
              )}
            </BandRow>
          ))}
        </ul>
      </section>

      <Section title="Personal Projects">
        <p className="text-xl">
          <Link href="/projects" className="link">
            In the works
          </Link>
        </p>
      </Section>
    </>
  );
}
