import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Cursor } from "@/components/ui/Cursor";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { SITE } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Reverie Resort — Escape Into Nature. Experience Luxury.",
    template: "%s · Reverie Resort",
  },
  description:
    "Reverie Resort is a luxury eco-tourism sanctuary set across five acres of forest, gardens and water in Gazipur — just one hour from Dhaka. Discover bungalows, curated experiences and farm-to-table dining.",
  keywords: [
    "Reverie Resort",
    "luxury resort Gazipur",
    "eco resort Bangladesh",
    "nature resort near Dhaka",
    "corporate retreat Gazipur",
    "wedding venue Bangladesh",
    "weekend getaway Dhaka",
    "forest bungalow resort",
  ],
  authors: [{ name: "Reverie Resort" }],
  creator: "Reverie Resort",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: "Reverie Resort",
    title: "Reverie Resort — Escape Into Nature. Experience Luxury.",
    description:
      "A luxury eco-tourism sanctuary across five acres of forest, gardens and water in Gazipur — one hour from Dhaka.",
    images: [
      {
        url: SITE.ogImage,
        width: 1200,
        height: 630,
        alt: "Reverie Resort — luxury eco retreat in Gazipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reverie Resort — Escape Into Nature. Experience Luxury.",
    description:
      "A luxury eco-tourism sanctuary across five acres of forest, gardens and water in Gazipur — one hour from Dhaka.",
    images: [SITE.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

const themeInitScript = `
(function(){
  try {
    var stored = localStorage.getItem('reverie-theme');
    var theme = stored || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Resort",
  name: "Reverie Resort",
  description:
    "Luxury eco-tourism resort across five acres of forest, gardens and water in Gazipur, Bangladesh.",
  url: SITE.url,
  telephone: SITE.phones,
  email: SITE.email,
  image: SITE.ogImage,
  priceRange: "৳৳",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Teck Kathora, Moishanbari, Salna, Near Khan Para Primary School",
    addressLocality: "Gazipur",
    postalCode: "1703",
    addressCountry: "BD",
  },
  geo: { "@type": "GeoCoordinates", latitude: 24.0958, longitude: 90.4125 },
  amenityFeature: [
    "Luxury Bungalows",
    "Pond",
    "Fruit & Flower Gardens",
    "Conference Facilities",
    "Farm-to-table Dining",
    "Camping",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="min-h-full bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-gold-500 focus:px-6 focus:py-3 focus:text-sm focus:font-medium focus:text-forest-900"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <SmoothScroll />
          <ScrollProgressBar />
          <Cursor />
          {children}
          <FloatingActions />
        </ThemeProvider>
      </body>
    </html>
  );
}
