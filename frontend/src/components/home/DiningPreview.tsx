"use client";

import Image from "@/components/ui/SmartImage";
import { motion } from "framer-motion";
import { Utensils, Sprout, Sunrise } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { blurUp, fadeUp, stagger, viewportOnce } from "@/lib/motion";

const img = (id: string, w = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const POINTS = [
  { icon: Sprout, title: "Farm to Table", text: "Fruit, herbs and vegetables picked from our own gardens each morning." },
  { icon: Utensils, title: "Indoor & Outdoor", text: "Dine beneath the open sky or in warm, intimate interiors." },
  { icon: Sunrise, title: "Every Occasion", text: "Sunrise breakfasts, garden lunches and open-flame BBQ nights." },
];

export function DiningPreview() {
  return (
    <section className="section relative overflow-hidden bg-surface-2">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* Copy */}
        <div>
          <Reveal>
            <p className="kicker flex items-center gap-3 text-gold-600">
              <span className="h-px w-8 bg-gold-500/60" /> The Table
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-foreground text-balance sm:text-4xl lg:text-[2.9rem]">
              Flavours grown a few steps from your plate.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              Our kitchen begins in the garden. Seasonal produce, open-flame cooking and unhurried
              service turn every meal into a small ceremony — under the stars or beside the pond.
            </p>
          </Reveal>

          <motion.ul
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-9 space-y-5"
          >
            {POINTS.map(({ icon: Ic, title, text }) => (
              <motion.li key={title} variants={fadeUp} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest-600/10 text-forest-500 dark:text-forest-300">
                  <Ic className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold text-foreground">{title}</span>
                  <span className="block text-sm text-muted">{text}</span>
                </span>
              </motion.li>
            ))}
          </motion.ul>

          <Reveal delay={0.15}>
            <div className="mt-9">
              <ButtonLink href="/dining" variant="primary">View Dining Menu</ButtonLink>
            </div>
          </Reveal>
        </div>

        {/* Image mosaic */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div variants={blurUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="relative mt-8 aspect-[3/4] overflow-hidden rounded-3xl shadow-card">
            <Image src={img("1544025162-d76694265947")} alt="Open flame BBQ night" fill sizes="(max-width:1024px) 45vw, 24vw" className="object-cover" />
          </motion.div>
          <motion.div variants={blurUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-card">
            <Image src={img("1467003909585-2f8a72700288")} alt="Garden-fresh plated lunch" fill sizes="(max-width:1024px) 45vw, 24vw" className="object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
