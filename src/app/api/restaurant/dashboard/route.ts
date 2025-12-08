import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get restaurant ID from session
    const restaurantId = (session.user as any).restaurantId;

    if (!restaurantId) {
      return NextResponse.json(
        { error: "Restaurant profile not found" },
        { status: 404 }
      );
    }

    // Fetch all donations for this restaurant
    const donations = await prisma.foodDonation.findMany({
      where: { restaurantId },
      select: {
        id: true,
        foodType: true,
        weightKg: true,
        peopleCount: true,
        status: true,
        createdAt: true,
        images: true,
      },
      orderBy: { createdAt: "desc" },
    });

    // Fetch all payments for this restaurant
    const payments = await prisma.restaurantPayment.findMany({
      where: {
        restaurantId,
        status: "completed",
      },
      select: {
        amount: true,
        paymentDate: true,
      },
    });

    // Calculate metrics
    const totalMeals = donations.reduce(
      (sum, d) => sum + (d.peopleCount || 0),
      0
    );
    const totalWeight = donations.reduce((sum, d) => sum + d.weightKg, 0);
    const totalEarnings = payments.reduce((sum, p) => sum + p.amount, 0);

    // People impacted (assuming each meal serves one person)
    const peopleImpacted = totalMeals;

    // Get latest 3 donations with more details
    const latestDonations = donations.slice(0, 3).map((donation) => ({
      id: donation.id,
      date: donation.createdAt,
      foodType: donation.foodType,
      image: donation.images[0] || "/images/hero-image.jpg",
      mealsDonated: donation.peopleCount,
      status: donation.status,
    }));

    // Calculate this week's impact
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const thisWeekDonations = donations.filter(
      (d) => new Date(d.createdAt) >= oneWeekAgo
    );
    const thisWeekPeopleImpacted = thisWeekDonations.reduce(
      (sum, d) => sum + (d.peopleCount || 0),
      0
    );

    // Calculate this month's impact
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

    const thisMonthDonations = donations.filter(
      (d) => new Date(d.createdAt) >= oneMonthAgo
    );
    const thisMonthPeopleImpacted = thisMonthDonations.reduce(
      (sum, d) => sum + (d.peopleCount || 0),
      0
    );

    // Get unique locations (cities) where food was donated
    const locations = await prisma.foodDonation.findMany({
      where: {
        restaurantId,
        status: { in: ["verified", "delivered"] },
        createdAt: { gte: oneWeekAgo },
      },
      select: {
        restaurant: {
          select: {
            city: true,
          },
        },
      },
    });

    const uniqueLocations = new Set(
      locations.map((l) => l.restaurant.city).filter(Boolean)
    ).size;

    return NextResponse.json({
      metrics: {
        totalMeals,
        totalWeight: Math.round(totalWeight * 10) / 10,
        peopleImpacted,
        earnings: Math.round(totalEarnings),
      },
      latestDonations,
      weeklyImpact: {
        peopleImpacted: thisWeekPeopleImpacted,
        locationsReached: uniqueLocations || 1,
          },
      monthlyImpact: {
        peopleImpacted: thisMonthPeopleImpacted,
      },
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard statistics" },
      { status: 500 }
    );
  }
}
