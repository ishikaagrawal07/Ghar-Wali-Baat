import Image from "next/image";
import { site } from "@/data/site";
import { InstagramIcon } from "@/components/icons/brand";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const rowA = [
  "/brand/products/chakli.png",
  "/brand/kitchen-peek/peek-1.jpeg",
  "/brand/products/gujiya.png",
  "/brand/products/bhel-mix.png",
  "/brand/kitchen-peek/peek-4.jpeg",
  "/brand/products/masala-peanuts.webp",
  "/brand/products/saloni.png",
];
const rowB = [
  "/brand/products/bhujia.png",
  "/brand/kitchen-peek/peek-3.jpeg",
  "/brand/products/mithi-saloni.png",
  "/brand/products/namkeen-mix.png",
  "/brand/kitchen-peek/peek-5.jpeg",
  "/brand/products/mathri.png",
  "/brand/products/soya-sticks.png",
];

function Row({ images, reverse }: { images: string[]; reverse?: boolean }) {
  // The list is rendered twice so the -50% translate loops seamlessly.
  return (
    <div className="flex overflow-hidden">
      <div className={`marquee flex w-max gap-4 pr-4 ${reverse ? "marquee--reverse" : ""}`}>
        {[...images, ...images].map((src, i) => (
          <div key={i} className="group relative h-52 w-52 shrink-0 overflow-hidden rounded-card bg-beige md:h-64 md:w-64" aria-hidden={i >= images.length}>
            <Image
              src={src}
              alt=""
              fill
              sizes="256px"
              className="object-cover transition-transform duration-700 ease-(--ease-premium) group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function InstagramGallery() {
  return (
    <section aria-labelledby="instagram" className="overflow-hidden bg-ivory py-24 md:py-32">
      <Container className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div id="instagram">
          <SectionHeading eyebrow="Instagram" title="A Little Taste" accent="Of Gharwali Baat." />
        </div>
        {site.social.instagram ? (
          <Button href={site.social.instagram} variant="outline" arrow>
            Follow on Instagram
          </Button>
        ) : (
          <p className="inline-flex items-center gap-3 text-sm text-chocolate/55">
            <InstagramIcon className="h-5 w-5 text-maroon" /> Our Instagram is launching soon
          </p>
        )}
      </Container>
      <div className="marquee-group mt-14 space-y-4" style={{ ["--marquee-duration" as string]: "70s" }}>
        <Row images={rowA} />
        <Row images={rowB} reverse />
      </div>
    </section>
  );
}
