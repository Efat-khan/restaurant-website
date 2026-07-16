"use client";

import Image from "@/components/ui/SmartImage";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BedDouble, CalendarDays, Users, UserRound, ClipboardList, CreditCard,
  Check, ChevronLeft, ChevronRight, Minus, Plus, PartyPopper, Star,
  Wallet, Building2, Sparkles,
} from "lucide-react";
import { ROOMS, PACKAGES, getRoom } from "@/lib/data";

const STEPS = [
  { id: 1, label: "Room", icon: BedDouble },
  { id: 2, label: "Dates", icon: CalendarDays },
  { id: 3, label: "Guests", icon: Users },
  { id: 4, label: "Details", icon: UserRound },
  { id: 5, label: "Summary", icon: ClipboardList },
  { id: 6, label: "Payment", icon: CreditCard },
];

const MEALS = [
  { id: "none", label: "Room only", price: 0 },
  { id: "breakfast", label: "Breakfast", price: 500 },
  { id: "halfboard", label: "Half board", price: 1200 },
  { id: "fullboard", label: "Full board", price: 2000 },
];

const nightsBetween = (a: string, b: string) => {
  if (!a || !b) return 0;
  const d = (new Date(b).getTime() - new Date(a).getTime()) / 86_400_000;
  return d > 0 ? Math.round(d) : 0;
};

