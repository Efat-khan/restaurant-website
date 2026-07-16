export const SITE = {
  name: "Reverie Resort",
  tagline: "Escape Into Nature. Experience Luxury.",
  url: "https://reverieresort.com",
  ogImage:
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
  email: "mdhridoy585@gmail.com",
  phones: ["+88 01705 566335", "+88 01705 566336"],
  address: {
    lines: [
      "Teck Kathora, Moishanbari",
      "Salna, Near Khan Para Primary School",
      "Gazipur 1703, Bangladesh",
    ],
    short: "Salna, Gazipur 1703, Bangladesh",
  },
  distance: "One hour drive from Dhaka",
  mapEmbed:
    "https://www.google.com/maps?q=Salna,+Gazipur+1703,+Bangladesh&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Salna+Gazipur+1703+Bangladesh",
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  },
  developer: {
    show: true, // toggle the footer credit for production deployments
    name: "Efat Khan",
    url: "https://efat-khan.vercel.app",
  },
} as const;

export const whatsappLink = (message = "Hello Reverie Resort, I'd like to know more.") =>
  `https://wa.me/${SITE.phones[0].replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Experiences", href: "/experiences" },
  { label: "Packages", href: "/packages" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
