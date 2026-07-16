import Image from "@/components/ui/SmartImage";
import { InstagramIcon as Instagram } from "@/components/ui/SocialIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/site";

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=600&q=80`;

const SHOTS = [
  { id: "1520250497591-112f2f40a3f4", alt: "Forest bungalow" },
  { id: "1466978913421-dad2ebd01d17", alt: "Pond at dusk" },
  { id: "1467003909585-2f8a72700288", alt: "Garden plate" },
  { id: "1441974231531-c6227db76b6e", alt: "Forest path" },
  { id: "1504280390367-361c6d9f38f4", alt: "Camping under canopy" },
  { id: "1519741497674-611481863552", alt: "Outdoor wedding" },
];

export function InstagramGrid() {
  return (
    <section className="section relative overflow-hidden bg-surface-2">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="@reverieresort"
          title={<>Follow the <span className="italic text-gold-gradient">reverie</span></>}
          description="A living scrapbook of forest light, garden feasts and the guests who make Reverie what it is."
        />

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {SHOTS.map((s) => (
            <a
              key={s.id}
              href={SITE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-2xl"
            >
              <Image src={img(s.id)} alt={s.alt} fill sizes="(max-width:1024px) 33vw, 16vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 grid place-items-center bg-forest-950/0 transition-colors duration-500 group-hover:bg-forest-950/45">
                <Instagram className="h-6 w-6 text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={SITE.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold-500/50 px-7 py-3.5 text-sm font-medium text-foreground transition hover:bg-gold-500/10"
          >
            <Instagram className="h-4 w-4 text-gold-600" /> Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
