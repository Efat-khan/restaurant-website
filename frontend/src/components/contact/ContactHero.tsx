"use client";

import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Phone, Leaf, ChevronDown, ChevronRight } from "lucide-react";
import { SITE } from "@/lib/site";

const HERO = "https://images.unsplash.com/photo-1444201983204-c43cbc5d05f6?auto=format&fit=crop&w=2000&q=80";
const LEAVES = [
  { left: "10%", top: "22%", size: 24, delay: 0, dur: 9 },
  { left: "80%", top: "30%", size: 30, delay: 1.5, dur: 11 },
  { left: "66%", top: "60%", size: 18, delay: 0.8, dur: 10 },
  { left: "24%", top: "64%", size: 22, delay: 2.2, dur: 12 },
];

export function ContactHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section ref={ref} className="vignette relative flex min-h-[86vh] items-end overflow-hidden pt-24">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <Image src={HERO} alt="Aerial view of Reverie Resort's green estate" fill priority sizes="100vw" className="animate-kenburns object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/40 to-forest-950/55" />
      </motion.div>

      {LEAVES.map((l, i) => (
        <motion.span key={i} aria-hidden className="pointer-events-none absolute -z-10 text-gold-300/40" style={{ left: l.left, top: l.top }}
          animate={{ y: [0, -28, 0], x: [0, 14, 0], rotate: [0, 18, 0] }}
          transition={{ duration: l.dur, delay: l.delay, repeat: Infinity, ease: "easeInOut" }}>
          <Leaf style={{ width: l.size, height: l.size }} />
        </motion.span>
      ))}

      <motion.div style={{ opacity }} className="relative mx-auto w-full max-w-7xl px-5 pb-20 lg:px-8">
        <motion.nav initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mb-5 flex items-center gap-2 text-xs text-white/70">
          <Link href="/" className="hover:text-gold-300">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-gold-300">Contact</span>
        </motion.nav>

        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="kicker text-gold-300">Get In Touch</motion.p>

        <h1 className="mt-4 max-w-4xl font-display text-[2.6rem] font-semibold leading-[1.05] text-white text-balance sm:text-6xl lg:text-7xl">
          <span className="block overflow-hidden">
            <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }} className="block">
              Let's Plan Your <span className="italic text-gold-gradient">Perfect Escape</span>
            </motion.span>
          </span>
        </h1>

        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
          Whether you're planning a romantic getaway, a family vacation, a wedding or a corporate retreat, our team is ready to help you create unforgettable memories.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }} className="mt-9 flex flex-wrap items-center gap-4">
          <Link href="/booking" className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-9 py-4 text-sm font-medium text-forest-900 shadow-gold transition hover:-translate-y-0.5 hover:bg-gold-400">
            Book Your Stay <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <a href={`tel:${SITE.phones[0].replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-8 py-4 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/15">
            <Phone className="h-4 w-4" /> Call Now
          </a>
        </motion.div>
      </motion.div>

      <motion.a href="#contact-cards" aria-label="Scroll down" style={{ opacity }} className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/70 lg:flex">
        <span className="text-[0.6rem] uppercase tracking-[0.3em]">Scroll</span>
        <span className="grid h-9 w-5 justify-center rounded-full border border-white/40 pt-1.5"><ChevronDown className="h-3 w-3 animate-bounce" /></span>
      </motion.a>
    </section>
  );
}
