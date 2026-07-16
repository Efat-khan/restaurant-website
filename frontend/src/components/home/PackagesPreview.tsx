"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { PackageCard } from "@/components/packages/PackageCard";
import { PACKAGES } from "@/lib/data";
import { stagger, viewportOnce } from "@/lib/motion";

export function PackagesPreview() {
  const featured = [PACKAGES[0], PACKAGES[1], PACKAGES[2]];
  return (
    <section className="section relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="Curated Packages"
          title={<>Escapes, thoughtfully <span className="italic text-gold-gradient">bundled</span></>}
          description="Whether it's two of you or two hundred, we've shaped experiences that take the planning off your hands."
        />

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {featured.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <ButtonLink href="/packages" variant="outline">See All Packages</ButtonLink>
        </div>
      </div>
    </section>
  );
}
