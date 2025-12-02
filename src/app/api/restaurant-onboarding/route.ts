import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendRestaurantOnboardingNotification } from "@/lib/email";

const restaurantOnboardingSchema = z.object({
  businessName: z.string().min(2, "Business name is required").max(200),
  businessType: z.enum(["restaurant", "dairy", "bakery", "hotel", "caterer", "other"]),
  city: z.string().min(2, "City is required").max(100),
  contactPerson: z.string().min(2, "Contact person name is required").max(100),
  phone: z.string().min(10, "Please enter a valid phone number").max(20),
  email: z.string().email("Please enter a valid email address"),
  dailySurplus: z.enum(["less-than-10", "10-50", "50-100", "100-plus"]),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = restaurantOnboardingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const {
      businessName,
      businessType,
      city,
      contactPerson,
      phone,
      email,
      dailySurplus,
    } = parsed.data;

    // Save to database
    const onboardingRequest = await prisma.restaurantOnboardingRequest.create({
      data: {
        businessName,
        businessType,
        city,
        contactPerson,
        phone,
        email: email.toLowerCase(),
        dailySurplus,
        status: "new",
      },
    });

    // Send notification emails (non-blocking)
    sendRestaurantOnboardingNotification(
      businessName,
      businessType,
      city,
      contactPerson,
      phone,
      email,
      dailySurplus
    ).catch((error) => {
      console.error("[restaurant-onboarding] Failed to send notification email:", error);
    });

    return NextResponse.json(
      {
        message: "Thank you for your interest! We'll contact you within 24 hours to discuss a collection schedule that works for you.",
        id: onboardingRequest.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[restaurant-onboarding] Error processing restaurant onboarding form:", error);
    return NextResponse.json(
      { error: "Failed to submit onboarding request. Please try again later." },
      { status: 500 }
    );
  }
}
