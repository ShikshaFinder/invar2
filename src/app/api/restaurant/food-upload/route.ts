// app/api/restaurant/food-upload/route.ts
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const uploadFormSchema = z.object({
  images: z
    .array(z.string().url("Invalid image URL"))
    .min(1, "Please upload at least one image")
    .max(5, "Maximum 5 images allowed"),
  foodType: z
    .string()
    .min(1, "Please select a food type")
    .max(100, "Food type is too long"),
  weight: z.coerce
    .number({
      error: "Weight must be a number",
    })
    .min(0.1, "Weight must be at least 0.1 kg")
    .max(1000, "Weight cannot exceed 1000 kg"),
  peopleCount: z.coerce
    .number({
      error: "People count must be a number",
    })
    .int("Must be a whole number")
    .min(1, "Must feed at least 1 person")
    .max(10000, "Cannot exceed 10,000 people"),
  pickupReadyTime: z
    .string()
    .min(1, "Please specify when the food will be ready")
    .refine(
      (value) => {
        const d = new Date(value);
        return !Number.isNaN(d.getTime());
      },
      { message: "Pickup time must be a valid date/time" }
    ),
  expectedAmount: z.coerce
    .number({
      error: "Amount must be a number",
    })
    .positive("Amount must be greater than 0")
    .optional(),
  comments: z
    .string()
    .max(2000, "Comments cannot exceed 2000 characters")
    .optional(),
});

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id || session.user.role !== "RESTAURANT") {
      return NextResponse.json(
        { success: false, message: "Not authorized" },
        { status: 403 }
      );
    }

    const restaurant = await prisma.restaurant.findFirst({
      where: { ownerId: session.user.id },
    });

    if (!restaurant) {
      return NextResponse.json(
        { success: false, message: "Restaurant profile not found" },
        { status: 400 }
      );
    }

    const body = await req.json();
    const parsed = uploadFormSchema.safeParse(body);

    if (!parsed.success) {
      const { fieldErrors, formErrors } = parsed.error.flatten();
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          fieldErrors,
          formErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const donation = await prisma.foodDonation.create({
      data: {
        images: data.images,
        foodType: data.foodType,
        weightKg: data.weight,
        peopleCount: data.peopleCount,
        pickupReadyTime: new Date(data.pickupReadyTime),
        expectedAmount: data.expectedAmount ?? null,
        comments: data.comments ?? null,
        restaurantId: restaurant.id,
      },
    });

    return NextResponse.json(
      { success: true, donationId: donation.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("[FOOD_UPLOAD_POST_ERROR]", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Not authenticated" },
        { status: 401 }
      );
    }

    const userId = session.user.id as string;

    const restaurant = await prisma.restaurant.findFirst({
      where: { ownerId: userId },
    });

    if (!restaurant) {
      return NextResponse.json(
        {
          success: false,
          message: "Restaurant profile not found for this user",
        },
        { status: 400 }
      );
    }

    const donations = await prisma.foodDonation.findMany({
      where: { restaurantId: restaurant.id },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(
      {
        success: true,
        donations,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[FOOD_UPLOAD_GET_ERROR]", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load donations",
      },
      { status: 500 }
    );
  }
}
