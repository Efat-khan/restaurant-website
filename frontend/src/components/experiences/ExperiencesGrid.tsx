"use client";

import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Users, CalendarRange, Check, ArrowRight } from "lucide-react";
import { EXPERIENCES, EXPERIENCE_META } from "@/lib/data";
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
          className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {EXPERIENCES.map((exp) => {
            const meta = EXPERIENCE_META[exp.slug];
            return (
              <motion.article
                key={exp.slug}
                variants={fadeUp}
                className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={exp.image} alt={exp.title} fill sizes="(max-width:1024px) 50vw, 33vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">{exp.tag}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold text-foreground">{exp.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{exp.description}</p>

                  {meta && (
                    <>
                      <dl className="mt-5 grid grid-cols-1 gap-2.5 text-sm">
                        <MetaRow icon={<Clock className="h-4 w-4" />} label="Duration" value={meta.duration} />
                        <MetaRow icon={<Users className="h-4 w-4" />} label="Suitable for" value={meta.suitableFor} />
                        <MetaRow icon={<CalendarRange className="h-4 w-4" />} label="Best season" value={meta.bestSeason} />
                      </dl>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {meta.included.map((inc) => (
                          <span key={inc} className="inline-flex items-center gap-1 rounded-full bg-forest-600/8 px-2.5 py-1 text-[0.7rem] text-forest-600 dark:text-forest-300">
                            <Check className="h-3 w-3" /> {inc}
                          </span>
                        ))}
                      </div>
                    </>
                  )}

                  <Link href={`/booking?experience=${exp.slug}`} className="group/btn mt-6 inline-flex items-center gap-1.5 self-start rounded-full bg-forest-600 px-5 py-2.5 text-xs font-medium text-sand-50 transition hover:bg-forest-700">
                    Book Experience <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function MetaRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 text-muted">
      <span className="text-gold-600">{icon}</span>
      <span className="text-foreground/70">{label}:</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  );
}
