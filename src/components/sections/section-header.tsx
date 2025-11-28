import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionHeaderProps {
  title: string;
  description?: string | ReactNode;
  className?: string;
  align?: "left" | "center" | "right";
  tagline?: string;
}

export function SectionHeader({
  title,
  description,
  className,
  align = "center",
  tagline,
}: SectionHeaderProps) {
  const alignStyles = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-4 mb-12 md:mb-16",
        alignStyles[align],
        className
      )}
    >
      {tagline && (
        <p className="text-sm font-medium text-[var(--bhamasha-accent)] uppercase tracking-wider">
          {tagline}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
        {title}
      </h2>
      {description && (
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mt-2">
          {description}
        </p>
      )}
    </div>
  );
}

