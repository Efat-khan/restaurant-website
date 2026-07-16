"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface Props {
  kicker?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  invert?: boolean;
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = "center",
  className,
  invert = false,
}: Props) {
  return (
    <motion.div
      variants={stagger(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {kicker && (
        <motion.p
          variants={fadeUp}
          className={cn(
            "kicker mb-4 flex items-center gap-3",
            align === "center" && "justify-center",
            invert ? "text-gold-300" : "text-gold-600"
          )}
        >
          <span
            className={cn(
              "h-px w-8",
              invert ? "bg-gold-300/60" : "bg-gold-500/60"
            )}
          />
          {kicker}
        </motion.p>
      )}
      <motion.h2
        variants={fadeUp}
        className={cn(
          "font-display text-3xl font-semibold leading-[1.12] tracking-tight text-balance sm:text-4xl lg:text-[2.9rem]",
          invert ? "text-white" : "text-foreground"
        )}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp}
          className={cn(
            "mt-5 text-base leading-relaxed text-pretty sm:text-lg",
            invert ? "text-white/75" : "text-muted"
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
