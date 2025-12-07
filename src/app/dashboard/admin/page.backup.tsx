"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Building2,
  Users,
  MessageSquare,
  Handshake,
  Package,
  CheckCircle2,
  XCircle,
  Clock,
  TrendingUp,
  Eye,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Loader2,
  AlertCircle,
} from "lucide-react";

type Restaurant = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  city: string | null;
  address: string | null;
  createdAt: string;
  owner: {
    name: string | null;
    email: string;
  };
  totalDonations: number;
  verifiedDonations: number;
  pendingDonations: number;
};

type Donation = {
  id: string;
  foodType: string;
  weightKg: number;
  peopleCount: number;
  status: string;
  createdAt: string;
  restaurant: {
    name: string;
    email: string;
    city: string | null;
  };
};

type OnboardingRequest = {
  id: string;
  businessName: string;
  businessType: string;
  city: string;
  contactPerson: string;
  phone: string;
  email: string;
  dailySurplus: string;
  status: string;
  createdAt: string;
};

type CSRInquiry = {
  id: string;
  companyName: string;
  contactPersonName: string;
  workEmail: string;
  phone: string;
  csrBudgetRange: string;
  city: string;
  status: string;
  createdAt: string;
  message: string;
};

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  organization: string | null;
  messageType: string;
  message: string;
  status: string;
  createdAt: string;
};

