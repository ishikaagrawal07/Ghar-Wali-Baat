import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return <ComingSoon eyebrow="Policies" title="Privacy Policy" note="Our privacy policy is being finalised and will be published here before online orders open." />;
}
