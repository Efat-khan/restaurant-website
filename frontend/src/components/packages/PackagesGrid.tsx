"use client";

import { motion } from "framer-motion";
import { PackageCard } from "@/components/packages/PackageCard";
import { PACKAGES } from "@/lib/data";
import { stagger, viewportOnce } from "@/lib/motion";

export function PackagesGrid({ heading }: { heading?: React.ReactNode }) {
  return (
    <section className="section bg-surface-2">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {heading}
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className={`grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 ${heading ? "mt-14" : ""}`}
        >
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
