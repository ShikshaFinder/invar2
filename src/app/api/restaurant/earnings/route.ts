import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get user's restaurant
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        restaurants: {
          take: 1,
        },
      },
    });

    if (!user || user.restaurants.length === 0) {
      return NextResponse.json(
        { error: "Restaurant not found" },
        { status: 404 }
      );
    }

    const restaurantId = user.restaurants[0].id;

    // Get all payments for this restaurant
    const payments = await prisma.restaurantPayment.findMany({
      where: {
        restaurantId,
      },
      include: {
        csrPartner: {
          select: {
            companyName: true,
            contactEmail: true,
          },
        },
      },
      orderBy: {
        paymentDate: "desc",
      },
    });

    // Calculate metrics
    const totalEarned = payments
      .filter((p) => p.status === "completed")
      .reduce((sum, p) => sum + p.amount, 0);

    const withdrawableBalance = payments
      .filter((p) => p.status === "completed")
      .reduce((sum, p) => sum + p.amount, 0);

    // Get current month start
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const thisMonth = payments
      .filter(
        (p) => p.status === "completed" && new Date(p.paymentDate) >= monthStart
      )
      .reduce((sum, p) => sum + p.amount, 0);

    // Get pending payments
    const pendingAmount = payments
      .filter((p) => p.status === "pending")
      .reduce((sum, p) => sum + p.amount, 0);

    // Get food donations for earnings history
    const foodDonations = await prisma.foodDonation.findMany({
      where: {
        restaurantId,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 20,
    });

    // Get monthly trend (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);

    const monthlyPayments = await prisma.restaurantPayment.findMany({
      where: {
        restaurantId,
        status: "completed",
        paymentDate: {
          gte: sixMonthsAgo,
        },
      },
    });

    // Group by month
    const monthlyData: { [key: string]: number } = {};
    monthlyPayments.forEach((payment) => {
      const date = new Date(payment.paymentDate);
      const monthKey = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;
      monthlyData[monthKey] = (monthlyData[monthKey] || 0) + payment.amount;
    });

    const monthlyTrend = Object.keys(monthlyData)
      .sort()
      .map((key) => {
        const [year, month] = key.split("-");
        const date = new Date(parseInt(year), parseInt(month) - 1);
        return {
          month: date.toLocaleDateString("en-IN", { month: "short" }),
          amount: monthlyData[key],
        };
      });

    return NextResponse.json({
      metrics: {
        totalEarned,
        withdrawableBalance,
        thisMonth,
        pendingAmount,
        totalPayments: payments.length,
        completedPayments: payments.filter((p) => p.status === "completed")
          .length,
      },
      payments: payments.map((payment) => ({
        id: payment.id,
        amount: payment.amount,
        paymentDate: payment.paymentDate,
        paymentMethod: payment.paymentMethod,
        transactionRef: payment.transactionRef,
        description: payment.description,
        status: payment.status,
        csrPartner: payment.csrPartner,
        createdAt: payment.createdAt,
      })),
      foodDonations: foodDonations.map((donation) => ({
        id: donation.id,
        foodType: donation.foodType,
        quantity: donation.quantity,
        unit: donation.unit,
        status: donation.status,
        createdAt: donation.createdAt,
        estimatedMeals: donation.quantity * 2, // Placeholder calculation
      })),
      monthlyTrend,
    });
  } catch (error) {
    console.error("Error fetching restaurant earnings:", error);
    return NextResponse.json(
      { error: "Failed to fetch earnings data" },
      { status: 500 }
    );
  }
}
