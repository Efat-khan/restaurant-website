"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Category } from "@/lib/types";
import { staggerContainer, viewportOnce } from "@/lib/motion";
import { DishCard } from "./DishCard";
import { SectionHeading } from "./ui/SectionHeading";

export function MenuPack({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState(categories[0]?.slug ?? "");
  const current = categories.find((c) => c.slug === active) ?? categories[0];
  const dishes = current?.dishes.slice(0, 8) ?? [];

  return (
    <section id="menu" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <SectionHeading eyebrow="From our kitchen" title="Our Regular Menu Pack" />

      {/* Tabs */}
      <div className="mt-10 flex flex-wrap justify-center gap-2.5">
        {categories.map((category) => {
          const isActive = category.slug === active;
          return (
            <button
              key={category.slug}
              onClick={() => setActive(category.slug)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                isActive ? "text-white" : "text-ink-soft hover:text-brand-600"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="menu-tab"
                  className="absolute inset-0 rounded-full bg-brand-500"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{category.name}</span>
            </button>
          );
        })}
      </div>

      {/* Dishes */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          exit={{ opacity: 0, y: 10, transition: { duration: 0.2 } }}
          viewport={viewportOnce}
          className="mt-16 grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-4"
        >
          {dishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
