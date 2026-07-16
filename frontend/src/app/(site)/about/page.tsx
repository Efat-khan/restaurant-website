import type { Metadata } from "next";
import Image from "@/components/ui/SmartImage";
import { Leaf, Sparkles, HeartHandshake, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Reverie Resort is a nature-based luxury eco-tourism destination across five acres in Gazipur — greenery, forest, fruit and flower gardens, a pond and walking paths, one hour from Dhaka.",
  alternates: { canonical: "/about" },
};

const img = (id: string, w = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const VALUES = [
  { icon: Leaf, title: "Eco First", text: "We tread lightly — protecting the forest, gardens and water that make Reverie what it is." },
  { icon: Sparkles, title: "Quiet Luxury", text: "Comfort without excess. Considered spaces that let nature take centre stage." },
  { icon: HeartHandshake, title: "Warm Hospitality", text: "Every guest is welcomed as family, every occasion treated as our own." },
  { icon: ShieldCheck, title: "Effortless Trust", text: "Transparent pricing, seamless booking and a promise kept, every stay." },
];

const ESTATE = [
  "Beautiful greenery", "Agricultural land", "Forest", "Fruit gardens",
  "Flower gardens", "A beautiful pond", "Walking paths", "Open landscapes",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        kicker="Our Story"
        title={<>A sanctuary <span className="italic text-gold-gradient">shaped by nature</span></>}
        description="Reverie Resort was born from a simple wish — to bring the calm of the wild within reach of the city."
        image={img("1441974231531-c6227db76b6e", 2000)}
      />

      {/* Narrative */}
      <section className="section bg-background">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-card">
              <Image src={img("1520250497591-112f2f40a3f4")} alt="Forest bungalow at Reverie" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              kicker="Where It Began"
              title={<>Luxury, hidden <span className="italic text-gold-gradient">within nature</span></>}
              className="max-w-xl"
            />
            <div className="mt-6 space-y-4 text-muted">
              <p>
                Set across roughly five acres in Salna, Gazipur, Reverie Resort is a nature-based
                luxury eco-tourism destination designed for one purpose: a peaceful escape from the
                relentless pace of city life.
              </p>
              <p>
                The estate unfolds in layers — beautiful greenery and agricultural land, pockets of
                forest, fruit and flower gardens, a still pond and gentle walking paths that wind
                through open, unhurried landscapes.
              </p>
              <p>
                Here, luxury accommodation and the raw beauty of nature meet without compromise. Wake
                to birdsong, dine on what the gardens gave that morning, and end your day beneath a
                sky untouched by the city's glow.
              </p>
            </div>
            <div className="mt-8">
              <ButtonLink href="/rooms" variant="primary">Explore the Bungalows</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-surface-2">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="What Guides Us"
            title={<>The Reverie <span className="italic text-gold-gradient">philosophy</span></>}
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Ic, title, text }) => (
              <Reveal key={title}>
                <div className="h-full rounded-3xl border border-border bg-surface p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-600/10 text-forest-500 dark:text-forest-300">
                    <Ic className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Estate features */}
      <section className="section bg-background">
        <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
          <SectionHeading
            kicker="Five Acres of Reverie"
            title={<>An estate that <span className="italic text-gold-gradient">breathes</span></>}
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {ESTATE.map((e) => (
              <span key={e} className="rounded-full border border-border bg-surface px-5 py-2.5 text-sm text-foreground/80">
                {e}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
