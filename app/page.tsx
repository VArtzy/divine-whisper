import type { Metadata } from "next";
import Link from "next/link";

import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { featuredServices } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Discover Divine Whisper, a calming wellness platform offering gentle reflective sessions for emotional clarity, relationships, and self-trust.",
};

export default function HomePage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="section-shell pb-16 pt-16 sm:pt-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8 lg:pr-10">
            <p className="eyebrow">Personal brand wellness platform</p>
            <div className="space-y-6">
              <h1 className="max-w-3xl text-5xl leading-none sm:text-6xl lg:text-7xl">
                A space to come home to yourself
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[rgba(46,46,46,0.74)] sm:text-xl">
                Divine Whisper offers soft, grounded support for your inner world
                — a place to reflect, regulate, and reconnect with the truth of
                who you are.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="/services" className="primary-button">
                Explore Sessions
              </Link>
              <Link href="/about" className="secondary-button">
                Meet the Founder
              </Link>
            </div>
          </div>

          <aside className="card-surface relative overflow-hidden p-8 sm:p-10">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[rgba(197,191,232,0.28)] blur-2xl" />
            <div className="absolute -bottom-12 left-0 h-28 w-28 rounded-full bg-[rgba(184,204,196,0.25)] blur-2xl" />
            <div className="relative">
              <p className="eyebrow">What you can expect</p>
              <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
                Gentle conversations with depth, warmth, and spaciousness.
              </h2>
              <ul className="mt-8 space-y-5 text-base leading-8 text-[rgba(46,46,46,0.76)]">
                <li className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[var(--color-deep-plum)]" />
                  <span>One-on-one sessions rooted in reflection and presence.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[var(--color-deep-plum)]" />
                  <span>Support for emotions, relationships, and nervous system awareness.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[var(--color-deep-plum)]" />
                  <span>A pace that honors your capacity, honesty, and self-trust.</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-shell border-y border-[rgba(122,110,142,0.1)] bg-white/60">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Services"
            title="Support for the seasons that ask more of you"
            description="Each session is designed to meet you where you are with care, emotional honesty, and enough room to hear yourself clearly."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredServices.map((service) => (
              <ServiceCard key={service.title} {...service} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="container-shell">
          <blockquote className="rounded-[2rem] border border-[rgba(122,110,142,0.12)] bg-[rgba(197,191,232,0.18)] px-8 py-12 text-center shadow-sm sm:px-12">
            <p className="mx-auto max-w-4xl text-3xl leading-tight sm:text-4xl lg:text-5xl">
              “Healing often begins as a whisper — the quiet moment you choose
              to listen inward.”
            </p>
            <footer className="mt-5 text-xs font-semibold uppercase tracking-[0.34em] text-[var(--color-deep-plum)]">
              Divine Whisper
            </footer>
          </blockquote>
        </div>
      </section>
    </main>
  );
}
