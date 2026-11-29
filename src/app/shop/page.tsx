import type { Metadata } from "next";
import Link from "next/link";
import { categories, getCategory, products } from "@/data/products";
import { pageMetadata } from "@/lib/seo";
import ProductCard from "@/components/shop/ProductCard";
import { Stagger } from "@/components/motion/primitives";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import StaggerCell from "@/components/shop/StaggerCell";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}): Promise<Metadata> {
  const { category, q } = await searchParams;
  const active = getCategory(category);
  const meta = active
    ? pageMetadata({
        title: `${active.name} — Homemade`,
        description: `${active.blurb} Shop homemade ${active.name.toLowerCase()} from Gharwali बात.`,
        path: `/shop?category=${active.slug}`,
        ...(active.image && { image: { url: active.image, alt: active.name } }),
      })
    : pageMetadata({
        title: "Shop Homemade Namkeen & Snacks",
        description:
          "Shop traditional namkeen, festive specials and chai-time favourites — homemade Indian snacks from Gharwali बात.",
        path: "/shop",
      });
  // Search result pages shouldn't be indexed.
  return q ? { ...meta, robots: { index: false, follow: true } } : meta;
}

const sorts = [
  { key: "featured", label: "Featured" },
  { key: "name", label: "A – Z" },
] as const;

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string; q?: string }>;
}) {
  const { category, sort = "featured", q } = await searchParams;
  const active = getCategory(category);
  const term = q?.trim().toLowerCase();

  let list = active ? products.filter((p) => p.category === active.slug) : products;
  if (term)
    list = list.filter((p) => {
      const c = getCategory(p.category);
      return `${p.name} ${p.hindi} ${p.tagline} ${c?.name} ${c?.short} ${c?.hindi}`.toLowerCase().includes(term);
    });
  // "All" + featured + no search → show the catalogue grouped by collection.
  const grouped = !active && !term && sort === "featured";
  if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));

  const href = (params: { category?: string; sort?: string }) => {
    const sp = new URLSearchParams();
    const c = "category" in params ? params.category : active?.slug;
    const s = params.sort ?? sort;
    if (c) sp.set("category", c);
    if (s !== "featured") sp.set("sort", s);
    const str = sp.toString();
    return str ? `/shop?${str}` : "/shop";
  };

  const chip = (on: boolean) =>
    `whitespace-nowrap rounded-full border px-5 py-2 text-sm transition-colors duration-300 ${
      on ? "border-maroon bg-maroon text-ivory" : "border-chocolate/15 hover:border-maroon hover:text-maroon"
    }`;

  return (
    <>
      <PageHeader eyebrow="Shop" title={active ? active.name : "The Homemade"} accent={active ? undefined : "Collection."}>
        {active
          ? active.blurb
          : "Namkeen, chatpata snacks, achaar and chutneys — made the way Indian homes have always made them."}
      </PageHeader>

      <Container className="py-12 md:py-16">
        <div className="flex flex-col gap-5 border-b border-chocolate/10 pb-8 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0">
            <Link href={href({ category: undefined })} className={chip(!active)} aria-current={!active ? "page" : undefined}>
              All
            </Link>
            {categories.map((c) => (
              <Link key={c.slug} href={href({ category: c.slug })} className={chip(active?.slug === c.slug)} aria-current={active?.slug === c.slug ? "page" : undefined}>
                {c.name}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-chocolate/50">{list.length} products</span>
            <span className="h-4 w-px bg-chocolate/15" aria-hidden />
            {sorts.map((s) => (
              <Link
                key={s.key}
                href={href({ sort: s.key })}
                className={sort === s.key ? "text-maroon underline underline-offset-8" : "text-chocolate/60 hover:text-maroon"}
              >
                {s.label}
              </Link>
            ))}
          </div>
        </div>

        {term && (
          <p className="mt-8 text-chocolate/60">
            Results for “{q}” · <Link href={href({})} className="text-maroon underline underline-offset-4">clear</Link>
          </p>
        )}

        {list.length === 0 ? (
          <p className="py-24 text-center text-chocolate/60">Nothing here yet — try another category.</p>
        ) : grouped ? (
          <div className="mt-6 space-y-20 md:space-y-28">
            {categories.map((c) => {
              const items = list.filter((p) => p.category === c.slug);
              return (
                <section key={c.slug} aria-labelledby={`group-${c.slug}`} className="scroll-mt-32">
                  <div className="flex items-end justify-between gap-6 border-b border-chocolate/10 pb-5 pt-8">
                    <div>
                      <p lang="hi" className="font-hindi text-sm text-maroon md:text-base">
                        {c.hindi}
                      </p>
                      <h2 id={`group-${c.slug}`} className="mt-1 font-display text-3xl md:text-4xl">
                        {c.name} <span className="align-middle text-sm text-chocolate/45">· {items.length}</span>
                      </h2>
                      <p className="mt-2 max-w-xl text-sm text-chocolate/60 max-sm:hidden">{c.blurb}</p>
                    </div>
                    <Link
                      href={href({ category: c.slug })}
                      className="shrink-0 text-[11px] font-medium uppercase tracking-[0.2em] text-maroon underline-offset-8 hover:underline"
                    >
                      View all →
                    </Link>
                  </div>
                  <Stagger className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-3 xl:grid-cols-4">
                    {items.map((p) => (
                      <StaggerCell key={p.slug}>
                        <ProductCard product={p} />
                      </StaggerCell>
                    ))}
                  </Stagger>
                </section>
              );
            })}
          </div>
        ) : (
          <Stagger key={`${active?.slug}-${sort}-${term}`} className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-12 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p) => (
              <StaggerCell key={p.slug}>
                <ProductCard product={p} />
              </StaggerCell>
            ))}
          </Stagger>
        )}
      </Container>
    </>
  );
}