export function BookingWizard() {
  const params = useSearchParams();
  const today = new Date().toISOString().split("T")[0];

  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);
  const [done, setDone] = useState(false);
  const [ref] = useState(() => "RVR-" + Math.random().toString(36).slice(2, 7).toUpperCase());

  const [form, setForm] = useState({
    room: params.get("room") ?? ROOMS[0].slug,
    pkg: params.get("package") ?? "",
    arrival: params.get("arrival") ?? "",
    departure: params.get("departure") ?? "",
    adults: 2,
    children: 0,
    meal: "breakfast",
    name: "",
    phone: "",
    email: "",
    address: "",
    requests: "",
    payment: "later",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const room = getRoom(form.room) ?? ROOMS[0];
  const nights = nightsBetween(form.arrival, form.departure);
  const meal = MEALS.find((m) => m.id === form.meal)!;
  const guests = form.adults + form.children;

  const roomTotal = room.price * Math.max(nights, 0);
  const mealTotal = meal.price * Math.max(nights, 0) * guests;
  const subtotal = roomTotal + mealTotal;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  const validateStep = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 2) {
      if (!form.arrival) e.arrival = "Select an arrival date";
      if (!form.departure) e.departure = "Select a departure date";
      if (form.arrival && form.departure && nights < 1) e.departure = "Departure must be after arrival";
    }
    if (s === 4) {
      if (!form.name.trim()) e.name = "Required";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = "Valid email required";
      if (!form.phone.trim()) e.phone = "Required";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const go = (d: number) => {
    if (d > 0 && !validateStep(step)) return;
    setDir(d);
    setStep((s) => Math.min(6, Math.max(1, s + d)));
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (done) return <Confirmation form={form} room={room} nights={nights} total={total} reference={ref} />;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
      {/* Main */}
      <div>
        {/* Stepper */}
        <ol className="mb-10 flex items-center">
          {STEPS.map((s, i) => {
            const state = step === s.id ? "current" : step > s.id ? "done" : "todo";
            return (
              <li key={s.id} className="flex flex-1 items-center last:flex-none">
                <div className="flex flex-col items-center gap-1.5">
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-full border text-sm transition ${
                      state === "current" ? "border-gold-500 bg-gold-500 text-forest-900" :
                      state === "done" ? "border-emerald-500 bg-emerald-500 text-white" :
                      "border-border bg-surface text-muted"
                    }`}
                  >
                    {state === "done" ? <Check className="h-4 w-4" /> : <s.icon className="h-4 w-4" />}
                  </span>
                  <span className={`hidden text-[0.68rem] font-medium sm:block ${step === s.id ? "text-foreground" : "text-muted"}`}>{s.label}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <span className={`mx-1 h-px flex-1 sm:mx-2 ${step > s.id ? "bg-emerald-500" : "bg-border"}`} />
                )}
              </li>
            );
          })}
        </ol>

        <div className="rounded-[1.75rem] border border-border bg-surface p-6 shadow-soft sm:p-8">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: dir * 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -30 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {step === 1 && (
                <Step title="Choose your room" hint="Select the bungalow that calls to you.">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {ROOMS.map((r) => {
                      const on = form.room === r.slug;
                      return (
                        <button key={r.slug} onClick={() => set("room", r.slug)} className={`group flex gap-4 rounded-2xl border p-3 text-left transition ${on ? "border-gold-500 bg-gold-500/5" : "border-border hover:border-gold-500/40"}`}>
                          <span className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl">
                            <Image src={r.image} alt="" fill sizes="96px" className="object-cover" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold text-foreground">{r.name}</span>
                            <span className="block truncate text-xs text-muted">{r.bungalow}</span>
                            <span className="mt-1 block text-sm font-medium text-gold-600">৳{r.price.toLocaleString()}/night</span>
                          </span>
                          <span className={`mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${on ? "border-gold-500 bg-gold-500 text-forest-900" : "border-border"}`}>{on && <Check className="h-3 w-3" />}</span>
                        </button>
                      );
                    })}
                  </div>
                  <label className="mt-5 block">
                    <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">Package (optional)</span>
                    <select value={form.pkg} onChange={(e) => set("pkg", e.target.value)} className={input}>
                      <option value="" className="bg-surface">No package — room only</option>
                      {PACKAGES.map((p) => <option key={p.slug} value={p.slug} className="bg-surface">{p.name}</option>)}
                    </select>
                  </label>
                </Step>
              )}

              {step === 2 && (
                <Step title="When will you arrive?" hint="Pick your arrival and departure dates.">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Arrival" error={errors.arrival}>
                      <input type="date" min={today} value={form.arrival} onChange={(e) => set("arrival", e.target.value)} className={`${input} [color-scheme:light] dark:[color-scheme:dark]`} />
                    </Field>
                    <Field label="Departure" error={errors.departure}>
                      <input type="date" min={form.arrival || today} value={form.departure} onChange={(e) => set("departure", e.target.value)} className={`${input} [color-scheme:light] dark:[color-scheme:dark]`} />
                    </Field>
                  </div>
                  {nights > 0 && <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-sm text-emerald-600"><Check className="h-4 w-4" /> {nights} night{nights > 1 ? "s" : ""} selected</p>}
                  <div className="mt-6">
                    <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">Meal plan</span>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {MEALS.map((m) => {
                        const on = form.meal === m.id;
                        return (
                          <button key={m.id} onClick={() => set("meal", m.id)} className={`rounded-2xl border p-3 text-center text-sm transition ${on ? "border-gold-500 bg-gold-500/5 text-foreground" : "border-border text-muted hover:border-gold-500/40"}`}>
                            <span className="block font-medium text-foreground">{m.label}</span>
                            <span className="mt-0.5 block text-xs">{m.price ? `+৳${m.price}` : "Included"}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </Step>
              )}

              {step === 3 && (
                <Step title="Who's coming?" hint="Let us know your party size.">
                  <div className="space-y-4">
                    <Counter label="Adults" sub="Ages 13+" value={form.adults} min={1} onChange={(v) => set("adults", v)} />
                    <Counter label="Children" sub="Ages 0–12" value={form.children} min={0} onChange={(v) => set("children", v)} />
                  </div>
                  <p className="mt-6 text-sm text-muted">Extra bedding for children can be arranged at no charge — just note it in the next step.</p>
                </Step>
              )}

              {step === 4 && (
                <Step title="Your details" hint="So we can confirm and welcome you personally.">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full Name" error={errors.name}><input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name" className={input} /></Field>
                    <Field label="Phone" error={errors.phone}><input value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+880 …" className={input} /></Field>
                    <Field label="Email" error={errors.email}><input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" className={input} /></Field>
                    <Field label="Address"><input value={form.address} onChange={(e) => set("address", e.target.value)} placeholder="City, Country" className={input} /></Field>
                  </div>
                  <Field label="Special Requests"><textarea value={form.requests} onChange={(e) => set("requests", e.target.value)} rows={3} placeholder="Anniversary, dietary needs, early check-in…" className={`${input} mt-0`} /></Field>
                </Step>
              )}

              {step === 5 && (
                <Step title="Review your stay" hint="Everything look right?">
                  <div className="overflow-hidden rounded-2xl border border-border">
                    <SummaryRow label="Room" value={`${room.name} · ${room.bungalow}`} />
                    {form.pkg && <SummaryRow label="Package" value={PACKAGES.find((p) => p.slug === form.pkg)?.name ?? "—"} />}
                    <SummaryRow label="Dates" value={form.arrival && form.departure ? `${form.arrival} → ${form.departure} (${nights} night${nights > 1 ? "s" : ""})` : "Not set"} />
                    <SummaryRow label="Guests" value={`${form.adults} adult${form.adults > 1 ? "s" : ""}${form.children ? `, ${form.children} child${form.children > 1 ? "ren" : ""}` : ""}`} />
                    <SummaryRow label="Meals" value={meal.label} />
                    <SummaryRow label={`Room (${nights} × ৳${room.price.toLocaleString()})`} value={`৳${roomTotal.toLocaleString()}`} />
                    {mealTotal > 0 && <SummaryRow label="Meals" value={`৳${mealTotal.toLocaleString()}`} />}
                    <SummaryRow label="Taxes & service (5%)" value={`৳${tax.toLocaleString()}`} />
                    <div className="flex items-center justify-between bg-surface-2 px-5 py-4">
                      <span className="font-display text-lg font-semibold text-foreground">Total</span>
                      <span className="font-display text-xl font-semibold text-gold-gradient">৳{total.toLocaleString()}</span>
                    </div>
                  </div>
                </Step>
              )}

              {step === 6 && (
                <Step title="How would you like to pay?" hint="No charge now — choose what suits you.">
                  <div className="space-y-3">
                    {[
                      { id: "later", label: "Pay at the Resort", sub: "Reserve now, settle on arrival", icon: Wallet },
                      { id: "online", label: "Pay Online", sub: "Secure card payment (coming soon)", icon: CreditCard },
                      { id: "corporate", label: "Corporate Booking", sub: "Invoice to your organisation", icon: Building2 },
                    ].map(({ id, label, sub, icon: Ic }) => {
                      const on = form.payment === id;
                      return (
                        <button key={id} onClick={() => set("payment", id)} className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${on ? "border-gold-500 bg-gold-500/5" : "border-border hover:border-gold-500/40"}`}>
                          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest-600/10 text-gold-600"><Ic className="h-5 w-5" /></span>
                          <span className="flex-1">
                            <span className="block text-sm font-semibold text-foreground">{label}</span>
                            <span className="block text-xs text-muted">{sub}</span>
                          </span>
                          <span className={`grid h-5 w-5 place-items-center rounded-full border ${on ? "border-gold-500 bg-gold-500 text-forest-900" : "border-border"}`}>{on && <Check className="h-3 w-3" />}</span>
                        </button>
                      );
                    })}
                  </div>
                </Step>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Nav */}
          <div className="mt-8 flex items-center justify-between">
            <button onClick={() => go(-1)} disabled={step === 1} className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground transition enabled:hover:border-gold-500 disabled:opacity-40">
              <ChevronLeft className="h-4 w-4" /> Back
            </button>
            {step < 6 ? (
              <button onClick={() => go(1)} className="inline-flex items-center gap-1.5 rounded-full bg-forest-600 px-7 py-3 text-sm font-medium text-sand-50 transition hover:bg-forest-700">
                Continue <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button onClick={() => setDone(true)} className="inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-7 py-3 text-sm font-medium text-forest-900 transition hover:bg-gold-400">
                Confirm Booking <Check className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Sticky summary */}
      <aside className="lg:sticky lg:top-24 lg:h-fit">
        <div className="overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-card">
          <div className="relative h-36">
            <Image src={room.image} alt={room.name} fill sizes="400px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <p className="font-display text-lg font-semibold text-white">{room.name}</p>
              <p className="text-xs text-white/80">{room.bungalow}</p>
            </div>
          </div>
          <div className="space-y-2.5 p-6 text-sm">
            <Line label="Dates" value={nights ? `${nights} night${nights > 1 ? "s" : ""}` : "—"} />
            <Line label="Guests" value={`${guests}`} />
            <Line label="Meals" value={meal.label} />
            <Line label={`Room × ${nights || 0}`} value={`৳${roomTotal.toLocaleString()}`} />
            {mealTotal > 0 && <Line label="Meals" value={`৳${mealTotal.toLocaleString()}`} />}
            <Line label="Taxes (5%)" value={`৳${tax.toLocaleString()}`} />
            <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
              <span className="font-display text-base font-semibold text-foreground">Total</span>
              <span className="font-display text-lg font-semibold text-gold-gradient">৳{total.toLocaleString()}</span>
            </div>
            <p className="flex items-center gap-1.5 pt-1 text-xs text-muted"><Star className="h-3 w-3 fill-gold-500 text-gold-500" /> Best-rate guarantee · Free cancellation 72h</p>
          </div>
        </div>
      </aside>
    </div>
  );
}

