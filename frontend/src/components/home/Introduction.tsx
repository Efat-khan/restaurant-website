"use client";

import Image from "@/components/ui/SmartImage";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { blurUp, fadeUp, stagger, viewportOnce } from "@/lib/motion";

const STORY = [
  "Leave the city's chaos behind.",
  "Wake surrounded by forest.",
  "Linger over slow mornings beside the pond.",
  "Watch the sun set over open, unhurried land.",
];

const img = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export function Introduction() {
  return (
    <section id="introduction" className="section relative overflow-hidden bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* Asymmetric image cluster */}
        <div className="relative">
          <motion.div
            variants={blurUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="relative aspect-[4/5] w-[82%] overflow-hidden rounded-[2rem] shadow-card"
          >
            <Image src={img("1596394516093-501ba68a0ba6")} alt="Forest bungalow bathed in morning light" fill sizes="(max-width:1024px) 82vw, 40vw" className="object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-[-2rem] right-0 aspect-square w-[52%] overflow-hidden rounded-[1.6rem] border-4 border-background shadow-card"
          >
            <Image src={img("1466978913421-dad2ebd01d17")} alt="Still pond mirroring the evening sky" fill sizes="(max-width:1024px) 45vw, 22vw" className="object-cover" />
          </motion.div>
          <div className="pointer-events-none absolute -left-6 top-10 hidden lg:block">
            <span className="font-display text-[7rem] font-semibold leading-none text-forest-500/10">05</span>
          </div>
        </div>

        {/* Copy */}
        <div>
          <Reveal>
            <p className="kicker flex items-center gap-3 text-gold-600">
              <span className="h-px w-8 bg-gold-500/60" />
              The Reverie Story
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-foreground text-balance sm:text-4xl lg:text-[2.9rem]">
              Luxury, hidden within nature.
            </h2>
          </Reveal>

          <motion.ul
            variants={stagger(0.14)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-8 space-y-4"
          >
            {STORY.map((line) => (
              <motion.li key={line} variants={fadeUp} className="flex items-start gap-4">
                <span className="mt-2.5 h-px w-6 shrink-0 bg-gold-500" />
                <span className="font-display text-xl italic text-foreground/90 sm:text-2xl">{line}</span>
              </motion.li>
            ))}
          </motion.ul>

          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-base leading-relaxed text-muted">
              Set across five acres of forest, fruit gardens, flower beds and still water, Reverie
              Resort is a nature-based sanctuary designed for those who want to breathe again —
              without giving up a single comfort.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink href="/about" variant="primary">Discover Our Story</ButtonLink>
              <ButtonLink href="/gallery" variant="outline">View the Estate</ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
