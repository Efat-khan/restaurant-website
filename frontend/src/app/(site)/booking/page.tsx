import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { BookingWizard } from "@/components/booking/BookingWizard";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description:
    "Reserve your stay at Reverie Resort in Gazipur in a few effortless steps — choose your bungalow, dates, guests and package. A peaceful luxury escape one hour from Dhaka awaits.",
  alternates: { canonical: "/booking" },
  robots: { index: true, follow: true },
};

export default function BookingPage() {
  return (
    <>
      <PageHero
        crumb="Booking"
        kicker="Reserve"
        title={<>Begin your <span className="italic text-gold-gradient">reverie</span></>}
        description="A premium booking experience, made effortless. Tell us how you'd like to stay — we'll take care of the rest."
        image="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=2000&q=80"
      />
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Suspense fallback={<div className="rounded-[2rem] border border-border bg-surface p-10 text-muted">Loading booking…</div>}>
            <BookingWizard />
          </Suspense>
        </div>
      </section>
    </>
  );
}
