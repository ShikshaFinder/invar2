"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Settings as SettingsIcon, Save, Upload, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const settingsFormSchema = z.object({
  restaurantName: z.string().min(2, "Restaurant name must be at least 2 characters"),
  ownerName: z.string().min(2, "Owner name must be at least 2 characters"),
  address: z.string().min(10, "Please provide a complete address"),
  contactNumber: z
    .string()
    .min(10, "Contact number must be at least 10 digits")
    .regex(/^[0-9+\-\s()]+$/, "Invalid phone number format"),
  email: z.string().email("Please enter a valid email address"),
  foodCategory: z.string().min(1, "Please select a food category"),
  city: z.string().min(2, "City must be at least 2 characters"),
  operatingHoursOpen: z.string().min(1, "Please specify opening time"),
  operatingHoursClose: z.string().min(1, "Please specify closing time"),
  logoUrl: z.string().optional(),
});

type SettingsFormValues = z.infer<typeof settingsFormSchema>;

export default function RestaurantSettingsPage() {
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsFormSchema),
    defaultValues: {
      restaurantName: "Restaurant Name",
      ownerName: "Owner Name",
      address: "123 Main Street, Ahmedabad, Gujarat 380001",
      contactNumber: "+91 98765 43210",
      email: "restaurant@example.com",
      foodCategory: "restaurant",
      city: "Ahmedabad",
      operatingHoursOpen: "09:00",
      operatingHoursClose: "22:00",
    },
  });

  const onSubmit = async (data: SettingsFormValues) => {
    setIsSaving(true);
    
    try {
      // Simulate API call - in production, send data including logoUrl to your API
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      console.log("Settings form data:", data);
      if (data.logoUrl) {
        console.log("Logo URL:", data.logoUrl);
      }
      
      toast.success("Settings Saved", {
        description: "Your restaurant profile has been updated successfully.",
      });
    } catch (error) {
      toast.error("Failed to save settings", {
        description: error instanceof Error ? error.message : "An error occurred",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File too large", {
        description: "Logo must be less than 5MB.",
      });
      return;
    }
    if (!file.type.startsWith("image/")) {
      toast.error("Invalid file type", {
        description: "Please upload an image file.",
      });
      return;
    }

    setIsUploadingLogo(true);
    try {
      // Create preview
      const previewUrl = URL.createObjectURL(file);
      setLogoPreview(previewUrl);

      // Upload to Azure
      const formData = new FormData();
      formData.append("files", file);

      const response = await fetch("/api/upload/image", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to upload logo");
      }

      const data = await response.json();
      const logoUrl = data.urls[0]; // Get first URL

      // Update form with logo URL
      form.setValue("logoUrl", logoUrl);

      toast.success("Logo uploaded successfully");
    } catch (error) {
      console.error("Error uploading logo:", error);
      toast.error("Failed to upload logo", {
        description: error instanceof Error ? error.message : "An error occurred",
      });
      setLogoPreview(null);
    } finally {
      setIsUploadingLogo(false);
      // Reset input
      e.target.value = "";
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] flex items-center justify-center">
                <SettingsIcon className="size-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl">Restaurant Profile Settings</CardTitle>
                <CardDescription>
                  Manage your restaurant information and preferences
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Logo Upload */}
                <div className="space-y-4">
                  <FormLabel>Restaurant Logo</FormLabel>
                  <div className="flex items-center gap-6">
                    <div className="relative w-24 h-24 rounded-lg overflow-hidden border-2 border-border bg-muted flex items-center justify-center">
                      {logoPreview || form.watch("logoUrl") ? (
                        <img
                          src={logoPreview || form.watch("logoUrl") || ""}
                          alt="Logo preview"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            // Fallback if image fails to load
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <SettingsIcon className="size-8 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                        id="logo-upload"
                        disabled={isUploadingLogo}
                      />
                      <label htmlFor="logo-upload">
                        <Button
                          type="button"
                          variant="outline"
                          className="cursor-pointer"
                          disabled={isUploadingLogo}
                          asChild
                        >
                          <span className="flex items-center gap-2">
                            {isUploadingLogo ? (
                              <>
                                <SettingsIcon className="size-4 animate-spin" />
                                Uploading...
                              </>
                            ) : (
                              <>
                                <Upload className="size-4" />
                                Upload Logo
                              </>
                            )}
                          </span>
                        </Button>
                      </label>
                      <FormDescription className="mt-2">
                        Upload your restaurant logo (PNG, JPG up to 5MB)
                      </FormDescription>
                    </div>
                  </div>
                </div>

                {/* Restaurant Name */}
                <FormField
                  control={form.control}
                  name="restaurantName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Restaurant Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter restaurant name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Owner Name */}
                <FormField
                  control={form.control}
                  name="ownerName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Owner Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter owner name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Address */}
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address *</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter complete address"
                          className="min-h-24"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Contact Number */}
                  <FormField
                    control={form.control}
                    name="contactNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Contact Number *</FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="+91 XXXXX XXXXX"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Email */}
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email *</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="restaurant@example.com"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Food Category */}
                  <FormField
                    control={form.control}
                    name="foodCategory"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Food Category *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="restaurant">Restaurant</SelectItem>
                            <SelectItem value="dairy">Dairy</SelectItem>
                            <SelectItem value="bakery">Bakery</SelectItem>
                            <SelectItem value="hotel">Hotel</SelectItem>
                            <SelectItem value="caterer">Caterer</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* City */}
                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>City *</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter city" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Operating Hours */}
                <div className="space-y-4">
                  <FormLabel>Operating Hours *</FormLabel>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="operatingHoursOpen"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Opening Time *</FormLabel>
                          <FormControl>
                            <Input type="time" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="operatingHoursClose"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Closing Time *</FormLabel>
                          <FormControl>
                            <Input type="time" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex gap-4 pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSaving}
                    className="flex-1 bg-gradient-to-r from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] hover:from-[var(--bhamasha-primary-deep)] hover:to-[var(--bhamasha-blue)] text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    {isSaving ? (
                      <>
                        <SettingsIcon className="mr-2 size-5 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 size-5" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
