import type { Metadata } from "next";

import { SectionHeading } from "@/components/section-heading";
import { coreValues } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn the story, mission, vision, and values behind Divine Whisper, a personal wellness brand centered on reflection and inner alignment.",
};

export default function AboutPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="section-shell pt-16 sm:pt-20">
        <div className="container-shell">
          <SectionHeading
            as="h1"
            eyebrow="About"
            title="A gentle practice rooted in presence, honesty, and care"
            description="Divine Whisper was created to hold reflective space for people seeking clarity, softness, and a deeper relationship with themselves."
          />
        </div>
      </section>

      <section className="section-shell pt-0">
        <div className="container-shell grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="card-surface p-8 sm:p-10">
            <p className="eyebrow">Founder Story</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
              Why Divine Whisper began
            </h2>
            <div className="mt-6 space-y-4 text-base leading-8 text-[rgba(46,46,46,0.75)]">
              <p>
                Divine Whisper grew from a belief that healing does not need to
                be loud to be meaningful. Sometimes the deepest shifts begin in
                the quiet moments — when someone feels safe enough to slow down,
                listen inward, and tell the truth about what they are carrying.
              </p>
              <p>
                What started as a personal devotion to reflection, journaling,
                and emotional awareness became a space for others to do the same.
                The intention is simple: create conversations that feel grounded,
                calm, and deeply human.
              </p>
              <p>
                Here, growth is not about becoming someone else. It is about
                returning to the part of you that already knows what matters,
                what hurts, and what wants to come into alignment.
              </p>
            </div>
          </article>

          <aside className="rounded-[2rem] border border-[rgba(122,110,142,0.12)] bg-[rgba(232,221,212,0.52)] p-8 shadow-sm sm:p-10">
            <p className="eyebrow">The Practice</p>
            <p className="mt-4 text-3xl leading-tight sm:text-4xl">
              A wellness space for the inner world — where reflection,
              relational insight, and nervous system care can meet.
            </p>
            <div className="mt-8 space-y-4 text-base leading-8 text-[rgba(46,46,46,0.74)]">
              <p>
                Every offering is designed to feel spacious, personal, and led by
                what is most alive for you.
              </p>
              <p>
                The goal is not urgency. The goal is clarity, self-trust, and a
                more compassionate connection to your own unfolding.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-shell pt-0">
        <div className="container-shell grid gap-6 lg:grid-cols-2">
          <article className="card-surface p-8 sm:p-10">
            <p className="eyebrow">Vision</p>
            <h2 className="mt-4 text-4xl leading-tight">The future this work points toward</h2>
            <p className="mt-5 text-base leading-8 text-[rgba(46,46,46,0.74)]">
              A world where wellness includes emotional honesty, relational
              awareness, and enough slowness to hear the wisdom beneath the
              noise.
            </p>
          </article>

          <article className="card-surface p-8 sm:p-10">
            <p className="eyebrow">Mission</p>
            <h2 className="mt-4 text-4xl leading-tight">How Divine Whisper serves</h2>
            <p className="mt-5 text-base leading-8 text-[rgba(46,46,46,0.74)]">
              To offer thoughtful one-on-one spaces that help people reflect,
              regulate, and reconnect with the version of themselves that feels
              most true.
            </p>
          </article>
        </div>
      </section>

      <section className="section-shell pt-0">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Core Values"
            title="What guides every conversation"
            description="These values keep the work grounded, spacious, and deeply attentive to the person in front of it."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
            {coreValues.map((value) => (
              <article key={value.title} className="card-surface p-6">
                <h3 className="text-[2rem] leading-tight">{value.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[rgba(46,46,46,0.74)]">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
