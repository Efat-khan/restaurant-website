import type { Metadata } from "next";
import Image from "@/components/ui/SmartImage";
import { Sprout, Leaf, Sun } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { DiningExperiences } from "@/components/dining/DiningExperiences";
import { SignatureDishes } from "@/components/dining/SignatureDishes";
import { DINING, FOOD_CATEGORIES, GALLERY } from "@/lib/data";

export const metadata: Metadata = {
  title: "Dining — Taste Nature's Finest",
  description:
    "Farm-to-table dining at Reverie Resort. Fresh local ingredients, organic vegetables and seasonal menus across garden, pond-side, indoor and BBQ settings in Gazipur.",
  alternates: { canonical: "/dining" },
  openGraph: {
    title: "Dining at Reverie Resort — Taste Nature's Finest",
    description: "Fresh ingredients, authentic flavours, unforgettable dining experiences.",
    images: [DINING[2].image],
  },
};

const STORY = [
  { icon: Sprout, title: "Farm to Table", text: "Fruit, herbs and vegetables picked from our own gardens each morning." },
  { icon: Leaf, title: "Organic & Local", text: "Sourced from the estate and neighbouring farms — never further than it needs to be." },
  { icon: Sun, title: "Seasonal Menus", text: "The menu follows the land, changing with what each season ripens." },
];

const restaurantShots = GALLERY.filter((g) => g.category === "Dining");

export default function DiningPage() {
  return (
    <>
      <PageHero
        crumb="Dining"
        kicker="The Table"
        title={<>Taste Nature's <span className="italic text-gold-gradient">Finest</span></>}
        description="Fresh ingredients, authentic flavours and unforgettable dining experiences — grown a few steps from your plate."
        image={DINING[2].image}
      />

      {/* Story */}
      <section className="section bg-background">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-card">
              <Image src={DINING[4].image} alt="Garden-fresh plated lunch" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              kicker="Our Kitchen"
              title={<>Dining as part of <span className="italic text-gold-gradient">the escape</span></>}
              className="max-w-xl"
            />
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              At Reverie, a meal is never an afterthought — it's part of the journey. Our kitchen begins
              in the garden, where organic vegetables and fresh fruits are picked at their ripest. What
              lands on your plate was, that morning, still growing in the soil.
            </p>
            <div className="mt-8 space-y-5">
              {STORY.map(({ icon: Ic, title, text }) => (
                <div key={title} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest-600/10 text-forest-500 dark:text-forest-300"><Ic className="h-5 w-5" /></span>
                  <span>
                    <span className="block font-display text-lg font-semibold text-foreground">{title}</span>
                    <span className="block text-sm text-muted">{text}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dining experiences */}
      <DiningExperiences />

      {/* Food categories */}
      <section className="section bg-background">
        <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
          <SectionHeading
            kicker="On the Menu"
            title={<>Flavours from <span className="italic text-gold-gradient">near & far</span></>}
            description="From traditional Bengali classics to continental favourites — there's something for every craving."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {FOOD_CATEGORIES.map((c) => (
              <Reveal key={c}>
                <span className="rounded-full border border-border bg-surface px-5 py-2.5 text-sm text-foreground/85 transition hover:border-gold-500/50 hover:text-gold-600">{c}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Signature dishes */}
      <SignatureDishes />

      {/* Restaurant gallery */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="The Restaurant"
            title={<>A feast for <span className="italic text-gold-gradient">the eyes</span></>}
          />
          <div className="mt-14">
            <MasonryGallery items={restaurantShots.length >= 4 ? restaurantShots : GALLERY.slice(0, 6)} />
          </div>
        </div>
      </section>

      <BookingCTA
        image={DINING[5].image}
        kicker="Reserve"
        title={<>A table is <span className="italic text-gold-gradient">waiting</span></>}
        description="Join us for a farm breakfast, a garden lunch or a candlelit dinner beside the pond."
        primary={{ label: "Reserve a Table", href: "/booking" }}
        secondary={{ label: "View Experiences", href: "/experiences" }}
      />
    </>
  );
}
