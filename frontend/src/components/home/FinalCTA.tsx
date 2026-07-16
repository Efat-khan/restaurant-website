"use client";

import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { blurUp, fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { Magnetic } from "@/components/ui/Magnetic";

const BG = "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=2000&q=80";

export function FinalCTA() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden">
      <motion.div
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <Image src={BG} alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-forest-950/72" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-forest-950/40" />

      <motion.div
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="relative mx-auto max-w-3xl px-5 text-center lg:px-8"
      >
        <motion.p variants={fadeUp} className="kicker text-gold-400">The Journey Awaits</motion.p>
        <motion.h2 variants={blurUp} className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-white text-balance sm:text-6xl">
          Your next escape <span className="italic text-gold-gradient">begins here.</span>
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-xl text-lg text-white/80">
          Trade the noise for birdsong, the concrete for forest. Reverie is waiting — one hour away,
          and a world apart.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-9 flex flex-wrap justify-center gap-4">
          <Magnetic>
            <Link href="/booking" data-cursor="Book" className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-9 py-4 text-sm font-medium text-forest-900 shadow-gold transition hover:-translate-y-0.5 hover:bg-gold-400">
              Book Your Stay <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Magnetic>
          <Magnetic>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-8 py-4 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/15">
              Contact Us
            </Link>
          </Magnetic>
        </motion.div>
      </motion.div>
    </section>
  );
}
