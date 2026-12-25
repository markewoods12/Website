import type { Metadata } from "next";
import Hero from "@/components/Hero";
import BlogPostCard from "@/components/BlogPostCard";
import { getAllPosts } from "@/lib/blog";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <>
      <Hero />

      {/* Bullish IPO Highlight — slot 2 */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <Link href="/ipo" className="group block border border-border bg-card rounded-sm overflow-hidden transition-all duration-300 hover:border-accent/25 hover:bg-card-hover">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative h-64 md:h-auto">
              <Image
                src="/images/ipo-opening-bell.webp"
                alt="Bullish NYSE Opening Bell"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className="font-mono text-[10px] tracking-widest uppercase text-accent/60 block mb-3">
                August 13, 2025
              </span>
              <h3 className="font-heading text-2xl italic text-foreground mb-3">
                Bullish Goes Public
              </h3>
              <p className="text-sm leading-relaxed text-muted mb-4">
                $BLSH listed on the NYSE, and our team rang the Opening Bell at 11 Wall Street.
              </p>
              <span className="font-mono text-[10px] tracking-widest uppercase text-accent/70 group-hover:text-accent transition-colors">
                View photos →
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* Latest Writing */}
      {latestPosts.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-14">
          <div className="mb-8 flex items-end justify-between border-b border-border pb-6">
            <div>
              <span className="font-mono text-[10px] tracking-widest uppercase text-accent/60 block mb-2">
                01
              </span>
              <h2 className="font-heading text-3xl italic text-foreground">
                Latest Writing
              </h2>
            </div>
            <Link
              href="/writing"
              className="font-mono text-[10px] tracking-widest uppercase text-muted transition-colors hover:text-accent"
            >
              View all →
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <BlogPostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* About Teaser */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="border border-border bg-card rounded-sm p-8 md:p-12">
          <span className="font-mono text-[10px] tracking-widest uppercase text-accent/60 block mb-6">
            02
          </span>
          <p className="font-heading text-2xl italic text-foreground leading-snug mb-6 max-w-2xl">
            My real strength is bridging the technical and non-technical worlds.
          </p>
          <p className="text-base leading-relaxed text-muted mb-6 max-w-2xl">
            I&apos;m Chief Product Officer at Bullish. Before that I worked in blockchain
            infrastructure at Block.one, and earlier in enterprise software and clinical research.
          </p>
          <Link
            href="/about"
            className="font-mono text-[11px] tracking-widest uppercase text-accent transition-colors hover:text-accent-light"
          >
            Read more →
          </Link>
        </div>
      </section>
    </>
  );
}
