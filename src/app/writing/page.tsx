import { pageMetadata } from "@/lib/metadata";
import BlogPostCard from "@/components/BlogPostCard";
import PageHeader from "@/components/PageHeader";
import { getAllPosts } from "@/lib/blog";

export const metadata = pageMetadata({
  title: "Writing",
  description:
    "Mark Woods writes about digital assets, AI and product management, and leadership.",
  path: "/writing",
});

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageHeader title="Writing">
        <p>
          My essays on digital assets, AI in product management, and shipping products in regulated
          industries.
        </p>
      </PageHeader>

      <div className="wrap bg-mist py-8 md:py-12">
        {posts.length === 0 ? (
          <p>No posts yet. Check back soon.</p>
        ) : (
          posts.map((post) => <BlogPostCard key={post.slug} post={post} />)
        )}
      </div>
    </>
  );
}
