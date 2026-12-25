import Link from "next/link";

export default function SiteDisclaimer() {
  return (
    <div>
      <p>
        The views expressed on this site are my own and do not represent those of Bullish Group or
        any of its affiliates. Nothing on this site constitutes investment advice or a
        recommendation to buy or sell any asset.{" "}
        <Link
          href="/disclaimer"
          className="text-white underline underline-offset-[0.2em]"
        >
          Full disclaimer
        </Link>
      </p>
    </div>
  );
}
