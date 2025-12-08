import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Verify user has ADMIN role
    if (session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Forbidden - Admin access required" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { restaurantId, amount, paymentMethod, transactionRef, description } =
      body;

    // Validate required fields
    if (!restaurantId || !amount || amount <= 0) {
      return NextResponse.json(
        { error: "Restaurant and valid amount are required" },
        { status: 400 }
      );
    }

    if (!paymentMethod || !transactionRef) {
      return NextResponse.json(
        { error: "Payment method and transaction reference are required" },
        { status: 400 }
      );
    }

    // Calculate Bhamasha's total available fund pool
    // Total funds = All CSR deposits (completed) - All restaurant payments (completed)
    const allCSRDeposits = await prisma.cSRPayment.findMany({
      where: {
        status: "completed",
        paymentType: "deposit",
      },
      select: {
        amount: true,
      },
    });

    const allRestaurantPayments = await prisma.restaurantPayment.findMany({
      where: {
        status: "completed",
      },
      select: {
        amount: true,
      },
    });

    const totalCSRFunds = allCSRDeposits.reduce((sum, p) => sum + p.amount, 0);
    const totalDistributed = allRestaurantPayments.reduce(
      (sum, p) => sum + p.amount,
      0
    );
    const availableBalance = totalCSRFunds - totalDistributed;

    if (availableBalance < parseFloat(amount)) {
      return NextResponse.json(
        {
          error: `Insufficient funds. Available: ₹${availableBalance.toLocaleString(
            "en-IN"
          )}, Requested: ₹${parseFloat(amount).toLocaleString("en-IN")}`,
        },
        { status: 400 }
      );
    }

    // Verify restaurant exists
    const restaurant = await prisma.restaurant.findUnique({
      where: { id: restaurantId },
    });

    if (!restaurant) {
      return NextResponse.json(
        { error: "Restaurant not found" },
        { status: 404 }
      );
    }

    // Perform distribution in a transaction
    const result = await prisma.$transaction(async (tx) => {
      const parsedAmount = parseFloat(amount);

      // Create Restaurant payment record from Bhamasha fund pool
      const restaurantPayment = await tx.restaurantPayment.create({
        data: {
          amount: parsedAmount,
          paymentMethod,
          transactionRef,
          description: description || `Payment from Bhamasha fund pool`,
          status: "completed",
          paymentDate: new Date(),
          restaurantId,
          csrPartnerId: null, // No specific CSR - from general pool
          csrPaymentId: null, // No specific CSR payment link
        },
      });

      return {
        restaurantPayment,
      };
    });

    // Calculate remaining balance after distribution
    const remainingBalance = availableBalance - parseFloat(amount);

    return NextResponse.json({
      success: true,
      message: `Successfully distributed ₹${parseFloat(amount).toLocaleString(
        "en-IN"
      )} to ${restaurant.name} from Bhamasha fund pool`,
      restaurantPayment: result.restaurantPayment,
      remainingBalance,
      totalPoolFunds: totalCSRFunds,
    });
  } catch (error) {
    console.error("Error distributing funds:", error);
    return NextResponse.json(
      { error: "Failed to distribute funds" },
      { status: 500 }
    );
  }
}

// GET endpoint to fetch CSR partners and restaurants for distribution
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Calculate Bhamasha's total fund pool
    const allCSRDeposits = await prisma.cSRPayment.findMany({
      where: {
        status: "completed",
        paymentType: "deposit",
      },
      select: {
        amount: true,
      },
    });

    const allRestaurantPayments = await prisma.restaurantPayment.findMany({
      where: {
        status: "completed",
      },
      select: {
        amount: true,
      },
    });

    const totalCSRFunds = allCSRDeposits.reduce((sum, p) => sum + p.amount, 0);
    const totalDistributed = allRestaurantPayments.reduce(
      (sum, p) => sum + p.amount,
      0
    );
    const availableFunds = totalCSRFunds - totalDistributed;

    // Get all active restaurants with their delivered donations
    const restaurants = await prisma.restaurant.findMany({
      orderBy: {
        name: "asc",
      },
      include: {
        donations: {
          where: {
            status: "delivered",
          },
          select: {
            peopleCount: true,
          },
        },
        payments: {
          select: {
            amount: true,
          },
        },
      },
    });

    // Calculate eligible amount for each restaurant
    // Rate: ₹50 per person fed
    const RATE_PER_PERSON = 50;

    const restaurantsWithEligibility = restaurants.map((restaurant) => {
      const totalPeopleFed = restaurant.donations.reduce(
        (sum, d) => sum + d.peopleCount,
        0
      );
      const totalEligibleAmount = totalPeopleFed * RATE_PER_PERSON;
      const totalPaid = restaurant.payments.reduce(
        (sum, p) => sum + p.amount,
        0
      );
      const pendingAmount = totalEligibleAmount - totalPaid;

      return {
        id: restaurant.id,
        name: restaurant.name,
        city: restaurant.city,
        email: restaurant.email,
        totalPeopleFed,
        totalEligibleAmount,
        totalPaid,
        pendingAmount: pendingAmount > 0 ? pendingAmount : 0,
      };
    });

    return NextResponse.json({
      availableFunds,
      totalCSRFunds,
      totalDistributed,
      restaurants: restaurantsWithEligibility,
    });
  } catch (error) {
    console.error("Error fetching distribution data:", error);
    return NextResponse.json(
      { error: "Failed to fetch data" },
      { status: 500 }
    );
  }
}
