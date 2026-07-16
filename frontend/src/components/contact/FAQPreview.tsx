"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Plus, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONTACT_FAQS } from "@/lib/data";

export function FAQPreview() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section bg-surface-2">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <SectionHeading
          kicker="Before You Ask"
          title={<>Common <span className="italic text-gold-gradient">questions</span></>}
        />
        <div className="mt-12 divide-y divide-border overflow-hidden rounded-[1.75rem] border border-border bg-surface">
          {CONTACT_FAQS.map((f, i) => {
            const active = open === i;
            return (
              <div key={f.q}>
                <button onClick={() => setOpen(active ? null : i)} aria-expanded={active} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-surface-2">
                  <span className="font-display text-lg font-medium text-foreground">{f.q}</span>
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-gold-600 transition-transform duration-300 ${active ? "rotate-45 bg-gold-500 text-forest-900" : ""}`}><Plus className="h-4 w-4" /></span>
                </button>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                      <p className="px-6 pb-5 text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <Link href="/faq" className="inline-flex items-center gap-2 rounded-full border border-gold-500/50 px-7 py-3.5 text-sm font-medium text-foreground transition hover:bg-gold-500/10">
            View all FAQs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
