"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PACKAGES, PACKAGE_DETAILS } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

const COLS = ["Package", "Price", "Food", "Accommodation", "Activities", "Duration", ""];

export function PackageComparison() {
  return (
    <section className="section bg-surface-2">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="Compare"
          title={<>Every package, <span className="italic text-gold-gradient">side by side</span></>}
          description="A quick way to find the escape that fits your occasion and your budget."
        />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 overflow-x-auto rounded-[1.75rem] border border-border bg-surface shadow-soft"
        >
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-2">
                {COLS.map((c) => (
                  <th key={c} className="px-6 py-4 font-medium uppercase tracking-[0.12em] text-muted">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PACKAGES.map((p) => (
                <tr key={p.slug} className="border-b border-border/60 transition hover:bg-surface-2/60 last:border-0">
                  <td className="px-6 py-5 font-display text-base font-semibold text-foreground">{p.name}</td>
                  <td className="px-6 py-5 whitespace-nowrap font-medium text-gold-600">৳{p.price.toLocaleString()}</td>
                  <td className="px-6 py-5 text-foreground/80">{p.food}</td>
                  <td className="px-6 py-5 text-foreground/80">{PACKAGE_DETAILS[p.slug]?.accommodation ?? "—"}</td>
                  <td className="px-6 py-5 text-muted">{p.activities.length} activities</td>
                  <td className="px-6 py-5 whitespace-nowrap text-foreground/80">{p.duration}</td>
                  <td className="px-6 py-5">
                    <Link href={`/booking?package=${p.slug}`} className="whitespace-nowrap rounded-full bg-forest-600 px-4 py-2 text-xs font-medium text-sand-50 transition hover:bg-forest-700">Book</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
