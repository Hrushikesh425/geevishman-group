import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ITSectorPage } from "@/components/it-sector-page";
import { StandardSectorPage } from "@/components/standard-sector-page";
import { getSector, sectors } from "@/lib/data";

export function generateStaticParams() {
  return sectors.map((sector) => ({ slug: sector.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const sector = getSector(params.slug);
  if (!sector) return {};
  return {
    title: sector.name,
    description: sector.heroDescription,
    openGraph: {
      title: `${sector.name} | Geevishman Group`,
      description: sector.heroDescription,
      images: [{ url: sector.image, width: 1400, height: 900, alt: sector.name }],
    },
  };
}

export default function SectorPage({ params }: { params: { slug: string } }) {
  const sector = getSector(params.slug);
  if (!sector) notFound();
  return sector.slug === "it" ? <ITSectorPage /> : <StandardSectorPage sector={sector} />;
}
