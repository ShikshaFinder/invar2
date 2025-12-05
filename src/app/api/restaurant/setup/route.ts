import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const setupSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  city: z.string().min(2),
  address: z.string().min(10),
});

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (session.user.role !== "RESTAURANT") {
      return NextResponse.json(
        { error: "Only restaurant accounts can create restaurant profiles" },
        { status: 403 }
      );
    }

    // Check if restaurant already exists
    const existingRestaurant = await prisma.restaurant.findFirst({
      where: { ownerId: session.user.id },
    });

    if (existingRestaurant) {
      return NextResponse.json(
        { error: "Restaurant profile already exists" },
        { status: 409 }
      );
    }

    const body = await request.json();
    const parsed = setupSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const restaurant = await prisma.restaurant.create({
      data: {
        name: parsed.data.name,
        email: session.user.email!,
        phone: parsed.data.phone,
        city: parsed.data.city,
        address: parsed.data.address,
        ownerId: session.user.id,
      },
    });

    return NextResponse.json(
      {
        message: "Restaurant profile created successfully",
        restaurant: {
          id: restaurant.id,
          name: restaurant.name,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[restaurant/setup]", error);
    return NextResponse.json(
      { error: "Unable to create restaurant profile" },
      { status: 500 }
    );
  }
}

// GET endpoint to check if restaurant exists
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const restaurant = await prisma.restaurant.findFirst({
      where: { ownerId: session.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        city: true,
        address: true,
      },
    });

    return NextResponse.json({ restaurant }, { status: 200 });
  } catch (error) {
    console.error("[restaurant/setup GET]", error);
    return NextResponse.json(
      { error: "Unable to fetch restaurant profile" },
      { status: 500 }
    );
  }
}
