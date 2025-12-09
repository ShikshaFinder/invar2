"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { jsPDF } from "jspdf";
import {
  Calendar,
  UtensilsCrossed,
  Eye,
  MoreHorizontal,
  Info,
  Download,
  IndianRupee,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

type DonationStatus = "pending" | "picked" | "delivered" | "verified" | string;

type Donation = {
  id: string;
  createdAt: string;
  foodType: string;
  images: string[];
  peopleCount: number;
  status: DonationStatus;
  weightKg?: number | null;
  pickupReadyTime?: string | null;
  comments?: string | null;
  expectedAmount?: number | null;
  negotiatedAmount?: number | null;
  finalAmount?: number | null;
  paymentStatus?: string;
  negotiationResponse?: string | null;
  negotiationNote?: string | null;
};

const statusConfig: Record<
  DonationStatus,
  {
    label: string;
    className: string;
  }
> = {
  pending: {
    label: "Pending Pickup",
    className: "bg-yellow-100 text-yellow-800 border-yellow-200",
  },
  picked: {
    label: "Picked",
    className: "bg-blue-100 text-blue-800 border-blue-200",
  },
  delivered: {
    label: "Delivered",
    className: "bg-purple-100 text-purple-800 border-purple-200",
  },
  verified: {
    label: "Verified",
    className: "bg-green-100 text-green-800 border-green-200",
  },
};

function getStatusConfig(status: DonationStatus) {
  return statusConfig[status] ?? statusConfig["pending"];
}

function formatDateTime(iso: string | null | undefined) {
  if (!iso) return { date: "-", time: "-" };
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { date: "-", time: "-" };

  const date = d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const time = d.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return { date, time };
}

export default function DonationHistoryPage() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [restaurantName, setRestaurantName] =
    useState<string>("Your Restaurant");

  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(
    null
  );
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  useEffect(() => {
    const loadDonations = async () => {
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

        setDonations(json.donations);

        // Fetch restaurant name for receipts
        try {
          const settingsRes = await fetch("/api/restaurant/settings");
          if (settingsRes.ok) {
            const settingsJson = await settingsRes.json();
            if (settingsJson.success && settingsJson.restaurant?.name) {
              setRestaurantName(settingsJson.restaurant.name);
            }
          }
        } catch (e) {
          console.error("[RESTAURANT_NAME_FETCH_ERROR]", e);
        }
      } catch (err) {
        console.error("[DONATION_HISTORY_FETCH_ERROR]", err);
        setError("Unable to load donation history right now.");
      } finally {
        setIsLoading(false);
      }
    };

    loadDonations();
  }, []);

  const openDetails = (donation: Donation) => {
    setSelectedDonation(donation);
    setIsDetailsOpen(true);
  };

  const closeDetails = () => {
    setIsDetailsOpen(false);
    setSelectedDonation(null);
  };

  const handleNegotiationResponse = async (
    donationId: string,
    response: "approved" | "rejected"
  ) => {
    try {
      const res = await fetch("/api/restaurant/donations/respond", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: donationId,
          response: response,
        }),
      });

      const data = await res.json();
      if (data.success) {
        // Refresh donations
        const refreshRes = await fetch("/api/restaurant/food-upload", {
          method: "GET",
          cache: "no-store",
        });
        const refreshData = await refreshRes.json();
        if (refreshData.success) {
          setDonations(refreshData.donations);
        }
        alert(
          response === "approved"
            ? "Negotiated amount approved!"
            : "Negotiated amount rejected."
        );
      } else {
        alert(data.error || "Failed to respond to negotiation");
      }
    } catch (error) {
      console.error("Error responding to negotiation:", error);
      alert("Error responding to negotiation");
    }
  };

  const generateReceipt = (donation: Donation) => {
    const doc = new jsPDF();

    // Header - Company/Restaurant Name
    doc.setFontSize(22);
    doc.setTextColor(40, 167, 69);
    doc.text("Bhamasha Food Donation", 105, 20, { align: "center" });

    doc.setFontSize(16);
    doc.setTextColor(60, 60, 60);
    doc.text(restaurantName, 105, 30, { align: "center" });

    // Receipt Title
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("Donation Receipt", 105, 45, { align: "center" });

    // Horizontal line
    doc.setDrawColor(200, 200, 200);
    doc.line(20, 50, 190, 50);

    // Donation Details
    let yPos = 65;
    doc.setFontSize(11);
    doc.setTextColor(80, 80, 80);

    // Receipt ID
    doc.text("Receipt ID:", 20, yPos);
    doc.setTextColor(0, 0, 0);
    doc.text(donation.id.substring(0, 12).toUpperCase(), 70, yPos);
    yPos += 10;

    // Date
    const { date, time } = formatDateTime(donation.createdAt);
    doc.setTextColor(80, 80, 80);
    doc.text("Date & Time:", 20, yPos);
    doc.setTextColor(0, 0, 0);
    doc.text(`${date} at ${time}`, 70, yPos);
    yPos += 10;

    // Food Type
    doc.setTextColor(80, 80, 80);
    doc.text("Food Type:", 20, yPos);
    doc.setTextColor(0, 0, 0);
    doc.text(donation.foodType, 70, yPos);
    yPos += 10;

    // Status
    doc.setTextColor(80, 80, 80);
    doc.text("Status:", 20, yPos);
    doc.setTextColor(0, 0, 0);
    const statusLabel = getStatusConfig(donation.status).label;
    doc.text(statusLabel, 70, yPos);
    yPos += 15;

    // Horizontal line
    doc.setDrawColor(200, 200, 200);
    doc.line(20, yPos, 190, yPos);
    yPos += 10;

    // Impact Section
    doc.setFontSize(13);
    doc.setTextColor(40, 167, 69);
    doc.text("Impact Summary", 20, yPos);
    yPos += 10;

    doc.setFontSize(11);
    doc.setTextColor(80, 80, 80);

    // People Fed
    doc.text("Meals Provided:", 20, yPos);
    doc.setTextColor(0, 0, 0);
    doc.text(`${donation.peopleCount} meals`, 70, yPos);
    yPos += 10;

    // Weight
    if (donation.weightKg) {
      doc.setTextColor(80, 80, 80);
      doc.text("Approximate Weight:", 20, yPos);
      doc.setTextColor(0, 0, 0);
      doc.text(`${donation.weightKg} kg`, 70, yPos);
      yPos += 10;
    }

    // Pickup Time
    if (donation.pickupReadyTime) {
      const pickupTime = formatDateTime(donation.pickupReadyTime);
      doc.setTextColor(80, 80, 80);
      doc.text("Pickup Time:", 20, yPos);
      doc.setTextColor(0, 0, 0);
      doc.text(`${pickupTime.date} at ${pickupTime.time}`, 70, yPos);
      yPos += 10;
    }

    yPos += 5;

    // Comments
    if (donation.comments && donation.comments.trim()) {
      doc.setTextColor(80, 80, 80);
      doc.text("Additional Notes:", 20, yPos);
      yPos += 7;
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      const splitComments = doc.splitTextToSize(donation.comments, 170);
      doc.text(splitComments, 20, yPos);
      yPos += splitComments.length * 5 + 5;
    }

    // Footer
    yPos = 260;
    doc.setDrawColor(200, 200, 200);
    doc.line(20, yPos, 190, yPos);
    yPos += 10;

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(
      "Thank you for your contribution to fighting food waste and hunger.",
      105,
      yPos,
      { align: "center" }
    );
    yPos += 6;
    doc.text(
      "This receipt is generated electronically and does not require a signature.",
      105,
      yPos,
      { align: "center" }
    );

    // Save the PDF
    const fileName = `Bhamasha_Receipt_${donation.id.substring(
      0,
      8
    )}_${date.replace(/\s/g, "_")}.pdf`;
    doc.save(fileName);
  };

  return (
    <div className="space-y-6">
      {/* Details Modal */}
      <Dialog
        open={isDetailsOpen}
        onOpenChange={(open) =>
          open ? setIsDetailsOpen(true) : closeDetails()
        }
      >
        <DialogContent className="max-w-2xl">
          {selectedDonation && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Info className="size-5 text-[var(--bhamasha-primary-vibrant)]" />
                  Donation Details
                </DialogTitle>
                <DialogDescription>
                  Full information about this surplus food donation.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Food Type</p>
                    <p className="text-lg font-semibold text-foreground">
                      {selectedDonation.foodType}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Status</p>
                    <Badge
                      className={`${
                        getStatusConfig(selectedDonation.status).className
                      } border`}
                    >
                      {getStatusConfig(selectedDonation.status).label}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Created At</p>
                    {(() => {
                      const { date, time } = formatDateTime(
                        selectedDonation.createdAt
                      );
                      return (
                        <p className="text-sm font-medium">
                          {date}
                          <span className="block text-xs text-muted-foreground">
                            {time}
                          </span>
                        </p>
                      );
                    })()}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Pickup Time</p>
                    {(() => {
                      const { date, time } = formatDateTime(
                        selectedDonation.pickupReadyTime ?? null
                      );
                      return (
                        <p className="text-sm font-medium">
                          {date}
                          <span className="block text-xs text-muted-foreground">
                            {time}
                          </span>
                        </p>
                      );
                    })()}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Approx. Weight
                    </p>
                    <p className="text-sm font-medium">
                      {selectedDonation.weightKg
                        ? `${selectedDonation.weightKg} kg`
                        : "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Meals Donated
                    </p>
                    <p className="text-sm font-medium flex items-center gap-1">
                      <UtensilsCrossed className="size-4 text-muted-foreground" />
                      {selectedDonation.peopleCount}
                    </p>
                  </div>
                </div>

                {selectedDonation.images.length > 0 && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">Images</p>
                    <div className="grid grid-cols-3 gap-3">
                      {selectedDonation.images.map((img, idx) => (
                        <div
                          key={idx}
                          className="relative w-full aspect-square rounded-lg overflow-hidden bg-muted"
                        >
                          <Image
                            src={img}
                            alt={`Food image ${idx + 1}`}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="text-xs text-muted-foreground mb-1">
                    Comments / Notes
                  </p>
                  <p className="text-sm text-foreground whitespace-pre-wrap border rounded-md p-3 bg-muted/40">
                    {selectedDonation.comments &&
                    selectedDonation.comments.trim().length > 0
                      ? selectedDonation.comments
                      : "No additional notes provided."}
                  </p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Calendar className="size-6 text-[var(--bhamasha-primary-vibrant)]" />
              Donation History
            </CardTitle>
            <CardDescription>
              Track all your food donations and their impact
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-[var(--bhamasha-primary-soft)]/30">
                      <TableHead className="font-semibold">Date</TableHead>
                      <TableHead className="font-semibold">Food Type</TableHead>
                      <TableHead className="font-semibold">Images</TableHead>
                      <TableHead className="font-semibold">
                        Meals Donated
                      </TableHead>
                      <TableHead className="font-semibold">Payment</TableHead>
                      <TableHead className="font-semibold">Status</TableHead>
                      <TableHead className="font-semibold text-right">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isLoading && (
                      <TableRow>
                        <TableCell
                          colSpan={7}
                          className="text-center py-8 text-muted-foreground"
                        >
                          Loading donations...
                        </TableCell>
                      </TableRow>
                    )}

                    {!isLoading && error && (
                      <TableRow>
                        <TableCell
                          colSpan={7}
                          className="text-center py-8 text-destructive"
                        >
                          {error}
                        </TableCell>
                      </TableRow>
                    )}

                    {!isLoading && !error && donations.length === 0 && (
                      <TableRow>
                        <TableCell
                          colSpan={7}
                          className="text-center py-8 text-muted-foreground"
                        >
                          No donations found yet.
                        </TableCell>
                      </TableRow>
                    )}

                    {!isLoading &&
                      !error &&
                      donations.map((donation, index) => {
                        const { date, time } = formatDateTime(
                          donation.createdAt
                        );
                        const status = getStatusConfig(donation.status);
                        const visibleImages = donation.images.slice(0, 3);
                        const remainingImages = donation.images.length - 3;

                        return (
                          <motion.tr
                            key={donation.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            className="border-b border-border hover:bg-[var(--bhamasha-primary-soft)]/20 transition-colors"
                          >
                            <TableCell>
                              <div className="flex flex-col">
                                <span className="font-medium text-foreground">
                                  {date}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {time}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="font-medium text-foreground">
                                {donation.foodType}
                              </span>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <div className="flex -space-x-2">
                                  {visibleImages.map((img, idx) => (
                                    <div
                                      key={idx}
                                      className="relative w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-muted"
                                    >
                                      <Image
                                        src={img}
                                        alt={`Food ${idx + 1}`}
                                        fill
                                        className="object-cover"
                                      />
                                    </div>
                                  ))}
                                </div>
                                {remainingImages > 0 && (
                                  <span className="text-xs text-muted-foreground">
                                    +{remainingImages}
                                  </span>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <UtensilsCrossed className="size-4 text-muted-foreground" />
                                <span className="font-medium text-foreground">
                                  {donation.peopleCount}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              {donation.expectedAmount ||
                              donation.negotiatedAmount ? (
                                <div className="flex flex-col gap-1">
                                  {donation.expectedAmount && (
                                    <div className="flex items-center gap-1 text-sm">
                                      <IndianRupee className="size-3" />
                                      <span>
                                        {donation.expectedAmount.toFixed(2)}
                                      </span>
                                    </div>
                                  )}
                                  {donation.negotiatedAmount && (
                                    <div className="text-xs text-blue-600">
                                      Negotiated: ₹
                                      {donation.negotiatedAmount.toFixed(2)}
                                    </div>
                                  )}
                                  {donation.paymentStatus ===
                                    "pending_approval" && (
                                    <div className="flex gap-1 mt-1">
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-7 px-2 text-xs text-green-600 hover:text-green-700"
                                        onClick={() =>
                                          handleNegotiationResponse(
                                            donation.id,
                                            "approved"
                                          )
                                        }
                                      >
                                        <CheckCircle className="size-3 mr-1" />
                                        Accept
                                      </Button>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-7 px-2 text-xs text-red-600 hover:text-red-700"
                                        onClick={() =>
                                          handleNegotiationResponse(
                                            donation.id,
                                            "rejected"
                                          )
                                        }
                                      >
                                        <XCircle className="size-3 mr-1" />
                                        Reject
                                      </Button>
                                    </div>
                                  )}
                                  {donation.paymentStatus === "approved" && (
                                    <Badge
                                      variant="default"
                                      className="text-xs w-fit"
                                    >
                                      <CheckCircle className="size-3 mr-1" />
                                      Approved
                                    </Badge>
                                  )}
                                  {donation.paymentStatus === "paid" && (
                                    <Badge
                                      variant="default"
                                      className="text-xs w-fit"
                                    >
                                      Paid
                                    </Badge>
                                  )}
                                  {donation.negotiationNote &&
                                    donation.paymentStatus ===
                                      "pending_approval" && (
                                      <div className="text-xs text-muted-foreground italic mt-1">
                                        Note: {donation.negotiationNote}
                                      </div>
                                    )}
                                </div>
                              ) : (
                                <span className="text-muted-foreground text-sm">
                                  -
                                </span>
                              )}
                            </TableCell>
                            <TableCell>
                              <Badge className={`${status.className} border`}>
                                {status.label}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-2">
                                <Button
                                  asChild
                                  variant="ghost"
                                  size="sm"
                                  className="hover:bg-[var(--bhamasha-primary-soft)]"
                                >
                                  <Link
                                    href={`/dashboard/restaurant/impact?donation=${donation.id}`}
                                    className="flex items-center gap-1"
                                  >
                                    <Eye className="size-4" />
                                    <span className="hidden md:inline">
                                      View Impact
                                    </span>
                                  </Link>
                                </Button>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      className="hover:bg-[var(--bhamasha-primary-soft)]"
                                    >
                                      <MoreHorizontal className="size-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem
                                      onClick={() => openDetails(donation)}
                                    >
                                      <Eye className="size-4 mr-2" />
                                      View Details
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={() => generateReceipt(donation)}
                                    >
                                      <Download className="size-4 mr-2" />
                                      Download Receipt
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </TableCell>
                          </motion.tr>
                        );
                      })}
                  </TableBody>
                </Table>
              </div>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden mt-6 space-y-4">
              {!isLoading &&
                !error &&
                donations.map((donation) => {
                  const { date } = formatDateTime(donation.createdAt);
                  const status = getStatusConfig(donation.status);

                  return (
                    <Card key={donation.id} className="border-border/50">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p className="font-semibold text-foreground">
                              {donation.foodType}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {date}
                            </p>
                          </div>
                          <Badge className={`${status.className} border`}>
                            {status.label}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-4 mb-3">
                          <div className="flex -space-x-2">
                            {donation.images.slice(0, 3).map((img, idx) => (
                              <div
                                key={idx}
                                className="relative w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-muted"
                              >
                                <Image
                                  src={img}
                                  alt={`Food ${idx + 1}`}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center gap-2">
                            <UtensilsCrossed className="size-4 text-muted-foreground" />
                            <span className="text-sm font-medium">
                              {donation.peopleCount} meals
                            </span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="flex-1 border-[var(--bhamasha-primary-vibrant)] text-[var(--bhamasha-primary-vibrant)]"
                          >
                            <Link
                              href={`/dashboard/restaurant/impact?donation=${donation.id}`}
                              className="flex items-center justify-center gap-2"
                            >
                              <Eye className="size-4" />
                              View Impact
                            </Link>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="flex-1"
                            onClick={() => openDetails(donation)}
                          >
                            View Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
