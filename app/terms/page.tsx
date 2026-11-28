import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/json-ld";
import { SITE_EMAIL, SITE_BRAND_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms of Use | ${SITE_BRAND_NAME}`,
  description: `Terms of use for the ${SITE_BRAND_NAME} website.`,
  alternates: { canonical: "/terms" },
  openGraph: { title: `Terms of Use | ${SITE_BRAND_NAME}`, url: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Terms of Use", url: `${SITE_URL}/terms` },
        ]}
      />
      <section className="section-pad bg-white"><div className="container-shell max-w-[860px]"><span className="eyebrow eyebrow-green">Legal</span><h1 className="heading-display mt-5 text-5xl">Terms of Use</h1><p className="mt-5 text-base leading-8 text-[#6C7F93]">This demo terms page provides a starting point for the {SITE_BRAND_NAME} website. Replace it with approved legal language before public launch.</p><div className="mt-10 space-y-8 text-sm leading-7 text-[#52677D]"><div><h2 className="text-xl font-bold text-[#102A43]">Website information</h2><p className="mt-2">The information on this website is provided for general business and service information. A conversation with {SITE_BRAND_NAME} is required before any scope, pricing, or delivery commitment is made.</p></div><div><h2 className="text-xl font-bold text-[#102A43]">External links</h2><p className="mt-2">The website may link to external services such as maps or social networks. Those services have their own terms and privacy practices.</p></div><div><h2 className="text-xl font-bold text-[#102A43]">Contact</h2><p className="mt-2">Questions about these terms can be sent to <a className="font-bold text-[#0B3D91]" href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.</p></div></div></div></section>
    </>
  );
}
