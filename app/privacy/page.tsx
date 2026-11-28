import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/json-ld";
import { SITE_EMAIL, SITE_BRAND_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE_BRAND_NAME}`,
  description: `Privacy information for visitors and enquiries submitted to ${SITE_BRAND_NAME} in Thane, Maharashtra.`,
  alternates: { canonical: "/privacy" },
  openGraph: { title: `Privacy Policy | ${SITE_BRAND_NAME}`, url: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Privacy Policy", url: `${SITE_URL}/privacy` },
        ]}
      />
      <section className="section-pad bg-white"><div className="container-shell max-w-[860px]"><span className="eyebrow eyebrow-green">Legal</span><h1 className="heading-display mt-5 text-5xl">Privacy Policy</h1><p className="mt-5 text-base leading-8 text-[#6C7F93]">This demo policy explains how {SITE_BRAND_NAME} may use information shared through this website. Replace this copy with your approved legal policy before launch.</p><div className="mt-10 space-y-8 text-sm leading-7 text-[#52677D]"><div><h2 className="text-xl font-bold text-[#102A43]">Information you share</h2><p className="mt-2">When you submit an enquiry, we may receive your name, contact details, company, sector interest, budget context, and message so our team can respond.</p></div><div><h2 className="text-xl font-bold text-[#102A43]">How we use it</h2><p className="mt-2">We use enquiry information to understand your requirement, communicate with you, and improve the relevance of our services. We do not sell enquiry details.</p></div><div><h2 className="text-xl font-bold text-[#102A43]">Questions</h2><p className="mt-2">For privacy questions, contact <a className="font-bold text-[#0B3D91]" href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.</p></div></div></div></section>
    </>
  );
}
