import type { Metadata } from "next";
import Link from "next/link";

import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Divine Whisper sessions for emotional reflection, relationships, personal growth, nervous system awareness, and intuitive journaling.",
};

export default function ServicesPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="section-shell pt-16 sm:pt-20">
        <div className="container-shell">
          <SectionHeading
            as="h1"
            eyebrow="Services"
            title="Sessions that honor your pace and inner truth"
            description="Explore supportive one-on-one spaces for emotional clarity, relational insight, self-awareness, and grounded personal growth."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell pt-0">
        <div className="container-shell">
          <div className="rounded-[2rem] border border-[rgba(122,110,142,0.12)] bg-[rgba(184,204,196,0.24)] p-8 shadow-sm sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <div className="max-w-3xl">
              <p className="eyebrow">Book a Session</p>
              <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
                If one of these spaces resonates, let’s begin with a gentle
                conversation.
              </h2>
              <p className="mt-5 text-base leading-8 text-[rgba(46,46,46,0.74)]">
                Sessions are booked personally so the experience can feel
                thoughtful, spacious, and aligned from the start.
              </p>
            </div>
            <div className="mt-8 lg:mt-0">
              <Link href="/contact" className="primary-button">
                Book a Session
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
