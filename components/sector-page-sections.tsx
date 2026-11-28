import { Check, ArrowUpRight } from "lucide-react";
import { CTABanner } from "@/components/cta-banner";
import { FAQAccordion } from "@/components/faq";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import type { Sector } from "@/lib/data";

export function SectorPageSections({ sector }: { sector: Sector }) {
  return (
    <>
      <section id="vision-mission" className="section-pad bg-white">
        <div className="container-shell grid gap-5 lg:grid-cols-2">
          <article className="rounded-[28px] bg-[#0B3D91] p-7 text-white sm:p-9">
            <span className="eyebrow border-white/15 bg-white/10 text-[#BEE9D7]">Our Vision</span>
            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.05em]">{sector.vision}</h2>
          </article>
          <article className="rounded-[28px] border border-[#DDE7F2] bg-[#FBFCFE] p-7 sm:p-9">
            <span className="eyebrow eyebrow-green">Our Mission</span>
            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.05em] text-[#102A43]">{sector.mission}</h2>
          </article>
        </div>
      </section>

      <section id="problem-solution" className="section-pad bg-[#F8FAFC]">
        <div className="container-shell">
          <SectionHeading eyebrow="How Geevishman Solves Problems" title={`Practical answers for ${sector.name.toLowerCase()}.`} description="We bring clear planning, dependable execution, and sector-aware thinking to the challenges that matter most." align="center" />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {sector.problems.map((problem, index) => (
              <article key={problem} className="rounded-[24px] border border-[#DDE7F2] bg-white p-6 shadow-[0_8px_24px_rgba(15,43,75,0.05)]">
                <span className="text-[10px] font-bold uppercase tracking-[.15em] text-[#A0AFBF]">Challenge {String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-bold tracking-[-.04em] text-[#102A43]">{problem}</h3>
                <p className="mt-3 text-sm leading-6 text-[#6C7F93]">We align the right people, process, and capability to make this challenge more manageable and measurable.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services-stack" className="section-pad bg-white">
        <span id="services" className="sector-anchor" aria-hidden="true" />
        <div className="container-shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Our Services" title={`Capabilities built for ${sector.name.toLowerCase()}.`} description="Choose the support that fits your requirement, then let our team coordinate the details around delivery." />
            <a className="button-primary shrink-0" href="/contact">Discuss your requirement <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {sector.services.map((service) => <ServiceCard key={service.title} service={service} />)}
          </div>
        </div>
      </section>

      <section id="clients" className="section-pad" style={{ background: sector.softAccent }}>
        <div className="container-shell">
          <SectionHeading eyebrow="Sectors We Serve" title="Built around the people and organizations we support." description="Different partners need different answers. We bring the same care, clarity, and accountability to every engagement." align="center" />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sector.audience.map((audience, index) => <div key={audience} className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white p-4 text-sm font-bold text-[#52677D] shadow-[0_8px_24px_rgba(15,43,75,0.04)]"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white" style={{ background: sector.accent }}><Check className="h-4 w-4" aria-hidden="true" /></span><span>{audience}</span><span className="ml-auto text-[10px] text-[#A0AFBF]">{String(index + 1).padStart(2, "0")}</span></div>)}
          </div>
        </div>
      </section>

      <section id="timeline" className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading eyebrow="How We Work" title="A clear path from opportunity to outcome." description="We keep the process practical, visible, and accountable so every partner knows what happens next." align="center" />
          <div className="mx-auto mt-10 max-w-[900px] space-y-3">
            {sector.process.map((step, index) => <article key={step.title} className="grid gap-4 rounded-[22px] border border-[#E1E8F0] bg-[#FBFCFE] p-5 sm:grid-cols-[72px_220px_1fr] sm:items-start sm:gap-5 sm:p-6"><span className="text-2xl font-bold tracking-[-0.05em]" style={{ color: sector.accent }}>{String(index + 1).padStart(2, "0")}</span><h3 className="text-lg font-bold tracking-[-0.03em] text-[#102A43]">{step.title}</h3><p className="text-sm leading-6 text-[#6C7F93]">{step.description}</p></article>)}
          </div>
        </div>
      </section>

      <section id="faq" className="section-pad bg-[#F8FAFC]">
        <div className="container-shell grid gap-10 lg:grid-cols-[.74fr_1.26fr] lg:items-start">
          <div><SectionHeading eyebrow="Frequently Asked Questions" title="Good work starts with good questions." description="Find clear answers about our approach, delivery, and the support available for your sector." /><a className="button-secondary mt-7" href="/contact">Ask our team <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a></div>
          <FAQAccordion items={sector.faqs} />
        </div>
      </section>

      <CTABanner title={`Ready to move your ${sector.name.toLowerCase()} project forward?`} description="Share your requirement or business challenge, and our team will help you plan the right next step." buttonLabel="Contact Us Today" />
    </>
  );
}
