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

    const user = session.user;

    // Verify user has CSR role
    if (!user || user.role !== "CSR") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Verify CSR partner ID exists
    if (!user.csrPartnerId) {
      return NextResponse.json(
        {
          error:
            "CSR profile not set up. Please complete your profile setup first at /dashboard/csr/setup",
        },
        { status: 404 }
      );
    }

    const csrPartnerId = user.csrPartnerId as string;

    const body = await request.json();
    const { amount, paymentMethod, transactionRef, description } = body;

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    if (!paymentMethod || !transactionRef) {
      return NextResponse.json(
        { error: "Payment method and transaction reference are required" },
        { status: 400 }
      );
    }

    // Create payment record and update CSR partner balance in a transaction
    const result = await prisma.$transaction(async (tx) => {
      // Create payment record
      const payment = await tx.cSRPayment.create({
        data: {
          amount: parseFloat(amount),
          paymentMethod,
          transactionRef,
          description: description || "Fund deposit",
          paymentType: "deposit",
          status: "pending",
          paymentDate: new Date(),
          csrPartnerId,
        },
      });

      // Update CSR partner totalSpent
      const updatedPartner = await tx.cSRPartner.update({
        where: { id: csrPartnerId },
        data: {
          totalSpent: {
            increment: parseFloat(amount),
          },
        },
      });

      return { payment, partner: updatedPartner };
    });

    return NextResponse.json({
      success: true,
      payment: result.payment,
      totalSpent: result.partner.totalSpent,
    });
  } catch (error) {
    console.error("Error adding funds:", error);
    return NextResponse.json({ error: "Failed to add funds" }, { status: 500 });
  }
}
