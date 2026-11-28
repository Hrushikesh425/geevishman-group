import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { CTABanner } from "@/components/cta-banner";
import { BreadcrumbSchema, JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { insights } from "@/lib/insights";
import { SITE_BRAND_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Insights | ${SITE_BRAND_NAME}`,
  description: `Practical guides on business planning, technology, printing, education, and sector decision-making from ${SITE_BRAND_NAME} in Thane.`,
  alternates: { canonical: "/insights" },
  openGraph: {
    title: `Insights | ${SITE_BRAND_NAME}`,
    description: `Practical guides on business planning, technology, printing, education, and sector decision-making from ${SITE_BRAND_NAME} in Thane.`,
    url: "/insights",
  },
};

export default function InsightsPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: insights.map((insight, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/insights/${insight.slug}`,
      name: insight.title,
    })),
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Insights", url: `${SITE_URL}/insights` },
        ]}
      />
      <JsonLd data={structuredData} />
      <section className="relative overflow-hidden bg-[#F2F7FF]">
        <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-shell relative z-10 py-10 sm:py-14 lg:py-16">
          <Reveal>
            <span className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-[#0E9F6E]" /> Insights</span>
            <h1 data-cinematic-hero-heading className="heading-display mt-6 max-w-[800px] text-5xl leading-[1.02] sm:text-6xl lg:text-[68px]">Practical thinking for <span className="text-[#0B3D91]">better decisions</span></h1>
            <p className="body-lead mt-6 max-w-[720px]">Short, useful guides from across the {SITE_BRAND_NAME} portfolio. Explore the questions behind technology, printing, education, and multi-sector business planning.</p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading eyebrow="Latest Articles" title="Ideas you can put to work." description="Each article connects a common business question with a practical first step." align="center" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {insights.map((insight, index) => (
              <Reveal key={insight.slug} delay={(index % 3) as 0 | 1 | 2}>
                <article className="surface-card flex h-full flex-col overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <Image src={insight.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" quality={75} className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0E9F6E]">
                      <span>{insight.category}</span>
                      <span className="inline-flex items-center gap-1 text-[#7A8CA0]"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{insight.readTime}</span>
                    </div>
                    <h2 className="mt-4 text-xl font-bold leading-7 tracking-[-0.03em] text-[#102A43]">{insight.title}</h2>
                    <p className="mt-3 flex-1 text-sm leading-6 text-[#6C7F93]">{insight.description}</p>
                    <Link href={`/insights/${insight.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#0B3D91]">Read article <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner title="Have a question across more than one sector?" description="Share what you are trying to solve. We will help identify the right starting point across the group." buttonLabel="Get in Touch" />
    </>
  );
}
