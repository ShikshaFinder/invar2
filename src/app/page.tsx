"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/sections/section";
import { SectionHeader } from "@/components/sections/section-header";
import { CTABand } from "@/components/sections/cta-band";
import { StorytellingSlider } from "@/components/sections/storytelling-slider";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { Counter } from "@/components/animations/counter";
import { TestimonialsSection } from "@/components/devComponents/testimonials-with-marquee";
import { motion } from "framer-motion";
import { ArrowRight, Users, Building2, Heart, TrendingUp, Package, Search, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImpactStatsData {
  mealsDonated: number;
  animalsFed: number;
  partnerRestaurants: number;
  csrPartners: number;
}

function ImpactStats() {
  const [stats, setStats] = useState<ImpactStatsData>({
    mealsDonated: 0,
    animalsFed: 0,
    partnerRestaurants: 0,
    csrPartners: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("/api/public/stats");
        if (response.ok) {
          const data = await response.json();
          setStats(data);
        }
      } catch (error) {
        console.error("Failed to fetch impact stats:", error);
        // Keep default values on error
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const impactData = [
    { number: stats.mealsDonated, suffix: "+", label: "Meals Donated" },
    { number: stats.animalsFed, suffix: "+", label: "Animals Fed" },
    { number: stats.partnerRestaurants, suffix: "+", label: "Partner Restaurants" },
    { number: stats.csrPartners, suffix: "+", label: "CSR Partners" },
  ];

  return (
    <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
      {impactData.map((stat) => (
        <motion.div
          key={stat.label}
          whileHover={{ scale: 1.05, y: -5 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <Card className="text-center h-full">
            <CardHeader>
              <CardTitle className="text-3xl md:text-4xl font-bold text-[var(--bhamasha-primary)]">
                {loading ? (
                  <span className="block h-10 w-24 mx-auto bg-muted animate-pulse rounded" />
                ) : (
                  <Counter
                    value={stat.number}
                    suffix={stat.suffix}
                    className="block"
                  />
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base font-medium">
                {stat.label}
              </CardDescription>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </StaggerContainer>
  );
}


export default function Home() {
  return (
    <>
      <Section variant="default" className="pt-0 pb-0 relative overflow-hidden min-h-[650px] md:min-h-[750px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-image.jpg"
            alt="Bhamasha Trust - Converting Surplus Food into Life"
            fill
            className="object-cover"
            priority
            quality={90}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/50 to-black/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <motion.div
              className="space-y-6 text-center md:text-right"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {/* Tagline */}
              <motion.p
                className="text-sm md:text-base font-semibold uppercase tracking-wider text-white drop-shadow-lg md:ml-auto md:max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              >
                Turning Surplus Food into Life
              </motion.p>

              {/* Main Heading */}
              <motion.h1
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] text-white drop-shadow-2xl md:ml-auto md:max-w-3xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              >
                Bhamasha Trust
              </motion.h1>

              {/* Description */}
              <motion.p
                className="text-sm md:text-base lg:text-lg text-white drop-shadow-lg max-w-2xl mx-auto md:ml-auto md:mr-0 leading-relaxed font-light"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              >
                We rescue surplus food from restaurants, dairies, bakeries, and hotels. We donate safe food to humans, feed animals, create compost, and help companies fulfill CSR obligations with transparent reporting.
              </motion.p>


              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center md:justify-end pt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                >
                  <Button
                    asChild
                    size="lg"
                    className="bg-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-deep)] text-white shadow-xl hover:shadow-2xl transition-all duration-300 text-base md:text-lg font-semibold px-8 md:px-10 py-5 md:py-6 rounded-lg"
                  >
                    <Link href="/csr">Partner in CSR</Link>
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                >
                  <Button
                    asChild
                    size="lg"
                    className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white hover:bg-white/20 hover:border-white/50 transition-all duration-300 text-base md:text-lg font-semibold px-8 md:px-10 py-5 md:py-6 rounded-lg shadow-xl hover:shadow-2xl"
                  >
                    <Link href="/restaurants#restaurant-form">For Food Partners</Link>
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* How It Works */}
      <Section variant="primary" id="how-it-works">
        <ScrollReveal>
          <SectionHeader
            title="How It Works"
            description="A simple three-step process to transform food waste into meaningful impact"
            tagline="Process"
          />
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 relative z-10 py-6 max-w-7xl mx-auto">
          {[
            {
              step: "1",
              title: "Collect",
              description:
                "We collect surplus food from partner restaurants, dairies, bakeries, and hotels on a regular schedule.",
              icon: Package,
            },
            {
              step: "2",
              title: "Classify",
              description:
                "Food is carefully classified: safe for humans, safe for animals, or suitable for composting.",
              icon: Search,
            },
            {
              step: "3",
              title: "Impact",
              description:
                "Food reaches orphanages, animal shelters, or becomes compost—all with transparent reporting.",
              icon: Leaf,
            },
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.step}
                className={cn(
                  "flex flex-col border-r py-6 relative group/feature",
                  index === 0 && "border-l",
                  index < 3 && "md:border-b"
                )}
              >
                {index < 3 && (
                  <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-[var(--bhamasha-primary-soft)] to-transparent pointer-events-none" />
                )}
                <div className="mb-4 relative z-10 px-6 text-[var(--bhamasha-primary-vibrant)]">
                  <Icon className="h-8 w-8" />
                </div>
                <div className="text-lg font-bold mb-2 relative z-10 px-6">
                  <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 group-hover/feature:bg-[var(--bhamasha-primary-vibrant)] transition-all duration-200 origin-center" />
                  <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-foreground">
                    {feature.title}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground max-w-xs relative z-10 px-6">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Storytelling Section with Images */}
      <Section variant="default" className="py-12 md:py-16">
        <ScrollReveal>
          <SectionHeader
            title="Our Impact Stories"
            description="See how we're turning surplus food into life, one story at a time"
            tagline="Impact"
          />
        </ScrollReveal>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <ScrollReveal>
              <motion.div
                className="relative h-64 md:h-80 rounded-2xl overflow-hidden group"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <Image
                  src="/images/story-1.jpg"
                  alt="Surplus food being collected from a restaurant and delivered to an orphanage"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex items-end p-6">
                  <div>
                    <h3 className="text-white text-xl font-bold mb-2">From Restaurant to Orphanage</h3>
                    <p className="text-white/90 text-sm">Every day, we collect surplus food and deliver it to orphanages, ensuring children receive nutritious meals.</p>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <motion.div
                className="relative h-64 md:h-80 rounded-2xl overflow-hidden group"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <Image
                  src="/images/feeding-animals.png"
                  alt="Secondary-grade food being fed to street animals and cattle at animal shelters"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex items-end p-6">
                  <div>
                    <h3 className="text-white text-xl font-bold mb-2">Feeding Street Animals</h3>
                    <p className="text-white/90 text-sm">Secondary-grade food that's safe for animals goes to street dogs, cattle, and gaushalas.</p>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
          <StorytellingSlider />
        </div>
      </Section>

      {/* For CSR Partners */}
      <Section variant="default" id="csr-preview">
        <ScrollReveal>
          <SectionHeader
            title="For CSR Partners"
            description="Fulfill your CSR obligations with transparent impact reporting"
            align="left"
          />
        </ScrollReveal>
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <Card className="h-full group/card border-l-4 border-[var(--bhamasha-blue)]">
              <CardHeader>
                <motion.div
                  whileHover={{ rotate: 5 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-[var(--bhamasha-blue)]" />
                    CSR Compliance
                  </CardTitle>
                </motion.div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Meet Section 135 requirements with transparent reporting, impact
                  dashboards, and detailed documentation of your contributions.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <Card className="h-full group/card border-l-4 border-[var(--bhamasha-purple)]">
              <CardHeader>
                <motion.div
                  whileHover={{ rotate: 5 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-[var(--bhamasha-purple)]" />
                    Measurable Impact
                  </CardTitle>
                </motion.div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Track your impact in real-time: meals donated, animals fed,
                  compost created, and communities served.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>
        </StaggerContainer>
        <ScrollReveal delay={0.2} className="mt-6 text-center">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-[var(--bhamasha-primary-vibrant)] text-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-soft)] hover:border-[var(--bhamasha-primary-vibrant)] font-semibold"
            >
              <Link href="/csr">
                Learn More About CSR Partnership
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </ScrollReveal>
      </Section>

      {/* For Restaurants & Food Businesses */}
      <Section variant="accent" id="restaurants-preview">
        <ScrollReveal>
          <SectionHeader
            title="For Food Partners"
            description="Join our network and turn your surplus food into meaningful impact"
            align="left"
          />
        </ScrollReveal>
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <Card className="h-full group/card border-l-4 border-[var(--bhamasha-green)]">
              <CardHeader>
                <motion.div
                  whileHover={{ rotate: 5 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-[var(--bhamasha-green)]" />
                    Make a Difference
                  </CardTitle>
                </motion.div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Your surplus food can feed families, support animal welfare, and
                  create compost—all while reducing waste.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <Card className="h-full group/card border-l-4 border-[var(--bhamasha-accent-vibrant)]">
              <CardHeader>
                <motion.div
                  whileHover={{ rotate: 5 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-[var(--bhamasha-accent-vibrant)]" />
                    Easy Partnership
                  </CardTitle>
                </motion.div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Simple collection process, flexible scheduling, and recognition
                  for your contribution to social impact.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>
        </StaggerContainer>
        <ScrollReveal delay={0.2} className="mt-6 text-center">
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
              <Link href="/restaurants#restaurant-form">
                Register as Food Partner
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </ScrollReveal>
      </Section>

      {/* Impact Numbers */}
      <Section variant="default" id="impact">
        <ScrollReveal>
          <SectionHeader
            title="Our Impact"
            description="Numbers that tell our story"
            tagline="Impact"
          />
        </ScrollReveal>
        <ImpactStats />
      </Section>

      {/* Testimonials */}
      <Section variant="default" id="testimonials">
        <ScrollReveal>
          <TestimonialsSection
            title="What Our Partners Say"
            description="Hear from CSR teams and restaurants who are making a difference with us"
            testimonials={[
              {
                author: {
                  name: "Rajesh Kumar",
                  handle: "CSR Director, TechCorp",
                  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh",
                },
                text: "Bhamasha Trust has helped us fulfill our CSR obligations while creating real impact. Their transparent reporting makes it easy to showcase our contributions.",
              },
              {
                author: {
                  name: "Priya Sharma",
                  handle: "Owner, Green Bites Restaurant",
                  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
                },
                text: "Partnering with Bhamasha Trust has been seamless. We're proud to know our surplus food is feeding families and supporting animal welfare.",
              },
              {
                author: {
                  name: "Amit Patel",
                  handle: "CSR Manager, Global Industries",
                  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amit",
                },
                text: "The impact dashboards and regular updates help us track our CSR contributions effectively. Highly recommend for any company looking to make a difference.",
              },
              {
                author: {
                  name: "Sneha Reddy",
                  handle: "Manager, Sweet Dreams Bakery",
                  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha",
                },
                text: "Simple process, flexible scheduling, and knowing our food waste is creating positive impact. Bhamasha Trust makes it easy to do good.",
              },
              {
                author: {
                  name: "Vikram Singh",
                  handle: "CSR Head, Finance Corp",
                  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram",
                },
                text: "Excellent partnership with transparent reporting. Our CSR team appreciates the detailed documentation and measurable impact metrics.",
              },
            ]}
          />
        </ScrollReveal>
      </Section>

      {/* About Bhamasha Trust */}
      <Section variant="muted" id="about-preview">
        <ScrollReveal>
          <SectionHeader
            title="About Bhamasha Trust"
            description="Our mission is to transform food waste into life, creating a sustainable cycle of giving"
          />
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div className="max-w-3xl mx-auto space-y-4 text-center">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Bhamasha Trust is dedicated to rescuing surplus food and ensuring it
              reaches those who need it most. We work with restaurants, dairies,
              bakeries, and hotels to collect food that would otherwise go to waste.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our comprehensive approach ensures that every item of food is put to
              its best use: feeding humans, supporting animal welfare, or enriching
              the soil through composting.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-[var(--bhamasha-primary-vibrant)] text-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-soft)] hover:border-[var(--bhamasha-primary-vibrant)] font-semibold"
              >
                <Link href="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </ScrollReveal>
      </Section>

      {/* Final CTA Band */}
      <Section variant="default">
        <ScrollReveal>
          <CTABand
            title="Ready to Make an Impact?"
            description="Whether you're a CSR team looking to fulfill obligations or a restaurant wanting to reduce waste, we're here to help."
            primaryAction={{
              label: "Partner in CSR",
              href: "/csr",
            }}
            secondaryAction={{
              label: "Register as Food Partner",
              href: "/restaurants#restaurant-form",
            }}
            variant="gradient-primary"
          />
        </ScrollReveal>
      </Section>
    </>
  );
}
