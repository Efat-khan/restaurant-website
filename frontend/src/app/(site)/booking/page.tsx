import type { Metadata } from "next";
import { Suspense } from "react";
import { ShieldCheck, Clock, Sparkles } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { BookingForm } from "@/components/booking/BookingForm";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description:
    "Reserve your stay at Reverie Resort in Gazipur. Choose your bungalow, dates and package — a peaceful luxury escape one hour from Dhaka awaits.",
  alternates: { canonical: "/booking" },
};

const PERKS = [
  { icon: ShieldCheck, title: "No Prepayment", text: "Reserve now, settle at the resort. Free cancellation up to 72 hours." },
  { icon: Clock, title: "Fast Confirmation", text: "Our team confirms your dates within a few hours, every day." },
  { icon: Sparkles, title: "Best Rate Promise", text: "Book direct for the lowest available rate and little extras on us." },
];

export default function BookingPage() {
  return (
    <>
      <PageHero
        crumb="Booking"
        kicker="Reserve"
        title={<>Begin your <span className="italic text-gold-gradient">reverie</span></>}
        description="Tell us when and how you'd like to stay — we'll take care of the rest."
        image="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=2000&q=80"
      />

      <section className="section bg-background">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:px-8">
          <Suspense fallback={<div className="rounded-[2rem] border border-border bg-surface p-10 text-muted">Loading booking form…</div>}>
            <BookingForm />
          </Suspense>

          <aside className="space-y-5">
            {PERKS.map(({ icon: Ic, title, text }) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-border bg-surface p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest-600/10 text-gold-600">
                  <Ic className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{title}</h3>
                  <p className="mt-1 text-sm text-muted">{text}</p>
                </div>
              </div>
            ))}
            <div className="rounded-2xl bg-forest-900 p-6 text-sand-50">
              <p className="font-display text-lg">Planning something bigger?</p>
              <p className="mt-2 text-sm text-sand-100/75">
                Weddings, conferences and corporate retreats are tailored end-to-end. Reach our events team directly.
              </p>
              <a href="/contact" className="mt-4 inline-flex text-sm font-medium text-gold-400 hover:text-gold-300">
                Talk to our events team →
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
