import Image from "next/image";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const photos = [
  { src: "/brand/kitchen-peek/peek-1.jpeg", alt: "A corner of the Gharwali बात kitchen with spice jars and a coffee press" },
  { src: "/brand/kitchen-peek/peek-2.jpeg", alt: "The Gharwali बात kitchen stovetop with jars and fresh herbs on open shelves" },
  { src: "/brand/kitchen-peek/peek-3.jpeg", alt: "Hand-painted storage jars and mugs on the Gharwali बात kitchen shelf" },
  { src: "/brand/kitchen-peek/peek-4.jpeg", alt: "The Gharwali बात kitchen stove with a pressure cooker on the go" },
  { src: "/brand/kitchen-peek/peek-5.jpeg", alt: "A cosy chai corner in the Gharwali बात kitchen" },
];

export default function FollowOurJourney() {
  return (
    <Section id="journey" bg="white">
      <SectionHeading
        eyebrow="Follow Our Journey"
        heading="A peek into the kitchen"
      />
      <div className="mt-14 grid grid-cols-3 gap-3 md:grid-cols-5">
        {photos.map((photo) => (
          <div
            key={photo.src}
            className="group relative aspect-square overflow-hidden rounded-card border border-brown/10"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 768px) 20vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Button href="#" variant="outline">
          Follow on Instagram
        </Button>
      </div>
    </Section>
  );
}
