"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon, FacebookIcon, YoutubeIcon, WhatsappIcon } from "@/components/ui/SocialIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SOCIAL_CARDS } from "@/lib/data";
import { whatsappLink } from "@/lib/site";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import type { SVGProps } from "react";

const GLYPHS: Record<string, (p: SVGProps<SVGSVGElement>) => React.ReactElement> = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  youtube: YoutubeIcon,
  whatsapp: WhatsappIcon,
};

export function SocialSection() {
  return (
    <section className="section bg-background">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="Stay Connected"
          title={<>Follow the <span className="italic text-gold-gradient">reverie</span></>}
          description="A living scrapbook of forest light, garden feasts and the guests who make Reverie what it is."
        />
        <motion.div variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={viewportOnce} className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SOCIAL_CARDS.map((s) => {
            const Glyph = GLYPHS[s.icon];
            const href = s.icon === "whatsapp" ? whatsappLink() : s.href;
            return (
              <motion.a key={s.platform} variants={fadeUp} href={href} target="_blank" rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-3xl border border-border bg-surface p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
                <span className="absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-10 transition-transform duration-700 group-hover:scale-150" style={{ background: s.color }} />
                <div className="relative flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl text-white transition-transform duration-500 group-hover:scale-110" style={{ background: s.color }}>
                    <Glyph className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted transition group-hover:text-gold-600" />
                </div>
                <h3 className="relative mt-5 font-display text-lg font-semibold text-foreground">{s.platform}</h3>
                <p className="relative text-sm text-gold-600">{s.handle}</p>
                <p className="relative mt-3 text-xs font-medium text-foreground/70">{s.followers}</p>
                <p className="relative mt-1 text-xs text-muted">{s.latest}</p>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
