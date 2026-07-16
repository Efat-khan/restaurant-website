import { PageHero } from "@/components/layout/PageHero";

export interface LegalSection {
  heading: string;
  body: string[];
}

export function LegalPage({
  crumb,
  title,
  updated,
  intro,
  sections,
  image,
}: {
  crumb: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
  image: string;
}) {
  return (
    <>
      <PageHero crumb={crumb} kicker="Legal" title={title} image={image} />
      <section className="section bg-background">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <p className="text-sm text-muted">Last updated: {updated}</p>
          <p className="mt-4 text-lg leading-relaxed text-foreground/85">{intro}</p>
          <div className="mt-12 space-y-10">
            {sections.map((s, i) => (
              <div key={s.heading}>
                <h2 className="font-display text-xl font-semibold text-foreground">
                  <span className="mr-3 text-gold-600">{String(i + 1).padStart(2, "0")}</span>
                  {s.heading}
                </h2>
                <div className="mt-3 space-y-3 text-muted">
                  {s.body.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
