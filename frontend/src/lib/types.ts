export interface Dish {
  id: number;
  category_id: number | null;
  name: string;
  slug: string;
  description: string;
  price: string | number;
  rating: number;
  image: string;
  is_popular: boolean;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  sort_order: number;
  dishes: Dish[];
}

export interface Feature {
  id: number;
  title: string;
  icon: string;
  sort_order: number;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string | null;
  quote: string;
  avatar: string;
  rating: number;
}

export interface Chef {
  id: number;
  name: string;
  role: string;
  image: string;
  socials: Record<string, string> | null;
}

export interface Content {
  popular_dishes: Dish[];
  categories: Category[];
  features: Feature[];
  testimonials: Testimonial[];
  chefs: Chef[];
}

export interface ReservationPayload {
  name: string;
  email: string;
  phone: string;
  reservation_date: string;
  reservation_time: string;
  guests: number;
  message?: string;
}
