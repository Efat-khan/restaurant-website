"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { ROOM_AMENITIES } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function RoomAmenities() {
  return (
    <section className="section bg-surface-2">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="Every Comfort"
          title={<>Luxury woven into <span className="italic text-gold-gradient">every detail</span></>}
          description="From premium beds to power backup, everything is considered so you never have to."
        />
        <motion.div
          variants={stagger(0.05)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
        >
          {ROOM_AMENITIES.map((a) => (
            <motion.div
              key={a.title}
              variants={fadeUp}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface p-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/40"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-forest-600/10 text-forest-500 transition-colors duration-500 group-hover:bg-gold-500 group-hover:text-forest-900 dark:text-forest-300">
                <Icon name={a.icon} className="h-5 w-5" />
              </span>
              <span className="text-sm font-medium text-foreground">{a.title}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
