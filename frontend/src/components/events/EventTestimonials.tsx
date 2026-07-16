"use client";

import Image from "@/components/ui/SmartImage";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export interface EventTestimonial {
  title: string;
  subtitle: string;
  quote: string;
  avatar: string;
}

export function EventTestimonials({ items }: { items: EventTestimonial[] }) {
  return (
    <motion.div
      variants={stagger(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="grid grid-cols-1 gap-6 md:grid-cols-3"
    >
      {items.map((t) => (
        <motion.figure key={t.title} variants={fadeUp} className="flex flex-col rounded-[1.75rem] border border-border bg-surface p-7 shadow-soft">
          <Quote className="h-8 w-8 text-gold-500/40" />
          <div className="mt-3 flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />)}
          </div>
          <blockquote className="mt-4 flex-1 font-display text-lg italic leading-relaxed text-foreground/90">“{t.quote}”</blockquote>
          <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
            <span className="relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-gold-500/40">
              <Image src={t.avatar} alt={t.title} fill sizes="44px" className="object-cover" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-foreground">{t.title}</span>
              <span className="block text-xs text-gold-600">{t.subtitle}</span>
            </span>
          </figcaption>
        </motion.figure>
      ))}
    </motion.div>
  );
}
