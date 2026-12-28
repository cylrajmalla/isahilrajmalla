type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={`section-heading ${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      {eyebrow ? (
        <p className="section-eyebrow mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#C7A15A]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="section-title font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
        {title}
      </h2>
      <span className={`section-rule ${align === "center" ? "mx-auto" : ""}`} aria-hidden="true" />
      {description ? (
        <p className="section-copy mt-4 text-base leading-7 text-[#c9c2b4] md:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
