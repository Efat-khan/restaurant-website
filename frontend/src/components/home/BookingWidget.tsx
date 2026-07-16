"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalendarDays, Users, ArrowRight } from "lucide-react";

export function BookingWidget() {
  const router = useRouter();
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");

  const today = new Date().toISOString().split("T")[0];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (arrival) params.set("arrival", arrival);
    if (departure) params.set("departure", departure);
    if (guests) params.set("guests", guests);
    router.push(`/booking?${params.toString()}`);
  };

  return (
    <form
      onSubmit={submit}
      className="glass grid grid-cols-1 gap-3 rounded-3xl p-4 shadow-card sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:gap-2"
      style={{ background: "var(--glass-bg)" }}
    >
      <Field label="Arrival" icon={<CalendarDays className="h-4 w-4 text-gold-500" />}>
        <input
          type="date"
          min={today}
          value={arrival}
          onChange={(e) => setArrival(e.target.value)}
          className="w-full bg-transparent text-sm font-medium text-foreground outline-none [color-scheme:light] dark:[color-scheme:dark]"
        />
      </Field>
      <Field label="Departure" icon={<CalendarDays className="h-4 w-4 text-gold-500" />}>
        <input
          type="date"
          min={arrival || today}
          value={departure}
          onChange={(e) => setDeparture(e.target.value)}
          className="w-full bg-transparent text-sm font-medium text-foreground outline-none [color-scheme:light] dark:[color-scheme:dark]"
        />
      </Field>
      <Field label="Guests" icon={<Users className="h-4 w-4 text-gold-500" />}>
        <select
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="w-full bg-transparent text-sm font-medium text-foreground outline-none"
        >
          {["1", "2", "3", "4", "5", "6+"].map((g) => (
            <option key={g} value={g} className="bg-surface text-foreground">
              {g} {g === "1" ? "Guest" : "Guests"}
            </option>
          ))}
        </select>
      </Field>
      <button
        type="submit"
        className="group flex items-center justify-center gap-2 rounded-2xl bg-forest-600 px-7 py-3.5 text-sm font-medium text-sand-50 transition hover:bg-forest-700"
      >
        Check Availability
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}

function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label className="flex items-center gap-3 rounded-2xl border border-border/60 bg-surface/40 px-4 py-2.5">
      {icon}
      <span className="min-w-0 flex-1">
        <span className="block text-[0.62rem] uppercase tracking-[0.2em] text-muted">{label}</span>
        {children}
      </span>
    </label>
  );
}
