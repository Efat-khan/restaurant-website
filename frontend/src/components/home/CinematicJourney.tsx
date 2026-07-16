"use client";

import Image from "@/components/ui/SmartImage";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const img = (id: string, w = 1800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const PANELS = [
  { index: "01", kicker: "Arrival", title: "One hour from Dhaka, a world apart.", image: img("1469474968028-56623f02e42e") },
  { index: "02", kicker: "Discovery", title: "Five acres unfold before you.", image: img("1444201983204-c43cbc5d05f6") },
  { index: "03", kicker: "Luxury", title: "Comfort, wrapped in nature.", image: img("1618773928121-c32242e63f39") },
  { index: "04", kicker: "Nature", title: "Mornings that begin with birdsong.", image: img("1466978913421-dad2ebd01d17") },
  { index: "05", kicker: "Celebration", title: "Moments meant to be remembered.", image: img("1519741497674-611481863552") },
];

/** A pinned, horizontally-scrolling cinematic sequence — the homepage's trailer. */
export function CinematicJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (mq.matches) return;
    if (!sectionRef.current || !trackRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const getScrollAmount = () => track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  if (reduced) {
    return (
      <section className="bg-forest-950 py-2">
        <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-5">
          {PANELS.map((p) => (
            <Panel key={p.index} panel={p} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} aria-label="The Reverie journey" className="relative overflow-hidden bg-forest-950">
      <div ref={trackRef} className="flex h-[100svh] w-max will-change-transform">
        {PANELS.map((p) => (
          <Panel key={p.index} panel={p} full />
        ))}
      </div>
    </section>
  );
}

function Panel({ panel, full }: { panel: (typeof PANELS)[number]; full?: boolean }) {
  return (
    <div className={`relative flex items-end overflow-hidden ${full ? "h-full w-screen shrink-0" : "aspect-[4/5]"}`}>
      <Image src={panel.image} alt={panel.title} fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/15 to-forest-950/35" />
      <div className="relative z-10 max-w-lg px-8 pb-14 sm:px-12 lg:px-16 lg:pb-20">
        <span aria-hidden className="font-display text-5xl font-semibold text-white/10 lg:text-6xl">{panel.index}</span>
        <p className="kicker mt-2 text-gold-300">{panel.kicker}</p>
        <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-white text-balance sm:text-3xl lg:text-4xl">{panel.title}</h3>
      </div>
    </div>
  );
}
