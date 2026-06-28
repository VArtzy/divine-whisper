import { SocialLinks } from "@/components/social-links";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[rgba(122,110,142,0.12)] bg-[var(--color-charcoal)] text-[var(--color-cream)]">
      <div className="container-shell py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-start">
          <div>
            <p className="text-3xl leading-none text-[var(--color-cream)]">
              Divine Whisper
            </p>
            <p className="mt-4 max-w-xl text-base leading-8 text-[rgba(245,243,240,0.75)]">
              A soft place for reflection, awareness, and inner alignment.
            </p>
          </div>

          <div className="space-y-4 md:justify-self-end">
            <p
              className="text-xs font-semibold uppercase tracking-[0.34em]"
              style={{ color: "rgba(245,243,240,0.62)" }}
            >
              Connect
            </p>
            <SocialLinks variant="dark" direction="column" />
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-[rgba(245,243,240,0.68)]">
          © {new Date().getFullYear()} Divine Whisper. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
