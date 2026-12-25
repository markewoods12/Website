import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata = pageMetadata({
  title: "Bullish NYSE IPO",
  description:
    "Bullish (BLSH) listed on the New York Stock Exchange on August 13, 2025. Photos from opening bell day.",
  path: "/ipo",
});

const photos = [
  {
    src: "/images/ipo-team-outside-nyse.webp",
    alt: "Bullish team outside the NYSE with 'The future is Bullish' banner",
    caption: "The team outside 11 Wall Street, under the banner.",
  },
  {
    src: "/images/ipo-opening-bell.webp",
    alt: "Bullish leadership ringing the NYSE Opening Bell",
    caption: "Ringing the Opening Bell.",
  },
  {
    src: "/images/ipo-trading-floor-team.webp",
    alt: "Bullish team on the NYSE bell podium, with the trading floor below",
    caption: "9:31 AM. One minute after the bell.",
  },
  {
    src: "/images/ipo-trading-floor.webp",
    alt: "NYSE trading floor decorated with Bullish branding",
    caption: "The floor, lit up in Bullish blue.",
  },
];

export default function IPOPage() {
  return (
    <>
      <PageHeader title="The Day Bullish Went Public">
        <p>
          On August 13, 2025, Bullish listed on the New York Stock Exchange under ticker $BLSH, and
          the team gathered at 11 Wall Street to ring the Opening Bell. These photos are from that
          day.
        </p>
      </PageHeader>

      <div className="space-y-10 md:space-y-16">
        {photos.map((photo) => (
          <figure key={photo.src}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={1200}
              height={800}
              className="h-auto w-full"
              unoptimized
            />
            <figcaption className="wrap pt-3">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

      <div className="wrap py-14 md:py-24">
        <p className="title-md max-w-[18ch]">I&apos;m proud to lead product for this team.</p>
        <p className="mt-6">
          <Link href="/" className="link">
            Back home
          </Link>
        </p>
      </div>
    </>
  );
}
