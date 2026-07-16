"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TIMELINE } from "@/lib/data";
import { viewportOnce } from "@/lib/motion";

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="section bg-surface-2">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <SectionHeading
          kicker="Our Journey"
          title={<>From a dream to a <span className="italic text-gold-gradient">destination</span></>}
          description="Every year has added another layer to the estate — always guided by the same quiet vision."
        />

        <div ref={ref} className="relative mt-16 pl-4 sm:pl-0">
          {/* rail */}
          <div className="absolute left-[7px] top-2 h-full w-px bg-border sm:left-1/2 sm:-translate-x-1/2">
            <motion.div style={{ height }} className="w-px bg-gradient-to-b from-gold-400 to-emerald-500" />
          </div>

          <div className="space-y-12">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`relative sm:grid sm:grid-cols-2 sm:gap-10 ${i % 2 === 0 ? "" : "sm:[&>*:first-child]:col-start-2"}`}
              >
                {/* node */}
                <span className="absolute left-[-1px] top-1.5 z-10 h-4 w-4 rounded-full border-2 border-gold-500 bg-surface sm:left-1/2 sm:-translate-x-1/2" />
                <div className={`pl-8 sm:pl-0 ${i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:pl-12 sm:col-start-2"}`}>
                  <span className="font-display text-2xl font-semibold text-gold-gradient">{item.year}</span>
                  <h3 className="mt-1 font-display text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
