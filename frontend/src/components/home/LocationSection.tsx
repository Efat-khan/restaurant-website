"use client";

import { motion } from "framer-motion";
import { MapPin, Car, Navigation, ParkingSquare, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { SITE } from "@/lib/site";
import { ATTRACTIONS } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const INFO = [
  { icon: Car, label: "Drive Time", value: "1 hour from Dhaka" },
  { icon: Navigation, label: "Directions", value: "Salna, Gazipur 1703" },
  { icon: ParkingSquare, label: "Parking", value: "Free on-site parking" },
  { icon: Clock, label: "Check-in", value: "2:00 PM daily" },
];

export function LocationSection() {
  return (
    <section className="section relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          align="left"
          kicker="Find Us"
          title={<>Wild, yet <span className="italic text-gold-gradient">wonderfully close</span></>}
          description="Tucked into the green of Salna, Gazipur — surrounded by national parkland, yet only an hour from the capital."
          className="max-w-xl"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          {/* Map */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="relative min-h-[360px] overflow-hidden rounded-[1.75rem] border border-border shadow-card lg:min-h-full"
          >
            <iframe
              src={SITE.mapEmbed}
              title="Reverie Resort location map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale-[0.2]"
            />
          </motion.div>

          {/* Info */}
          <div>
            <motion.div
              variants={stagger(0.08)}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="grid grid-cols-2 gap-4"
            >
              {INFO.map(({ icon: Ic, label, value }) => (
                <motion.div key={label} variants={fadeUp} className="rounded-2xl border border-border bg-surface p-5">
                  <Ic className="h-5 w-5 text-gold-600" />
                  <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">{label}</p>
                  <p className="mt-1 font-medium text-foreground">{value}</p>
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                <MapPin className="h-5 w-5 text-gold-600" /> Nearby Attractions
              </h3>
              <ul className="mt-4 space-y-3">
                {ATTRACTIONS.map((a) => (
                  <li key={a.name} className="flex items-center justify-between gap-4 border-b border-border/60 pb-3 last:border-0 last:pb-0">
                    <span>
                      <span className="block text-sm font-medium text-foreground">{a.name}</span>
                      <span className="block text-xs text-muted">{a.note}</span>
                    </span>
                    <span className="shrink-0 rounded-full bg-forest-600/10 px-3 py-1 text-xs font-medium text-forest-600 dark:text-forest-300">{a.distance}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <ButtonLink href={SITE.mapLink} variant="primary" className="w-full">
                Get Directions
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
