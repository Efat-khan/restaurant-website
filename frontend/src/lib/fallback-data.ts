import type { Content, Dish } from "./types";

/**
 * Static mirror of the Laravel seed data. Used when the API is unreachable so
 * the marketing site always renders. When the backend is up, real data wins.
 */

const food = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=640&q=80`;
const portrait = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=120&h=120&q=80`;
const chefImg = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=400&h=460&q=80`;

const photos = {
  pasta: food("1621996346565-e3dbc646d9a9"),
  fries: food("1573080496219-bb080dd4f877"),
  shawarma: food("1633436375153-d7045cb93e38"),
  fish: food("1626777552726-4a6b54c97e46"),
  burger: food("1568901346375-23c9450c58cd"),
  pizza: food("1513104890138-7c749659a591"),
  salad: food("1512621776951-a57141f2eefd"),
  sushi: food("1579871494447-9811cf80d66c"),
  noodles: food("1569718212165-3a8278d5f624"),
  juice: food("1600271886742-f049cd451bba"),
};

const DESC =
  "Pasta is a type of food typically made from an unleavened dough of wheat, water and eggs.";

let idSeq = 1;
const makeDish = (
  name: string,
  price: number,
  rating: number,
  image: string,
  category_id: number | null,
  is_popular = false,
): Dish => ({
  id: idSeq++,
  category_id,
  name,
  slug: `${name.toLowerCase().replace(/\s+/g, "-")}-${idSeq}`,
  description: DESC,
  price: price.toFixed(2),
  rating,
  image,
  is_popular,
});

const signature: [string, number, number, keyof typeof photos][] = [
  ["Pasta", 35, 5, "pasta"],
  ["French Fries", 55, 4, "fries"],
  ["Chicken Shawarma", 35, 3, "shawarma"],
  ["Fish Curry", 35, 5, "fish"],
];

const popular_dishes: Dish[] = signature.map(([n, p, r, ph]) =>
  makeDish(n, p, r, photos[ph], 1, true),
);

const categoryDefs: {
  name: string;
  slug: string;
  extra: [string, number, keyof typeof photos][];
}[] = [
  {
    name: "Special Foods",
    slug: "special-foods",
    extra: [
      ["Grilled Salmon", 42, "fish"],
      ["Beef Burger", 28, "burger"],
    ],
  },
  {
    name: "Mexican",
    slug: "mexican",
    extra: [
      ["Tacos Al Pastor", 24, "shawarma"],
      ["Loaded Nachos", 22, "fries"],
      ["Chicken Burrito", 26, "shawarma"],
      ["Quesadilla", 20, "pizza"],
    ],
  },
  {
    name: "Italian",
    slug: "italian",
    extra: [
      ["Creamy Pasta", 35, "pasta"],
      ["Margherita Pizza", 38, "pizza"],
      ["Truffle Risotto", 44, "pasta"],
      ["Lasagna", 32, "pasta"],
    ],
  },
  {
    name: "Japanese",
    slug: "japanese",
    extra: [
      ["Salmon Sushi", 48, "sushi"],
      ["Ramen Bowl", 30, "noodles"],
      ["Teriyaki Chicken", 34, "shawarma"],
      ["Yakisoba", 29, "noodles"],
    ],
  },
  {
    name: "Drinks",
    slug: "drinks",
    extra: [
      ["Fresh Orange Juice", 12, "juice"],
      ["Berry Smoothie", 14, "juice"],
      ["Iced Latte", 10, "juice"],
      ["Mango Shake", 13, "juice"],
    ],
  },
  {
    name: "Lunch",
    slug: "lunch",
    extra: [
      ["Caesar Salad", 18, "salad"],
      ["Club Sandwich", 21, "burger"],
      ["Grilled Chicken Bowl", 27, "salad"],
      ["Veggie Wrap", 19, "shawarma"],
    ],
  },
];

const categories = categoryDefs.map((def, i) => {
  const id = i + 1;
  const dishes: Dish[] = [
    ...signature.map(([n, p, r, ph]) => makeDish(n, p, r, photos[ph], id)),
    ...def.extra.map(([n, p, ph]) =>
      makeDish(n, p, 3 + ((idSeq + p) % 3), photos[ph], id),
    ),
  ];
  return { id, name: def.name, slug: def.slug, sort_order: i, dishes };
});

const QUOTE =
  "This place is great! Atmosphere is chill and cool but the staff is also really friendly. They know what they're doing and what they're talking about, and you can tell making the customers happy is their main priority.";

export const fallbackContent: Content = {
  popular_dishes,
  categories,
  features: [
    { id: 1, title: "Online Order", icon: "cart", sort_order: 0 },
    { id: 2, title: "Pre-Reservation", icon: "calendar", sort_order: 1 },
    { id: 3, title: "24/7 Service", icon: "clock", sort_order: 2 },
    { id: 4, title: "Organized Foodie Place", icon: "store", sort_order: 3 },
    { id: 5, title: "Clean Kitchen", icon: "sparkles", sort_order: 4 },
    { id: 6, title: "Super Chefs", icon: "chef", sort_order: 5 },
  ],
  testimonials: [
    {
      id: 1,
      name: "Savannah Nguyen",
      role: "Food Blogger",
      quote: QUOTE,
      avatar: portrait("1500648767791-00dcc994a43e"),
      rating: 5,
    },
    {
      id: 2,
      name: "Esther Howard",
      role: "Regular Guest",
      quote: QUOTE,
      avatar: portrait("1494790108377-be9c29b29330"),
      rating: 5,
    },
    {
      id: 3,
      name: "Marvin McKinney",
      role: "Local Guide",
      quote: QUOTE,
      avatar: portrait("1507003211169-0a1dd7228f2d"),
      rating: 5,
    },
    {
      id: 4,
      name: "Jenny Wilson",
      role: "Food Critic",
      quote: QUOTE,
      avatar: portrait("1438761681033-6461ffad8d80"),
      rating: 5,
    },
  ],
  chefs: [
    {
      id: 1,
      name: "Savannah Nguyen",
      role: "Head Chef",
      image: chefImg("1577219491135-ce391730fb2c"),
      socials: { facebook: "#", twitter: "#", instagram: "#" },
    },
    {
      id: 2,
      name: "Esther Howard",
      role: "Pastry Chef",
      image: chefImg("1583394293214-28ded15ee548"),
      socials: { facebook: "#", twitter: "#", instagram: "#" },
    },
    {
      id: 3,
      name: "Marvin McKinney",
      role: "Sous Chef",
      image: chefImg("1607631568010-a87245c0daf8"),
      socials: { facebook: "#", twitter: "#", instagram: "#" },
    },
    {
      id: 4,
      name: "Albert Flores",
      role: "Grill Master",
      image: chefImg("1581299894007-aaa50297cf16"),
      socials: { facebook: "#", twitter: "#", instagram: "#" },
    },
  ],
};
