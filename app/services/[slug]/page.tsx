import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ITSectorPage } from "@/components/it-sector-page";
import { JsonLd } from "@/components/json-ld";
import { StandardSectorPage } from "@/components/standard-sector-page";
import { getSector, sectors } from "@/lib/data";
import { SITE_LOCALITY, SITE_BRAND_NAME, SITE_ORGANIZATION_ID, SITE_REGION, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return sectors.map((sector) => ({ slug: sector.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const sector = getSector(params.slug);
  if (!sector) return {};
  const canonical = `/services/${params.slug}`;
  const serviceName = sector.name.replace(/\s+Sector$/, "");
  const title = `${serviceName} Services in ${SITE_LOCALITY}`;
  const description = `${sector.shortDescription} Based in ${SITE_LOCALITY}, ${SITE_REGION}.`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_BRAND_NAME,
      locale: "en_IN",
      images: [{ url: sector.image, width: 1400, height: 900, alt: `${sector.name} | ${SITE_BRAND_NAME}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [sector.image],
    },
  };
}

export default function SectorPage({ params }: { params: { slug: string } }) {
  const sector = getSector(params.slug);
  if (!sector) notFound();
  const canonical = `/services/${sector.slug}`;
  const pageUrl = `${SITE_URL}${canonical}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          { "@type": "ListItem", position: 3, name: sector.name, item: pageUrl },
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: sector.name,
        serviceType: sector.name.replace(/\s+Sector$/, ""),
        description: sector.heroDescription,
        provider: { "@id": SITE_ORGANIZATION_ID },
        areaServed: [
          { "@type": "City", name: SITE_LOCALITY },
          { "@type": "State", name: SITE_REGION },
        ],
        url: pageUrl,
      },
      {
        "@type": "FAQPage",
        mainEntity: sector.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
  return (
    <>
      <JsonLd data={structuredData} />
      {sector.slug === "it" ? <ITSectorPage /> : <StandardSectorPage sector={sector} />}
    </>
  );
}
