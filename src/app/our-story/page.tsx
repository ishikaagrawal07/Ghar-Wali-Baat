import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { DrawRule, MaskReveal, Parallax, Reveal, SplitText } from "@/components/motion/primitives";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading, { Eyebrow } from "@/components/ui/SectionHeading";

export const metadata: Metadata = pageMetadata({
  title: "Our Story",
  description:
    "Gharwali बात was born from the love of homemade taste — traditional Indian recipes, prepared with care and packed with love.",
  path: "/our-story",
});

const chapters = [
  {
    eyebrow: "Where it begins",
    title: "Every recipe has a kitchen behind it.",
    text: "A grandmother's festival table. A mother's evening chai. The tin of namkeen that was always full when guests arrived. These are the kitchens our recipes come from — and the feeling we want every pack to carry.",
    image: "/brand/kitchen-preparing.png",
    alt: "A home cook arranging freshly made snacks on a wooden table",
  },
  {
    eyebrow: "How we work",
    title: "Small batches. Careful hands.",
    text: "We prepare in small quantities so every batch can be watched, tasted and cared for — the way food is cared for at home. Clean kitchens and careful handling are not extras for us; they are where trust begins.",
    image: "/brand/kitchen-packing.png",
    alt: "Snacks being packed by hand into resealable pouches",
  },
];

const values = [
  { title: "Authenticity", text: "Recipes that are inherited, not invented." },
  { title: "Care", text: "Every batch handled the way you would at home." },
  { title: "Honesty", text: "We only say what we can stand behind." },
  { title: "Warmth", text: "Food that feels like being welcomed home." },
];

export default function OurStoryPage() {
  return (
    <>
      <section className="relative flex min-h-[88svh] items-end overflow-hidden bg-chocolate pb-20 text-ivory md:pb-28">
        <Parallax range={80} className="absolute! inset-0 [--parallax-bleed:100px]">
          <Image src="/brand/hero/hero-chakli-clean.jpg" alt="" fill preload sizes="100vw" className="object-cover object-[70%_center]" />
        </Parallax>
        <div className="absolute inset-0 bg-linear-to-t from-chocolate via-chocolate/60 to-chocolate/20" />
        <Container className="relative">
          <Eyebrow tone="gold">Our Story</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.75rem,7vw,6rem)] leading-[1]">
            <SplitText text="Born From The Love" trigger="mount" delay={0.2} />
            <br />
            <SplitText text="Of Homemade Taste." trigger="mount" delay={0.45} className="font-serif italic text-gold" />
          </h1>
        </Container>
      </section>

      <section className="bg-ivory py-24 md:py-32">
        <Container className="max-w-4xl text-center">
          <Reveal>
            <p className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-snug text-chocolate/90">
              In Indian homes, food is how we celebrate, how we welcome and how we say{" "}
              <span className="italic text-maroon">“I care”</span> without a word. Gharwali बात exists to bring that
              feeling to modern homes that miss it.
            </p>
          </Reveal>
          <DrawRule className="mx-auto mt-12 w-24 text-gold" delay={0.3} />
        </Container>
      </section>

      {chapters.map((c, i) => (
        <section key={c.title} className={i % 2 ? "bg-beige py-20 md:py-28" : "bg-ivory py-20 md:py-28"}>
          <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <MaskReveal from={i % 2 ? "right" : "left"} className={`relative aspect-[4/3] overflow-hidden rounded-card ${i % 2 ? "lg:order-2" : ""}`}>
              <Image src={c.image} alt={c.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </MaskReveal>
            <div>
              <SectionHeading eyebrow={c.eyebrow} title={c.title} />
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-lg leading-relaxed text-chocolate/70 md:text-[17px]">{c.text}</p>
              </Reveal>
            </div>
          </Container>
        </section>
      ))}

      <section className="bg-ivory py-24 md:py-32">
        <Container>
          <SectionHeading eyebrow="What we stand for" title="Small promises," accent="kept every day." />
          <div className="mt-12 grid grid-cols-2 gap-x-6 border-t border-chocolate/15 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1} className="border-b border-chocolate/15 py-8 sm:pr-8 lg:border-b-0">
                <span className="font-serif text-xl italic text-gold">0{i + 1}</span>
                <h3 className="mt-2 font-display text-2xl">{v.title}</h3>
                <p className="mt-2 text-sm text-chocolate/65">{v.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <Button href="/shop" arrow>
              Explore Our Collection
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
