import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogPostCard from "@/components/BlogPostCard";
import CareerBand from "@/components/CareerBand";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <>
      <Hero />
      <CareerBand />

      <div className="md:py-12">
        <Section title="Product management before the term took off">
          <div className="space-y-5 text-xl leading-[1.55]">
          <p>
            I started down the path of getting an engineering degree, but my real strength was
            bridging the technical and non-technical worlds. I finished in economics with a computer
            science minor, and later went back for a master&apos;s in information technology.
          </p>
          <p>
            Working between the two became the niche I carved out for myself, and I&apos;ve done it my
            whole career. Now it&apos;s a formal discipline, and I lead it at Bullish.
          </p>
          <p>
            Outside of work, I&apos;ve spent more than 20 years as a volunteer mentor and coach with
            The First Tee, which focuses on youth development through golf.
          </p>
          <p>
            <Link href="/about" className="link">
              Read more about me
            </Link>
          </p>
        </div>
        </Section>
      </div>

      <section>
        <figure>
          <Image
            src="/images/ipo-trading-floor-team.webp"
            alt="Bullish team on the NYSE bell podium, with the trading floor below"
            width={1200}
            height={800}
            className="aspect-[3/2] w-full object-cover object-[50%_60%] md:aspect-[2/1]"
            unoptimized
          />
          <figcaption className="wrap pt-3 text-base">9:31 AM. One minute after the bell.</figcaption>
        </figure>
        <div className="md:pb-12">
          <Section title="Bullish Goes Public">
            <div className="space-y-4 text-xl leading-[1.55]">
            <p>
              On August 13, 2025, $BLSH listed on the NYSE, and our team rang the Opening Bell at 11
              Wall Street.
            </p>
            <p>
              <Link href="/ipo" className="link">
                View photos
              </Link>
            </p>
          </div>
          </Section>
        </div>
      </section>

      {latestPosts.length > 0 && (
        <section className="wrap bg-mist py-12 md:py-20">
          <h2 className="title-md mb-5">Writing</h2>
          {latestPosts.map((post) => (
            <BlogPostCard key={post.slug} post={post} compact />
          ))}
          <p className="mt-5">
            <Link href="/writing" className="link">
              View all
            </Link>
          </p>
        </section>
      )}
    </>
  );
}
