"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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

const restaurantSetupSchema = z.object({
  name: z.string().min(2, "Restaurant name must be at least 2 characters"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  city: z.string().min(2, "City is required"),
  address: z.string().min(10, "Please provide a complete address"),
});

type RestaurantSetupValues = z.infer<typeof restaurantSetupSchema>;

export default function RestaurantSetupPage() {
  const router = useRouter();
  const { data: session, update } = useSession();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<RestaurantSetupValues>({
    resolver: zodResolver(restaurantSetupSchema),
    defaultValues: {
      name: "",
      phone: "",
      city: "",
      address: "",
    },
  });

  const onSubmit = async (values: RestaurantSetupValues) => {
    setServerError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/restaurant/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        setServerError(data.error ?? "Unable to create restaurant profile.");
        return;
      }

      // Update session with new restaurantId
      await update();

      // Redirect to dashboard
      router.push("/dashboard/restaurant");
    } catch (error) {
      console.error(error);
      setServerError("Unexpected error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (session?.user?.role !== "RESTAURANT") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>
              This page is only accessible to restaurant accounts.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 px-4 py-12">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Complete Your Restaurant Profile</CardTitle>
          <CardDescription>
            Please provide your restaurant details to start managing food
            donations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Restaurant Name</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="The Golden Spoon Restaurant"
                      />
                    </FormControl>
                    <FormDescription>
                      The official name of your restaurant or food business
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Phone</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="tel"
                        placeholder="+91 98765 43210"
                      />
                    </FormControl>
                    <FormDescription>
                      Phone number for donation pickup coordination
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Mumbai" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Complete Address</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        placeholder="123 Main Street, Andheri West, Mumbai - 400053"
                        rows={3}
                      />
                    </FormControl>
                    <FormDescription>
                      Full address including street, area, and pincode
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {serverError && (
                <p className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-600">
                  {serverError}
                </p>
              )}

              <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting}
                size="lg"
              >
                {isSubmitting && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Complete Setup
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
