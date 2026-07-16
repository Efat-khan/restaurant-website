import Link from "next/link";
import Image from "@/components/ui/SmartImage";
import { MapPin, Phone, Mail, ArrowUpRight, Navigation } from "lucide-react";
import { InstagramIcon, FacebookIcon, YoutubeIcon, WhatsappIcon } from "@/components/ui/SocialIcons";
import { FooterNewsletter } from "@/components/layout/FooterNewsletter";
import { SITE, whatsappLink } from "@/lib/site";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Experiences", href: "/experiences" },
  { label: "Packages", href: "/packages" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Weddings & Events", href: "/weddings" },
  { label: "Corporate Retreats", href: "/corporate" },
  { label: "Contact", href: "/contact" },
  { label: "Booking", href: "/booking" },
];

const USEFUL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "FAQ", href: "/faq" },
  { label: "Journal", href: "/blog" },
];

const SOCIALS = [
  { Icon: InstagramIcon, href: SITE.socials.instagram, label: "Instagram" },
  { Icon: FacebookIcon, href: SITE.socials.facebook, label: "Facebook" },
  { Icon: YoutubeIcon, href: SITE.socials.youtube, label: "YouTube" },
  { Icon: WhatsappIcon, href: whatsappLink(), label: "WhatsApp" },
];

export function Footer({ showDeveloperCredit = SITE.developer.show }: { showDeveloperCredit?: boolean }) {
  return (
    <footer className="relative overflow-hidden bg-forest-950 text-sand-100">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="kicker text-gold-400">Begin your reverie</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">Your next escape starts here.</h2>
          </div>
          <Link href="/booking" className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-8 py-4 text-sm font-medium text-forest-900 transition hover:bg-gold-400">
            Book Your Stay
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:px-8">
        {/* Brand + newsletter */}
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-gold-500/50">
              <Image src="/favicon.svg" alt="" width={24} height={24} />
            </span>
            <span>
              <span className="block font-display text-xl font-semibold text-white">Reverie Resort</span>
              <span className="block text-[0.6rem] uppercase tracking-[0.3em] text-gold-400">Eco Luxury · Gazipur</span>
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-sand-100/70">
            {SITE.tagline} A nature-based luxury sanctuary across five acres of forest, gardens and water — one hour from Dhaka.
          </p>
          <div>
            <p className="mt-7 text-sm font-medium text-white">Whispers from the forest</p>
            <p className="text-xs text-sand-100/60">Seasonal offers & quiet-weekday escapes.</p>
            <FooterNewsletter />
          </div>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-sand-100/80 transition hover:border-gold-400 hover:text-gold-400">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-display text-lg text-white">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm text-sand-100/70">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}><Link href={l.href} className="transition hover:text-gold-400">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Useful links */}
        <div>
          <h3 className="font-display text-lg text-white">Useful Links</h3>
          <ul className="mt-5 space-y-3 text-sm text-sand-100/70">
            {USEFUL_LINKS.map((l) => (
              <li key={l.href}><Link href={l.href} className="transition hover:text-gold-400">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display text-lg text-white">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm text-sand-100/70">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /><span>{SITE.address.lines.join(", ")}</span></li>
            {SITE.phones.map((p) => (
              <li key={p} className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /><a href={`tel:${p.replace(/\s/g, "")}`} className="transition hover:text-gold-400">{p}</a></li>
            ))}
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /><a href={`mailto:${SITE.email}`} className="break-all transition hover:text-gold-400">{SITE.email}</a></li>
            <li className="flex gap-3"><Navigation className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /><a href={SITE.mapLink} target="_blank" rel="noopener noreferrer" className="transition hover:text-gold-400">View on Google Maps</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-sand-100/50 sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} Reverie Resort. All Rights Reserved.</p>
          {showDeveloperCredit ? (
            <p>
              Designed &amp; Developed by{" "}
              <a href={SITE.developer.url} target="_blank" rel="noopener noreferrer" className="font-medium text-gold-400 transition hover:text-gold-300">
                {SITE.developer.name}
              </a>
            </p>
          ) : (
            <p>Crafted with care amid the forests of Gazipur.</p>
          )}
        </div>
      </div>
    </footer>
  );
}
