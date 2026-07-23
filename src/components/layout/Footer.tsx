import Image from "next/image";
import { Camera, MessageCircle } from "lucide-react";
import Container from "@/components/ui/Container";

const sitemap = [
  { label: "About", href: "/about" },
  { label: "Our Story", href: "/our-story" },
  { label: "Products", href: "/products" },
  { label: "Recipes", href: "/recipes" },
  { label: "Partner", href: "/partner" },
  { label: "Contact", href: "/contact" },
];

const legal = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="border-t border-brown/10 bg-white">
      <Container className="grid gap-12 py-16 md:grid-cols-3">
        <div className="space-y-4">
          <Image
            src="/brand/logo-transparent.png"
            alt="Gharwali बात"
            width={160}
            height={53}
            className="h-10 w-auto"
          />
          <p className="max-w-sm font-body text-sm leading-relaxed text-text/70">
            Bringing the authentic taste of Indian homes to families who
            believe that homemade is always better.
          </p>
          <div className="flex gap-4 pt-2">
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brown/15 text-brown/70 transition-colors hover:border-orange hover:text-orange"
            >
              <Camera className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href="#"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brown/15 text-brown/70 transition-colors hover:border-orange hover:text-orange"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-brown/50">
            Explore
          </h4>
          <ul className="mt-4 space-y-3">
            {sitemap.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-body text-sm text-text/70 transition-colors hover:text-orange"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-brown/50">
            Legal
          </h4>
          <ul className="mt-4 space-y-3">
            {legal.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-body text-sm text-text/70 transition-colors hover:text-orange"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-brown/10 py-6">
        <Container>
          <p className="font-body text-xs text-text/50">
            &copy; {new Date().getFullYear()} Gharwali बात. Homemade with love.
          </p>
        </Container>
      </div>
    </footer>
  );
}
