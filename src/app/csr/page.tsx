import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/sections/section";
import { SectionHeader } from "@/components/sections/section-header";
import { CTABand } from "@/components/sections/cta-band";
import {
  Building2,
  TrendingUp,
  FileText,
  Shield,
  BarChart3,
  Users,
  CheckCircle2,
} from "lucide-react";

export default function CSRPage() {
  return (
    <>
      {/* Hero Section */}
      <Section variant="primary" className="pt-8 md:pt-12">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Fulfill Your CSR Obligations with{" "}
            <span className="text-[var(--bhamasha-primary-dark)]">Transparent Impact</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Partner with Bhamasha Trust to meet Section 135 requirements while
            creating measurable social impact through food rescue and waste reduction.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-[var(--bhamasha-primary)] hover:bg-[var(--bhamasha-primary-dark)] text-white"
            >
              <Link href="/contact">Get Started</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#impact">View Our Impact</Link>
            </Button>
          </div>
        </div>
      </Section>

      {/* Benefits Section */}
      <Section variant="default" id="benefits">
        <SectionHeader
          title="Why Partner with Bhamasha Trust?"
          description="Comprehensive CSR solutions with transparent reporting and measurable impact"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            {
              icon: Shield,
              title: "CSR Compliance",
              description:
                "Meet Section 135 of the Companies Act, 2013 requirements with proper documentation and reporting.",
            },
            {
              icon: FileText,
              title: "Transparent Reporting",
              description:
                "Get detailed impact reports, dashboards, and documentation for your CSR audits and disclosures.",
            },
            {
              icon: BarChart3,
              title: "Measurable Impact",
              description:
                "Track real-time metrics: meals donated, animals fed, compost created, and communities served.",
            },
            {
              icon: TrendingUp,
              title: "Scalable Solutions",
              description:
                "From small contributions to large-scale partnerships, we scale with your CSR budget and goals.",
            },
            {
              icon: Users,
              title: "Community Impact",
              description:
                "Support orphanages, animal shelters, and environmental initiatives in your local communities.",
            },
            {
              icon: CheckCircle2,
              title: "Easy Partnership",
              description:
                "Simple onboarding, flexible contribution models, and dedicated support throughout your partnership.",
            },
          ].map((benefit) => {
            const Icon = benefit.icon;
            return (
              <Card key={benefit.title} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <Icon className="h-8 w-8 text-[var(--bhamasha-primary)] mb-2" />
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
          title="How CSR Partnership Works"
          description="A streamlined process from onboarding to impact reporting"
        />
        <div className="max-w-4xl mx-auto space-y-8">
          {[
            {
              step: "1",
              title: "Initial Consultation",
              description:
                "We understand your CSR goals, budget, and preferred impact areas. We'll customize a partnership plan that aligns with your company's values.",
            },
            {
              step: "2",
              title: "Partnership Agreement",
              description:
                "Sign a simple agreement outlining contribution terms, reporting requirements, and impact metrics. We handle all the logistics.",
            },
            {
              step: "3",
              title: "Ongoing Impact",
              description:
                "Your contribution funds food rescue operations, donations, and composting initiatives. You receive regular updates on impact.",
            },
            {
              step: "4",
              title: "Transparent Reporting",
              description:
                "Access detailed quarterly and annual reports with metrics, stories, and documentation for your CSR disclosures and audits.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex gap-6 items-start bg-card p-6 rounded-lg border border-border"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--bhamasha-primary)] text-white flex items-center justify-center font-bold text-xl">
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

      {/* CTA Section */}
      <Section variant="default">
        <CTABand
          title="Ready to Start Your CSR Partnership?"
          description="Join leading companies in creating meaningful social impact through food rescue and waste reduction."
          primaryAction={{
            label: "Contact Us",
            href: "/contact",
          }}
          secondaryAction={{
            label: "Learn More",
            href: "/about",
          }}
          variant="primary"
        />
      </Section>
    </>
  );
}

