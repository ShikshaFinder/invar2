/**
 * Storytelling Slider Component - Phase 1 Placeholder
 * 
 * This component provides the structure for a vertical storytelling slider
 * that will be fully implemented in Phase 2 with animations.
 * 
 * Phase 2 TODO:
 * - Add vertical scroll/slide animations
 * - Implement smooth transitions between stories
 * - Add interactive elements (hover effects, click handlers)
 * - Integrate with existing animation components from devComponents if appropriate
 * - Add parallax or scroll-triggered animations
 */

import { Section } from "./section";
import { SectionHeader } from "./section-header";

interface Story {
  id: string;
  title: string;
  description: string;
  image?: string; // Placeholder for future image integration
}

const placeholderStories: Story[] = [
  {
    id: "1",
    title: "From Restaurant to Orphanage",
    description:
      "Every day, we collect surplus food from partner restaurants and deliver it to orphanages, ensuring children receive nutritious meals.",
  },
  {
    id: "2",
    title: "Feeding Street Animals",
    description:
      "Secondary-grade food that's safe for animals goes to street dogs, cattle, and gaushalas, reducing waste while caring for our furry friends.",
  },
  {
    id: "3",
    title: "Composting for the Future",
    description:
      "Food that can't be consumed is transformed into nutrient-rich compost, completing the cycle from waste to growth.",
  },
  {
    id: "4",
    title: "CSR Impact Stories",
    description:
      "Companies partner with us to fulfill their CSR obligations, with transparent reporting and measurable impact on communities.",
  },
];

export function StorytellingSlider() {
  return (
    <Section id="stories" variant="muted">
      <SectionHeader
        title="Our Impact Stories"
        description="See how we're turning surplus food into life, one story at a time"
        tagline="Impact"
      />

      {/* Placeholder Container for Vertical Slider */}
      <div className="relative w-full max-w-4xl mx-auto">
        {/* 
          Phase 2: This container will be enhanced with:
          - Vertical scroll/slide functionality
          - Smooth transitions
          - Interactive navigation
          - Animation wrappers from devComponents
        */}
        <div className="space-y-8 md:space-y-12">
          {placeholderStories.map((story, index) => (
            <div
              key={story.id}
              className="bg-card rounded-2xl p-8 md:p-12 shadow-lg border border-border"
              data-story-index={index}
            >
              <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center">
                {/* Placeholder for story image */}
                <div className="w-full md:w-1/3 h-48 md:h-64 bg-muted rounded-lg flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">
                    Story Image {index + 1}
                  </span>
                </div>

                <div className="flex-1 space-y-4">
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                    {story.title}
                  </h3>
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                    {story.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 
          Phase 2: Add navigation indicators/controls here
          - Previous/Next buttons
          - Progress indicator
          - Scroll position tracker
        */}
      </div>
    </Section>
  );
}

