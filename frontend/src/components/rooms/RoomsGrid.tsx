"use client";

import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Maximize, BedDouble, Check, ArrowRight } from "lucide-react";
import { ROOMS } from "@/lib/data";
import { fadeUp, stagger, viewportOnce, blurUp } from "@/lib/motion";

export function RoomsGrid() {
  return (
    <section className="section bg-background">
      <div className="mx-auto max-w-7xl space-y-24 px-5 lg:px-8">
        {ROOMS.map((room, i) => (
          <motion.article
            key={room.slug}
            id={room.slug}
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className={`grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
              i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            {/* Image */}
            <motion.div variants={blurUp} className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-card">
              <Image
                src={room.image}
                alt={`${room.name} — ${room.bungalow}`}
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-forest-950/50 px-3 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-sand-50 backdrop-blur-md">
                {room.bungalow}
              </span>
            </motion.div>

            {/* Copy */}
            <div>
              <motion.p variants={fadeUp} className="kicker text-gold-600">
                From ৳{room.price.toLocaleString()} / night
              </motion.p>
              <motion.h2 variants={fadeUp} className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">
                {room.name}
              </motion.h2>
              <motion.p variants={fadeUp} className="mt-4 max-w-md leading-relaxed text-muted">
                {room.story}
              </motion.p>

              <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-5 text-sm text-muted">
                <span className="inline-flex items-center gap-2"><Users className="h-4 w-4 text-gold-600" /> {room.capacity}</span>
                <span className="inline-flex items-center gap-2"><Maximize className="h-4 w-4 text-gold-600" /> {room.size}</span>
                <span className="inline-flex items-center gap-2"><BedDouble className="h-4 w-4 text-gold-600" /> {room.bed}</span>
              </motion.div>

              <motion.ul variants={fadeUp} className="mt-6 grid grid-cols-2 gap-3">
                {room.amenities.map((a) => (
                  <li key={a} className="flex items-center gap-2 text-sm text-foreground/80">
                    <Check className="h-4 w-4 shrink-0 text-emerald-500" /> {a}
                  </li>
                ))}
              </motion.ul>

              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={`/booking?room=${room.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-8 py-3.5 text-sm font-medium text-forest-900 shadow-gold transition hover:-translate-y-0.5 hover:bg-gold-400"
                >
                  Book This Room <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href={`/rooms/${room.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-gold-500/50 px-7 py-3.5 text-sm font-medium text-foreground transition hover:bg-gold-500/10"
                >
                  View Details
                </Link>
              </motion.div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
