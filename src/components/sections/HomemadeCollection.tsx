import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/ui/ProductCard";

const products = [
  { name: "Chakli", image: "/brand/products/chakli.png" },
  { name: "Mathri", image: "/brand/products/mathri.png" },
  { name: "Gujiya", image: "/brand/products/gujiya.png" },
  { name: "Potato Chips", image: "/brand/products/potato-chips.png" },
  { name: "Bhujia", image: "/brand/products/bhujia.png" },
  { name: "Masala Peanuts", image: "/brand/products/masala-peanuts.webp" },
  { name: "Bhel Mix", image: "/brand/products/bhel-mix.png" },
  { name: "Namkeen Mix", image: "/brand/products/namkeen-mix.png" },
  { name: "Biscuits", image: "/brand/products/biscuits.png" },
  { name: "Saloni", image: "/brand/products/saloni.png" },
  { name: "Mithi Saloni", image: "/brand/products/mithi-saloni.png" },
  { name: "Soya Sticks", image: "/brand/products/soya-sticks.png" },
];

export default function HomemadeCollection() {
  return (
    <Section id="collection" bg="white">
      <SectionHeading
        eyebrow="Our Homemade Collection"
        heading="Every bowl, a family recipe"
        description="A growing collection of traditional snacks, each one made the way it's always been made — at home, in small batches."
      />
      <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.name} name={product.name} image={product.image} />
        ))}
      </div>
    </Section>
  );
}
