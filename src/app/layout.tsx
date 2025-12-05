import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { OrganizationSchema } from "@/components/seo/organization-schema";

import "./globals.css";
import AppProviders from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://bhamasha.org"
  ),
  title:
    "Bhamasha Trust | CSR Food Donation Platform India | Surplus Food Rescue",
  description:
    "CSR food donation platform in India. Bhamasha Trust rescues surplus food from restaurants, dairies, bakeries, and hotels. We donate safe food to humans, feed animals, create compost, and help companies fulfill CSR obligations under Companies Act 2013 with transparent reporting.",
  keywords: [
    "CSR food donation platform India",
    "surplus food rescue",
    "CSR implementation partner",
    "NGO partner CSR Companies Act 2013",
    "food waste to donation",
    "restaurant food donation CSR partner",
    "animal feeding food waste NGO",
    "food rescue NGO Ahmedabad",
    "CSR food waste management",
    "surplus food redistribution India",
    "food rescue",
    "CSR",
    "NGO",
    "food waste",
    "compost",
    "social impact",
    "Bhamasha Trust",
  ],
  openGraph: {
    title: "Bhamasha Trust | CSR Food Donation Platform India",
    description:
      "Turning surplus food into life. CSR food donation platform helping companies fulfill CSR obligations with transparent reporting.",
    url: "https://bhamasha.org",
    siteName: "Bhamasha Trust",
    images: [
      {
        url: "/images/hero-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bhamasha Trust - Converting Surplus Food into Life",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhamasha Trust | CSR Food Donation Platform India",
    description:
      "Turning surplus food into life. CSR food donation platform with transparent reporting.",
    images: ["/images/hero-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="light">
      <head>
        <OrganizationSchema />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white`}
      >
        <AppProviders>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            forcedTheme="light"
            disableTransitionOnChange
          >
            <Navbar />
            <main className="pt-16 md:pt-20">{children}</main>
            <Footer />
            <Toaster />
          </ThemeProvider>
        </AppProviders>
      </body>
    </html>
  );
}
