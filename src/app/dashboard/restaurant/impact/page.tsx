"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Heart,
  Users,
  Calendar,
  Package,
  TrendingUp,
  Loader2,
  Eye,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type DonationWithImpact = {
  id: string;
  createdAt: string;
  foodType: string;
  images: string[];
  peopleCount: number;
  status: string;
  weightKg?: number | null;
};

type ImpactStats = {
  totalDonations: number;
  totalPeopleFed: number;
  totalWeightKg: number;
  verifiedDonations: number;
  deliveredDonations: number;
};

export default function ImpactFeedPage() {
  const [donations, setDonations] = useState<DonationWithImpact[]>([]);
  const [stats, setStats] = useState<ImpactStats>({
    totalDonations: 0,
    totalPeopleFed: 0,
    totalWeightKg: 0,
    verifiedDonations: 0,
    deliveredDonations: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadImpactData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const res = await fetch("/api/restaurant/food-upload", {
          method: "GET",
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to fetch donations");
        }

        const json = await res.json();

        if (!json.success || !Array.isArray(json.donations)) {
          throw new Error("Invalid response format");
        }

        const donationsList = json.donations as DonationWithImpact[];
        setDonations(donationsList);

        // Calculate stats
        const totalPeopleFed = donationsList.reduce(
          (sum, d) => sum + d.peopleCount,
          0
        );
        const totalWeightKg = donationsList.reduce(
          (sum, d) => sum + (d.weightKg || 0),
          0
        );
        const verifiedDonations = donationsList.filter(
          (d) => d.status === "verified"
        ).length;
        const deliveredDonations = donationsList.filter(
          (d) => d.status === "delivered"
        ).length;

        setStats({
          totalDonations: donationsList.length,
          totalPeopleFed,
          totalWeightKg,
          verifiedDonations,
          deliveredDonations,
        });
      } catch (err) {
        console.error("[IMPACT_FETCH_ERROR]", err);
        setError("Unable to load impact data right now.");
      } finally {
        setIsLoading(false);
      }
    };

    loadImpactData();
  }, []);

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const deliveredDonations = donations.filter(
    (d) => d.status === "delivered" || d.status === "verified"
  );

  const recentDonations = donations.slice(0, 6);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="size-8 animate-spin text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Loading your impact...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-destructive">{error}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-gradient-to-br from-[var(--bhamasha-green-soft)] to-white border-[var(--bhamasha-green)]/20">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-[var(--bhamasha-green)] flex items-center justify-center">
                <Heart className="size-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl">
                  Your Impact Dashboard
                </CardTitle>
                <CardDescription>
                  See the real difference your food donations are making
                </CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Donations
              </CardTitle>
              <Package className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalDonations}</div>
              <p className="text-xs text-muted-foreground">
                All time contributions
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">People Fed</CardTitle>
              <Users className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[var(--bhamasha-green)]">
                {stats.totalPeopleFed}
              </div>
              <p className="text-xs text-muted-foreground">
                Meals provided to those in need
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Food Donated
              </CardTitle>
              <TrendingUp className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.totalWeightKg.toFixed(1)} kg
              </div>
              <p className="text-xs text-muted-foreground">
                Total weight of surplus food
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Successful Deliveries
              </CardTitle>
              <Heart className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[var(--bhamasha-primary-vibrant)]">
                {stats.deliveredDonations + stats.verifiedDonations}
              </div>
              <p className="text-xs text-muted-foreground">
                Delivered and verified donations
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Tabs for Different Views */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">All Donations</TabsTrigger>
          <TabsTrigger value="delivered">Delivered</TabsTrigger>
          <TabsTrigger value="recent">Recent</TabsTrigger>
        </TabsList>

        {/* All Donations */}
        <TabsContent value="all" className="mt-6">
          {donations.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Eye className="size-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No donations yet</h3>
                <p className="text-sm text-muted-foreground">
                  Start donating surplus food to see your impact here!
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {donations.map((donation, index) => (
                <motion.div
                  key={donation.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <CardTitle className="text-lg">
                            {donation.foodType}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-1 mt-1">
                            <Calendar className="size-3" />
                            {formatDate(donation.createdAt)}
                          </CardDescription>
                        </div>
                        <Badge
                          className={
                            donation.status === "verified"
                              ? "bg-green-100 text-green-800 border-green-200 border"
                              : donation.status === "delivered"
                              ? "bg-purple-100 text-purple-800 border-purple-200 border"
                              : "bg-blue-100 text-blue-800 border-blue-200 border"
                          }
                        >
                          {donation.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {donation.images.length > 0 && (
                        <div className="relative w-full h-48 rounded-lg overflow-hidden bg-muted">
                          <Image
                            src={donation.images[0]}
                            alt={donation.foodType}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <Users className="size-4 text-muted-foreground" />
                          <span className="font-medium">
                            {donation.peopleCount} people fed
                          </span>
                        </div>
                        {donation.weightKg && (
                          <span className="text-muted-foreground">
                            {donation.weightKg} kg
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Delivered Donations */}
        <TabsContent value="delivered" className="mt-6">
          {deliveredDonations.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Package className="size-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">
                  No delivered donations yet
                </h3>
                <p className="text-sm text-muted-foreground">
                  Donations will appear here once they are delivered to
                  beneficiaries.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {deliveredDonations.map((donation, index) => (
                <motion.div
                  key={donation.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <CardTitle className="text-lg">
                            {donation.foodType}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-1 mt-1">
                            <Calendar className="size-3" />
                            {formatDate(donation.createdAt)}
                          </CardDescription>
                        </div>
                        <Badge className="bg-green-100 text-green-800 border-green-200 border">
                          {donation.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {donation.images.length > 0 && (
                        <div className="relative w-full h-48 rounded-lg overflow-hidden bg-muted">
                          <Image
                            src={donation.images[0]}
                            alt={donation.foodType}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}

                      <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                        <p className="text-sm text-green-900 font-medium flex items-center gap-2">
                          <Heart className="size-4" />
                          Successfully delivered to those in need!
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <Users className="size-4 text-muted-foreground" />
                          <span className="font-medium">
                            {donation.peopleCount} people fed
                          </span>
                        </div>
                        {donation.weightKg && (
                          <span className="text-muted-foreground">
                            {donation.weightKg} kg
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Recent Donations */}
        <TabsContent value="recent" className="mt-6">
          {recentDonations.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Calendar className="size-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">
                  No recent donations
                </h3>
                <p className="text-sm text-muted-foreground">
                  Your latest donations will appear here.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentDonations.map((donation, index) => (
                <motion.div
                  key={donation.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <CardTitle className="text-lg">
                            {donation.foodType}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-1 mt-1">
                            <Calendar className="size-3" />
                            {formatDate(donation.createdAt)}
                          </CardDescription>
                        </div>
                        <Badge
                          className={
                            donation.status === "verified"
                              ? "bg-green-100 text-green-800 border-green-200 border"
                              : donation.status === "delivered"
                              ? "bg-purple-100 text-purple-800 border-purple-200 border"
                              : donation.status === "picked"
                              ? "bg-blue-100 text-blue-800 border-blue-200 border"
                              : "bg-yellow-100 text-yellow-800 border-yellow-200 border"
                          }
                        >
                          {donation.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {donation.images.length > 0 && (
                        <div className="relative w-full h-48 rounded-lg overflow-hidden bg-muted">
                          <Image
                            src={donation.images[0]}
                            alt={donation.foodType}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <Users className="size-4 text-muted-foreground" />
                          <span className="font-medium">
                            {donation.peopleCount} people fed
                          </span>
                        </div>
                        {donation.weightKg && (
                          <span className="text-muted-foreground">
                            {donation.weightKg} kg
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
