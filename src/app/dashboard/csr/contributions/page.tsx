"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import jsPDF from "jspdf";
import {
  DollarSign,
  TrendingUp,
  Download,
  Calendar,
  CreditCard,
  Receipt,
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
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

type ContributionStats = {
  totalContributed: number;
  thisYear: number;
  thisMonth: number;
  averageMonthly: number;
};

type Contribution = {
  id: string;
  date: string;
  description: string;
  amount: number;
  transactionRef: string;
  paymentMethod: string;
  status: string;
};

export default function CSRContributionsPage() {
  const [stats, setStats] = useState<ContributionStats>({
    totalContributed: 0,
    thisYear: 0,
    thisMonth: 0,
    averageMonthly: 0,
  });
  const [contributionHistory, setContributionHistory] = useState<
    Contribution[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTransaction, setSelectedTransaction] =
    useState<Contribution | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isAddFundsOpen, setIsAddFundsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fundForm, setFundForm] = useState({
    amount: "",
    paymentMethod: "bank_transfer",
    transactionRef: "",
    description: "",
  });

  useEffect(() => {
    fetchContributions();
  }, []);

  const fetchContributions = async () => {
    try {
      const response = await fetch("/api/csr/contributions");

      if (!response.ok) {
        throw new Error("Failed to fetch contributions");
      }

      const data = await response.json();

      setStats(
        data.stats || {
          totalContributed: 0,
          thisYear: 0,
          thisMonth: 0,
          averageMonthly: 0,
        }
      );

      setContributionHistory(data.contributions || []);
      setIsLoading(false);
    } catch (error) {
      console.error("Failed to fetch contributions:", error);
      setIsLoading(false);
    }
  };

  const openTransactionDetails = (transaction: Contribution) => {
    setSelectedTransaction(transaction);
    setIsDetailsOpen(true);
  };

  const downloadReceipt = (transaction: Contribution) => {
    // Check if transaction is approved
    if (
      transaction.status !== "approved" &&
      transaction.status !== "completed"
    ) {
      toast.error("Receipt Not Available", {
        description:
          "This transaction must be approved by admin before you can download the receipt.",
      });
      return;
    }

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // Generate meaningful receipt number
    // Format: BH-CSR-YYYYMMDD-XXXXX
    // BH = Bhamasha, CSR = CSR Payment, Date, Last 5 chars of transaction ID
    const transactionDate = new Date(transaction.date);
    const year = transactionDate.getFullYear();
    const month = String(transactionDate.getMonth() + 1).padStart(2, "0");
    const day = String(transactionDate.getDate()).padStart(2, "0");
    const idSuffix = transaction.id.slice(-5).toUpperCase();
    const receiptNumber = `BH-CSR-${year}${month}${day}-${idSuffix}`;

    // Colors
    const primaryColor = [230, 95, 0]; // Bhamasha orange
    const darkGray = [51, 51, 51];
    const lightGray = [128, 128, 128];
    const successColor = [34, 197, 94];
    const [pR, pG, pB] = primaryColor;
    const [dR, dG, dB] = darkGray;
    const [lR, lG, lB] = lightGray;
    const [sR, sG, sB] = successColor;

    // Header with orange background
    doc.setFillColor(pR, pG, pB);
    doc.rect(0, 0, pageWidth, 35, "F");

    // Logo/Brand name
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("BHAMASHA", 20, 15);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Feeding Communities Across India", 20, 22);

    // Receipt title
    doc.setFillColor(245, 245, 245);
    doc.rect(0, 35, pageWidth, 15, "F");
    doc.setTextColor(dR, dG, dB);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("PAYMENT RECEIPT", pageWidth / 2, 44, { align: "center" });

    // Receipt number and date box
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(200, 200, 200);
    doc.roundedRect(20, 55, pageWidth - 40, 20, 3, 3, "FD");

    doc.setFontSize(10);
    doc.setTextColor(dR, dG, dB);
    doc.setFont("helvetica", "bold");
    doc.text("Receipt No:", 25, 63);
    doc.setFont("helvetica", "normal");
    doc.text(receiptNumber, 25, 69);

    doc.setFont("helvetica", "bold");
    doc.text("Date:", pageWidth - 80, 63);
    doc.setFont("helvetica", "normal");
    const formattedDate = new Date(transaction.date).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
    doc.text(formattedDate, pageWidth - 80, 69);

    // Transaction details section
    let yPos = 90;

    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(pR, pG, pB);
    doc.text("Transaction Details", 20, yPos);

    // Details box
    yPos += 5;
    doc.setDrawColor(230, 95, 0);
    doc.setLineWidth(0.5);
    doc.line(20, yPos, pageWidth - 20, yPos);

    yPos += 10;
    const details = [
      { label: "Description", value: transaction.description },
      { label: "Payment Method", value: transaction.paymentMethod },
      { label: "Transaction Reference", value: transaction.transactionRef },
      { label: "Status", value: transaction.status.toUpperCase() },
    ];

    doc.setFontSize(10);
    details.forEach((detail) => {
      doc.setTextColor(lR, lG, lB);
      doc.setFont("helvetica", "normal");
      doc.text(detail.label, 25, yPos);

      doc.setTextColor(dR, dG, dB);
      doc.setFont("helvetica", "bold");

      if (detail.label === "Status") {
        if (transaction.status === "completed") {
          doc.setTextColor(sR, sG, sB);
        }
      }

      doc.text(detail.value, 90, yPos);
      yPos += 8;
    });

    // Amount section with highlight
    yPos += 10;
    doc.setFillColor(254, 243, 199); // Light orange background
    doc.roundedRect(20, yPos - 5, pageWidth - 40, 20, 3, 3, "F");

    doc.setFontSize(12);
    doc.setTextColor(dR, dG, dB);
    doc.setFont("helvetica", "bold");
    doc.text("Amount Paid:", 25, yPos + 5);

    doc.setFontSize(18);
    doc.setTextColor(pR, pG, pB);
    doc.setFont("helvetica", "bold");
    doc.text(
      `₹${transaction.amount.toLocaleString("en-IN")}`,
      pageWidth - 25,
      yPos + 5,
      { align: "right" }
    );

    // Footer section
    yPos = pageHeight - 60;

    doc.setFillColor(pR, pG, pB);
    doc.rect(0, yPos, pageWidth, 1, "F");

    yPos += 10;
    doc.setFontSize(11);
    doc.setTextColor(dR, dG, dB);
    doc.setFont("helvetica", "bold");
    doc.text("Thank you for your contribution!", pageWidth / 2, yPos, {
      align: "center",
    });

    yPos += 8;
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(lR, lG, lB);
    doc.text(
      "Your support helps feed communities across India.",
      pageWidth / 2,
      yPos,
      { align: "center" }
    );

    // Contact information
    yPos += 15;
    doc.setFontSize(8);
    doc.text(
      "For queries, contact: support@bhamasha.org",
      pageWidth / 2,
      yPos,
      {
        align: "center",
      }
    );

    yPos += 5;
    doc.text(
      `Generated on: ${new Date().toLocaleString("en-IN")}`,
      pageWidth / 2,
      yPos,
      { align: "center" }
    );

    // Bottom border
    doc.setFillColor(pR, pG, pB);
    doc.rect(0, pageHeight - 5, pageWidth, 5, "F");

    // Save the PDF
    const fileName = `Bhamasha-Receipt-${receiptNumber}.pdf`;
    doc.save(fileName);

    toast.success("Receipt Downloaded", {
      description: `Receipt ${receiptNumber} has been downloaded`,
    });
  };

  const handleAddFunds = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/csr/add-funds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: parseFloat(fundForm.amount),
          paymentMethod: fundForm.paymentMethod,
          transactionRef: fundForm.transactionRef,
          description: fundForm.description || "Fund deposit",
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to add funds");
      }

      toast.success("Funds Added Successfully", {
        description: `₹${fundForm.amount} has been added to your account`,
      });

      // Reset form and close dialog
      setFundForm({
        amount: "",
        paymentMethod: "bank_transfer",
        transactionRef: "",
        description: "",
      });
      setIsAddFundsOpen(false);

      // Refresh contributions
      fetchContributions();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to add funds"
      );
    } finally {
      setIsSubmitting(false);
    }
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
      {/* Transaction Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent>
          {selectedTransaction && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Receipt className="size-5 text-[var(--bhamasha-primary-vibrant)]" />
                  Transaction Details
                </DialogTitle>
                <DialogDescription>
                  Transaction Reference: {selectedTransaction.transactionRef}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="font-medium">
                      {new Date(selectedTransaction.date).toLocaleDateString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        }
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Amount</p>
                    <p className="font-medium text-green-600">
                      ₹{selectedTransaction.amount.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Payment Method
                    </p>
                    <p className="font-medium">
                      {selectedTransaction.paymentMethod}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <Badge
                      variant={
                        selectedTransaction.status === "completed"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {selectedTransaction.status}
                    </Badge>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    Description
                  </p>
                  <p className="font-medium">
                    {selectedTransaction.description}
                  </p>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => downloadReceipt(selectedTransaction)}
                    disabled={
                      selectedTransaction.status !== "approved" &&
                      selectedTransaction.status !== "completed"
                    }
                  >
                    <Download className="size-4 mr-2" />
                    Download Receipt
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setIsDetailsOpen(false)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Funds Dialog */}
      <Dialog open={isAddFundsOpen} onOpenChange={setIsAddFundsOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Funds</DialogTitle>
            <DialogDescription>
              Deposit funds to your Bhamasha CSR account
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddFunds} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (₹)</Label>
              <Input
                id="amount"
                type="number"
                min="1"
                step="0.01"
                placeholder="Enter amount"
                value={fundForm.amount}
                onChange={(e) =>
                  setFundForm({ ...fundForm, amount: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="paymentMethod">Payment Method</Label>
              <Select
                value={fundForm.paymentMethod}
                onValueChange={(value) =>
                  setFundForm({ ...fundForm, paymentMethod: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                  <SelectItem value="upi">UPI</SelectItem>
                  <SelectItem value="cheque">Cheque</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="transactionRef">Transaction Reference</Label>
              <Input
                id="transactionRef"
                placeholder="Enter transaction ID"
                value={fundForm.transactionRef}
                onChange={(e) =>
                  setFundForm({ ...fundForm, transactionRef: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Input
                id="description"
                placeholder="Purpose of deposit"
                value={fundForm.description}
                onChange={(e) =>
                  setFundForm({ ...fundForm, description: e.target.value })
                }
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setIsAddFundsOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Add Funds"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              My Contributions
            </h1>
            <p className="text-muted-foreground mt-1">
              View your donation history and impact summary
            </p>
          </div>
          <Button onClick={() => setIsAddFundsOpen(true)}>
            <DollarSign className="size-4 mr-2" />
            Add Funds
          </Button>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: "Total Contributed",
            value: `₹${stats.totalContributed.toLocaleString()}`,
            icon: TrendingUp,
            color:
              "from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)]",
            description: "All time contributions",
          },
          {
            title: "This Year",
            value: `₹${stats.thisYear.toLocaleString()}`,
            icon: Calendar,
            color: "from-blue-600 to-cyan-600",
            description: `${new Date().getFullYear()} contributions`,
          },
          {
            title: "This Month",
            value: `₹${stats.thisMonth.toLocaleString()}`,
            icon: CreditCard,
            color: "from-purple-600 to-pink-600",
            description: `${new Date().toLocaleString("en-US", {
              month: "long",
            })} ${new Date().getFullYear()}`,
          },
        ].map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">
                      {metric.title}
                    </p>
                    <p className="text-2xl font-bold">{metric.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {metric.description}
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

      {/* Contributions Tabs */}
      <Tabs defaultValue="history" className="w-full">
        <TabsList className="grid w-full grid-cols-1">
          <TabsTrigger value="history">Contribution History</TabsTrigger>
        </TabsList>

        {/* History Tab */}
        <TabsContent value="history" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Past Contributions</CardTitle>
              <CardDescription>
                Complete history of your CSR contributions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Transaction Ref</TableHead>
                    <TableHead>Payment Method</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {contributionHistory.map((contribution, index) => (
                    <motion.tr
                      key={contribution.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="cursor-pointer hover:bg-muted/50"
                      onClick={() => openTransactionDetails(contribution)}
                    >
                      <TableCell>
                        {new Date(contribution.date).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </TableCell>
                      <TableCell className="font-medium">
                        {contribution.description}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {contribution.transactionRef}
                      </TableCell>
                      <TableCell>{contribution.paymentMethod}</TableCell>
                      <TableCell className="text-right font-semibold text-green-600">
                        ₹{contribution.amount.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            contribution.status === "received"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {contribution.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            downloadReceipt(contribution);
                          }}
                          disabled={
                            contribution.status !== "approved" &&
                            contribution.status !== "completed"
                          }
                        >
                          <Download className="size-4" />
                        </Button>
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
