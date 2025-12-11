import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET all restaurants and CSR partners for directory display
export async function GET() {
  try {
    // Get all restaurants (publicly visible info only)
    const restaurants = await prisma.restaurant.findMany({
      select: {
        id: true,
        name: true,
        city: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });

    // Get all active CSR partners (publicly visible info only)
    const csrPartners = await prisma.cSRPartner.findMany({
      where: { status: "active" },
      select: {
        id: true,
        companyName: true,
        city: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      restaurants,
      csrPartners,
    });
  } catch (error) {
    console.error("Error fetching directory:", error);
    return NextResponse.json(
      { error: "Failed to fetch directory" },
      { status: 500 }
    );
  }
}
