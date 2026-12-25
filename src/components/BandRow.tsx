/** One row of the blue band: the label sits in the band, details beside it. */
export default function BandRow({
  label,
  children,
}: {
  label: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <li className="grid md:grid-cols-[calc(var(--gutter)+372px)_minmax(0,1fr)]">
      <div className="on-dark border-t border-white/25 bg-accent py-6 pr-5 pl-(--gutter) text-white md:py-8 md:pr-8">
        {label}
      </div>
      <div className="bg-mist py-6 pr-(--gutter) pl-(--gutter) md:py-8 md:pl-8">
        <div className="max-w-[40em]">{children}</div>
      </div>
    </li>
  );
}
