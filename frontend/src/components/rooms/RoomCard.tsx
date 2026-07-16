"use client";

import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Maximize, BedDouble, ArrowRight } from "lucide-react";
import type { Room } from "@/lib/data";
import { fadeUp } from "@/lib/motion";

export function RoomCard({ room }: { room: Room }) {
  return (
    <motion.article
      id={room.slug}
      variants={fadeUp}
      className="group scroll-mt-28 overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card"
    >
      <Link href={`/rooms/${room.slug}`} data-cursor="Explore" className="relative block aspect-[4/3] overflow-hidden">
        <Image
          src={room.image}
          alt={`${room.name} — ${room.bungalow}`}
          fill
          sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-forest-950/50 px-3 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-sand-50 backdrop-blur-md">
          {room.bungalow}
        </span>
        <span className="absolute bottom-4 right-4 rounded-full bg-gold-500 px-4 py-1.5 text-xs font-semibold text-forest-900">
          ৳{room.price.toLocaleString()}
          <span className="font-normal"> /night</span>
        </span>
      </Link>

      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-foreground">{room.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{room.story}</p>

        <div className="mt-5 flex flex-wrap gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-gold-600" /> {room.capacity}</span>
          <span className="inline-flex items-center gap-1.5"><Maximize className="h-3.5 w-3.5 text-gold-600" /> {room.size}</span>
          <span className="inline-flex items-center gap-1.5"><BedDouble className="h-3.5 w-3.5 text-gold-600" /> {room.bed}</span>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
          <Link
            href={`/rooms/${room.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition hover:text-gold-600"
          >
            View Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href={`/booking?room=${room.slug}`}
            className="rounded-full bg-forest-600 px-5 py-2.5 text-xs font-medium text-sand-50 transition hover:bg-forest-700"
          >
            Book Now
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
