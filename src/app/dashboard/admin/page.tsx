"use client";

import { useEffect, useState, useMemo } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { ColumnDef } from "@tanstack/react-table";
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
import { DataTable } from "@/components/ui/data-table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Building2,
  Users,
  DollarSign,
  Video,
  Package,
  TrendingUp,
  Eye,
  Plus,
  IndianRupee,
  PlayCircle,
  Loader2,
  AlertCircle,
  Wallet,
  CreditCard,
  Upload,
  Handshake,
} from "lucide-react";

type Restaurant = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  city: string | null;
  totalDonations: number;
  totalPayments: number;
  totalEarned: number;
};

type CSRPartner = {
  id: string;
  companyName: string;
  contactPersonName: string;
  contactEmail: string;
  contactPhone: string;
  city: string;
  contributionAmount: number;
  status: string;
  totalReceived: number;
  createdAt: string;
};

type RestaurantPayment = {
  id: string;
  amount: number;
  paymentDate: string;
  paymentMethod: string;
  transactionRef: string | null;
  description: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
  csrPartnerId?: string | null;
  restaurant: {
    name: string;
    email: string;
    city: string | null;
  };
  csrPartner?: {
    id: string;
    companyName: string;
    contactEmail: string;
  } | null;
};

type CSRPayment = {
  id: string;
  amount: number;
  paymentDate: string;
  paymentMethod: string;
  transactionRef: string | null;
  description: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
  csrPartner: {
    companyName: string;
    contactEmail: string;
  };
};

type ImpactVideo = {
  id: string;
  title: string;
  description: string | null;
  videoUrl: string;
  thumbnailUrl: string | null;
  duration: number | null;
  peopleImpacted: number | null;
  mealsServed: number | null;
  status: string;
  createdAt: string;
  csrPartner: {
    companyName: string;
    contactEmail: string;
  };
};

