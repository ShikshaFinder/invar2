import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Verify user has CSR role
    if (session.user.role !== "CSR") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // If no CSR partner profile, return empty report data
    if (!session.user.csrPartnerId) {
      return NextResponse.json({
        totalPeopleImpacted: 0,
        totalMealsServed: 0,
        totalContributed: 0,
        videosPublished: 0,
        monthlyData: [],
        regionalData: [],
        topRestaurants: [],
      });
    }

    // Get CSR partner by ID from session
    const csrPartner = await prisma.cSRPartner.findUnique({
      where: { id: session.user.csrPartnerId },
      include: {
        impactVideos: {
          where: { status: "published" },
        },
        payments: {
          where: { status: "received" },
        },
      },
    });

    if (!csrPartner) {
      return NextResponse.json(
        { error: "CSR partner not found" },
        { status: 404 }
      );
    }

    // Calculate impact metrics
    const totalPeopleImpacted = csrPartner.impactVideos.reduce(
      (sum, video) => sum + (video.peopleImpacted || 0),
      0
    );

    const totalMealsServed = csrPartner.impactVideos.reduce(
      (sum, video) => sum + (video.mealsServed || 0),
      0
    );

    const totalVideosCreated = csrPartner.impactVideos.length;

    // Get restaurant partners count
    const restaurantsPartnered = await prisma.restaurant.count();

    // Get cities covered (from restaurants)
    const restaurants = await prisma.restaurant.findMany({
      select: { city: true },
      distinct: ["city"],
    });
    const citiesCovered = restaurants.length;

    const impactScore =
      totalPeopleImpacted > 10000
        ? 9.5
        : totalPeopleImpacted > 5000
        ? 8.0
        : 7.0;

    // Calculate monthly impact (last 12 months)
    const monthlyImpact = [];
    const now = new Date();

    for (let i = 11; i >= 0; i--) {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const nextMonthDate = new Date(
        now.getFullYear(),
        now.getMonth() - i + 1,
        1
      );

      const monthVideos = csrPartner.impactVideos.filter((video) => {
        const videoDate = new Date(video.createdAt);
        return videoDate >= monthDate && videoDate < nextMonthDate;
      });

      const people = monthVideos.reduce(
        (sum, v) => sum + (v.peopleImpacted || 0),
        0
      );
      const meals = monthVideos.reduce(
        (sum, v) => sum + (v.mealsServed || 0),
        0
      );

      monthlyImpact.push({
        month: monthDate.toLocaleDateString("en-US", { month: "short" }),
        people,
        meals,
      });
    }

    // Get top restaurants by meals donated
    const topRestaurants = await prisma.restaurant.findMany({
      include: {
        donations: {
          where: { status: "completed" },
        },
      },
      take: 5,
    });

    const topRestaurantsData = topRestaurants
      .map((restaurant) => ({
        name: restaurant.name,
        meals: restaurant.donations.reduce(
          (sum, d) => sum + (d.mealsCount || 0),
          0
        ),
        impact:
          restaurant.donations.reduce(
            (sum, d) => sum + (d.mealsCount || 0),
            0
          ) > 10000
            ? "High"
            : restaurant.donations.reduce(
                (sum, d) => sum + (d.mealsCount || 0),
                0
              ) > 5000
            ? "Medium"
            : "Low",
      }))
      .sort((a, b) => b.meals - a.meals)
      .slice(0, 5);

    // Regional breakdown (by city)
    const regionalBreakdown = await prisma.restaurant.findMany({
      select: {
        city: true,
        donations: {
          where: { status: "completed" },
          select: {
            mealsCount: true,
          },
        },
      },
    });

    const cityMap = new Map();
    regionalBreakdown.forEach((restaurant) => {
      const city = restaurant.city;
      const meals = restaurant.donations.reduce(
        (sum, d) => sum + (d.mealsCount || 0),
        0
      );

      if (cityMap.has(city)) {
        cityMap.set(city, cityMap.get(city) + meals);
      } else {
        cityMap.set(city, meals);
      }
    });

    const totalMeals = Array.from(cityMap.values()).reduce(
      (sum, m) => sum + m,
      0
    );
    const regionalData = Array.from(cityMap.entries())
      .map(([city, meals]) => ({
        city,
        people: Math.floor(meals * 0.12), // Estimate: ~12% of meals = people
        meals,
        percentage: totalMeals > 0 ? Math.round((meals / totalMeals) * 100) : 0,
      }))
      .sort((a, b) => b.meals - a.meals)
      .slice(0, 6);

    return NextResponse.json({
      metrics: {
        totalPeopleImpacted,
        totalMealsServed,
        totalVideosCreated,
        restaurantsPartnered,
        citiesCovered,
        impactScore,
      },
      monthlyImpact,
      topRestaurants: topRestaurantsData,
      regionalBreakdown: regionalData,
    });
  } catch (error) {
    console.error("Error fetching impact report:", error);
    return NextResponse.json(
      { error: "Failed to fetch impact report" },
      { status: 500 }
    );
  }
}
