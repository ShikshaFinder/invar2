import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const restaurants = await prisma.restaurant.findMany({
      include: {
        owner: {
          select: {
            name: true,
            email: true,
          },
        },
        donations: {
          select: {
            id: true,
            status: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const restaurantsWithStats = restaurants.map((restaurant) => ({
      ...restaurant,
      totalDonations: restaurant.donations.length,
      verifiedDonations: restaurant.donations.filter(
        (d) => d.status === "verified"
      ).length,
      pendingDonations: restaurant.donations.filter(
        (d) => d.status === "pending"
      ).length,
    }));

    return NextResponse.json({
      success: true,
      restaurants: restaurantsWithStats,
    });
  } catch (error) {
    console.error("[ADMIN_RESTAURANTS_GET_ERROR]", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch restaurants" },
      { status: 500 }
    );
  }
}
