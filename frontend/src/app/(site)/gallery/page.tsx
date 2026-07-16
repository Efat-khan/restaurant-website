import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { GALLERY } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A visual journey through Reverie Resort — forest bungalows, the pond at dusk, weddings, camping and five acres of natural green landscape in Gazipur.",
  alternates: { canonical: "/gallery" },
};

// A richer set for the dedicated gallery page.
const EXTENDED = [...GALLERY, ...GALLERY.slice(0, 6).map((g) => ({ ...g }))];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumb="Gallery"
        kicker="The Estate in Frames"
        title={<>Five acres, <span className="italic text-gold-gradient">a thousand moments</span></>}
        description="Forest and pond, weddings and quiet mornings — a glimpse of the world that waits for you."
        image={GALLERY[1].src}
      />
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <MasonryGallery items={EXTENDED} />
        </div>
      </section>
    </>
  );
}
