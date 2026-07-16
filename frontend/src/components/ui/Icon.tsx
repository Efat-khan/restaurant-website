import {
  Leaf, BedDouble, TreePine, Briefcase, HeartHandshake, MapPin,
  Users, Flame, Presentation, Tent, Camera, Fish,
  Wifi, ParkingSquare, UtensilsCrossed, ConciergeBell, Flower2, Zap,
  ShieldCheck, Sunrise, Sun, Sunset, Moon, CalendarClock,
  Recycle, Gem, Wheat, Bird, Wind, Award, ThumbsUp, Lightbulb, Crown,
  ChefHat, MonitorPlay, Sparkles, Music, ClipboardList, Sprout, Star,
  Clock, Navigation, Milestone, Car, Smartphone, Bus,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  Leaf, BedDouble, TreePine, Briefcase, HeartHandshake, MapPin,
  Users, Flame, Presentation, Tent, Camera, Fish,
  Wifi, ParkingSquare, UtensilsCrossed, ConciergeBell, Flower2, Zap,
  ShieldCheck, Sunrise, Sun, Sunset, Moon, CalendarClock,
  Recycle, Gem, Wheat, Bird, Wind, Award, ThumbsUp, Lightbulb, Crown,
  ChefHat, MonitorPlay, Sparkles, Music, ClipboardList, Sprout, Star,
  Clock, Navigation, Milestone, Car, Smartphone, Bus,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = MAP[name] ?? Leaf;
  return <Cmp className={className} />;
}
