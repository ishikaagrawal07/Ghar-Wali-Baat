import Section from "@/components/ui/Section";
import StoryBlock from "@/components/ui/StoryBlock";

export default function MeetOurKitchen() {
  return (
    <Section id="kitchen">
      <StoryBlock
        reverse
        eyebrow="Meet Our Kitchen"
        heading="The hands behind every batch"
        paragraphs={[
          "Behind every product is a home kitchen and the people who run it — not a production line.",
          "We keep our process small and close, so every batch can be watched, tasted, and cared for the way it would be at home.",
        ]}
        image="/brand/logo-transparent.png"
        imageAlt="Gharwali बात"
        imageFit="contain"
      />
    </Section>
  );
}
