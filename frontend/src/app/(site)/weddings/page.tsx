import type { Metadata } from "next";
import Image from "@/components/ui/SmartImage";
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
  WEDDING_OCCASIONS, WEDDING_EXPERIENCES, WEDDING_SERVICES, WEDDING_PACKAGES,
  WEDDING_STORIES, GALLERY,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Weddings & Events — Celebrate in Nature",
  description:
    "Reverie Resort is one of Bangladesh's most beautiful destinations for weddings, receptions, engagements and celebrations — garden and pond-side ceremonies across five acres in Gazipur.",
  alternates: { canonical: "/weddings" },
  openGraph: {
    title: "Weddings & Events at Reverie Resort",
    description: "Celebrate life's most beautiful moments surrounded by nature.",
    images: [WEDDING_EXPERIENCES[0].image],
  },
};

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Wedding & Event Venue",
  provider: { "@type": "Resort", name: "Reverie Resort" },
  areaServed: "Bangladesh",
  description: "Luxury garden and pond-side wedding and event venue in Gazipur, Bangladesh.",
};

const venueShots = GALLERY.filter((g) => ["Wedding", "Events", "Nature", "Pond", "Forest"].includes(g.category));
const weddingFields = [
  { name: "bride", label: "Bride's Name", required: true, half: true },
  { name: "groom", label: "Groom's Name", required: true, half: true },
  { name: "phone", label: "Phone", type: "tel" as const, required: true, half: true },
  { name: "email", label: "Email", type: "email" as const, required: true, half: true },
  { name: "date", label: "Event Date", type: "date" as const, half: true },
  { name: "guests", label: "Expected Guests", type: "number" as const, half: true },
  { name: "requirements", label: "Special Requirements", type: "textarea" as const },
];

export default function WeddingsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }} />
      <PageHero
        crumb="Weddings & Events"
        kicker="Weddings & Celebrations"
        title={<>Celebrate Life's Most <span className="italic text-gold-gradient">Beautiful Moments</span></>}
        description="Create unforgettable memories surrounded by nature — where forest, garden and water become the backdrop to your happiest day."
        image={WEDDING_EXPERIENCES[0].image}
      />

      {/* Intro occasions */}
      <section className="section bg-background">
        <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
          <SectionHeading
            kicker="For Every Celebration"
            title={<>An elegant venue for <span className="italic text-gold-gradient">every occasion</span></>}
            description="From the first henna to the final dance, Reverie holds space for every moment worth remembering."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {WEDDING_OCCASIONS.map((o) => (
              <Reveal key={o}>
                <span className="rounded-full border border-border bg-surface px-5 py-2.5 text-sm text-foreground/85 transition hover:border-gold-500/50 hover:text-gold-600">{o}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Wedding experiences */}
      <section className="section bg-surface-2">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="Wedding Experiences"
            title={<>Six ways to say <span className="italic text-gold-gradient">"I do"</span></>}
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WEDDING_EXPERIENCES.map((e) => (
              <Reveal key={e.title}>
                <article className="group relative aspect-[4/5] overflow-hidden rounded-3xl shadow-soft">
                  <Image src={e.image} alt={e.title} fill sizes="(max-width:1024px) 50vw, 33vw" className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-xl font-semibold text-white">{e.title}</h3>
                    <p className="mt-1.5 text-sm text-white/80">{e.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="Everything Handled"
            title={<>Wedding <span className="italic text-gold-gradient">services</span></>}
            description="From the first sketch of the stage to the last guest's parking spot — we take care of it all."
          />
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {WEDDING_SERVICES.map((s) => (
              <Reveal key={s.title}>
                <div className="group flex items-center gap-3 rounded-2xl border border-border bg-surface p-5 transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/40">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest-600/10 text-forest-500 transition-colors duration-500 group-hover:bg-gold-500 group-hover:text-forest-900 dark:text-forest-300">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-medium text-foreground">{s.title}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Venue showcase */}
      <section className="section bg-surface-2">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="The Venue"
            title={<>Beautiful by day, <span className="italic text-gold-gradient">magical by night</span></>}
            description="Five acres that transform from sunlit garden ceremony to lantern-lit celebration."
          />
          <div className="mt-14"><MasonryGallery items={venueShots} /></div>
        </div>
      </section>

      {/* Packages */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="Wedding Packages"
            title={<>Choose your <span className="italic text-gold-gradient">celebration</span></>}
            description="Three curated tiers — or a bespoke package designed entirely around your vision."
          />
          <div className="mt-16">
            <EventPackagesGrid packages={WEDDING_PACKAGES} ctaLabel="Enquire Now" cols="lg:grid-cols-4" />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-surface-2">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="Real Weddings"
            title={<>Love stories that began <span className="italic text-gold-gradient">here</span></>}
          />
          <div className="mt-14">
            <EventTestimonials items={WEDDING_STORIES.map((s) => ({ title: s.names, subtitle: s.date, quote: s.quote, avatar: s.avatar }))} />
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section id="inquiry" className="section scroll-mt-24 bg-background">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:px-8">
          <div>
            <SectionHeading
              align="left"
              kicker="Start Planning"
              title={<>Tell us about <span className="italic text-gold-gradient">your day</span></>}
              description="Share a few details and our wedding coordinator will craft a personalised proposal for you."
              className="max-w-md"
            />
            <div className="mt-8 overflow-hidden rounded-[1.75rem] shadow-card">
              <div className="relative aspect-[4/3]">
                <Image src={WEDDING_EXPERIENCES[2].image} alt="Wedding reception at Reverie" fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] border border-border bg-surface p-7 shadow-card sm:p-10">
            <h3 className="font-display text-2xl font-semibold text-foreground">Wedding Enquiry</h3>
            <p className="mt-2 text-sm text-muted">No obligation — just the beginning of something beautiful.</p>
            <div className="mt-8">
              <EventInquiryForm fields={weddingFields} submitLabel="Request Proposal" successNote="Thank you — our wedding coordinator will reach out within one business day to begin planning your celebration." />
            </div>
          </div>
        </div>
      </section>

      <BookingCTA
        image={WEDDING_EXPERIENCES[3].image}
        kicker="Your Day Awaits"
        title={<>Plan your dream <span className="italic text-gold-gradient">wedding</span></>}
        description="Let's create a celebration your family will talk about for years to come."
        primary={{ label: "Enquire Now", href: "#inquiry" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
