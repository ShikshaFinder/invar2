import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const onboardingRequests =
      await prisma.restaurantOnboardingRequest.findMany({
        orderBy: {
          createdAt: "desc",
        },
      });

    return NextResponse.json({
      success: true,
      requests: onboardingRequests,
    });
  } catch (error) {
    console.error("[ADMIN_ONBOARDING_GET_ERROR]", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch onboarding requests" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { requestId, status } = body;

    if (!requestId || !status) {
      return NextResponse.json(
        { success: false, error: "Request ID and status are required" },
        { status: 400 }
      );
    }

    const validStatuses = [
      "new",
      "contacted",
      "onboarded",
      "rejected",
      "archived",
    ];
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { success: false, error: "Invalid status" },
        { status: 400 }
      );
    }

    const updatedRequest = await prisma.restaurantOnboardingRequest.update({
      where: { id: requestId },
      data: {
        status,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      request: updatedRequest,
    });
  } catch (error) {
    console.error("[ADMIN_ONBOARDING_PATCH_ERROR]", error);
    return NextResponse.json(
      { success: false, error: "Failed to update onboarding request" },
      { status: 500 }
    );
  }
}
