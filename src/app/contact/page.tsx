import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/icons/brand";
import ContactForm from "@/components/shop/ContactForm";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description: "Get in touch with Gharwali बात — questions about orders, feedback on our snacks, or partnerships.",
  path: "/contact",
});

export default function ContactPage() {
  const wa = whatsappLink();
  const rows = [
    { icon: WhatsAppIcon, label: "WhatsApp", value: wa ? "Chat with us" : null, href: wa },
    { icon: Mail, label: "Email", value: site.contact.email, href: site.contact.email ? `mailto:${site.contact.email}` : null },
    { icon: Phone, label: "Phone", value: site.contact.phone, href: site.contact.phone ? `tel:${site.contact.phone}` : null },
  ];

  return (
    <>
      <PageHeader eyebrow="Contact" title="We'd love to" accent="hear from you.">
        Questions about an order, feedback on a recipe, or a story about the snack that reminded you of home — write to us.
      </PageHeader>
      <Container className="grid gap-16 py-16 md:py-24 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-8">
          <ul className="space-y-5">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4 border-b border-chocolate/10 pb-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-chocolate/15 text-maroon">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-chocolate/50">{label}</p>
                  {href && value ? (
                    <a href={href} className="text-chocolate hover:text-maroon">{value}</a>
                  ) : (
                    <p className="italic text-chocolate/45">Coming soon</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="text-sm text-chocolate/55">
            FSSAI Reg. No. <span className="tabular-nums text-chocolate">{site.fssai}</span>
          </p>
        </div>
        <ContactForm />
      </Container>
    </>
  );
}
