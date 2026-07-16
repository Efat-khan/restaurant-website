import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { GALLERY } from "@/lib/data";

export function GallerySection() {
  return (
    <section className="section relative overflow-hidden bg-surface-2">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="The Estate in Frames"
          title={<>Five acres, <span className="italic text-gold-gradient">a thousand moments</span></>}
          description="Forest and pond, weddings and quiet mornings — a glimpse of the world that waits for you at Reverie."
        />
        <div className="mt-14">
          <MasonryGallery items={GALLERY} />
        </div>
        <div className="mt-12 text-center">
          <ButtonLink href="/gallery" variant="outline">Open Full Gallery</ButtonLink>
        </div>
      </div>
    </section>
  );
}
