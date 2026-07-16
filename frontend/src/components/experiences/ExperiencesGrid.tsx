"use client";

import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCES } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function ExperiencesGrid() {
  return (
    <section className="section bg-background">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {EXPERIENCES.map((exp) => (
            <motion.article
              key={exp.slug}
              variants={fadeUp}
              className="group overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={exp.image} alt={exp.title} fill sizes="(max-width:1024px) 50vw, 33vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/50 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  {exp.tag}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-semibold text-foreground">{exp.title}</h3>
                  <ArrowUpRight className="h-5 w-5 text-gold-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{exp.description}</p>
                <Link href="/booking" className="mt-5 inline-flex text-sm font-medium text-gold-600 transition hover:text-gold-500">
                  Plan this experience →
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
