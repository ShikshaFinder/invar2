"use client";

import { useState } from "react";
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Building2, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function CSRSetupPage() {
  const { data: session, update } = useSession();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    contactPersonName: "",
    contactEmail: session?.user?.email || "",
    contactPhone: "",
    city: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/csr/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create CSR profile");
      }

      toast.success("CSR Profile Created Successfully", {
        description:
          "Your profile has been set up. Redirecting to dashboard...",
      });

      // Update session to include new csrPartnerId
      await update();

      // Redirect to dashboard
      setTimeout(() => {
        router.push("/dashboard/csr");
      }, 1500);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to create profile"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="border-2">
            <CardHeader className="text-center space-y-4 pb-8">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Building2 className="size-8 text-white" />
              </div>
              <div>
                <CardTitle className="text-3xl font-bold">
                  Complete Your CSR Profile
                </CardTitle>
                <CardDescription className="text-base mt-2">
                  Set up your organization's profile to start making an impact
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Company Name */}
                <div className="space-y-2">
                  <Label htmlFor="companyName">
                    Company Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="companyName"
                    required
                    placeholder="Enter your company name"
                    value={formData.companyName}
                    onChange={(e) =>
                      setFormData({ ...formData, companyName: e.target.value })
                    }
                  />
                </div>

                {/* Contact Person Name */}
                <div className="space-y-2">
                  <Label htmlFor="contactPersonName">
                    Contact Person Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="contactPersonName"
                    required
                    placeholder="Enter contact person's name"
                    value={formData.contactPersonName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contactPersonName: e.target.value,
                      })
                    }
                  />
                </div>

                {/* Contact Email */}
                <div className="space-y-2">
                  <Label htmlFor="contactEmail">
                    Contact Email <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    required
                    placeholder="Enter contact email"
                    value={formData.contactEmail}
                    onChange={(e) =>
                      setFormData({ ...formData, contactEmail: e.target.value })
                    }
                  />
                </div>

                {/* Contact Phone */}
                <div className="space-y-2">
                  <Label htmlFor="contactPhone">Contact Phone</Label>
                  <Input
                    id="contactPhone"
                    type="tel"
                    placeholder="Enter contact phone number"
                    value={formData.contactPhone}
                    onChange={(e) =>
                      setFormData({ ...formData, contactPhone: e.target.value })
                    }
                  />
                </div>

                {/* City */}
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    placeholder="Enter your city"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                  />
                </div>

                {/* CSR Budget Range */}
                <div className="space-y-2">
                  <Label htmlFor="csrBudgetRange">
                    Annual CSR Budget Range
                  </Label>
                  <Select
                    value={formData.csrBudgetRange}
                    onValueChange={(value) =>
                      setFormData({ ...formData, csrBudgetRange: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10L-50L">
                        ₹10 Lakhs - ₹50 Lakhs
                      </SelectItem>
                      <SelectItem value="50L-1Cr">
                        ₹50 Lakhs - ₹1 Crore
                      </SelectItem>
                      <SelectItem value="1Cr-5Cr">
                        ₹1 Crore - ₹5 Crores
                      </SelectItem>
                      <SelectItem value="5Cr-10Cr">
                        ₹5 Crores - ₹10 Crores
                      </SelectItem>
                      <SelectItem value="10Cr+">₹10 Crores+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-6 text-lg"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Creating Profile...
                      </>
                    ) : (
                      "Complete Setup"
                    )}
                  </Button>
                </div>

                <p className="text-sm text-center text-muted-foreground">
                  By completing this setup, you agree to our terms of service
                  and privacy policy.
                </p>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
