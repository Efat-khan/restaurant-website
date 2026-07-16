"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Navigation, ExternalLink, Copy, Check, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { SITE } from "@/lib/site";
import { NEARBY_INFO } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function MapSection() {
  const [copied, setCopied] = useState(false);
  const address = SITE.address.lines.join(", ");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  return (
    <section className="section bg-surface-2">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="Find Us"
          title={<>Wild, yet wonderfully <span className="italic text-gold-gradient">close</span></>}
          description="Tucked into the green of Salna, Gazipur — surrounded by national parkland, yet only an hour from the capital."
        />

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="relative mt-14 overflow-hidden rounded-[2rem] border border-border shadow-card">
          <div className="relative h-[380px] sm:h-[460px]">
            <iframe src={SITE.mapEmbed} title="Reverie Resort location map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full grayscale-[0.15]" />
            {/* animated marker badge */}
            <div className="pointer-events-none absolute left-6 top-6 flex items-center gap-2 rounded-full bg-forest-950/70 px-4 py-2 text-sm font-medium text-sand-50 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400/70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold-400" />
              </span>
              Reverie Resort
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border bg-surface p-5">
            <p className="flex items-center gap-2 text-sm text-muted"><MapPin className="h-4 w-4 text-gold-600" /> {SITE.address.short}</p>
            <div className="flex flex-wrap gap-2">
              <a href={SITE.mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-forest-600 px-5 py-2.5 text-xs font-medium text-sand-50 transition hover:bg-forest-700"><Navigation className="h-3.5 w-3.5" /> Get Directions</a>
              <a href={SITE.mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-xs font-medium text-foreground transition hover:border-gold-500"><ExternalLink className="h-3.5 w-3.5" /> Open Google Maps</a>
              <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-xs font-medium text-foreground transition hover:border-gold-500">
                {copied ? <><Check className="h-3.5 w-3.5 text-emerald-500" /> Copied</> : <><Copy className="h-3.5 w-3.5" /> Copy Address</>}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Nearby info cards */}
        <motion.div variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={viewportOnce} className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {NEARBY_INFO.map((n) => (
            <motion.div key={n.label} variants={fadeUp} className="rounded-2xl border border-border bg-surface p-5">
              <Icon name={n.icon} className="h-5 w-5 text-gold-600" />
              <p className="mt-3 text-xs uppercase tracking-[0.14em] text-muted">{n.label}</p>
              <p className="mt-1 font-medium text-foreground">{n.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
