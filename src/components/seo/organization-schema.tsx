export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Invar Pharmaceutical Pvt Ltd",
    "url": "https://invarpharma.com",
    "logo": "https://invarpharma.com/images/hero-image.jpg",
    "slogan": "Innovating Nutritional Support For Specialized Health",
    "description":
      "Invar Pharmaceutical Pvt Ltd is dedicated to bridging the gap between clinical nutrition and everyday wellness. A forward-thinking pharmaceutical company specializing in high-quality nutraceutical solutions designed to support patients with specific medical needs — including specialized protein powders for Cardiac Care, Diabetic Management, and Pregnancy & Maternal Health.",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN"
    },
    "founder": [
      {
        "@type": "Person",
        "name": "Dhaval Dalwadi",
        "jobTitle": "Director"
      },
      {
        "@type": "Person",
        "name": "Mahendra Patel",
        "jobTitle": "Director"
      }
    ],
    "legalName": "Invar Pharmaceutical Pvt Ltd",
    "knowsAbout": [
      "Therapeutic nutrition",
      "Clinical nutrition",
      "Nutraceuticals",
      "Cardiac care nutrition",
      "Diabetic nutrition management",
      "Pregnancy and maternal health nutrition"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
