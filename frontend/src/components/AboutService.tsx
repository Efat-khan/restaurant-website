"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Feature } from "@/lib/types";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { FeatureIcon } from "./ui/FeatureIcon";

export function AboutService({ features }: { features: Feature[] }) {
  return (
    <section id="about" className="bg-cream py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        {/* Visual */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative aspect-square">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-200/60 to-cream-deep" />
            <div className="absolute inset-6 overflow-hidden rounded-full shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=700&q=80"
                alt="Our head chef preparing a dish"
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
            </div>
            {["🍅", "🌶️", "🧄", "🥦"].map((emoji, i) => (
              <motion.span
                key={emoji}
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3 + i * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute text-3xl"
                style={{
                  top: `${[8, 12, 78, 82][i]}%`,
                  left: `${[6, 82, 4, 84][i]}%`,
                }}
              >
                {emoji}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Copy + features */}
        <div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-widest text-brand-500">
              Why choose us
            </span>
            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink text-balance sm:text-4xl">
              We Are More Than Multiple Service
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
              This is a type of restaurant which typically serves food and
              drinks, in addition to light refreshments such as baked goods or
              snacks. We bring you the finest ingredients and unforgettable
              flavours.
            </p>
          </motion.div>

          <motion.ul
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {features.map((feature) => (
              <motion.li
                key={feature.id}
                variants={fadeUp}
                className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-[0_16px_36px_-30px_rgba(120,80,10,0.6)]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-600">
                  <FeatureIcon name={feature.icon} className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-ink">
                  {feature.title}
                </span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-8"
          >
            <a
              href="#menu"
              className="inline-flex rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-600"
            >
              Explore Menu
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
