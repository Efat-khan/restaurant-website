"use client";

import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { blurUp, fadeUp, stagger } from "@/lib/motion";

interface Props {
  kicker: string;
  title: React.ReactNode;
  description?: string;
  image: string;
  crumb: string;
}

export function PageHero({ kicker, title, description, image, crumb }: Props) {
  return (
    <section className="vignette relative flex min-h-[62vh] items-end overflow-hidden pt-24">
      <Image src={image} alt="" fill priority sizes="100vw" className="animate-kenburns object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/45 to-forest-950/55" />

      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        animate="show"
        className="relative mx-auto w-full max-w-7xl px-5 pb-16 lg:px-8"
      >
        <motion.nav variants={fadeUp} className="mb-5 flex items-center gap-2 text-xs text-white/70">
          <Link href="/" className="transition hover:text-gold-300">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-gold-300">{crumb}</span>
        </motion.nav>
        <motion.p variants={fadeUp} className="kicker text-gold-300">{kicker}</motion.p>
        <motion.h1 variants={blurUp} className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.06] text-white text-balance sm:text-5xl lg:text-6xl">
          {title}
        </motion.h1>
        {description && (
          <motion.p variants={fadeUp} className="mt-5 max-w-xl text-lg text-white/80">
            {description}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
