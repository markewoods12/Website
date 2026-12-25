import Link from "next/link";
import { formatDate, type BlogPostMeta } from "@/lib/blog";

export default function BlogPostCard({
  post,
  compact = false,
}: {
  post: BlogPostMeta;
  /** Title and date only. */
  compact?: boolean;
}) {
  if (compact) {
    return (
      <Link
        href={`/writing/${post.slug}`}
        className="group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-4"
      >
        <h3 className="text-[clamp(21px,2vw,27px)] leading-snug font-medium underline-offset-[0.2em] group-hover:text-accent group-hover:underline">
          {post.title}
        </h3>
        <time dateTime={post.date} className="text-base">
          {formatDate(post.date)}
        </time>
      </Link>
    );
  }

  return (
    <Link href={`/writing/${post.slug}`} className="group block py-7">
      <article className="grid gap-x-16 gap-y-3 lg:grid-cols-[340px_minmax(0,1fr)]">
        <p className="text-base text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.readingTime && <span className="block">{post.readingTime}</span>}
          {post.pinned && <span className="block font-semibold text-accent">Featured</span>}
        </p>
        <div className="max-w-[40em]">
          <h2 className="text-[clamp(25px,2.6vw,36px)] leading-tight font-semibold tracking-[-0.015em] underline-offset-[0.15em] group-hover:text-accent group-hover:underline">
            {post.title}
          </h2>
          <p className="mt-3">{post.excerpt}</p>
          <p className="mt-3 text-base text-muted">{post.tags.join(", ")}</p>
        </div>
      </article>
    </Link>
  );
}
