import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExperiencesGrid } from "@/components/experiences/ExperiencesGrid";
import { DayTimeline } from "@/components/experiences/DayTimeline";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { EXPERIENCES, GALLERY } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experiences — Nature Like Never Before",
  description:
    "Nature walks, camping, bonfires, fishing, cycling, weddings, corporate retreats, photography tours and more — curated experiences across Reverie Resort's five-acre estate in Gazipur.",
  alternates: { canonical: "/experiences" },
  openGraph: {
    title: "Experiences at Reverie Resort",
    description: "Experience nature like never before across five acres of forest, garden and water.",
    images: [EXPERIENCES[1].image],
  },
};

const naturePhotos = GALLERY.filter((g) => ["Nature", "Forest", "Camping", "Pond"].includes(g.category));

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        crumb="Experiences"
        kicker="Things To Do"
        title={<>Experience Nature Like <span className="italic text-gold-gradient">Never Before</span></>}
        description="From dawn nature walks to bonfire nights, the estate offers a dozen ways to lose track of time — as still or as full as you wish."
        image={EXPERIENCES[1].image}
      />

      <section className="pt-[clamp(5rem,10vw,9rem)] pb-4 bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="Choose Your Adventure"
            title={<>Every experience, <span className="italic text-gold-gradient">its own story</span></>}
            description="Each one comes with everything you need — just bring yourself and a sense of wonder."
          />
        </div>
      </section>
      <ExperiencesGrid />

      <DayTimeline />

      {/* Immersive gallery */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="In Pictures"
            title={<>Moments in <span className="italic text-gold-gradient">the wild</span></>}
          />
          <div className="mt-14">
            <MasonryGallery items={naturePhotos} />
          </div>
        </div>
      </section>

      <BookingCTA
        image={EXPERIENCES[5].image}
        kicker="Begin"
        title={<>Your adventure <span className="italic text-gold-gradient">starts here</span></>}
        description="Tell us what moves you and we'll shape the perfect day — or the perfect week."
        primary={{ label: "Book an Experience", href: "/booking" }}
        secondary={{ label: "See Packages", href: "/packages" }}
      />
    </>
  );
}
