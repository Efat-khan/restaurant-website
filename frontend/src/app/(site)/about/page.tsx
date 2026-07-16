import type { Metadata } from "next";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { Target, Eye, Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { Timeline } from "@/components/about/Timeline";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { BookingCTA } from "@/components/shared/BookingCTA";
import {
  MISSION_VISION, CORE_VALUES, ECO_PHILOSOPHY, ABOUT_REASONS, TEAM, AWARDS, GALLERY,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Story — About Reverie Resort",
  description:
    "Discover the philosophy behind Reverie Resort — a nature-based luxury eco-tourism destination across five acres in Gazipur, one hour from Dhaka. Our story, mission, values and the team behind it.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Our Story — Reverie Resort",
    description: "A place where nature, comfort and unforgettable memories come together.",
    images: [GALLERY[10].src],
  },
};

const img = (id: string, w = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const galleryPreview = GALLERY.filter((g) =>
  ["Nature", "Rooms", "Dining", "Wedding", "Corporate", "Camping"].includes(g.category)
).slice(0, 9);

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        kicker="Our Story"
        title={<>Our <span className="italic text-gold-gradient">Story</span></>}
        description="Discover a place where nature, comfort and unforgettable memories come together."
        image={img("1441974231531-c6227db76b6e", 2000)}
      />

      {/* Our story — alternating */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl space-y-24 px-5 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-card">
                <Image src={img("1520250497591-112f2f40a3f4")} alt="Forest bungalow at Reverie" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              </div>
            </Reveal>
            <div>
              <SectionHeading
                align="left"
                kicker="Where It Began"
                title={<>An escape born from <span className="italic text-gold-gradient">a longing</span></>}
                className="max-w-xl"
              />
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
                <p>Reverie began with a simple, stubborn wish — that the calm of the wild should never be more than an hour away.</p>
                <p>So on five acres in Salna, Gazipur, we let the forest lead. We built around ancient trees, kept the pond still, and let the flower and fruit gardens spill where they pleased. What grew was a place to breathe again.</p>
              </div>
            </div>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="lg:order-2">
              <SectionHeading
                align="left"
                kicker="What You'll Find"
                title={<>Five acres of <span className="italic text-gold-gradient">quiet abundance</span></>}
                className="max-w-xl"
              />
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
                <p>Peaceful forests and an agricultural landscape. A beautiful pond that mirrors the sky. Flower gardens, fruit gardens, and air so fresh it feels borrowed from another country.</p>
                <p>It's eco-tourism as it should be — luxury that treads lightly, and memories that stay long after you've driven the hour home. This is where weekend escapes become family traditions.</p>
              </div>
              <div className="mt-8"><ButtonLink href="/gallery" variant="outline">See the Estate</ButtonLink></div>
            </div>
            <Reveal className="lg:order-1">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-card">
                <Image src={img("1466978913421-dad2ebd01d17")} alt="Pond mirroring the evening sky" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section bg-surface-2">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-[1.75rem] border border-border bg-surface p-8 shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-600/10 text-gold-600"><Target className="h-6 w-6" /></span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-foreground">Our Mission</h3>
                <p className="mt-3 leading-relaxed text-muted">{MISSION_VISION.mission}</p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-[1.75rem] border border-border bg-surface p-8 shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-600/10 text-gold-600"><Eye className="h-6 w-6" /></span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-foreground">Our Vision</h3>
                <p className="mt-3 leading-relaxed text-muted">{MISSION_VISION.vision}</p>
              </div>
            </Reveal>
          </div>

          <div className="mt-14 text-center">
            <p className="kicker text-gold-600">What We Value</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {CORE_VALUES.map((v) => (
                <Reveal key={v.title}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground/85">
                    <Icon name={v.icon} className="h-4 w-4 text-gold-600" /> {v.title}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Eco philosophy */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="Eco Philosophy"
            title={<>Luxury that <span className="italic text-gold-gradient">gives back</span></>}
            description="Sustainability isn't a feature here — it's the foundation everything else is built on."
          />
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ECO_PHILOSOPHY.map((e) => (
              <Reveal key={e.title}>
                <div className="group h-full rounded-3xl border border-border bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/40">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-600/10 text-forest-500 transition-colors duration-500 group-hover:bg-gold-500 group-hover:text-forest-900 dark:text-forest-300">
                    <Icon name={e.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-foreground">{e.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{e.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="section bg-surface-2">
        <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
          <SectionHeading
            kicker="Why Choose Reverie"
            title={<>Every reason to <span className="italic text-gold-gradient">choose us</span></>}
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {ABOUT_REASONS.map((r) => (
              <Reveal key={r}>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm text-foreground/85">
                  <Check className="h-4 w-4 text-emerald-500" /> {r}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <Timeline />

      {/* Team */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="The People"
            title={<>The team behind <span className="italic text-gold-gradient">the reverie</span></>}
            description="Warm, attentive and quietly devoted to your escape."
          />
          <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {TEAM.map((m) => (
              <Reveal key={m.name}>
                <figure className="group text-center">
                  <span className="relative mx-auto block aspect-square w-full overflow-hidden rounded-3xl shadow-soft">
                    <Image src={m.avatar} alt={m.name} fill sizes="(max-width:1024px) 33vw, 16vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <span className="absolute inset-0 bg-gradient-to-t from-forest-950/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </span>
                  <figcaption className="mt-4">
                    <span className="block font-display text-base font-semibold text-foreground">{m.name}</span>
                    <span className="block text-xs text-gold-600">{m.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section bg-surface-2">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="Recognition"
            title={<>Honoured to be <span className="italic text-gold-gradient">recognised</span></>}
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AWARDS.map((a) => (
              <Reveal key={a.title}>
                <div className="group h-full rounded-3xl border border-border bg-surface p-7 text-center transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/40">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold-500/10 text-gold-600 transition-colors duration-500 group-hover:bg-gold-500 group-hover:text-forest-900">
                    <Icon name={a.icon} className="h-6 w-6" />
                  </span>
                  <p className="mt-4 text-xs uppercase tracking-[0.16em] text-muted">{a.year}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-foreground">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{a.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <Stats />

      {/* Gallery preview */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="A Glimpse"
            title={<>The estate in <span className="italic text-gold-gradient">frames</span></>}
          />
          <div className="mt-14"><MasonryGallery items={galleryPreview} /></div>
          <div className="mt-12 text-center"><ButtonLink href="/gallery" variant="outline">Open Full Gallery</ButtonLink></div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Final CTA */}
      <BookingCTA
        image={img("1520250497591-112f2f40a3f4", 2000)}
        kicker="Come See For Yourself"
        title={<>Experience Reverie <span className="italic text-gold-gradient">yourself</span></>}
        description="Words and photographs only go so far. The forest is waiting — an hour away, a world apart."
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
