import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const csrPartners = await prisma.cSRPartner.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        impactVideos: {
          where: { status: "published" },
          select: { id: true },
        },
        payments: {
          where: { status: "completed" },
          select: { amount: true },
        },
      },
    });

    const formattedPartners = csrPartners.map((partner) => ({
      ...partner,
      totalVideos: partner.impactVideos.length,
      totalReceived: partner.payments.reduce((sum, p) => sum + p.amount, 0),
    }));

    return NextResponse.json({ csrPartners: formattedPartners });
  } catch (error) {
    console.error("Error fetching CSR partners:", error);
    return NextResponse.json(
      { error: "Failed to fetch CSR partners" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      companyName,
      contactPersonName,
      contactEmail,
      contactPhone,
      city,
      csrBudgetRange,
      contributionAmount,
    } = body;

    if (
      !companyName ||
      !contactPersonName ||
      !contactEmail ||
      !contactPhone ||
      !city
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const csrPartner = await prisma.cSRPartner.create({
      data: {
        companyName,
        contactPersonName,
        contactEmail,
        contactPhone,
        city,
        csrBudgetRange: csrBudgetRange || "Not specified",
        contributionAmount: contributionAmount || 0,
        status: "active",
      },
    });

    return NextResponse.json({ csrPartner }, { status: 201 });
  } catch (error: any) {
    console.error("Error creating CSR partner:", error);
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "Email already exists" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create CSR partner" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      id,
      companyName,
      contactPersonName,
      contactEmail,
      contactPhone,
      city,
      status,
      contributionAmount,
    } = body;

    if (!id) {
      return NextResponse.json(
        { error: "CSR partner ID required" },
        { status: 400 }
      );
    }

    const updateData: any = {};
    if (companyName) updateData.companyName = companyName;
    if (contactPersonName) updateData.contactPersonName = contactPersonName;
    if (contactEmail) updateData.contactEmail = contactEmail;
    if (contactPhone) updateData.contactPhone = contactPhone;
    if (city) updateData.city = city;
    if (status) updateData.status = status;
    if (contributionAmount !== undefined)
      updateData.contributionAmount = contributionAmount;

    const csrPartner = await prisma.cSRPartner.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({ csrPartner });
  } catch (error) {
    console.error("Error updating CSR partner:", error);
    return NextResponse.json(
      { error: "Failed to update CSR partner" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "CSR partner ID required" },
        { status: 400 }
      );
    }

    await prisma.cSRPartner.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "CSR partner deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting CSR partner:", error);
    return NextResponse.json(
      { error: "Failed to delete CSR partner" },
      { status: 500 }
    );
  }
}
