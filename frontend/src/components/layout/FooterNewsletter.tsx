"use client";

import { useState } from "react";
import { Send, Check } from "lucide-react";

export function FooterNewsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <form onSubmit={submit} className="mt-5 flex max-w-sm gap-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        aria-label="Email address"
        className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-sand-100/40 outline-none transition focus:border-gold-400"
      />
      <button type="submit" aria-label={sent ? "Subscribed" : "Subscribe"} aria-live="polite" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold-500 text-forest-900 transition hover:bg-gold-400">
        {sent ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
      </button>
    </form>
  );
}
