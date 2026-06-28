import type { Metadata } from "next";

import { SectionHeading } from "@/components/section-heading";
import { SocialLinks } from "@/components/social-links";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to Divine Whisper to book a session, ask a question, or connect through Instagram and WhatsApp.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="section-shell pt-16 sm:pt-20">
        <div className="container-shell">
          <SectionHeading
            as="h1"
            eyebrow="Contact"
            title="Reach out when you’re ready"
            description="Share a little about what you’re seeking, and Divine Whisper will respond with the next gentle step."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <section className="card-surface p-8 sm:p-10" aria-labelledby="contact-form-title">
              <h2 id="contact-form-title" className="text-4xl leading-tight">
                Send a message
              </h2>
              <form className="mt-8 space-y-6">
                <div>
                  <label htmlFor="name" className="field-label">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="field-label">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    placeholder="Tell me a little about what you’re looking for."
                    className="field-input min-h-40"
                  />
                </div>

                <button type="submit" className="primary-button w-full sm:w-auto">
                  Send Inquiry
                </button>
              </form>
            </section>

            <aside className="space-y-6">
              <section className="card-surface p-8 sm:p-10">
                <h2 className="text-4xl leading-tight">Socials</h2>
                <p className="mt-4 text-base leading-8 text-[rgba(46,46,46,0.74)]">
                  Prefer a direct message? You can also connect through Instagram
                  or WhatsApp.
                </p>
                <div className="mt-6">
                  <SocialLinks direction="column" />
                </div>
              </section>

              <section className="rounded-[2rem] border border-[rgba(122,110,142,0.12)] bg-[rgba(197,191,232,0.2)] p-8 shadow-sm sm:p-10">
                <p className="eyebrow">Booking Note</p>
                <h2 className="mt-4 text-4xl leading-tight">
                  Sessions are booked personally after a short conversation.
                </h2>
                <p className="mt-5 text-base leading-8 text-[rgba(46,46,46,0.74)]">
                  Once you reach out, you’ll receive the next steps, availability,
                  and a gentle invitation to choose what feels aligned.
                </p>
              </section>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
