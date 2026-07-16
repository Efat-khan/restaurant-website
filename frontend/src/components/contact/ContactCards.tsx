"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { SITE, whatsappLink } from "@/lib/site";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const chip = "inline-flex items-center gap-1.5 rounded-full bg-forest-600/10 px-3.5 py-2 text-xs font-medium text-forest-600 transition hover:bg-gold-500 hover:text-forest-900 dark:text-forest-300";

export function ContactCards() {
  return (
    <section id="contact-cards" className="section scroll-mt-20 bg-background">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={viewportOnce} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Location */}
          <motion.div variants={fadeUp} className="glass flex flex-col rounded-[1.75rem] p-6 shadow-soft" style={{ background: "var(--glass-bg)" }}>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-500/15 text-gold-600"><MapPin className="h-5 w-5" /></span>
            <h3 className="mt-5 font-display text-lg font-semibold text-foreground">Location</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{SITE.address.lines.join(", ")}</p>
            <a href={SITE.mapLink} target="_blank" rel="noopener noreferrer" className={`${chip} mt-4 self-start`}>Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" /></a>
          </motion.div>

          {/* Phone */}
          <motion.div variants={fadeUp} className="glass flex flex-col rounded-[1.75rem] p-6 shadow-soft" style={{ background: "var(--glass-bg)" }}>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-500/15 text-gold-600"><Phone className="h-5 w-5" /></span>
            <h3 className="mt-5 font-display text-lg font-semibold text-foreground">Phone</h3>
            <div className="mt-2 flex-1 space-y-1 text-sm text-muted">
              {SITE.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block transition hover:text-gold-600">{p}</a>)}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={`tel:${SITE.phones[0].replace(/\s/g, "")}`} className={chip}><Phone className="h-3.5 w-3.5" /> Call</a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={chip}><WhatsappIcon className="h-3.5 w-3.5" /> WhatsApp</a>
            </div>
          </motion.div>

          {/* Email */}
          <motion.div variants={fadeUp} className="glass flex flex-col rounded-[1.75rem] p-6 shadow-soft" style={{ background: "var(--glass-bg)" }}>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-500/15 text-gold-600"><Mail className="h-5 w-5" /></span>
            <h3 className="mt-5 font-display text-lg font-semibold text-foreground">Email</h3>
            <p className="mt-2 flex-1 break-all text-sm text-muted">{SITE.email}</p>
            <a href={`mailto:${SITE.email}`} className={`${chip} mt-4 self-start`}><Mail className="h-3.5 w-3.5" /> Send Email</a>
          </motion.div>

          {/* Business hours */}
          <motion.div variants={fadeUp} className="glass flex flex-col rounded-[1.75rem] p-6 shadow-soft" style={{ background: "var(--glass-bg)" }}>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-500/15 text-gold-600"><Clock className="h-5 w-5" /></span>
            <h3 className="mt-5 font-display text-lg font-semibold text-foreground">Business Hours</h3>
            <div className="mt-2 flex-1 space-y-1.5 text-sm text-muted">
              <p className="flex justify-between"><span>Open</span><span className="font-medium text-foreground">Every day</span></p>
              <p className="flex justify-between"><span>Morning</span><span className="font-medium text-foreground">8:00 AM</span></p>
              <p className="flex justify-between"><span>Evening</span><span className="font-medium text-foreground">10:00 PM</span></p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> 24h emergency support
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
