/** Heading on the left, content on the right. Stacks on small screens. */
export default function Section({
  title,
  tint = false,
  children,
}: {
  title: string;
  tint?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={`wrap py-12 md:py-16 ${tint ? "bg-mist" : ""}`}>
      <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[340px_minmax(0,1fr)]">
        <h2 className="title-md">{title}</h2>
        <div className="max-w-[40em]">{children}</div>
      </div>
    </section>
  );
}
