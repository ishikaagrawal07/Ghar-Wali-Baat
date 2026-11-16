import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

// noindex until the real content is published
export const metadata: Metadata = { title: "Shipping Policy", robots: { index: false, follow: true } };

export default function Page() {
  return <ComingSoon eyebrow="Policies" title="Shipping Policy" note="Our shipping policy is being finalised alongside online checkout and will be published here before orders open." />;
}
