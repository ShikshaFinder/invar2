"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section } from "@/components/sections/section";
import { SectionHeader } from "@/components/sections/section-header";
import { CTABand } from "@/components/sections/cta-band";
import { Badge } from "@/components/ui/badge";
import { Heart, Target, Users, Leaf } from "lucide-react";

type GalleryItem = {
  id: string;
  imageUrl: string;
  createdAt: string;
};

export default function AboutPage() {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);

  useEffect(() => {
    fetchGalleryItems();
  }, []);

  const fetchGalleryItems = async () => {
    try {
      const response = await fetch("/api/admin/gallery?isActive=true");
      if (response.ok) {
        const data = await response.json();
        setGalleryItems(data.slice(0, 8)); // Show only 8 recent items
      }
    } catch (error) {
      console.error("Error fetching gallery items:", error);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <Section variant="primary" className="pt-8 md:pt-12">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            About{" "}
            <span className="text-[var(--bhamasha-primary-dark)]">
              Bhamasha Trust
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            We're on a mission to transform food waste into life, creating a
            sustainable cycle of giving that benefits communities, animals, and
            the environment.
          </p>
        </div>
      </Section>

      {/* History Section */}
      <Section variant="default" id="history">
        <SectionHeader
          title="Our Story"
          description="How Bhamasha Trust began"
          align="left"
        />
        <div className="max-w-3xl mx-auto space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            Bhamasha Trust was born from a simple observation: while
            restaurants, dairies, bakeries, and hotels generate significant
            amounts of surplus food daily, orphanages, animal shelters, and
            communities struggle with food security. We saw an opportunity to
            bridge this gap—turning what was considered waste into
            life-sustaining resources.
          </p>
          <p>
            Founded in Ahmedabad, we started with a vision to ensure that no
            surplus food goes to waste when it can feed someone in need, support
            animal welfare, or enrich the soil. What began as a local initiative
            has grown into a trusted partner for food businesses and CSR teams
            across the region.
          </p>
          <p>
            Our on-ground experience has taught us that trust and transparency
            are everything. We've built our operations on the principle that
            every partner—whether a restaurant owner or a CSR director—deserves
            to see exactly how their contribution creates impact. That's why we
            provide geo-tagged proof, video updates, and detailed utilization
            reports.
          </p>
          <p>
            Today, we work with a growing network of food businesses and CSR
            partners to create measurable social impact. But we remain grounded
            in our core values: compassion for all living beings, transparency
            in all operations, and a commitment to creating real, tangible
            change in our communities.
          </p>
        </div>
      </Section>

      {/* Gallery Section - Our Impact in Action */}
      <Section variant="default" id="gallery">
        <SectionHeader
          title="Our Work in Action"
          description="Recent photos from our donation activities"
        />

        {galleryItems.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No photos available yet. Check back soon!
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {galleryItems.map((item) => (
                <div
                  key={item.id}
                  className="relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
                >
                  <Image
                    src={item.imageUrl}
                    alt="Donation work photo"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link href="/gallery">
                <Button size="lg" variant="default">
                  View All Photos
                </Button>
              </Link>
            </div>
          </>
        )}
      </Section>

      {/* Mission Section */}
      <Section variant="muted" id="mission">
        <SectionHeader
          title="Our Mission"
          description="What drives us every day"
        />
        <div className="max-w-3xl mx-auto">
          <Card className="border-2 border-[var(--bhamasha-primary)]">
            <CardHeader>
              <CardTitle className="text-3xl flex items-center gap-3">
                <Target className="h-8 w-8 text-[var(--bhamasha-primary)]" />
                Mission Statement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To rescue surplus food from businesses and ensure it reaches
                those who need it most—whether that's feeding humans, supporting
                animals, or creating compost. We aim to create a sustainable,
                transparent system that reduces food waste while maximizing
                social and environmental impact. Our mission is grounded in
                trust, built on transparency, and driven by compassion for all
                living beings.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Values Section */}
      <Section variant="default" id="values">
        <SectionHeader
          title="Our Values"
          description="The principles that guide everything we do"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {[
            {
              icon: Heart,
              title: "Compassion",
              description:
                "We believe in the dignity of every living being and work to ensure food reaches those who need it most.",
            },
            {
              icon: Leaf,
              title: "Sustainability",
              description:
                "We're committed to environmental responsibility, ensuring food waste is minimized and resources are maximized.",
            },
            {
              icon: Users,
              title: "Transparency",
              description:
                "We provide clear, detailed reporting on all operations, ensuring partners can see exactly how their contributions create impact.",
            },
            {
              icon: Target,
              title: "Impact",
              description:
                "We measure success not just by volume, but by the real difference we make in communities, for animals, and for the environment.",
            },
          ].map((value) => {
            const Icon = value.icon;
            return (
              <Card
                key={value.title}
                className="hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <Icon className="h-8 w-8 text-[var(--bhamasha-primary)] mb-2" />
                  <CardTitle>{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Team/Trustees Placeholder */}
      <Section variant="muted" id="team">
        <SectionHeader
          title="Our Team"
          description="The people behind Bhamasha Trust"
        />
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Bhamasha Trust is run by a dedicated team of trustees, volunteers,
            and staff committed to our mission. We work closely with partner
            organizations, food businesses, and CSR teams to maximize our
            impact.
          </p>
          <div className="bg-muted/50 rounded-lg p-8">
            <p className="text-muted-foreground">
              Team and trustee information will be added here.
            </p>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section variant="default">
        <CTABand
          title="Want to Learn More or Get Involved?"
          description="Whether you're interested in partnering, volunteering, or learning more about our work, we'd love to hear from you."
          primaryAction={{
            label: "Start Signup",
            href: "/signup?role=CSR&next=/dashboard/csr/setup",
          }}
          secondaryAction={{
            label: "View Our Impact",
            href: "/#impact",
          }}
        />
      </Section>
    </>
  );
}
