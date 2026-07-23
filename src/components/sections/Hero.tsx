import HeroCarousel from "@/components/ui/HeroCarousel";

// Slides with dense edge-to-edge text/badges use "contain" so nothing is ever cropped;
// clean product photography uses "cover" for a true full-bleed look.
const slides = [
  { src: "/brand/hero/hero-1.png", alt: "A spread of Gharwali बात homemade snacks — chakli, namkeen, mathri and more, made with love in small batches", fit: "contain" as const },
  { src: "/brand/hero/hero-4.png", alt: "A plate of golden chakli with bowls of bhel mix and namkeen in the background" },
];

export default function Hero() {
  return (
    <section className="relative aspect-[4/3] w-full overflow-hidden bg-brown sm:aspect-[16/9] md:aspect-auto md:min-h-screen">
      <HeroCarousel slides={slides} />
    </section>
  );
}
