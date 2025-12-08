import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || session.user.role !== "ADMIN") {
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
    const { id, name, city, phone } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Restaurant ID required" },
        { status: 400 }
      );
    }

    const updateData: any = {};
    if (name) updateData.name = name;
    if (city !== undefined) updateData.city = city;
    if (phone !== undefined) updateData.phone = phone;

    const restaurant = await prisma.restaurant.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({ success: true, restaurant });
  } catch (error) {
    console.error("[ADMIN_RESTAURANTS_PATCH_ERROR]", error);
    return NextResponse.json(
      { success: false, error: "Failed to update restaurant" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || session.user.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Restaurant ID required" },
        { status: 400 }
      );
    }

    await prisma.restaurant.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Restaurant deleted successfully",
    });
  } catch (error) {
    console.error("[ADMIN_RESTAURANTS_DELETE_ERROR]", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete restaurant" },
      { status: 500 }
    );
  }
}
