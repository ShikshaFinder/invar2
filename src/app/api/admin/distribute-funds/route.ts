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
    const {
      csrPartnerId,
      restaurantId,
      amount,
      paymentMethod,
      transactionRef,
      description,
    } = body;

    // Validate required fields
    if (!csrPartnerId || !restaurantId || !amount || amount <= 0) {
      return NextResponse.json(
        { error: "CSR Partner, Restaurant, and valid amount are required" },
        { status: 400 }
      );
    }

    if (!paymentMethod || !transactionRef) {
      return NextResponse.json(
        { error: "Payment method and transaction reference are required" },
        { status: 400 }
      );
    }

    // Get CSR Partner and verify sufficient balance
    const csrPartner = await prisma.cSRPartner.findUnique({
      where: { id: csrPartnerId },
      include: {
        payments: {
          where: {
            status: "completed",
          },
          select: {
            amount: true,
          },
        },
      },
    });

    if (!csrPartner) {
      return NextResponse.json(
        { error: "CSR Partner not found" },
        { status: 404 }
      );
    }

    // Calculate available balance
    const totalReceived = csrPartner.payments.reduce(
      (sum, p) => sum + p.amount,
      0
    );
    const availableBalance = totalReceived - csrPartner.totalSpent;

    if (availableBalance < parseFloat(amount)) {
      return NextResponse.json(
        {
          error: `Insufficient balance. Available: ₹${availableBalance}, Requested: ₹${amount}`,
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

      // 1. Create CSR withdrawal payment record
      const csrPayment = await tx.cSRPayment.create({
        data: {
          amount: parsedAmount,
          paymentMethod,
          transactionRef,
          description: description || `Fund distribution to ${restaurant.name}`,
          paymentType: "withdrawal",
          status: "completed",
          paymentDate: new Date(),
          csrPartnerId,
        },
      });

      // 2. Update CSR Partner totalSpent
      const updatedCSRPartner = await tx.cSRPartner.update({
        where: { id: csrPartnerId },
        data: {
          totalSpent: {
            increment: parsedAmount,
          },
        },
      });

      // 3. Create Restaurant payment record
      const restaurantPayment = await tx.restaurantPayment.create({
        data: {
          amount: parsedAmount,
          paymentMethod,
          transactionRef,
          description: description || `CSR fund from ${csrPartner.companyName}`,
          status: "completed",
          paymentDate: new Date(),
          restaurantId,
          csrPartnerId, // Track which CSR funded this
          csrPaymentId: csrPayment.id, // Link to CSR payment
        },
      });

      return {
        csrPayment,
        restaurantPayment,
        updatedCSRPartner,
      };
    });

    // Calculate remaining balance after distribution
    const totalReceivedAfter = csrPartner.payments.reduce(
      (sum, p) => sum + p.amount,
      0
    );
    const remainingBalance =
      totalReceivedAfter - (csrPartner.totalSpent + parseFloat(amount));

    return NextResponse.json({
      success: true,
      message: `Successfully distributed ₹${amount} from ${csrPartner.companyName} to ${restaurant.name}`,
      csrPayment: result.csrPayment,
      restaurantPayment: result.restaurantPayment,
      remainingBalance,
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

    // Get all CSR partners with their total received funds
    const csrPartners = await prisma.cSRPartner.findMany({
      where: {
        status: "active",
      },
      orderBy: {
        companyName: "asc",
      },
      select: {
        id: true,
        companyName: true,
        totalSpent: true,
      },
      include: {
        payments: {
          where: {
            status: "completed",
          },
          select: {
            amount: true,
          },
        },
      },
    });

    // Calculate available balance for each CSR partner
    const csrPartnersWithBalance = csrPartners
      .map((csr) => {
        const totalReceived = csr.payments.reduce(
          (sum, p) => sum + p.amount,
          0
        );
        const availableBalance = totalReceived - csr.totalSpent;

        return {
          id: csr.id,
          companyName: csr.companyName,
          totalSpent: csr.totalSpent,
          totalReceived,
          availableBalance,
        };
      })
      .filter((csr) => csr.availableBalance > 0); // Only show CSRs with available funds

    // Get all active restaurants
    const restaurants = await prisma.restaurant.findMany({
      orderBy: {
        name: "asc",
      },
      select: {
        id: true,
        name: true,
        city: true,
        email: true,
      },
    });

    return NextResponse.json({
      csrPartners: csrPartnersWithBalance,
      restaurants,
    });
  } catch (error) {
    console.error("Error fetching distribution data:", error);
    return NextResponse.json(
      { error: "Failed to fetch data" },
      { status: 500 }
    );
  }
}
