export default function PageHeader({
  title,
  children,
}: {
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="wrap pt-10 pb-12 md:pt-20 md:pb-16">
      <h1 className="title-lg max-w-[15ch]">{title}</h1>
      {children && (
        <div className="mt-7 max-w-[36em] text-[clamp(19px,1.7vw,23px)] leading-normal">
          {children}
        </div>
      )}
    </header>
  );
}
