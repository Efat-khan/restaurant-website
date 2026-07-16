"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Check } from "lucide-react";

type Fields = { name: string; email: string; phone: string; subject: string; message: string };
const EMPTY: Fields = { name: "", email: "", phone: "", subject: "General Enquiry", message: "" };

export function ContactForm() {
  const [form, setForm] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e: Partial<Fields> = {};
    if (!form.name.trim()) e.name = "Please tell us your name";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = "A valid email helps us reply";
    if (!form.message.trim()) e.message = "How can we help?";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSent(true);
    setForm(EMPTY);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" error={errors.name}>
          <input value={form.name} onChange={set("name")} placeholder="Your name" className={input} />
        </Field>
        <Field label="Email" error={errors.email}>
          <input type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" className={input} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone (optional)">
          <input value={form.phone} onChange={set("phone")} placeholder="+880 …" className={input} />
        </Field>
        <Field label="Subject">
          <select value={form.subject} onChange={set("subject")} className={input}>
            {["General Enquiry", "Room Booking", "Wedding", "Corporate Retreat", "Conference", "Other"].map((s) => (
              <option key={s} className="bg-surface text-foreground">{s}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Message" error={errors.message}>
        <textarea value={form.message} onChange={set("message")} rows={5} placeholder="Tell us a little about your plans…" className={input} />
      </Field>

      <motion.button
        type="submit"
        whileTap={{ scale: 0.98 }}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-8 py-4 text-sm font-medium text-forest-900 transition hover:bg-gold-400 sm:w-auto"
      >
        {sent ? <><Check className="h-4 w-4" /> Message Sent</> : <>Send Message <Send className="h-4 w-4" /></>}
      </motion.button>
      {sent && <p className="text-sm text-emerald-600">Thank you — our team will be in touch within one business day.</p>}
    </form>
  );
}

const input =
  "w-full rounded-2xl border border-border bg-surface px-5 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-gold-500";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-red-500">{error}</span>}
    </label>
  );
}
