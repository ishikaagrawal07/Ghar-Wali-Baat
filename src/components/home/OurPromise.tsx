import { LineArt, Reveal } from "@/components/motion/primitives";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

// Copy is intentionally free of unverified claims (no "organic", "preservative-free", etc.).
const promises = [
  {
    title: "Authentic Indian Taste",
    text: "Recipes from Indian home kitchens, made the way families have always made them.",
    art: [
      "M10 32 A22 22 0 0 0 54 32 Z",
      "M5 32h5M54 32h5",
      "M24 22c-3-4 3-6 0-10",
      "M32 20c-3-4 3-6 0-10",
      "M40 22c-3-4 3-6 0-10",
      "M24 58h16",
    ],
  },
  {
    title: "Carefully Selected Ingredients",
    text: "We choose what goes into every batch with the same care you would for your own family.",
    art: [
      "M12 52C12 30 28 14 52 12c-2 24-18 40-40 40Z",
      "M12 52L42 22",
      "M24 40l-1-9",
      "M31 33l-1-9",
      "M24 40l9 1",
      "M31 33l9 1",
    ],
  },
  {
    title: "Hygienic Preparation",
    text: "Clean kitchens, clean hands and careful handling at every step of the way.",
    art: [
      "M32 8c8 12 14 20 14 29a14 14 0 0 1-28 0c0-9 6-17 14-29Z",
      "M25 38a7 7 0 0 0 7 7",
      "M52 10v8M48 14h8",
      "M12 46v6M9 49h6",
    ],
  },
  {
    title: "Packed With Love",
    text: "Sealed with care so every pack reaches you the way it left our kitchen.",
    art: [
      "M18 12h28l4 42a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4l4-42Z",
      "M17 21h30",
      "M32 47c-6-4-9-7-9-10.5a4.5 4.5 0 0 1 9-1.5 4.5 4.5 0 0 1 9 1.5C41 40 38 43 32 47Z",
    ],
  },
];

export default function OurPromise() {
  return (
    <section aria-labelledby="promise" className="bg-beige py-24 md:py-32">
      <Container>
        <div id="promise" className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <SectionHeading eyebrow="Our Promise" title="Made With Love." accent="Packed With Care." />
          <Reveal delay={0.2}>
            <p className="max-w-md text-base leading-relaxed text-chocolate/70 md:text-[17px] lg:ml-auto">
              Four things we hold ourselves to with every batch — because the taste of home is built on trust.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 border-t border-chocolate/15 lg:mt-20 lg:grid-cols-4">
          {promises.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.12}
              className={`border-b border-chocolate/15 px-3 py-7 sm:px-6 sm:py-10 lg:border-b-0 lg:px-8 lg:py-12 ${
                i > 0 ? "lg:border-l" : "lg:pl-0"
              } ${i % 2 === 1 ? "border-l" : "max-sm:pl-0"}`}
            >
              <div className="flex items-start justify-between">
                <LineArt paths={p.art} delay={0.2 + i * 0.12} className="h-11 w-11 text-maroon sm:h-16 sm:w-16" />
                <span className="font-serif text-lg italic text-gold sm:text-2xl">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-display text-lg leading-snug sm:mt-8 sm:text-2xl">{p.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-chocolate/65 sm:mt-3 sm:text-sm">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
