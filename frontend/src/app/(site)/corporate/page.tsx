import type { Metadata } from "next";
import Image from "@/components/ui/SmartImage";
import { Clock, MapPin, Presentation, BedDouble, UtensilsCrossed, Tent } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { EventPackagesGrid } from "@/components/events/EventPackagesGrid";
import { EventInquiryForm } from "@/components/events/EventInquiryForm";
import { EventTestimonials } from "@/components/events/EventTestimonials";
import {
  CORPORATE_SERVICES, CORPORATE_PACKAGES, TEAM_BUILDING, CORPORATE_STORIES, GALLERY,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Corporate Retreats — Where Ideas Meet Nature",
  description:
    "Off-site meetings, conferences, workshops and team-building at Reverie Resort — conference facilities, luxury accommodation and outdoor activities one hour from Dhaka, Gazipur.",
  alternates: { canonical: "/corporate" },
  openGraph: {
    title: "Corporate Retreats at Reverie Resort",
    description: "Transform ordinary meetings into unforgettable experiences.",
    images: [TEAM_BUILDING[3].image],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Corporate Retreat & Conference Venue",
  provider: { "@type": "Resort", name: "Reverie Resort" },
  areaServed: "Bangladesh",
  description: "Corporate retreat, conference and team-building venue in Gazipur, Bangladesh.",
};

const WHY = [
  { icon: MapPin, title: "One Hour Away", text: "Close enough for a day trip, far enough to truly disconnect from the office." },
  { icon: Presentation, title: "Conference Ready", text: "AV-equipped halls, breakout spaces and reliable high-speed Wi-Fi." },
  { icon: BedDouble, title: "Luxury Stays", text: "Comfortable bungalows for residential retreats and overnight offsites." },
  { icon: UtensilsCrossed, title: "Corporate Dining", text: "Working breakfasts, buffet lunches and BBQ networking nights." },
  { icon: Tent, title: "Team Building", text: "Camping, games, bonfires and guided nature activities that bond teams." },
  { icon: Clock, title: "Flexible Formats", text: "From half-day workshops to multi-day executive retreats." },
];

const corpShots = GALLERY.filter((g) => ["Corporate", "Nature", "Camping", "Dining"].includes(g.category));
const corporateFields = [
  { name: "company", label: "Company Name", required: true, half: true },
  { name: "person", label: "Contact Person", required: true, half: true },
  { name: "phone", label: "Phone", type: "tel" as const, required: true, half: true },
  { name: "email", label: "Email", type: "email" as const, required: true, half: true },
  { name: "guests", label: "Number of Guests", type: "number" as const, half: true },
  { name: "date", label: "Preferred Date", type: "date" as const, half: true },
  { name: "eventType", label: "Event Type", type: "select" as const, options: ["Half-Day Meeting", "Full-Day Offsite", "Residential Retreat", "Executive Retreat", "Conference", "Team Building"], half: true },
  { name: "requirements", label: "Requirements", type: "textarea" as const },
];

export default function CorporatePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        crumb="Corporate Retreats"
        kicker="For Teams & Companies"
        title={<>Where Great Ideas Meet <span className="italic text-gold-gradient">Great Nature</span></>}
        description="Transform ordinary meetings into unforgettable experiences — one hour from Dhaka, a world away from the office."
        image={TEAM_BUILDING[3].image}
      />

      {/* Why companies choose */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="Why Reverie"
            title={<>Why teams <span className="italic text-gold-gradient">choose us</span></>}
            description="Everything a productive offsite needs — and everything the office can't offer."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map(({ icon: Ic, title, text }) => (
              <Reveal key={title}>
                <div className="group h-full rounded-3xl border border-border bg-surface p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/40">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-600/10 text-forest-500 transition-colors duration-500 group-hover:bg-gold-500 group-hover:text-forest-900 dark:text-forest-300"><Ic className="h-5 w-5" /></span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-surface-2">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="Facilities"
            title={<>Corporate <span className="italic text-gold-gradient">services</span></>}
          />
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {CORPORATE_SERVICES.map((s) => (
              <Reveal key={s.title}>
                <div className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface p-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/40">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-forest-600/10 text-forest-500 transition-colors duration-500 group-hover:bg-gold-500 group-hover:text-forest-900 dark:text-forest-300">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-medium text-foreground">{s.title}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="Corporate Packages"
            title={<>Retreats for every <span className="italic text-gold-gradient">agenda</span></>}
            description="From a focused half-day to a multi-day executive escape — priced per person."
          />
          <div className="mt-16">
            <EventPackagesGrid packages={CORPORATE_PACKAGES} ctaLabel="Enquire Now" cols="lg:grid-cols-4" withCustom={false} />
          </div>
        </div>
      </section>

      {/* Team building */}
      <section className="section bg-surface-2">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="Beyond the Boardroom"
            title={<>Team building that <span className="italic text-gold-gradient">actually bonds</span></>}
            description="The best breakthroughs happen around a bonfire, not a conference table."
          />
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {TEAM_BUILDING.map((t) => (
              <Reveal key={t.title}>
                <article className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-soft">
                  <Image src={t.image} alt={t.title} fill sizes="(max-width:1024px) 50vw, 25vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 to-transparent" />
                  <h3 className="absolute inset-x-0 bottom-0 p-4 font-display text-lg font-semibold text-white">{t.title}</h3>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="In Action"
            title={<>Where teams <span className="italic text-gold-gradient">come together</span></>}
          />
          <div className="mt-14"><MasonryGallery items={corpShots} /></div>
        </div>
      </section>

      {/* Success stories */}
      <section className="section bg-surface-2">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="Success Stories"
            title={<>Trusted by teams <span className="italic text-gold-gradient">across Bangladesh</span></>}
          />
          <div className="mt-14">
            <EventTestimonials items={CORPORATE_STORIES.map((s) => ({ title: s.person, subtitle: `${s.role}, ${s.company}`, quote: s.quote, avatar: s.avatar }))} />
          </div>
          {/* Company logos placeholder */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-60">
            {["BrightPath", "Nexus Digital", "Orbit Group", "Vantage", "Meridian", "Solaris"].map((c) => (
              <span key={c} className="font-display text-xl font-semibold tracking-wide text-muted">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section id="inquiry" className="section scroll-mt-24 bg-background">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:px-8">
          <div>
            <SectionHeading
              align="left"
              kicker="Plan Your Retreat"
              title={<>Let's build your <span className="italic text-gold-gradient">perfect offsite</span></>}
              description="Tell us your team size, dates and goals — we'll put together a tailored proposal."
              className="max-w-md"
            />
            <div className="mt-8 overflow-hidden rounded-[1.75rem] shadow-card">
              <div className="relative aspect-[4/3]">
                <Image src={TEAM_BUILDING[3].image} alt="Corporate team at Reverie" fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] border border-border bg-surface p-7 shadow-card sm:p-10">
            <h3 className="font-display text-2xl font-semibold text-foreground">Corporate Enquiry</h3>
            <p className="mt-2 text-sm text-muted">We reply to every enquiry within one business day.</p>
            <div className="mt-8">
              <EventInquiryForm fields={corporateFields} submitLabel="Request Proposal" successNote="Thank you — our corporate team will reach out within one business day with a tailored proposal." />
            </div>
          </div>
        </div>
      </section>

      <BookingCTA
        image={TEAM_BUILDING[0].image}
        kicker="Ready to Reset?"
        title={<>Book your corporate <span className="italic text-gold-gradient">retreat</span></>}
        description="Give your team the change of scenery that turns good work into great work."
        primary={{ label: "Enquire Now", href: "#inquiry" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
