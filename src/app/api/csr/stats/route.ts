import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Verify user has CSR role
    if (session.user.role !== "CSR") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // If no CSR partner profile, return empty stats
    if (!session.user.csrPartnerId) {
      return NextResponse.json({
        totalContributions: 0,
        totalAmount: 0,
        peopleImpacted: 0,
        mealsServed: 0,
        activeVideos: 0,
        recentContributions: [],
      });
    }

    // Get CSR partner by ID from session
    const csrPartner = await prisma.cSRPartner.findUnique({
      where: { id: session.user.csrPartnerId },
      include: {
        impactVideos: {
          where: { status: "published" },
        },
        payments: {
          where: {
            status: "completed",
            paymentType: "deposit",
          },
        },
      },
    });

    if (!csrPartner) {
      return NextResponse.json(
        { error: "CSR partner not found" },
        { status: 404 }
      );
    }

    // Calculate statistics
    const totalContributions = csrPartner.payments.length;
    const totalSpent = csrPartner.totalSpent || 0;

    const peopleImpacted = csrPartner.impactVideos.reduce(
      (sum, video) => sum + (video.peopleImpacted || 0),
      0
    );

    const mealsServed = csrPartner.impactVideos.reduce(
      (sum, video) => sum + (video.mealsServed || 0),
      0
    );

    const totalVideos = csrPartner.impactVideos.length;

    // Get restaurant count that received payments (would need to join with restaurants)
    const restaurantsHelped = await prisma.restaurant.count({
      where: {
        payments: {
          some: {
            status: "completed",
          },
        },
      },
    });

    // Calculate this month's contribution
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const thisMonthPayments = csrPartner.payments.filter(
      (payment) => new Date(payment.paymentDate) >= firstDayOfMonth
    );
    const thisMonthAmount = thisMonthPayments.reduce(
      (sum, payment) => sum + payment.amount,
      0
    );

    // Calculate this year's contribution
    const firstDayOfYear = new Date(now.getFullYear(), 0, 1);
    const thisYearPayments = csrPartner.payments.filter(
      (payment) => new Date(payment.paymentDate) >= firstDayOfYear
    );
    const thisYearAmount = thisYearPayments.reduce(
      (sum, payment) => sum + payment.amount,
      0
    );

    return NextResponse.json({
      totalContributions,
      totalSpent,
      peopleImpacted,
      mealsServed,
      activeVideos: totalVideos,
      thisMonthAmount,
      thisYearAmount,
    });
  } catch (error) {
    console.error("Error fetching CSR stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch statistics" },
      { status: 500 }
    );
  }
}
