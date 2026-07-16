"use client";

import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  ChevronLeft, ChevronRight, Users, Maximize, BedDouble, Bath, Eye,
  Check, Star, Plus, CalendarDays, Home, ShieldCheck, Sparkles, MapPin,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { RoomCard } from "@/components/rooms/RoomCard";
import {
  type Room, ROOM_REVIEWS, HOUSE_RULES, CANCELLATION_POINTS, ROOM_FAQS, ATTRACTIONS,
} from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function RoomDetail({ room, related }: { room: Room; related: Room[] }) {
  const images = [room.image, ...room.gallery];
  const [active, setActive] = useState(0);
  const next = () => setActive((i) => (i + 1) % images.length);
  const prev = () => setActive((i) => (i - 1 + images.length) % images.length);

  const facts = [
    { icon: Users, label: "Capacity", value: room.capacity },
    { icon: Maximize, label: "Size", value: room.size },
    { icon: BedDouble, label: "Bed", value: room.bed },
    { icon: Bath, label: "Bathroom", value: room.bathroom },
    { icon: Eye, label: "View", value: room.view },
    { icon: Home, label: "Bungalow", value: room.bungalow },
  ];

  return (
    <>
      {/* Hero gallery slider */}
      <section className="vignette relative h-[68vh] min-h-[460px] overflow-hidden pt-[72px]">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image src={images[active]} alt={`${room.name} view ${active + 1}`} fill priority sizes="100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/25 to-forest-950/40" />

        {/* controls */}
        <button onClick={prev} aria-label="Previous image" className="absolute left-4 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25 lg:left-8">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button onClick={next} aria-label="Next image" className="absolute right-4 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25 lg:right-8">
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-8 lg:px-8">
          <nav className="mb-4 flex items-center gap-2 text-xs text-white/70">
            <Link href="/" className="hover:text-gold-300">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/rooms" className="hover:text-gold-300">Rooms</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-gold-300">{room.name}</span>
          </nav>
          <span className="w-fit rounded-full bg-forest-950/40 px-3 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-sand-50 backdrop-blur-md">{room.bungalow}</span>
          <h1 className="mt-3 font-display text-4xl font-semibold text-white text-balance sm:text-5xl">{room.name}</h1>
          <p className="mt-2 max-w-xl text-white/80">{room.tagline}</p>
          {/* thumbnails */}
          <div className="mt-5 flex gap-2">
            {images.map((src, i) => (
              <button key={i} onClick={() => setActive(i)} aria-label={`View image ${i + 1}`} className={`relative h-12 w-16 overflow-hidden rounded-lg ring-2 transition ${i === active ? "ring-gold-400" : "ring-transparent opacity-70 hover:opacity-100"}`}>
                <Image src={src} alt="" fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="section bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.6fr_1fr] lg:gap-16 lg:px-8">
          {/* Left */}
          <div className="space-y-14">
            {/* Overview */}
            <Reveal>
              <div>
                <p className="kicker text-gold-600">The Room</p>
                <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Your private corner of the estate</h2>
                <p className="mt-4 leading-relaxed text-muted">{room.story}</p>
                <p className="mt-3 leading-relaxed text-muted">
                  {room.name} is designed for {room.perfectFor.toLowerCase()}. Expect crafted interiors,
                  natural light and the kind of quiet that only five acres of forest can offer.
                </p>
              </div>
            </Reveal>

            {/* Facts */}
            <motion.div variants={stagger(0.06)} initial="hidden" whileInView="show" viewport={viewportOnce} className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {facts.map(({ icon: Ic, label, value }) => (
                <motion.div key={label} variants={fadeUp} className="rounded-2xl border border-border bg-surface p-5">
                  <Ic className="h-5 w-5 text-gold-600" />
                  <p className="mt-3 text-xs uppercase tracking-[0.14em] text-muted">{label}</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{value}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Amenities */}
            <Reveal>
              <div>
                <h3 className="font-display text-2xl font-semibold text-foreground">Room amenities</h3>
                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {room.amenities.map((a) => (
                    <li key={a} className="flex items-center gap-2.5 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground/85">
                      <Check className="h-4 w-4 shrink-0 text-emerald-500" /> {a}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Availability calendar (UI only) */}
            <Reveal>
              <AvailabilityCalendar />
            </Reveal>

            {/* House rules + cancellation */}
            <div className="grid gap-6 sm:grid-cols-2">
              <Reveal>
                <div className="h-full rounded-2xl border border-border bg-surface p-6">
                  <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-foreground">
                    <ShieldCheck className="h-5 w-5 text-gold-600" /> House Rules
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-muted">
                    {HOUSE_RULES.map((r) => (
                      <li key={r} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-500" /> {r}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal>
                <div className="h-full rounded-2xl border border-border bg-surface p-6">
                  <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-foreground">
                    <CalendarDays className="h-5 w-5 text-gold-600" /> Cancellation
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-muted">
                    {CANCELLATION_POINTS.map((r) => (
                      <li key={r} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> {r}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* Nearby attractions */}
            <Reveal>
              <div>
                <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-foreground">
                  <MapPin className="h-5 w-5 text-gold-600" /> Nearby Attractions
                </h3>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {ATTRACTIONS.map((a) => (
                    <div key={a.name} className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface px-4 py-3">
                      <span>
                        <span className="block text-sm font-medium text-foreground">{a.name}</span>
                        <span className="block text-xs text-muted">{a.note}</span>
                      </span>
                      <span className="shrink-0 rounded-full bg-forest-600/10 px-3 py-1 text-xs font-medium text-forest-600 dark:text-forest-300">{a.distance}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Reviews */}
            <Reveal>
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-display text-2xl font-semibold text-foreground">Guest Reviews</h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-gold-500/15 px-3 py-1 text-sm font-medium text-gold-700 dark:text-gold-300">
                    <Star className="h-3.5 w-3.5 fill-current" /> 4.9
                  </span>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {ROOM_REVIEWS.map((rev) => (
                    <figure key={rev.name} className="rounded-2xl border border-border bg-surface p-5">
                      <div className="flex gap-1">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
                        ))}
                      </div>
                      <blockquote className="mt-3 text-sm leading-relaxed text-foreground/85">“{rev.quote}”</blockquote>
                      <figcaption className="mt-4 flex items-center gap-3">
                        <span className="relative h-9 w-9 overflow-hidden rounded-full">
                          <Image src={rev.avatar} alt={rev.name} fill sizes="36px" className="object-cover" />
                        </span>
                        <span className="text-xs">
                          <span className="block font-medium text-foreground">{rev.name}</span>
                          <span className="block text-muted">{rev.date}</span>
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* FAQ */}
            <Reveal>
              <div>
                <h3 className="font-display text-2xl font-semibold text-foreground">Frequently Asked</h3>
                <div className="mt-5 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
                  {ROOM_FAQS.map((f, i) => <FaqRow key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />)}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Sticky booking card */}
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-[1.75rem] border border-border bg-surface p-6 shadow-card">
              <div className="flex items-end justify-between">
                <div>
                  <span className="font-display text-3xl font-semibold text-foreground">৳{room.price.toLocaleString()}</span>
                  <span className="ml-1 text-sm text-muted">/ night</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-gold-500/15 px-2.5 py-1 text-xs font-medium text-gold-700 dark:text-gold-300">
                  <Star className="h-3 w-3 fill-current" /> 4.9
                </span>
              </div>

              <div className="mt-5 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <MiniField label="Arrival"><input type="date" className={miniInput} /></MiniField>
                  <MiniField label="Departure"><input type="date" className={miniInput} /></MiniField>
                </div>
                <MiniField label="Guests">
                  <select className={miniInput} defaultValue="2">
                    {["1", "2", "3", "4", "5", "6+"].map((g) => <option key={g} className="bg-surface">{g}</option>)}
                  </select>
                </MiniField>
              </div>

              <Link
                href={`/booking?room=${room.slug}`}
                className="mt-5 flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-sm font-medium text-forest-900 transition hover:bg-gold-400"
              >
                Book Now
              </Link>
              <p className="mt-3 text-center text-xs text-muted">No prepayment — free cancellation up to 72h</p>

              <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm text-muted">
                <li className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-gold-600" /> Best rate when you book direct</li>
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold-600" /> Secure, instant confirmation</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Related rooms */}
      <section className="section bg-surface-2">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-display text-3xl font-semibold text-foreground">You may also love</h2>
            <Link href="/rooms" className="shrink-0 text-sm font-medium text-gold-600 hover:text-gold-500">All rooms →</Link>
          </div>
          <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewportOnce} className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <RoomCard key={r.slug} room={r} />)}
          </motion.div>
        </div>
      </section>
    </>
  );
}

const miniInput = "w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-gold-500 [color-scheme:light] dark:[color-scheme:dark]";

function MiniField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[0.62rem] uppercase tracking-[0.16em] text-muted">{label}</span>
      {children}
    </label>
  );
}

function FaqRow({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div>
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-surface-2" aria-expanded={open}>
        <span className="font-medium text-foreground">{q}</span>
        <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-border text-gold-600 transition-transform ${open ? "rotate-45 bg-gold-500 text-forest-900" : ""}`}>
          <Plus className="h-4 w-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
            <p className="px-5 pb-4 text-sm text-muted">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AvailabilityCalendar() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const monthName = now.toLocaleString("en-US", { month: "long", year: "numeric" });
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = now.getDate();
  // Deterministic "booked" days for a realistic look.
  const booked = new Set([today + 2, today + 3, today + 8, 14, 21, 22, 28].filter((d) => d <= daysInMonth));

  const cells: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-foreground">
          <CalendarDays className="h-5 w-5 text-gold-600" /> Availability
        </h3>
        <span className="text-sm font-medium text-foreground">{monthName}</span>
      </div>
      <div className="mt-5 grid grid-cols-7 gap-1.5 text-center text-xs">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={i} className="py-1 font-medium text-muted">{d}</span>
        ))}
        {cells.map((d, i) => {
          if (d === null) return <span key={i} />;
          const isPast = d < today;
          const isBooked = booked.has(d);
          const unavailable = isPast || isBooked;
          return (
            <span
              key={i}
              className={`grid aspect-square place-items-center rounded-lg text-sm ${
                unavailable
                  ? "text-muted/40 line-through"
                  : "bg-emerald-500/10 font-medium text-emerald-600 dark:text-emerald-400"
              } ${d === today ? "ring-1 ring-gold-500" : ""}`}
            >
              {d}
            </span>
          );
        })}
      </div>
      <div className="mt-5 flex flex-wrap gap-4 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-emerald-500/20" /> Available</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-border" /> Unavailable</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded ring-1 ring-gold-500" /> Today</span>
      </div>
    </div>
  );
}
