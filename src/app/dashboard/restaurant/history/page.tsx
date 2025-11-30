"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, UtensilsCrossed, Eye, MoreHorizontal } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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

// Placeholder data
const donations = [
  {
    id: "1",
    date: new Date("2024-01-15T14:30:00"),
    foodType: "Mixed Meal",
    images: ["/images/hero-image.jpg", "/images/hero-image.jpg", "/images/hero-image.jpg"],
    mealsDonated: 50,
    status: "verified" as const,
  },
  {
    id: "2",
    date: new Date("2024-01-14T10:15:00"),
    foodType: "Rice & Sabzi",
    images: ["/images/hero-image.jpg", "/images/hero-image.jpg"],
    mealsDonated: 30,
    status: "delivered" as const,
  },
  {
    id: "3",
    date: new Date("2024-01-13T16:45:00"),
    foodType: "Chapati",
    images: ["/images/hero-image.jpg"],
    mealsDonated: 75,
    status: "verified" as const,
  },
  {
    id: "4",
    date: new Date("2024-01-12T09:20:00"),
    foodType: "Dairy",
    images: ["/images/hero-image.jpg", "/images/hero-image.jpg"],
    mealsDonated: 25,
    status: "picked" as const,
  },
  {
    id: "5",
    date: new Date("2024-01-11T13:00:00"),
    foodType: "Bakery",
    images: ["/images/hero-image.jpg"],
    mealsDonated: 40,
    status: "pending" as const,
  },
  {
    id: "6",
    date: new Date("2024-01-10T11:30:00"),
    foodType: "Mixed Meal",
    images: ["/images/hero-image.jpg", "/images/hero-image.jpg", "/images/hero-image.jpg"],
    mealsDonated: 60,
    status: "verified" as const,
  },
  {
    id: "7",
    date: new Date("2024-01-09T15:00:00"),
    foodType: "Rice",
    images: ["/images/hero-image.jpg"],
    mealsDonated: 35,
    status: "delivered" as const,
  },
  {
    id: "8",
    date: new Date("2024-01-08T12:00:00"),
    foodType: "Sabzi",
    images: ["/images/hero-image.jpg", "/images/hero-image.jpg"],
    mealsDonated: 45,
    status: "verified" as const,
  },
];

const statusConfig = {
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

export default function DonationHistoryPage() {
  return (
    <div className="space-y-6">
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
                      <TableHead className="font-semibold">Meals Donated</TableHead>
                      <TableHead className="font-semibold">Status</TableHead>
                      <TableHead className="font-semibold text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {donations.map((donation, index) => {
                      const status = statusConfig[donation.status];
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
                                {donation.date.toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {donation.date.toLocaleTimeString("en-IN", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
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
                                {donation.mealsDonated}
                              </span>
                            </div>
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
                                  <span className="hidden md:inline">View Impact</span>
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
                                  <DropdownMenuItem>View Details</DropdownMenuItem>
                                  <DropdownMenuItem>Download Receipt</DropdownMenuItem>
                                  <DropdownMenuItem>Share Impact</DropdownMenuItem>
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

            {/* Mobile View - Cards */}
            <div className="md:hidden mt-6 space-y-4">
              {donations.map((donation) => {
                const status = statusConfig[donation.status];
                return (
                  <Card key={donation.id} className="border-border/50">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-semibold text-foreground">{donation.foodType}</p>
                          <p className="text-sm text-muted-foreground">
                            {donation.date.toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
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
                          <span className="text-sm font-medium">{donation.mealsDonated} meals</span>
                        </div>
                      </div>

                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="w-full border-[var(--bhamasha-primary-vibrant)] text-[var(--bhamasha-primary-vibrant)]"
                      >
                        <Link
                          href={`/dashboard/restaurant/impact?donation=${donation.id}`}
                          className="flex items-center justify-center gap-2"
                        >
                          <Eye className="size-4" />
                          View Impact
                        </Link>
                      </Button>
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
