import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Verify user has CSR role
    if (session.user.role !== "CSR") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Check if user already has a CSR partner profile
    if (session.user.csrPartnerId) {
      return NextResponse.json(
        { error: "CSR profile already exists" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { companyName, contactPersonName, contactEmail, contactPhone, city } =
      body;

    // Validate required fields
    if (!companyName || !contactPersonName || !contactEmail) {
      return NextResponse.json(
        { error: "Company name, contact person name, and email are required" },
        { status: 400 }
      );
    }

    // Check if CSR partner with this email already exists
    const existingPartner = await prisma.cSRPartner.findUnique({
      where: { contactEmail },
    });

    if (existingPartner) {
      return NextResponse.json(
        { error: "A CSR partner with this email already exists" },
        { status: 400 }
      );
    }

    // Get user from database
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Create CSR partner profile and link to user in a transaction
    const result = await prisma.$transaction(async (tx) => {
      // Create CSR partner
      const csrPartner = await tx.cSRPartner.create({
        data: {
          companyName,
          contactPersonName,
          contactEmail,
          contactPhone: contactPhone || null,
          city: city || null,
          status: "active",
          totalSpent: 0,
        },
      });

      // Link CSR partner to user
      await tx.user.update({
        where: { id: user.id },
        data: { csrPartnerId: csrPartner.id },
      });

      return csrPartner;
    });

    return NextResponse.json({
      success: true,
      csrPartner: {
        id: result.id,
        companyName: result.companyName,
        contactEmail: result.contactEmail,
      },
    });
  } catch (error) {
    console.error("Error creating CSR profile:", error);
    return NextResponse.json(
      { error: "Failed to create CSR profile" },
      { status: 500 }
    );
  }
}
