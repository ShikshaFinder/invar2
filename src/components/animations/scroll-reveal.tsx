"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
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
  const shouldReduceMotion = useReducedMotion();

  const variants = directionVariants[direction];
  const finalVariants = shouldReduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 } }
    : variants;

  return (
    <motion.div
      ref={ref}
      initial={finalVariants.initial}
      animate={isInView ? finalVariants.animate : finalVariants.initial}
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: "easeInOut",
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

