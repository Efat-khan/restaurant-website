"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { EventPackageCard } from "@/components/events/EventPackageCard";
import type { EventPackage } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function EventPackagesGrid({
  packages,
  ctaLabel = "Enquire",
  withCustom = true,
  cols = "lg:grid-cols-3",
}: {
  packages: EventPackage[];
  ctaLabel?: string;
  withCustom?: boolean;
  cols?: string;
}) {
  return (
    <motion.div
      variants={stagger(0.08)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={`grid grid-cols-1 gap-7 md:grid-cols-2 ${cols}`}
    >
      {packages.map((p) => (
        <EventPackageCard key={p.slug} pkg={p} ctaLabel={ctaLabel} />
      ))}
      {withCustom && (
        <motion.article variants={fadeUp} className="flex flex-col items-start justify-center rounded-[1.75rem] border border-dashed border-gold-500/50 bg-gold-500/[0.04] p-8">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-500/15 text-gold-600"><Sparkles className="h-6 w-6" /></span>
          <h3 className="mt-5 font-display text-2xl font-semibold text-foreground">Custom Package</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Have something specific in mind? Tell us your vision, guest count and budget — we'll craft a package around it.
          </p>
          <a href="#inquiry" className="mt-6 inline-flex rounded-full border border-gold-500/50 px-6 py-3.5 text-sm font-medium text-foreground transition hover:bg-gold-500/10">
            Request a Quote
          </a>
        </motion.article>
      )}
    </motion.div>
  );
}
