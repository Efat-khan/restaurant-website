"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { RoomCard } from "@/components/rooms/RoomCard";
import { ROOMS } from "@/lib/data";
import { stagger, viewportOnce } from "@/lib/motion";

export function FeaturedRooms() {
  const rooms = ROOMS.slice(0, 3);
  return (
    <section className="section relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            kicker="Stay With Us"
            title={<>Bungalows in <span className="italic text-gold-gradient">the wild</span></>}
            description="Four distinct retreats, each framed by a different face of the estate — forest, garden, water and sky."
            className="max-w-xl"
          />
          <ButtonLink href="/rooms" variant="outline" className="shrink-0">View All Rooms</ButtonLink>
        </div>

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {rooms.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
