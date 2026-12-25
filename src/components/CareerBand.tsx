import { career } from "@/data/career";

const columns = "md:grid-cols-[minmax(0,1fr)_minmax(0,340px)_minmax(0,1fr)]";
const cell = "px-(--gutter) py-5 md:px-8 md:py-8 text-[clamp(19px,1.6vw,23px)] leading-[1.4]";

function Side({ label, items }: { label: string; items: string[] }) {
  return (
    <>
      <h4 className="mb-1 text-base font-semibold text-accent md:sr-only">{label}</h4>
      {items.map((item) => (
        <p key={item} className="not-first-of-type:mt-2">
          {item}
        </p>
      ))}
    </>
  );
}

/** Each job sits in the center band, with its technical and non-technical sides around it. */
export default function CareerBand() {
  return (
    <section aria-labelledby="both-sides">
      <h2 id="both-sides" className="sr-only">
        My career from both sides
      </h2>
      <div
        aria-hidden="true"
        className={`hidden text-[clamp(22px,2.2vw,30px)] font-semibold tracking-[-0.01em] md:grid ${columns}`}
      >
        <p className="py-7 pr-8 pl-(--gutter) text-right">The technical side</p>
        <div className="bg-accent" />
        <p className="bg-mist py-7 pr-(--gutter) pl-8">The non-technical side</p>
      </div>
      {career.map((row) => (
        <div key={row.place + row.detail} className={`grid ${columns}`}>
          <div className="order-1 border-white/25 bg-accent px-(--gutter) py-5 text-white md:order-2 md:border-t md:px-8 md:py-8">
            <h3 className="text-2xl leading-tight font-semibold">{row.place}</h3>
            <p className="mt-1.5 text-base leading-[1.45]">{row.detail}</p>
          </div>
          <div
            className={`${cell} ${row.nonTechnicalFirst ? "order-3" : "order-2"} md:order-1 md:pl-(--gutter) md:text-right`}
          >
            <Side label="Technical" items={row.technical} />
          </div>
          <div
            className={`${cell} ${row.nonTechnicalFirst ? "order-2" : "order-3"} bg-mist md:order-3 md:pr-(--gutter)`}
          >
            <Side label="Non-technical" items={row.nonTechnical} />
          </div>
        </div>
      ))}
    </section>
  );
}
