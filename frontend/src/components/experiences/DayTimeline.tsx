"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { DAY_TIMELINE } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function DayTimeline() {
  return (
    <section className="section relative overflow-hidden bg-forest-950 text-sand-50">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          invert
          kicker="A Day at Reverie"
          title={<>From first light to <span className="italic text-gold-gradient">last star</span></>}
          description="However you shape it, a day here has a rhythm — gentle mornings, unhurried afternoons and evenings that glow."
        />
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {DAY_TIMELINE.map((block, i) => (
            <motion.div key={block.period} variants={fadeUp} className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
              <span className="absolute right-6 top-6 font-display text-3xl font-semibold text-white/10">0{i + 1}</span>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-500/15 text-gold-400">
                <Icon name={block.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">{block.period}</h3>
              <p className="text-xs uppercase tracking-[0.16em] text-gold-400">{block.time}</p>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                {block.items.map((item) => (
                  <li key={item} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-400" /> {item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
