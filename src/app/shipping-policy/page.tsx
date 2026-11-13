import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "Shipping Policy" };

export default function Page() {
  return <ComingSoon eyebrow="Policies" title="Shipping Policy" note="Our shipping policy is being finalised alongside online checkout and will be published here before orders open." />;
}
