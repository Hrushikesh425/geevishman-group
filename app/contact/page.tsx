import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { FAQAccordion } from "@/components/faq";
import { JsonLd, type BreadcrumbItem } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { sectors } from "@/lib/data";
import {
  SITE_ADDRESS,
  SITE_COUNTRY,
  SITE_EMAIL,
  SITE_EMBED_MAP_URL,
  SITE_LEGAL_NAME,
  SITE_LOCALITY,
  SITE_LOCAL_BUSINESS_ID,
  SITE_LOGO,
  SITE_MAP_URL,
  SITE_BRAND_NAME,
  SITE_ORGANIZATION_ID,
  SITE_PHONES,
  SITE_POSTAL_CODE,
  SITE_REGION,
  SITE_STREET_ADDRESS,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact Us | Thane, Maharashtra`,
  description: `Contact ${SITE_BRAND_NAME} at ${SITE_ADDRESS}. Call, email, or send an enquiry about technology, printing, education, agriculture, trade, logistics, engineering, infrastructure, and design.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact Us | Thane, Maharashtra`,
    description: `Head office in ${SITE_LOCALITY}, ${SITE_REGION}. Call ${SITE_PHONES[0].label} or email ${SITE_EMAIL}.`,
    url: "/contact",
  },
};

const breadcrumbs: BreadcrumbItem[] = [
  { name: "Home", url: SITE_URL },
  { name: "Contact", url: `${SITE_URL}/contact` },
];

export default function ContactPage() {
  const faqs = [
    {
      question: `Where is the ${SITE_BRAND_NAME} head office?`,
      answer: `Our head office is at ${SITE_ADDRESS}.`,
    },
    {
      question: `How can I contact ${SITE_BRAND_NAME}?`,
      answer: `You can call ${SITE_PHONES.map((phone) => phone.label).join(", ")} or email ${SITE_EMAIL}. You can also use the enquiry form on this page.`,
    },
    {
      question: "Which services can I ask about?",
      answer: `You can ask about ${sectors.map((sector) => sector.name).join(", ")}.`,
    },
    {
      question: `Do you work with businesses outside ${SITE_LOCALITY}?`,
      answer: `We welcome enquiries from ${SITE_LOCALITY}, Mumbai, ${SITE_REGION}, and other locations. Share your requirement and we will suggest the right starting point.`,
    },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: item.url,
        })),
      },
      {
        "@type": "LocalBusiness",
        "@id": SITE_LOCAL_BUSINESS_ID,
        name: SITE_BRAND_NAME,
        legalName: SITE_LEGAL_NAME,
        url: `${SITE_URL}/contact`,
        image: SITE_LOGO,
        logo: SITE_LOGO,
        email: SITE_EMAIL,
        telephone: SITE_PHONES.map((phone) => phone.label),
        parentOrganization: { "@id": SITE_ORGANIZATION_ID },
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_STREET_ADDRESS,
          addressLocality: SITE_LOCALITY,
          addressRegion: SITE_REGION,
          postalCode: SITE_POSTAL_CODE,
          addressCountry: SITE_COUNTRY,
        },
        areaServed: [
          { "@type": "City", name: SITE_LOCALITY },
          { "@type": "City", name: "Mumbai" },
          { "@type": "State", name: SITE_REGION },
          { "@type": "Country", name: SITE_COUNTRY },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <section className="relative overflow-hidden bg-[#F2F7FF]">
        <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-shell relative z-10 py-10 sm:py-14 lg:py-16"><Reveal><span className="eyebrow"><Sparkles className="h-3.5 w-3.5 text-[#08734F]" /> Start a conversation</span><h1 data-cinematic-hero-heading className="heading-display mt-6 max-w-[800px] text-5xl leading-[1.02] sm:text-6xl lg:text-[68px]">Let&apos;s Discuss Your <span className="text-[#0B3D91]">Next Project</span></h1><p className="body-lead mt-6 max-w-[720px]">Whether you need technology, printing, logistics, education, agriculture, engineering, or infrastructure support, {SITE_BRAND_NAME} is ready to help.</p></Reveal></div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-start">
          <Reveal><ContactForm /></Reveal>
          <Reveal delay={1}>
            <div className="lg:sticky lg:top-28">
              <SectionHeading eyebrow="Contact Information" title="A useful first conversation starts here." description="Share enough context for us to understand where to begin. We will come back with a focused next step, not a generic pitch." />
              <div className="mt-8 space-y-3">
                <a className="flex items-start gap-4 rounded-2xl border border-[#E1E8F0] bg-[#FBFCFE] p-4 transition hover:border-[#BCD1ED] hover:bg-white" href={SITE_MAP_URL} target="_blank" rel="noreferrer"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F0FF] text-[#0B3D91]"><MapPin className="h-5 w-5" /></span><span><span className="block text-sm font-bold text-[#102A43]">Head Office</span><span className="mt-1 block text-sm leading-5 text-[#52677D]">{SITE_ADDRESS}</span></span></a>
                {SITE_PHONES.map((phone) => (
                  <a key={phone.href} className="flex items-center gap-4 rounded-2xl border border-[#E1E8F0] bg-[#FBFCFE] p-4 transition hover:border-[#BCD1ED] hover:bg-white" href={phone.href}><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7F8F1] text-[#08734F]"><Phone className="h-5 w-5" /></span><span><span className="block text-sm font-bold text-[#102A43]">Phone</span><span className="mt-1 block text-sm text-[#52677D]">{phone.label}</span></span></a>
                ))}
                <a className="flex items-center gap-4 rounded-2xl border border-[#E1E8F0] bg-[#FBFCFE] p-4 transition hover:border-[#BCD1ED] hover:bg-white" href={`mailto:${SITE_EMAIL}`}><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F0FF] text-[#0B3D91]"><Mail className="h-5 w-5" /></span><span><span className="block text-sm font-bold text-[#102A43]">Email</span><span className="mt-1 block text-sm text-[#52677D]">{SITE_EMAIL}</span></span></a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-[#F8FAFC]">
        <div className="container-shell grid gap-10 lg:grid-cols-[.74fr_1.26fr] lg:items-start">
          <Reveal><SectionHeading eyebrow="Frequently Asked Questions" title="Questions before you get in touch." description="A few practical answers about contacting us, location, and the work we can discuss." /></Reveal>
          <Reveal delay={1}><FAQAccordion items={faqs} /></Reveal>
        </div>
      </section>

      <section className="section-pad bg-[#F8FAFC]"><div className="container-shell"><Reveal><SectionHeading eyebrow="Find Us" title={`${SITE_LOCALITY}, ${SITE_REGION} — connected to everywhere.`} description="Use the map as a starting point for our head office location. We look forward to meeting you." /></Reveal><Reveal delay={1}><div className="map-frame mt-8"><iframe title={`${SITE_BRAND_NAME} head office in ${SITE_LOCALITY}, ${SITE_REGION}`} src={SITE_EMBED_MAP_URL} className="h-full min-h-[320px] w-full border-0" loading="lazy" /></div></Reveal></div></section>

      <section className="section-pad bg-white"><div className="container-shell"><Reveal><SectionHeading eyebrow="Quick Service Links" title="Not sure where to start? Browse by need." description="Take a look at the service closest to your requirement, then come back when you are ready to talk." align="center" /></Reveal><div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{sectors.map((sector, index) => { const Icon = sector.icon; return <Reveal key={sector.slug} delay={(index % 3) as 0 | 1 | 2}><Link href={`/services/${sector.slug}`} className="group flex items-center justify-between rounded-2xl border border-[#E1E8F0] bg-[#FBFCFE] p-4 transition hover:-translate-y-0.5 hover:border-[#BCD1ED] hover:bg-white hover:shadow-[0_10px_22px_rgba(15,43,75,0.06)]"><span className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FE] text-[#0B3D91]"><Icon className="h-4 w-4" aria-hidden="true" /></span><span className="text-sm font-bold text-[#102A43]">{sector.name}</span></span><ArrowRight className="h-4 w-4 text-[#8DA0B5] transition group-hover:translate-x-1 group-hover:text-[#0B3D91]" aria-hidden="true" /></Link></Reveal>})}</div></div></section>
    </>
  );
}
