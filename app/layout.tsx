import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ScrollProgress } from "@/components/scroll-progress";
import { CinematicMotion } from "@/components/cinematic-motion";
import { JsonLd } from "@/components/json-ld";
import {
  SITE_ALT_NAMES,
  SITE_COUNTRY,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_LEGAL_NAME,
  SITE_LOCALITY,
  SITE_LOGO,
  SITE_BRAND_NAME,
  SITE_ORGANIZATION_ID,
  SITE_PHONES,
  SITE_POSTAL_CODE,
  SITE_REGION,
  SITE_STREET_ADDRESS,
  SITE_URL,
  SITE_WEBSITE_ID,
} from "@/lib/site";

const title = `${SITE_BRAND_NAME} | Diversified Business Group in Thane`;
const ogImage = `${SITE_URL}/brand/geevishman-horizontal.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${SITE_BRAND_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Geevishman",
    "Geevishman Thane",
    "diversified business group Thane",
    "business group Maharashtra",
    "IT services Thane",
    "AI infrastructure company",
    "printing and packaging Thane",
    "education solutions Thane",
    "logistics and infrastructure solutions",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_BRAND_NAME,
    locale: "en_IN",
    type: "website",
    images: [{ url: ogImage, width: 556, height: 205, alt: SITE_BRAND_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: SITE_DESCRIPTION,
    images: [ogImage],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" } },
  icons: { icon: SITE_LOGO, shortcut: SITE_LOGO, apple: SITE_LOGO },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": SITE_ORGANIZATION_ID,
      name: SITE_BRAND_NAME,
      legalName: SITE_LEGAL_NAME,
      alternateName: SITE_ALT_NAMES,
      url: SITE_URL,
      logo: SITE_LOGO,
      description: SITE_DESCRIPTION,
      email: SITE_EMAIL,
      telephone: SITE_PHONES.map((phone) => phone.label),
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_STREET_ADDRESS,
        addressLocality: SITE_LOCALITY,
        addressRegion: SITE_REGION,
        postalCode: SITE_POSTAL_CODE,
        addressCountry: SITE_COUNTRY,
      },
      contactPoint: SITE_PHONES.map((phone) => ({
        "@type": "ContactPoint",
        telephone: phone.label,
        contactType: "customer service",
        email: SITE_EMAIL,
        areaServed: ["IN"],
        availableLanguage: ["English", "Hindi", "Marathi"],
      })),
      areaServed: [
        { "@type": "City", name: SITE_LOCALITY },
        { "@type": "City", name: "Mumbai" },
        { "@type": "State", name: SITE_REGION },
        { "@type": "Country", name: SITE_COUNTRY },
      ],
    },
    {
      "@type": "WebSite",
      "@id": SITE_WEBSITE_ID,
      url: SITE_URL,
      name: SITE_BRAND_NAME,
      publisher: { "@id": SITE_ORGANIZATION_ID },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={structuredData} />
        <CinematicMotion>
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
        </CinematicMotion>
      </body>
    </html>
  );
}
