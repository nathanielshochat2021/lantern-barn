// Reusable section heading with optional eyebrow label and lead text.

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  as: Heading = "h2",
  className = "",
}) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-clay">
          {eyebrow}
        </p>
      )}
      <Heading className="text-3xl font-semibold text-pine sm:text-4xl">
        {title}
      </Heading>
      {lead && <p className="mt-4 text-lg text-ink/70">{lead}</p>}
    </div>
  );
}
