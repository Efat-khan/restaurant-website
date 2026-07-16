"use client";

import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Desktop-only interactive cursor. Hidden on touch devices and under
 * prefers-reduced-motion. Hovering an element with `data-cursor="Label"`
 * grows the ring and shows the label; plain links/buttons just grow the ring.
 */
export function Cursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover || prefersReduced) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = (e.target as HTMLElement)?.closest?.(
        'a, button, [role="button"], [data-cursor]'
      ) as HTMLElement | null;
      if (el) {
        setHovering(true);
        setLabel(el.getAttribute("data-cursor"));
      } else {
        setHovering(false);
        setLabel(null);
      }
    };
    const hide = () => { x.set(-100); y.set(-100); };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", hide);
    };
  }, [prefersReduced, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
    >
      <motion.div
        animate={{
          width: label ? 84 : hovering ? 48 : 14,
          height: label ? 84 : hovering ? 48 : 14,
          opacity: 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className="grid place-items-center rounded-full border border-white bg-white/10 text-[0.6rem] font-medium uppercase tracking-wider text-white backdrop-blur-sm"
      >
        {label && <span>{label}</span>}
      </motion.div>
    </motion.div>
  );
}
