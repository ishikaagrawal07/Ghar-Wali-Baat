import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Mukta, Playfair_Display } from "next/font/google";
import { site } from "@/data/site";
import { ShopProvider } from "@/lib/shop-context";
import BrandLoader from "@/components/layout/BrandLoader";
import CartDrawer from "@/components/layout/CartDrawer";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import QuickView from "@/components/layout/QuickView";
import SearchOverlay from "@/components/layout/SearchOverlay";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const mukta = Mukta({
  variable: "--font-mukta",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    images: [{ url: "/brand/hero/hero-chakli-clean.jpg", width: 1672, height: 941, alt: "Homemade chakli, namkeen and bhujia" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#701f32",
};

// Marks the session as "seen" so the brand loader only plays on the first visit.
const loaderScript = `try{if(sessionStorage.getItem('gwb-seen'))document.documentElement.dataset.seen='1';else sessionStorage.setItem('gwb-seen','1')}catch(e){}`;

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/logo/logo-dark.png`,
  slogan: site.taglineLatin,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${playfair.variable} ${cormorant.variable} ${dmSans.variable} ${mukta.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
      </head>
      <body className="min-h-screen bg-ivory font-sans text-chocolate antialiased">
        <BrandLoader />
        <ShopProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-card focus:bg-ivory focus:px-4 focus:py-2"
          >
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
          <QuickView />
        </ShopProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
      </body>
    </html>
  );
}
