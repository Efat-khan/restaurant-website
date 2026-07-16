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
  bathroom: string;
  view: string;
  perfectFor: string;
  tagline: string;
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
    bed: "1 King Bed",
    bathroom: "Ensuite · Rain Shower",
    view: "Sunrise & Treeline",
    perfectFor: "Couples seeking a peaceful nature retreat",
    tagline: "Wake to the sunrise over the treeline.",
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
    bed: "1 King + 2 Twin",
    bathroom: "Two Ensuite Baths",
    view: "Private Garden",
    perfectFor: "Families wanting comfort and privacy",
    tagline: "Two storeys, room for everyone.",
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
    bed: "1 King Bed",
    bathroom: "Ensuite · Soaking Tub",
    view: "Deep Forest",
    perfectFor: "Nature lovers craving total privacy",
    tagline: "Luxury suspended within the forest.",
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
    bed: "1 Queen Bed",
    bathroom: "Ensuite Bath",
    view: "Pond & Lanterns",
    perfectFor: "Relaxing mornings beside the pond",
    tagline: "Relaxing mornings beside the water.",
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
    bed: "1 Queen Bed",
    bathroom: "Ensuite Bath",
    view: "Garden Glimpse",
    perfectFor: "Affordable comfort for weekend travellers",
    tagline: "Affordable comfort, premium amenities.",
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
  {
    slug: "birthday", name: "Birthday Celebration", price: 25000, unit: "up to 20 guests", duration: "Day Use · 6 hrs",
    tagline: "A birthday among the green.", food: "Cake, buffet lunch & snacks",
    activities: ["Decorated garden space", "Cake & décor", "Outdoor games", "Photography corner"],
    image: img("1464349153735-7db50ed83c84"),
  },
  {
    slug: "anniversary", name: "Anniversary Celebration", price: 9000, unit: "per couple", duration: "1 Night · 2 Days",
    tagline: "Celebrate the years, in nature.", food: "Breakfast & candlelit dinner",
    activities: ["Forest bungalow stay", "Private dinner setup", "Couples spa moment", "Sunset boat ride"],
    image: img("1522673607200-164d1b6ce486"),
  },
  {
    slug: "day-out", name: "Day Out Package", price: 5500, unit: "per person", duration: "Day Use · 8 hrs",
    tagline: "A full day, lunch on us.", food: "Welcome drink & buffet lunch",
    activities: ["Full estate access", "Boating & fishing", "Outdoor games", "Nature walk"],
    image: img("1502086223501-7ea6ecd79368"), popular: true,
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
export type GalleryCategory =
  | "Rooms" | "Nature" | "Dining" | "Events" | "Wedding"
  | "Corporate" | "Camping" | "Forest" | "Pond";

export interface GalleryItem {
  src: string;
  alt: string;
  category: GalleryCategory;
  span?: "tall" | "wide";
}

export const GALLERY: GalleryItem[] = [
  { src: img("1520250497591-112f2f40a3f4"), alt: "Forest bungalow among the trees", category: "Forest", span: "tall" },
  { src: img("1439066615861-d1af74d74000"), alt: "Misty green forest at dawn", category: "Nature", span: "wide" },
  { src: img("1571003123894-1f0594d2b5d9"), alt: "Pond-side room interior", category: "Rooms" },
  { src: img("1519741497674-611481863552"), alt: "Outdoor wedding setup", category: "Wedding" },
  { src: img("1441974231531-c6227db76b6e"), alt: "Sunlit forest path", category: "Nature", span: "tall" },
  { src: img("1504280390367-361c6d9f38f4"), alt: "Camping tents under the canopy", category: "Camping" },
  { src: img("1475619691385-b39e5f6a52a5"), alt: "Evening bonfire", category: "Camping", span: "wide" },
  { src: img("1502086223501-7ea6ecd79368"), alt: "Family enjoying the outdoors", category: "Events" },
  { src: img("1466978913421-dad2ebd01d17"), alt: "Pond reflecting the sky", category: "Pond" },
  { src: img("1560448204-e02f11c3d0e2"), alt: "Luxury family suite", category: "Rooms" },
  { src: img("1444201983204-c43cbc5d05f6"), alt: "Aerial view of green landscape", category: "Nature", span: "wide" },
  { src: img("1526401485004-46910ecc8e51"), alt: "Picnic on the lawn", category: "Events" },
  { src: img("1414235077428-338989a2e8c0"), alt: "Outdoor garden dining table", category: "Dining", span: "tall" },
  { src: img("1467003909585-2f8a72700288"), alt: "Farm-to-table plated lunch", category: "Dining" },
  { src: img("1517048676732-d65bc937f952"), alt: "Corporate conference in session", category: "Corporate" },
  { src: img("1552664730-d307ca884978"), alt: "Team retreat by the trees", category: "Corporate", span: "wide" },
  { src: img("1618773928121-c32242e63f39"), alt: "Deluxe room interior", category: "Rooms" },
  { src: img("1519225421980-715cb0215aed"), alt: "Wedding banquet under lights", category: "Wedding", span: "tall" },
  { src: img("1544025162-d76694265947"), alt: "BBQ grill at night", category: "Dining" },
  { src: img("1596394516093-501ba68a0ba6"), alt: "Bungalow bathed in morning light", category: "Forest" },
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

/* --------------------------------------------------- Room amenity icons */
export const ROOM_AMENITIES: { title: string; icon: string }[] = [
  { title: "Free Wi-Fi", icon: "Wifi" },
  { title: "Premium Beds", icon: "BedDouble" },
  { title: "Nature View", icon: "TreePine" },
  { title: "Free Parking", icon: "ParkingSquare" },
  { title: "Dining", icon: "UtensilsCrossed" },
  { title: "Room Service", icon: "ConciergeBell" },
  { title: "BBQ", icon: "Flame" },
  { title: "Conference", icon: "Presentation" },
  { title: "Garden", icon: "Flower2" },
  { title: "Power Backup", icon: "Zap" },
  { title: "24/7 Security", icon: "ShieldCheck" },
  { title: "Family Friendly", icon: "Users" },
];

/* --------------------------------------------------------- Room reviews */
export interface RoomReview {
  name: string;
  avatar: string;
  rating: number;
  date: string;
  quote: string;
}

export const ROOM_REVIEWS: RoomReview[] = [
  { name: "Ayesha K.", avatar: img("1438761681033-6461ffad8d80", 160), rating: 5, date: "June 2026", quote: "Spotless, serene and beautifully finished. The view at sunrise is unreal — worth every taka." },
  { name: "Rahim & Co.", avatar: img("1507003211169-0a1dd7228f2d", 160), rating: 5, date: "May 2026", quote: "Booked the whole bungalow for a family reunion. Staff went above and beyond. We'll be back yearly." },
  { name: "Lubna H.", avatar: img("1544005313-94ddf0286df2", 160), rating: 5, date: "Apr 2026", quote: "The bed is heavenly and the room service was quick and warm. Genuinely five-star hospitality." },
];

/* ------------------------------------------------------------ House rules */
export const HOUSE_RULES: string[] = [
  "Check-in from 2:00 PM · Check-out by 12:00 noon",
  "Quiet hours between 11:00 PM and 7:00 AM",
  "No smoking inside the bungalows (designated outdoor areas provided)",
  "Pets are welcome by prior arrangement",
  "Please help us protect the estate — no picking of fruit or flowers",
  "Valid photo ID required at check-in",
];

export const CANCELLATION_POINTS: string[] = [
  "Free cancellation up to 72 hours before arrival — full refund.",
  "Within 72 hours of arrival, one night's charge applies.",
  "No-shows are charged the full booking amount.",
  "Date changes are complimentary, subject to availability.",
];

export const ROOM_FAQS = [
  { q: "Is breakfast included with the room?", a: "Room-only and bed-and-breakfast rates are available. Most packages include a farm-fresh breakfast — you'll see the inclusions before you confirm." },
  { q: "Can I request an early check-in?", a: "Yes, early check-in and late check-out can be arranged on request, subject to availability on the day." },
  { q: "Is the room suitable for children?", a: "All bungalows are family friendly. Extra bedding and cots can be arranged for younger guests at no charge." },
  { q: "How do I get there from Dhaka?", a: "Reverie is about a one-hour drive from Dhaka via the Dhaka–Mymensingh highway. We share detailed directions and can arrange transfers on request." },
];

export function getRoom(slug: string): Room | undefined {
  return ROOMS.find((r) => r.slug === slug);
}
export function relatedRooms(slug: string, count = 3): Room[] {
  return ROOMS.filter((r) => r.slug !== slug).slice(0, count);
}

/* ------------------------------------------------- Dining experiences */
export const DINING_EXPERIENCES: { title: string; description: string; image: string }[] = [
  { title: "Outdoor Garden Dining", description: "Tables set among the flower beds beneath the open sky.", image: img("1414235077428-338989a2e8c0") },
  { title: "Pond-side Dining", description: "Candlelit tables mirrored in still water at dusk.", image: img("1466978913421-dad2ebd01d17") },
  { title: "Indoor Restaurant", description: "Warm, intimate interiors for slow, unhurried meals.", image: img("1552566626-52f8b828add9") },
  { title: "Family Dining", description: "Generous tables and a menu that pleases every age.", image: img("1467003909585-2f8a72700288") },
  { title: "Candlelight Dinner", description: "A private, romantic setting for two under the stars.", image: img("1571896349842-33c89424de2d") },
  { title: "BBQ Night", description: "Open-flame grills and garden produce beneath the trees.", image: img("1544025162-d76694265947") },
  { title: "Corporate Catering", description: "Working breakfasts, buffet lunches and hi-tea for teams.", image: img("1517048676732-d65bc937f952") },
  { title: "Wedding Catering", description: "Bespoke multi-course banquets for your celebration.", image: img("1519225421980-715cb0215aed") },
  { title: "Private Events", description: "Tailored menus for birthdays, anniversaries and more.", image: img("1533089860892-a7c6f0a88666") },
];

export const FOOD_CATEGORIES: string[] = [
  "Breakfast", "Lunch", "Dinner", "Traditional Bengali", "Continental",
  "Asian", "Desserts", "Fresh Juice", "Coffee", "Tea",
];

export interface Dish {
  name: string;
  description: string;
  chefPick?: boolean;
  image: string;
}

export const SIGNATURE_DISHES: Dish[] = [
  { name: "Kacchi Biryani", description: "Slow-cooked mutton and fragrant rice, layered the traditional way.", chefPick: true, image: img("1563379091339-03b21ab4a4f8") },
  { name: "Garden Grill Platter", description: "Char-grilled seasonal vegetables and marinated meats from the BBQ pit.", image: img("1544025162-d76694265947") },
  { name: "Pond-side Grilled Fish", description: "Whole fish grilled over open flame with mustard and herbs.", chefPick: true, image: img("1467003909585-2f8a72700288") },
  { name: "Farm Breakfast Spread", description: "Just-picked fruit, farm eggs, fresh bread and estate honey.", image: img("1533089860892-a7c6f0a88666") },
  { name: "Seasonal Fruit Bowl", description: "Whatever the orchard offers that morning, at its ripest.", image: img("1490474418585-ba9bad8fd0ea") },
  { name: "Estate Herbal Tea", description: "Leaves and herbs grown on the property, steeped to order.", image: img("1544787219-7f47ccb76574") },
];

/* -------------------------------------------------------- Day timeline */
export const DAY_TIMELINE: { period: string; time: string; items: string[]; icon: string }[] = [
  { period: "Morning", time: "6 AM – 11 AM", icon: "Sunrise", items: ["Sunrise trek & bird watching", "Guided nature walk", "Farm-fresh breakfast", "Fishing by the pond"] },
  { period: "Afternoon", time: "11 AM – 4 PM", icon: "Sun", items: ["Cycling the estate trails", "Garden lunch", "Photography tour", "Family lawn games"] },
  { period: "Evening", time: "4 PM – 8 PM", icon: "Sunset", items: ["Sunset by the water", "Boat ride", "Hi-tea in the garden", "Kids' activities"] },
  { period: "Night", time: "8 PM – late", icon: "Moon", items: ["Bonfire & music", "Open-flame BBQ dinner", "Stargazing", "Camping under the canopy"] },
];

/* --------------------------------------------- Experience detail meta */
export interface ExperienceMeta {
  duration: string;
  suitableFor: string;
  bestSeason: string;
  included: string[];
}

export const EXPERIENCE_META: Record<string, ExperienceMeta> = {
  "nature-walk": { duration: "1.5 hours", suitableFor: "All ages", bestSeason: "Oct – Mar", included: ["Guide", "Refreshments", "Trail map"] },
  camping: { duration: "Overnight", suitableFor: "Families & groups", bestSeason: "Nov – Feb", included: ["Tent & bedding", "Bonfire", "BBQ dinner", "Breakfast"] },
  bonfire: { duration: "2 hours", suitableFor: "Everyone", bestSeason: "All year", included: ["Firewood", "Seating", "Marshmallows", "Music"] },
  fishing: { duration: "Half day", suitableFor: "All ages", bestSeason: "All year", included: ["Rod & bait", "Refreshments", "Catch & cook"] },
  "corporate-retreat": { duration: "Full day / overnight", suitableFor: "Teams of 10–200", bestSeason: "All year", included: ["Meeting space", "Meals", "Facilitator", "Team games"] },
  wedding: { duration: "Full day", suitableFor: "Up to 500 guests", bestSeason: "Oct – Apr", included: ["Venue", "Décor", "Catering", "Bridal suite"] },
  photography: { duration: "2–3 hours", suitableFor: "Enthusiasts", bestSeason: "Golden hours", included: ["Location guide", "Access passes", "Refreshments"] },
  cycling: { duration: "1 hour", suitableFor: "Ages 8+", bestSeason: "All year", included: ["Bicycle", "Helmet", "Trail guide"] },
  bbq: { duration: "Evening", suitableFor: "Groups", bestSeason: "All year", included: ["Grill & fuel", "Marinated platter", "Sides & drinks"] },
  conference: { duration: "Full day", suitableFor: "Up to 150", bestSeason: "All year", included: ["AV-ready hall", "Meals", "Breakout areas", "Host"] },
  picnic: { duration: "Day use · 8 hrs", suitableFor: "Families & groups", bestSeason: "All year", included: ["Garden access", "Buffet lunch", "Boating", "Games"] },
  "family-day": { duration: "Full day", suitableFor: "All ages", bestSeason: "All year", included: ["Estate access", "Lunch", "Activities", "Photography"] },
};

/* -------------------------------------------------- Package extra detail */
export interface PackageDetail {
  description: string;
  accommodation: string;
  maxGuests: string;
}

export const PACKAGE_DETAILS: Record<string, PackageDetail> = {
  couple: { description: "An intimate overnight escape crafted for two, from candlelit dinner to a private sunset boat ride.", accommodation: "Forest Bungalow", maxGuests: "2 guests" },
  family: { description: "Everything a family needs to reconnect — space to roam by day, stories by the fire at night.", accommodation: "Duplex Family Room", maxGuests: "4 guests" },
  corporate: { description: "A productive change of scenery for your team, with meeting spaces and shared meals framed by forest.", accommodation: "Optional overnight", maxGuests: "10–200 guests" },
  wedding: { description: "The whole estate, styled for your celebration — open-air ceremony, banquet and bridal suite.", accommodation: "Full estate + suites", maxGuests: "Up to 500 guests" },
  picnic: { description: "A full day in the green with lunch, boating and outdoor games — no overnight needed.", accommodation: "Day use", maxGuests: "Groups welcome" },
  camping: { description: "Curated tents beneath the canopy with bonfire, BBQ and a sunrise trek to wake up to.", accommodation: "Luxury tents", maxGuests: "Groups welcome" },
  conference: { description: "A focused full-day offsite with an AV-ready hall, breakout spaces and garden networking.", accommodation: "Day use", maxGuests: "Up to 150 guests" },
  birthday: { description: "A decorated garden party with cake, games and a photography corner — a birthday to remember.", accommodation: "Day use", maxGuests: "Up to 20 guests" },
  anniversary: { description: "Mark the milestone with a private forest stay, candlelit dinner and a sunset boat ride for two.", accommodation: "Forest Bungalow", maxGuests: "2 guests" },
  "day-out": { description: "The full estate for a day — boating, fishing, games and a generous buffet lunch included.", accommodation: "Day use", maxGuests: "Groups welcome" },
};

/* --------------------------------------------------------- Special offers */
export const SPECIAL_OFFERS: { title: string; detail: string; badge: string; icon: string }[] = [
  { title: "Seasonal Discount", detail: "Up to 20% off on weekday stays through the green season.", badge: "-20%", icon: "Leaf" },
  { title: "Corporate Discount", detail: "Special group rates for teams of 20 or more.", badge: "Groups", icon: "Briefcase" },
  { title: "Wedding Discount", detail: "Complimentary bridal suite with full-estate wedding bookings.", badge: "Gift", icon: "HeartHandshake" },
  { title: "Early Bird Discount", detail: "Book 30 days ahead and save 15% on any package.", badge: "-15%", icon: "CalendarClock" },
];
