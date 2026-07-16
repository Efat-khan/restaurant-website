"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Check, PartyPopper } from "lucide-react";

export interface FieldDef {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "number" | "textarea" | "select";
  options?: string[];
  required?: boolean;
  half?: boolean;
}

export function EventInquiryForm({
  fields,
  submitLabel = "Send Enquiry",
  successNote = "Thank you — our events team will be in touch within one business day.",
  defaultSelect,
}: {
  fields: FieldDef[];
  submitLabel?: string;
  successNote?: string;
  defaultSelect?: Record<string, string>;
}) {
  const [values, setValues] = useState<Record<string, string>>(defaultSelect ?? {});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const set = (name: string, v: string) => setValues((s) => ({ ...s, [name]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    for (const f of fields) {
      const val = (values[f.name] ?? "").trim();
      if (f.required && !val) errs[f.name] = "Required";
      if (f.type === "email" && val && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val)) errs[f.name] = "Enter a valid email";
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSent(true);
  };

  if (sent) {
    return (
      <motion.div role="status" aria-live="polite" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-[1.75rem] border border-gold-500/40 bg-surface p-10 text-center shadow-card">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-500"><PartyPopper className="h-7 w-7" /></span>
        <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">Enquiry received</h3>
        <p className="mx-auto mt-3 max-w-md text-muted">{successNote}</p>
        <button onClick={() => { setSent(false); setValues(defaultSelect ?? {}); }} className="mt-7 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition hover:border-gold-500">
          Send another
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      {fields.map((f) => (
        <label key={f.name} className={`block ${f.half ? "sm:col-span-1" : "sm:col-span-2"}`}>
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">
            {f.label}{f.required && <span className="text-gold-600"> *</span>}
          </span>
          {f.type === "textarea" ? (
            <textarea rows={4} value={values[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)} className={input} />
          ) : f.type === "select" ? (
            <select value={values[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)} className={input}>
              <option value="" className="bg-surface">Select…</option>
              {f.options?.map((o) => <option key={o} value={o} className="bg-surface">{o}</option>)}
            </select>
          ) : (
            <input
              type={f.type ?? "text"}
              value={values[f.name] ?? ""}
              onChange={(e) => set(f.name, e.target.value)}
              min={f.type === "date" ? new Date().toISOString().split("T")[0] : undefined}
              className={`${input} ${f.type === "date" ? "[color-scheme:light] dark:[color-scheme:dark]" : ""}`}
            />
          )}
          {errors[f.name] && <span className="mt-1.5 block text-xs text-red-500">{errors[f.name]}</span>}
        </label>
      ))}
      <div className="sm:col-span-2">
        <motion.button whileTap={{ scale: 0.98 }} type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-8 py-4 text-sm font-medium text-forest-900 transition hover:bg-gold-400 sm:w-auto">
          {submitLabel} <Send className="h-4 w-4" />
        </motion.button>
      </div>
    </form>
  );
}

const input = "w-full rounded-2xl border border-border bg-surface px-5 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-gold-500";
