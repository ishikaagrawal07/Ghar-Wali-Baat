"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { categories, productsIn } from "@/data/products";
import { site } from "@/data/site";
import { useBag, useUI } from "@/lib/shop-context";
import { useOverlay } from "@/lib/use-overlay";
import { EASE } from "@/components/motion/primitives";
import Container from "@/components/ui/Container";
import AnnouncementBar from "./AnnouncementBar";
import { CollectionVisual } from "@/components/shop/ProductVisual";

const links = [
  { label: "Shop All", href: "/shop", mega: true },
  { label: "Namkeen", href: "/shop?category=namkeen" },
  { label: "Snacks", href: "/shop?category=chatpata" },
  { label: "Achaar", href: "/shop?category=achaar" },
  { label: "Chutney", href: "/shop?category=chutney" },
  { label: "Our Story", href: "/our-story" },
  { label: "Contact", href: "/contact" },
];

// Routes that open with a full-bleed dark hero — the nav starts transparent over them.
const HERO_ROUTES = ["/", "/our-story"];

export default function Header() {
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const { count } = useBag();
  const { panel, open, close } = useUI();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  const solid = scrolled || mega || !HERO_ROUTES.includes(pathname);
  const iconBtn =
    "relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 hover:bg-current/10";

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50" onMouseLeave={() => setMega(false)}>
        <motion.div
          initial={false}
          animate={{ height: scrolled ? 0 : 36 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="overflow-hidden"
        >
          <AnnouncementBar />
        </motion.div>

        <div
          className={`relative border-b transition-[background-color,border-color,color] duration-500 ease-(--ease-premium) ${
            solid ? "border-chocolate/10 bg-ivory text-chocolate" : "border-ivory/15 bg-transparent text-ivory"
          }`}
        >
          <Container className="flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
            <div className="flex items-center gap-2 lg:min-w-[180px]">
              <button
                type="button"
                className={`${iconBtn} -ml-2 lg:hidden`}
                aria-label="Open menu"
                onClick={() => open("menu")}
              >
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <Link href="/" aria-label="Gharwali बात — home" className="relative block h-12 w-[106px] lg:h-14 lg:w-[124px]">
                <Image
                  src="/brand/logo/logo-dark.png"
                  alt="Gharwali बात"
                  fill
                  preload
                  sizes="124px"
                  className={`object-contain transition-opacity duration-500 ${solid ? "opacity-100" : "opacity-0"}`}
                />
                <Image
                  src="/brand/logo/logo-light.png"
                  alt=""
                  fill
                  preload
                  sizes="124px"
                  className={`object-contain transition-opacity duration-500 ${solid ? "opacity-0" : "opacity-100"}`}
                />
              </Link>
            </div>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-6 xl:gap-9">
                {links.map((l) => (
                  <li key={l.href} onMouseEnter={() => setMega(!!l.mega)}>
                    {l.mega ? (
                      <button
                        type="button"
                        aria-expanded={mega}
                        onClick={() => setMega((m) => !m)}
                        className="group relative inline-flex items-center gap-1 py-2 text-[13px] tracking-[0.06em]"
                      >
                        {l.label}
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${mega ? "rotate-180" : ""}`}
                          strokeWidth={1.5}
                          aria-hidden
                        />
                        <Underline active={mega} />
                      </button>
                    ) : (
                      <Link href={l.href} className="group relative inline-block py-2 text-[13px] tracking-[0.06em]">
                        {l.label}
                        <Underline active={pathname === l.href} />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-0.5 lg:min-w-[180px] lg:justify-end">
              <button type="button" className={iconBtn} aria-label="Search" onClick={() => open("search")}>
                <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </button>
              <Link href="/account" className={`${iconBtn} max-sm:hidden`} aria-label="Account">
                <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </Link>
              <Link href="/wishlist" className={`${iconBtn} max-sm:hidden`} aria-label="Wishlist">
                <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </Link>
              <button
                type="button"
                className={iconBtn}
                aria-label={`Shopping bag, ${count} item${count === 1 ? "" : "s"}`}
                onClick={() => open("cart")}
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span
                      key={count}
                      initial={{ scale: 0.3, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.3, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 22 }}
                      className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-chocolate"
                    >
                      {count}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </Container>

          {/* Scroll progress — a thin gold thread along the bottom edge */}
          <motion.span
            aria-hidden
            style={{ scaleX: progress }}
            className="absolute inset-x-0 -bottom-px h-px origin-left bg-gold"
          />

          <AnimatePresence>{mega && <MegaMenu onNavigate={() => setMega(false)} />}</AnimatePresence>
        </div>
      </header>

      <MobileMenu open={panel === "menu"} onClose={close} pathname={pathname} />
    </>
  );
}

function Underline({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden
      className={`absolute inset-x-0 bottom-0 h-px origin-left bg-current transition-transform duration-500 ease-(--ease-premium) group-hover:scale-x-100 ${
        active ? "scale-x-100" : "scale-x-0"
      }`}
    />
  );
}

function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="absolute inset-x-0 top-full border-b border-chocolate/10 bg-ivory text-chocolate shadow-[0_24px_48px_-24px_rgba(59,36,22,0.25)]"
    >
      <Container className="grid grid-cols-5 gap-8 py-10">
        <div className="flex flex-col justify-between">
          <div>
            <p className="font-display text-2xl leading-tight">
              Shop the <span className="font-serif italic text-maroon">collection</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-chocolate/65">
              Namkeen, snacks, achaar and chutney — from Indian home kitchens.
            </p>
          </div>
          <Link
            href="/shop"
            onClick={onNavigate}
            className="text-[12px] font-medium uppercase tracking-[0.2em] text-maroon underline-offset-8 hover:underline"
          >
            View all products →
          </Link>
        </div>
        {categories.map((c, i) => (
          <motion.div
            key={c.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.05 + i * 0.05 }}
          >
            <Link href={`/shop?category=${c.slug}`} onClick={onNavigate} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-beige">
                <CollectionVisual
                  image={c.image}
                  category={c.slug}
                  sizes="240px"
                  className="object-cover transition-transform duration-700 ease-(--ease-premium) group-hover:scale-105"
                />
              </div>
              <p className="mt-3 font-display text-lg">{c.name}</p>
              <p className="text-xs text-chocolate/55">{productsIn(c.slug).length} recipes</p>
            </Link>
          </motion.div>
        ))}
      </Container>
    </motion.div>
  );
}

function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  useOverlay(open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-chocolate/40" onClick={onClose} />
          <motion.nav
            aria-label="Mobile"
            role="dialog"
            aria-modal="true"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="absolute inset-y-0 left-0 flex w-[min(88vw,420px)] flex-col bg-ivory text-chocolate"
          >
            <div className="flex h-[72px] items-center justify-between border-b border-chocolate/10 px-5">
              <Image src="/brand/logo/logo-dark.png" alt="Gharwali बात" width={106} height={48} className="h-11 w-auto" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-chocolate/5"
                autoFocus
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <motion.ul
              className="flex-1 overflow-y-auto px-5 py-6"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
            >
              {links.map((l) => (
                <motion.li
                  key={l.href}
                  variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } } }}
                  className="border-b border-chocolate/10"
                >
                  <Link
                    href={l.href}
                    onClick={onClose}
                    className={`block py-4 font-display text-[28px] ${pathname === l.href ? "text-maroon" : ""}`}
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6 } } }}
                className="grid grid-cols-2 gap-3 pt-6"
              >
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/shop?category=${c.slug}`}
                    onClick={onClose}
                    className="rounded-card border border-chocolate/10 px-3 py-3 text-sm"
                  >
                    {c.name}
                  </Link>
                ))}
              </motion.li>
              <motion.li
                variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6 } } }}
                className="flex gap-6 pt-6 text-sm text-chocolate/70"
              >
                <Link href="/account" onClick={onClose}>Account</Link>
                <Link href="/wishlist" onClick={onClose}>Wishlist</Link>
              </motion.li>
            </motion.ul>

            <p lang="hi" className="border-t border-chocolate/10 px-5 py-5 font-hindi text-lg text-maroon">
              {site.tagline}
            </p>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
