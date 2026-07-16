import type { Metadata } from "next";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { POSTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Stories, guides and inspiration from Reverie Resort — weekend escapes, farm-to-table dining, forest weddings, corporate offsites and nature photography in Gazipur.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [feature, ...rest] = POSTS;
  return (
    <>
      <PageHero
        crumb="Journal"
        kicker="The Reverie Journal"
        title={<>Stories from <span className="italic text-gold-gradient">the estate</span></>}
        description="Field notes, guides and quiet inspiration for your next escape into nature."
        image={POSTS[0].image}
      />

      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          {/* Featured */}
          <Reveal>
            <article className="group grid overflow-hidden rounded-[2rem] border border-border bg-surface shadow-soft lg:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                <Image src={feature.image} alt={feature.title} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <span className="w-fit rounded-full bg-gold-500/15 px-3 py-1 text-xs font-medium text-gold-700 dark:text-gold-300">{feature.category}</span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-foreground sm:text-3xl">{feature.title}</h2>
                <p className="mt-3 text-muted">{feature.excerpt}</p>
                <div className="mt-5 flex items-center gap-4 text-sm text-muted">
                  <span>{feature.date}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {feature.readtime}</span>
                </div>
                <Link href="/blog" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gold-600 transition hover:text-gold-500">
                  Read the story <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </Reveal>

          {/* Grid */}
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <Reveal key={post.slug}>
                <article className="group h-full overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={post.image} alt={post.title} fill sizes="(max-width:1024px) 100vw, 33vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-110" />
                    <span className="absolute left-4 top-4 rounded-full bg-forest-950/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">{post.category}</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-muted">
                      <span>{post.date}</span>
                      <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readtime}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-foreground">{post.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-muted">{post.excerpt}</p>
                    <Link href="/blog" className="mt-4 inline-flex text-sm font-medium text-gold-600 transition hover:text-gold-500">Read more →</Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
