import { Leaf, PackageCheck, Layers } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureCard from "@/components/ui/FeatureCard";

const promises = [
  {
    icon: Leaf,
    title: "No Artificial Preservatives",
    description: "Nothing added that wouldn't be found in a home kitchen.",
  },
  {
    icon: Layers,
    title: "Small Batch",
    description: "Prepared in limited quantities to protect quality and freshness.",
  },
  {
    icon: PackageCheck,
    title: "Freshly Packed",
    description: "Sealed close to preparation, never left sitting on a shelf.",
  },
];

export default function HomemadePromise() {
  return (
    <Section id="promise" bg="white">
      <SectionHeading
        eyebrow="Homemade Promise"
        heading="What we will never compromise on"
      />
      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {promises.map((promise) => (
          <FeatureCard
            key={promise.title}
            icon={promise.icon}
            title={promise.title}
            description={promise.description}
          />
        ))}
      </div>
    </Section>
  );
}
