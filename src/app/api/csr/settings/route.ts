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

    // If no CSR partner profile, return null to indicate setup needed
    if (!session.user.csrPartnerId) {
      return NextResponse.json({ csrPartner: null });
    }

    // Get CSR partner by ID from session
    const csrPartner = await prisma.cSRPartner.findUnique({
      where: { id: session.user.csrPartnerId },
    });

    if (!csrPartner) {
      return NextResponse.json(
        { error: "CSR partner not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      csrPartner: {
        companyName: csrPartner.companyName,
        contactPersonName: csrPartner.contactPersonName,
        contactEmail: csrPartner.contactEmail,
        contactPhone: csrPartner.contactPhone,
        city: csrPartner.city,
        status: csrPartner.status,
        createdAt: csrPartner.createdAt,
      },
    });
  } catch (error) {
    console.error("Error fetching CSR settings:", error);
    return NextResponse.json(
      { error: "Failed to fetch settings" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Verify user has CSR role
    if (session.user.role !== "CSR") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Verify CSR partner ID exists
    if (!session.user.csrPartnerId) {
      return NextResponse.json(
        { error: "CSR profile not found" },
        { status: 404 }
      );
    }

    const body = await request.json();
    const { companyName, contactPersonName, contactEmail, contactPhone, city } =
      body;

    // Update CSR partner using ID from session
    const updatedPartner = await prisma.cSRPartner.update({
      where: { id: session.user.csrPartnerId },
      data: {
        companyName,
        contactPersonName,
        contactEmail,
        contactPhone,
        city,
      },
    });

    return NextResponse.json({
      message: "Settings updated successfully",
      csrPartner: updatedPartner,
    });
  } catch (error) {
    console.error("Error updating CSR settings:", error);
    return NextResponse.json(
      { error: "Failed to update settings" },
      { status: 500 }
    );
  }
}
