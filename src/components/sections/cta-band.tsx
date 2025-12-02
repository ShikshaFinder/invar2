import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ReactNode } from "react";

interface CTABandProps {
  title: string;
  description?: string;
  primaryAction?: {
    label: string;
    href: string;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };
  className?: string;
  variant?: "default" | "primary" | "accent" | "purple" | "blue" | "green" | "gradient-primary" | "gradient-accent";
}

const variantStyles = {
  default: "bg-muted/50",
  primary: "bg-[var(--bhamasha-primary-vibrant)] text-white",
  accent: "bg-[var(--bhamasha-accent-vibrant)] text-white",
  purple: "bg-[var(--bhamasha-purple)] text-white",
  blue: "bg-[var(--bhamasha-blue)] text-white",
  green: "bg-[var(--bhamasha-green)] text-white",
  "gradient-primary": "bg-gradient-to-br from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] text-white",
  "gradient-accent": "bg-gradient-to-br from-[var(--bhamasha-accent-vibrant)] to-[var(--bhamasha-purple)] text-white",
};

export function CTABand({
  title,
  description,
  primaryAction,
  secondaryAction,
  className,
  variant = "default",
}: CTABandProps) {
  const isDark = variant !== "default";
  const textColor = isDark ? "text-white" : "text-foreground";
  const descColor = isDark ? "text-white/90" : "text-muted-foreground";
  const hasGradient = variant === "gradient-primary" || variant === "gradient-accent";

  return (
    <div
      className={cn(
        "rounded-2xl p-8 md:p-12 lg:p-16",
        variantStyles[variant],
        className
      )}
    >
      <div className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto">
        <h3 className={cn("text-2xl md:text-3xl lg:text-4xl font-bold", textColor)}>
          {title}
        </h3>
        {description && (
          <p className={cn("text-lg md:text-xl", descColor)}>
            {description}
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          {primaryAction && (
            <Button
              asChild
              size="lg"
              variant={hasGradient ? "default" : isDark ? "secondary" : "default"}
              className={cn(
                "min-w-[200px]",
                hasGradient && "bg-white text-[var(--bhamasha-primary-vibrant)] hover:bg-white/90 shadow-xl hover:shadow-2xl font-semibold"
              )}
            >
              <Link href={primaryAction.href}>{primaryAction.label}</Link>
            </Button>
          )}
          {secondaryAction && (
            <Button
              asChild
              size="lg"
              variant="outline"
              className={cn(
                "min-w-[200px] font-semibold",
                hasGradient 
                  ? "border-2 border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/50 backdrop-blur-sm"
                  : isDark 
                  ? "border-white/20 text-white hover:bg-white/10"
                  : "border-[var(--bhamasha-primary-vibrant)] text-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-soft)] hover:border-[var(--bhamasha-primary-vibrant)]"
              )}
            >
              <Link href={secondaryAction.href}>{secondaryAction.label}</Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

