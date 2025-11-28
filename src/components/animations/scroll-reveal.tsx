"use client";

import { motion, useInView } from "framer-motion";
import { useRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "fade";
  threshold?: number;
  once?: boolean;
}

const directionVariants = {
  up: { initial: { y: 10, opacity: 0 }, animate: { y: 0, opacity: 1 } },
  down: { initial: { y: -10, opacity: 0 }, animate: { y: 0, opacity: 1 } },
  left: { initial: { x: 10, opacity: 0 }, animate: { x: 0, opacity: 1 } },
  right: { initial: { x: -10, opacity: 0 }, animate: { x: 0, opacity: 1 } },
  fade: { initial: { opacity: 0 }, animate: { opacity: 1 } },
};

export function ScrollReveal({
  children,
  className,
  delay = 0,
  duration = 0.8,
  direction = "up",
  threshold = 0.1,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: threshold, once });

  const variants = directionVariants[direction];

  return (
    <motion.div
      ref={ref}
      initial={variants.initial}
      animate={isInView ? variants.animate : variants.initial}
      transition={{
        duration,
        delay,
        ease: "easeInOut",
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

