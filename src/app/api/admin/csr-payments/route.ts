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

    const { searchParams } = new URL(request.url);
    const csrPartnerId = searchParams.get("csrPartnerId");

    const whereClause = csrPartnerId ? { csrPartnerId } : {};

    const payments = await prisma.cSRPayment.findMany({
      where: whereClause,
      orderBy: { paymentDate: "desc" },
      include: {
        csrPartner: {
          select: {
            companyName: true,
            contactEmail: true,
          },
        },
      },
    });

    return NextResponse.json({ payments });
  } catch (error) {
    console.error("Error fetching CSR payments:", error);
    return NextResponse.json(
      { error: "Failed to fetch payments" },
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
      csrPartnerId,
      amount,
      paymentDate,
      paymentMethod,
      transactionRef,
      description,
      status,
    } = body;

    if (!csrPartnerId || !amount || !paymentDate || !paymentMethod) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const payment = await prisma.cSRPayment.create({
      data: {
        csrPartnerId,
        amount: parseFloat(amount),
        paymentDate: new Date(paymentDate),
        paymentMethod,
        transactionRef: transactionRef || null,
        description: description || null,
        status: status || "received",
      },
    });

    // Update CSR partner total contribution
    if (status === "received") {
      await prisma.cSRPartner.update({
        where: { id: csrPartnerId },
        data: {
          contributionAmount: {
            increment: parseFloat(amount),
          },
        },
      });
    }

    return NextResponse.json({ payment }, { status: 201 });
  } catch (error) {
    console.error("Error creating CSR payment:", error);
    return NextResponse.json(
      { error: "Failed to create payment" },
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
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: "Transaction ID and status required" },
        { status: 400 }
      );
    }

    const payment = await prisma.cSRPayment.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ success: true, payment });
  } catch (error) {
    console.error("Error updating CSR payment:", error);
    return NextResponse.json(
      { error: "Failed to update payment" },
      { status: 500 }
    );
  }
}
