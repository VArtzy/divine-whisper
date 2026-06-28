import type { IconName, SocialIconName } from "@/lib/site-data";

type BaseIconProps = {
  className?: string;
};

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  strokeWidth: 1.7,
};

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: BaseIconProps & { name: IconName }) {
  switch (name) {
    case "reflection":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" {...strokeProps} />
          <path d="M12 2.75v2.5M12 18.75v2.5M21.25 12h-2.5M5.25 12h-2.5M18.54 5.46l-1.77 1.77M7.23 16.77l-1.77 1.77M18.54 18.54l-1.77-1.77M7.23 7.23L5.46 5.46" {...strokeProps} />
        </svg>
      );
    case "connection":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="7.5" cy="12" r="3.25" {...strokeProps} />
          <circle cx="16.5" cy="12" r="3.25" {...strokeProps} />
          <path d="M10.75 10.75h2.5c1.1 0 2 .9 2 2" {...strokeProps} />
          <path d="M13.25 13.25h-2.5c-1.1 0-2-.9-2-2" {...strokeProps} />
        </svg>
      );
    case "growth":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 20.5V11.5" {...strokeProps} />
          <path d="M12 12.5c0-3.87 2.63-6.75 6.5-7.5 0 3.87-2.63 6.75-6.5 7.5Z" {...strokeProps} />
          <path d="M12 15.25c0-3.1-2.1-5.4-5.25-6 0 3.1 2.1 5.4 5.25 6Z" {...strokeProps} />
        </svg>
      );
    case "nervous-system":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 4.25c3.93 0 7.13 3.14 7.25 7.05C19.13 15.21 15.93 18.35 12 18.35S4.87 15.21 4.75 11.3C4.87 7.39 8.07 4.25 12 4.25Z" {...strokeProps} />
          <path d="M12 8.25c1.79 0 3.25 1.46 3.25 3.25S13.79 14.75 12 14.75 8.75 13.29 8.75 11.5 10.21 8.25 12 8.25Z" {...strokeProps} />
          <path d="M3.5 11.5H2.75M21.25 11.5h-.75M12 2.75v.75M12 20.5v.75" {...strokeProps} />
        </svg>
      );
    case "journal":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M6.5 5.25h8.25A3.25 3.25 0 0 1 18 8.5v10.25H9.5A3 3 0 0 0 6.5 21.75Z" {...strokeProps} />
          <path d="M6.5 5.25h-.25A2.25 2.25 0 0 0 4 7.5v12.25h2.5" {...strokeProps} />
          <path d="M9.75 9h4.5M9.75 12h4.5" {...strokeProps} />
        </svg>
      );
    default:
      return null;
  }
}

export function SocialIcon({
  name,
  className = "h-4 w-4",
}: BaseIconProps & { name: SocialIconName }) {
  switch (name) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="4" {...strokeProps} />
          <circle cx="12" cy="12" r="3.25" {...strokeProps} />
          <path d="M16.75 7.75h.01" {...strokeProps} />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M20 11.45c0 4.18-3.35 7.55-7.48 7.55-.85 0-1.67-.14-2.43-.42L4 20l1.12-4.05a7.51 7.51 0 0 1-.6-2.97c0-4.17 3.35-7.55 7.48-7.55S20 7.28 20 11.45Z"
            {...strokeProps}
          />
          <path
            d="M14.85 13.75c-.22-.12-.8-.4-.93-.44-.12-.05-.22-.07-.31.07-.09.13-.36.44-.45.53-.08.09-.16.1-.3.03-.14-.08-.58-.21-1.1-.67-.41-.37-.69-.81-.77-.95-.08-.14 0-.22.06-.29.07-.07.14-.16.22-.24.07-.09.1-.15.15-.25.05-.1.02-.19-.01-.27-.04-.07-.31-.75-.43-1.03-.12-.29-.23-.25-.31-.26h-.26c-.09 0-.23.03-.35.16-.12.13-.46.45-.46 1.11s.48 1.3.55 1.39c.07.09.94 1.52 2.3 2.13 1.36.61 1.36.41 1.61.39.25-.02.8-.33.91-.64.11-.31.11-.57.08-.63-.04-.05-.13-.1-.27-.17Z"
            {...strokeProps}
          />
        </svg>
      );
    default:
      return null;
  }
}
