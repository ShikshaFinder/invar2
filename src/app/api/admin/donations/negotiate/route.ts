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
    const { id, negotiatedAmount, negotiationNote } = body;

    if (!id || negotiatedAmount === undefined || negotiatedAmount === null) {
      return NextResponse.json(
        {
          success: false,
          error: "Donation ID and negotiated amount are required",
        },
        { status: 400 }
      );
    }

    const donation = await prisma.foodDonation.update({
      where: { id },
      data: {
        negotiatedAmount: parseFloat(negotiatedAmount),
        negotiationNote: negotiationNote || null,
        paymentStatus: "pending_approval",
        negotiationResponse: null, // Reset previous response
      },
    });

    return NextResponse.json({ success: true, donation });
  } catch (error) {
    console.error("[ADMIN_DONATIONS_NEGOTIATE_ERROR]", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to update negotiated amount",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
