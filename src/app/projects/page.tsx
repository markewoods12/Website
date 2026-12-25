import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Personal Projects",
  description: "Personal projects by Mark Woods. In the works.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <PageHeader title="In the Works">
      <p>Nothing to show here yet. Check back soon.</p>
      <p className="mt-8">
        <Link href="/work" className="link">
          Back to Work
        </Link>
      </p>
    </PageHeader>
  );
}
