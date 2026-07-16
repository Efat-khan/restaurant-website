import type { Metadata } from "next";
import Image from "@/components/ui/SmartImage";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactCards } from "@/components/contact/ContactCards";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapSection } from "@/components/contact/MapSection";
import { TravelGuide } from "@/components/contact/TravelGuide";
import { NearbyAttractions } from "@/components/contact/NearbyAttractions";
import { Itinerary } from "@/components/contact/Itinerary";
import { SocialSection } from "@/components/contact/SocialSection";
import { FAQPreview } from "@/components/contact/FAQPreview";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reverie Resort Contact | Luxury Eco Resort in Gazipur",
  description:
    "Contact Reverie Resort in Gazipur for room reservations, wedding planning, corporate retreats, dining experiences, and weekend escapes.",
  keywords: [
    "Luxury Resort Gazipur",
    "Eco Resort Bangladesh",
    "Wedding Venue Gazipur",
    "Corporate Retreat Bangladesh",
    "Weekend Resort Near Dhaka",
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Reverie Resort — Luxury Eco Resort in Gazipur",
    description:
      "Reach our hospitality team for reservations, weddings, corporate retreats and travel planning.",
    url: `${SITE.url}/contact`,
    images: [SITE.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Reverie Resort — Luxury Eco Resort in Gazipur",
    description: "Reach our team for reservations, weddings, corporate retreats and travel planning.",
    images: [SITE.ogImage],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Reverie Resort",
  description: "Luxury eco-tourism resort in Gazipur, Bangladesh — one hour from Dhaka.",
  url: `${SITE.url}/contact`,
  telephone: SITE.phones,
  email: SITE.email,
  image: SITE.ogImage,
  priceRange: "৳৳",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "22:00",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Teck Kathora, Moishanbari, Salna, Near Khan Para Primary School",
    addressLocality: "Gazipur",
    postalCode: "1703",
    addressCountry: "BD",
  },
  geo: { "@type": "GeoCoordinates", latitude: 24.0958, longitude: 90.4125 },
  hasMap: SITE.mapLink,
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE.url}/contact` },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <ContactHero />

      {/* Welcome message */}
      <section className="section bg-background">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-card">
              <Image src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1000&q=80" alt="A warm welcome at Reverie Resort" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              kicker="Welcome"
              title={<>Your journey begins the moment you <span className="italic text-gold-gradient">reach out</span></>}
              className="max-w-xl"
            />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              <p>From your very first message, our hospitality team is dedicated to making your journey effortless and memorable.</p>
              <p>Questions about accommodations, event planning, dining experiences or travel arrangements? We're here to help you every step of the way — long before you arrive at our gate.</p>
            </div>
          </div>
        </div>
      </section>

      <ContactCards />

      {/* Inquiry form */}
      <section className="section bg-surface-2">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.25fr] lg:gap-16 lg:px-8">
          <div>
            <SectionHeading
              align="left"
              kicker="Plan With Us"
              title={<>Tell us about your <span className="italic text-gold-gradient">perfect escape</span></>}
              description="Share a few details and our team will craft a personalised plan for your stay, event or celebration."
              className="max-w-md"
            />
            <div className="mt-8 overflow-hidden rounded-[1.75rem] shadow-card">
              <div className="relative aspect-[4/3]">
                <Image src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1000&q=80" alt="Pond-side bungalow at Reverie" fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <MapSection />
      <TravelGuide />
      <NearbyAttractions />
      <Itinerary />
      <SocialSection />
      <FAQPreview />

      <BookingCTA
        image="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=2000&q=80"
        kicker="The Journey Awaits"
        title={<>Your journey <span className="italic text-gold-gradient">begins here</span></>}
        description="Escape the ordinary and discover the perfect balance of nature, luxury and unforgettable experiences."
        primary={{ label: "Book Your Stay", href: "/booking" }}
        secondary={{ label: "Contact Our Team", href: "#contact-cards" }}
      />
    </>
  );
}
