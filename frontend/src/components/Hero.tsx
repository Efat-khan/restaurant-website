"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useReservation } from "./ReservationProvider";
import { ArrowRightIcon, SearchIcon } from "./ui/icons";

const CHIPS = [
  { label: "Dishes", emoji: "🍝", top: "6%" },
  { label: "Dessert", emoji: "🍰", top: "26%" },
  { label: "Drinks", emoji: "🥤", top: "46%" },
  { label: "Platter", emoji: "🍱", top: "66%" },
  { label: "Snacks", emoji: "🍟", top: "86%" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function Hero() {
  const { open } = useReservation();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-cream pt-28 pb-16 lg:pt-36 lg:pb-24"
    >
      {/* decorative dots */}
      <div className="pointer-events-none absolute left-6 top-28 hidden gap-1.5 opacity-60 lg:grid lg:grid-cols-4">
        {Array.from({ length: 16 }).map((_, i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-brand-300" />
        ))}
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        {/* Left copy */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-xs font-semibold text-brand-700"
          >
            🍽️ The taste of happiness
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink text-balance sm:text-5xl lg:text-6xl"
          >
            We Serve The Test <br className="hidden sm:block" /> You Love{" "}
            <span className="inline-block">😊</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-md text-base leading-relaxed text-muted"
          >
            This is a type of restaurant which typically serves food and drinks,
            in addition to light refreshments such as baked goods or snacks. Come
            taste the fresh, hearty flavours we make with love.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={open}
              className="group flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-600"
            >
              Explore Food
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="flex items-center gap-2 rounded-full border border-brand-200 bg-white px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-brand-400 hover:text-brand-600">
              <SearchIcon className="h-4 w-4" />
              Search
            </button>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex items-center gap-8">
            <Stat value="15+" label="Years of service" />
            <span className="h-10 w-px bg-brand-200" />
            <Stat value="120+" label="Signature dishes" />
            <span className="h-10 w-px bg-brand-200" />
            <Stat value="30k+" label="Happy guests" />
          </motion.div>
        </motion.div>

        {/* Right visual */}
        <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-xl">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-square w-full"
          >
            {/* soft radial backdrop */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-brand-100 to-cream-deep blur-[1px]" />
            <div className="absolute inset-10 rounded-full bg-white/60" />

            {/* rotating plate */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-6 overflow-hidden rounded-full shadow-card"
            >
              <Image
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80"
                alt="Fresh plated dish"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
            </motion.div>

            {/* floating leaf */}
            <motion.span
              animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-2 top-4 text-4xl"
            >
              🌿
            </motion.span>
          </motion.div>

          {/* category chips */}
          <div className="absolute right-0 top-0 hidden h-full flex-col justify-center lg:flex">
            {CHIPS.map((chip, i) => (
              <motion.button
                key={chip.label}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.06, x: -4 }}
                style={{ top: chip.top }}
                className="absolute right-[-14px] flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink shadow-soft"
              >
                <span className="text-base">{chip.emoji}</span>
                {chip.label}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-2xl font-bold text-ink">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}
