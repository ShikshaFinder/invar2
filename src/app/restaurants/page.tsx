import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/sections/section";
import { SectionHeader } from "@/components/sections/section-header";
import { CTABand } from "@/components/sections/cta-band";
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
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Turn Your Surplus Food into{" "}
            <span className="text-[var(--bhamasha-accent-dark)]">Social Impact</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Join our network of restaurants, dairies, bakeries, and hotels
            making a difference. Your surplus food can feed families, support
            animals, and create compost.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-[var(--bhamasha-accent)] hover:bg-[var(--bhamasha-accent-dark)] text-white"
            >
              <Link href="/contact">Join Our Network</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#how-it-works">How It Works</Link>
            </Button>
          </div>
        </div>
      </Section>

      {/* Benefits Section */}
      <Section variant="default" id="benefits">
        <SectionHeader
          title="Benefits for Food Businesses"
          description="Why restaurants, dairies, bakeries, and hotels partner with us"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            {
              icon: Heart,
              title: "Make a Real Impact",
              description:
                "Your surplus food feeds orphanages, supports animal shelters, and creates compost—making a tangible difference in your community.",
            },
            {
              icon: Leaf,
              title: "Reduce Food Waste",
              description:
                "Minimize your environmental footprint by ensuring surplus food is put to its best use instead of ending up in landfills.",
            },
            {
              icon: Calendar,
              title: "Flexible Scheduling",
              description:
                "We work around your schedule. Set up regular pickups or call us when you have surplus food available.",
            },
            {
              icon: Award,
              title: "Recognition & Branding",
              description:
                "Get recognized for your contribution to social impact. We highlight partner businesses in our communications and reports.",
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
              <Card key={benefit.title} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <Icon className="h-8 w-8 text-[var(--bhamasha-accent)] mb-2" />
                  <CardTitle>{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {benefit.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Process Section */}
      <Section variant="muted" id="process">
        <SectionHeader
          title="How It Works for Restaurants"
          description="A simple process from sign-up to impact"
        />
        <div className="max-w-4xl mx-auto space-y-8">
          {[
            {
              step: "1",
              title: "Sign Up",
              description:
                "Contact us to discuss your business type, location, and surplus food availability. We'll customize a collection schedule that works for you.",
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
            <div
              key={item.step}
              className="flex gap-6 items-start bg-card p-6 rounded-lg border border-border"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--bhamasha-accent)] text-white flex items-center justify-center font-bold text-xl">
                {item.step}
              </div>
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-semibold mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Business Types Section */}
      <Section variant="default" id="business-types">
        <SectionHeader
          title="We Work With All Food Businesses"
          description="Restaurants, dairies, bakeries, hotels, and more"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Restaurants", icon: "🍽️" },
            { name: "Dairies", icon: "🥛" },
            { name: "Bakeries", icon: "🍞" },
            { name: "Hotels", icon: "🏨" },
          ].map((type) => (
            <Card key={type.name} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-5xl mb-4">{type.icon}</div>
                <CardTitle>{type.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We collect surplus food from {type.name.toLowerCase()} of all sizes.
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section variant="default">
        <CTABand
          title="Ready to Join Our Network?"
          description="Start making a difference today. Your surplus food can transform lives."
          primaryAction={{
            label: "Contact Us",
            href: "/contact",
          }}
          secondaryAction={{
            label: "Learn More",
            href: "/about",
          }}
          variant="accent"
        />
      </Section>
    </>
  );
}

