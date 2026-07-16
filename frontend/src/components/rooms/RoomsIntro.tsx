"use client";

import Image from "@/components/ui/SmartImage";
import { motion } from "framer-motion";
import { Heart, Users, Briefcase, Sparkles, MapPin, Leaf } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { blurUp, fadeUp, stagger, viewportOnce } from "@/lib/motion";

const img = (id: string, w = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const AUDIENCE = [
  { icon: Heart, label: "Couples" },
  { icon: Users, label: "Families" },
  { icon: Briefcase, label: "Corporate Guests" },
  { icon: Sparkles, label: "Wedding Visitors" },
  { icon: MapPin, label: "Weekend Travelers" },
  { icon: Leaf, label: "Nature Lovers" },
];

export function RoomsIntro() {
  return (
    <section className="section bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <Reveal>
            <p className="kicker flex items-center gap-3 text-gold-600">
              <span className="h-px w-8 bg-gold-500/60" /> Rest, Reimagined
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-foreground text-balance sm:text-4xl">
              A room for every kind of escape.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              Across four distinct bungalows, our accommodation blends crafted interiors with the calm
              of the wild. Whether you arrive as two or twenty, there's a corner of Reverie shaped for
              the way you want to rest.
            </p>
          </Reveal>

          <motion.div
            variants={stagger(0.07)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3"
          >
            {AUDIENCE.map(({ icon: Ic, label }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className="flex items-center gap-2.5 rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-foreground/85"
              >
                <Ic className="h-4 w-4 shrink-0 text-gold-600" /> {label}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Alternating image cluster */}
        <div className="relative">
          <motion.div variants={blurUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="relative ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-[2rem] shadow-card">
            <Image src={img("1618773928121-c32242e63f39")} alt="Deluxe bungalow interior" fill sizes="(max-width:1024px) 82vw, 40vw" className="object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-[-2rem] left-0 aspect-square w-[52%] overflow-hidden rounded-[1.6rem] border-4 border-background shadow-card"
          >
            <Image src={img("1560448204-e02f11c3d0e2")} alt="Family suite" fill sizes="(max-width:1024px) 45vw, 22vw" className="object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
