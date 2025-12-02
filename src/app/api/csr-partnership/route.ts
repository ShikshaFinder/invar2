import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendCSRPartnershipNotification } from "@/lib/email";

const csrPartnershipSchema = z.object({
  companyName: z.string().min(2, "Company name is required").max(200),
  contactPersonName: z.string().min(2, "Contact person name is required").max(100),
  workEmail: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number").max(20),
  csrBudgetRange: z.enum(["under-5l", "5l-25l", "25l-1cr", "above-1cr", "other"]),
  csrBudgetOther: z.string().max(200).optional().nullable(),
  city: z.string().min(2, "City is required").max(100),
  message: z.string().min(10, "Please provide more details").max(2000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = csrPartnershipSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const {
      companyName,
      contactPersonName,
      workEmail,
      phone,
      csrBudgetRange,
      csrBudgetOther,
      city,
      message,
    } = parsed.data;

    // Save to database
    const inquiry = await prisma.cSRPartnershipInquiry.create({
      data: {
        companyName,
        contactPersonName,
        workEmail: workEmail.toLowerCase(),
        phone,
        csrBudgetRange,
        csrBudgetOther: csrBudgetOther || null,
        city,
        message,
        status: "new",
      },
    });

    // Send notification emails (non-blocking)
    sendCSRPartnershipNotification(
      companyName,
      contactPersonName,
      workEmail,
      phone,
      csrBudgetRange,
      csrBudgetOther || null,
      city,
      message
    ).catch((error) => {
      console.error("[csr-partnership] Failed to send notification email:", error);
    });

    return NextResponse.json(
      {
        message: "Thank you for your interest! We'll get back to you within 24 hours.",
        id: inquiry.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[csr-partnership] Error processing CSR partnership form:", error);
    return NextResponse.json(
      { error: "Failed to submit partnership inquiry. Please try again later." },
      { status: 500 }
    );
  }
}
