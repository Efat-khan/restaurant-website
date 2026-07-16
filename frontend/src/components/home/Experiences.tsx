"use client";

import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EXPERIENCES } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function Experiences() {
  const items = EXPERIENCES.slice(0, 8);
  return (
    <section className="section relative overflow-hidden bg-forest-950 text-sand-50">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          invert
          kicker="Things To Do"
          title={<>Experiences that <span className="italic text-gold-gradient">stay with you</span></>}
          description="From dawn nature walks to bonfire nights, every day at Reverie can be as still or as full as you wish."
        />

        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {items.map((exp, i) => (
            <motion.div
              key={exp.slug}
              variants={fadeUp}
              className={i % 5 === 0 ? "col-span-2 row-span-2" : ""}
            >
              <Link
                href="/experiences"
                className="group relative block h-full min-h-[220px] overflow-hidden rounded-3xl"
              >
                <Image
                  src={exp.image}
                  alt={exp.title}
                  fill
                  sizes="(max-width:1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/20 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <span className="mb-2 w-fit rounded-full bg-white/15 px-2.5 py-1 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
                    {exp.tag}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white sm:text-xl">{exp.title}</h3>
                  <p className="mt-1 max-h-0 overflow-hidden text-sm text-white/75 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                    {exp.description}
                  </p>
                </div>
                <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <Link
            href="/experiences"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-medium text-white transition hover:border-gold-400 hover:text-gold-400"
          >
            Explore All Experiences <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
