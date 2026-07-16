"use client";

import Image from "@/components/ui/SmartImage";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Play, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VIDEOS } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function VideoGallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="In Motion"
          title={<>See Reverie <span className="italic text-gold-gradient">come alive</span></>}
          description="Press play and step inside — the light, the water and the quiet that words can't quite hold."
        />

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {VIDEOS.map((v, i) => (
            <motion.button
              key={v.title}
              variants={fadeUp}
              onClick={() => setOpen(i)}
              data-cursor="Play"
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl text-left shadow-soft"
            >
              <Image src={v.poster} alt={v.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/20 to-transparent" />
              <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/15 backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
                <span className="absolute inset-0 animate-ping rounded-full bg-white/20" />
                <Play className="h-6 w-6 translate-x-0.5 fill-white text-white" />
              </span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <h3 className="font-display text-lg font-semibold text-white">{v.title}</h3>
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs text-white backdrop-blur-md">{v.length}</span>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-950/92 p-4 backdrop-blur-sm"
          >
            <button onClick={() => setOpen(null)} aria-label="Close" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20">
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-2xl bg-forest-900"
            >
              <Image src={VIDEOS[open].poster} alt="" fill sizes="90vw" className="object-cover opacity-40" />
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white/15 backdrop-blur">
                    <Play className="h-6 w-6 translate-x-0.5 fill-white text-white" />
                  </span>
                  <p className="mt-4 font-display text-xl text-white">{VIDEOS[open].title}</p>
                  <p className="mt-1 text-sm text-white/60">Video preview — coming soon</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
