import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "primary" | "accent" | "muted";
  id?: string;
}

const variantStyles = {
  default: "bg-background",
  primary: "bg-[var(--bhamasha-primary-soft)]",
  accent: "bg-[var(--bhamasha-accent-soft)]",
  muted: "bg-muted/30",
};

export function Section({
  children,
  className,
  variant = "default",
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 md:py-24 lg:py-32",
        variantStyles[variant],
        className
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

