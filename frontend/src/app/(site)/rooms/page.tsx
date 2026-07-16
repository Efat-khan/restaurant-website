import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { RoomsIntro } from "@/components/rooms/RoomsIntro";
import { RoomsGrid } from "@/components/rooms/RoomsGrid";
import { RoomAmenities } from "@/components/rooms/RoomAmenities";
import { RoomComparison } from "@/components/rooms/RoomComparison";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { ROOMS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Luxury Accommodation — Rooms & Bungalows",
  description:
    "Wake up surrounded by forest and birdsong. Reverie Resort offers AC deluxe, family, premium and standard rooms across four distinct bungalows in Gazipur — premium comfort in nature.",
  alternates: { canonical: "/rooms" },
  openGraph: {
    title: "Luxury Accommodation at Reverie Resort",
    description: "Four distinct bungalows framed by forest, garden, water and sky.",
    images: [ROOMS[2].image],
  },
};

const roomJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: ROOMS.map((r, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "HotelRoom",
      name: `${r.name} — ${r.bungalow}`,
      description: r.story,
      occupancy: { "@type": "QuantitativeValue", name: r.capacity },
      image: r.image,
    },
  })),
};

export default function RoomsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(roomJsonLd) }} />
      <PageHero
        crumb="Rooms"
        kicker="Luxury Accommodation"
        title={<>Luxury <span className="italic text-gold-gradient">Accommodation</span></>}
        description="Wake up surrounded by forests, birdsong and the peaceful beauty of nature — while enjoying premium comfort and unforgettable hospitality."
        image={ROOMS[2].image}
      />
      <RoomsIntro />
      <RoomsGrid />
      <RoomAmenities />
      <RoomComparison />
      <BookingCTA
        image={ROOMS[0].image}
        kicker="Your Stay Awaits"
        title={<>Find your <span className="italic text-gold-gradient">perfect stay</span></>}
        description="Every bungalow is a different way to fall in love with the forest. Reserve yours today."
        secondary={{ label: "View Packages", href: "/packages" }}
      />
    </>
  );
}
