import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || session.user.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { id, finalAmount } = body;

    if (!id || finalAmount === undefined || finalAmount === null) {
      return NextResponse.json(
        { success: false, error: "Donation ID and final amount are required" },
        { status: 400 }
      );
    }

    // Update donation payment status and final amount
    const donation = await prisma.foodDonation.update({
      where: { id },
      data: {
        finalAmount: parseFloat(finalAmount),
        paymentStatus: "paid",
      },
      include: {
        restaurant: true,
      },
    });

    // Create a restaurant payment record
    await prisma.restaurantPayment.create({
      data: {
        amount: parseFloat(finalAmount),
        paymentDate: new Date(),
        paymentMethod: "donation_payment",
        transactionRef: `DONATION-${donation.id}`,
        description: `Payment for food donation - ${donation.foodType} (${donation.weightKg}kg, ${donation.peopleCount} people)`,
        status: "completed",
        restaurantId: donation.restaurantId,
      },
    });

    return NextResponse.json({ success: true, donation });
  } catch (error) {
    console.error("[ADMIN_DONATIONS_PAY_ERROR]", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to process payment",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
