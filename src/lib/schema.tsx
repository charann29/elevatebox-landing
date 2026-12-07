// JSON-LD builders. Facts come from COMPANY only, so schema, llms.txt and the
// pages never disagree. No ratings or counts until real ones exist.
import { COMPANY, DISCOVERY, OG_IMG } from "@/lib/content";
import { FOUNDER_BIO, LINKS, PROFILE } from "@/lib/profile";

const url = (p = "") => `${COMPANY.site}${p}`;

/** Founder, also the author of the blog posts. */
export const FOUNDER = {
  "@type": "Person",
  "@id": url("/#founder"),
  name: FOUNDER_BIO.name,
  jobTitle: "Founder & CEO",
  url: url("/about#founder"),
  image: url("/assets/founder.jpg"),
  worksFor: { "@id": url("/#org") },
  knowsAbout: ["AI agents", "AI voice calling", "Competitive programming", "Product management", "Software engineering"],
  sameAs: [LINKS.linkedinFounder, LINKS.topmate],
};

export const ORG = {
  // ProfessionalService (a LocalBusiness) so the office, hours and phone count as a local business.
  "@type": ["Organization", "ProfessionalService"],
  "@id": url("/#org"),
  name: COMPANY.name,
  legalName: COMPANY.legal,
  alternateName: ["Elevatebox", "Elevate Box", "ElevateBox AI"],
  slogan: COMPANY.tagline,
  taxID: COMPANY.gstin,
  url: url(),
  logo: url("/logo.svg"),
  image: url(OG_IMG),
  email: COMPANY.email,
  telephone: COMPANY.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "First Floor, #28, Mothi Nagar, Nagarjuna Hills, Punjagutta",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500082",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 17.4271462, longitude: 78.4507285 },
  hasMap: "https://maps.app.goo.gl/cekeZVdwwrYZQ1pz9",
  openingHours: "Mo-Sa 10:00-19:00",
  priceRange: "₹₹",
  areaServed: [
    { "@type": "City", name: "Hyderabad" },
    { "@type": "State", name: "Telangana" },
    { "@type": "Country", name: "India" },
  ],
  description: PROFILE.summary,
  foundingDate: "2022-04",
  foundingLocation: { "@type": "Place", name: "Hyderabad, Telangana, India" },
  identifier: { "@type": "PropertyValue", propertyID: "CIN", value: "U62099TS2024PTC191165" },
  founder: FOUNDER,
  sameAs: [
    "https://www.linkedin.com/company/elevatebox",
    LINKS.instagram,
    LINKS.roopa,
  ],
  knowsAbout: ["Mobile app development", "Android app development", "iOS app development", "Flutter", "React Native", "Web development", "MVP development", "AI voice agents", "Telugu AI calling", "AI automation", "WhatsApp automation", "SaaS development", "RL environments", "AI training data"],
};

export const ld = (...nodes: object[]) =>
  JSON.stringify({ "@context": "https://schema.org", "@graph": nodes });

export const breadcrumb = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "" }, ...items].map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: url(it.path),
  })),
});

export const faqPage = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const service = (name: string, description: string, path: string, serviceType = name) => ({
  "@type": "Service",
  name,
  description,
  serviceType,
  url: url(path),
  provider: { "@id": ORG["@id"] },
  areaServed: [{ "@type": "City", name: "Hyderabad" }, { "@type": "Country", name: "India" }],
  // Every project starts with the paid requirement analysis; the build is quoted after it.
  offers: { "@type": "Offer", name: DISCOVERY.title, price: 3499, priceCurrency: "INR", url: url("/book") },
});

export const JsonLd = ({ json }: { json: string }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
);

/** WebPage (or a subtype such as CollectionPage, ContactPage) for pages with no richer type. */
export const webPage = (type: string, name: string, description: string, path: string, extra: object = {}) => ({
  "@type": type,
  "@id": url(`${path}#webpage`),
  name,
  description,
  url: url(path),
  inLanguage: "en-IN",
  publisher: { "@id": ORG["@id"] },
  ...extra,
});
