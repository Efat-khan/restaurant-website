"use client";

import Image from "@/components/ui/SmartImage";
import { motion } from "framer-motion";
import { ChefHat } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SIGNATURE_DISHES } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function SignatureDishes() {
  return (
    <section className="section bg-surface-2">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="Signature Dishes"
          title={<>Plates worth <span className="italic text-gold-gradient">the journey</span></>}
          description="A few of the dishes our guests return for, guided by the season and the chef's hand."
        />
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SIGNATURE_DISHES.map((d) => (
            <motion.article key={d.name} variants={fadeUp} className="group overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={d.image} alt={d.name} fill sizes="(max-width:1024px) 50vw, 33vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-110" />
                {d.chefPick && (
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-forest-900">
                    <ChefHat className="h-3 w-3" /> Chef's Pick
                  </span>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-foreground">{d.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
