import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// This route handles post-OAuth redirects based on user role
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return NextResponse.redirect(new URL("/signin", process.env.NEXTAUTH_URL || "http://localhost:3000"));
  }

  const role = session.user.role;
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

  if (role === "ADMIN") {
    return NextResponse.redirect(new URL("/dashboard/admin", baseUrl));
  } else if (role === "CSR") {
    return NextResponse.redirect(new URL("/dashboard/csr", baseUrl));
  } else if (role === "RESTAURANT") {
    return NextResponse.redirect(new URL("/dashboard/restaurant", baseUrl));
  }

  // Fallback to home
  return NextResponse.redirect(new URL("/", baseUrl));
}
