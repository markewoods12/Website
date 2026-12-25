import Image from "next/image";

export default function Hero() {
  return (
    <section className="wrap flex flex-wrap items-end gap-x-16 gap-y-10 pt-8 pb-12 md:pt-20 md:pb-20">
      <div className="min-w-0 flex-[999_1_min(100%,560px)]">
        <h1 className="title-lg max-w-[13ch]">I bridge the technical and non&#8209;technical worlds.</h1>
        <p className="mt-8 max-w-[36em] text-[clamp(19px,1.7vw,23px)] leading-normal">
          I&apos;m Mark Woods, Chief Product Officer at Bullish. I lead product management and
          product design across Bullish Exchange and CoinDesk.
        </p>
      </div>
      <Image
        src="/images/mark-woods-portrait.webp"
        alt="Mark Woods"
        width={800}
        height={1000}
        className="aspect-[4/5] min-w-0 max-w-[380px] flex-[1_1_280px] object-cover"
        priority
        unoptimized
      />
    </section>
  );
}
