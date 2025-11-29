"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const csrFormSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  contactPersonName: z.string().min(2, "Contact person name is required"),
  workEmail: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  csrBudgetRange: z.string().min(1, "Please select a budget range"),
  csrBudgetOther: z.string().optional(),
  city: z.string().min(2, "City is required"),
  message: z.string().min(10, "Please provide more details about your interest"),
});

type CSRFormValues = z.infer<typeof csrFormSchema>;

export function CSRPartnershipForm() {
  const form = useForm<CSRFormValues>({
    resolver: zodResolver(csrFormSchema),
    defaultValues: {
      companyName: "",
      contactPersonName: "",
      workEmail: "",
      phone: "",
      csrBudgetRange: "",
      csrBudgetOther: "",
      city: "",
      message: "",
    },
  });

  const onSubmit = (data: CSRFormValues) => {
    console.log("CSR Partnership Form Data:", data);
    // TODO: Implement API call
    alert("Thank you for your interest! We'll get back to you within 24 hours.");
    form.reset();
  };

  const budgetRange = form.watch("csrBudgetRange");

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Start Your CSR Partnership</CardTitle>
        <CardDescription>
          Fill out the form below and our team will contact you to discuss your CSR goals, budget, and how we can create meaningful impact together.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="companyName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Name *</FormLabel>
                    <FormControl>
                      <Input placeholder="Your company name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="contactPersonName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Person Name *</FormLabel>
                    <FormControl>
                      <Input placeholder="Your name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="workEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Work Email *</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="your.email@company.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone *</FormLabel>
                    <FormControl>
                      <Input type="tel" placeholder="+91 XXXXX XXXXX" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="csrBudgetRange"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>CSR Budget Range *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your CSR budget range" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="under-5l">Under ₹5 Lakhs</SelectItem>
                      <SelectItem value="5l-25l">₹5 Lakhs - ₹25 Lakhs</SelectItem>
                      <SelectItem value="25l-1cr">₹25 Lakhs - ₹1 Crore</SelectItem>
                      <SelectItem value="above-1cr">Above ₹1 Crore</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {budgetRange === "other" && (
              <FormField
                control={form.control}
                name="csrBudgetOther"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Please specify your budget range</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., ₹50 Lakhs - ₹75 Lakhs" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City *</FormLabel>
                  <FormControl>
                    <Input placeholder="Your city" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Message / Specific Interests *</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us about your CSR goals, preferred impact areas, or any specific requirements..."
                      rows={6}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              size="lg"
              className="w-full bg-[var(--bhamasha-primary-vibrant)] hover:bg-[var(--bhamasha-primary-deep)] text-white"
            >
              Submit Partnership Inquiry
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}


