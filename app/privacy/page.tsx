import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/json-ld";
import { SITE_EMAIL, SITE_BRAND_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_BRAND_NAME} collects, uses, and protects personal information shared through this website.`,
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
      <section className="section-pad bg-white">
        <div className="container-shell max-w-[860px]">
          <span className="eyebrow eyebrow-green">Legal</span>
          <h1 className="heading-display mt-5 text-5xl">Privacy Policy</h1>
          <p className="mt-5 text-base leading-8 text-[#52677D]">
            This policy explains how {SITE_BRAND_NAME} handles personal information collected through this website. It is an interim policy, written with reference to the Digital Personal Data Protection Act, 2023, and will be reviewed as our processes and the applicable law develop.
          </p>
          <div className="mt-10 space-y-8 text-sm leading-7 text-[#52677D]">
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Who we are</h2>
              <p className="mt-2">
                {SITE_BRAND_NAME} is a business services group based at 305, One Wagle, 3rd floor, Plot B-69, Road 16, Wagle Estate, Thane 400604, Maharashtra, India. For privacy questions, contact <a className="font-bold text-[#0B3D91]" href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Information we collect</h2>
              <p className="mt-2">
                When you submit an enquiry, we collect the details you provide: your name, email address, phone number, company name, service of interest, optional budget range, and message. Our hosting and form providers may also process limited technical information, such as your IP address and browser details, to deliver the website and protect the form from abuse.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Why we use it</h2>
              <p className="mt-2">
                We use enquiry information to review your requirement, respond to you, confirm scope where relevant, and keep a record of the conversation. We rely on your consent when you submit the form, and on the steps needed to respond to your request. We do not sell personal information.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Who we share it with</h2>
              <p className="mt-2">
                We share information only where needed to operate the website and respond to you. This may include our website host, our email and form service providers, and professional advisers such as accountants or lawyers. Where a service provider processes information on our behalf, we expect it to apply appropriate safeguards.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">How long we keep it</h2>
              <p className="mt-2">
                We keep enquiry records only for as long as needed to respond, maintain a reasonable business record, or meet legal and accounting requirements. After that, we delete or anonymise the information.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Security</h2>
              <p className="mt-2">
                We use reasonable technical and organisational measures to protect personal information, including encrypted connections and restricted access. No method of transmission or storage is completely secure, but we review our arrangements as the business grows.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Your rights</h2>
              <p className="mt-2">
                Subject to applicable law, you may request access to your personal information, ask us to correct or erase it, withdraw consent, or raise a grievance about how it is handled. You may also nominate another person to exercise these rights in the event of death or incapacity. To make a request, email <a className="font-bold text-[#0B3D91]" href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>. If you are not satisfied with our response, you may contact the Data Protection Board of India as provided under the Digital Personal Data Protection Act, 2023.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Cookies</h2>
              <p className="mt-2">
                This website currently uses only the storage needed for it to function. If we add analytics or marketing cookies later, we will update this policy and, where required, ask for consent.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Children</h2>
              <p className="mt-2">
                This website is intended for business enquiries and is not directed at children. We do not knowingly collect personal information from children through the enquiry form.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Changes</h2>
              <p className="mt-2">
                We may update this policy as our services or legal requirements change. The latest version will be published on this page.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#102A43]">Grievance contact</h2>
              <p className="mt-2">
                For privacy questions or complaints, contact <a className="font-bold text-[#0B3D91]" href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a> or write to us at the address above. Please include enough detail for us to identify your request.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
