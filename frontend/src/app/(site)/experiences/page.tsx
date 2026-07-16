import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ExperiencesGrid } from "@/components/experiences/ExperiencesGrid";
import { EXPERIENCES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Nature walks, camping, bonfires, fishing, weddings, corporate retreats and more — curated experiences across Reverie Resort's five-acre estate in Gazipur.",
  alternates: { canonical: "/experiences" },
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        crumb="Experiences"
        kicker="Things To Do"
        title={<>Days as still or as <span className="italic text-gold-gradient">full as you wish</span></>}
        description="From dawn nature walks to bonfire nights, the estate offers a dozen ways to lose track of time."
        image={EXPERIENCES[1].image}
      />
      <ExperiencesGrid />
    </>
  );
}
