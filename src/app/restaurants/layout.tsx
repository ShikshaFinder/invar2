import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://bhamasha.org"),
  title: "Restaurant Food Donation | Surplus Food Rescue | Waste-Free Partner Program",
  description: "Join Bhamasha Trust's restaurant food donation network. Turn your surplus food into social impact. Reduce waste, save disposal costs, improve brand reputation. Simple pickup scheduling. Get recognized as a Waste-Free Partner. For restaurants, dairies, bakeries, hotels, and caterers.",
  keywords: [
    "restaurant food donation",
    "surplus food rescue restaurant",
    "food waste management restaurant",
    "restaurant food waste donation",
    "hotel food donation",
    "bakery food donation",
    "dairy food donation",
    "caterer food donation",
    "waste-free restaurant",
    "food donation Ahmedabad",
  ],
  openGraph: {
    title: "Restaurant Food Donation | Surplus Food Rescue | Bhamasha Trust",
    description: "Turn your surplus food into social impact. Join our network of restaurants, dairies, bakeries, and hotels making a difference.",
    url: "https://bhamasha.org/restaurants",
    siteName: "Bhamasha Trust",
    images: [
      {
        url: "/images/food.png",
        width: 1200,
        height: 630,
        alt: "Restaurant Food Donation with Bhamasha Trust",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Restaurant Food Donation | Surplus Food Rescue",
    description: "Turn your surplus food into social impact. Join our network of restaurants and food businesses.",
    images: ["/images/food.png"],
  },
  alternates: {
    canonical: "https://bhamasha.org/restaurants",
  },
};

export default function RestaurantsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

