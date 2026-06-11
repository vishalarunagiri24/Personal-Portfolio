export default function SectionHeading({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title: string;
}) {
  return (
    <div data-reveal className="mb-14">
      <p className="eyebrow flex items-center gap-3">
        <span className="text-accent">{index}</span>
        <span className="h-px w-10 bg-border-strong" aria-hidden />
        {label}
      </p>
      <h2 className="display mt-6 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
        {title}
      </h2>
    </div>
  );
}
