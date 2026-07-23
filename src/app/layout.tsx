import type { Metadata } from "next";
import { Playfair_Display, Poppins, Mukta } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const mukta = Mukta({
  variable: "--font-mukta",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Gharwali बात | जहाँ स्वाद मिले घर जैसा",
  description:
    "Gharwali बात is a premium homemade Indian snacks brand — traditional family recipes, honest ingredients, and the warmth of a home kitchen, freshly prepared in small batches.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${poppins.variable} ${mukta.variable}`}
    >
      <body className="min-h-screen bg-cream font-body text-text antialiased">
        <div className="mx-auto max-w-[1440px]">{children}</div>
      </body>
    </html>
  );
}
