import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROOMS, getRoom, relatedRooms } from "@/lib/data";
import { RoomDetail } from "@/components/rooms/RoomDetail";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return ROOMS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) return { title: "Room Not Found" };
  return {
    title: `${room.name} · ${room.bungalow}`,
    description: room.story,
    alternates: { canonical: `/rooms/${room.slug}` },
    openGraph: {
      title: `${room.name} — ${room.bungalow} · Reverie Resort`,
      description: room.story,
      images: [room.image],
    },
  };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) notFound();

  const related = relatedRooms(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    name: `${room.name} — ${room.bungalow}`,
    description: room.story,
    image: [room.image, ...room.gallery],
    occupancy: { "@type": "QuantitativeValue", name: room.capacity },
    bed: { "@type": "BedDetails", typeOfBed: room.bed },
    offers: {
      "@type": "Offer",
      price: room.price,
      priceCurrency: "BDT",
      url: `${SITE.url}/rooms/${room.slug}`,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <RoomDetail room={room} related={related} />
    </>
  );
}
