import {
  Home,
  Leaf,
  UtensilsCrossed,
  PackageCheck,
  Clock,
  Truck,
  Gem,
  ShieldCheck,
} from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureCard from "@/components/ui/FeatureCard";

const values = [
  {
    icon: Home,
    title: "Homemade",
    description:
      "Recipes and processes rooted in real home kitchens, never a factory line.",
  },
  {
    icon: Leaf,
    title: "Honest Ingredients",
    description:
      "No shortcuts, no unnecessary additives — only ingredients you'd recognize.",
  },
  {
    icon: UtensilsCrossed,
    title: "Authentic Taste",
    description:
      "The same taste your grandmother's kitchen made — in every single bite.",
  },
  {
    icon: PackageCheck,
    title: "Premium Packaging",
    description:
      "Sealed with care, so it reaches you exactly as fresh as it left our kitchen.",
  },
  {
    icon: Clock,
    title: "Freshly Prepared",
    description: "Made in small batches, never mass produced.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description:
      "Packed and dispatched quickly, so freshness never has to wait.",
  },
  {
    icon: Gem,
    title: "Premium Quality",
    description:
      "Every product is crafted and checked with the same care, batch after batch.",
  },
  {
    icon: ShieldCheck,
    title: "Trust",
    description: "Every claim is backed, and every promise is kept.",
  },
];

export default function WhyGharwaliBaat() {
  return (
    <Section id="why-gharwali-baat">
      <SectionHeading
        eyebrow="Why Gharwali बात"
        heading="A brand built on trust, not shortcuts"
        hindi="भरोसे पर बना एक ब्रांड, शॉर्टकट पर नहीं"
      />
      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((value) => (
          <FeatureCard
            key={value.title}
            icon={value.icon}
            title={value.title}
            description={value.description}
          />
        ))}
      </div>
    </Section>
  );
}
