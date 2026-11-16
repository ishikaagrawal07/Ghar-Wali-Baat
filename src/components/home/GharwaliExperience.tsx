import Image from "next/image";
import { DrawRule, Parallax, Reveal, SplitText } from "@/components/motion/primitives";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";

export default function GharwaliExperience() {
  return (
    <section aria-label="The Gharwali experience" className="relative isolate min-h-[85svh] md:min-h-[110svh] overflow-hidden bg-chocolate text-ivory">
      <Parallax range={90} className="absolute! inset-0 [--parallax-bleed:110px]">
        <Image
          src="/brand/kitchen-preparing.png"
          alt="A home cook arranging freshly made snacks in a warm, sunlit Indian kitchen"
          fill
          sizes="100vw"
          className="object-cover object-[75%_center]"
        />
      </Parallax>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(43,20,14,0.9)_0%,rgba(59,36,22,0.7)_40%,rgba(59,36,22,0.1)_75%)] max-md:bg-chocolate/70" />

      <Container className="relative flex min-h-[85svh] items-center py-24 md:min-h-[110svh] md:py-28">
        <div className="max-w-xl">
          <Eyebrow tone="gold">The Gharwali Experience</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.02]">
            <SplitText text="Some Flavours" />
            <br />
            <SplitText text="Take You Home." delay={0.2} className="font-serif italic text-gold" />
          </h2>
          <DrawRule className="mt-10 w-24 text-gold" delay={0.4} />
          <Reveal delay={0.3}>
            <p className="mt-8 font-serif text-xl leading-snug sm:text-2xl text-ivory/90 md:text-[28px]">
              Har ghar ki rasoi mein ek khaas swaad hota hai. Ek aisa swaad jo bachpan ki yaadein, parivaar ki baatein
              aur apno ke saath bitaaye pal yaad dila deta hai.
            </p>
          </Reveal>
          <Reveal delay={0.45}>
            <p className="mt-6 text-base leading-relaxed text-ivory/70 md:text-lg">
              Gharwali बात brings those familiar flavours closer to you.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
