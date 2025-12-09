import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // Debug log (remove in production)
    console.log("[Middleware]", {
      path,
      role: token?.role,
      restaurantId: token?.restaurantId,
      csrPartnerId: token?.csrPartnerId,
    });

    // Restaurant routes - only for RESTAURANT role
    if (path.startsWith("/dashboard/restaurant")) {
      if (token?.role !== "RESTAURANT") {
        console.log(
          "[Middleware] Non-restaurant user trying to access restaurant route, redirecting to dashboard"
        );
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
      // Check if restaurant profile exists (except on setup page)
      if (!token?.restaurantId && path !== "/dashboard/restaurant/setup") {
        console.log(
          "[Middleware] Restaurant user without profile, redirecting to setup"
        );
        return NextResponse.redirect(
          new URL("/dashboard/restaurant/setup", req.url)
        );
      }
    }

    // Admin routes - only for ADMIN role
    if (path.startsWith("/dashboard/admin")) {
      if (token?.role !== "ADMIN") {
        console.log(
          "[Middleware] Non-admin user trying to access admin route, redirecting to dashboard"
        );
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
    }

    // CSR routes - only for CSR role
    if (path.startsWith("/dashboard/csr")) {
      if (token?.role !== "CSR") {
        console.log(
          "[Middleware] Non-CSR user trying to access CSR route, redirecting to dashboard"
        );
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
      // Check if CSR profile exists (except on setup page)
      if (!token?.csrPartnerId && path !== "/dashboard/csr/setup") {
        console.log(
          "[Middleware] CSR user without profile, redirecting to setup"
        );
        return NextResponse.redirect(new URL("/dashboard/csr/setup", req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: [
    "/dashboard/restaurant/:path*",
    "/dashboard/admin/:path*",
    "/dashboard/csr/:path*",
  ],
};
