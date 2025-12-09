import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id || session.user.role !== "RESTAURANT") {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 403 }
      );
    }

    const restaurant = await prisma.restaurant.findFirst({
      where: { ownerId: session.user.id },
    });

    if (!restaurant) {
      return NextResponse.json(
        { success: false, error: "Restaurant profile not found" },
        { status: 400 }
      );
    }

    const body = await req.json();
    const { id, response } = body;

    if (!id || !response || !["approved", "rejected"].includes(response)) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Donation ID and valid response (approved/rejected) are required",
        },
        { status: 400 }
      );
    }

    // Verify the donation belongs to this restaurant
    const donation = await prisma.foodDonation.findFirst({
      where: {
        id,
        restaurantId: restaurant.id,
        paymentStatus: "pending_approval",
      },
    });

    if (!donation) {
      return NextResponse.json(
        { success: false, error: "Donation not found or not pending approval" },
        { status: 404 }
      );
    }

    const updatedDonation = await prisma.foodDonation.update({
      where: { id },
      data: {
        negotiationResponse: response,
        paymentStatus: response,
      },
    });

    return NextResponse.json({ success: true, donation: updatedDonation });
  } catch (error) {
    console.error("[RESTAURANT_DONATION_RESPOND_ERROR]", error);
    return NextResponse.json(
      { success: false, error: "Failed to respond to negotiation" },
      { status: 500 }
    );
  }
}
