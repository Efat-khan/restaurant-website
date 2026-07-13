"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { AppleIcon, LeafIcon, PlayIcon } from "./ui/icons";

export function MobileApp() {
  return (
    <section id="app" className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="relative grid items-center gap-10 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-100 to-cream-deep px-6 py-12 lg:grid-cols-2 lg:px-16">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink text-balance sm:text-4xl">
            Never Feel Hungry! Download Our Mobile App &amp; Enjoy Delicious
            Foods
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">
            Make online reservations, read restaurant reviews from diners, and
            earn points towards free meals — all from your pocket.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <StoreButton
              icon={<AppleIcon className="h-7 w-7" />}
              top="Download on the"
              bottom="App Store"
            />
            <StoreButton
              icon={<PlayIcon className="h-6 w-6" />}
              top="GET IT ON"
              bottom="Google Play"
            />
          </div>
        </motion.div>

        {/* Phone mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-full max-w-[260px]"
        >
          <div className="relative rounded-[2.5rem] border-[10px] border-ink bg-ink p-2 shadow-2xl">
            <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />
            <div className="overflow-hidden rounded-[2rem] bg-cream">
              <div className="flex items-center gap-2 px-4 py-3">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-500 text-white">
                  <LeafIcon className="h-4 w-4" />
                </span>
                <span className="font-display text-sm font-bold text-ink">
                  Bites
                </span>
              </div>
              <div className="relative aspect-[9/12] w-full">
                <Image
                  src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=500&q=80"
                  alt="Bites mobile app"
                  fill
                  sizes="260px"
                  className="object-cover"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
                  <p className="font-display text-sm font-bold text-ink">
                    Fresh Salad Bowl
                  </p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-sm font-bold text-brand-600">
                      $35.00
                    </span>
                    <span className="rounded-full bg-brand-500 px-3 py-1 text-[10px] font-semibold text-white">
                      Order Now
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StoreButton({
  icon,
  top,
  bottom,
}: {
  icon: React.ReactNode;
  top: string;
  bottom: string;
}) {
  return (
    <a
      href="#"
      className="flex items-center gap-3 rounded-2xl bg-ink px-5 py-3 text-white transition hover:-translate-y-0.5 hover:bg-ink-soft"
    >
      {icon}
      <span className="text-left leading-tight">
        <span className="block text-[10px] uppercase tracking-wide text-white/70">
          {top}
        </span>
        <span className="block font-display text-sm font-bold">{bottom}</span>
      </span>
    </a>
  );
}
