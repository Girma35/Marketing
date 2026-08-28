import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const CAL_LINK = "https://cal.com/girma";

export function BookCall({
  size = "lg",
  variant = "signal",
  label = "Book a Free Automation Call",
  className,
}: {
  size?: "default" | "lg" | "xl" | "sm";
  variant?: "signal" | "ink" | "inkOutline";
  label?: string;
  className?: string;
}) {
  return (
    <Button asChild size={size} variant={variant} className={className}>
      <a href={CAL_LINK} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    </Button>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  invert = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  invert?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p className={cn("eyebrow", invert && "text-signal")}>{eyebrow}</p>
      ) : null}
      <h2
        className={cn(
          "mt-3 text-3xl leading-tight font-semibold text-balance sm:text-4xl",
          invert && "text-background",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg",
            invert && "text-background/70",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function Section({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("section-y", className)}>
      <div className="container-x">{children}</div>
    </section>
  );
}
