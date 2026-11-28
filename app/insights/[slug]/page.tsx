import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { CTABanner } from "@/components/cta-banner";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { getInsight, insights } from "@/lib/insights";
import { SITE_LOCALITY, SITE_BRAND_NAME, SITE_ORGANIZATION_ID, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const insight = getInsight(params.slug);
  if (!insight) return {};
  const canonical = `/insights/${insight.slug}`;
  return {
    title: insight.title,
    description: insight.description,
    keywords: [insight.title, insight.category, `${insight.category} ${SITE_LOCALITY}`, SITE_BRAND_NAME],
    alternates: { canonical },
    openGraph: {
      title: `${insight.title} | ${SITE_BRAND_NAME}`,
      description: insight.description,
      url: canonical,
      type: "article",
      siteName: SITE_BRAND_NAME,
      locale: "en_IN",
      publishedTime: insight.updatedAt,
      modifiedTime: insight.updatedAt,
      images: [{ url: insight.image, width: 1400, height: 900, alt: insight.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${insight.title} | ${SITE_BRAND_NAME}`,
      description: insight.description,
      images: [insight.image],
    },
  };
}

export default function InsightPage({ params }: { params: { slug: string } }) {
  const insight = getInsight(params.slug);
  if (!insight) notFound();
  const canonical = `/insights/${insight.slug}`;
  const pageUrl = `${SITE_URL}${canonical}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Insights", item: `${SITE_URL}/insights` },
          { "@type": "ListItem", position: 3, name: insight.title, item: pageUrl },
        ],
      },
      {
        "@type": "Article",
        headline: insight.title,
        description: insight.description,
        image: `${SITE_URL}${insight.image}`,
        datePublished: insight.updatedAt,
        dateModified: insight.updatedAt,
        author: { "@id": SITE_ORGANIZATION_ID },
        publisher: { "@id": SITE_ORGANIZATION_ID },
        mainEntityOfPage: pageUrl,
        about: { "@type": "Thing", name: insight.category },
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <section className="section-pad bg-white">
        <div className="container-shell max-w-[900px]">
          <Link href="/insights" className="inline-flex items-center gap-2 text-sm font-bold text-[#0B3D91]">Back to Insights <ArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" /></Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0E9F6E]">
            <span>{insight.category}</span>
            <span className="inline-flex items-center gap-1 text-[#7A8CA0]"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{insight.readTime}</span>
            <time className="text-[#7A8CA0]" dateTime={insight.updatedAt}>Updated {new Date(`${insight.updatedAt}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>
          </div>
          <h1 data-cinematic-hero-heading className="heading-display mt-5 text-4xl leading-[1.06] sm:text-5xl">{insight.title}</h1>
          <p className="body-lead mt-6">{insight.intro}</p>
          <div className="relative mt-10 h-[320px] overflow-hidden rounded-[28px] border border-[#DDE7F2]">
            <Image src={insight.image} alt="" fill priority sizes="(max-width: 900px) 100vw, 900px" quality={80} className="object-cover" />
          </div>
          <div className="mt-10 space-y-10">
            {insight.sections.map((section) => (
              <Reveal key={section.heading}>
                <section>
                  <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#102A43]">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 text-base leading-8 text-[#52677D]">{paragraph}</p>)}
                  {section.bullets && <ul className="mt-5 space-y-3">{section.bullets.map((bullet) => <li key={bullet} className="flex gap-3 text-base leading-7 text-[#52677D]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E9F6E]" />{bullet}</li>)}</ul>}
                </section>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-10 rounded-[28px] border border-[#DCE7F3] bg-[#F8FAFC] p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0E9F6E]">Related sector</p>
              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div><h2 className="text-xl font-bold tracking-[-0.03em] text-[#102A43]">{insight.sectorName}</h2><p className="mt-2 text-sm leading-6 text-[#6C7F93]">Explore the capabilities, process, and FAQs behind this topic.</p></div>
                <Link href={`/sectors/${insight.sectorSlug}`} className="button-primary shrink-0">Explore sector <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <CTABanner title="Ready to turn this into a plan?" description="Tell us your goal and we will help identify the right sector, scope, and next step." buttonLabel="Contact Us" />
    </>
  );
}
