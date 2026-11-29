import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, getCategory, getProduct, products, productsIn } from "@/data/products";
import { site } from "@/data/site";
import { jsonLd, pageMetadata } from "@/lib/seo";
import AddToBag from "@/components/shop/AddToBag";
import ProductVisual from "@/components/shop/ProductVisual";
import ProductCard from "@/components/shop/ProductCard";
import { MaskReveal, Reveal, SplitText } from "@/components/motion/primitives";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({
    title: `${product.name} (${product.hindi}) — Homemade`,
    description: `${product.tagline} ${product.description}`.slice(0, 160),
    path: `/shop/${product.slug}`,
    ...(product.image && { image: { url: product.image, alt: `${product.name} by Gharwali बात` } }),
  });
}

function Pending() {
  return <span className="italic text-chocolate/45">To be confirmed</span>;
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);

  const details: { label: string; value: React.ReactNode }[] = [
    { label: "Ingredients", value: product.ingredients ?? <Pending /> },
    { label: "Allergen information", value: product.allergens ?? <Pending /> },
    { label: "Net weight", value: product.weight ?? <Pending /> },
    { label: "MRP", value: product.price !== null ? `${formatPrice(product.price)} (incl. of all taxes)` : <Pending /> },
    { label: "Storage instructions", value: product.storage ?? <Pending /> },
    { label: "Shelf life", value: product.shelfLife ?? <Pending /> },
    {
      label: "Nutritional information",
      value: product.nutrition ? (
        <ul className="space-y-1">
          {product.nutrition.map((n) => (
            <li key={n.label} className="flex justify-between gap-6">
              <span>{n.label}</span>
              <span className="tabular-nums">{n.value}</span>
            </li>
          ))}
        </ul>
      ) : (
        <span className="italic text-chocolate/45">Available soon</span>
      ),
    },
    { label: "FSSAI Reg. No.", value: <span className="tabular-nums">{site.fssai}</span> },
    { label: "Delivery", value: "Delivery timelines and charges will be shown at checkout." },
  ];

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${site.url}/shop` },
      { "@type": "ListItem", position: 3, name: category?.name, item: `${site.url}/shop?category=${category?.slug}` },
      { "@type": "ListItem", position: 4, name: product.name, item: `${site.url}/shop/${product.slug}` },
    ],
  };

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    url: `${site.url}/shop/${product.slug}`,
    category: category?.name,
    name: product.name,
    ...(product.image && { image: `${site.url}${product.image}` }),
    description: product.description,
    brand: { "@type": "Brand", name: site.name },
    ...(product.price !== null && {
      offers: { "@type": "Offer", priceCurrency: "INR", price: product.price, availability: "https://schema.org/InStock" },
    }),
  };

  return (
    <>
      <Container className="pb-24 pt-32 md:pt-40">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs uppercase tracking-[0.2em] text-chocolate/50">
          <Link href="/shop" className="hover:text-maroon">Shop</Link>
          <span className="mx-3">/</span>
          <Link href={`/shop?category=${category?.slug}`} className="hover:text-maroon">{category?.name}</Link>
          <span className="mx-3">/</span>
          <span className="text-chocolate">{product.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <MaskReveal className="relative aspect-square overflow-hidden rounded-card bg-beige">
              <ProductVisual image={product.image} category={product.category} name={product.name} hindi={product.hindi} serial={productsIn(product.category).findIndex((p) => p.slug === product.slug) + 1} alt={`${product.name} by Gharwali बात`} preload sizes="(min-width: 1024px) 50vw, 100vw" />
            </MaskReveal>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-maroon">{category?.name}</p>
            <h1 className="mt-4 font-display text-[clamp(2.75rem,5vw,4.5rem)] leading-none">
              <SplitText text={product.name} trigger="mount" />
            </h1>
            <p lang="hi" className="mt-3 font-hindi text-2xl text-maroon/80">{product.hindi}</p>
            <Reveal delay={0.2}>
              <p className="mt-6 font-serif text-2xl italic leading-snug text-chocolate/85">{product.tagline}</p>
              <p className="mt-5 leading-relaxed text-chocolate/70">{product.description}</p>
              <p className="mt-8 flex items-baseline gap-4">
                <span className={product.price === null ? "italic text-chocolate/55" : "font-display text-3xl"}>
                  {formatPrice(product.price)}
                </span>
                {product.weight && <span className="text-sm text-chocolate/55">{product.weight}</span>}
              </p>
              <div className="mt-8">
                <AddToBag slug={product.slug} name={product.name} />
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <dl className="mt-14 divide-y divide-chocolate/10 border-y border-chocolate/10">
                {details.map((d) => (
                  <div key={d.label} className="grid gap-2 py-4 text-sm sm:grid-cols-[200px_1fr]">
                    <dt className="text-[11px] font-medium uppercase tracking-[0.2em] text-chocolate/55">{d.label}</dt>
                    <dd className="text-chocolate/80">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <section className="border-t border-chocolate/10 bg-beige py-20 md:py-28">
          <Container>
            <SectionHeading eyebrow="You may also like" title="More from" accent={`${category?.name}.`} />
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-12 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(productLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd)} />
    </>
  );
}
