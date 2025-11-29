import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://bhamasha.org"),
  title: "CSR Partnership | Food Donation CSR Partner | Companies Act 2013 Compliance",
  description: "Fulfill your CSR obligations under Companies Act 2013 Section 135 with Bhamasha Trust. Transparent reporting, geo-tagged proof, video updates, and utilization reports. Low admin overhead. Partner with India's leading CSR food donation platform.",
  keywords: [
    "CSR partnership food donation",
    "Companies Act 2013 Section 135",
    "CSR implementation partner India",
    "CSR food donation NGO",
    "transparent CSR reporting",
    "CSR compliance food waste",
    "CSR partner Ahmedabad",
    "CSR food donation platform",
    "CSR utilization reports",
    "geo-tagged CSR proof",
  ],
  openGraph: {
    title: "CSR Partnership | Food Donation CSR Partner | Bhamasha Trust",
    description: "Fulfill your CSR obligations with transparent reporting. Partner with Bhamasha Trust for food donation CSR initiatives under Companies Act 2013.",
    url: "https://bhamasha.org/csr",
    siteName: "Bhamasha Trust",
    images: [
      {
        url: "/images/csr-review.png",
        width: 1200,
        height: 630,
        alt: "CSR Partnership with Bhamasha Trust",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CSR Partnership | Food Donation CSR Partner",
    description: "Fulfill your CSR obligations with transparent reporting. Partner with Bhamasha Trust.",
    images: ["/images/csr-review.png"],
  },
  alternates: {
    canonical: "https://bhamasha.org/csr",
  },
};

export default function CSRLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

