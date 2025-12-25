"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/sections/section";
import { SectionHeader } from "@/components/sections/section-header";
import { CTABand } from "@/components/sections/cta-band";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { CSRPartnershipForm } from "@/components/forms/csr-partnership-form";
import { motion } from "framer-motion";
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
      <Section variant="primary" className="pt-8 md:pt-12">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              Fulfill Your CSR Obligations with{" "}
              <motion.span
                className="text-[var(--bhamasha-primary-vibrant)]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.15 }}
              >
                Transparent Impact
              </motion.span>
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-muted-foreground"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            >
              Fulfill your CSR obligations under Companies Act 2013 Section 135 with transparent reporting, geo-tagged proof, video updates, and detailed utilization reports. Low admin overhead, maximum impact.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-deep)] text-white shadow-lg"
                >
                  <Link href="/signup?role=CSR&next=/dashboard/csr/setup">
                    Get Started
                  </Link>
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-[var(--bhamasha-primary-vibrant)] text-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-soft)] hover:border-[var(--bhamasha-primary-vibrant)] font-semibold"
                >
                  <Link href="/#impact">View Our Impact</Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </ScrollReveal>
      </Section>

      <Section variant="default" id="benefits">
        <ScrollReveal>
          <SectionHeader
            title="Why Partner with Bhamasha Trust?"
            description="Comprehensive CSR solutions with transparent reporting and measurable impact"
          />
        </ScrollReveal>
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            {
              icon: Shield,
              title: "Companies Act 2013 Compliance",
              description:
                "Fully compliant with Section 135 requirements. We provide all necessary documentation, utilization certificates, and audit-ready reports for your CSR disclosures.",
            },
            {
              icon: FileText,
              title: "Transparent Reporting & Proof",
              description:
                "Get geo-tagged proof of food distribution, video updates from the field, detailed utilization reports, and comprehensive impact dashboards. Everything you need for CSR audits and board presentations.",
            },
            {
              icon: BarChart3,
              title: "Measurable Impact Metrics",
              description:
                "Track real-time metrics: meals donated to orphanages, animals fed, compost created, and communities served. See exactly where your CSR funds create impact.",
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
              title: "Low Admin Overhead",
              description:
                "We handle all operational logistics. Simple onboarding, flexible contribution models, and dedicated support. Your CSR team spends less time on administration and more on impact.",
            },
          ].map((benefit) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                whileHover={{ scale: 1.01, y: -1 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <Card className="hover:shadow-lg transition-shadow h-full border-l-4 border-[var(--bhamasha-primary-vibrant)]">
                  <CardHeader>
                    <motion.div
                      whileHover={{ rotate: 2 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Icon className="h-8 w-8 text-[var(--bhamasha-primary-vibrant)] mb-2" />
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

      <Section variant="muted" id="process">
        <ScrollReveal>
          <SectionHeader
            title="How CSR Partnership Works"
            description="A streamlined process from onboarding to impact reporting"
          />
        </ScrollReveal>
        <StaggerContainer className="max-w-4xl mx-auto space-y-8">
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
              title: "Transparent Reporting & Documentation",
              description:
                "Access detailed quarterly and annual reports with geo-tagged proof, video updates, utilization certificates, and comprehensive metrics. All documentation is audit-ready for your CSR disclosures under Companies Act 2013.",
            },
          ].map((item) => (
            <motion.div
              key={item.step}
              className="flex gap-6 items-start bg-card p-6 rounded-lg border border-border"
              whileHover={{ scale: 1.01, x: 2 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <motion.div
                className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--bhamasha-primary)] text-white flex items-center justify-center font-bold text-xl"
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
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

      <Section variant="default" id="csr-form">
        <ScrollReveal>
          <SectionHeader
            title="Share Your CSR Requirements"
            description="Tell us about your organization so we can tailor the onboarding and reporting to your needs."
          />
        </ScrollReveal>
        <div className="max-w-4xl mx-auto">
          <CSRPartnershipForm />
        </div>
      </Section>

      <Section variant="default" id="csr-signin">
        <ScrollReveal>
          <SectionHeader
            title="CSR Partner Sign In"
            description="Already a CSR partner? Sign in to access your dashboard, reports, utilization certificates, and impact metrics."
          />
        </ScrollReveal>

        <div className="flex justify-center mt-8">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <Button
              asChild
              size="lg"
              className="bg-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-deep)] text-white px-8 py-6 rounded-xl shadow-lg"
            >
              <Link href="/signin?next=/dashboard/csr">
                Sign In
              </Link>
            </Button>
          </motion.div>
        </div>
      </Section>

      <Section variant="default">
        <ScrollReveal>
          <CTABand
            title="Ready to Start Your CSR Partnership?"
            description="Join leading companies in creating meaningful social impact through food rescue and waste reduction."
            primaryAction={{
              label: "Start CSR Signup",
              href: "/signup?role=CSR&next=/dashboard/csr/setup",
            }}
            secondaryAction={{
              label: "Learn More",
              href: "/about",
            }}
            variant="gradient-primary"
          />
        </ScrollReveal>
      </Section>
    </>
  );
}
