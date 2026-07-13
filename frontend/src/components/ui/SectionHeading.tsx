"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

interface Props {
  eyebrow?: string;
  title: string;
  align?: "left" | "center";
  withControls?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  align = "center",
  withControls = false,
  className = "",
}: Props) {
  const centered = align === "center" && !withControls;

  return (
    <div
      className={`flex flex-col gap-4 sm:flex-row sm:items-end ${
        withControls ? "sm:justify-between" : centered ? "sm:justify-center" : ""
      } ${className}`}
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className={centered ? "text-center" : ""}
      >
        {eyebrow && (
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-widest text-brand-500">
            {eyebrow}
          </span>
        )}
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink text-balance sm:text-4xl">
          {title}
        </h2>
      </motion.div>

      {withControls && (
        <div className="flex items-center gap-3">
          <button
            aria-label="Previous"
            className="grid h-11 w-11 place-items-center rounded-full border border-brand-200 bg-white text-ink-soft transition hover:border-brand-400 hover:text-brand-600"
          >
            <ArrowLeftIcon className="h-5 w-5" />
          </button>
          <button
            aria-label="Next"
            className="grid h-11 w-11 place-items-center rounded-full bg-brand-500 text-white transition hover:bg-brand-600"
          >
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