const input = "mt-0 w-full rounded-2xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-gold-500";

function Step({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-foreground">{title}</h2>
      <p className="mt-1 text-sm text-muted">{hint}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="mt-4 block first:mt-0">
      <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-red-500">{error}</span>}
    </label>
  );
}

function Counter({ label, sub, value, min, onChange }: { label: string; sub: string; value: number; min: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-border bg-surface px-5 py-4">
      <span>
        <span className="block font-medium text-foreground">{label}</span>
        <span className="block text-xs text-muted">{sub}</span>
      </span>
      <span className="flex items-center gap-4">
        <button onClick={() => onChange(Math.max(min, value - 1))} aria-label={`Decrease ${label}`} className="grid h-9 w-9 place-items-center rounded-full border border-border text-foreground transition hover:border-gold-500 disabled:opacity-40" disabled={value <= min}><Minus className="h-4 w-4" /></button>
        <span className="w-6 text-center font-display text-lg font-semibold text-foreground">{value}</span>
        <button onClick={() => onChange(value + 1)} aria-label={`Increase ${label}`} className="grid h-9 w-9 place-items-center rounded-full border border-border text-foreground transition hover:border-gold-500"><Plus className="h-4 w-4" /></button>
      </span>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3.5 text-sm last:border-0">
      <span className="text-muted">{label}</span>
      <span className="text-right font-medium text-foreground">{value}</span>
    </div>
  );
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-muted">
      <span>{label}</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  );
}

