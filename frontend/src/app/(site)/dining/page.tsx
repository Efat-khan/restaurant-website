import type { Metadata } from "next";
import Image from "@/components/ui/SmartImage";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { DINING } from "@/lib/data";

export const metadata: Metadata = {
  title: "Dining",
  description:
    "Farm-to-table dining at Reverie Resort — outdoor and indoor settings, BBQ nights and garden-fresh meals grown across our five-acre estate in Gazipur.",
  alternates: { canonical: "/dining" },
};

const MENU = [
  { time: "Breakfast", hours: "7:00 – 10:30", note: "Seasonal fruit, farm eggs, fresh bread & local honey" },
  { time: "Lunch", hours: "12:30 – 15:00", note: "Garden salads, grilled fish & slow-cooked curries" },
  { time: "Hi-Tea", hours: "16:30 – 18:00", note: "Homemade pastries, samosas & estate-grown tea" },
  { time: "Dinner", hours: "19:30 – 22:30", note: "Open-flame BBQ, biryani & candlelit pond-side tables" },
];

export default function DiningPage() {
  return (
    <>
      <PageHero
        crumb="Dining"
        kicker="The Table"
        title={<>Grown a few steps <span className="italic text-gold-gradient">from your plate</span></>}
        description="Our kitchen begins in the garden. Every meal is a small ceremony — under the stars or beside the water."
        image={DINING[2].image}
      />

      {/* Settings grid */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="Where You'll Dine"
            title={<>Six ways to <span className="italic text-gold-gradient">savour the day</span></>}
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DINING.map((d) => (
              <Reveal key={d.title}>
                <article className="group relative aspect-[4/5] overflow-hidden rounded-3xl shadow-soft">
                  <Image src={d.image} alt={d.title} fill sizes="(max-width:1024px) 50vw, 33vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-2xl font-semibold text-white">{d.title}</h3>
                    <p className="mt-2 text-sm text-white/80">{d.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Daily rhythm */}
      <section className="section bg-surface-2">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <SectionHeading
            kicker="A Day at the Table"
            title={<>From sunrise <span className="italic text-gold-gradient">to lantern light</span></>}
          />
          <div className="mt-12 divide-y divide-border rounded-[1.75rem] border border-border bg-surface">
            {MENU.map((m) => (
              <Reveal key={m.time}>
                <div className="flex flex-col gap-2 p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-xl font-semibold text-foreground">{m.time}</span>
                    <span className="text-sm text-gold-600">{m.hours}</span>
                  </div>
                  <p className="max-w-md text-sm text-muted sm:text-right">{m.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/booking" variant="gold">Reserve a Table</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
