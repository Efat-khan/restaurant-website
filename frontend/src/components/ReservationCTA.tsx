"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useReservation } from "./ReservationProvider";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function ReservationCTA() {
  const { open } = useReservation();

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="grid items-center gap-10 overflow-hidden rounded-[2.5rem] bg-cream px-6 py-12 lg:grid-cols-2 lg:px-16 lg:py-16">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink text-balance sm:text-4xl">
            Do You Have Any Dinner Plan Today? Reserve Your Table
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            Make online reservations, read restaurant reviews from diners, and
            earn points towards free meals. OpenTable is a real-time online
            reservation network for fine dining restaurants.
          </p>
          <button
            onClick={open}
            className="mt-8 rounded-full bg-brand-500 px-8 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-600"
          >
            Make Reservation
          </button>
        </motion.div>

        <div className="relative mx-auto aspect-square w-full max-w-sm">
          <motion.div
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-brand-300"
          />
          <div className="absolute inset-8 rounded-full bg-white/70" />
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="absolute inset-10 overflow-hidden rounded-full shadow-card"
          >
            <Image
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80"
              alt="A beautifully served bowl"
              fill
              sizes="(max-width: 1024px) 80vw, 30vw"
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
