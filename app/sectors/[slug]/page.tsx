import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ITSectorPage } from "@/components/it-sector-page";
import { StandardSectorPage } from "@/components/standard-sector-page";
import { getSector, sectors } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return sectors.map((sector) => ({ slug: sector.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const sector = getSector(params.slug);
  if (!sector) return {};
  const canonical = `/sectors/${params.slug}`;
  return {
    title: sector.name,
    description: sector.heroDescription,
    alternates: { canonical },
    openGraph: {
      title: `${sector.name} | Geevishman Group`,
      description: sector.heroDescription,
      url: canonical,
      images: [{ url: sector.image, width: 1400, height: 900, alt: sector.name }],
    },
  };
}

export default function SectorPage({ params }: { params: { slug: string } }) {
  const sector = getSector(params.slug);
  if (!sector) notFound();
  const canonical = `/sectors/${sector.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Sectors", item: `${SITE_URL}/#sectors` },
          { "@type": "ListItem", position: 3, name: sector.name, item: `${SITE_URL}${canonical}` },
        ],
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      {sector.slug === "it" ? <ITSectorPage /> : <StandardSectorPage sector={sector} />}
    </>
  );
}
