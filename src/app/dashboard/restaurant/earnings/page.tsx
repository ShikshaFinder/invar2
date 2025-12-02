"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { DollarSign, Wallet, TrendingUp, Download, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

// Placeholder data
const earnings = {
  totalEarned: 12340,
  withdrawableBalance: 8500,
  thisMonth: 2340,
};

const earningsHistory = [
  {
    id: "1",
    date: new Date("2024-01-15"),
    description: "Food donation - Mixed Meal (50 meals)",
    amount: 500,
    status: "completed" as const,
  },
  {
    id: "2",
    date: new Date("2024-01-14"),
    description: "Food donation - Rice & Sabzi (30 meals)",
    amount: 300,
    status: "completed" as const,
  },
  {
    id: "3",
    date: new Date("2024-01-13"),
    description: "Food donation - Chapati (75 meals)",
    amount: 750,
    status: "completed" as const,
  },
  {
    id: "4",
    date: new Date("2024-01-12"),
    description: "Food donation - Dairy (25 meals)",
    amount: 250,
    status: "pending" as const,
  },
  {
    id: "5",
    date: new Date("2024-01-11"),
    description: "Food donation - Bakery (40 meals)",
    amount: 400,
    status: "completed" as const,
  },
  {
    id: "6",
    date: new Date("2024-01-10"),
    description: "Food donation - Mixed Meal (60 meals)",
    amount: 600,
    status: "completed" as const,
  },
  {
    id: "7",
    date: new Date("2024-01-09"),
    description: "Food donation - Rice (35 meals)",
    amount: 350,
    status: "completed" as const,
  },
  {
    id: "8",
    date: new Date("2024-01-08"),
    description: "Food donation - Sabzi (45 meals)",
    amount: 450,
    status: "completed" as const,
  },
];

export default function EarningsPage() {
  const [isWithdrawDialogOpen, setIsWithdrawDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {[
          {
            title: "Total Earned",
            value: `₹${earnings.totalEarned.toLocaleString()}`,
            icon: DollarSign,
            color: "from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)]",
            bgColor: "bg-[var(--bhamasha-primary-soft)]",
            description: "All time earnings",
          },
          {
            title: "Withdrawable Balance",
            value: `₹${earnings.withdrawableBalance.toLocaleString()}`,
            icon: Wallet,
            color: "from-[var(--bhamasha-green)] to-[var(--bhamasha-primary-vibrant)]",
            bgColor: "bg-[var(--bhamasha-green-soft)]",
            description: "Available for withdrawal",
          },
          {
            title: "This Month",
            value: `₹${earnings.thisMonth.toLocaleString()}`,
            icon: TrendingUp,
            color: "from-[var(--bhamasha-purple)] to-[var(--bhamasha-blue)]",
            bgColor: "bg-[var(--bhamasha-purple-soft)]",
            description: "Earnings this month",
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
                <div className="flex items-center justify-between mb-4">
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">{metric.title}</p>
                    <p className="text-2xl md:text-3xl font-bold text-foreground">
                      {metric.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{metric.description}</p>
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

      {/* Withdraw Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="bg-gradient-to-br from-[var(--bhamasha-green-soft)] to-white border-[var(--bhamasha-green)]/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="size-5 text-[var(--bhamasha-green)]" />
              Withdraw Earnings
            </CardTitle>
            <CardDescription>
              Transfer your earnings to your bank account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-2xl font-bold text-foreground mb-1">
                  ₹{earnings.withdrawableBalance.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">
                  Available for withdrawal
                </p>
              </div>
              <Dialog open={isWithdrawDialogOpen} onOpenChange={setIsWithdrawDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-[var(--bhamasha-green)] to-[var(--bhamasha-primary-vibrant)] hover:from-[var(--bhamasha-green)] hover:to-[var(--bhamasha-primary-deep)] text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Wallet className="mr-2 size-5" />
                    Withdraw Now
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Withdraw Earnings</DialogTitle>
                    <DialogDescription>
                      Enter the amount you want to withdraw to your bank account.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="p-4 rounded-lg bg-[var(--bhamasha-green-soft)] border border-[var(--bhamasha-green)]/20">
                      <p className="text-sm text-muted-foreground mb-1">Available Balance</p>
                      <p className="text-2xl font-bold text-foreground">
                        ₹{earnings.withdrawableBalance.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <p>Withdrawal requests are processed within 3-5 business days.</p>
                      <p className="mt-2">
                        Bank account details can be updated in your settings.
                      </p>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => setIsWithdrawDialogOpen(false)}
                      className="border-border hover:bg-muted"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={() => {
                        alert("Withdrawal request submitted! (This is a placeholder)");
                        setIsWithdrawDialogOpen(false);
                      }}
                      className="bg-gradient-to-r from-[var(--bhamasha-green)] to-[var(--bhamasha-primary-vibrant)] text-white"
                    >
                      Submit Request
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Earnings History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Calendar className="size-6 text-[var(--bhamasha-primary-vibrant)]" />
                  Earnings History
                </CardTitle>
                <CardDescription>
                  Track all your earnings from food donations
                </CardDescription>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                className="border-[var(--bhamasha-primary-vibrant)] text-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-soft)] hover:border-[var(--bhamasha-primary-vibrant)]"
              >
                <Download className="mr-2 size-4" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-[var(--bhamasha-primary-soft)]/30">
                      <TableHead className="font-semibold">Date</TableHead>
                      <TableHead className="font-semibold">Description</TableHead>
                      <TableHead className="font-semibold text-right">Amount</TableHead>
                      <TableHead className="font-semibold text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {earningsHistory.map((earning, index) => (
                      <motion.tr
                        key={earning.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="border-b border-border hover:bg-[var(--bhamasha-primary-soft)]/20 transition-colors"
                      >
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-medium text-foreground">
                              {earning.date.toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {earning.date.toLocaleTimeString("en-IN", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-foreground">{earning.description}</span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="font-semibold text-foreground">
                            ₹{earning.amount.toLocaleString()}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge
                            className={
                              earning.status === "completed"
                                ? "bg-green-100 text-green-800 border-green-200"
                                : "bg-yellow-100 text-yellow-800 border-yellow-200"
                            }
                          >
                            {earning.status === "completed" ? "Completed" : "Pending"}
                          </Badge>
                        </TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
