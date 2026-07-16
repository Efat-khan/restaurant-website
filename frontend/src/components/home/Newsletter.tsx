"use client";

import Image from "@/components/ui/SmartImage";
import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const BG = "https://images.unsplash.com/photo-1475619691385-b39e5f6a52a5?auto=format&fit=crop&w=1800&q=80";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="section relative overflow-hidden">
      <Image src={BG} alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-forest-950/80" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-forest-950/70 to-transparent" />

      <div className="relative mx-auto max-w-3xl px-5 text-center lg:px-8">
        <Reveal>
          <p className="kicker text-gold-400">Stay In Touch</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 font-display text-3xl font-semibold text-white text-balance sm:text-4xl lg:text-5xl">
            Whispers from the forest, straight to your inbox.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-xl text-white/75">
            Seasonal offers, quiet weekday escapes and stories from the estate. No noise — just the
            occasional gentle nudge to come breathe.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <form onSubmit={submit} className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="flex-1 rounded-full border border-white/25 bg-white/10 px-6 py-4 text-sm text-white placeholder:text-white/50 backdrop-blur-md outline-none transition focus:border-gold-400"
            />
            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              aria-live="polite"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-4 text-sm font-medium text-forest-900 transition hover:bg-gold-400"
            >
              {sent ? <><Check className="h-4 w-4" /> Subscribed</> : <>Subscribe <Send className="h-4 w-4" /></>}
            </motion.button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
