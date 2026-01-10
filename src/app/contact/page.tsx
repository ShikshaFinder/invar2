"use client";

import { Suspense, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";

/**
 * The legacy contact page now routes visitors into the role-specific
 * signup/onboarding flow so they can share the right details immediately.
 */
function ContactPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { role, next } = useMemo(() => {
    const type = searchParams.get("type");
    const selectedRole =
      type?.toLowerCase() === "csr"
        ? "CSR"
        : type?.toLowerCase() === "restaurant"
        ? "RESTAURANT"
        : "CSR";

        
    const nextPath =
      selectedRole === "RESTAURANT"
        ? "/dashboard/restaurant/setup"
        : "/dashboard/csr/setup";

    return { role: selectedRole, next: nextPath };
  }, [searchParams]);

  useEffect(() => {
    const url = new URL("/signup", window.location.origin);
    url.searchParams.set("role", role);
    url.searchParams.set("next", next);
    url.searchParams.set("source", "contact");

    router.replace(url.toString());
  }, [next, role, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[var(--bhamasha-primary-soft)] via-white to-[var(--bhamasha-blue-soft)] px-4 py-12">
      <div className="w-full max-w-lg text-center space-y-4 bg-white/80 border border-border/60 rounded-xl p-8 shadow-lg">
        <div className="flex items-center justify-center gap-3 text-[var(--bhamasha-primary-vibrant)]">
          <Loader2 className="h-6 w-6 animate-spin" />
          <p className="text-lg font-semibold">Redirecting you to signup...</p>
        </div>
        <p className="text-sm text-muted-foreground">
          We now collect partnership details during signup so we can route you
          to the right onboarding steps for CSR teams or restaurants.
        </p>
        <div className="text-sm">
          If you are not redirected automatically,{" "}
          <Link
            className="font-semibold text-[var(--bhamasha-primary-vibrant)] hover:text-[var(--bhamasha-primary-deep)]"
            href={`/signup?role=${role}&next=${encodeURIComponent(next)}`}
          >
            continue to signup
          </Link>
          .
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-[var(--bhamasha-primary-vibrant)]" />
        </div>
      }
    >
      <ContactPageContent />
    </Suspense>
  );
}
