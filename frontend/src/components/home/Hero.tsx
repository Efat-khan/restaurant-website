"use client";

import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Leaf, ChevronDown } from "lucide-react";
import { HERO_IMAGE } from "@/lib/data";
import { BookingWidget } from "./BookingWidget";
import { Magnetic } from "@/components/ui/Magnetic";

const LEAVES = [
  { left: "8%", top: "18%", size: 26, delay: 0, dur: 9 },
  { left: "22%", top: "62%", size: 18, delay: 1.5, dur: 11 },
  { left: "68%", top: "22%", size: 22, delay: 0.8, dur: 10 },
  { left: "84%", top: "54%", size: 30, delay: 2.2, dur: 12 },
  { left: "48%", top: "12%", size: 16, delay: 3, dur: 8 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <section ref={ref} className="vignette relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Parallax background */}
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <Image
          src={HERO_IMAGE}
          alt="Mist rising over the forest at Reverie Resort at dawn"
          fill
          priority
          sizes="100vw"
          className="animate-kenburns object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 via-forest-950/35 to-forest-950/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/60 to-transparent" />
      </motion.div>

      {/* Floating leaves */}
      {LEAVES.map((l, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="pointer-events-none absolute -z-10 text-gold-300/40"
          style={{ left: l.left, top: l.top }}
          animate={{ y: [0, -30, 0], x: [0, 16, 0], rotate: [0, 20, 0] }}
          transition={{ duration: l.dur, delay: l.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <Leaf style={{ width: l.size, height: l.size }} />
        </motion.span>
      ))}

      <motion.div style={{ y: textY, opacity }} className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-40 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="kicker flex items-center gap-3 text-gold-300"
        >
          <span className="h-px w-10 bg-gold-300/60" />
          Luxury Eco Resort · Gazipur, Bangladesh
        </motion.p>

        <h1 className="mt-6 max-w-4xl font-display text-[2.7rem] font-semibold leading-[1.05] tracking-tight text-white text-balance sm:text-6xl lg:text-7xl">
          {["Escape Into Nature.", "Where Luxury Meets Serenity."].map((line, li) => (
            <span key={li} className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.35 + li * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                {li === 1 ? (
                  <>
                    Where Luxury Meets <span className="italic text-gold-gradient">Serenity.</span>
                  </>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-xl text-lg leading-relaxed text-white/80"
        >
          Discover a peaceful sanctuary just one hour from Dhaka — where forest, water and
          unforgettable experiences come together in quiet, considered luxury.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <Link
              href="/booking"
              data-cursor="Book"
              className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-9 py-4 text-sm font-medium text-forest-900 shadow-gold transition hover:-translate-y-0.5 hover:bg-gold-400"
            >
              Book Your Stay
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Magnetic>
          <Magnetic>
            <Link
              href="/experiences"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-8 py-4 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/15"
            >
              Explore Resort
            </Link>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* Floating booking widget */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-5 pb-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <BookingWidget />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#introduction"
        aria-label="Scroll to explore"
        style={{ opacity }}
        className="absolute bottom-[132px] left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/70 lg:flex"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.3em]">Scroll</span>
        <span className="grid h-9 w-5 justify-center rounded-full border border-white/40 pt-1.5">
          <ChevronDown className="h-3 w-3 animate-bounce" />
        </span>
      </motion.a>
    </section>
  );
}
