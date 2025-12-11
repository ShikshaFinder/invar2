import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET public statistics for the impact section (no auth required)
export async function GET() {
  try {
    // Fetch all statistics in parallel for performance
    const [
      totalRestaurants,
      totalCSRPartners,
      deliveredDonations,
      totalFoodWeight,
    ] = await Promise.all([
      // Count all restaurants
      prisma.restaurant.count(),
      
      // Count active CSR partners
      prisma.cSRPartner.count({
        where: { status: "active" },
      }),
      
      // Get all delivered donations to calculate meals
      prisma.foodDonation.findMany({
        where: { status: "delivered" },
        select: {
          peopleCount: true,
          weightKg: true,
        },
      }),
      
      // Get total food weight from all donations
      prisma.foodDonation.aggregate({
        where: { status: "delivered" },
        _sum: {
          weightKg: true,
        },
      }),
    ]);

    // Calculate total meals donated (sum of peopleCount from all delivered donations)
    const totalMealsDonated = deliveredDonations.reduce(
      (sum, donation) => sum + (donation.peopleCount || 0),
      0
    );

    // Estimate animals fed based on food weight (assume 0.5kg per animal feeding)
    // This is a rough estimate - can be adjusted based on actual data
    const totalWeightKg = totalFoodWeight._sum.weightKg || 0;
    const estimatedAnimalsFed = Math.floor(totalWeightKg * 0.3); // 30% of food weight goes to animals

    return NextResponse.json({
      mealsDonated: totalMealsDonated,
      animalsFed: estimatedAnimalsFed > 0 ? estimatedAnimalsFed : 0,
      partnerRestaurants: totalRestaurants,
      csrPartners: totalCSRPartners,
    });
  } catch (error) {
    console.error("Error fetching public stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch statistics" },
      { status: 500 }
    );
  }
}
