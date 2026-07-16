"use client";

import Image from "@/components/ui/SmartImage";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback((d: number) => {
    setDir(d);
    setIndex((i) => (i + d + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, [go]);

  const t = TESTIMONIALS[index];

  return (
    <section className="section relative overflow-hidden bg-background">
      <div className="pointer-events-none absolute right-0 top-20 select-none font-display text-[16rem] leading-none text-forest-500/5">”</div>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="Guest Stories"
          title={<>Loved by those who <span className="italic text-gold-gradient">wandered in</span></>}
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <div className="glass relative overflow-hidden rounded-[2rem] p-8 shadow-card sm:p-12" style={{ background: "var(--glass-bg)" }}>
            <Quote className="h-10 w-10 text-gold-500/40" />
            <div className="relative mt-4 min-h-[168px] sm:min-h-[150px]">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={index}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -40 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                    ))}
                  </div>
                  <p className="mt-4 font-display text-xl italic leading-relaxed text-foreground sm:text-2xl">
                    “{t.quote}”
                  </p>
                  <div className="mt-6 flex items-center gap-4">
                    <span className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-gold-500/40">
                      <Image src={t.avatar} alt={t.name} fill sizes="48px" className="object-cover" />
                    </span>
                    <span>
                      <span className="block font-semibold text-foreground">{t.name}</span>
                      <span className="block text-sm text-muted">{t.role}</span>
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-border text-foreground transition hover:border-gold-500 hover:text-gold-600">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDir(i > index ? 1 : -1); setIndex(i); }}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-gold-500" : "w-2 bg-border"}`}
                />
              ))}
            </div>
            <button onClick={() => go(1)} aria-label="Next testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-border text-foreground transition hover:border-gold-500 hover:text-gold-600">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-2"><Star className="h-4 w-4 fill-gold-500 text-gold-500" /> 4.9 / 5 average rating</span>
            <span className="hidden h-4 w-px bg-border sm:block" />
            <span>2,400+ verified reviews</span>
            <span className="hidden h-4 w-px bg-border sm:block" />
            <span>Google · TripAdvisor · Booking</span>
          </div>
        </div>
      </div>
    </section>
  );
}
