export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    "name": "Bhamasha Trust",
    "url": "https://bhamasha.org",
    "logo": "https://bhamasha.org/images/hero-image.jpg",
    "description": "Bhamasha Trust rescues surplus food from restaurants, dairies, bakeries, and hotels. We donate safe food to humans, feed animals, create compost, and help companies fulfill CSR obligations with transparent reporting.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "403, 4th Floor, 'Samruddhi', Opp. Old High Court, B/H Navdeep Bldg., Navrangpura",
      "addressLocality": "Ahmedabad",
      "postalCode": "380014",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-72020-33384",
      "contactType": "Customer Service",
      "email": "contact@bhamashatrust.org",
      "availableLanguage": ["English", "Hindi", "Gujarati"]
    },
    "sameAs": [
      "https://youtube.com/@bhamashatrust",
      "https://linkedin.com/company/bhamashatrust",
      "https://instagram.com/bhamashatrust"
    ],
    "foundingDate": "2020",
    "legalName": "Bhamasha Trust",
    "nonprofitType": "NGO"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}


