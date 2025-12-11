"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/sections/section";
import { SectionHeader } from "@/components/sections/section-header";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Building2,
  Utensils,
  MapPin,
  Calendar,
  Loader2,
} from "lucide-react";

interface Restaurant {
  id: string;
  name: string;
  city: string | null;
  createdAt: string;
}

interface CSRPartner {
  id: string;
  companyName: string;
  city: string | null;
  createdAt: string;
}

interface DirectoryData {
  restaurants: Restaurant[];
  csrPartners: CSRPartner[];
}

export default function PartnersPage() {
  const [data, setData] = useState<DirectoryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/directory");
        if (!response.ok) {
          throw new Error("Failed to fetch partners data");
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
    });
  };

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
              Our{" "}
              <motion.span
                className="text-[var(--bhamasha-primary-vibrant)]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.15 }}
              >
                Partners
              </motion.span>
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-muted-foreground"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            >
              Meet our network of food partners and CSR collaborators who are
              making a difference in their communities.
            </motion.p>
          </div>
        </ScrollReveal>
      </Section>

      <Section variant="default">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              <Loader2 className="h-12 w-12 text-[var(--bhamasha-primary-vibrant)]" />
            </motion.div>
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-lg text-red-500">{error}</p>
          </div>
        ) : (
          <Tabs defaultValue="restaurants" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger
                  value="restaurants"
                  className="flex items-center gap-2"
                >
                  <Utensils className="h-4 w-4" />
                  <span>Food Partners</span>
                  <span className="ml-1 text-xs bg-[var(--bhamasha-primary-soft)] text-[var(--bhamasha-primary-vibrant)] px-2 py-0.5 rounded-full">
                    {data?.restaurants.length || 0}
                  </span>
                </TabsTrigger>
                <TabsTrigger value="csr" className="flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  <span>CSR Partners</span>
                  <span className="ml-1 text-xs bg-[var(--bhamasha-accent-soft)] text-[var(--bhamasha-accent-vibrant)] px-2 py-0.5 rounded-full">
                    {data?.csrPartners.length || 0}
                  </span>
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="restaurants">
              <ScrollReveal>
                <SectionHeader
                  title="Our Food Partners"
                  description="Restaurants and food establishments contributing to our mission of zero food waste"
                />
              </ScrollReveal>

              {data?.restaurants.length === 0 ? (
                <div className="text-center py-12">
                  <Utensils className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
                  <p className="text-lg text-muted-foreground">
                    No food partners yet. Be the first to join!
                  </p>
                </div>
              ) : (
                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                  {data?.restaurants.map((restaurant) => (
                    <motion.div
                      key={restaurant.id}
                      whileHover={{ scale: 1.02, y: -2 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      <Card className="hover:shadow-lg transition-shadow h-full border-l-4 border-[var(--bhamasha-accent-vibrant)]">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--bhamasha-accent-soft)] to-[var(--bhamasha-accent-vibrant)]/20 flex items-center justify-center">
                                <Utensils className="h-6 w-6 text-[var(--bhamasha-accent-vibrant)]" />
                              </div>
                              <CardTitle className="text-lg">
                                {restaurant.name}
                              </CardTitle>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2 text-sm text-muted-foreground">
                            {restaurant.city && (
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4" />
                                <span>{restaurant.city}</span>
                              </div>
                            )}
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              <span>
                                Partner since {formatDate(restaurant.createdAt)}
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </StaggerContainer>
              )}
            </TabsContent>

            <TabsContent value="csr">
              <ScrollReveal>
                <SectionHeader
                  title="Our CSR Partners"
                  description="Corporate partners supporting sustainable food redistribution"
                />
              </ScrollReveal>

              {data?.csrPartners.length === 0 ? (
                <div className="text-center py-12">
                  <Building2 className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
                  <p className="text-lg text-muted-foreground">
                    No CSR partners yet. Partner with us today!
                  </p>
                </div>
              ) : (
                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                  {data?.csrPartners.map((partner) => (
                    <motion.div
                      key={partner.id}
                      whileHover={{ scale: 1.02, y: -2 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      <Card className="hover:shadow-lg transition-shadow h-full border-l-4 border-[var(--bhamasha-primary-vibrant)]">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--bhamasha-primary-soft)] to-[var(--bhamasha-primary-vibrant)]/20 flex items-center justify-center">
                                <Building2 className="h-6 w-6 text-[var(--bhamasha-primary-vibrant)]" />
                              </div>
                              <CardTitle className="text-lg">
                                {partner.companyName}
                              </CardTitle>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2 text-sm text-muted-foreground">
                            {partner.city && (
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4" />
                                <span>{partner.city}</span>
                              </div>
                            )}
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              <span>
                                Partner since {formatDate(partner.createdAt)}
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </StaggerContainer>
              )}
            </TabsContent>
          </Tabs>
        )}
      </Section>
    </>
  );
}
