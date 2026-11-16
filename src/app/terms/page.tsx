import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

// noindex until the real content is published
export const metadata: Metadata = { title: "Terms & Conditions", robots: { index: false, follow: true } };

export default function Page() {
  return <ComingSoon eyebrow="Policies" title="Terms & Conditions" note="Our terms and conditions are being finalised and will be published here before online orders open." />;
}
