// Structured data for search engines. Only state facts shown on the site.
const SITE = "https://herhaq.com";

export const siteSchema = [
  {
    "@type": "NGO",
    "@id": `${SITE}/#organization`,
    name: "Her Haq",
    alternateName: "HerHaq",
    url: `${SITE}/`,
    logo: `${SITE}/logos/her-haq-logo-beige.png`,
    image: `${SITE}/social-preview.jpg`,
    description:
      "Her Haq is a youth-led nonprofit in Delhi working on menstrual health, women's safety and gender policy research.",
    email: "info@herhaq.com",
    telephone: "+91-7838187057",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Delhi",
      addressCountry: "IN",
    },
    areaServed: { "@type": "Country", name: "India" },
    founder: [
      {
        "@type": "Person",
        name: "Aanya Wig",
        sameAs: "https://www.linkedin.com/in/aanya-wig/",
      },
      {
        "@type": "Person",
        name: "Soumya Singhal",
        sameAs: "https://www.linkedin.com/in/soumyasinghal/",
      },
    ],
    sameAs: [
      "https://www.instagram.com/herhaqofficial/",
      "https://www.linkedin.com/company/her-haq-official/",
      "https://herhaqofficial.substack.com/",
    ],
  },
  {
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    url: `${SITE}/`,
    name: "Her Haq",
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE}/#organization` },
  },
];

export function breadcrumbSchema(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: SITE + item.path,
    })),
  };
}