function Confirmation({ form, room, nights, total, reference }: { form: { name: string; email: string; arrival: string }; room: { name: string }; nights: number; total: number; reference: string }) {
  return (
    <motion.div role="status" aria-live="polite" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl text-center">
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
        className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-500/15 text-emerald-500"
      >
        <PartyPopper className="h-9 w-9" />
      </motion.span>
      <h2 className="mt-7 font-display text-3xl font-semibold text-foreground sm:text-4xl">Your reverie is booked</h2>
      <p className="mx-auto mt-4 max-w-md text-muted">
        Thank you, {form.name.split(" ")[0] || "traveller"}. We've reserved <strong className="text-foreground">{room.name}</strong>
        {nights ? <> for <strong className="text-foreground">{nights} night{nights > 1 ? "s" : ""}</strong></> : null}. A confirmation has been sent to{" "}
        <strong className="text-foreground">{form.email || "your email"}</strong>.
      </p>

      <div className="mx-auto mt-8 max-w-sm rounded-[1.5rem] border border-gold-500/40 bg-surface p-6 text-left shadow-card">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.16em] text-muted">Booking reference</span>
          <Sparkles className="h-4 w-4 text-gold-600" />
        </div>
        <p className="mt-2 font-display text-2xl font-semibold tracking-wider text-foreground">{reference}</p>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-sm">
          <span className="text-muted">Estimated total</span>
          <span className="font-display text-lg font-semibold text-gold-gradient">৳{total.toLocaleString()}</span>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a href="/" className="rounded-full bg-forest-600 px-7 py-3.5 text-sm font-medium text-sand-50 transition hover:bg-forest-700">Back to Home</a>
        <a href="/experiences" className="rounded-full border border-gold-500/50 px-7 py-3.5 text-sm font-medium text-foreground transition hover:bg-gold-500/10">Plan Experiences</a>
      </div>
      <p className="mt-6 text-xs text-muted">A member of our team will call you to finalise the details. This is a demo confirmation — no payment was taken.</p>
    </motion.div>
  );
}
