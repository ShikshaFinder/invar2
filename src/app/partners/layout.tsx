import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://bhamasha.org"),
  title: "Our Partners | Food Partners & CSR Partners | Bhamasha Trust",
  description: "Meet our network of food partners and CSR collaborators. Restaurants, hotels, bakeries, and corporate partners working together to reduce food waste and create social impact.",
  keywords: [
    "bhamasha trust partners",
    "food donation partners",
    "csr partners",
    "restaurant partners",
    "food waste partners",
    "social impact partners",
    "food rescue network",
  ],
  openGraph: {
    title: "Our Partners | Food Partners & CSR Partners | Bhamasha Trust",
    description: "Meet our network of food partners and CSR collaborators working together to reduce food waste and create social impact.",
    url: "https://bhamasha.org/partners",
    siteName: "Bhamasha Trust",
    images: [
      {
        url: "/images/food.png",
        width: 1200,
        height: 630,
        alt: "Bhamasha Trust Partners Network",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Partners | Bhamasha Trust",
    description: "Meet our network of food partners and CSR collaborators.",
    images: ["/images/food.png"],
  },
  alternates: {
    canonical: "https://bhamasha.org/partners",
  },
};

export default function PartnersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
