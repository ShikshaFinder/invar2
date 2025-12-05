import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const updateSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  city: z.string().min(2),
  address: z.string().min(10),
});

// GET - Fetch restaurant settings
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (session.user.role !== "RESTAURANT") {
      return NextResponse.json(
        { error: "Only restaurant accounts can access this endpoint" },
        { status: 403 }
      );
    }

    // Get restaurant for this user
    const restaurant = await prisma.restaurant.findFirst({
      where: { ownerId: session.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        city: true,
        address: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!restaurant) {
      return NextResponse.json(
        { error: "Restaurant profile not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ restaurant }, { status: 200 });
  } catch (error) {
    console.error("[restaurant/settings GET]", error);
    return NextResponse.json(
      { error: "Unable to fetch restaurant settings" },
      { status: 500 }
    );
  }
}

// PUT - Update restaurant settings
export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (session.user.role !== "RESTAURANT") {
      return NextResponse.json(
        { error: "Only restaurant accounts can update this endpoint" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const parsed = updateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    // Find restaurant for this user
    const existingRestaurant = await prisma.restaurant.findFirst({
      where: { ownerId: session.user.id },
    });

    if (!existingRestaurant) {
      return NextResponse.json(
        { error: "Restaurant profile not found" },
        { status: 404 }
      );
    }

    // Update restaurant
    const restaurant = await prisma.restaurant.update({
      where: { id: existingRestaurant.id },
      data: {
        name: parsed.data.name,
        phone: parsed.data.phone,
        city: parsed.data.city,
        address: parsed.data.address,
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        city: true,
        address: true,
        updatedAt: true,
      },
    });

    return NextResponse.json(
      {
        message: "Restaurant settings updated successfully",
        restaurant,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[restaurant/settings PUT]", error);
    return NextResponse.json(
      { error: "Unable to update restaurant settings" },
      { status: 500 }
    );
  }
}
