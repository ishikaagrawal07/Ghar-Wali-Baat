import Section from "@/components/ui/Section";
import StoryBlock from "@/components/ui/StoryBlock";

export default function TraditionalRecipes() {
  return (
    <Section id="recipes">
      <StoryBlock
        eyebrow="Traditional Recipes"
        heading="Recipes passed down, not invented"
        paragraphs={[
          "Every recipe at Gharwali बात has a home behind it — a grandmother's kitchen, a festival table, a family that has made it the same way for generations.",
          "We don't chase trends. We preserve what already works, and prepare it with the same care it was always made with.",
        ]}
        image="/brand/kitchen-preparing.png"
        imageAlt="A Gharwali बात kitchen artisan hand-plating a traditional recipe"
      />
    </Section>
  );
}
