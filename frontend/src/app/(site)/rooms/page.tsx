import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { RoomsGrid } from "@/components/rooms/RoomsGrid";
import { ROOMS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Rooms & Bungalows",
  description:
    "Four distinct bungalows at Reverie Resort — Eastern, Duplex, Forest and Pond-side. AC deluxe, family and premium rooms surrounded by five acres of nature in Gazipur.",
  alternates: { canonical: "/rooms" },
};

export default function RoomsPage() {
  return (
    <>
      <PageHero
        crumb="Rooms"
        kicker="Stay With Us"
        title={<>Bungalows in <span className="italic text-gold-gradient">the wild</span></>}
        description="Four retreats, each framed by a different face of the estate — forest, garden, water and open sky."
        image={ROOMS[2].image}
      />
      <RoomsGrid />
    </>
  );
}
