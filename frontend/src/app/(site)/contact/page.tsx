import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Reverie Resort in Salna, Gazipur. Call, email or send us a message to plan your stay, wedding, retreat or event — one hour from Dhaka.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        kicker="Say Hello"
        title={<>Let's plan your <span className="italic text-gold-gradient">reverie</span></>}
        description="Questions, special requests or a grand celebration — we'd love to hear from you."
        image="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=2000&q=80"
      />

      <section className="section bg-background">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1fr_1.25fr] lg:gap-20 lg:px-8">
          {/* Info */}
          <div>
            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">Reach us directly</h2>
              <p className="mt-3 text-muted">
                Our team is here from early morning to late evening, every day of the week.
              </p>
            </Reveal>

            <div className="mt-8 space-y-5">
              <InfoRow icon={<MapPin className="h-5 w-5" />} title="Visit">
                {SITE.address.lines.join(", ")}
              </InfoRow>
              <InfoRow icon={<Phone className="h-5 w-5" />} title="Call">
                {SITE.phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block transition hover:text-gold-600">{p}</a>
                ))}
              </InfoRow>
              <InfoRow icon={<Mail className="h-5 w-5" />} title="Email">
                <a href={`mailto:${SITE.email}`} className="break-all transition hover:text-gold-600">{SITE.email}</a>
              </InfoRow>
              <InfoRow icon={<Clock className="h-5 w-5" />} title="Reception Hours">
                7:00 AM – 11:00 PM, daily
              </InfoRow>
            </div>

            <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-border shadow-soft">
              <iframe
                src={SITE.mapEmbed}
                title="Reverie Resort location"
                loading="lazy"
                className="h-64 w-full grayscale-[0.2]"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <Reveal>
            <div className="rounded-[2rem] border border-border bg-surface p-7 shadow-card sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-foreground">Send a message</h2>
              <p className="mt-2 text-sm text-muted">We typically reply within one business day.</p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function InfoRow({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest-600/10 text-gold-600">{icon}</span>
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">{title}</p>
        <div className="mt-1 text-foreground/90">{children}</div>
      </div>
    </div>
  );
}
