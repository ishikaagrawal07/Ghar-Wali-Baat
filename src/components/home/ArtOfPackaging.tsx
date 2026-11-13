import Image from "next/image";
import { MaskReveal, Parallax, Reveal } from "@/components/motion/primitives";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

// NOTE: this is where an interactive 3D pouch (React Three Fiber + a GLB model) will slot in.
// It needs a properly modelled pouch asset first — we don't fake 360° views with stretched images.

const points = [
  {
    title: "Hygienic packing",
    text: "Snacks are only as good as the way they're handled. Packing happens in a clean space, with care.",
  },
  {
    title: "Secure sealing",
    text: "A good seal keeps the crunch in and the air out, so every pack opens the way it should.",
  },
  {
    title: "Clear identification",
    text: "Every pack carries its name, net weight, batch details and our FSSAI registration.",
  },
  {
    title: "Storage guidance",
    text: "Simple instructions on each pack help you keep your snacks at their best after opening.",
  },
];

export default function ArtOfPackaging() {
  return (
    <section aria-labelledby="packaging" className="overflow-hidden bg-ivory py-24 md:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <MaskReveal from="left" className="relative aspect-[4/5] overflow-hidden rounded-card sm:aspect-[4/3] lg:col-span-6 lg:aspect-[4/5]">
          <Parallax range={40} className="absolute! inset-0 [--parallax-bleed:50px]">
            <Image
              src="/brand/kitchen-packing.png"
              alt="Freshly made snacks being packed by hand into resealable pouches"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[60%_center]"
            />
          </Parallax>
        </MaskReveal>

        <div className="lg:col-span-6">
          <div id="packaging">
            <SectionHeading
              eyebrow="The Art of Packaging"
              title="Freshness Deserves"
              accent="Beautiful Packaging."
              description="The last step in our kitchen is the first thing you see. We treat it with the same care as the recipe itself."
            />
          </div>
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={0.1 + i * 0.1}>
                <div className="border-t border-chocolate/15 pt-5">
                  <span className="font-serif text-lg italic text-gold">0{i + 1}</span>
                  <h3 className="mt-1 font-display text-xl">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-chocolate/65">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
