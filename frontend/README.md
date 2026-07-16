# Reverie Resort — Luxury Eco Resort Website

A cinematic, production-ready marketing site for **Reverie Resort**, a nature-based
luxury eco-tourism destination in Gazipur, Bangladesh (one hour from Dhaka).

> _Escape Into Nature. Experience Luxury._

## Tech stack

- **Next.js (App Router)** + **React 19** + **TypeScript**
- **Tailwind CSS v4** — bespoke forest / emerald / gold design system with light & dark themes
- **Framer Motion** — scroll reveals, parallax, carousels, counters
- **Lenis** — buttery smooth scrolling
- **lucide-react** — iconography
- **next/image** (via a resilient `SmartImage` wrapper), Playfair Display + Inter fonts
- SEO: Metadata API, Open Graph, Twitter cards, JSON-LD (Resort + FAQ), `sitemap.xml`, `robots.txt`

## Pages

Home · Rooms · Dining · Experiences · Packages · Gallery · About · Contact · Booking ·
Blog (Journal) · FAQ · Privacy · Terms · custom 404

The homepage is a 15-section cinematic journey: hero with floating booking widget,
storytelling intro, "Why Reverie", featured rooms, immersive experiences, dining preview,
packages, masonry gallery with lightbox, video gallery, animated statistics, testimonial
carousel, Instagram grid, newsletter, interactive location map and a final call to action.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Notes

- **Imagery** is served from Unsplash's CDN. Every image degrades gracefully to an elegant
  forest→gold gradient (`SmartImage`) if a URL is ever unavailable — no broken-image icons.
- **Theme** preference is persisted in `localStorage` and applied before paint (no flash).
- All content lives in `src/lib/data.ts` and `src/lib/site.ts`, so copy and pricing are easy
  to update in one place.
