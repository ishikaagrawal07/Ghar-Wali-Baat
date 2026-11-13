import { ReactNode } from "react";
import { Reveal, SplitText } from "@/components/motion/primitives";
import Container from "./Container";
import { Eyebrow } from "./SectionHeading";

/** Title band for inner pages — clears the fixed header and opens the page editorially. */
export default function PageHeader({
  eyebrow,
  title,
  accent,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-chocolate/10 bg-beige pb-14 pt-40 md:pb-20 md:pt-48">
      <Container>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02] tracking-[-0.01em]">
          <SplitText text={title} trigger="mount" />
          {accent && (
            <>
              {" "}
              <SplitText text={accent} trigger="mount" delay={0.2} className="font-serif italic text-maroon" />
            </>
          )}
        </h1>
        {children && (
          <Reveal delay={0.3} className="mt-6 max-w-2xl text-chocolate/70 md:text-lg">
            {children}
          </Reveal>
        )}
      </Container>
    </section>
  );
}
