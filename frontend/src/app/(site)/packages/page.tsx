import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PackagesGrid } from "@/components/packages/PackagesGrid";
import { PackageComparison } from "@/components/packages/PackageComparison";
import { SpecialOffers } from "@/components/packages/SpecialOffers";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { PACKAGES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Packages — Designed For Every Occasion",
  description:
    "Curated stay and day packages at Reverie Resort — couple, family, corporate, wedding, picnic, camping, conference, birthday and anniversary packages in Gazipur.",
  alternates: { canonical: "/packages" },
  openGraph: {
    title: "Packages at Reverie Resort",
    description: "Packages designed for every occasion — from a couple's escape to a full-estate wedding.",
    images: [PACKAGES[3].image],
  },
};

const FEATURED = [
  { title: "Day Long Stay", price: "৳5,500", note: "Lunch included", sub: "A full day with the estate to yourselves", href: "/booking?package=day-out" },
  { title: "Couple Package", price: "৳7,000", note: "Breakfast included", sub: "An intimate overnight escape for two", href: "/booking?package=anniversary" },
];

export default function PackagesPage() {
  return (
    <>
      <PageHero
        crumb="Packages"
        kicker="Curated Packages"
        title={<>Packages Designed For <span className="italic text-gold-gradient">Every Occasion</span></>}
        description="Whether it's two of you or two hundred, we've shaped experiences that take the planning off your hands."
        image={PACKAGES[3].image}
      />

      {/* Featured highlights */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="Most Popular"
            title={<>Guest <span className="italic text-gold-gradient">favourites</span></>}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {FEATURED.map((f) => (
              <Reveal key={f.title}>
                <div className="flex flex-col items-start gap-3 rounded-[1.75rem] border border-gold-500/40 bg-surface p-8 shadow-soft sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-foreground">{f.title}</h3>
                    <p className="mt-1 text-sm text-muted">{f.sub}</p>
                    <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-emerald-600"><Check className="h-4 w-4" /> {f.note}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-display text-3xl font-semibold text-gold-gradient">{f.price}</p>
                    <Link href={f.href} className="mt-3 inline-flex rounded-full bg-gold-500 px-6 py-3 text-sm font-medium text-forest-900 transition hover:bg-gold-400">Book Now</Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PackagesGrid
        heading={
          <SectionHeading
            kicker="All Packages"
            title={<>Something for <span className="italic text-gold-gradient">everyone</span></>}
            description="Ten curated ways to experience Reverie — each with meals, activities and accommodation handled."
          />
        }
      />

      <PackageComparison />
      <SpecialOffers />

      <BookingCTA
        image={PACKAGES[3].image}
        kicker="Reserve"
        title={<>Ready when <span className="italic text-gold-gradient">you are</span></>}
        description="Pick a package or tell us your occasion — we'll tailor the rest around you."
        secondary={{ label: "Talk to Us", href: "/contact" }}
      />
    </>
  );
}
