"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { motion } from "framer-motion";
import { Loader2, Heart, Mail, Lock } from "lucide-react";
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

const signinSchema = z.object({
  email: z.string().email("Please enter a valid email."),
  password: z.string().min(8, "Passwords must be at least 8 characters."),
});

type SigninValues = z.infer<typeof signinSchema>;
type PendingAction = "signin" | "forgot" | "resend" | null;

function SigninPageContent() {
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  const nextPath = useMemo(() => {
    const raw = searchParams.get("next");
    return raw && raw.startsWith("/") ? raw : "";
  }, [searchParams]);

  const isNextAllowedForRole = (role: string | undefined, path: string) => {
    if (!path || !path.startsWith("/")) return false;
    if (role === "CSR") return path.startsWith("/dashboard/csr");
    if (role === "RESTAURANT") return path.startsWith("/dashboard/restaurant");
    if (role === "ADMIN") return path.startsWith("/dashboard/admin");
    return false;
  };

  const form = useForm<SigninValues>({
    resolver: zodResolver(signinSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const runAction = async (action: PendingAction, fn: () => Promise<void>) => {
    setPendingAction(action);
    try {
      await fn();
    } catch (error) {
      console.error(error);
      setServerError("Something went wrong. Please try again.");
    } finally {
      setPendingAction(null);
    }
  };

  const handleSubmit = async (values: SigninValues) => {
    setServerMessage(null);
    setServerError(null);

    await runAction("signin", async () => {
      const result = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (result?.error) {
        setServerError(result.error);
        return;
      }

      setServerMessage("Signed in successfully. Redirecting...");
      form.reset({ email: values.email, password: "" });
      
      // Fetch the session to get user role and redirect accordingly
      const sessionRes = await fetch("/api/auth/session");
      const session = await sessionRes.json();
      
      const role = session?.user?.role;

      const roleDestination =
        role === "ADMIN"
          ? "/dashboard/admin"
          : role === "CSR"
          ? "/dashboard/csr"
          : role === "RESTAURANT"
          ? "/dashboard/restaurant"
          : "/";

      const destination =
        isNextAllowedForRole(role, nextPath) && nextPath
          ? nextPath
          : roleDestination;

      router.push(destination);
    });
  };

  const handleGoogleSignIn = async () => {
    setServerMessage(null);
    setServerError(null);
    await signIn("google", { callbackUrl: "/api/auth/redirect" });
  };

  const triggerForgotPassword = async () => {
    setServerMessage(null);
    setServerError(null);
    const email = form.getValues("email");

    if (!email) {
      setServerError("Enter your email address first.");
      return;
    }

    await runAction("forgot", async () => {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();

      if (!response.ok) {
        setServerError(data.error ?? "Unable to start password reset.");
        return;
      }

      setServerMessage(
        data.message ?? "Check your inbox for the reset instructions."
      );
    });
  };

  const triggerResendVerification = async () => {
    setServerMessage(null);
    setServerError(null);
    const email = form.getValues("email");

    if (!email) {
      setServerError("Enter your email address first.");
      return;
    }

    await runAction("resend", async () => {
      const response = await fetch("/api/auth/resend-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();

      if (!response.ok) {
        setServerError(data.error ?? "Unable to resend the verification link.");
        return;
      }

      setServerMessage(
        data.message ?? "If the account exists, we just sent a new link."
      );
    });
  };

  const isPending = (action: PendingAction) => pendingAction === action;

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
            <CardTitle className="text-2xl font-bold text-foreground">Welcome back</CardTitle>
            <CardDescription className="text-muted-foreground">
              Sign in to your account to continue
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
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
                            autoComplete="current-password"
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
                  disabled={isPending("signin")}
                >
                  {isPending("signin") && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Sign in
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
                onClick={handleGoogleSignIn}
              >
                <FcGoogle className="mr-2 h-5 w-5" />
                Continue with Google
              </Button>
            </div>

            <div className="flex flex-col gap-2 text-sm text-center">
              <button
                type="button"
                onClick={triggerForgotPassword}
                className="text-[var(--bhamasha-primary-vibrant)] transition hover:text-[var(--bhamasha-primary-deep)] hover:underline"
                disabled={isPending("forgot")}
              >
                {isPending("forgot") ? "Sending reset link..." : "Forgot password?"}
              </button>
              <button
                type="button"
                onClick={triggerResendVerification}
                className="text-muted-foreground transition hover:text-foreground hover:underline"
                disabled={isPending("resend")}
              >
                {isPending("resend")
                  ? "Resending verification..."
                  : "Resend verification email"}
              </button>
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
              Need an account?{" "}
              <Link
                href="/signup"
                className="font-semibold text-[var(--bhamasha-primary-vibrant)] hover:text-[var(--bhamasha-primary-deep)] hover:underline"
              >
                Create one
              </Link>
            </p>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-6">
          By signing in, you agree to our Terms of Service and Privacy Policy
        </p>
      </motion.div>
    </div>
  );
}

export default function SigninPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="size-6 animate-spin text-[var(--bhamasha-primary-vibrant)]" />
        </div>
      }
    >
      <SigninPageContent />
    </Suspense>
  );
}
