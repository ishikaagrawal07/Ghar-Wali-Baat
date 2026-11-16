import type { Metadata } from "next";
import ComingSoon from "@/components/ui/ComingSoon";

// noindex until the real content is published
export const metadata: Metadata = { title: "Frequently Asked Questions", robots: { index: false, follow: true } };

export default function Page() {
  return <ComingSoon eyebrow="Help" title="Frequently Asked Questions" note="We're putting together answers to the questions we hear most — about orders, delivery and our snacks. They'll be here soon." />;
}
