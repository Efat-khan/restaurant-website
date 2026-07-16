import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FilterableGallery } from "@/components/gallery/FilterableGallery";
import { VideoGallery } from "@/components/home/VideoGallery";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { GALLERY } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery — Moments You'll Never Forget",
  description:
    "A visual journey through Reverie Resort — forest bungalows, the pond at dusk, weddings, dining, corporate events, camping and five acres of natural green landscape in Gazipur.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery — Reverie Resort",
    description: "Moments you'll never forget, across five acres of forest, garden and water.",
    images: [GALLERY[1].src],
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumb="Gallery"
        kicker="The Estate in Frames"
        title={<>Moments You'll <span className="italic text-gold-gradient">Never Forget</span></>}
        description="Forest and pond, weddings and quiet mornings — a glimpse of the world that waits for you."
        image={GALLERY[1].src}
      />

      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            kicker="Explore"
            title={<>Every corner of <span className="italic text-gold-gradient">the estate</span></>}
            description="Filter by what you love — rooms, nature, dining, celebrations and more."
          />
          <div className="mt-12">
            <FilterableGallery />
          </div>
        </div>
      </section>

      <VideoGallery />

      <BookingCTA
        image={GALLERY[0].src}
        kicker="Your Turn"
        title={<>Come make your own <span className="italic text-gold-gradient">memories</span></>}
        description="Photographs only go so far. The forest is best experienced in person."
        secondary={{ label: "Explore Rooms", href: "/rooms" }}
      />
    </>
  );
}
