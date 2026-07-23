import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import TestimonialCard from "@/components/ui/TestimonialCard";

// Placeholder quotes — swap for real customer stories once collected.
const testimonials = [
  {
    quote: "It tastes exactly like my mother used to make. That's rare to find anywhere.",
    name: "Aditi K.",
    location: "Mumbai",
  },
  {
    quote: "You can tell it's made with care — nothing about it feels mass produced.",
    name: "Rohan M.",
    location: "Delhi",
  },
  {
    quote: "Our festival table isn't complete without their chakli anymore.",
    name: "Priya S.",
    location: "Pune",
  },
];

export default function CustomerStories() {
  return (
    <Section id="stories">
      <SectionHeading eyebrow="Customer Stories" heading="Homes that trust us" />
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <TestimonialCard key={t.name + t.location} {...t} />
        ))}
      </div>
    </Section>
  );
}
