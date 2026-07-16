"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQS } from "@/lib/data";

export function Accordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-border overflow-hidden rounded-[1.75rem] border border-border bg-surface">
      {FAQS.map((f, i) => {
        const active = open === i;
        return (
          <div key={f.q}>
            <button
              onClick={() => setOpen(active ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-surface-2 sm:px-8"
              aria-expanded={active}
            >
              <span className="font-display text-lg font-medium text-foreground">{f.q}</span>
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-gold-600 transition-transform duration-300 ${active ? "rotate-45 bg-gold-500 text-forest-900" : ""}`}>
                <Plus className="h-4 w-4" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {active && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-muted sm:px-8">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
