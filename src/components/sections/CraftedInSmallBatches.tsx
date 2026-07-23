import Section from "@/components/ui/Section";
import StoryBlock from "@/components/ui/StoryBlock";

export default function CraftedInSmallBatches() {
  return (
    <Section id="small-batches" bg="white">
      <StoryBlock
        eyebrow="Crafted in Small Batches"
        heading="Quality over quantity, always"
        paragraphs={[
          "We prepare in small batches on purpose — it's the only way to keep every product tasting the way it should.",
          "Slower, smaller, and more careful than a factory line would ever allow.",
        ]}
        image="/brand/kitchen-packing.png"
        imageAlt="A Gharwali बात kitchen artisan packing fresh snacks into kraft pouches"
      />
    </Section>
  );
}
