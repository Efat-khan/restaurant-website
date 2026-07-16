"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin gold progress bar tracking scroll position through the current page. */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 300, damping: 40, mass: 0.2 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[95] h-[3px] origin-left bg-gradient-to-r from-emerald-500 via-gold-400 to-gold-500"
    />
  );
}
