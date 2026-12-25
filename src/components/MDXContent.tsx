import { MDXRemote } from "next-mdx-remote/rsc";

export default function MDXContent({ source }: { source: string }) {
  return (
    <div className="prose max-w-none text-[1em] leading-[inherit] text-foreground prose-headings:font-semibold prose-headings:tracking-[-0.015em] prose-headings:text-foreground prose-a:text-accent prose-a:underline-offset-[0.2em] prose-strong:text-foreground prose-li:marker:text-accent prose-blockquote:text-foreground prose-hr:border-foreground/20">
      <MDXRemote source={source} />
    </div>
  );
}
