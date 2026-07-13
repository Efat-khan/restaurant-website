import type { ComponentType, SVGProps } from "react";
import {
  CalendarIcon,
  CartIcon,
  ChefIcon,
  ClockIcon,
  SparklesIcon,
  StoreIcon,
} from "./icons";

const MAP: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  cart: CartIcon,
  calendar: CalendarIcon,
  clock: ClockIcon,
  store: StoreIcon,
  sparkles: SparklesIcon,
  chef: ChefIcon,
};

export function FeatureIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = MAP[name] ?? SparklesIcon;
  return <Icon className={className} />;
}
