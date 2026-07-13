"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Chef } from "@/lib/types";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "./ui/SectionHeading";
import { FacebookIcon, InstagramIcon, TwitterIcon } from "./ui/icons";

export function Chefs({ chefs }: { chefs: Chef[] }) {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="The masters"
          title="Meet Our Chefs"
          withControls
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {chefs.map((chef) => (
            <motion.article
              key={chef.id}
              variants={fadeUp}
              className="group overflow-hidden rounded-3xl bg-white shadow-[0_24px_50px_-38px_rgba(120,80,10,0.6)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={chef.image}
                  alt={chef.name}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 22vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* social overlay */}
                <div className="absolute inset-x-0 bottom-4 flex translate-y-4 justify-center gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {[FacebookIcon, TwitterIcon, InstagramIcon].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="grid h-9 w-9 place-items-center rounded-full bg-white text-ink-soft transition hover:bg-brand-500 hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="p-5 text-center">
                <h3 className="font-display text-lg font-bold text-ink">
                  {chef.name}
                </h3>
                <p className="text-sm text-brand-600">{chef.role}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
