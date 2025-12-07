"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Users,
  Package,
  Video,
  Calendar,
  Download,
  BarChart3,
  PieChart,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

type ImpactMetrics = {
  totalPeopleImpacted: number;
  totalMealsServed: number;
  totalVideosCreated: number;
  restaurantsPartnered: number;
  citiesCovered: number;
  impactScore: number;
};

type MonthlyImpact = {
  month: string;
  people: number;
  meals: number;
};

type TopRestaurant = {
  name: string;
  meals: number;
  impact: string;
};

type RegionalBreakdown = {
  city: string;
  people: number;
  meals: number;
  percentage: number;
};

export default function CSRImpactReportPage() {
  const [impactMetrics, setImpactMetrics] = useState<ImpactMetrics>({
    totalPeopleImpacted: 0,
    totalMealsServed: 0,
    totalVideosCreated: 0,
    restaurantsPartnered: 0,
    citiesCovered: 0,
    impactScore: 0,
  });
  const [monthlyImpact, setMonthlyImpact] = useState<MonthlyImpact[]>([]);
  const [topRestaurants, setTopRestaurants] = useState<TopRestaurant[]>([]);
  const [regionalBreakdown, setRegionalBreakdown] = useState<
    RegionalBreakdown[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState<
    "month" | "quarter" | "year"
  >("month");

  useEffect(() => {
    fetchReportData();
  }, []);

  const fetchReportData = async () => {
    try {
      const response = await fetch("/api/csr/report");

      if (!response.ok) {
        throw new Error("Failed to fetch report data");
      }

      const data = await response.json();

      setImpactMetrics(
        data.metrics || {
          totalPeopleImpacted: 0,
          totalMealsServed: 0,
          totalVideosCreated: 0,
          restaurantsPartnered: 0,
          citiesCovered: 0,
          impactScore: 0,
        }
      );

      setMonthlyImpact(data.monthlyImpact || []);
      setTopRestaurants(data.topRestaurants || []);
      setRegionalBreakdown(data.regionalBreakdown || []);

      setIsLoading(false);
    } catch (error) {
      console.error("Failed to fetch report data:", error);
      setIsLoading(false);
    }
  };

  const exportReport = (format: "pdf" | "excel") => {
    alert(`Exporting report as ${format.toUpperCase()}...`);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="size-8 animate-spin text-[var(--bhamasha-primary-vibrant)]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Impact Report</h1>
            <p className="text-muted-foreground mt-1">
              Comprehensive analytics of your social impact
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => exportReport("pdf")}>
              <Download className="size-4 mr-2" />
              Export PDF
            </Button>
            <Button variant="outline" onClick={() => exportReport("excel")}>
              <Download className="size-4 mr-2" />
              Export Excel
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          {
            title: "People Impacted",
            value: impactMetrics.totalPeopleImpacted.toLocaleString(),
            icon: Users,
            color: "from-blue-600 to-cyan-600",
          },
          {
            title: "Meals Served",
            value: impactMetrics.totalMealsServed.toLocaleString(),
            icon: Package,
            color: "from-green-600 to-emerald-600",
          },
          {
            title: "Impact Videos",
            value: impactMetrics.totalVideosCreated,
            icon: Video,
            color: "from-purple-600 to-pink-600",
          },
          {
            title: "Restaurant Partners",
            value: impactMetrics.restaurantsPartnered,
            icon: TrendingUp,
            color: "from-orange-600 to-red-600",
          },
          {
            title: "Cities Covered",
            value: impactMetrics.citiesCovered,
            icon: Calendar,
            color: "from-indigo-600 to-purple-600",
          },
          {
            title: "Impact Score",
            value: impactMetrics.impactScore.toFixed(1),
            icon: BarChart3,
            color:
              "from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)]",
          },
        ].map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          >
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-4">
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${metric.color} flex items-center justify-center mb-3`}
                >
                  <metric.icon className="size-5 text-white" />
                </div>
                <p className="text-2xl font-bold mb-1">{metric.value}</p>
                <p className="text-xs text-muted-foreground">{metric.title}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Tabs for Different Reports */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="monthly">Monthly Trends</TabsTrigger>
          <TabsTrigger value="regional">Regional Impact</TabsTrigger>
          <TabsTrigger value="partners">Top Partners</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="mt-6 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="size-5 text-[var(--bhamasha-primary-vibrant)]" />
                  Impact Summary
                </CardTitle>
                <CardDescription>Overall social impact metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Users className="size-4 text-blue-600" />
                      <span className="text-sm font-medium">
                        Total People Helped
                      </span>
                    </div>
                    <span className="text-lg font-bold text-blue-600">
                      {impactMetrics.totalPeopleImpacted.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Package className="size-4 text-green-600" />
                      <span className="text-sm font-medium">
                        Total Meals Distributed
                      </span>
                    </div>
                    <span className="text-lg font-bold text-green-600">
                      {impactMetrics.totalMealsServed.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Video className="size-4 text-purple-600" />
                      <span className="text-sm font-medium">
                        Impact Stories Documented
                      </span>
                    </div>
                    <span className="text-lg font-bold text-purple-600">
                      {impactMetrics.totalVideosCreated}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="size-5 text-[var(--bhamasha-primary-vibrant)]" />
                  Impact Distribution
                </CardTitle>
                <CardDescription>Breakdown by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Food Security</span>
                      <span className="text-sm font-medium">45%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-green-600 to-emerald-600 w-[45%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Community Reach</span>
                      <span className="text-sm font-medium">30%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-600 w-[30%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Sustainability</span>
                      <span className="text-sm font-medium">15%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-600 to-pink-600 w-[15%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Economic Impact</span>
                      <span className="text-sm font-medium">10%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-orange-600 to-red-600 w-[10%]"></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Monthly Trends Tab */}
        <TabsContent value="monthly" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Impact Trends</CardTitle>
              <CardDescription>Month-over-month impact growth</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {monthlyImpact.map((month, index) => (
                  <motion.div
                    key={month.month}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.03 }}
                    className="flex items-center gap-4 p-3 border rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="w-16 text-sm font-medium text-muted-foreground">
                      {month.month}
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <Users className="size-4 text-blue-600" />
                        <span className="text-sm">
                          {month.people.toLocaleString()} people
                        </span>
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-600 to-cyan-600"
                            style={{ width: `${(month.people / 2000) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Package className="size-4 text-green-600" />
                        <span className="text-sm">
                          {month.meals.toLocaleString()} meals
                        </span>
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-green-600 to-emerald-600"
                            style={{ width: `${(month.meals / 10000) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Regional Impact Tab */}
        <TabsContent value="regional" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Regional Impact Distribution</CardTitle>
              <CardDescription>Impact breakdown across cities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {regionalBreakdown.map((region, index) => (
                  <motion.div
                    key={region.city}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="p-4 border rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-lg">{region.city}</h3>
                      <Badge variant="secondary">{region.percentage}%</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div className="flex items-center gap-2">
                        <Users className="size-4 text-blue-600" />
                        <div>
                          <p className="text-sm text-muted-foreground">
                            People
                          </p>
                          <p className="font-semibold">
                            {region.people.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Package className="size-4 text-green-600" />
                        <div>
                          <p className="text-sm text-muted-foreground">Meals</p>
                          <p className="font-semibold">
                            {region.meals.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)]"
                        style={{ width: `${region.percentage}%` }}
                      ></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Top Partners Tab */}
        <TabsContent value="partners" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Top Restaurant Partners</CardTitle>
              <CardDescription>
                Restaurants with highest contribution
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topRestaurants.map((restaurant, index) => (
                  <motion.div
                    key={restaurant.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-semibold">{restaurant.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {restaurant.meals.toLocaleString()} meals donated
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant={
                        restaurant.impact === "High" ? "default" : "secondary"
                      }
                    >
                      {restaurant.impact} Impact
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
