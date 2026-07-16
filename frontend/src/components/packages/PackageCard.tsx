"use client";

import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Clock, UtensilsCrossed, Home, Users } from "lucide-react";
import { type Package, PACKAGE_DETAILS } from "@/lib/data";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function PackageCard({ pkg }: { pkg: Package }) {
  return (
    <motion.article
      variants={fadeUp}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[1.75rem] border bg-surface shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card",
        pkg.popular ? "border-gold-500/50" : "border-border"
      )}
    >
      {pkg.popular && (
        <span className="absolute right-4 top-4 z-10 rounded-full bg-gold-500 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-forest-900">
          Most Loved
        </span>
      )}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={pkg.image}
          alt={pkg.name}
          fill
          sizes="(max-width:768px) 100vw, 33vw"
          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="font-display text-2xl font-semibold text-white">{pkg.name}</h3>
          <p className="text-sm text-white/80">{pkg.tagline}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-end justify-between">
          <div>
            <span className="font-display text-3xl font-semibold text-foreground">৳{pkg.price.toLocaleString()}</span>
            <span className="ml-1 text-sm text-muted">{pkg.unit}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 text-xs text-muted">
            <Clock className="h-3.5 w-3.5 text-gold-600" /> {pkg.duration}
          </span>
        </div>

        <div className="mt-5 flex items-start gap-2 rounded-2xl bg-forest-600/5 p-3 text-sm text-foreground/80">
          <UtensilsCrossed className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
          <span>{pkg.food}</span>
        </div>

        <ul className="mt-5 space-y-2.5">
          {pkg.activities.map((a) => (
            <li key={a} className="flex items-center gap-2.5 text-sm text-muted">
              <Check className="h-4 w-4 shrink-0 text-emerald-500" /> {a}
            </li>
          ))}
        </ul>

        {PACKAGE_DETAILS[pkg.slug] && (
          <div className="mt-5 flex flex-1 flex-wrap items-end gap-x-4 gap-y-2 border-t border-border pt-4 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5"><Home className="h-3.5 w-3.5 text-gold-600" /> {PACKAGE_DETAILS[pkg.slug].accommodation}</span>
            <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-gold-600" /> {PACKAGE_DETAILS[pkg.slug].maxGuests}</span>
          </div>
        )}

        <Link
          href={`/booking?package=${pkg.slug}`}
          className={cn(
            "mt-7 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium transition",
            pkg.popular
              ? "bg-gold-500 text-forest-900 hover:bg-gold-400"
              : "bg-forest-600 text-sand-50 hover:bg-forest-700"
          )}
        >
          Reserve This Package
        </Link>
      </div>
    </motion.article>
  );
}
