"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Testimonial } from "@/lib/types";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "./ui/SectionHeading";
import { Stars } from "./ui/Stars";

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <section id="reviews" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <SectionHeading
        eyebrow="Loved by foodies"
        title="What Our Customer Says?"
        withControls
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
      >
        {items.slice(0, 3).map((item) => (
          <motion.figure
            key={item.id}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="flex flex-col rounded-3xl bg-cream p-7"
          >
            <span className="font-display text-5xl leading-none text-brand-300">
              &ldquo;
            </span>
            <blockquote className="-mt-3 text-sm leading-relaxed text-ink-soft">
              {item.quote}
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-brand-100 pt-5">
              <span className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-white">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <div className="flex-1">
                <p className="font-display text-sm font-bold text-ink">
                  {item.name}
                </p>
                {item.role && (
                  <p className="text-xs text-muted">{item.role}</p>
                )}
              </div>
              <Stars rating={item.rating} />
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </section>
  );
}
