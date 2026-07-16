"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { TRAVEL_METHODS } from "@/lib/data";
import { SITE } from "@/lib/site";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function TravelGuide() {
  return (
    <section className="section bg-background">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="Getting Here"
          title={<>Every way to <span className="italic text-gold-gradient">reach us</span></>}
          description="However you choose to travel, the road to Reverie is short and scenic."
        />
        <motion.div variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={viewportOnce} className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRAVEL_METHODS.map((m) => (
            <motion.div key={m.title} variants={fadeUp} className="group h-full rounded-3xl border border-border bg-surface p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/40">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-600/10 text-forest-500 transition-colors duration-500 group-hover:bg-gold-500 group-hover:text-forest-900 dark:text-forest-300"><Icon name={m.icon} className="h-5 w-5" /></span>
                <span className="rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-gold-600">{m.time}</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-foreground">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{m.description}</p>
            </motion.div>
          ))}
        </motion.div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-border bg-surface p-5 text-sm text-muted">
          <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Live traffic: typically light on weekends</span>
          <a href={SITE.mapLink} target="_blank" rel="noopener noreferrer" className="font-medium text-gold-600 hover:text-gold-500">Open Google Navigation →</a>
        </div>
      </div>
    </section>
  );
}
