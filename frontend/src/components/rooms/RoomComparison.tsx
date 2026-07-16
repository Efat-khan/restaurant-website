"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ROOMS } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

const COLS = ["Room", "Price", "Capacity", "Building", "View", "Perfect For", ""];

export function RoomComparison() {
  return (
    <section className="section bg-background">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="At a Glance"
          title={<>Compare every <span className="italic text-gold-gradient">retreat</span></>}
          description="Find the room that fits your escape — side by side."
        />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 overflow-x-auto rounded-[1.75rem] border border-border bg-surface shadow-soft"
        >
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-2">
                {COLS.map((c) => (
                  <th key={c} className="px-6 py-4 font-medium uppercase tracking-[0.12em] text-muted">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROOMS.map((r) => (
                <tr key={r.slug} className="border-b border-border/60 transition hover:bg-surface-2/60 last:border-0">
                  <td className="px-6 py-5 font-display text-base font-semibold text-foreground">{r.name}</td>
                  <td className="px-6 py-5 font-medium text-gold-600">৳{r.price.toLocaleString()}</td>
                  <td className="px-6 py-5 text-foreground/80">{r.capacity}</td>
                  <td className="px-6 py-5 text-foreground/80">{r.bungalow}</td>
                  <td className="px-6 py-5 text-foreground/80">{r.view}</td>
                  <td className="px-6 py-5 text-muted">{r.perfectFor}</td>
                  <td className="px-6 py-5">
                    <Link href={`/rooms/${r.slug}`} className="whitespace-nowrap rounded-full bg-forest-600 px-4 py-2 text-xs font-medium text-sand-50 transition hover:bg-forest-700">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
