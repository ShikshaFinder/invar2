"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Upload,
  UtensilsCrossed,
  Weight,
  Users,
  DollarSign,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface DashboardData {
  metrics: {
    totalMeals: number;
    totalWeight: number;
    peopleImpacted: number;
    earnings: number;
  };
  latestDonations: Array<{
    id: string;
    date: string;
    foodType: string;
    image: string;
    mealsDonated: number;
    status: "pending" | "picked" | "delivered" | "verified";
  }>;
  weeklyImpact: {
    peopleImpacted: number;
    locationsReached: number;
  };
  monthlyImpact: {
    peopleImpacted: number;
  };
}

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  picked: "bg-blue-100 text-blue-800 border-blue-200",
  delivered: "bg-purple-100 text-purple-800 border-purple-200",
  verified: "bg-green-100 text-green-800 border-green-200",
};

const statusLabels = {
  pending: "Pending Pickup",
  picked: "Picked",
  delivered: "Delivered",
  verified: "Verified",
};

export default function RestaurantDashboardPage() {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await fetch("/api/restaurant/dashboard");
        if (!response.ok) {
          throw new Error("Failed to fetch dashboard data");
        }
        const data = await response.json();
        setDashboardData(data);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-32 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (error || !dashboardData) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <p className="text-destructive mb-4">
              {error || "Failed to load dashboard data"}
            </p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { metrics, latestDonations, weeklyImpact, monthlyImpact } =
    dashboardData;

  return (
    <div className="space-y-6">
      {/* Upload CTA Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="border-2 border-[var(--bhamasha-primary-vibrant)]/20 bg-gradient-to-br from-[var(--bhamasha-primary-soft)] to-white shadow-lg">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Ready to Make an Impact?
                </h2>
                <p className="text-muted-foreground text-lg">
                  Upload your surplus food and help feed those in need while
                  reducing food waste.
                </p>
              </div>
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] hover:from-[var(--bhamasha-primary-deep)] hover:to-[var(--bhamasha-blue)] text-white shadow-xl hover:shadow-2xl transition-all duration-300 text-lg font-semibold px-8 py-6 rounded-lg"
              >
                <Link
                  href="/dashboard/restaurant/upload"
                  className="flex items-center gap-2"
                >
                  <Upload className="size-5" />
                  Upload Food Donation
                  <ArrowRight className="size-5" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Summary Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[
          {
            title: "Total Meals Donated",
            value: metrics.totalMeals.toLocaleString(),
            icon: UtensilsCrossed,
            color:
              "from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)]",
            bgColor: "bg-[var(--bhamasha-primary-soft)]",
          },
          {
            title: "Total Food Weight",
            value: `${metrics.totalWeight} kg`,
            icon: Weight,
            color:
              "from-[var(--bhamasha-accent-vibrant)] to-[var(--bhamasha-purple)]",
            bgColor: "bg-[var(--bhamasha-accent-soft)]",
          },
          {
            title: "People Impacted",
            value: metrics.peopleImpacted.toLocaleString(),
            icon: Users,
            color:
              "from-[var(--bhamasha-green)] to-[var(--bhamasha-primary-vibrant)]",
            bgColor: "bg-[var(--bhamasha-green-soft)]",
          },
          {
            title: "Restaurant Earnings",
            value: `₹${metrics.earnings.toLocaleString()}`,
            icon: DollarSign,
            color: "from-[var(--bhamasha-purple)] to-[var(--bhamasha-blue)]",
            bgColor: "bg-[var(--bhamasha-purple-soft)]",
          },
        ].map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow duration-300 border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">
                      {metric.title}
                    </p>
                    <p className="text-2xl md:text-3xl font-bold text-foreground">
                      {metric.value}
                    </p>
                  </div>
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${metric.color} flex items-center justify-center shadow-md`}
                  >
                    <metric.icon className="size-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Latest Donation Preview */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="size-5 text-[var(--bhamasha-primary-vibrant)]" />
                Latest Donations
              </CardTitle>
              <CardDescription>Your most recent food donations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {latestDonations.length > 0 ? (
                  latestDonations.map((donation) => (
                    <div
                      key={donation.id}
                      className="flex items-center gap-4 p-4 rounded-lg border border-border/50 hover:bg-[var(--bhamasha-primary-soft)] transition-colors"
                    >
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={donation.image}
                          alt={donation.foodType}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <p className="font-semibold text-foreground truncate">
                            {donation.foodType}
                          </p>
                          <Badge
                            className={`${
                              statusColors[donation.status]
                            } border text-xs`}
                          >
                            {statusLabels[donation.status]}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="size-3" />
                            {new Date(donation.date).toLocaleDateString(
                              "en-IN",
                              {
                                day: "numeric",
                                month: "short",
                              }
                            )}
                          </span>
                          <span className="flex items-center gap-1">
                            <UtensilsCrossed className="size-3" />
                            {donation.mealsDonated} meals
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <p className="mb-2">No donations yet</p>
                    <p className="text-sm">
                      Start making an impact by uploading your first food
                      donation!
                    </p>
                  </div>
                )}
              </div>
              <Button
                asChild
                variant="outline"
                className="w-full mt-4 border-[var(--bhamasha-primary-vibrant)] text-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-soft)]"
              >
                <Link
                  href="/dashboard/restaurant/history"
                  className="flex items-center justify-center gap-2"
                >
                  View All History
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Impact Highlight Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="bg-gradient-to-br from-[var(--bhamasha-green-soft)] to-white border-[var(--bhamasha-green)]/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="size-5 text-[var(--bhamasha-green)]" />
                Your Impact This Week
              </CardTitle>
              <CardDescription>
                See how your donations are making a difference
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-6 rounded-lg bg-white/80 backdrop-blur-sm border border-[var(--bhamasha-green)]/20">
                  <p className="text-2xl font-bold text-foreground mb-2">
                    {weeklyImpact.peopleImpacted > 0 ? (
                      <>
                        Your surplus food helped feed{" "}
                        <span className="text-[var(--bhamasha-green)]">
                          {weeklyImpact.peopleImpacted} people
                        </span>{" "}
                        this week!
                      </>
                    ) : (
                      "Start donating to make an impact this week!"
                    )}
                  </p>
                  <p className="text-muted-foreground">
                    {weeklyImpact.peopleImpacted > 0 ? (
                      <>
                        Your donations reached {weeklyImpact.locationsReached}{" "}
                        different{" "}
                        {weeklyImpact.locationsReached === 1
                          ? "location"
                          : "locations"}
                        , providing nutritious meals to those in need.
                      </>
                    ) : (
                      "Upload your first donation to see your impact grow!"
                    )}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-white/60 backdrop-blur-sm border border-border/50">
                    <p className="text-sm text-muted-foreground mb-1">
                      This Month
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {monthlyImpact.peopleImpacted}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      People Fed
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-white/60 backdrop-blur-sm border border-border/50">
                    <p className="text-sm text-muted-foreground mb-1">
                      Total Impact
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {metrics.peopleImpacted.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Lives Touched
                    </p>
                  </div>
                </div>

                <Button
                  asChild
                  variant="outline"
                  className="w-full border-[var(--bhamasha-green)] text-[var(--bhamasha-green)] hover:bg-[var(--bhamasha-green-soft)]"
                >
                  <Link
                    href="/dashboard/restaurant/impact"
                    className="flex items-center justify-center gap-2"
                  >
                    View Full Impact Feed
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