export default function AdminDashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [stats, setStats] = useState({
    totalRestaurants: 0,
    totalCSRPartners: 0,
    totalDonations: 0,
    totalRestaurantPayments: 0,
    totalCSRFunds: 0,
  });

  const [loading, setLoading] = useState(true);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [csrPartners, setCSRPartners] = useState<CSRPartner[]>([]);
  const [restaurantPayments, setRestaurantPayments] = useState<
    RestaurantPayment[]
  >([]);
  const [csrPayments, setCSRPayments] = useState<CSRPayment[]>([]);
  const [impactVideos, setImpactVideos] = useState<ImpactVideo[]>([]);

  // Dialog states
  const [isAddPaymentOpen, setIsAddPaymentOpen] = useState(false);
  const [isAddCSRPaymentOpen, setIsAddCSRPaymentOpen] = useState(false);
  const [isAddVideoOpen, setIsAddVideoOpen] = useState(false);
  const [isAddCSROpen, setIsAddCSROpen] = useState(false);
  const [isCSRTransactionsOpen, setIsCSRTransactionsOpen] = useState(false);
  const [isRestaurantTransactionsOpen, setIsRestaurantTransactionsOpen] =
    useState(false);
  const [selectedCSRId, setSelectedCSRId] = useState<string | null>(null);
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<
    string | null
  >(null);
  const [csrTransactions, setCSRTransactions] = useState<CSRPayment[]>([]);
  const [restaurantTransactions, setRestaurantTransactions] = useState<
    RestaurantPayment[]
  >([]);
  const [loadingTransactions, setLoadingTransactions] = useState(false);

  // Form states for restaurant payment
  const [paymentForm, setPaymentForm] = useState({
    restaurantId: "",
    amount: "",
    paymentDate: new Date().toISOString().split("T")[0],
    paymentMethod: "bank_transfer",
    transactionRef: "",
    description: "",
  });

  // Form states for CSR payment
  const [csrPaymentForm, setCSRPaymentForm] = useState({
    csrPartnerId: "",
    amount: "",
    paymentDate: new Date().toISOString().split("T")[0],
    paymentMethod: "bank_transfer",
    transactionRef: "",
    description: "",
  });

  // Form states for impact video
  const [videoForm, setVideoForm] = useState({
    csrPartnerId: "",
    title: "",
    description: "",
    videoUrl: "",
    peopleImpacted: "",
    mealsServed: "",
    status: "draft",
  });

  // Form states for new CSR partner
  const [csrForm, setCSRForm] = useState({
    companyName: "",
    contactPersonName: "",
    contactEmail: "",
    contactPhone: "",
    city: "",
    contributionAmount: "0",
  });

  // Fund distribution states
  const [isDistributeFundsOpen, setIsDistributeFundsOpen] = useState(false);
  const [distributeForm, setDistributeForm] = useState({
    csrPartnerId: "",
    restaurantId: "",
    amount: "",
    paymentMethod: "bank_transfer",
    transactionRef: "",
    description: "",
  });
  const [availableCSRs, setAvailableCSRs] = useState<
    Array<{
      id: string;
      companyName: string;
      totalSpent: number;
    }>
  >([]);
  const [availableRestaurants, setAvailableRestaurants] = useState<
    Array<{
      id: string;
      name: string;
      city: string | null;
    }>
  >([]);
  const [isSubmittingDistribution, setIsSubmittingDistribution] =
    useState(false);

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

    fetchAllData();
  }, [status, session, router]);

  const fetchAllData = async () => {
    setLoading(true);
    await Promise.all([
      fetchRestaurants(),
      fetchCSRPartners(),
      fetchRestaurantPayments(),
      fetchCSRPayments(),
      fetchImpactVideos(),
    ]);
    setLoading(false);
  };

  const fetchRestaurants = async () => {
    try {
      const res = await fetch("/api/admin/restaurants");
      if (res.ok) {
        const data = await res.json();
        const restaurantsWithPayments = await Promise.all(
          (data.restaurants || []).map(async (r: any) => {
            const paymentsRes = await fetch(
              `/api/admin/restaurant-payments?restaurantId=${r.id}`
            );
            const paymentsData = await paymentsRes.json();
            const payments = paymentsData.payments || [];
            const totalEarned = payments
              .filter((p: any) => p.status === "completed")
              .reduce((sum: number, p: any) => sum + p.amount, 0);

            return {
              ...r,
              totalPayments: payments.length,
              totalEarned,
            };
          })
        );
        setRestaurants(restaurantsWithPayments);
        setStats((prev) => ({
          ...prev,
          totalRestaurants: restaurantsWithPayments.length,
        }));
      }
    } catch (error) {
      console.error("Failed to fetch restaurants:", error);
    }
  };

  const fetchCSRPartners = async () => {
    try {
      const res = await fetch("/api/admin/csr-partners");
      if (res.ok) {
        const data = await res.json();
        setCSRPartners(data.csrPartners || []);
        const totalFunds = (data.csrPartners || []).reduce(
          (sum: number, csr: CSRPartner) => sum + csr.totalReceived,
          0
        );
        setStats((prev) => ({
          ...prev,
          totalCSRPartners: data.csrPartners?.length || 0,
          totalCSRFunds: totalFunds,
        }));
      }
    } catch (error) {
      console.error("Failed to fetch CSR partners:", error);
    }
  };

  const fetchRestaurantPayments = async () => {
    try {
      const res = await fetch("/api/admin/restaurant-payments");
      if (res.ok) {
        const data = await res.json();
        setRestaurantPayments(data.payments || []);
        const totalPaid = (data.payments || [])
          .filter((p: RestaurantPayment) => p.status === "completed")
          .reduce((sum: number, p: RestaurantPayment) => sum + p.amount, 0);
        setStats((prev) => ({
          ...prev,
          totalRestaurantPayments: totalPaid,
        }));
      }
    } catch (error) {
      console.error("Failed to fetch restaurant payments:", error);
    }
  };

  const fetchCSRPayments = async () => {
    try {
      const res = await fetch("/api/admin/csr-payments");
      if (res.ok) {
        const data = await res.json();
        setCSRPayments(data.payments || []);
      }
    } catch (error) {
      console.error("Failed to fetch CSR payments:", error);
    }
  };

  const fetchImpactVideos = async () => {
    try {
      const res = await fetch("/api/admin/impact-videos");
      if (res.ok) {
        const data = await res.json();
        setImpactVideos(data.videos || []);
      }
    } catch (error) {
      console.error("Failed to fetch impact videos:", error);
    }
  };

  const fetchCSRTransactions = async (csrPartnerId: string) => {
    setLoadingTransactions(true);
    try {
      const res = await fetch(
        `/api/admin/csr-payments?csrPartnerId=${csrPartnerId}`
      );
      if (res.ok) {
        const data = await res.json();
        setCSRTransactions(data.payments || []);
      }
    } catch (error) {
      console.error("Failed to fetch CSR transactions:", error);
    } finally {
      setLoadingTransactions(false);
    }
  };

  const fetchRestaurantTransactions = async (restaurantId: string) => {
    setLoadingTransactions(true);
    try {
      const res = await fetch(
        `/api/admin/restaurant-payments?restaurantId=${restaurantId}`
      );
      if (res.ok) {
        const data = await res.json();
        setRestaurantTransactions(data.payments || []);
      }
    } catch (error) {
      console.error("Failed to fetch restaurant transactions:", error);
    } finally {
      setLoadingTransactions(false);
    }
  };

  const handleViewCSRTransactions = (csrPartnerId: string) => {
    setSelectedCSRId(csrPartnerId);
    fetchCSRTransactions(csrPartnerId);
    setIsCSRTransactionsOpen(true);
  };

  const handleViewRestaurantTransactions = (restaurantId: string) => {
    setSelectedRestaurantId(restaurantId);
    fetchRestaurantTransactions(restaurantId);
    setIsRestaurantTransactionsOpen(true);
  };

  const handleAddRestaurantPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/restaurant-payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paymentForm),
      });

      if (res.ok) {
        setIsAddPaymentOpen(false);
        setPaymentForm({
          restaurantId: "",
          amount: "",
          paymentDate: new Date().toISOString().split("T")[0],
          paymentMethod: "bank_transfer",
          transactionRef: "",
          description: "",
        });
        fetchRestaurantPayments();
        fetchRestaurants();
      } else {
        alert("Failed to add payment");
      }
    } catch (error) {
      console.error("Error adding payment:", error);
      alert("Error adding payment");
    }
  };

  const handleAddCSRPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/csr-payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...csrPaymentForm, status: "received" }),
      });

      if (res.ok) {
        setIsAddCSRPaymentOpen(false);
        setCSRPaymentForm({
          csrPartnerId: "",
          amount: "",
          paymentDate: new Date().toISOString().split("T")[0],
          paymentMethod: "bank_transfer",
          transactionRef: "",
          description: "",
        });
        fetchCSRPayments();
        fetchCSRPartners();
      } else {
        alert("Failed to add CSR payment");
      }
    } catch (error) {
      console.error("Error adding CSR payment:", error);
      alert("Error adding CSR payment");
    }
  };

  const handleAddImpactVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/impact-videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(videoForm),
      });

      if (res.ok) {
        setIsAddVideoOpen(false);
        setVideoForm({
          csrPartnerId: "",
          title: "",
          description: "",
          videoUrl: "",
          peopleImpacted: "",
          mealsServed: "",
          status: "draft",
        });
        fetchImpactVideos();
        fetchCSRPartners();
      } else {
        alert("Failed to add impact video");
      }
    } catch (error) {
      console.error("Error adding impact video:", error);
      alert("Error adding impact video");
    }
  };

  const handleAddCSRPartner = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/csr-partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(csrForm),
      });

      if (res.ok) {
        setIsAddCSROpen(false);
        setCSRForm({
          companyName: "",
          contactPersonName: "",
          contactEmail: "",
          contactPhone: "",
          city: "",
          contributionAmount: "0",
        });
        fetchCSRPartners();
      } else {
        const data = await res.json();
        alert(data.error || "Failed to add CSR partner");
      }
    } catch (error) {
      console.error("Error adding CSR partner:", error);
      alert("Error adding CSR partner");
    }
  };

  const fetchDistributionData = async () => {
    try {
      const res = await fetch("/api/admin/distribute-funds");
      if (res.ok) {
        const data = await res.json();
        setAvailableCSRs(data.csrPartners || []);
        setAvailableRestaurants(data.restaurants || []);
      }
    } catch (error) {
      console.error("Error fetching distribution data:", error);
    }
  };

  const handleDistributeFunds = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingDistribution(true);

    try {
      const res = await fetch("/api/admin/distribute-funds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(distributeForm),
      });

      const data = await res.json();

      if (res.ok) {
        alert(data.message || "Funds distributed successfully!");
        setIsDistributeFundsOpen(false);
        setDistributeForm({
          csrPartnerId: "",
          restaurantId: "",
          amount: "",
          paymentMethod: "bank_transfer",
          transactionRef: "",
          description: "",
        });
        // Refresh data
        fetchAllData();
        fetchDistributionData();
      } else {
        alert(data.error || "Failed to distribute funds");
      }
    } catch (error) {
      console.error("Error distributing funds:", error);
      alert("Error distributing funds");
    } finally {
      setIsSubmittingDistribution(false);
    }
  };

  const handlePublishVideo = async (videoId: string) => {
    try {
      const res = await fetch("/api/admin/impact-videos", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: videoId, status: "published" }),
      });

      if (res.ok) {
        fetchImpactVideos();
      }
    } catch (error) {
      console.error("Error publishing video:", error);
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
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="size-8 animate-spin text-[var(--bhamasha-primary-vibrant)]" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Manage restaurants, CSR partners, and payments
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Restaurants
              </CardTitle>
              <Building2 className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalRestaurants}</div>
              <p className="text-xs text-muted-foreground">
                Active restaurant partners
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
                CSR Partners
              </CardTitle>
              <Handshake className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalCSRPartners}</div>
              <p className="text-xs text-muted-foreground">
                Corporate partners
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
                CSR Funds Received
              </CardTitle>
              <TrendingUp className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(stats.totalCSRFunds)}
              </div>
              <p className="text-xs text-muted-foreground">
                All contributions from CSR partners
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
                Paid to Restaurants
              </CardTitle>
              <Wallet className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                {formatCurrency(stats.totalRestaurantPayments)}
              </div>
              <p className="text-xs text-muted-foreground">
                All payments made till now
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Available Balance
              </CardTitle>
              <DollarSign className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {formatCurrency(
                  stats.totalCSRFunds - stats.totalRestaurantPayments
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                Total remaining in account
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="restaurants">Restaurants</TabsTrigger>
          <TabsTrigger value="csr">CSR Partners</TabsTrigger>
          <TabsTrigger value="distribute">Distribute Funds</TabsTrigger>
          <TabsTrigger value="videos">Impact Videos</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Restaurant Payments */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Restaurant Payments</CardTitle>
                <CardDescription>
                  Latest payments to restaurants
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {restaurantPayments.slice(0, 5).map((payment) => (
                    <div
                      key={payment.id}
                      className="flex items-center justify-between border-b pb-3 last:border-0"
                    >
                      <div>
                        <p className="font-medium text-sm">
                          {payment.restaurant.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(payment.paymentDate)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-green-600">
                          {formatCurrency(payment.amount)}
                        </p>
                        <Badge
                          variant={
                            payment.status === "completed"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {payment.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                  {restaurantPayments.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-8">
                      No payments yet
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Recent CSR Payments */}
            <Card>
              <CardHeader>
                <CardTitle>Recent CSR Contributions</CardTitle>
                <CardDescription>
                  Latest funds received from CSR partners
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {csrPayments.slice(0, 5).map((payment) => (
                    <div
                      key={payment.id}
                      className="flex items-center justify-between border-b pb-3 last:border-0"
                    >
                      <div>
                        <p className="font-medium text-sm">
                          {payment.csrPartner.companyName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(payment.paymentDate)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-blue-600">
                          {formatCurrency(payment.amount)}
                        </p>
                        <Badge
                          variant={
                            payment.status === "received"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {payment.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                  {csrPayments.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-8">
                      No contributions yet
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Restaurants Tab */}
        <TabsContent value="restaurants" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Restaurant Partners</CardTitle>
                <CardDescription>
                  Manage restaurant partnerships and payments
                </CardDescription>
              </div>
              <Button
                onClick={() => setIsAddPaymentOpen(true)}
                className="bg-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-vibrant)]/90"
              >
                <Plus className="size-4 mr-2" />
                Add Payment
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Restaurant Name</TableHead>
                    <TableHead>City</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Donations</TableHead>
                    <TableHead>Total Earned</TableHead>
                    <TableHead>Payments</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {restaurants.map((restaurant) => (
                    <TableRow key={restaurant.id}>
                      <TableCell className="font-medium">
                        {restaurant.name}
                      </TableCell>
                      <TableCell>{restaurant.city || "-"}</TableCell>
                      <TableCell>{restaurant.email}</TableCell>
                      <TableCell>{restaurant.totalDonations}</TableCell>
                      <TableCell className="font-semibold text-green-600">
                        {formatCurrency(restaurant.totalEarned)}
                      </TableCell>
                      <TableCell>{restaurant.totalPayments}</TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            handleViewRestaurantTransactions(restaurant.id)
                          }
                        >
                          <Eye className="size-4 mr-2" />
                          View Transactions
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {restaurants.length === 0 && (
                    <TableRow>
                      <TableCell
                        colSpan={7}
                        className="text-center py-8 text-muted-foreground"
                      >
                        No restaurants yet
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* CSR Partners Tab */}
        <TabsContent value="csr" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>CSR Partners</CardTitle>
                <CardDescription>
                  Manage corporate social responsibility partnerships
                </CardDescription>
              </div>
              <Button
                onClick={() => setIsAddCSROpen(true)}
                className="bg-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-vibrant)]/90"
              >
                <Plus className="size-4 mr-2" />
                Add CSR Partner
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company Name</TableHead>
                    <TableHead>Contact Person</TableHead>
                    <TableHead>City</TableHead>
                    <TableHead>Total Contributed</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {csrPartners.map((csr) => (
                    <TableRow key={csr.id}>
                      <TableCell className="font-medium">
                        {csr.companyName}
                      </TableCell>
                      <TableCell>{csr.contactPersonName}</TableCell>
                      <TableCell>{csr.city}</TableCell>
                      <TableCell className="font-semibold text-blue-600">
                        {formatCurrency(csr.totalReceived)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            csr.status === "active" ? "default" : "secondary"
                          }
                        >
                          {csr.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleViewCSRTransactions(csr.id)}
                        >
                          <Eye className="size-4 mr-2" />
                          View Transactions
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {csrPartners.length === 0 && (
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        className="text-center py-8 text-muted-foreground"
                      >
                        No CSR partners yet
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Distribute Funds Tab */}
        <TabsContent value="distribute" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Distribute CSR Funds to Restaurants</CardTitle>
                <CardDescription>
                  Transfer funds from CSR partners to restaurants
                </CardDescription>
              </div>
              <Button
                onClick={() => {
                  fetchDistributionData();
                  setIsDistributeFundsOpen(true);
                }}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
              >
                <Handshake className="size-4 mr-2" />
                Distribute Funds
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* CSR Funds Available */}
                <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Wallet className="size-5 text-green-600" />
                      Total CSR Funds Available
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-green-600">
                      {formatCurrency(
                        csrPartners.reduce(
                          (sum, csr: any) => sum + (csr.totalReceived || 0),
                          0
                        )
                      )}
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      From {csrPartners.length} CSR partners
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Distributions Table */}
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Recent Distributions
                </h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Restaurant</TableHead>
                      <TableHead>CSR Partner</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Transaction Ref</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {restaurantPayments
                      .filter((payment: any) => payment.csrPartnerId)
                      .slice(0, 10)
                      .map((payment: any) => (
                        <TableRow key={payment.id}>
                          <TableCell className="font-medium">
                            {payment.restaurant.name}
                          </TableCell>
                          <TableCell>
                            {payment.csrPartner?.companyName || "N/A"}
                          </TableCell>
                          <TableCell className="text-green-600 font-semibold">
                            {formatCurrency(payment.amount)}
                          </TableCell>
                          <TableCell>
                            {formatDate(payment.paymentDate)}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {payment.transactionRef || "N/A"}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                payment.status === "completed"
                                  ? "default"
                                  : "secondary"
                              }
                            >
                              {payment.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    {restaurantPayments.filter((p: any) => p.csrPartnerId)
                      .length === 0 && (
                      <TableRow>
                        <TableCell
                          colSpan={6}
                          className="text-center text-muted-foreground py-8"
                        >
                          No distributions yet
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Impact Videos Tab */}
        <TabsContent value="videos" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Impact Videos</CardTitle>
                <CardDescription>
                  Manage impact videos for CSR partners
                </CardDescription>
              </div>
              <Button
                onClick={() => setIsAddVideoOpen(true)}
                className="bg-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-vibrant)]/90"
              >
                <Upload className="size-4 mr-2" />
                Upload Video
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {impactVideos.map((video) => (
                  <Card key={video.id} className="overflow-hidden">
                    <div className="relative aspect-video bg-muted">
                      {video.thumbnailUrl ? (
                        <Image
                          src={video.thumbnailUrl}
                          alt={video.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <PlayCircle className="size-16 text-muted-foreground" />
                        </div>
                      )}
                      <Badge
                        className="absolute top-2 right-2"
                        variant={
                          video.status === "published" ? "default" : "secondary"
                        }
                      >
                        {video.status}
                      </Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-base">{video.title}</CardTitle>
                      <CardDescription className="text-xs">
                        {video.csrPartner.companyName}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {video.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {video.description}
                        </p>
                      )}
                      <div className="flex items-center justify-between text-xs">
                        <div className="space-y-1">
                          {video.mealsServed && (
                            <p>
                              <span className="font-medium">Meals:</span>{" "}
                              {video.mealsServed}
                            </p>
                          )}
                          {video.peopleImpacted && (
                            <p>
                              <span className="font-medium">People:</span>{" "}
                              {video.peopleImpacted}
                            </p>
                          )}
                        </div>
                        {video.duration && (
                          <p className="text-muted-foreground">
                            {Math.floor(video.duration / 60)}:
                            {String(video.duration % 60).padStart(2, "0")}
                          </p>
                        )}
                      </div>
                      {video.status === "draft" && (
                        <Button
                          size="sm"
                          className="w-full mt-2"
                          onClick={() => handlePublishVideo(video.id)}
                        >
                          Publish
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full"
                        onClick={() => window.open(video.videoUrl, "_blank")}
                      >
                        <Eye className="size-4 mr-2" />
                        View Video
                      </Button>
                    </CardContent>
                  </Card>
                ))}
                {impactVideos.length === 0 && (
                  <div className="col-span-full text-center py-12">
                    <Video className="size-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-2">
                      No videos yet
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Upload your first impact video for CSR partners
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add Restaurant Payment Dialog */}
      <Dialog open={isAddPaymentOpen} onOpenChange={setIsAddPaymentOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Restaurant Payment</DialogTitle>
            <DialogDescription>
              Record a payment made to a restaurant partner
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddRestaurantPayment} className="space-y-4">
            <div>
              <Label htmlFor="restaurant">Restaurant</Label>
              <Select
                value={paymentForm.restaurantId}
                onValueChange={(value) =>
                  setPaymentForm({ ...paymentForm, restaurantId: value })
                }
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select restaurant" />
                </SelectTrigger>
                <SelectContent>
                  {restaurants.map((r) => (
                    <SelectItem key={r.id} value={r.id}>
                      {r.name} - {r.city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="amount">Amount (₹)</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                value={paymentForm.amount}
                onChange={(e) =>
                  setPaymentForm({ ...paymentForm, amount: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label htmlFor="paymentDate">Payment Date</Label>
              <Input
                id="paymentDate"
                type="date"
                value={paymentForm.paymentDate}
                onChange={(e) =>
                  setPaymentForm({
                    ...paymentForm,
                    paymentDate: e.target.value,
                  })
                }
                required
              />
            </div>
            <div>
              <Label htmlFor="paymentMethod">Payment Method</Label>
              <Select
                value={paymentForm.paymentMethod}
                onValueChange={(value) =>
                  setPaymentForm({ ...paymentForm, paymentMethod: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                  <SelectItem value="upi">UPI</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="cheque">Cheque</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="transactionRef">Transaction Reference</Label>
              <Input
                id="transactionRef"
                value={paymentForm.transactionRef}
                onChange={(e) =>
                  setPaymentForm({
                    ...paymentForm,
                    transactionRef: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={paymentForm.description}
                onChange={(e) =>
                  setPaymentForm({
                    ...paymentForm,
                    description: e.target.value,
                  })
                }
                rows={3}
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddPaymentOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-[var(--bhamasha-primary-vibrant)]"
              >
                Add Payment
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add CSR Payment Dialog */}
      <Dialog open={isAddCSRPaymentOpen} onOpenChange={setIsAddCSRPaymentOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Record CSR Contribution</DialogTitle>
            <DialogDescription>
              Record a payment received from a CSR partner
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddCSRPayment} className="space-y-4">
            <div>
              <Label htmlFor="csrPartner">CSR Partner</Label>
              <Select
                value={csrPaymentForm.csrPartnerId}
                onValueChange={(value) =>
                  setCSRPaymentForm({ ...csrPaymentForm, csrPartnerId: value })
                }
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select CSR partner" />
                </SelectTrigger>
                <SelectContent>
                  {csrPartners.map((csr) => (
                    <SelectItem key={csr.id} value={csr.id}>
                      {csr.companyName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="csrAmount">Amount (₹)</Label>
              <Input
                id="csrAmount"
                type="number"
                step="0.01"
                value={csrPaymentForm.amount}
                onChange={(e) =>
                  setCSRPaymentForm({
                    ...csrPaymentForm,
                    amount: e.target.value,
                  })
                }
                required
              />
            </div>
            <div>
              <Label htmlFor="csrPaymentDate">Payment Date</Label>
              <Input
                id="csrPaymentDate"
                type="date"
                value={csrPaymentForm.paymentDate}
                onChange={(e) =>
                  setCSRPaymentForm({
                    ...csrPaymentForm,
                    paymentDate: e.target.value,
                  })
                }
                required
              />
            </div>
            <div>
              <Label htmlFor="csrPaymentMethod">Payment Method</Label>
              <Select
                value={csrPaymentForm.paymentMethod}
                onValueChange={(value) =>
                  setCSRPaymentForm({ ...csrPaymentForm, paymentMethod: value })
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
            <div>
              <Label htmlFor="csrTransactionRef">Transaction Reference</Label>
              <Input
                id="csrTransactionRef"
                value={csrPaymentForm.transactionRef}
                onChange={(e) =>
                  setCSRPaymentForm({
                    ...csrPaymentForm,
                    transactionRef: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <Label htmlFor="csrDescription">Description</Label>
              <Textarea
                id="csrDescription"
                value={csrPaymentForm.description}
                onChange={(e) =>
                  setCSRPaymentForm({
                    ...csrPaymentForm,
                    description: e.target.value,
                  })
                }
                rows={3}
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddCSRPaymentOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-[var(--bhamasha-primary-vibrant)]"
              >
                Record Payment
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add Impact Video Dialog */}
      <Dialog open={isAddVideoOpen} onOpenChange={setIsAddVideoOpen}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Upload Impact Video</DialogTitle>
            <DialogDescription>
              Add a new impact video for a CSR partner
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddImpactVideo} className="space-y-4">
            <div>
              <Label htmlFor="videoCSRPartner">CSR Partner</Label>
              <Select
                value={videoForm.csrPartnerId}
                onValueChange={(value) =>
                  setVideoForm({ ...videoForm, csrPartnerId: value })
                }
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select CSR partner" />
                </SelectTrigger>
                <SelectContent>
                  {csrPartners.map((csr) => (
                    <SelectItem key={csr.id} value={csr.id}>
                      {csr.companyName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="videoTitle">Video Title</Label>
              <Input
                id="videoTitle"
                value={videoForm.title}
                onChange={(e) =>
                  setVideoForm({ ...videoForm, title: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label htmlFor="videoDescription">Description</Label>
              <Textarea
                id="videoDescription"
                value={videoForm.description}
                onChange={(e) =>
                  setVideoForm({ ...videoForm, description: e.target.value })
                }
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="videoUrl">Video URL</Label>
              <Input
                id="videoUrl"
                type="url"
                value={videoForm.videoUrl}
                onChange={(e) =>
                  setVideoForm({ ...videoForm, videoUrl: e.target.value })
                }
                placeholder="https://youtube.com/..."
                required
              />
            </div>
            <div>
              <Label htmlFor="peopleImpacted">People Impacted</Label>
              <Input
                id="peopleImpacted"
                type="number"
                value={videoForm.peopleImpacted}
                onChange={(e) =>
                  setVideoForm({ ...videoForm, peopleImpacted: e.target.value })
                }
                placeholder="100"
              />
            </div>
            <div>
              <Label htmlFor="mealsServed">Meals Served</Label>
              <Input
                id="mealsServed"
                type="number"
                value={videoForm.mealsServed}
                onChange={(e) =>
                  setVideoForm({ ...videoForm, mealsServed: e.target.value })
                }
                placeholder="500"
              />
            </div>
            <div>
              <Label htmlFor="videoStatus">Status</Label>
              <Select
                value={videoForm.status}
                onValueChange={(value) =>
                  setVideoForm({ ...videoForm, status: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2 justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddVideoOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-[var(--bhamasha-primary-vibrant)]"
              >
                Upload Video
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add CSR Partner Dialog */}
      <Dialog open={isAddCSROpen} onOpenChange={setIsAddCSROpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add CSR Partner</DialogTitle>
            <DialogDescription>
              Register a new corporate social responsibility partner
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddCSRPartner} className="space-y-4">
            <div>
              <Label htmlFor="companyName">Company Name</Label>
              <Input
                id="companyName"
                value={csrForm.companyName}
                onChange={(e) =>
                  setCSRForm({ ...csrForm, companyName: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label htmlFor="contactPersonName">Contact Person</Label>
              <Input
                id="contactPersonName"
                value={csrForm.contactPersonName}
                onChange={(e) =>
                  setCSRForm({ ...csrForm, contactPersonName: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label htmlFor="contactEmail">Contact Email</Label>
              <Input
                id="contactEmail"
                type="email"
                value={csrForm.contactEmail}
                onChange={(e) =>
                  setCSRForm({ ...csrForm, contactEmail: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label htmlFor="contactPhone">Contact Phone</Label>
              <Input
                id="contactPhone"
                type="tel"
                value={csrForm.contactPhone}
                onChange={(e) =>
                  setCSRForm({ ...csrForm, contactPhone: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                value={csrForm.city}
                onChange={(e) =>
                  setCSRForm({ ...csrForm, city: e.target.value })
                }
                required
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddCSROpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-[var(--bhamasha-primary-vibrant)]"
              >
                Add Partner
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Distribute Funds Dialog */}
      <Dialog
        open={isDistributeFundsOpen}
        onOpenChange={setIsDistributeFundsOpen}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Distribute Funds to Restaurant</DialogTitle>
            <DialogDescription>
              Transfer funds from a CSR partner to a restaurant
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleDistributeFunds} className="space-y-4">
            {/* CSR Partner Selection */}
            <div className="space-y-2">
              <Label htmlFor="csrPartnerId">
                CSR Partner (Funding Source){" "}
                <span className="text-red-500">*</span>
              </Label>
              <Select
                value={distributeForm.csrPartnerId}
                onValueChange={(value) => {
                  setDistributeForm({ ...distributeForm, csrPartnerId: value });
                }}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select CSR partner" />
                </SelectTrigger>
                <SelectContent>
                  {availableCSRs.map((csr) => (
                    <SelectItem key={csr.id} value={csr.id}>
                      {csr.companyName} - Total Spent: ₹
                      {csr.totalSpent.toLocaleString()}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {availableCSRs.length === 0 && (
                <p className="text-sm text-amber-600">
                  No CSR partners available
                </p>
              )}
            </div>

            {/* Restaurant Selection */}
            <div className="space-y-2">
              <Label htmlFor="restaurantId">
                Restaurant (Recipient) <span className="text-red-500">*</span>
              </Label>
              <Select
                value={distributeForm.restaurantId}
                onValueChange={(value) => {
                  setDistributeForm({ ...distributeForm, restaurantId: value });
                }}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select restaurant" />
                </SelectTrigger>
                <SelectContent>
                  {availableRestaurants.map((restaurant) => (
                    <SelectItem key={restaurant.id} value={restaurant.id}>
                      {restaurant.name}{" "}
                      {restaurant.city ? `- ${restaurant.city}` : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Amount */}
            <div className="space-y-2">
              <Label htmlFor="amount">
                Amount (₹) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                required
                placeholder="Enter amount"
                value={distributeForm.amount}
                onChange={(e) =>
                  setDistributeForm({
                    ...distributeForm,
                    amount: e.target.value,
                  })
                }
              />
            </div>

            {/* Payment Method */}
            <div className="space-y-2">
              <Label htmlFor="paymentMethod">
                Payment Method <span className="text-red-500">*</span>
              </Label>
              <Select
                value={distributeForm.paymentMethod}
                onValueChange={(value) =>
                  setDistributeForm({ ...distributeForm, paymentMethod: value })
                }
                required
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                  <SelectItem value="upi">UPI</SelectItem>
                  <SelectItem value="cheque">Cheque</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Transaction Reference */}
            <div className="space-y-2">
              <Label htmlFor="transactionRef">
                Transaction Reference <span className="text-red-500">*</span>
              </Label>
              <Input
                id="transactionRef"
                required
                placeholder="Enter transaction reference"
                value={distributeForm.transactionRef}
                onChange={(e) =>
                  setDistributeForm({
                    ...distributeForm,
                    transactionRef: e.target.value,
                  })
                }
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description/Notes</Label>
              <Textarea
                id="description"
                placeholder="Enter any additional notes..."
                value={distributeForm.description}
                onChange={(e) =>
                  setDistributeForm({
                    ...distributeForm,
                    description: e.target.value,
                  })
                }
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setIsDistributeFundsOpen(false)}
                disabled={isSubmittingDistribution}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                disabled={isSubmittingDistribution}
              >
                {isSubmittingDistribution ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Distributing...
                  </>
                ) : (
                  <>
                    <Handshake className="mr-2 h-4 w-4" />
                    Distribute Funds
                  </>
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* CSR Transactions Dialog */}
      <Dialog
        open={isCSRTransactionsOpen}
        onOpenChange={setIsCSRTransactionsOpen}
      >
        <DialogContent className="max-w-[98vw] max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>CSR Contribution History</DialogTitle>
            <DialogDescription>
              All-time contributions from{" "}
              {csrPartners.find((c) => c.id === selectedCSRId)?.companyName ||
                "CSR Partner"}
            </DialogDescription>
          </DialogHeader>
          {loadingTransactions ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="size-8 animate-spin text-muted-foreground" />
            </div>
          ) : csrTransactions.length > 0 ? (
            <div className="space-y-4 overflow-y-auto flex-1">
              <DataTable
                columns={[
                  {
                    accessorKey: "amount",
                    header: "Amount",
                    cell: ({ row }) => (
                      <span className="font-semibold text-blue-600">
                        {formatCurrency(row.getValue("amount"))}
                      </span>
                    ),
                  },
                  {
                    accessorKey: "paymentDate",
                    header: "Payment Date",
                    cell: ({ row }) => (
                      <span className="whitespace-nowrap">
                        {formatDate(row.getValue("paymentDate"))}
                      </span>
                    ),
                  },
                  {
                    accessorKey: "paymentMethod",
                    header: "Method",
                    cell: ({ row }) => (
                      <Badge variant="outline">
                        {row.getValue("paymentMethod")}
                      </Badge>
                    ),
                  },
                  {
                    accessorKey: "status",
                    header: "Status",
                    cell: ({ row }) => (
                      <Badge
                        variant={
                          row.getValue("status") === "completed" ||
                          row.getValue("status") === "received"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {row.getValue("status")}
                      </Badge>
                    ),
                  },
                  {
                    accessorKey: "transactionRef",
                    header: "Reference",
                    cell: ({ row }) => (
                      <span className="text-xs font-mono text-muted-foreground">
                        {row.getValue("transactionRef") || "-"}
                      </span>
                    ),
                  },
                  {
                    accessorKey: "description",
                    header: "Description",
                    cell: ({ row }) => (
                      <span className="text-sm">
                        {row.getValue("description") || "-"}
                      </span>
                    ),
                  },
                ]}
                data={csrTransactions}
                searchKey="transactionRef"
                searchPlaceholder="Search by reference..."
              />
              <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Total Transactions
                      </p>
                      <p className="text-lg font-semibold">
                        {csrTransactions.length}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        Total Contributed
                      </p>
                      <p className="text-2xl font-bold text-blue-600">
                        {formatCurrency(
                          csrTransactions.reduce((sum, t) => sum + t.amount, 0)
                        )}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No transactions found
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Restaurant Transactions Dialog */}
      <Dialog
        open={isRestaurantTransactionsOpen}
        onOpenChange={setIsRestaurantTransactionsOpen}
      >
        <DialogContent className="max-w-[99vw] w-[99vw] max-h-[95vh] h-[95vh] overflow-hidden flex flex-col p-6">
          <DialogHeader>
            <DialogTitle>Restaurant Payment History</DialogTitle>
            <DialogDescription>
              All-time payments to{" "}
              {restaurants.find((r) => r.id === selectedRestaurantId)?.name ||
                "Restaurant"}
            </DialogDescription>
          </DialogHeader>
          {loadingTransactions ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="size-8 animate-spin text-muted-foreground" />
            </div>
          ) : restaurantTransactions.length > 0 ? (
            <div className="space-y-4 overflow-y-auto flex-1">
              <DataTable
                columns={[
                  {
                    accessorKey: "amount",
                    header: "Amount",
                    cell: ({ row }) => (
                      <span className="font-semibold text-green-600">
                        {formatCurrency(row.getValue("amount"))}
                      </span>
                    ),
                  },
                  {
                    accessorKey: "paymentDate",
                    header: "Payment Date",
                    cell: ({ row }) => (
                      <span className="whitespace-nowrap">
                        {formatDate(row.getValue("paymentDate"))}
                      </span>
                    ),
                  },
                  {
                    accessorKey: "paymentMethod",
                    header: "Method",
                    cell: ({ row }) => (
                      <Badge variant="outline">
                        {row.getValue("paymentMethod")}
                      </Badge>
                    ),
                  },
                  {
                    accessorKey: "status",
                    header: "Status",
                    cell: ({ row }) => (
                      <Badge
                        variant={
                          row.getValue("status") === "completed"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {row.getValue("status")}
                      </Badge>
                    ),
                  },
                  {
                    accessorKey: "transactionRef",
                    header: "Reference",
                    cell: ({ row }) => (
                      <span className="text-xs font-mono text-muted-foreground">
                        {row.getValue("transactionRef") || "-"}
                      </span>
                    ),
                  },
                  {
                    accessorKey: "description",
                    header: "Description",
                    cell: ({ row }) => (
                      <span className="text-sm">
                        {row.getValue("description") || "-"}
                      </span>
                    ),
                  },
                ]}
                data={restaurantTransactions}
                searchKey="transactionRef"
                searchPlaceholder="Search by reference..."
              />
              <Card className="bg-green-50 dark:bg-green-950/20 border-green-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Total Payments
                      </p>
                      <p className="text-lg font-semibold">
                        {restaurantTransactions.length}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        Total Received
                      </p>
                      <p className="text-2xl font-bold text-green-600">
                        {formatCurrency(
                          restaurantTransactions.reduce(
                            (sum, t) => sum + t.amount,
                            0
                          )
                        )}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No payments found
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
