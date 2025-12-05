import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access denied. Admin only." },
        { status: 403 }
      );
    }

    // Fetch admin statistics
    const [
      totalRestaurants,
      totalDonations,
      pendingOnboarding,
      contactMessages,
      csrInquiries,
    ] = await Promise.all([
      prisma.restaurant.count(),
      prisma.foodDonation.count(),
      prisma.restaurantOnboardingRequest.count({
        where: { status: "new" },
      }),
      prisma.contactFormSubmission.count({
        where: { status: "new" },
      }),
      prisma.cSRPartnershipInquiry.count({
        where: { status: "new" },
      }),
    ]);

    return NextResponse.json(
      {
        totalRestaurants,
        totalDonations,
        pendingOnboarding,
        contactMessages,
        csrInquiries,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[admin/stats]", error);
    return NextResponse.json(
      { error: "Unable to fetch statistics" },
      { status: 500 }
    );
  }
}
