"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { GALLERY, type GalleryCategory } from "@/lib/data";

const CATEGORIES: (GalleryCategory | "All")[] = [
  "All", "Rooms", "Nature", "Forest", "Pond", "Dining", "Events", "Wedding", "Corporate", "Camping",
];

export function FilterableGallery() {
  const [active, setActive] = useState<GalleryCategory | "All">("All");

  const items = useMemo(
    () => (active === "All" ? GALLERY : GALLERY.filter((g) => g.category === active)),
    [active]
  );

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2.5">
        {CATEGORIES.map((c) => {
          const on = active === c;
          return (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition ${
                on ? "text-forest-900" : "border border-border text-foreground/80 hover:border-gold-500/50 hover:text-gold-600"
              }`}
            >
              {on && (
                <motion.span layoutId="gallery-pill" className="absolute inset-0 rounded-full bg-gold-500" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <span className="relative">{c}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="mt-12">
        <MasonryGallery key={active} items={items} />
      </motion.div>
    </div>
  );
}
