import type { Metadata } from "next";
import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";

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

const sourceSerif = Source_Serif_4({
  variable: "--font-invar-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://invarpharmaceutical.com"
  ),
  title:
    "Invar Pharmaceutical Pvt Ltd — Innovating Nutritional Support For Specialized Health",
  description:
    "Invar Pharmaceutical Pvt Ltd bridges the gap between clinical nutrition and everyday wellness. We develop high-quality, science-based nutraceutical solutions — specialized protein powders for Cardiac Care, Diabetic Management, and Pregnancy & Maternal Health.",
  keywords: [
    "Invar Pharmaceutical",
    "nutraceutical company India",
    "therapeutic nutrition",
    "clinical nutrition",
    "precision nutrition",
    "specialized protein powder",
    "cardiac care protein powder",
    "diabetic protein powder",
    "low glycemic index protein",
    "pregnancy protein powder",
    "maternal health nutrition",
    "science-based nutritional products",
    "medical nutrition India",
  ],
  openGraph: {
    title:
      "Invar Pharmaceutical Pvt Ltd — Innovating Nutritional Support For Specialized Health",
    description:
      "High-quality nutraceutical solutions for patients with specific medical needs — specialized protein powders for Cardiac Care, Diabetic Management, and Pregnancy & Maternal Health.",
    url: "https://invarpharmaceutical.com",
    siteName: "Invar Pharmaceutical Pvt Ltd",
    images: [
      {
        url: "/images/invar-hero.png",
        width: 1200,
        height: 630,
        alt: "Invar Pharmaceutical — Innovating Nutritional Support For Specialized Health",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Invar Pharmaceutical Pvt Ltd — Innovating Nutritional Support For Specialized Health",
    description:
      "Science-based nutraceutical solutions: specialized protein powders for Cardiac Care, Diabetic Management, and Pregnancy & Maternal Health.",
    images: ["/images/invar-hero.png"],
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
        className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif.variable} antialiased bg-[#F7F4EC] text-[#22302B]`}
      >
        <AppProviders>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            forcedTheme="light"
            disableTransitionOnChange
          >
            <Navbar />
            <main className="pt-[88px] md:pt-[110px]">{children}</main>
            <Footer />
            <Toaster />
          </ThemeProvider>
        </AppProviders>
      </body>
    </html>
  );
}
