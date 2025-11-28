import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "primary" | "accent" | "muted" | "purple" | "blue" | "green";
  id?: string;
}

const variantStyles = {
  default: "bg-white",
  primary: "bg-[var(--bhamasha-primary-soft)]",
  accent: "bg-[var(--bhamasha-accent-soft)]",
  muted: "bg-muted/30",
  purple: "bg-[var(--bhamasha-purple-soft)]",
  blue: "bg-[var(--bhamasha-blue-soft)]",
  green: "bg-[var(--bhamasha-green-soft)]",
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

