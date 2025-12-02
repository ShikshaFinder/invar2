import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendContactFormNotification } from "@/lib/email";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address"),
  organization: z.string().max(200).optional().nullable(),
  messageType: z.enum(["csr", "restaurant", "volunteer", "general", "other"]),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, organization, messageType, message } = parsed.data;

    // Save to database
    const submission = await prisma.contactFormSubmission.create({
      data: {
        name,
        email: email.toLowerCase(),
        organization: organization || null,
        messageType,
        message,
        status: "new",
      },
    });

    // Send notification email (non-blocking)
    sendContactFormNotification(
      name,
      email,
      organization || null,
      messageType,
      message
    ).catch((error) => {
      console.error("[contact] Failed to send notification email:", error);
    });

    return NextResponse.json(
      {
        message: "Thank you for your message! We'll get back to you soon.",
        id: submission.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[contact] Error processing contact form:", error);
    return NextResponse.json(
      { error: "Failed to submit contact form. Please try again later." },
      { status: 500 }
    );
  }
}
