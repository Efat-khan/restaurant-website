"use client";

import { motion } from "framer-motion";
import type { Dish } from "@/lib/types";
import { staggerContainer, viewportOnce } from "@/lib/motion";
import { DishCard } from "./DishCard";
import { SectionHeading } from "./ui/SectionHeading";

export function PopularDishes({ dishes }: { dishes: Dish[] }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <SectionHeading
        eyebrow="Tasty & Crunchy"
        title="Popular Dishes"
        withControls
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-16 grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-4"
      >
        {dishes.map((dish) => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </motion.div>
    </section>
  );
}
