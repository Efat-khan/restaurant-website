"use client";

import { motion } from "framer-motion";
import { Check, Users, Clock } from "lucide-react";
import type { EventPackage } from "@/lib/data";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function EventPackageCard({
  pkg,
  ctaLabel = "Enquire",
  href = "#inquiry",
}: {
  pkg: EventPackage;
  ctaLabel?: string;
  href?: string;
}) {
  return (
    <motion.article
      variants={fadeUp}
      className={cn(
        "relative flex flex-col rounded-[1.75rem] border bg-surface p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card",
        pkg.featured ? "border-gold-500/60 ring-1 ring-gold-500/30" : "border-border"
      )}
    >
      {pkg.featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-500 px-4 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-forest-900">
          Most Popular
        </span>
      )}
      <h3 className="font-display text-2xl font-semibold text-foreground">{pkg.name}</h3>
      <p className="mt-1 text-sm text-muted">{pkg.highlight}</p>

      <div className="mt-5 flex items-end gap-1">
        <span className="font-display text-4xl font-semibold text-gold-gradient">৳{pkg.price.toLocaleString()}</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-gold-600" /> {pkg.guests}</span>
        <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-gold-600" /> {pkg.duration}</span>
      </div>

      <ul className="mt-6 flex-1 space-y-2.5 border-t border-border pt-6">
        {pkg.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/85">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> {f}
          </li>
        ))}
      </ul>

      <a
        href={href}
        className={cn(
          "mt-7 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium transition",
          pkg.featured ? "bg-gold-500 text-forest-900 hover:bg-gold-400" : "bg-forest-600 text-sand-50 hover:bg-forest-700"
        )}
      >
        {ctaLabel}
      </a>
    </motion.article>
  );
}
