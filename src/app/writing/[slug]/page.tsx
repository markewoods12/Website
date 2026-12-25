import { notFound } from "next/navigation";
import { formatDate, getAllSlugs, getPostBySlug } from "@/lib/blog";
import MDXContent from "@/components/MDXContent";
import PostDisclaimer from "@/components/PostDisclaimer";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/writing/${slug}`,
    publishedTime: post.date,
  });
}

export default async function WritingPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const disclaimerVariant = (post.disclaimer ?? "standard") as
    | "standard"
    | "market-commentary"
    | "none";

  return (
    <article className="wrap pt-8 pb-16 md:pt-16 md:pb-28">
      <Link href="/writing" className="link">
        Back to Writing
      </Link>
      <header className="mt-10 mb-12 md:mb-16">
        <h1 className="max-w-[18ch] text-[clamp(36px,5vw,68px)] leading-[1.05] font-semibold tracking-[-0.028em]">
          {post.title}
        </h1>
        <p className="mt-6 text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.readingTime && <span className="ml-5">{post.readingTime}</span>}
          {post.pinned && <span className="ml-5 font-semibold text-accent">Featured</span>}
        </p>
        <p className="mt-1 text-base text-muted">{post.tags.join(", ")}</p>
      </header>

      <div className="max-w-[36em] text-xl leading-[1.6]">
        <MDXContent source={post.content} />
        <PostDisclaimer variant={disclaimerVariant} />
      </div>
    </article>
  );
}
