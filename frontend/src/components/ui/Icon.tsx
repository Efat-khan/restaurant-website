import {
  Leaf, BedDouble, TreePine, Briefcase, HeartHandshake, MapPin,
  Users, Flame, Presentation, Tent, Camera, Fish,
  Wifi, ParkingSquare, UtensilsCrossed, ConciergeBell, Flower2, Zap,
  ShieldCheck, Sunrise, Sun, Sunset, Moon, CalendarClock,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  Leaf, BedDouble, TreePine, Briefcase, HeartHandshake, MapPin,
  Users, Flame, Presentation, Tent, Camera, Fish,
  Wifi, ParkingSquare, UtensilsCrossed, ConciergeBell, Flower2, Zap,
  ShieldCheck, Sunrise, Sun, Sunset, Moon, CalendarClock,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = MAP[name] ?? Leaf;
  return <Cmp className={className} />;
}
