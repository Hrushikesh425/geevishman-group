import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CTABanner } from "@/components/cta-banner";
import { BreadcrumbSchema } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { SectorCard } from "@/components/sector-card";
import { SectionHeading } from "@/components/section-heading";
import { sectorGroups, sectors } from "@/lib/data";
import { SITE_BRAND_NAME, SITE_LOCALITY, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Services | Business & Technology Support in ${SITE_LOCALITY}`,
  description: `Explore nine Geevishman service areas, including IT, printing, education, agriculture, trade, logistics, engineering, infrastructure, and design.`,
  alternates: { canonical: "/services" },
  openGraph: {
    title: `Services | ${SITE_BRAND_NAME}`,
    description: `Explore nine Geevishman service areas and find the right starting point for your requirement.`,
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Services", url: `${SITE_URL}/services` },
        ]}
      />
      <section className="relative overflow-hidden bg-[#F7FAFE]">
        <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-shell relative z-10 py-10 sm:py-14 lg:py-16">
          <Reveal>
            <span className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-[#0E9F6E]" /> Our Services</span>
            <h1 className="heading-display mt-6 max-w-[820px] text-5xl leading-[1.02] sm:text-6xl lg:text-[68px]">Nine service areas. <span className="text-[#0B3D91]">One clear starting point.</span></h1>
            <p className="body-lead mt-6 max-w-[720px]">Browse the service closest to your requirement. Each area has a defined scope, a named owner, and a practical next step.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="button-primary" href="/contact">Discuss your requirement <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link className="button-secondary" href="/about">About Geevishman <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell space-y-12">
          {sectorGroups.map((group) => {
            const groupSectors = group.slugs.map((slug) => sectors.find((sector) => sector.slug === slug)).filter(Boolean);
            return (
              <div key={group.title}>
                <Reveal><SectionHeading eyebrow={group.title} title={group.title} description="Open a service to see the problems it addresses, the scope we can discuss, and the process we follow." /></Reveal>
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {groupSectors.map((sector, index) => sector ? <Reveal key={sector.slug} delay={(index % 3) as 0 | 1 | 2}><SectorCard sector={sector} /></Reveal> : null)}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CTABanner title="Not sure which service fits?" description="Describe the requirement or the problem. We will point you to the right service area and the next useful step." buttonLabel="Ask our team" />
    </>
  );
}
