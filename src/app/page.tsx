import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/sections/section";
import { SectionHeader } from "@/components/sections/section-header";
import { CTABand } from "@/components/sections/cta-band";
import { StorytellingSlider } from "@/components/sections/storytelling-slider";
import { ArrowRight, Users, Building2, Heart, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Section variant="default" className="pt-8 md:pt-12">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          <div className="flex-1 space-y-6 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Turning Surplus Food into{" "}
              <span className="text-[var(--bhamasha-primary)]">Life</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
              We rescue surplus food from restaurants, dairies, bakeries, and hotels.
              We donate safe food to humans, feed animals, create compost, and help
              companies fulfill CSR obligations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="bg-[var(--bhamasha-primary)] hover:bg-[var(--bhamasha-primary-dark)] text-white"
              >
                <Link href="/csr">Partner in CSR</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
              >
                <Link href="/restaurants">For Restaurants</Link>
              </Button>
            </div>
          </div>
          <div className="flex-1 w-full h-64 md:h-96 bg-muted rounded-2xl flex items-center justify-center">
            <span className="text-muted-foreground">Hero Image Placeholder</span>
          </div>
        </div>
      </Section>

      {/* How It Works */}
      <Section variant="primary" id="how-it-works">
        <SectionHeader
          title="How It Works"
          description="A simple three-step process to transform food waste into meaningful impact"
          tagline="Process"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {[
            {
              step: "1",
              title: "Collect",
              description:
                "We collect surplus food from partner restaurants, dairies, bakeries, and hotels on a regular schedule.",
              icon: "📦",
            },
            {
              step: "2",
              title: "Classify",
              description:
                "Food is carefully classified: safe for humans, safe for animals, or suitable for composting.",
              icon: "🔍",
            },
            {
              step: "3",
              title: "Impact",
              description:
                "Food reaches orphanages, animal shelters, or becomes compost—all with transparent reporting.",
              icon: "💚",
            },
          ].map((item) => (
            <Card key={item.step} className="border-2 hover:border-[var(--bhamasha-primary)] transition-colors">
              <CardHeader>
                <div className="text-4xl mb-2">{item.icon}</div>
                <CardTitle className="text-2xl">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {item.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Storytelling Slider */}
      <StorytellingSlider />

      {/* For CSR Partners */}
      <Section variant="default" id="csr-preview">
        <SectionHeader
          title="For CSR Partners"
          description="Fulfill your CSR obligations with transparent impact reporting"
          align="left"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-[var(--bhamasha-primary)]" />
                CSR Compliance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Meet Section 135 requirements with transparent reporting, impact
                dashboards, and detailed documentation of your contributions.
              </CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-[var(--bhamasha-primary)]" />
                Measurable Impact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Track your impact in real-time: meals donated, animals fed,
                compost created, and communities served.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
        <div className="mt-8 text-center">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-[var(--bhamasha-primary)] text-[var(--bhamasha-primary)] hover:bg-[var(--bhamasha-primary-soft)]"
          >
            <Link href="/csr">
              Learn More About CSR Partnership
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* For Restaurants & Food Businesses */}
      <Section variant="accent" id="restaurants-preview">
        <SectionHeader
          title="For Restaurants & Food Businesses"
          description="Join our network and turn your surplus food into social impact"
          align="left"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-[var(--bhamasha-accent)]" />
                Make a Difference
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Your surplus food can feed families, support animal welfare, and
                create compost—all while reducing waste.
              </CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[var(--bhamasha-accent)]" />
                Easy Partnership
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Simple collection process, flexible scheduling, and recognition
                for your contribution to social impact.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
        <div className="mt-8 text-center">
          <Button
            asChild
            size="lg"
            className="bg-[var(--bhamasha-accent)] hover:bg-[var(--bhamasha-accent-dark)] text-white"
          >
            <Link href="/restaurants">
              Partner With Us
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* Impact Numbers */}
      <Section variant="default" id="impact">
        <SectionHeader
          title="Our Impact"
          description="Numbers that tell our story"
          tagline="Impact"
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { number: "10K+", label: "Meals Donated" },
            { number: "500+", label: "Animals Fed" },
            { number: "50+", label: "Partner Restaurants" },
            { number: "20+", label: "CSR Partners" },
          ].map((stat) => (
            <Card key={stat.label} className="text-center">
              <CardHeader>
                <CardTitle className="text-3xl md:text-4xl font-bold text-[var(--bhamasha-primary)]">
                  {stat.number}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base font-medium">
                  {stat.label}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* About Bhamasha Trust */}
      <Section variant="muted" id="about-preview">
        <SectionHeader
          title="About Bhamasha Trust"
          description="Our mission is to transform food waste into life, creating a sustainable cycle of giving"
        />
        <div className="max-w-3xl mx-auto space-y-6 text-center">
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
          <Button
            asChild
            size="lg"
            variant="outline"
          >
            <Link href="/about">
              Learn More About Us
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* Final CTA Band */}
      <Section variant="default">
        <CTABand
          title="Ready to Make an Impact?"
          description="Whether you're a CSR team looking to fulfill obligations or a restaurant wanting to reduce waste, we're here to help."
          primaryAction={{
            label: "Partner in CSR",
            href: "/csr",
          }}
          secondaryAction={{
            label: "Join as Restaurant",
            href: "/restaurants",
          }}
        />
      </Section>
    </>
  );
}
