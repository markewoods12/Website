import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Personal Projects",
  description: "Personal projects by Mark Woods. In the works.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-24">
      <div className="mb-12 border-b border-border pb-12">
        <span className="font-mono text-[11px] tracking-widest uppercase text-accent block mb-4">
          Personal Projects
        </span>
        <h1
          className="font-heading italic text-foreground"
          style={{ fontSize: "clamp(3rem, 8vw, 5rem)", lineHeight: "0.95" }}
        >
          In the Works
        </h1>
        <p className="text-base leading-relaxed text-muted mt-6 max-w-2xl">
          Nothing to show here yet. Check back soon.
        </p>
      </div>
      <Link
        href="/work"
        className="font-mono text-[11px] tracking-widest uppercase text-accent transition-colors hover:text-accent-light"
      >
        ← Back to Work
      </Link>
    </div>
  );
}
