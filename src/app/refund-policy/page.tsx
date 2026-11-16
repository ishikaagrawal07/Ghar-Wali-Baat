import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

// noindex until the real content is published
export const metadata: Metadata = { title: "Refund Policy", robots: { index: false, follow: true } };

export default function Page() {
  return <ComingSoon eyebrow="Policies" title="Refund Policy" note="Our refund and replacement policy is being finalised and will be published here before online orders open." />;
}
