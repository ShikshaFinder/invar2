"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DollarSign,
  Video,
  Users,
  TrendingUp,
  Heart,
  Package,
  Calendar,
  IndianRupee,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

type CSRStats = {
  totalContributions: number;
  totalSpent: number;
  peopleImpacted: number;
  mealsServed: number;
};

type RecentContribution = {
  id: string;
  amount: number;
  paymentDate: string;
  status: string;
  description: string | null;
};

export default function CSRDashboardPage() {
  const { data: session } = useSession();
  const [stats, setStats] = useState<CSRStats>({
    totalContributions: 0,
    totalSpent: 0,
    peopleImpacted: 0,
    mealsServed: 0,
  });
  const [recentContributions, setRecentContributions] = useState<
    RecentContribution[]
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch CSR stats
      const statsResponse = await fetch("/api/csr/stats");
      if (!statsResponse.ok) throw new Error("Failed to fetch stats");
      const statsData = await statsResponse.json();

      setStats({
        totalContributions: statsData.totalContributions || 0,
        totalSpent: statsData.totalSpent || 0,
        peopleImpacted: statsData.peopleImpacted || 0,
        mealsServed: statsData.mealsServed || 0,
      });

      // Fetch recent contributions
      const contributionsResponse = await fetch("/api/csr/contributions");
      if (!contributionsResponse.ok)
        throw new Error("Failed to fetch contributions");
      const contributionsData = await contributionsResponse.json();

      setRecentContributions(contributionsData.contributions.slice(0, 5) || []);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--bhamasha-primary-vibrant)]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Welcome back, {session?.user?.name || "CSR Partner"}
        </h1>
        <p className="text-muted-foreground mt-1">
          View your contribution impact and request donation assistance
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <DollarSign className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[var(--bhamasha-primary-vibrant)]">
                {formatCurrency(stats.totalSpent)}
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.totalContributions} payments made
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                People Impacted
              </CardTitle>
              <Users className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.peopleImpacted.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Lives touched through your support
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
              <CardTitle className="text-sm font-medium">
                Meals Served
              </CardTitle>
              <Package className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.mealsServed.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Nutritious meals provided
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Contributions</CardTitle>
            <CardDescription>Your latest CSR payments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentContributions.map((contribution) => (
                <div
                  key={contribution.id}
                  className="flex items-center justify-between border-b pb-3 last:border-0"
                >
                  <div>
                    <p className="font-medium text-sm">
                      {contribution.description || "Contribution"}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="size-3" />
                      {formatDate(contribution.paymentDate)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">
                      {formatCurrency(contribution.amount)}
                    </p>
                    <Badge
                      variant={
                        contribution.status === "received"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {contribution.status}
                    </Badge>
                  </div>
                </div>
              ))}
              {recentContributions.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No contributions yet
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Impact Highlights</CardTitle>
            <CardDescription>Key achievements this quarter</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-green-100 p-2">
                  <Users className="size-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Community Reach</p>
                  <p className="text-xs text-muted-foreground">
                    Supporting communities across multiple locations
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-full bg-blue-100 p-2">
                  <Package className="size-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Food Rescue</p>
                  <p className="text-xs text-muted-foreground">
                    Prevented {(stats.mealsServed * 0.5).toFixed(0)}kg of food
                    waste
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-full bg-purple-100 p-2">
                  <Heart className="size-4 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Social Impact</p>
                  <p className="text-xs text-muted-foreground">
                    Creating sustainable change in communities
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
