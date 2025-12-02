import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const emailFrom = process.env.EMAIL_FROM ?? "Product Team <noreply@flavidairysolution.com>";

const resend = resendApiKey ? new Resend(resendApiKey) : null;

function getAppBaseUrl() {
  return (
    process.env.APP_BASE_URL ??
    process.env.NEXT_PUBLIC_APP_URL ??
    "http://localhost:3000"
  );
}

type EmailPayload = {
  to: string;
  subject: string;
  html: string;
};

async function sendEmail(payload: EmailPayload) {
  if (!resend) {
    console.warn(
      "[email] RESEND_API_KEY is not configured. Email would have been sent:",
      payload
    );
    return;
  }

  try {
    await resend.emails.send({
      from: emailFrom,
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
    });
  } catch (error) {
    console.error("[email] Failed to send email via Resend:", {
      payload,
      error,
    });
    throw error;
  }
}

export async function sendVerificationEmail(email: string, token: string) {
  const verificationUrl = `${getAppBaseUrl()}/verify-email?token=${token}`;
  await sendEmail({
    to: email,
    subject: "Verify your email address",
    html: `
      <h2>Verify your account</h2>
      <p>Click the button below to verify your email.</p>
      <p><a href="${verificationUrl}">Verify email</a></p>
      <p>If the button above does not work, copy and paste this URL into your browser:</p>
      <p>${verificationUrl}</p>
    `,
  });
}

export async function sendPasswordResetEmail(email: string, token: string) {
  const resetUrl = `${getAppBaseUrl()}/reset-password?token=${token}`;
  await sendEmail({
    to: email,
    subject: "Reset your password",
    html: `
      <h2>Reset your password</h2>
      <p>We received a request to reset the password on your account.</p>
      <p><a href="${resetUrl}">Reset password</a></p>
      <p>If you didn't request this, you can safely ignore this email.</p>
      <p>${resetUrl}</p>
    `,
  });
}

export async function sendContactFormNotification(
  name: string,
  email: string,
  organization: string | null,
  messageType: string,
  message: string
) {
  const adminEmail = process.env.ADMIN_EMAIL ?? "contact@bhamashatrust.org";
  
  const messageTypeLabels: Record<string, string> = {
    csr: "CSR Partnership Inquiry",
    restaurant: "Restaurant/Food Business Partnership",
    volunteer: "Volunteer Opportunity",
    general: "General Inquiry",
    other: "Other",
  };

  await sendEmail({
    to: adminEmail,
    subject: `New Contact Form Submission: ${messageTypeLabels[messageType] || messageType}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      ${organization ? `<p><strong>Organization:</strong> ${organization}</p>` : ""}
      <p><strong>Message Type:</strong> ${messageTypeLabels[messageType] || messageType}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, "<br>")}</p>
      <hr>
      <p><small>This is an automated notification from the Bhamasha Trust contact form.</small></p>
    `,
  });
}

export async function sendCSRPartnershipNotification(
  companyName: string,
  contactPersonName: string,
  workEmail: string,
  phone: string,
  csrBudgetRange: string,
  csrBudgetOther: string | null,
  city: string,
  message: string
) {
  const adminEmail = process.env.ADMIN_EMAIL ?? "contact@bhamashatrust.org";

  const budgetLabels: Record<string, string> = {
    "under-5l": "Under ₹5 Lakhs",
    "5l-25l": "₹5 Lakhs - ₹25 Lakhs",
    "25l-1cr": "₹25 Lakhs - ₹1 Crore",
    "above-1cr": "Above ₹1 Crore",
    other: "Other",
  };

  await sendEmail({
    to: adminEmail,
    subject: `New CSR Partnership Inquiry from ${companyName}`,
    html: `
      <h2>New CSR Partnership Inquiry</h2>
      <p><strong>Company Name:</strong> ${companyName}</p>
      <p><strong>Contact Person:</strong> ${contactPersonName}</p>
      <p><strong>Work Email:</strong> ${workEmail}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>CSR Budget Range:</strong> ${budgetLabels[csrBudgetRange] || csrBudgetRange}</p>
      ${csrBudgetOther ? `<p><strong>Budget Details:</strong> ${csrBudgetOther}</p>` : ""}
      <p><strong>City:</strong> ${city}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, "<br>")}</p>
      <hr>
      <p><small>This is an automated notification from the Bhamasha Trust CSR partnership form.</small></p>
    `,
  });

  // Send confirmation email to the submitter
  await sendEmail({
    to: workEmail,
    subject: "Thank you for your CSR Partnership Inquiry - Bhamasha Trust",
    html: `
      <h2>Thank you for your interest!</h2>
      <p>Dear ${contactPersonName},</p>
      <p>We have received your CSR partnership inquiry from ${companyName}. Our team will review your submission and get back to you within 24 hours.</p>
      <p>We're excited about the possibility of partnering with you to create meaningful social impact through food donation initiatives.</p>
      <p>Best regards,<br>Bhamasha Trust Team</p>
    `,
  });
}

export async function sendRestaurantOnboardingNotification(
  businessName: string,
  businessType: string,
  city: string,
  contactPerson: string,
  phone: string,
  email: string,
  dailySurplus: string
) {
  const adminEmail = process.env.ADMIN_EMAIL ?? "contact@bhamashatrust.org";

  const surplusLabels: Record<string, string> = {
    "less-than-10": "Less than 10 meals",
    "10-50": "10-50 meals",
    "50-100": "50-100 meals",
    "100-plus": "100+ meals",
  };

  await sendEmail({
    to: adminEmail,
    subject: `New Restaurant Onboarding Request from ${businessName}`,
    html: `
      <h2>New Restaurant Onboarding Request</h2>
      <p><strong>Business Name:</strong> ${businessName}</p>
      <p><strong>Business Type:</strong> ${businessType}</p>
      <p><strong>City:</strong> ${city}</p>
      <p><strong>Contact Person:</strong> ${contactPerson}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Daily Surplus:</strong> ${surplusLabels[dailySurplus] || dailySurplus}</p>
      <hr>
      <p><small>This is an automated notification from the Bhamasha Trust restaurant onboarding form.</small></p>
    `,
  });

  // Send confirmation email to the submitter
  await sendEmail({
    to: email,
    subject: "Thank you for joining our Food Rescue Network - Bhamasha Trust",
    html: `
      <h2>Thank you for your interest!</h2>
      <p>Dear ${contactPerson},</p>
      <p>We have received your onboarding request from ${businessName}. Our team will contact you within 24 hours to discuss a collection schedule that works for your operations.</p>
      <p>Together, we can turn surplus food into life-changing impact for those in need.</p>
      <p>Best regards,<br>Bhamasha Trust Team</p>
    `,
  });
}

