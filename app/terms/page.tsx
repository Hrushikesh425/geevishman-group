import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/json-ld";
import { SITE_EMAIL, SITE_BRAND_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for the ${SITE_BRAND_NAME} website, including service enquiries and acceptable use.`,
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
      <section className="section-pad bg-white">
        <div className="container-shell max-w-[860px]">
          <span className="eyebrow eyebrow-green">Legal</span>
          <h1 className="heading-display mt-5 text-5xl">Terms of Use</h1>
          <p className="mt-5 text-base leading-8 text-[#52677D]">
            These terms govern your use of the {SITE_BRAND_NAME} website. By using the site, you accept these terms. If you do not agree, please do not use the site.
          </p>
          <div className="mt-10 space-y-8 text-sm leading-7 text-[#52677D]">
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Website information</h2>
              <p className="mt-2">
                The information on this website is provided for general business and service information. It is not an offer, quotation, or binding commitment. Service scope, pricing, timelines, and responsibilities are confirmed only in a written agreement signed by both parties.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Service enquiries</h2>
              <p className="mt-2">
                Submitting an enquiry does not create a client relationship. We may need to clarify requirements, confirm availability, and check that the work is a good fit before proposing a next step. Any engagement is subject to our written scope and terms.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Intellectual property</h2>
              <p className="mt-2">
                The content, branding, layout, and materials on this website belong to {SITE_BRAND_NAME} or its licensors unless stated otherwise. You may view and share links for normal business evaluation, but you may not copy, republish, or use the content for commercial purposes without written permission.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Acceptable use</h2>
              <p className="mt-2">
                You agree not to misuse the website, attempt to gain unauthorised access, submit false or harmful information, interfere with its operation, or use it in a way that breaks applicable law.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Third-party links and services</h2>
              <p className="mt-2">
                The website may link to external services such as maps, social networks, or form providers. Those services have their own terms and privacy practices, and we are not responsible for their content or availability.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Availability and changes</h2>
              <p className="mt-2">
                We aim to keep the website accurate and available, but we do not guarantee that it will always be error-free or uninterrupted. We may update, suspend, or withdraw any part of the site without notice.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Limitation of liability</h2>
              <p className="mt-2">
                To the extent permitted by law, {SITE_BRAND_NAME} is not liable for indirect or consequential loss arising from your use of this website or reliance on its general information. Nothing in these terms excludes liability that cannot be excluded under applicable law.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Governing law</h2>
              <p className="mt-2">
                These terms are governed by the laws of India. Subject to applicable law, the courts at Thane, Maharashtra, will have jurisdiction over disputes relating to the website.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Contact</h2>
              <p className="mt-2">
                Questions about these terms can be sent to <a className="font-bold text-[#0B3D91]" href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.
              </p>
            </div>
          </div>
          <p className="mt-10 text-xs leading-6 text-[#52677D]">
            These terms are an interim website policy and should be reviewed by a qualified legal adviser before reliance in a specific matter.
          </p>
        </div>
      </section>
    </>
  );
}
