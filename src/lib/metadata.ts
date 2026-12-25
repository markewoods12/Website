import type { Metadata } from "next";

export const SITE_TITLE = "Mark Woods — Chief Product Officer";

const shareImage = {
  url: "/images/share.jpg",
  width: 1200,
  height: 630,
  alt: SITE_TITLE,
};

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  /** Set for essays so previews are marked as articles. */
  publishedTime?: string;
}

/**
 * Next.js replaces (rather than merges) nested openGraph/twitter objects,
 * so every page builds its full set of preview tags here.
 */
export function pageMetadata({
  title,
  description,
  path,
  publishedTime,
}: PageMetadataOptions): Metadata {
  const shared = {
    url: path,
    siteName: "Mark Woods",
    title,
    description,
    images: [shareImage],
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: publishedTime
      ? { ...shared, type: "article", publishedTime, authors: ["Mark Woods"] }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      site: "@markewoods12",
      creator: "@markewoods12",
      title,
      description,
      images: [shareImage.url],
    },
  };
}
