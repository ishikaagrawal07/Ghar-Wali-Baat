import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons/brand";
import { Reveal, SplitText } from "@/components/motion/primitives";
import Container from "@/components/ui/Container";
import NewsletterForm from "./NewsletterForm";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About Us", href: "/our-story" },
  { label: "Contact", href: "/contact" },
  { label: "FAQs", href: "/faqs" },
];

const policies = [
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund Policy", href: "/refund-policy" },
];

const heading = "text-[11px] font-medium uppercase tracking-[0.28em] text-gold";
const link = "text-sm text-ivory/70 transition-colors duration-300 hover:text-ivory";

export default function Footer() {
  const wa = whatsappLink();
  const support = [
    { icon: WhatsAppIcon, label: "WhatsApp", value: site.contact.whatsapp ? "Chat with us" : null, href: wa },
    { icon: Mail, label: "Email", value: site.contact.email, href: site.contact.email ? `mailto:${site.contact.email}` : null },
    { icon: Phone, label: "Phone", value: site.contact.phone, href: site.contact.phone ? `tel:${site.contact.phone}` : null },
  ];
  const socials = [
    { icon: InstagramIcon, label: "Instagram", href: site.social.instagram },
    { icon: FacebookIcon, label: "Facebook", href: site.social.facebook },
  ];

  return (
    <footer className="relative overflow-hidden bg-maroon text-ivory">
      {/* Newsletter */}
      <Container className="grid gap-10 border-b border-gold/25 py-16 md:py-24 lg:grid-cols-2 lg:items-end">
        <div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.08]">
            <SplitText text="Stay Connected With" />
            <br />
            <SplitText text="The Taste Of Home." delay={0.2} className="font-serif italic text-gold" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-5 max-w-md text-ivory/70">
              Get delicious updates, new launches and special offers delivered straight to your inbox.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.3}>
          <NewsletterForm />
        </Reveal>
      </Container>

      <Container className="grid grid-cols-2 gap-x-6 gap-y-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="col-span-2 space-y-5 lg:col-span-1">
          <Image src="/brand/logo/logo-light.png" alt="Gharwali बात" width={1427} height={645} sizes="160px" className="h-16 w-auto" />
          <p lang="hi" className="font-hindi text-xl text-gold">
            {site.tagline}
          </p>
          <p className="max-w-xs text-sm leading-relaxed text-ivory/65">
            Bringing the authentic taste of Indian homes to families who believe that homemade is always better.
          </p>
          <div className="flex gap-3 pt-1">
            {socials.map(({ icon: Icon, label, href }) =>
              href ? (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ) : (
                <span
                  key={label}
                  title={`${label} — coming soon`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/35"
                >
                  <Icon className="h-4 w-4" />
                  <span className="sr-only">{label} — coming soon</span>
                </span>
              )
            )}
          </div>
        </div>

        <nav aria-label="Footer">
          <h3 className={heading}>Explore</h3>
          <ul className="mt-5 space-y-3">
            {navigation.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={link}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Policies">
          <h3 className={heading}>Policies</h3>
          <ul className="mt-5 space-y-3">
            {policies.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={link}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 lg:col-span-1">
          <h3 className={heading}>Customer Support</h3>
          <ul className="mt-5 space-y-4">
            {support.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-3 text-sm">
                <Icon className="h-4 w-4 shrink-0 text-gold" />
                {href && value ? (
                  <a href={href} className={link}>
                    {value}
                  </a>
                ) : (
                  <span className="text-ivory/45">
                    {label} <span className="italic">· coming soon</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-gold/25">
        <Container className="flex flex-col gap-3 py-6 text-xs text-ivory/55 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.domain}. Homemade with love.</p>
          <p>
            <span className="text-gold">FSSAI</span> Reg. No.{" "}
            <span className="tabular-nums tracking-wider text-ivory/80">{site.fssai}</span>
          </p>
        </Container>
      </div>
    </footer>
  );
}
