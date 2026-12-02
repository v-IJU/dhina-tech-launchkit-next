export function SectionHeading({ eyebrow, heading, subheading, center = true }: { eyebrow?: string; heading?: string; subheading?: string; center?: boolean }) {
  if (!eyebrow && !heading && !subheading) return null;
  return (
    <div className={center ? 'mx-auto mb-12 max-w-2xl text-center' : 'mb-10 max-w-2xl'}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      {heading && <h2 className="h2">{heading}</h2>}
      {subheading && <p className="mt-4 text-lg text-zinc-600">{subheading}</p>}
    </div>
  );
}
