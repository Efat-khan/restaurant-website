"use client";

import Image from "@/components/ui/SmartImage";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DINING_EXPERIENCES } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function DiningExperiences() {
  return (
    <section className="section bg-surface-2">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="Ways to Dine"
          title={<>Nine settings, <span className="italic text-gold-gradient">one philosophy</span></>}
          description="Wherever you sit — beneath the sky, beside the water or within warm interiors — the table follows you."
        />
        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {DINING_EXPERIENCES.map((d) => (
            <motion.article key={d.title} variants={fadeUp} className="group relative aspect-[4/5] overflow-hidden rounded-3xl shadow-soft">
              <Image src={d.image} alt={d.title} fill sizes="(max-width:1024px) 50vw, 33vw" className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-xl font-semibold text-white">{d.title}</h3>
                <p className="mt-1.5 max-h-0 overflow-hidden text-sm text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">{d.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
