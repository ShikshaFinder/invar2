"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DollarSign,
  TrendingUp,
  Download,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  BarChart3,
  Sparkles,
  IndianRupee,
  Award,
  Receipt,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface EarningsData {
  metrics: {
    totalEarned: number;
    withdrawableBalance: number;
    thisMonth: number;
    pendingAmount: number;
    totalPayments: number;
    completedPayments: number;
  };
  payments: Array<{
    id: string;
    amount: number;
    paymentDate: string;
    paymentMethod: string;
    transactionRef: string | null;
    description: string | null;
    status: string;
    csrPartner: {
      companyName: string;
      contactEmail: string;
    } | null;
    createdAt: string;
  }>;
  monthlyTrend: Array<{
    month: string;
    amount: number;
  }>;
}

export default function EarningsPage() {
  const [earningsData, setEarningsData] = useState<EarningsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchEarningsData();
    // Refresh every 30 seconds
    const interval = setInterval(fetchEarningsData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchEarningsData = async () => {
    try {
      const response = await fetch("/api/restaurant/earnings");
      if (!response.ok) {
        throw new Error("Failed to fetch earnings data");
      }
      const data = await response.json();
      setEarningsData(data);
      setError(null);
    } catch (err) {
      console.error("Error fetching earnings:", err);
      setError("Failed to load earnings data");
    } finally {
      setIsLoading(false);
    }
  };

  const exportToCSV = () => {
    if (!earningsData) return;

    const csvData = earningsData.payments.map((payment) => ({
      Date: new Date(payment.paymentDate).toLocaleDateString("en-IN"),
      Description: payment.description || "Payment from Bhamasha",
      Amount: payment.amount,
      "Payment Method": payment.paymentMethod || "N/A",
      Status: payment.status,
      "Transaction Ref": payment.transactionRef || "N/A",
    }));

    const headers = Object.keys(csvData[0] || {});
    const csv = [
      headers.join(","),
      ...csvData.map((row) =>
        headers.map((header) => row[header as keyof typeof row]).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `earnings-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
  };

  if (error) {
    return (
      <div className="flex items-center justify-center h-96">
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-6 flex items-center gap-4">
            <AlertCircle className="size-8 text-red-500" />
            <div>
              <p className="font-semibold text-red-900">
                Error loading earnings
              </p>
              <p className="text-sm text-red-700">{error}</p>
              <Button
                onClick={fetchEarningsData}
                variant="outline"
                size="sm"
                className="mt-2"
              >
                Retry
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Hero Section with Live Stats */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--bhamasha-primary-vibrant)] via-[var(--bhamasha-blue)] to-[var(--bhamasha-purple)] p-8 text-white shadow-2xl"
      >
        <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-10" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="size-8 animate-pulse" />
            <h1 className="text-3xl md:text-4xl font-bold">
              Earnings Overview
            </h1>
          </div>
          <p className="text-white/90 text-lg mb-6">
            Track payments received from Bhamasha for your food donations
          </p>
          <div className="flex items-center gap-4 text-sm flex-wrap">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <Clock className="size-4" />
              <span>Updated just now</span>
            </div>
            {earningsData && (
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <CheckCircle2 className="size-4" />
                <span>
                  {earningsData.metrics.completedPayments} payments completed
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {[
          {
            title: "Total Earned",
            value: earningsData?.metrics.totalEarned || 0,
            icon: DollarSign,
            color:
              "from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)]",
            description: "All time earnings from donations",
            trend: null,
          },
          {
            title: "This Month",
            value: earningsData?.metrics.thisMonth || 0,
            icon: TrendingUp,
            color: "from-[var(--bhamasha-purple)] to-[var(--bhamasha-blue)]",
            description: "Current month earnings",
            trend: null,
          },
          {
            title: "Total Payments",
            value: earningsData?.metrics.completedPayments || 0,
            icon: Receipt,
            color:
              "from-[var(--bhamasha-green)] to-[var(--bhamasha-primary-vibrant)]",
            description: "Payments received",
            trend: null,
            isCount: true,
          },
        ].map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="hover:shadow-xl transition-all duration-300 border-border/50 overflow-hidden group">
              <CardContent className="p-6 relative">
                <div
                  className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"
                  style={{
                    background: `linear-gradient(to bottom right, var(--bhamasha-primary-vibrant), var(--bhamasha-blue))`,
                  }}
                />

                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1 font-medium">
                      {metric.title}
                    </p>
                    {isLoading ? (
                      <Skeleton className="h-10 w-32" />
                    ) : (
                      <motion.p
                        className="text-3xl md:text-4xl font-bold text-foreground flex items-center gap-1"
                        initial={{ scale: 0.5 }}
                        animate={{ scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 200,
                          delay: index * 0.1,
                        }}
                      >
                        {!metric.isCount && <IndianRupee className="size-6" />}
                        {metric.value.toLocaleString("en-IN")}
                      </motion.p>
                    )}
                    <div className="flex items-center gap-2 mt-2">
                      <p className="text-xs text-muted-foreground">
                        {metric.description}
                      </p>
                      {metric.trend && (
                        <Badge
                          variant="outline"
                          className="text-green-600 border-green-200 bg-green-50"
                        >
                          {metric.trend}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <metric.icon className="size-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Impact Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card className="bg-gradient-to-br from-[var(--bhamasha-primary-soft)] to-white border-[var(--bhamasha-primary-vibrant)]/20 overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="size-6 text-[var(--bhamasha-primary-vibrant)]" />
              Your Impact Through Bhamasha
            </CardTitle>
            <CardDescription>
              Monetary rewards for your generous food donations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-border/50">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    Total Contributions
                  </p>
                  <p className="text-2xl font-bold text-foreground">
                    {earningsData?.metrics.totalPayments || 0} donations
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground mb-1">
                    Total Earnings
                  </p>
                  <p className="text-2xl font-bold text-foreground flex items-center justify-end gap-1">
                    <IndianRupee className="size-5" />
                    {(earningsData?.metrics.totalEarned || 0).toLocaleString(
                      "en-IN"
                    )}
                  </p>
                </div>
              </div>
              <div className="text-sm text-muted-foreground space-y-2 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="flex items-center gap-2 font-medium text-blue-900">
                  <CheckCircle2 className="size-4 text-blue-600" />
                  How it works
                </p>
                <ul className="ml-6 space-y-1 text-blue-800">
                  <li>• You donate surplus food through Bhamasha platform</li>
                  <li>
                    • Bhamasha partners with CSR organizations for funding
                  </li>
                  <li>
                    • You receive payments from Bhamasha for your contribution
                  </li>
                  <li>
                    • Together, we reduce food waste and feed those in need
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Earnings History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Calendar className="size-6 text-[var(--bhamasha-primary-vibrant)]" />
                  Payment History
                </CardTitle>
                <CardDescription>
                  Complete history of all payments received
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={exportToCSV}
                disabled={!earningsData || earningsData.payments.length === 0}
                className="border-[var(--bhamasha-primary-vibrant)] text-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-soft)] hover:border-[var(--bhamasha-primary-vibrant)]"
              >
                <Download className="mr-2 size-4" />
                Export CSV
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : !earningsData || earningsData.payments.length === 0 ? (
              <div className="text-center py-12">
                <BarChart3 className="size-16 mx-auto text-muted-foreground/30 mb-4" />
                <p className="text-muted-foreground font-medium">
                  No payments yet
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Your payment history will appear here once you start receiving
                  payments
                </p>
              </div>
            ) : (
              <div className="rounded-lg border border-border overflow-hidden">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-[var(--bhamasha-primary-soft)]/30">
                        <TableHead className="font-semibold">
                          Date & Time
                        </TableHead>
                        <TableHead className="font-semibold">
                          Transaction Details
                        </TableHead>
                        <TableHead className="font-semibold text-right">
                          Amount
                        </TableHead>
                        <TableHead className="font-semibold text-center">
                          Status
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <AnimatePresence>
                        {earningsData.payments.map((payment, index) => (
                          <motion.tr
                            key={payment.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            className="border-b border-border hover:bg-[var(--bhamasha-primary-soft)]/20 transition-colors"
                          >
                            <TableCell>
                              <div className="flex flex-col">
                                <span className="font-medium text-foreground">
                                  {new Date(
                                    payment.paymentDate
                                  ).toLocaleDateString("en-IN", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  })}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {new Date(
                                    payment.paymentDate
                                  ).toLocaleTimeString("en-IN", {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-col">
                                <span className="text-foreground font-medium">
                                  {payment.description ||
                                    "Payment from Bhamasha"}
                                </span>
                                <div className="flex items-center gap-2 mt-1">
                                  {payment.transactionRef && (
                                    <span className="text-xs text-muted-foreground">
                                      Ref: {payment.transactionRef}
                                    </span>
                                  )}
                                  {payment.paymentMethod && (
                                    <Badge
                                      variant="outline"
                                      className="text-xs"
                                    >
                                      {payment.paymentMethod}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="text-right">
                              <span className="font-bold text-foreground text-lg flex items-center justify-end gap-1">
                                <IndianRupee className="size-4" />
                                {payment.amount.toLocaleString("en-IN")}
                              </span>
                            </TableCell>
                            <TableCell className="text-center">
                              <Badge
                                className={
                                  payment.status === "completed"
                                    ? "bg-green-100 text-green-800 border-green-200"
                                    : payment.status === "pending"
                                    ? "bg-yellow-100 text-yellow-800 border-yellow-200"
                                    : "bg-gray-100 text-gray-800 border-gray-200"
                                }
                              >
                                {payment.status === "completed" && (
                                  <CheckCircle2 className="size-3 mr-1 inline" />
                                )}
                                {payment.status === "completed"
                                  ? "Completed"
                                  : payment.status === "pending"
                                  ? "Pending"
                                  : payment.status}
                              </Badge>
                            </TableCell>
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
