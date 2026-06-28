import { SocialIcon } from "@/components/icons";
import { socialLinks } from "@/lib/site-data";

type SocialLinksProps = {
  variant?: "light" | "dark";
  direction?: "row" | "column";
};

export function SocialLinks({
  variant = "light",
  direction = "row",
}: SocialLinksProps) {
  const wrapperClass = direction === "column" ? "flex-col items-start" : "flex-wrap items-center";
  const linkClass =
    variant === "dark"
      ? "border-white/12 bg-white/5 text-[var(--color-cream)] hover:bg-white/10"
      : "border-[rgba(122,110,142,0.14)] bg-white/70 text-[var(--color-charcoal)] hover:border-[rgba(122,110,142,0.28)] hover:text-[var(--color-deep-plum)]";

  return (
    <div className={`flex gap-3 ${wrapperClass}`}>
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${linkClass}`}
        >
          <SocialIcon name={link.icon} className="h-4 w-4" />
          <span>{link.label}</span>
        </a>
      ))}
    </div>
  );
}
