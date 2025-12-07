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

    // If no CSR partner profile, return empty data
    if (!session.user.csrPartnerId) {
      return NextResponse.json({
        totalContributed: 0,
        thisYear: 0,
        thisMonth: 0,
        averageContribution: 0,
        contributions: [],
      });
    }

    // Get CSR partner by ID from session
    const csrPartner = await prisma.cSRPartner.findUnique({
      where: { id: session.user.csrPartnerId },
      include: {
        payments: {
          orderBy: {
            paymentDate: "desc",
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
    const totalContributed = csrPartner.payments
      .filter((p) => p.status === "completed" && p.paymentType === "deposit")
      .reduce((sum, payment) => sum + payment.amount, 0);

    const now = new Date();
    const firstDayOfYear = new Date(now.getFullYear(), 0, 1);
    const thisYear = csrPartner.payments
      .filter(
        (p) =>
          p.status === "completed" &&
          p.paymentType === "deposit" &&
          new Date(p.paymentDate) >= firstDayOfYear
      )
      .reduce((sum, payment) => sum + payment.amount, 0);

    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const thisMonth = csrPartner.payments
      .filter(
        (p) =>
          p.status === "completed" &&
          p.paymentType === "deposit" &&
          new Date(p.paymentDate) >= firstDayOfMonth
      )
      .reduce((sum, payment) => sum + payment.amount, 0);

    const completedPayments = csrPartner.payments.filter(
      (p) => p.status === "completed" && p.paymentType === "deposit"
    );
    const averageMonthly =
      completedPayments.length > 0
        ? totalContributed / Math.max(completedPayments.length, 1)
        : 0;

    return NextResponse.json({
      stats: {
        totalContributed: totalContributed,
        thisYear,
        thisMonth,
        averageMonthly,
      },
      contributions: csrPartner.payments.map((payment) => ({
        id: payment.id,
        date: payment.paymentDate,
        description: payment.description || `CSR Contribution`,
        amount: payment.amount,
        transactionRef: payment.transactionRef || "N/A",
        paymentMethod: payment.paymentMethod || "Bank Transfer",
        status: payment.status,
      })),
    });
  } catch (error) {
    console.error("Error fetching contributions:", error);
    return NextResponse.json(
      { error: "Failed to fetch contributions" },
      { status: 500 }
    );
  }
}