export default function AdminDashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [stats, setStats] = useState({
    totalRestaurants: 0,
    totalDonations: 0,
    pendingOnboarding: 0,
    contactMessages: 0,
    csrInquiries: 0,
  });

  const [loading, setLoading] = useState(true);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [onboardingRequests, setOnboardingRequests] = useState<
    OnboardingRequest[]
  >([]);
  const [csrInquiries, setCSRInquiries] = useState<CSRInquiry[]>([]);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);

  const [selectedRequest, setSelectedRequest] =
    useState<OnboardingRequest | null>(null);
  const [selectedInquiry, setSelectedInquiry] = useState<CSRInquiry | null>(
    null
  );
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(
    null
  );
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  useEffect(() => {
    if (status === "loading") return;

    if (status === "unauthenticated") {
      router.replace("/signin");
      return;
    }

    if (session?.user?.role !== "ADMIN") {
      router.replace("/dashboard/restaurant");
      return;
    }

    fetchStats();
    fetchRestaurants();
    fetchDonations();
    fetchOnboardingRequests();
    fetchCSRInquiries();
    fetchContactMessages();
  }, [status, session, router]);

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/admin/stats");
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRestaurants = async () => {
    try {
      const res = await fetch("/api/admin/restaurants");
      if (res.ok) {
        const data = await res.json();
        setRestaurants(data.restaurants || []);
      }
    } catch (error) {
      console.error("Failed to fetch restaurants:", error);
    }
  };

  const fetchDonations = async () => {
    try {
      const res = await fetch("/api/admin/donations");
      if (res.ok) {
        const data = await res.json();
        setDonations(data.donations || []);
      }
    } catch (error) {
      console.error("Failed to fetch donations:", error);
    }
  };

  const fetchOnboardingRequests = async () => {
    try {
      const res = await fetch("/api/admin/onboarding-requests");
      if (res.ok) {
        const data = await res.json();
        setOnboardingRequests(data.requests || []);
      }
    } catch (error) {
      console.error("Failed to fetch onboarding requests:", error);
    }
  };

  const fetchCSRInquiries = async () => {
    try {
      const res = await fetch("/api/admin/csr-inquiries");
      if (res.ok) {
        const data = await res.json();
        setCSRInquiries(data.inquiries || []);
      }
    } catch (error) {
      console.error("Failed to fetch CSR inquiries:", error);
    }
  };

  const fetchContactMessages = async () => {
    try {
      const res = await fetch("/api/admin/contact-messages");
      if (res.ok) {
        const data = await res.json();
        setContactMessages(data.messages || []);
      }
    } catch (error) {
      console.error("Failed to fetch contact messages:", error);
    }
  };

  const updateRequestStatus = async (requestId: string, newStatus: string) => {
    try {
      const res = await fetch("/api/admin/onboarding-requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId, status: newStatus }),
      });

      if (res.ok) {
        await fetchOnboardingRequests();
        await fetchStats();
        setIsDetailsOpen(false);
      }
    } catch (error) {
      console.error("Failed to update request status:", error);
    }
  };

  const updateInquiryStatus = async (inquiryId: string, newStatus: string) => {
    try {
      const res = await fetch("/api/admin/csr-inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inquiryId, status: newStatus }),
      });

      if (res.ok) {
        await fetchCSRInquiries();
        await fetchStats();
        setIsDetailsOpen(false);
      }
    } catch (error) {
      console.error("Failed to update inquiry status:", error);
    }
  };

  const updateMessageStatus = async (messageId: string, newStatus: string) => {
    try {
      const res = await fetch("/api/admin/contact-messages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messageId, status: newStatus }),
      });

      if (res.ok) {
        await fetchContactMessages();
        await fetchStats();
        setIsDetailsOpen(false);
      }
    } catch (error) {
      console.error("Failed to update message status:", error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; className: string }> = {
      new: {
        label: "New",
        className: "bg-blue-100 text-blue-800 border-blue-200",
      },
      contacted: {
        label: "Contacted",
        className: "bg-yellow-100 text-yellow-800 border-yellow-200",
      },
      "in-progress": {
        label: "In Progress",
        className: "bg-purple-100 text-purple-800 border-purple-200",
      },
      onboarded: {
        label: "Onboarded",
        className: "bg-green-100 text-green-800 border-green-200",
      },
      converted: {
        label: "Converted",
        className: "bg-green-100 text-green-800 border-green-200",
      },
      rejected: {
        label: "Rejected",
        className: "bg-red-100 text-red-800 border-red-200",
      },
      archived: {
        label: "Archived",
        className: "bg-gray-100 text-gray-800 border-gray-200",
      },
      read: {
        label: "Read",
        className: "bg-yellow-100 text-yellow-800 border-yellow-200",
      },
      replied: {
        label: "Replied",
        className: "bg-green-100 text-green-800 border-green-200",
      },
      pending: {
        label: "Pending",
        className: "bg-yellow-100 text-yellow-800 border-yellow-200",
      },
      verified: {
        label: "Verified",
        className: "bg-green-100 text-green-800 border-green-200",
      },
      picked: {
        label: "Picked",
        className: "bg-blue-100 text-blue-800 border-blue-200",
      },
      delivered: {
        label: "Delivered",
        className: "bg-purple-100 text-purple-800 border-purple-200",
      },
    };

    const config = statusConfig[status] || {
      label: status,
      className: "bg-gray-100 text-gray-800",
    };
    return (
      <Badge className={`${config.className} border`}>{config.label}</Badge>
    );
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="size-8 animate-spin text-[var(--bhamasha-primary-vibrant)]" />
      </div>
    );
  }

  if (!session || session.user?.role !== "ADMIN") return null;

  const totalPeopleFed = donations.reduce((sum, d) => sum + d.peopleCount, 0);
  const totalFoodWeight = donations.reduce((sum, d) => sum + d.weightKg, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50/30 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-green)] bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, {session.user.name || "Admin"}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {[
            {
              title: "Total Restaurants",
              value: stats.totalRestaurants,
              icon: Building2,
              color: "from-blue-500 to-cyan-500",
              bgColor: "bg-blue-50",
            },
            {
              title: "Total Donations",
              value: stats.totalDonations,
              icon: Package,
              color: "from-green-500 to-emerald-500",
              bgColor: "bg-green-50",
            },
            {
              title: "Pending Requests",
              value: stats.pendingOnboarding,
              icon: Clock,
              color: "from-yellow-500 to-orange-500",
              bgColor: "bg-yellow-50",
            },
            {
              title: "Contact Messages",
              value: stats.contactMessages,
              icon: MessageSquare,
              color: "from-purple-500 to-pink-500",
              bgColor: "bg-purple-50",
            },
            {
              title: "CSR Inquiries",
              value: stats.csrInquiries,
              icon: Handshake,
              color: "from-indigo-500 to-blue-500",
              bgColor: "bg-indigo-50",
            },
          ].map((metric, index) => (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                className={`${metric.bgColor} border-0 hover:shadow-lg transition-all duration-300`}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {metric.title}
                  </CardTitle>
                  <div
                    className={`w-10 h-10 rounded-lg bg-gradient-to-br ${metric.color} flex items-center justify-center`}
                  >
                    <metric.icon className="h-5 w-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metric.value}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="restaurants">Restaurants</TabsTrigger>
            <TabsTrigger value="donations">Donations</TabsTrigger>
            <TabsTrigger value="onboarding">
              Onboarding
              {stats.pendingOnboarding > 0 && (
                <span className="ml-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {stats.pendingOnboarding}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="size-5 text-[var(--bhamasha-green)]" />
                    Platform Impact
                  </CardTitle>
                  <CardDescription>Total social impact metrics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">People Fed</span>
                    <span className="text-2xl font-bold text-[var(--bhamasha-green)]">
                      {totalPeopleFed}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">
                      Food Saved (kg)
                    </span>
                    <span className="text-2xl font-bold text-[var(--bhamasha-primary-vibrant)]">
                      {totalFoodWeight.toFixed(1)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">
                      Active Restaurants
                    </span>
                    <span className="text-2xl font-bold">
                      {stats.totalRestaurants}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="size-5 text-yellow-500" />
                    Pending Actions
                  </CardTitle>
                  <CardDescription>Items requiring attention</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50">
                    <span className="font-medium">Onboarding Requests</span>
                    <Badge className="bg-blue-500 text-white">
                      {stats.pendingOnboarding}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-purple-50">
                    <span className="font-medium">Contact Messages</span>
                    <Badge className="bg-purple-500 text-white">
                      {stats.contactMessages}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-indigo-50">
                    <span className="font-medium">CSR Inquiries</span>
                    <Badge className="bg-indigo-500 text-white">
                      {stats.csrInquiries}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Donations */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Donations</CardTitle>
                <CardDescription>
                  Latest food donations across all restaurants
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {donations.slice(0, 5).map((donation) => (
                    <div
                      key={donation.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex-1">
                        <p className="font-medium">{donation.foodType}</p>
                        <p className="text-sm text-muted-foreground">
                          {donation.restaurant.name} · {donation.peopleCount}{" "}
                          meals · {donation.weightKg} kg
                        </p>
                      </div>
                      <div className="text-right">
                        {getStatusBadge(donation.status)}
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDate(donation.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Restaurants Tab */}
          <TabsContent value="restaurants">
            <Card>
              <CardHeader>
                <CardTitle>Restaurant Management</CardTitle>
                <CardDescription>
                  View and manage all registered restaurants (
                  {restaurants.length} total)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Restaurant Name</TableHead>
                        <TableHead>Owner</TableHead>
                        <TableHead>City</TableHead>
                        <TableHead>Donations</TableHead>
                        <TableHead>Verified</TableHead>
                        <TableHead>Joined</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {restaurants.map((restaurant) => (
                        <TableRow key={restaurant.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{restaurant.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {restaurant.email}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            {restaurant.owner.name || "N/A"}
                          </TableCell>
                          <TableCell>{restaurant.city || "N/A"}</TableCell>
                          <TableCell>
                            <Badge variant="outline">
                              {restaurant.totalDonations}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-green-100 text-green-800">
                              {restaurant.verifiedDonations}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {formatDate(restaurant.createdAt)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Donations Tab */}
          <TabsContent value="donations">
            <Card>
              <CardHeader>
                <CardTitle>Donation Management</CardTitle>
                <CardDescription>
                  Monitor all food donations ({donations.length} total)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Food Type</TableHead>
                        <TableHead>Restaurant</TableHead>
                        <TableHead>Meals</TableHead>
                        <TableHead>Weight</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {donations.map((donation) => (
                        <TableRow key={donation.id}>
                          <TableCell className="font-medium">
                            {donation.foodType}
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">
                                {donation.restaurant.name}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {donation.restaurant.city || "N/A"}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>{donation.peopleCount}</TableCell>
                          <TableCell>{donation.weightKg} kg</TableCell>
                          <TableCell>
                            {getStatusBadge(donation.status)}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {formatDate(donation.createdAt)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Onboarding Tab */}
          <TabsContent value="onboarding">
            <Card>
              <CardHeader>
                <CardTitle>Restaurant Onboarding Requests</CardTitle>
                <CardDescription>
                  Review and approve restaurant onboarding applications (
                  {onboardingRequests.length} total)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {onboardingRequests.map((request) => (
                    <div
                      key={request.id}
                      className="p-4 rounded-lg border border-border hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Building2 className="size-5 text-muted-foreground" />
                            <h3 className="font-semibold text-lg">
                              {request.businessName}
                            </h3>
                            {getStatusBadge(request.status)}
                          </div>
                          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                            <div className="flex items-center gap-2">
                              <Users className="size-4 text-muted-foreground" />
                              <span>{request.contactPerson}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Mail className="size-4 text-muted-foreground" />
                              <span>{request.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="size-4 text-muted-foreground" />
                              <span>{request.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="size-4 text-muted-foreground" />
                              <span>{request.city}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Package className="size-4 text-muted-foreground" />
                              <span>{request.businessType}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <TrendingUp className="size-4 text-muted-foreground" />
                              <span>{request.dailySurplus} surplus</span>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground mt-2">
                            <Calendar className="size-3 inline mr-1" />
                            Submitted: {formatDate(request.createdAt)}
                          </p>
                        </div>
                        <div className="flex flex-col gap-2 ml-4">
                          <Button
                            size="sm"
                            onClick={() => {
                              setSelectedRequest(request);
                              setIsDetailsOpen(true);
                            }}
                            variant="outline"
                          >
                            <Eye className="size-4 mr-1" />
                            View
                          </Button>
                          {request.status === "new" && (
                            <>
                              <Button
                                size="sm"
                                className="bg-green-600 hover:bg-green-700"
                                onClick={() =>
                                  updateRequestStatus(request.id, "onboarded")
                                }
                              >
                                <CheckCircle2 className="size-4 mr-1" />
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() =>
                                  updateRequestStatus(request.id, "rejected")
                                }
                              >
                                <XCircle className="size-4 mr-1" />
                                Reject
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Inquiries Tab */}
          <TabsContent value="inquiries" className="space-y-4">
            {/* CSR Inquiries */}
            <Card>
              <CardHeader>
                <CardTitle>CSR Partnership Inquiries</CardTitle>
                <CardDescription>
                  Corporate Social Responsibility partnership requests (
                  {csrInquiries.length} total)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {csrInquiries.map((inquiry) => (
                    <div
                      key={inquiry.id}
                      className="p-4 rounded-lg border border-border hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Handshake className="size-5 text-muted-foreground" />
                            <h3 className="font-semibold text-lg">
                              {inquiry.companyName}
                            </h3>
                            {getStatusBadge(inquiry.status)}
                          </div>
                          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                            <div className="flex items-center gap-2">
                              <Users className="size-4 text-muted-foreground" />
                              <span>{inquiry.contactPersonName}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Mail className="size-4 text-muted-foreground" />
                              <span>{inquiry.workEmail}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="size-4 text-muted-foreground" />
                              <span>{inquiry.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="size-4 text-muted-foreground" />
                              <span>{inquiry.city}</span>
                            </div>
                            <div className="col-span-2">
                              <span className="text-muted-foreground">
                                Budget:{" "}
                              </span>
                              <span className="font-medium">
                                {inquiry.csrBudgetRange}
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground mt-2">
                            <Calendar className="size-3 inline mr-1" />
                            Submitted: {formatDate(inquiry.createdAt)}
                          </p>
                        </div>
                        <div className="flex flex-col gap-2 ml-4">
                          <Button
                            size="sm"
                            onClick={() => {
                              setSelectedInquiry(inquiry);
                              setIsDetailsOpen(true);
                            }}
                            variant="outline"
                          >
                            <Eye className="size-4 mr-1" />
                            View
                          </Button>
                          {inquiry.status === "new" && (
                            <Button
                              size="sm"
                              className="bg-yellow-600 hover:bg-yellow-700"
                              onClick={() =>
                                updateInquiryStatus(inquiry.id, "contacted")
                              }
                            >
                              <CheckCircle2 className="size-4 mr-1" />
                              Contact
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contact Messages */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Messages</CardTitle>
                <CardDescription>
                  Messages from the contact form ({contactMessages.length}{" "}
                  total)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {contactMessages.map((message) => (
                    <div
                      key={message.id}
                      className="p-4 rounded-lg border border-border hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <MessageSquare className="size-5 text-muted-foreground" />
                            <h3 className="font-semibold">{message.name}</h3>
                            {getStatusBadge(message.status)}
                          </div>
                          <div className="space-y-1 text-sm">
                            <div className="flex items-center gap-2">
                              <Mail className="size-4 text-muted-foreground" />
                              <span>{message.email}</span>
                            </div>
                            {message.organization && (
                              <div className="flex items-center gap-2">
                                <Building2 className="size-4 text-muted-foreground" />
                                <span>{message.organization}</span>
                              </div>
                            )}
                            <div>
                              <span className="text-muted-foreground">
                                Type:{" "}
                              </span>
                              <Badge variant="outline">
                                {message.messageType}
                              </Badge>
                            </div>
                            <p className="text-muted-foreground mt-2 line-clamp-2">
                              {message.message}
                            </p>
                          </div>
                          <p className="text-xs text-muted-foreground mt-2">
                            <Calendar className="size-3 inline mr-1" />
                            Received: {formatDate(message.createdAt)}
                          </p>
                        </div>
                        <div className="flex flex-col gap-2 ml-4">
                          <Button
                            size="sm"
                            onClick={() => {
                              setSelectedMessage(message);
                              setIsDetailsOpen(true);
                            }}
                            variant="outline"
                          >
                            <Eye className="size-4 mr-1" />
                            View
                          </Button>
                          {message.status === "new" && (
                            <Button
                              size="sm"
                              className="bg-blue-600 hover:bg-blue-700"
                              onClick={() =>
                                updateMessageStatus(message.id, "read")
                              }
                            >
                              Mark Read
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Details Modal */}
        <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
          <DialogContent className="max-w-2xl">
            {selectedRequest && (
              <>
                <DialogHeader>
                  <DialogTitle>Onboarding Request Details</DialogTitle>
                  <DialogDescription>
                    Complete information about this request
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Business Name
                      </p>
                      <p className="text-lg font-semibold">
                        {selectedRequest.businessName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Business Type
                      </p>
                      <p className="text-lg">{selectedRequest.businessType}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Contact Person
                      </p>
                      <p className="text-lg">{selectedRequest.contactPerson}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Email
                      </p>
                      <p className="text-lg">{selectedRequest.email}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Phone
                      </p>
                      <p className="text-lg">{selectedRequest.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        City
                      </p>
                      <p className="text-lg">{selectedRequest.city}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Daily Surplus
                      </p>
                      <p className="text-lg">{selectedRequest.dailySurplus}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Status
                      </p>
                      <div className="mt-1">
                        {getStatusBadge(selectedRequest.status)}
                      </div>
                    </div>
                  </div>
                  {selectedRequest.status === "new" && (
                    <div className="flex gap-3 pt-4">
                      <Button
                        className="flex-1 bg-green-600 hover:bg-green-700"
                        onClick={() =>
                          updateRequestStatus(selectedRequest.id, "onboarded")
                        }
                      >
                        <CheckCircle2 className="size-4 mr-2" />
                        Approve & Onboard
                      </Button>
                      <Button
                        className="flex-1"
                        variant="destructive"
                        onClick={() =>
                          updateRequestStatus(selectedRequest.id, "rejected")
                        }
                      >
                        <XCircle className="size-4 mr-2" />
                        Reject Request
                      </Button>
                    </div>
                  )}
                </div>
              </>
            )}

            {selectedInquiry && (
              <>
                <DialogHeader>
                  <DialogTitle>CSR Partnership Inquiry Details</DialogTitle>
                  <DialogDescription>
                    Complete information about this inquiry
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Company Name
                      </p>
                      <p className="text-lg font-semibold">
                        {selectedInquiry.companyName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Contact Person
                      </p>
                      <p className="text-lg">
                        {selectedInquiry.contactPersonName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Work Email
                      </p>
                      <p className="text-lg">{selectedInquiry.workEmail}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Phone
                      </p>
                      <p className="text-lg">{selectedInquiry.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        City
                      </p>
                      <p className="text-lg">{selectedInquiry.city}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Budget Range
                      </p>
                      <p className="text-lg">
                        {selectedInquiry.csrBudgetRange}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      Message
                    </p>
                    <p className="text-sm bg-muted p-3 rounded-lg">
                      {selectedInquiry.message}
                    </p>
                  </div>
                  {selectedInquiry.status === "new" && (
                    <div className="flex gap-3 pt-4">
                      <Button
                        className="flex-1 bg-yellow-600 hover:bg-yellow-700"
                        onClick={() =>
                          updateInquiryStatus(selectedInquiry.id, "contacted")
                        }
                      >
                        Mark as Contacted
                      </Button>
                      <Button
                        className="flex-1 bg-purple-600 hover:bg-purple-700"
                        onClick={() =>
                          updateInquiryStatus(selectedInquiry.id, "in-progress")
                        }
                      >
                        In Progress
                      </Button>
                    </div>
                  )}
                </div>
              </>
            )}

            {selectedMessage && (
              <>
                <DialogHeader>
                  <DialogTitle>Contact Message Details</DialogTitle>
                  <DialogDescription>
                    Complete information about this message
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Name
                      </p>
                      <p className="text-lg font-semibold">
                        {selectedMessage.name}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Email
                      </p>
                      <p className="text-lg">{selectedMessage.email}</p>
                    </div>
                    {selectedMessage.organization && (
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          Organization
                        </p>
                        <p className="text-lg">
                          {selectedMessage.organization}
                        </p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Message Type
                      </p>
                      <Badge variant="outline">
                        {selectedMessage.messageType}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      Message
                    </p>
                    <p className="text-sm bg-muted p-3 rounded-lg whitespace-pre-wrap">
                      {selectedMessage.message}
                    </p>
                  </div>
                  {selectedMessage.status === "new" && (
                    <div className="flex gap-3 pt-4">
                      <Button
                        className="flex-1"
                        onClick={() =>
                          updateMessageStatus(selectedMessage.id, "read")
                        }
                      >
                        Mark as Read
                      </Button>
                      <Button
                        className="flex-1 bg-green-600 hover:bg-green-700"
                        onClick={() =>
                          updateMessageStatus(selectedMessage.id, "replied")
                        }
                      >
                        Mark as Replied
                      </Button>
                    </div>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
