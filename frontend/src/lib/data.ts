/**
 * All Reverie Resort content lives here so pages stay declarative.
 * Imagery is served from Unsplash's CDN (nature / resort / hospitality).
 */

const img = (id: string, w = 1200, q = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const HERO_IMAGE = img("1439066615861-d1af74d74000", 2000);

/* ------------------------------------------------------------------ Rooms */
export interface Room {
  slug: string;
  name: string;
  bungalow: string;
  price: number;
  capacity: string;
  size: string;
  bed: string;
  story: string;
  amenities: string[];
  image: string;
  gallery: string[];
  featured?: boolean;
}

export const ROOMS: Room[] = [
  {
    slug: "eastern-deluxe",
    name: "AC Deluxe Room",
    bungalow: "Eastern Bungalow",
    price: 5000,
    capacity: "2 Guests",
    size: "38 m²",
    bed: "King Bed",
    story:
      "Wake to first light spilling across the treeline. The Eastern Deluxe frames the sunrise through floor-to-ceiling glass, wrapped in warm timber and hand-woven textiles.",
    amenities: ["Central AC", "Private Balcony", "Rain Shower", "Smart TV", "Mini Bar", "Free Wi-Fi"],
    image: img("1618773928121-c32242e63f39"),
    gallery: [img("1611892440504-42a792e24d32"), img("1631049307264-da0ec9d70304"), img("1522708323590-d24dbb6b0267")],
    featured: true,
  },
  {
    slug: "duplex-family",
    name: "AC Family Room",
    bungalow: "Duplex Bungalow",
    price: 6000,
    capacity: "4 Guests",
    size: "62 m²",
    bed: "King + Twin",
    story:
      "Two storeys of quiet luxury for the whole family. Downstairs opens to the garden; upstairs a mezzanine loft floats above the canopy for the little ones.",
    amenities: ["Central AC", "Two Levels", "Garden Access", "Kitchenette", "Smart TV", "Free Wi-Fi"],
    image: img("1560448204-e02f11c3d0e2"),
    gallery: [img("1591088398332-8a7791972843"), img("1615874959474-d609969a20ed"), img("1616594039964-ae9021a400a0")],
    featured: true,
  },
  {
    slug: "forest-premium",
    name: "AC Premium Room",
    bungalow: "Forest Bungalow",
    price: 6000,
    capacity: "2 Guests",
    size: "45 m²",
    bed: "King Bed",
    story:
      "Suspended within the forest itself. Birdsong is your alarm, the canopy your curtain — the most private retreat on the estate, ringed by ancient trees.",
    amenities: ["Central AC", "Forest View Deck", "Soaking Tub", "Smart TV", "Mini Bar", "Free Wi-Fi"],
    image: img("1520250497591-112f2f40a3f4"),
    gallery: [img("1596394516093-501ba68a0ba6"), img("1582719478250-c89cae4dc85b"), img("1444201983204-c43cbc5d05f6")],
    featured: true,
  },
  {
    slug: "pondside-standard",
    name: "AC Standard Room",
    bungalow: "Pond-side Building",
    price: 4000,
    capacity: "2 Guests",
    size: "32 m²",
    bed: "Queen Bed",
    story:
      "Steps from the water's edge. Evenings here belong to the gentle lap of the pond and the amber glow of lanterns across the surface.",
    amenities: ["Central AC", "Pond View", "Ensuite Bath", "Smart TV", "Tea & Coffee", "Free Wi-Fi"],
    image: img("1571003123894-1f0594d2b5d9"),
    gallery: [img("1566073771259-6a8506099945"), img("1590490360182-c33d57733427"), img("1611892440504-42a792e24d32")],
  },
  {
    slug: "duplex-standard",
    name: "AC Standard Room",
    bungalow: "Duplex Bungalow",
    price: 4000,
    capacity: "2 Guests",
    size: "30 m²",
    bed: "Queen Bed",
    story:
      "An intimate corner of the Duplex Bungalow — understated, serene and everything you need for a restful weekend away from the city.",
    amenities: ["Central AC", "Garden Glimpse", "Ensuite Bath", "Smart TV", "Tea & Coffee", "Free Wi-Fi"],
    image: img("1584132967334-10e028bd69f7"),
    gallery: [img("1618221195710-dd6b41faaea6"), img("1560185007-cde436f6a4d0"), img("1505693416388-ac5ce068fe85")],
  },
];

/* ------------------------------------------------------------ Why Reverie */
export interface Feature {
  title: string;
  description: string;
  icon: string; // lucide icon name
}

export const FEATURES: Feature[] = [
  { title: "Eco Tourism", description: "Five acres of protected greenery, forest and water — travel that gives back to nature.", icon: "Leaf" },
  { title: "Luxury Accommodation", description: "Four distinct bungalows blending crafted interiors with the calm of the wild.", icon: "BedDouble" },
  { title: "Natural Environment", description: "Fruit gardens, flower beds and walking paths that change with every season.", icon: "TreePine" },
  { title: "Corporate Retreats", description: "Purpose-built spaces to reset, align and reconnect your team, away from the noise.", icon: "Briefcase" },
  { title: "Wedding Destination", description: "Say your vows beneath open skies, framed by forest and reflected in still water.", icon: "HeartHandshake" },
  { title: "Weekend Escape", description: "Only an hour from Dhaka — close enough for a whim, far enough to forget the city.", icon: "MapPin" },
  { title: "Family Vacation", description: "Room to roam, ponds to explore and evenings gathered around the fire.", icon: "Users" },
  { title: "BBQ Experience", description: "Open-flame feasts under the stars, with produce picked from our own gardens.", icon: "Flame" },
  { title: "Conference Facilities", description: "Fully equipped halls for workshops, offsites and gatherings of every scale.", icon: "Presentation" },
  { title: "Camping", description: "Sleep beneath the canopy in curated comfort — the wild, without the roughing it.", icon: "Tent" },
  { title: "Nature Photography", description: "Golden light, drifting mist and endless green — a photographer's quiet dream.", icon: "Camera" },
  { title: "Fishing", description: "Cast a line across our tranquil pond and let the afternoon slow to a ripple.", icon: "Fish" },
];

/* ------------------------------------------------------------ Experiences */
export interface Experience {
  slug: string;
  title: string;
  description: string;
  image: string;
  tag: string;
}

export const EXPERIENCES: Experience[] = [
  { slug: "nature-walk", title: "Nature Walk", tag: "Wellness", description: "Trace winding paths through forest and garden as morning mist lifts from the pond.", image: img("1441974231531-c6227db76b6e") },
  { slug: "camping", title: "Camping", tag: "Adventure", description: "Curated tents beneath the canopy, lanterns strung between the trees.", image: img("1504280390367-361c6d9f38f4") },
  { slug: "bonfire", title: "Bonfire Nights", tag: "Evenings", description: "Gather around open flame as stories and sparks rise into the dark.", image: img("1475619691385-b39e5f6a52a5") },
  { slug: "fishing", title: "Fishing", tag: "Leisure", description: "Cast across the still pond and let the hours drift by, line in hand.", image: img("1445264718234-a623be589d37") },
  { slug: "corporate-retreat", title: "Corporate Retreat", tag: "Business", description: "Reset and realign your team in spaces designed for clarity and calm.", image: img("1552664730-d307ca884978") },
  { slug: "wedding", title: "Weddings", tag: "Celebration", description: "Open-air ceremonies framed by forest, water and endless golden light.", image: img("1519741497674-611481863552") },
  { slug: "photography", title: "Photography", tag: "Creative", description: "Golden hours, drifting fog and green horizons for every frame.", image: img("1452587925148-ce544e77e70d") },
  { slug: "cycling", title: "Cycling", tag: "Adventure", description: "Explore five acres of trails on two wheels, wind in your hair.", image: img("1571068316344-75bc76f77890") },
  { slug: "bbq", title: "BBQ Party", tag: "Dining", description: "Open-flame feasts under the stars with garden-fresh produce.", image: img("1544025162-d76694265947") },
  { slug: "conference", title: "Conference", tag: "Business", description: "Fully equipped halls for workshops, summits and offsites.", image: img("1517048676732-d65bc937f952") },
  { slug: "picnic", title: "Picnic", tag: "Family", description: "Spread a blanket on open lawns beneath fruit-laden trees.", image: img("1526401485004-46910ecc8e51") },
  { slug: "family-day", title: "Family Day Out", tag: "Family", description: "Room to roam, ponds to explore and memories to keep.", image: img("1502086223501-7ea6ecd79368") },
];

/* -------------------------------------------------------------- Packages */
export interface Package {
  slug: string;
  name: string;
  price: number;
  unit: string;
  duration: string;
  tagline: string;
  food: string;
  activities: string[];
  image: string;
  popular?: boolean;
}

export const PACKAGES: Package[] = [
  {
    slug: "couple", name: "Couple Escape", price: 12000, unit: "per couple", duration: "1 Night · 2 Days",
    tagline: "A private retreat built for two.", food: "Breakfast, candlelit dinner & pond-side tea",
    activities: ["Forest bungalow stay", "Sunset boat ride", "Couples nature walk", "Bonfire evening"],
    image: img("1571896349842-33c89424de2d"),
  },
  {
    slug: "family", name: "Family Getaway", price: 18000, unit: "up to 4 guests", duration: "1 Night · 2 Days",
    tagline: "Space, nature and time together.", food: "Full board — breakfast, lunch & BBQ dinner",
    activities: ["Duplex family room", "Fishing & cycling", "Picnic on the lawns", "Garden treasure hunt"],
    image: img("1602002418082-a4443e081dd1"), popular: true,
  },
  {
    slug: "corporate", name: "Corporate Retreat", price: 2500, unit: "per person", duration: "Full Day / Overnight",
    tagline: "Realign your team in the calm.", food: "Working breakfast, buffet lunch & hi-tea",
    activities: ["Conference hall", "Team-building games", "Guided nature session", "BBQ networking night"],
    image: img("1517048676732-d65bc937f952"),
  },
  {
    slug: "wedding", name: "Wedding Celebration", price: 150000, unit: "starting from", duration: "Full Estate · 1 Day",
    tagline: "Vows beneath open skies.", food: "Bespoke multi-course banquet",
    activities: ["Open-air ceremony", "Décor & staging", "Bridal suite", "Photography spots"],
    image: img("1519225421980-715cb0215aed"),
  },
  {
    slug: "picnic", name: "Day Picnic", price: 1500, unit: "per person", duration: "Day Use · 8 hrs",
    tagline: "A full day in the green.", food: "Welcome drink, buffet lunch & snacks",
    activities: ["Garden & pond access", "Boating", "Outdoor games", "Group photography"],
    image: img("1526401485004-46910ecc8e51"),
  },
  {
    slug: "camping", name: "Wild Camping", price: 3500, unit: "per person", duration: "1 Night · 2 Days",
    tagline: "Sleep beneath the canopy.", food: "BBQ dinner & campfire breakfast",
    activities: ["Curated tents", "Bonfire & music", "Stargazing", "Sunrise trek"],
    image: img("1504280390367-361c6d9f38f4"),
  },
  {
    slug: "conference", name: "Conference Day", price: 2000, unit: "per person", duration: "Full Day",
    tagline: "Focus, framed by forest.", food: "Breakfast, buffet lunch & two tea breaks",
    activities: ["AV-ready hall", "Breakout spaces", "Garden networking", "Dedicated host"],
    image: img("1540575467063-178a50c2df87"),
  },
];

/* ---------------------------------------------------------------- Dining */
export interface DiningItem {
  title: string;
  description: string;
  image: string;
}

export const DINING: DiningItem[] = [
  { title: "Outdoor Dining", description: "Tables set beneath the open sky, surrounded by garden and birdsong.", image: img("1414235077428-338989a2e8c0") },
  { title: "Indoor Dining", description: "Warm, intimate interiors for slow, unhurried meals.", image: img("1552566626-52f8b828add9") },
  { title: "BBQ Night", description: "Open-flame grills and garden-fresh produce under the stars.", image: img("1544025162-d76694265947") },
  { title: "Farm Breakfast", description: "A sunrise spread of just-picked fruit, eggs and fresh bread.", image: img("1533089860892-a7c6f0a88666") },
  { title: "Garden Lunch", description: "Seasonal plates built around the day's harvest.", image: img("1467003909585-2f8a72700288") },
  { title: "Pond-side Dinner", description: "Candlelit tables mirrored in still water at dusk.", image: img("1466978913421-dad2ebd01d17") },
];

/* --------------------------------------------------------------- Gallery */
export const GALLERY: { src: string; alt: string; span?: "tall" | "wide" }[] = [
  { src: img("1520250497591-112f2f40a3f4"), alt: "Forest bungalow among the trees", span: "tall" },
  { src: img("1439066615861-d1af74d74000"), alt: "Misty green forest at dawn", span: "wide" },
  { src: img("1571003123894-1f0594d2b5d9"), alt: "Pond-side room interior" },
  { src: img("1519741497674-611481863552"), alt: "Outdoor wedding setup" },
  { src: img("1441974231531-c6227db76b6e"), alt: "Sunlit forest path", span: "tall" },
  { src: img("1504280390367-361c6d9f38f4"), alt: "Camping tents under the canopy" },
  { src: img("1475619691385-b39e5f6a52a5"), alt: "Evening bonfire", span: "wide" },
  { src: img("1502086223501-7ea6ecd79368"), alt: "Family enjoying the outdoors" },
  { src: img("1466978913421-dad2ebd01d17"), alt: "Pond reflecting the sky" },
  { src: img("1560448204-e02f11c3d0e2"), alt: "Luxury family suite" },
  { src: img("1444201983204-c43cbc5d05f6"), alt: "Aerial view of green landscape", span: "wide" },
  { src: img("1526401485004-46910ecc8e51"), alt: "Picnic on the lawn" },
];

/* ------------------------------------------------------------ Video cards */
export const VIDEOS: { title: string; length: string; poster: string }[] = [
  { title: "A Morning at Reverie", length: "2:14", poster: img("1439066615861-d1af74d74000") },
  { title: "Forest Bungalow Tour", length: "1:48", poster: img("1520250497591-112f2f40a3f4") },
  { title: "Weddings by the Water", length: "3:02", poster: img("1519741497674-611481863552") },
];

/* ------------------------------------------------------------ Statistics */
export const STATS: { value: number; suffix: string; label: string }[] = [
  { value: 5, suffix: "", label: "Acres of Nature" },
  { value: 4, suffix: "", label: "Luxury Bungalows" },
  { value: 12000, suffix: "+", label: "Happy Guests" },
  { value: 240, suffix: "+", label: "Corporate Events" },
  { value: 180, suffix: "+", label: "Weddings Hosted" },
  { value: 8, suffix: "", label: "Years of Service" },
];

/* ---------------------------------------------------------- Testimonials */
export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  { name: "Nusrat Jahan", role: "Weekend Guest, Dhaka", rating: 5, avatar: img("1544005313-94ddf0286df2", 200), quote: "The most peaceful two days we've had in years. Waking to birdsong instead of traffic changed something in us. We're already planning our return." },
  { name: "Tanvir Ahmed", role: "HR Lead, Corporate Retreat", rating: 5, avatar: img("1507003211169-0a1dd7228f2d", 200), quote: "Our team left recharged and genuinely connected. The conference facilities were flawless and the setting did half the work for us." },
  { name: "Sadia & Rifat", role: "Wedding Couple", rating: 5, avatar: img("1519085360753-af0119f7cbe7", 200), quote: "We said our vows beneath the trees with the pond mirroring the sky. Every guest is still talking about it. Utterly magical." },
  { name: "James Whitfield", role: "Foreign Visitor, UK", rating: 5, avatar: img("1500648767791-00dcc994a43e", 200), quote: "An hour from Dhaka and a world away. The eco philosophy is real here — this is Bangladesh's answer to the great luxury retreats." },
  { name: "Farhana Islam", role: "Family Vacation", rating: 5, avatar: img("1438761681033-6461ffad8d80", 200), quote: "The children fished, cycled and slept under the stars. We adults simply exhaled. Reverie is now our family tradition." },
];

