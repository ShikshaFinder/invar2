"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, animate, AnimatePresence } from "framer-motion";
import { Section } from "./section";
import { SectionHeader } from "./section-header";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Story {
  id: string;
  title: string;
  description: string;
  image: string;
}

const stories: Story[] = [
  {
    id: "1",
    title: "From Restaurant to Orphanage",
    description:
      "Every day, we collect surplus food from partner restaurants and deliver it to orphanages, ensuring children receive nutritious meals.",
    image: "/images/story-1.jpg",
  },
  {
    id: "2",
    title: "Feeding Street Animals",
    description:
      "Secondary-grade food that's safe for animals goes to street dogs, cattle, and gaushalas, reducing waste while caring for our furry friends.",
    image: "/images/feeding-animals.png",
  },
  {
    id: "3",
    title: "Composting for the Future",
    description:
      "Food that can't be consumed is transformed into nutrient-rich compost, completing the cycle from waste to growth.",
    image: "/images/phases.jpg",
  },
  {
    id: "4",
    title: "CSR Impact Stories",
    description:
      "Companies partner with us to fulfill their CSR obligations, with transparent reporting and measurable impact on communities.",
    image: "/images/csr-review.png",
  },
];

export function StorytellingSlider() {
  const [index, setIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  useEffect(() => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth || 1;
      const targetX = -index * containerWidth;

      animate(x, targetX, {
        duration: 0.5,
        ease: "easeInOut",
      });
    }
  }, [index, x]);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % stories.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, stories.length]);

  const goToSlide = (newIndex: number) => {
    setIndex(newIndex);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <Section id="stories" variant="muted">
      <SectionHeader
        title="Our Impact Stories"
        description="See how we're turning surplus food into life, one story at a time"
        tagline="Impact"
      />

      <div className="relative w-full max-w-5xl mx-auto">
        <div
          className="relative overflow-hidden rounded-2xl"
          ref={containerRef}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <motion.div className="flex" style={{ x }}>
            {stories.map((story) => (
              <div
                key={story.id}
                className="shrink-0 w-full min-h-[500px] md:min-h-[600px]"
              >
                <div className="bg-card rounded-2xl p-8 md:p-12 shadow-lg border border-border h-full">
                  <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center h-full">
                    <motion.div
                      className="w-full md:w-1/2 h-64 md:h-96 relative rounded-lg overflow-hidden"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    >
                      <Image
                        src={story.image}
                        alt={story.title}
                        fill
                        className="object-cover"
                      />
                    </motion.div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={story.id}
                        className="flex-1 space-y-4"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                      >
                        <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                          {story.title}
                        </h3>
                        <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                          {story.description}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Navigation Buttons */}
          <motion.button
            disabled={index === 0}
            onClick={() => goToSlide(Math.max(0, index - 1))}
            className={`absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all z-10 ${
              index === 0
                ? "opacity-40 cursor-not-allowed bg-white/50"
                : "bg-white hover:opacity-100 opacity-80"
            }`}
            whileHover={index > 0 ? { scale: 1.05 } : {}}
            whileTap={index > 0 ? { scale: 0.95 } : {}}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </motion.button>

          <motion.button
            disabled={index === stories.length - 1}
            onClick={() => goToSlide(Math.min(stories.length - 1, index + 1))}
            className={`absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all z-10 ${
              index === stories.length - 1
                ? "opacity-40 cursor-not-allowed bg-white/50"
                : "bg-white hover:opacity-100 opacity-80"
            }`}
            whileHover={index < stories.length - 1 ? { scale: 1.05 } : {}}
            whileTap={index < stories.length - 1 ? { scale: 0.95 } : {}}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <ChevronRight className="w-6 h-6 text-foreground" />
          </motion.button>

          {/* Progress Indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 p-2 bg-white/80 backdrop-blur-sm rounded-xl border border-white/30">
            {stories.map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index
                    ? "w-8 bg-[var(--bhamasha-primary-vibrant)]"
                    : "w-2 bg-muted-foreground/50 hover:bg-[var(--bhamasha-primary-light)]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
