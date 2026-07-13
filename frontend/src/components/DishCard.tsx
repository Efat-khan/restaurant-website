"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import type { Dish } from "@/lib/types";
import { fadeUp } from "@/lib/motion";
import { Stars } from "./ui/Stars";
import { PlusIcon } from "./ui/icons";

export function DishCard({ dish }: { dish: Dish }) {
  const [added, setAdded] = useState(false);
  const price = Number(dish.price).toFixed(2);

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative flex flex-col rounded-3xl border border-brand-100/70 bg-white p-4 pt-16 text-center shadow-[0_20px_40px_-32px_rgba(120,80,10,0.5)]"
    >
      {/* floating image */}
      <div className="absolute -top-12 left-1/2 h-28 w-28 -translate-x-1/2">
        <div className="relative h-full w-full overflow-hidden rounded-full ring-8 ring-white shadow-card transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
          <Image
            src={dish.image}
            alt={dish.name}
            fill
            sizes="112px"
            className="object-cover"
          />
        </div>
      </div>

      <h3 className="font-display text-lg font-bold text-ink">{dish.name}</h3>
      <div className="mt-1.5 flex justify-center">
        <Stars rating={dish.rating} />
      </div>
      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
        {dish.description}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-dashed border-brand-100 pt-4">
        <span className="font-display text-lg font-bold text-brand-600">
          ${price}
        </span>
        <button
          onClick={() => setAdded((v) => !v)}
          className={`flex items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold transition ${
            added
              ? "bg-leaf/15 text-leaf"
              : "bg-brand-500 text-white hover:bg-brand-600"
          }`}
        >
          {added ? (
            "Added ✓"
          ) : (
            <>
              <PlusIcon className="h-3.5 w-3.5" />
              Add To Cart
            </>
          )}
        </button>
      </div>
    </motion.article>
  );
}
