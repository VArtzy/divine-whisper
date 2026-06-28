import { ServiceIcon } from "@/components/icons";
import type { IconName } from "@/lib/site-data";

type ServiceCardProps = {
  title: string;
  description: string;
  icon: IconName;
  compact?: boolean;
};

export function ServiceCard({
  title,
  description,
  icon,
  compact = false,
}: ServiceCardProps) {
  return (
    <article className={`card-surface h-full ${compact ? "p-6" : "p-8"}`}>
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(197,191,232,0.34)] text-[var(--color-deep-plum)]">
        <ServiceIcon name={icon} className="h-5 w-5" />
      </div>
      <h3 className={`mt-6 ${compact ? "text-3xl" : "text-[2rem]"} leading-tight`}>
        {title}
      </h3>
      <p className="mt-4 text-base leading-8 text-[rgba(46,46,46,0.74)]">
        {description}
      </p>
    </article>
  );
}
