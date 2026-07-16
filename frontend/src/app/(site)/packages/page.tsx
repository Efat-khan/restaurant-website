import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PackagesGrid } from "@/components/packages/PackagesGrid";
import { PACKAGES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Curated stay packages at Reverie Resort — couple escapes, family getaways, corporate retreats, weddings, picnics, camping and conferences in Gazipur.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  return (
    <>
      <PageHero
        crumb="Packages"
        kicker="Curated Packages"
        title={<>Escapes, thoughtfully <span className="italic text-gold-gradient">bundled</span></>}
        description="Whether it's two of you or two hundred, we've shaped experiences that take the planning off your hands."
        image={PACKAGES[3].image}
      />
      <PackagesGrid />
    </>
  );
}
