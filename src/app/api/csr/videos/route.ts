import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Verify user has CSR role
    if (session.user.role !== "CSR") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // If no CSR partner profile, return empty array
    if (!session.user.csrPartnerId) {
      return NextResponse.json({ videos: [] });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    // Fetch videos for this CSR partner using ID from session
    const whereClause: any = {
      csrPartnerId: session.user.csrPartnerId,
    };

    if (status) {
      whereClause.status = status;
    }

    const videos = await prisma.impactVideo.findMany({
      where: whereClause,
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({ videos });
  } catch (error) {
    console.error("Error fetching videos:", error);
    return NextResponse.json(
      { error: "Failed to fetch videos" },
      { status: 500 }
    );
  }
}
