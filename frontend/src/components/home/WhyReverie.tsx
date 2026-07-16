"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { FEATURES } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function WhyReverie() {
  return (
    <section className="section relative overflow-hidden bg-surface-2">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="Why Reverie"
          title={<>A dozen reasons to <span className="italic text-gold-gradient">stay</span></>}
          description="From eco-luxury bungalows to weddings beneath the canopy, every corner of the estate is designed around one idea — that time slows down here."
        />

        <motion.div
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map((f) => (
            <motion.article
              key={f.title}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-3xl border border-border bg-surface p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-card"
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gold-500/5 transition-transform duration-700 group-hover:scale-150" />
              <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-forest-600/10 text-forest-500 transition-colors duration-500 group-hover:bg-gold-500 group-hover:text-forest-900 dark:text-forest-300">
                <Icon name={f.icon} className="h-6 w-6" />
              </span>
              <h3 className="relative mt-6 font-display text-xl font-semibold text-foreground">{f.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted">{f.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
