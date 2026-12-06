import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { CTABanner } from "@/components/cta-banner";
import { HeroVisual } from "@/components/hero-visual";
import { Reveal } from "@/components/reveal";
import { SectorCard } from "@/components/sector-card";
import { SectionHeading } from "@/components/section-heading";
import { ScrollLinked } from "@/components/scroll-linked";
import { homeBenefits, sectors } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <section className="home-hero relative border-b border-[#ECF1F7] bg-[#FBFDFF]">
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <Image src="/hero/hero-background.jpg" alt="" fill priority sizes="100vw" quality={80} className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FBFDFF]/95 via-[#FBFDFF]/80 to-[#FBFDFF]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FBFDFF]/95 via-transparent to-[#FBFDFF]/65" />
        </div>
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="container-shell relative z-10 grid gap-8 pb-10 pt-10 sm:pb-14 sm:pt-14 lg:grid-cols-[1.03fr_.97fr] lg:items-center lg:gap-8 lg:pb-16 lg:pt-16">
          <ScrollLinked variant="headline" className="min-w-0 max-w-[670px]">
            <span className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-[#0E9F6E]" /> Thane-based business services</span>
            <h1 data-cinematic-hero-heading className="heading-display mt-6 text-[clamp(1.95rem,7.4vw,4.375rem)] leading-[1.03] sm:text-6xl lg:text-[70px]"><span className="block">Practical support.</span><span className="block text-[#0B3D91]">Clear next steps.</span><span className="block">Built for the work ahead.</span></h1>
            <p className="body-lead mt-6 max-w-[610px]">Geevishman LLP brings together specialist teams and vetted partners across IT, printing, education, agriculture, trade, logistics, engineering, infrastructure, and creative services.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="#services" className="button-primary">Explore Our Services <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/contact" className="button-secondary">Contact Us <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </ScrollLinked>
          <ScrollLinked variant="hero"><HeroVisual /></ScrollLinked>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[.86fr_1.14fr] lg:items-center">
          <Reveal>
            <ScrollLinked variant="parallax" strength={0.8} className="relative overflow-hidden rounded-[30px] bg-[#EAF2FF] p-5 sm:p-7">
              <div className="hero-photo relative min-h-[320px]">
                <Image src="/hero/hero-background.jpg" alt="" fill sizes="(max-width: 1024px) 100vw, 420px" quality={75} className="object-cover" />
                <div className="relative z-10 flex min-h-[320px] flex-col justify-between p-5 sm:p-6">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white/80"><Sparkles className="h-3.5 w-3.5 text-[#8FE0BF]" /> Connected capabilities</span>
                  <div><p className="max-w-[280px] text-3xl font-semibold leading-tight tracking-[-0.06em] text-white">Many sectors.<br />One standard of care.</p><div className="mt-5 flex items-center gap-2 text-xs font-semibold text-white/65"><span className="h-2 w-2 rounded-full bg-[#60D2A9]" /> Built for lasting value</div></div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-3 rounded-2xl border border-white bg-white p-4 shadow-[0_18px_35px_rgba(15,43,75,0.14)] sm:right-4"><p className="text-2xl font-bold tracking-[-0.05em] text-[#0B3D91]">One team</p><p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-[#52677D]">Connected support</p></div>
            </ScrollLinked>
          </Reveal>
          <Reveal delay={1}>
            <SectionHeading eyebrow="About the Group" title="A new group built around practical delivery." description="Geevishman LLP is a Thane-based business services group formed in 2026. We bring together specialist teams and vetted partners to support requirements across technology, printing, education, agriculture, trade, logistics, engineering, infrastructure, and design. Each engagement starts with a clear scope and a practical next step." />
            <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {[{ title: "Our Purpose", text: "To help businesses and communities move forward with reliable, practical support." }, { title: "Our Approach", text: "We confirm the requirement, the people involved, and the next useful step before work begins." }, { title: "Our Promise", text: "Clear scope, honest communication, and accountable delivery." }].map((item, index) => <div key={item.title} className="rounded-2xl border border-[#E5EBF3] bg-[#FBFCFE] p-4"><span className="text-xs font-bold uppercase tracking-[0.14em] text-[#08734F]">0{index + 1}</span><h3 className="mt-3 text-lg font-bold tracking-[-0.03em] text-[#102A43]">{item.title}</h3><p className="mt-2 text-xs leading-5 text-[#52677D]">{item.text}</p></div>)}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="services" className="section-pad bg-[#F8FAFC]">
        <div className="container-shell">
          <Reveal><SectionHeading eyebrow="Our Services" title="The right capability for the work in front of you." description="Nine service areas, each scoped around a practical requirement rather than a generic package." align="center" /></Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((sector, index) => <Reveal key={sector.slug} delay={(index % 3) as 0 | 1 | 2}><SectorCard sector={sector} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <Reveal><SectionHeading eyebrow="Why Choose Geevishman" title="Clear scope, practical delivery, local coordination." description="Different requirements need different answers. Our standard stays the same: confirm the scope, name the owner, and keep the next step visible." /></Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {homeBenefits.map((benefit, index) => { const Icon = benefit.icon; return <Reveal key={benefit.title} delay={(index % 3) as 0 | 1 | 2}><article className="surface-card h-full p-5 sm:p-6"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF4FE] text-[#0B3D91]"><Icon className="h-5 w-5" aria-hidden="true" /></span><h3 className="mt-5 text-lg font-bold tracking-[-0.03em] text-[#102A43]">{benefit.title}</h3><p className="mt-2 text-sm leading-6 text-[#52677D]">{benefit.description}</p></article></Reveal>; })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#F8FAFC]">
        <div className="container-shell grid gap-5 lg:grid-cols-2">
          <Reveal><article className="relative overflow-hidden rounded-[28px] bg-[#0B3D91] p-7 text-white sm:p-9"><div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border-[25px] border-white/10" aria-hidden="true" /><div className="relative z-10"><span className="eyebrow border-white/15 bg-white/10 text-[#BEE9D7]">Our Vision</span><h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.05em]">Future-ready businesses with meaningful impact.</h2><p className="mt-5 max-w-[460px] text-sm leading-7 text-white/70">To become a trusted, future-ready business group known for innovation, integrity, and meaningful impact across industries.</p></div></article></Reveal>
          <Reveal delay={1}><article className="rounded-[28px] border border-[#DCE7F3] bg-white p-7 shadow-[0_8px_28px_rgba(15,43,75,0.05)] sm:p-9"><span className="eyebrow eyebrow-green">Our Mission</span><h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.05em] text-[#102A43]">Progress that works for people and business.</h2><p className="mt-5 max-w-[460px] text-sm leading-7 text-[#52677D]">To deliver high-quality products, services, and technology solutions that help businesses grow, communities progress, and industries evolve.</p><div className="mt-7 flex flex-wrap items-center gap-5"><Link className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#0B3D91]" href="/about">Discover our story <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link><Link className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#0B3D91]" href="/insights">Read practical insights <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link></div></article></Reveal>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
