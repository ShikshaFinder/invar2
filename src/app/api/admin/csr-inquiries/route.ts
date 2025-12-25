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

    const csrInquiries = await prisma.cSRPartnershipInquiry.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      inquiries: csrInquiries,
    });
  } catch (error) {
    console.error("[ADMIN_CSR_GET_ERROR]", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch CSR inquiries" },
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
    const { inquiryId, status } = body;

    if (!inquiryId || !status) {
      return NextResponse.json(
        { success: false, error: "Inquiry ID and status are required" },
        { status: 400 }
      );
    }

    const validStatuses = [
      "new",
      "contacted",
      "in-progress",
      "converted",
      "archived",
    ];
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { success: false, error: "Invalid status" },
        { status: 400 }
      );
    }

    const updatedInquiry = await prisma.cSRPartnershipInquiry.update({
      where: { id: inquiryId },
      data: {
        status,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      inquiry: updatedInquiry,
    });
  } catch (error) {
    console.error("[ADMIN_CSR_PATCH_ERROR]", error);
    return NextResponse.json(
      { success: false, error: "Failed to update CSR inquiry" },
      { status: 500 }
    );
  }
}
