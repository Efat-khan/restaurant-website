import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Accordion } from "@/components/faq/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { FAQS } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Reverie Resort — location, check-in times, events, dining, Wi-Fi, day visits and cancellation policy.",
  alternates: { canonical: "/faq" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FAQPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHero
        crumb="FAQ"
        kicker="Good To Know"
        title={<>Questions, <span className="italic text-gold-gradient">answered</span></>}
        description="Everything you might want to know before you arrive. Can't find it here? We're a message away."
        image="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=2000&q=80"
      />

      <section className="section bg-background">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <Accordion />
          <div className="mt-12 rounded-[1.75rem] border border-border bg-surface-2 p-8 text-center">
            <h2 className="font-display text-2xl font-semibold text-foreground">Still curious?</h2>
            <p className="mx-auto mt-2 max-w-md text-muted">Our team is happy to help with anything at all — from dietary needs to grand celebrations.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <ButtonLink href="/contact" variant="primary">Contact Us</ButtonLink>
              <ButtonLink href="/booking" variant="outline">Book a Stay</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
