"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUp, CalendarCheck, X, BedDouble, HeartHandshake, Briefcase, Phone, Navigation } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.47 14.38c-.29-.15-1.72-.85-1.99-.94-.27-.1-.46-.15-.65.14-.19.29-.75.94-.92 1.13-.17.19-.34.22-.63.07-.29-.15-1.23-.45-2.34-1.44-.86-.77-1.45-1.72-1.62-2.01-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.15-.65-1.57-.89-2.15-.24-.56-.48-.48-.65-.49l-.56-.01c-.19 0-.51.07-.77.36-.27.29-1.01.99-1.01 2.41 0 1.42 1.04 2.79 1.18 2.98.15.19 2.03 3.1 4.92 4.35.69.3 1.22.48 1.64.61.69.22 1.32.19 1.81.12.55-.08 1.72-.7 1.96-1.38.24-.68.24-1.26.17-1.38-.07-.12-.26-.19-.55-.34z"/>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.13c-1.52 0-3.01-.41-4.3-1.18l-.31-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.69 8.24-8.24 8.24z"/>
    </svg>
  );
}

const QUICK_ACTIONS = [
  { label: "Book a Room", href: whatsappLink("Hi Reverie, I'd like to book a room."), Icon: BedDouble },
  { label: "Wedding Inquiry", href: whatsappLink("Hi Reverie, I'd like to enquire about a wedding."), Icon: HeartHandshake },
  { label: "Corporate Inquiry", href: whatsappLink("Hi Reverie, I'd like to enquire about a corporate retreat."), Icon: Briefcase },
  { label: "Call Reception", href: `tel:${SITE.phones[0].replace(/\s/g, "")}`, Icon: Phone },
  { label: "Directions", href: SITE.mapLink, Icon: Navigation },
];

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 640);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed bottom-24 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-5">
        <AnimatePresence>
          {showTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="grid h-12 w-12 place-items-center rounded-full border border-border bg-surface text-foreground shadow-card transition hover:border-gold-500 hover:text-gold-600"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Quick actions popover */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-60 overflow-hidden rounded-3xl border border-border bg-surface p-2 shadow-card"
            >
              <p className="px-3 py-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">Quick contact</p>
              {QUICK_ACTIONS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-foreground transition hover:bg-gold-500/10 hover:text-gold-600"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-forest-600/10 text-gold-600"><Icon className="h-4 w-4" /></span>
                  {label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close quick contact" : "Open WhatsApp quick contact"}
          aria-expanded={open}
          className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-card transition hover:scale-105"
        >
          {!open && <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40" />}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={open ? "x" : "w"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }} className="relative">
              {open ? <X className="h-6 w-6" /> : <WhatsAppGlyph className="h-7 w-7" />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile sticky Book Now bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/90 p-3 backdrop-blur-md sm:hidden">
        <Link href="/booking" className="flex items-center justify-center gap-2 rounded-full bg-gold-500 py-3.5 text-sm font-medium text-forest-900">
          <CalendarCheck className="h-4 w-4" /> Book Your Stay
        </Link>
      </div>
    </>
  );
}
