"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { createReservation } from "@/lib/api";
import { CloseIcon } from "./ui/icons";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

type Status = "idle" | "loading" | "success" | "error";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  reservation_date: "",
  reservation_time: "19:00",
  guests: 2,
  message: "",
};

export function ReservationModal({ isOpen, onClose }: Props) {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  // Lock body scroll + close on Escape while open.
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const update = (key: keyof typeof form, value: string | number) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFieldErrors({});
    const result = await createReservation({
      ...form,
      guests: Number(form.guests),
    });
    if (result.ok) {
      setStatus("success");
      setFeedback(result.message);
    } else {
      setStatus("error");
      setFeedback(result.message);
      setFieldErrors(result.errors ?? {});
    }
  }

  function reset() {
    setForm(emptyForm);
    setStatus("idle");
    setFeedback("");
    setFieldErrors({});
  }

  const today = new Date().toISOString().split("T")[0];

  const inputCls =
    "w-full rounded-xl border border-brand-100 bg-cream/60 px-4 py-2.5 text-sm text-ink outline-none transition focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-200";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Reserve a table"
            className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-brand-400 to-brand-500 px-6 py-5 text-white">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-white/80">
                  Bites Restaurant
                </p>
                <h3 className="font-display text-xl font-bold">
                  Reserve Your Table
                </h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/20 transition hover:bg-white/30"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            {status === "success" ? (
              <div className="px-6 py-10 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-leaf/15 text-leaf"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-8 w-8"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <h4 className="font-display text-lg font-bold text-ink">
                  You&apos;re all set!
                </h4>
                <p className="mt-2 text-sm text-muted">{feedback}</p>
                <button
                  onClick={reset}
                  className="mt-6 rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
                >
                  Book another table
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 px-6 py-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" error={fieldErrors.name}>
                    <input
                      required
                      className={inputCls}
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="Jane Doe"
                    />
                  </Field>
                  <Field label="Phone" error={fieldErrors.phone}>
                    <input
                      required
                      className={inputCls}
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      placeholder="+1 555 000 1234"
                    />
                  </Field>
                </div>

                <Field label="Email" error={fieldErrors.email}>
                  <input
                    required
                    type="email"
                    className={inputCls}
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@example.com"
                  />
                </Field>

                <div className="grid gap-4 sm:grid-cols-3">
                  <Field label="Date" error={fieldErrors.reservation_date}>
                    <input
                      required
                      type="date"
                      min={today}
                      className={inputCls}
                      value={form.reservation_date}
                      onChange={(e) =>
                        update("reservation_date", e.target.value)
                      }
                    />
                  </Field>
                  <Field label="Time" error={fieldErrors.reservation_time}>
                    <input
                      required
                      type="time"
                      className={inputCls}
                      value={form.reservation_time}
                      onChange={(e) =>
                        update("reservation_time", e.target.value)
                      }
                    />
                  </Field>
                  <Field label="Guests" error={fieldErrors.guests}>
                    <input
                      required
                      type="number"
                      min={1}
                      max={30}
                      className={inputCls}
                      value={form.guests}
                      onChange={(e) => update("guests", e.target.value)}
                    />
                  </Field>
                </div>

                <Field label="Special requests (optional)">
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder="Window seat, birthday cake, allergies…"
                  />
                </Field>

                {status === "error" && (
                  <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-600">
                    {feedback}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-600 disabled:opacity-60"
                >
                  {status === "loading" ? "Reserving…" : "Confirm Reservation"}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string[];
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-ink-soft">
        {label}
      </span>
      {children}
      {error?.[0] && <span className="mt-1 block text-xs text-red-500">{error[0]}</span>}
    </label>
  );
}