/* ------------------------------------------------------ Nearby attractions */
export const ATTRACTIONS = [
  { name: "Bhawal National Park", distance: "10 min", note: "Ancient sal forest & trails" },
  { name: "Bhawal Rajbari", distance: "15 min", note: "Historic royal palace" },
  { name: "Gazipur Recreation Centers", distance: "20 min", note: "Family attractions" },
  { name: "Forest Reserves", distance: "On site", note: "Protected green cover" },
  { name: "Natural Green Landscape", distance: "On site", note: "Five acres of estate" },
] as const;

/* --------------------------------------------------------------- Journal */
export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readtime: string;
  image: string;
}

export const POSTS: Post[] = [
  { slug: "one-hour-from-dhaka", title: "One Hour From Dhaka, A World Away", category: "Escapes", date: "May 2, 2026", readtime: "5 min", excerpt: "How to trade the city's noise for forest quiet without losing a whole weekend to the road.", image: img("1439066615861-d1af74d74000") },
  { slug: "farm-to-table", title: "From Our Gardens to Your Table", category: "Dining", date: "Apr 18, 2026", readtime: "4 min", excerpt: "The story behind Reverie's farm-to-table kitchen and the five acres that feed it.", image: img("1467003909585-2f8a72700288") },
  { slug: "planning-forest-wedding", title: "Planning a Forest Wedding at Reverie", category: "Celebrations", date: "Apr 3, 2026", readtime: "7 min", excerpt: "A season-by-season guide to saying 'I do' beneath the canopy.", image: img("1519741497674-611481863552") },
  { slug: "corporate-offsite", title: "Why the Best Offsites Happen Outdoors", category: "Business", date: "Mar 21, 2026", readtime: "6 min", excerpt: "The science of nature, focus and team connection — and how to plan the perfect retreat.", image: img("1552664730-d307ca884978") },
  { slug: "photographers-guide", title: "A Photographer's Guide to Golden Hour", category: "Creative", date: "Mar 9, 2026", readtime: "5 min", excerpt: "Where to stand, when to shoot and how the light moves across the estate.", image: img("1452587925148-ce544e77e70d") },
  { slug: "camping-under-stars", title: "Camping, Reimagined", category: "Adventure", date: "Feb 24, 2026", readtime: "4 min", excerpt: "Everything you love about sleeping under the stars, with none of the roughing it.", image: img("1504280390367-361c6d9f38f4") },
];

