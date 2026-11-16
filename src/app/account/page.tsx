import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

// noindex until the real content is published
export const metadata: Metadata = { title: "Your Account", robots: { index: false, follow: true } };

export default function Page() {
  return <ComingSoon eyebrow="Account" title="Your Account" note="Customer accounts — order history, saved addresses and order tracking — arrive together with online checkout. Your bag and wishlist are already saved on this device." />;
}
