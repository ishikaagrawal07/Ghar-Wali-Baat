import Image from "next/image";
import { Parallax, Reveal } from "@/components/motion/primitives";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

// Three kitchen photographs drift at different speeds for a layered, editorial collage.
const collage = [
  { src: "/brand/kitchen-peek/peek-3.jpeg", alt: "Hand-painted storage jars on a kitchen shelf", range: 30, cls: "left-0 top-10 w-[46%]" },
  { src: "/brand/kitchen-peek/peek-5.jpeg", alt: "A cosy chai corner in the kitchen", range: 70, cls: "right-0 top-0 w-[44%]" },
  { src: "/brand/kitchen-peek/peek-2.jpeg", alt: "A stovetop with jars and fresh herbs on open shelves", range: 110, cls: "left-[24%] bottom-0 w-[42%]" },
];

export default function OurStoryTeaser() {
  return (
    <section aria-labelledby="our-story" className="overflow-hidden bg-ivory py-20 md:py-36">
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <div id="our-story">
            <SectionHeading eyebrow="Our Story" title="Born From The Love" accent="Of Homemade Taste." />
          </div>
          <Reveal delay={0.2}>
            <div className="mt-8 max-w-lg space-y-5 leading-relaxed text-chocolate/70 md:text-[17px]">
              <p>
                In Indian homes, food has always been more than food. It is how we celebrate, how we welcome guests and
                how we say <span className="font-serif text-xl italic text-maroon">“I care”</span> without saying a word.
              </p>
              <p>
                Gharwali बात began with a simple wish: to bring those recipes — the ones made in family kitchens for
                festivals, for evening chai, for no reason at all — to modern homes that miss them.
              </p>
              <p>Prepared with care, handled with clean hands and packed with love. Just like home.</p>
            </div>
          </Reveal>
          <Reveal delay={0.35} className="mt-10">
            <Button href="/our-story" variant="outline" arrow>
              Read our story
            </Button>
          </Reveal>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:hidden">
          {collage.map((c) => (
            <div key={c.src} className="relative aspect-[3/4] overflow-hidden rounded-card">
              <Image src={c.src} alt={c.alt} fill sizes="33vw" className="object-cover" />
            </div>
          ))}
        </div>

        <div className="relative hidden h-[620px] sm:block">
          <span aria-hidden lang="hi" className="pointer-events-none absolute -right-2 bottom-10 font-hindi text-[140px] leading-none text-beige">
            घर
          </span>
          {collage.map((c) => (
            <Parallax key={c.src} clip={false} range={c.range} className={`absolute! aspect-[3/4] [--parallax-bleed:0px] ${c.cls}`}>
              <div className="relative h-full overflow-hidden rounded-card shadow-[0_30px_60px_-30px_rgba(59,36,22,0.45)]">
                <Image src={c.src} alt={c.alt} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
              </div>
            </Parallax>
          ))}
        </div>
      </Container>
    </section>
  );
}