/* ------------------------------------------------------------------- FAQ */
export const FAQS = [
  { q: "How far is Reverie Resort from Dhaka?", a: "Reverie is roughly a one-hour drive from central Dhaka, located in Salna, Gazipur. Detailed directions and parking information are shared on confirmation of your booking." },
  { q: "What are the check-in and check-out times?", a: "Check-in begins at 2:00 PM and check-out is at 12:00 noon. Early check-in and late check-out can be arranged on request, subject to availability." },
  { q: "Do you host weddings and corporate events?", a: "Yes. We specialise in open-air weddings, corporate retreats, conferences and workshops. Our events team will tailor the entire estate to your occasion — reach out through the contact page." },
  { q: "Is the resort family and child friendly?", a: "Absolutely. With five acres of gardens, a pond, cycling paths and family bungalows, Reverie is built for guests of every age." },
  { q: "Are meals included in the room rate?", a: "Room-only and full-board options are available. Most packages include curated meals — from farm breakfasts to BBQ dinners. You can also dine à la carte at our restaurant." },
  { q: "Can we arrange a day visit or picnic without staying overnight?", a: "Yes, we offer day-use picnic and conference packages with full access to the gardens, pond and dining." },
  { q: "Is Wi-Fi available across the resort?", a: "Complimentary Wi-Fi is available in all bungalows and common areas — though we gently encourage you to disconnect a little." },
  { q: "What is your cancellation policy?", a: "Cancellations made 72 hours before arrival are fully refundable. Within 72 hours, a one-night charge applies. Full terms are shared at booking." },
];
