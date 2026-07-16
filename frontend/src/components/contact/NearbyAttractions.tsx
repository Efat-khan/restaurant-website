"use client";

import Image from "@/components/ui/SmartImage";
import { motion } from "framer-motion";
import { MapPin, Clock, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONTACT_ATTRACTIONS } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function NearbyAttractions() {
  return (
    <section className="section bg-surface-2">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="Explore Around"
          title={<>Worth the short <span className="italic text-gold-gradient">detour</span></>}
          description="Make a weekend of it — some of Gazipur's most loved sights are minutes from our gate."
        />
        <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewportOnce} className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {CONTACT_ATTRACTIONS.map((a) => (
            <motion.article key={a.name} variants={fadeUp} className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image src={a.image} alt={a.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-4 text-xs text-white">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 backdrop-blur-md"><MapPin className="h-3 w-3" /> {a.distance}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 backdrop-blur-md"><Clock className="h-3 w-3" /> {a.time}</span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-foreground">{a.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{a.description}</p>
                <a href={a.link} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-medium text-gold-600 transition hover:text-gold-500">
                  Explore <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
