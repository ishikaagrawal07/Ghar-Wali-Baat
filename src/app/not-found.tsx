import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-beige pb-20 pt-40">
      <Container className="flex flex-col items-center text-center">
        <Image src="/brand/logo/emblem-dark.png" alt="" width={584} height={303} className="h-auto w-28 opacity-90" />
        <p className="mt-8 text-[11px] uppercase tracking-[0.28em] text-maroon">Page not found</p>
        <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-tight">
          This plate is <span className="font-serif italic text-maroon">empty.</span>
        </h1>
        <p className="mt-4 max-w-md text-chocolate/65">
          The page you were looking for has wandered off. Let&apos;s get you back to something delicious.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/" arrow>
            Back home
          </Button>
          <Button href="/shop" variant="outline">
            Shop the collection
          </Button>
        </div>
      </Container>
    </section>
  );
}
