import type { Metadata } from "next";

import { SectionHeading } from "@/components/section-heading";
import { journalArticles } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Read the Divine Whisper journal for reflections on inner work, relationships, and awareness. Placeholder articles are ready for future publishing.",
};

export default function JournalPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="section-shell pt-16 sm:pt-20">
        <div className="container-shell">
          <SectionHeading
            as="h1"
            eyebrow="Journal"
            title="Notes for reflection, repair, and remembering"
            description="The journal will hold essays, prompts, and gentle insights for your inner work. For now, these placeholders mark what is coming soon."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {journalArticles.map((article) => (
              <article key={article.title} className="card-surface flex h-full flex-col p-8">
                <div>
                  <span className="inline-flex rounded-full bg-[rgba(197,191,232,0.26)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-deep-plum)]">
                    {article.tag}
                  </span>
                </div>
                <h2 className="mt-6 text-4xl leading-tight">{article.title}</h2>
                <p className="mt-4 flex-1 text-base leading-8 text-[rgba(46,46,46,0.74)]">
                  {article.excerpt}
                </p>
                <p className="mt-8 text-sm font-medium uppercase tracking-[0.22em] text-[rgba(122,110,142,0.8)]">
                  Coming Soon
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
