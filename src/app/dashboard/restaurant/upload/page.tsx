"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Upload, CheckCircle2, Loader2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { ImageUpload } from "@/components/forms/image-upload";

const uploadFormSchema = z.object({
  images: z
    .array(z.string().url("Invalid image URL"))
    .min(1, "Please upload at least one image")
    .max(5, "Maximum 5 images allowed"),
  foodType: z.string().min(1, "Please select a food type"),
  weight: z
    .number()
    .min(0.1, "Weight must be at least 0.1 kg")
    .max(1000, "Weight cannot exceed 1000 kg"),
  peopleCount: z
    .number()
    .int("Must be a whole number")
    .min(1, "Must feed at least 1 person")
    .max(10000, "Cannot exceed 10,000 people"),
  pickupReadyTime: z
    .string()
    .min(1, "Please specify when the food will be ready"),
  expectedAmount: z
    .number()
    .positive("Amount must be greater than 0")
    .optional(),
  comments: z.string().optional(),
});

type UploadFormValues = z.infer<typeof uploadFormSchema>;

export default function UploadFoodPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<UploadFormValues>({
    resolver: zodResolver(uploadFormSchema),
    defaultValues: {
      images: [],
      foodType: "",
      weight: 0,
      peopleCount: 0,
      pickupReadyTime: "",
      expectedAmount: undefined,
      comments: "",
    },
  });

  const onSubmit = async (data: UploadFormValues) => {
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/restaurant/food-upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        console.error("Upload failed:", json);
        // TODO: show toast or map json.fieldErrors to form
        return;
      }

      setIsSuccess(true);

      setTimeout(() => {
        form.reset();
        setIsSuccess(false);
        router.push("/dashboard/restaurant/history");
      }, 3000);
    } catch (error) {
      console.error("Error submitting food upload:", error);
      // TODO: show toast
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="border-2 border-[var(--bhamasha-green)] bg-gradient-to-br from-[var(--bhamasha-green-soft)] to-white">
            <CardContent className="p-8 md:p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-[var(--bhamasha-green)] flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="size-10 text-white" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Thank You!
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Your food donation request has been submitted successfully.
              </p>
              <p className="text-sm text-muted-foreground">
                Our team will contact you shortly to arrange pickup.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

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
                <Upload className="size-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl">Upload Surplus Food</CardTitle>
                <CardDescription>
                  Share details about your surplus food donation
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                {/* Images Upload */}
                <FormField
                  control={form.control}
                  name="images"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Food Images *</FormLabel>
                      <FormControl>
                        <ImageUpload
                          value={field.value}
                          onChange={field.onChange}
                          maxImages={5}
                          autoUpload={true}
                        />
                      </FormControl>
                      <FormDescription>
                        Upload clear photos of the surplus food (up to 5 images)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Food Type */}
                <FormField
                  control={form.control}
                  name="foodType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Food Type *</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select food type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="rice">Rice</SelectItem>
                          <SelectItem value="chapati">Chapati</SelectItem>
                          <SelectItem value="sabzi">Sabzi</SelectItem>
                          <SelectItem value="mixed-meal">Mixed Meal</SelectItem>
                          <SelectItem value="dairy">Dairy</SelectItem>
                          <SelectItem value="bakery">Bakery</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Approximate Weight */}
                  <FormField
                    control={form.control}
                    name="weight"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Approximate Weight (kg) *</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            step="0.1"
                            min="0.1"
                            placeholder="e.g., 5.5"
                            {...field}
                            onChange={(e) =>
                              field.onChange(parseFloat(e.target.value) || 0)
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* People Count */}
                  <FormField
                    control={form.control}
                    name="peopleCount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>How Many People Can This Feed? *</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min="1"
                            placeholder="e.g., 50"
                            {...field}
                            onChange={(e) =>
                              field.onChange(parseInt(e.target.value) || 0)
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Expected Amount */}
                <FormField
                  control={form.control}
                  name="expectedAmount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Expected Payment Amount (₹)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.01"
                          min="0"
                          placeholder="e.g., 1000"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) => {
                            const value = e.target.value;
                            field.onChange(
                              value ? parseFloat(value) : undefined
                            );
                          }}
                        />
                      </FormControl>
                      <FormDescription>
                        Optional: Specify the amount you expect to receive for
                        this donation
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Pickup Ready Time */}
                <FormField
                  control={form.control}
                  name="pickupReadyTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pickup Ready Time *</FormLabel>
                      <FormControl>
                        <Input type="datetime-local" {...field} />
                      </FormControl>
                      <FormDescription>
                        When will the food be ready for pickup?
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Comments/Notes */}
                <FormField
                  control={form.control}
                  name="comments"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Additional Notes</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Any special instructions, dietary information, or notes about the food..."
                          className="min-h-24"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Optional: Add any relevant information about the food
                        donation
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Submit Button */}
                <div className="flex gap-4 pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="flex-1 bg-gradient-to-r from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] hover:from-[var(--bhamasha-primary-deep)] hover:to-[var(--bhamasha-blue)] text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 size-5 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Upload className="mr-2 size-5" />
                        Submit Donation
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => form.reset()}
                    disabled={isSubmitting}
                    className="border-[var(--bhamasha-primary-vibrant)] text-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-soft)] hover:border-[var(--bhamasha-primary-vibrant)]"
                  >
                    Reset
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
