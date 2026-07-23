export default function SectionHeading({
  eyebrow,
  heading,
  hindi,
  description,
  align = "center",
}: {
  eyebrow?: string;
  heading: string;
  hindi?: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={`flex flex-col gap-4 ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      }`}
    >
      {eyebrow && (
        <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-orange">
          {eyebrow}
        </span>
      )}
      <h2 className="font-heading text-4xl font-semibold leading-tight tracking-tight text-brown md:text-5xl">
        {heading}
      </h2>
      {hindi && (
        <p className="font-hindi text-lg text-orange md:text-xl">{hindi}</p>
      )}
      {description && (
        <p className="max-w-2xl font-body text-base leading-relaxed text-text/80 md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
