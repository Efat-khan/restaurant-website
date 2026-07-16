"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { SPECIAL_OFFERS } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function SpecialOffers() {
  return (
    <section className="section bg-background">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="Save More"
          title={<>Special <span className="italic text-gold-gradient">offers</span></>}
          description="A little extra reason to say yes — seasonal, group and early-bird savings."
        />
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SPECIAL_OFFERS.map((o) => (
            <motion.div key={o.title} variants={fadeUp} className="group relative overflow-hidden rounded-3xl border border-border bg-surface p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/40">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gold-500/5 transition-transform duration-700 group-hover:scale-150" />
              <div className="relative flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-600/10 text-forest-500 dark:text-forest-300"><Icon name={o.icon} className="h-5 w-5" /></span>
                <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-semibold text-forest-900">{o.badge}</span>
              </div>
              <h3 className="relative mt-5 font-display text-lg font-semibold text-foreground">{o.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted">{o.detail}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
