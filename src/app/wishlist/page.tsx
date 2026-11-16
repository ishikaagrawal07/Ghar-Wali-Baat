import type { Metadata } from "next";
import WishlistGrid from "@/components/shop/WishlistGrid";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false, follow: true } };

export default function WishlistPage() {
  return (
    <>
      <PageHeader eyebrow="Wishlist" title="Saved for" accent="later." />
      <Container className="py-16 md:py-20">
        <WishlistGrid />
      </Container>
    </>
  );
}
