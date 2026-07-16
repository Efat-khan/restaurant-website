"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Users, BedDouble, Check, PartyPopper } from "lucide-react";
import { ROOMS, PACKAGES } from "@/lib/data";

export function BookingForm() {
  const params = useSearchParams();
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    room: params.get("room") ?? ROOMS[0].slug,
    pkg: params.get("package") ?? "",
    arrival: params.get("arrival") ?? "",
    departure: params.get("departure") ?? "",
    guests: params.get("guests") ?? "2",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Required";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = "Valid email required";
    if (!form.arrival) e.arrival = "Select a date";
    if (!form.departure) e.departure = "Select a date";
    setErrors(e);
    if (Object.keys(e).length) return;
    setDone(true);
  };

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2rem] border border-gold-500/40 bg-surface p-10 text-center shadow-card"
      >
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-500">
          <PartyPopper className="h-7 w-7" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">Request received</h3>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Thank you, {form.name.split(" ")[0]}. Our reservations team will confirm your stay for{" "}
          <strong className="text-foreground">{form.guests}</strong> guests, arriving{" "}
          <strong className="text-foreground">{form.arrival}</strong>, within a few hours.
        </p>
        <button onClick={() => setDone(false)} className="mt-7 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition hover:border-gold-500">
          Make another request
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-[2rem] border border-border bg-surface p-7 shadow-card sm:p-10" noValidate>
      <h2 className="font-display text-2xl font-semibold text-foreground">Reservation details</h2>
      <p className="mt-2 text-sm text-muted">No payment now — we'll confirm availability and hold your dates.</p>

      <div className="mt-8 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full Name" icon={<Users className="h-4 w-4" />} error={errors.name}>
            <input value={form.name} onChange={set("name")} placeholder="Your name" className={input} />
          </Field>
          <Field label="Email" error={errors.email}>
            <input type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" className={input} />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Phone">
            <input value={form.phone} onChange={set("phone")} placeholder="+880 …" className={input} />
          </Field>
          <Field label="Guests" icon={<Users className="h-4 w-4" />}>
            <select value={form.guests} onChange={set("guests")} className={input}>
              {["1", "2", "3", "4", "5", "6+"].map((g) => (
                <option key={g} value={g} className="bg-surface text-foreground">{g}</option>
              ))}
            </select>
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Arrival" icon={<CalendarDays className="h-4 w-4" />} error={errors.arrival}>
            <input type="date" min={today} value={form.arrival} onChange={set("arrival")} className={`${input} [color-scheme:light] dark:[color-scheme:dark]`} />
          </Field>
          <Field label="Departure" icon={<CalendarDays className="h-4 w-4" />} error={errors.departure}>
            <input type="date" min={form.arrival || today} value={form.departure} onChange={set("departure")} className={`${input} [color-scheme:light] dark:[color-scheme:dark]`} />
          </Field>
        </div>

        <Field label="Room" icon={<BedDouble className="h-4 w-4" />}>
          <select value={form.room} onChange={set("room")} className={input}>
            {ROOMS.map((r) => (
              <option key={r.slug} value={r.slug} className="bg-surface text-foreground">
                {r.name} — {r.bungalow} (৳{r.price.toLocaleString()})
              </option>
            ))}
          </select>
        </Field>

        <Field label="Package (optional)">
          <select value={form.pkg} onChange={set("pkg")} className={input}>
            <option value="" className="bg-surface text-foreground">No package — room only</option>
            {PACKAGES.map((p) => (
              <option key={p.slug} value={p.slug} className="bg-surface text-foreground">{p.name}</option>
            ))}
          </select>
        </Field>

        <Field label="Special Requests">
          <textarea value={form.notes} onChange={set("notes")} rows={3} placeholder="Anniversary, dietary needs, early check-in…" className={input} />
        </Field>
      </div>

      <motion.button
        type="submit"
        whileTap={{ scale: 0.98 }}
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-8 py-4 text-sm font-medium text-forest-900 transition hover:bg-gold-400"
      >
        <Check className="h-4 w-4" /> Request to Book
      </motion.button>
    </form>
  );
}

const input =
  "w-full rounded-2xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-gold-500";

function Field({ label, icon, error, children }: { label: string; icon?: React.ReactNode; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-muted">
        {icon && <span className="text-gold-600">{icon}</span>} {label}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-red-500">{error}</span>}
    </label>
  );
}
