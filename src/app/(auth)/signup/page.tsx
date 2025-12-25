"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { motion } from "framer-motion";
import { Loader2, Heart, Mail, Lock, User, Building2 } from "lucide-react";
import { FcGoogle } from "react-icons/fc";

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
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const signupSchema = z.object({
  name: z
    .string()
    .min(2, "Name must have at least 2 characters.")
    .max(60, "Name must be shorter than 60 characters.")
    .optional(),
  email: z.string().email("Please enter a valid email."),
  password: z.string().min(8, "Passwords must be at least 8 characters."),
  role: z.enum(["RESTAURANT", "ADMIN", "CSR"] as const),
});

type SignupValues = z.infer<typeof signupSchema>;

function SignupPageContent() {
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  const requestedRole = useMemo(() => {
    const roleParam = searchParams.get("role");
    if (roleParam === "CSR" || roleParam === "RESTAURANT" || roleParam === "ADMIN") {
      return roleParam;
    }
    return "RESTAURANT";
  }, [searchParams]);

  const nextPath = useMemo(() => {
    const raw = searchParams.get("next");
    return raw && raw.startsWith("/") ? raw : "";
  }, [searchParams]);

  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: undefined,
      email: "",
      password: "",
      role: requestedRole,
    },
  });

  useEffect(() => {
    form.setValue("role", requestedRole);
  }, [form, requestedRole]);

  const onSubmit = async (values: SignupValues) => {
    setServerMessage(null);
    setServerError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok) {
        setServerError(data.error ?? "Unable to create your account.");
        return;
      }

      setServerMessage(
        data.message ??
          "Account created. Check your email for the verification link."
      );
      form.reset({
        name: undefined,
        email: "",
        password: "",
        role: requestedRole,
      });

      const destination =
        nextPath ||
        (values.role === "CSR"
          ? "/dashboard/csr/setup"
          : values.role === "RESTAURANT"
          ? "/dashboard/restaurant/setup"
          : "/dashboard/admin");

      // Guide users straight into the right onboarding path after signup.
      setTimeout(() => {
        const url = destination
          ? `/signin?next=${encodeURIComponent(destination)}`
          : "/signin";
        router.push(url);
      }, 1200);
    } catch (error) {
      console.error(error);
      setServerError("Unexpected error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setServerMessage(null);
    setServerError(null);
    await signIn("google", { callbackUrl: "/api/auth/redirect" });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[var(--bhamasha-primary-soft)] via-white to-[var(--bhamasha-blue-soft)] px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] flex items-center justify-center">
              <Heart className="size-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-foreground">Bhamasha Trust</span>
          </Link>
        </div>

        <Card className="border-border/40 bg-white/80 backdrop-blur-sm shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-foreground">Create your account</CardTitle>
            <CardDescription className="text-muted-foreground">
              Join us in making a difference. We'll send you a verification email.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Name (optional)</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                          <Input
                            {...field}
                            value={field.value ?? ""}
                            onChange={(event) =>
                              field.onChange(
                                event.target.value.length
                                  ? event.target.value
                                  : undefined
                              )
                            }
                            placeholder="Your name"
                            className="pl-10 bg-white/50 border-border/60 focus:border-[var(--bhamasha-primary-vibrant)] focus:ring-[var(--bhamasha-primary-soft)]"
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Email</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                          <Input
                            {...field}
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            className="pl-10 bg-white/50 border-border/60 focus:border-[var(--bhamasha-primary-vibrant)] focus:ring-[var(--bhamasha-primary-soft)]"
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Account Type</FormLabel>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground z-10" />
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="pl-10 bg-white/50 border-border/60 focus:border-[var(--bhamasha-primary-vibrant)] focus:ring-[var(--bhamasha-primary-soft)]">
                              <SelectValue placeholder="Select account type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="RESTAURANT">
                              🍽️ Restaurant / Food Partner
                            </SelectItem>
                            <SelectItem value="CSR">
                              🏢 CSR Partner
                            </SelectItem>
                            <SelectItem value="ADMIN">
                              ⚙️ Administrator
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                          <Input
                            {...field}
                            type="password"
                            autoComplete="new-password"
                            placeholder="••••••••"
                            className="pl-10 bg-white/50 border-border/60 focus:border-[var(--bhamasha-primary-vibrant)] focus:ring-[var(--bhamasha-primary-soft)]"
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] hover:from-[var(--bhamasha-primary-deep)] hover:to-[var(--bhamasha-blue)] text-white shadow-lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Create account
                </Button>
              </form>
            </Form>

            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <span className="h-px flex-1 bg-border" />
                <span className="text-xs uppercase tracking-widest text-muted-foreground">
                  or
                </span>
                <span className="h-px flex-1 bg-border" />
              </div>
              <Button
                type="button"
                variant="outline"
                className="w-full border-border bg-white hover:bg-[var(--bhamasha-primary-soft)] text-foreground"
                onClick={handleGoogleSignUp}
              >
                <FcGoogle className="mr-2 h-5 w-5" />
                Continue with Google
              </Button>
            </div>

            {serverMessage && (
              <p className="rounded-lg bg-[var(--bhamasha-primary-soft)] border border-[var(--bhamasha-primary-vibrant)]/20 px-4 py-3 text-sm text-[var(--bhamasha-primary-deep)]">
                {serverMessage}
              </p>
            )}

            {serverError && (
              <p className="rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive">
                {serverError}
              </p>
            )}

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/signin"
                className="font-semibold text-[var(--bhamasha-primary-vibrant)] hover:text-[var(--bhamasha-primary-deep)] hover:underline"
              >
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-6">
          By creating an account, you agree to our Terms of Service and Privacy Policy
        </p>
      </motion.div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="size-6 animate-spin text-[var(--bhamasha-primary-vibrant)]" />
        </div>
      }
    >
      <SignupPageContent />
    </Suspense>
  );
}
