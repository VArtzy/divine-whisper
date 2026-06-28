import type { ElementType } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: ElementType;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Heading = "h2",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <header className={`max-w-3xl ${alignment}`}>
      {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
      <Heading className="text-4xl leading-tight sm:text-5xl">{title}</Heading>
      {description ? (
        <p className="mt-5 text-base leading-8 text-[rgba(46,46,46,0.72)] sm:text-lg">
          {description}
        </p>
      ) : null}
    </header>
  );
}
