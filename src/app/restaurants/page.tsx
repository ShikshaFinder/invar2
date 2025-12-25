"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/sections/section";
import { SectionHeader } from "@/components/sections/section-header";
import { CTABand } from "@/components/sections/cta-band";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { RestaurantOnboardingForm } from "@/components/forms/restaurant-onboarding-form";
import { motion } from "framer-motion";
import {
  UtensilsCrossed,
  Heart,
  Leaf,
  Calendar,
  Award,
  Users,
  CheckCircle2,
} from "lucide-react";

export default function RestaurantsPage() {
  return (
    <>
      {/* Hero Section */}
      <Section variant="accent" className="pt-8 md:pt-12">
        <div className="relative z-10 w-full">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto text-center space-y-6 px-4 sm:px-6 lg:px-8 py-20 md:py-32">
              <motion.h1
                className="text-4xl md:text-5xl lg:text-6xl font-bold"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                Turn Your Surplus Food into{" "}
                <motion.span
                  className="text-[var(--bhamasha-accent-dark)]"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  Meaningful Impact
                </motion.span>
              </motion.h1>
              <motion.p
                className="text-xl md:text-2xl text-muted-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Whether you run a restaurant, dairy, bakery, sweet shop, hotel, or wedding catering service—you know the challenge of managing surplus food. Let's turn that challenge into opportunity. Reduce waste, save on disposal costs, improve your brand reputation, and get recognized as a Waste-Free Partner. Simple pickup scheduling that works around your operations.
              </motion.p>
              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <Button
                    asChild
                    size="lg"
                    className="bg-[var(--bhamasha-accent-vibrant)] hover:bg-[var(--bhamasha-accent-deep)] text-white shadow-lg"
                  >
                    <Link href="/signup?role=RESTAURANT&next=/dashboard/restaurant/setup">
                      Join Our Network
                    </Link>
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-[var(--bhamasha-accent-vibrant)] text-[var(--bhamasha-accent-vibrant)] hover:bg-[var(--bhamasha-accent-soft)] hover:border-[var(--bhamasha-accent-vibrant)] font-semibold"
                  >
                    <Link href="/#how-it-works">How It Works</Link>
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </Section>

      {/* Benefits Section */}
      <Section variant="default" id="benefits">
        <ScrollReveal>
          <SectionHeader
            title="Benefits for Food Partners"
            description="Why restaurants, dairies, bakeries, sweet shops, hotels & wedding caterers partner with us"
          />
        </ScrollReveal>
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            {
              icon: Leaf,
              title: "Reduce Waste & Save Costs",
              description:
                "Minimize your food waste and reduce disposal costs. Instead of paying for waste management, your surplus food creates positive impact while saving you money.",
            },
            {
              icon: Award,
              title: "Waste-Free Partner Recognition",
              description:
                "Get recognized as a Waste-Free Partner. We highlight your business in our communications, reports, and social media—boosting your brand reputation as a socially responsible establishment.",
            },
            {
              icon: Heart,
              title: "Make a Real Impact",
              description:
                "Your surplus food feeds orphanages, supports animal shelters, and creates compost—making a tangible difference in your community. See the faces and stories of those you're helping.",
            },
            {
              icon: Calendar,
              title: "Simple Pickup Scheduling",
              description:
                "We work around your schedule, not the other way around. Set up regular pickups that fit your operations, or call us when you have surplus food. No disruption to your daily workflow.",
            },
            {
              icon: Users,
              title: "Community Connection",
              description:
                "Build stronger connections with your local community by supporting orphanages, animal shelters, and environmental initiatives.",
            },
            {
              icon: CheckCircle2,
              title: "Simple Process",
              description:
                "Easy onboarding, minimal disruption to your operations, and dedicated support from our team throughout your partnership.",
            },
          ].map((benefit) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <Card className="hover:shadow-lg transition-shadow h-full border-l-4 border-[var(--bhamasha-green)]">
                  <CardHeader>
                    <motion.div
                      whileHover={{ rotate: 5 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      <Icon className="h-8 w-8 text-[var(--bhamasha-green)] mb-2" />
                    </motion.div>
                    <CardTitle>{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {benefit.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </StaggerContainer>
      </Section>

      {/* Process Section */}
      <Section variant="muted" id="process">
        <ScrollReveal>
          <SectionHeader
            title="How It Works for Food Partners"
            description="A simple signup process from registration to impact"
          />
        </ScrollReveal>
        <StaggerContainer className="max-w-4xl mx-auto space-y-8">
          {[
            {
              step: "1",
              title: "Sign Up",
              description:
                "Sign up and share your business type, location, and surplus food availability. We'll customize a collection schedule that works for you.",
            },
            {
              step: "2",
              title: "Regular Collections",
              description:
                "Our team collects surplus food on a schedule that fits your operations. We handle all logistics, including transportation and classification.",
            },
            {
              step: "3",
              title: "Impact Distribution",
              description:
                "Food is carefully classified and distributed: safe food to orphanages, animal-safe food to shelters, and compostable items to composting facilities.",
            },
            {
              step: "4",
              title: "Impact Updates",
              description:
                "Receive regular updates on how your surplus food is making a difference, including stories and metrics from the communities you're supporting.",
            },
          ].map((item) => (
            <motion.div
              key={item.step}
              className="flex gap-6 items-start bg-card p-6 rounded-lg border border-border border-l-4 border-[var(--bhamasha-green)]"
              whileHover={{ scale: 1.01, x: 3 }}
              transition={{ type: "spring", stiffness: 300, damping: 80, duration: 0.4 }}
            >
              <motion.div
                className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--bhamasha-green)] text-white flex items-center justify-center font-bold text-xl"
                whileHover={{ rotate: 5 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                {item.step}
              </motion.div>
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-semibold mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>
      </Section>

      <Section variant="default" id="restaurant-form">
        <ScrollReveal>
          <SectionHeader
            title="Share Your Details"
            description="Fill out the onboarding form so we can tailor pickup schedules and impact reporting to your business."
          />
        </ScrollReveal>
        <div className="max-w-4xl mx-auto">
          <RestaurantOnboardingForm />
        </div>
      </Section>

      {/* Business Types Section */}
      <Section variant="default" id="business-types">
        <ScrollReveal>
          <SectionHeader
            title="We Work With All Food Partners"
            description="Restaurants, dairies, bakeries, sweet shops, hotels, wedding caterers & more"
          />
        </ScrollReveal>
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {[
            { name: "Restaurants", icon: "🍽️" },
            { name: "Dairies", icon: "🥛" },
            { name: "Bakeries", icon: "🍞" },
            { name: "Sweet Shops", icon: "🍬" },
            { name: "Hotels", icon: "🏨" },
            { name: "Wedding Caterers", icon: "💒" },
            { name: "Caterers", icon: "🍱" },
            { name: "Tiffin Services", icon: "🥗" },
          ].map((type) => (
            <motion.div
              key={type.name}
              whileHover={{ scale: 1.02, y: -2 }}
              transition={{ type: "spring", stiffness: 300, damping: 80, duration: 0.4 }}
            >
              <Card className="text-center hover:shadow-lg transition-shadow h-full border-t-4 border-[var(--bhamasha-accent-vibrant)]">
                <CardHeader>
                  <motion.div
                    className="text-5xl mb-4"
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    {type.icon}
                  </motion.div>
                  <CardTitle>{type.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    We collect surplus food from {type.name.toLowerCase()} of all sizes.
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </StaggerContainer>
      </Section>
      {/* Sign In Section */}
      <Section variant="default" id="restaurant-signin">
        <ScrollReveal>
          <SectionHeader
            title="Restaurant Partner Sign In"
            description="Already a food partner? Sign in to manage your pickups, update your business information, and track your impact."
          />
        </ScrollReveal>

        <div className="flex justify-center mt-8">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <Button
              asChild
              size="lg"
              className="bg-[var(--bhamasha-accent-vibrant)] hover:bg-[var(--bhamasha-accent-deep)] text-white px-8 py-6 rounded-xl shadow-lg"
            >
              <Link href="/signin?next=/dashboard/restaurant">
                Sign In
              </Link>
            </Button>
          </motion.div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section variant="default">
        <ScrollReveal>
          <CTABand
            title="Ready to Join Our Network?"
            description="Start making a difference today. Your surplus food can transform lives."
            primaryAction={{
              label: "Start Food Partner Signup",
              href: "/signup?role=RESTAURANT&next=/dashboard/restaurant/setup",
            }}
            secondaryAction={{
              label: "Learn More",
              href: "/about",
            }}
            variant="gradient-accent"
          />
        </ScrollReveal>
      </Section>
    </>
  );
}

