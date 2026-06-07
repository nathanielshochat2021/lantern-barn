import { Fraunces, Inter, Caveat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Display serif for headings, Caveat for hand-lettered accents, Inter for body —
// wired to Tailwind via CSS vars.
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT"],
});

const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caveat",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Base URL for absolute OG/canonical links. Vercel sets VERCEL_URL automatically;
// override with NEXT_PUBLIC_SITE_URL once the custom domain is live.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lantern Barn — Coffee & Community on the Ottauquechee, Bridgewater VT",
    template: "%s · Lantern Barn",
  },
  description:
    "A restored barn and community gathering space on the Ottauquechee River in Bridgewater, Vermont. Coffee, riverside seating, events, games, and local makers.",
  keywords: [
    "Lantern Barn",
    "Bridgewater Vermont",
    "coffee shop",
    "Ottauquechee River",
    "community space",
    "Vermont events",
  ],
  openGraph: {
    type: "website",
    siteName: "Lantern Barn",
    title: "Lantern Barn — Coffee & Community in Bridgewater, Vermont",
    description:
      "Coffee, riverside seating, events, and local makers in a restored Vermont barn on the Ottauquechee River.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lantern Barn — Coffee & Community in Bridgewater, Vermont",
    description:
      "Coffee, riverside seating, events, and local makers in a restored Vermont barn on the Ottauquechee River.",
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#2E4636",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${caveat.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col">
        {/* Skip link for keyboard / screen-reader users */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-pine focus:px-5 focus:py-2 focus:text-cream"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
