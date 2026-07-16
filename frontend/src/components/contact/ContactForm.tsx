"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  UserRound, CalendarDays, MessageSquare, Check, ChevronLeft, ChevronRight,
  Minus, Plus, PartyPopper, Phone, Mail,
} from "lucide-react";
import { WhatsappIcon } from "@/components/ui/SocialIcons";
import { ROOMS } from "@/lib/data";

const PURPOSES = ["Family", "Couple", "Corporate", "Wedding", "Picnic", "Conference", "Camping", "Photography"];
const STEPS = [
  { id: 1, label: "About You", icon: UserRound },
  { id: 2, label: "Your Trip", icon: CalendarDays },
  { id: 3, label: "Message", icon: MessageSquare },
];

export function ContactForm() {
  const today = new Date().toISOString().split("T")[0];
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", city: "", country: "",
    contactMethod: "Phone",
    arrival: "", departure: "", adults: 2, children: 0, room: "", purpose: "",
    requests: "", message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));

  const validate = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 1) {
      if (!form.name.trim()) e.name = "Required";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = "Valid email required";
      if (!form.phone.trim()) e.phone = "Required";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const go = (d: number) => {
    if (d > 0 && !validate(step)) return;
    setDir(d);
    setStep((s) => Math.min(3, Math.max(1, s + d)));
  };

  if (sent) {
    return (
      <motion.div role="status" aria-live="polite" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] border border-gold-500/40 bg-surface p-10 text-center shadow-card">
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-500">
          <PartyPopper className="h-7 w-7" />
        </motion.span>
        <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">Thank you for contacting Reverie Resort</h3>
        <p className="mx-auto mt-3 max-w-md text-muted">Our hospitality team will contact you shortly to help plan your perfect stay.</p>
        <button onClick={() => { setSent(false); setStep(1); }} className="mt-7 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition hover:border-gold-500">Send another enquiry</button>
      </motion.div>
    );
  }

  return (
    <div className="rounded-[2rem] border border-border bg-surface p-6 shadow-card sm:p-9">
      {/* Stepper */}
      <ol className="mb-8 flex items-center">
        {STEPS.map((s, i) => {
          const state = step === s.id ? "current" : step > s.id ? "done" : "todo";
          return (
            <li key={s.id} className="flex flex-1 items-center last:flex-none">
              <div className="flex items-center gap-2">
                <span className={`grid h-9 w-9 place-items-center rounded-full border text-sm transition ${state === "current" ? "border-gold-500 bg-gold-500 text-forest-900" : state === "done" ? "border-emerald-500 bg-emerald-500 text-white" : "border-border bg-surface text-muted"}`}>
                  {state === "done" ? <Check className="h-4 w-4" /> : <s.icon className="h-4 w-4" />}
                </span>
                <span className={`hidden text-xs font-medium sm:block ${step === s.id ? "text-foreground" : "text-muted"}`}>{s.label}</span>
              </div>
              {i < STEPS.length - 1 && <span className={`mx-2 h-px flex-1 ${step > s.id ? "bg-emerald-500" : "bg-border"}`} />}
            </li>
          );
        })}
      </ol>

      <AnimatePresence mode="wait" custom={dir}>
        <motion.div key={step} custom={dir} initial={{ opacity: 0, x: dir * 26 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -26 }} transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}>
          {step === 1 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full Name" error={errors.name}><input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name" className={input} /></Field>
              <Field label="Phone Number" error={errors.phone}><input value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+880 …" className={input} /></Field>
              <Field label="Email" error={errors.email}><input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" className={input} /></Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="City"><input value={form.city} onChange={(e) => set("city", e.target.value)} className={input} /></Field>
                <Field label="Country"><input value={form.country} onChange={(e) => set("country", e.target.value)} className={input} /></Field>
              </div>
              <div className="sm:col-span-2">
                <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">Preferred Contact Method</span>
                <div className="grid grid-cols-3 gap-3">
                  {[{ id: "Phone", Icon: Phone }, { id: "Email", Icon: Mail }, { id: "WhatsApp", Icon: WhatsappIcon }].map(({ id, Icon }) => {
                    const on = form.contactMethod === id;
                    return (
                      <button key={id} type="button" onClick={() => set("contactMethod", id)} className={`flex items-center justify-center gap-2 rounded-2xl border py-3 text-sm transition ${on ? "border-gold-500 bg-gold-500/5 text-foreground" : "border-border text-muted hover:border-gold-500/40"}`}>
                        <Icon className="h-4 w-4" /> {id}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Arrival Date"><input type="date" min={today} value={form.arrival} onChange={(e) => set("arrival", e.target.value)} className={`${input} [color-scheme:light] dark:[color-scheme:dark]`} /></Field>
                <Field label="Departure Date"><input type="date" min={form.arrival || today} value={form.departure} onChange={(e) => set("departure", e.target.value)} className={`${input} [color-scheme:light] dark:[color-scheme:dark]`} /></Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Counter label="Adults" value={form.adults} min={1} onChange={(v) => set("adults", v)} />
                <Counter label="Children" value={form.children} min={0} onChange={(v) => set("children", v)} />
              </div>
              <Field label="Preferred Room">
                <select value={form.room} onChange={(e) => set("room", e.target.value)} className={input}>
                  <option value="" className="bg-surface">No preference</option>
                  {ROOMS.map((r) => <option key={r.slug} value={r.slug} className="bg-surface">{r.name} — {r.bungalow}</option>)}
                </select>
              </Field>
              <div>
                <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">Purpose of Visit</span>
                <div className="flex flex-wrap gap-2">
                  {PURPOSES.map((p) => {
                    const on = form.purpose === p;
                    return <button key={p} type="button" onClick={() => set("purpose", p)} className={`rounded-full border px-4 py-2 text-sm transition ${on ? "border-gold-500 bg-gold-500 text-forest-900" : "border-border text-foreground/80 hover:border-gold-500/50"}`}>{p}</button>;
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <Field label="Special Requests"><input value={form.requests} onChange={(e) => set("requests", e.target.value)} placeholder="Anniversary, dietary needs, early check-in…" className={input} /></Field>
              <Field label="Message"><textarea rows={5} value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="Tell us a little about your plans…" className={input} /></Field>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Nav */}
      <div className="mt-8 flex items-center justify-between">
        <button onClick={() => go(-1)} disabled={step === 1} className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground transition enabled:hover:border-gold-500 disabled:opacity-40"><ChevronLeft className="h-4 w-4" /> Back</button>
        {step < 3 ? (
          <button onClick={() => go(1)} className="inline-flex items-center gap-1.5 rounded-full bg-forest-600 px-7 py-3 text-sm font-medium text-sand-50 transition hover:bg-forest-700">Continue <ChevronRight className="h-4 w-4" /></button>
        ) : (
          <button onClick={() => setSent(true)} className="inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-7 py-3 text-sm font-medium text-forest-900 transition hover:bg-gold-400">Send My Inquiry <Check className="h-4 w-4" /></button>
        )}
      </div>
    </div>
  );
}

const input = "w-full rounded-2xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-gold-500";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-red-500">{error}</span>}
    </label>
  );
}

function Counter({ label, value, min, onChange }: { label: string; value: number; min: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-border bg-background px-5 py-3.5">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <span className="flex items-center gap-3">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`Decrease ${label}`} className="grid h-8 w-8 place-items-center rounded-full border border-border transition hover:border-gold-500 disabled:opacity-40"><Minus className="h-4 w-4" /></button>
        <span className="w-5 text-center font-display text-lg font-semibold text-foreground">{value}</span>
        <button type="button" onClick={() => onChange(value + 1)} aria-label={`Increase ${label}`} className="grid h-8 w-8 place-items-center rounded-full border border-border transition hover:border-gold-500"><Plus className="h-4 w-4" /></button>
      </span>
    </div>
  );
}
