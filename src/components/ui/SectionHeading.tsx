import { SplitText, Reveal } from "@/components/motion/primitives";

export function Eyebrow({ children, tone = "maroon" }: { children: string; tone?: "maroon" | "gold" }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] ${
        tone === "gold" ? "text-gold" : "text-maroon"
      }`}
    >
      <span aria-hidden className="h-px w-8 bg-current opacity-60" />
      {children}
    </span>
  );
}

/**
 * Editorial section heading: eyebrow, a Playfair title that reveals word by word,
 * and an optional Cormorant italic accent line.
 */
export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  tone = "dark",
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  const centered = align === "center";
  return (
    <div className={`flex flex-col gap-5 ${centered ? "items-center text-center" : "items-start"}`}>
      {eyebrow && <Eyebrow tone={tone === "light" ? "gold" : "maroon"}>{eyebrow}</Eyebrow>}
      <h2
        className={`max-w-3xl font-display text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.06] tracking-[-0.01em] ${
          tone === "light" ? "text-ivory" : "text-chocolate"
        }`}
      >
        <SplitText text={title} />
        {accent && (
          <>
            <br />
            <SplitText
              text={accent}
              delay={0.25}
              className={`font-serif italic ${tone === "light" ? "text-gold" : "text-maroon"}`}
            />
          </>
        )}
      </h2>
      {description && (
        <Reveal delay={0.2}>
          <p
            className={`max-w-xl text-base leading-relaxed md:text-[17px] ${
              tone === "light" ? "text-ivory/75" : "text-chocolate/70"
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
