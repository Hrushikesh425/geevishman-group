import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Quote, Sparkles } from "lucide-react";
import { CTABanner } from "@/components/cta-banner";
import { CinematicGroupStory } from "@/components/cinematic-group-story";
import { HeroVisual } from "@/components/hero-visual";
import { ProcessScrollStory } from "@/components/process-scroll-story";
import { Reveal } from "@/components/reveal";
import { SectorCard } from "@/components/sector-card";
import { SectionHeading } from "@/components/section-heading";
import { ScrollLinked } from "@/components/scroll-linked";
import { Stats } from "@/components/stats";
import { groupProcess, homeBenefits, sectors, testimonials } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#ECF1F7] bg-[#FBFDFF]">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="container-shell relative z-10 grid gap-8 pb-10 pt-10 sm:pb-14 sm:pt-14 lg:grid-cols-[1.03fr_.97fr] lg:items-center lg:gap-8 lg:pb-16 lg:pt-16">
          <ScrollLinked variant="headline" className="max-w-[670px]">
            <span className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-[#0E9F6E]" /> A Diversified Business Group</span>
            <h1 data-cinematic-hero-heading className="heading-display mt-6 text-[44px] leading-[0.99] sm:text-6xl lg:text-[70px]">Building Businesses.<br /><span className="text-[#0B3D91]">Empowering Industries.</span><br />Creating Tomorrow.</h1>
            <p className="body-lead mt-6 max-w-[610px]">Geevishman Group delivers excellence across IT, printing, education, agriculture, import-export, logistics, engineering, infrastructure, and creative services.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="#sectors" className="button-primary">Explore Our Sectors <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/contact" className="button-secondary">Contact Us <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-semibold text-[#6C7F93]">
              {[
                ["9+", "Business Sectors"],
                ["15+", "Years Combined Experience"],
                ["100%", "Customer-First"],
              ].map(([value, label]) => <div key={label} className="flex items-center gap-2"><span className="text-base font-extrabold text-[#0B3D91]">{value}</span><span>{label}</span></div>)}
            </div>
          </ScrollLinked>
          <ScrollLinked variant="hero"><HeroVisual /></ScrollLinked>
        </div>
        <div className="container-shell relative z-10 pb-6 sm:pb-8">
          <div className="grid gap-3 rounded-[22px] border border-[#DFE8F2] bg-white p-3 shadow-[0_10px_30px_rgba(15,43,75,0.06)] sm:grid-cols-2 lg:grid-cols-4">
            {["9+ Business Sectors", "Innovation-Driven", "Customer-First Approach", "Pan-India Presence"].map((item, index) => <div key={item} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-[#52677D]"><span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${index % 2 ? "bg-[#E7F8F1] text-[#0E9F6E]" : "bg-[#ECF3FF] text-[#0B3D91]"}`}><Check className="h-4 w-4" aria-hidden="true" /></span>{item}</div>)}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[.86fr_1.14fr] lg:items-center">
          <Reveal>
            <ScrollLinked variant="parallax" strength={0.8} className="relative overflow-hidden rounded-[30px] bg-[#EAF2FF] p-5 sm:p-7">
              <div className="hero-photo relative min-h-[320px]">
                <Image src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85" alt="Business team collaborating around a table" fill sizes="(max-width: 1024px) 100vw, 420px" quality={75} className="object-cover" />
                <div className="relative z-10 flex min-h-[320px] flex-col justify-between p-5 sm:p-6">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/80"><Sparkles className="h-3.5 w-3.5 text-[#8FE0BF]" /> Connected capabilities</span>
                  <div><p className="max-w-[280px] text-3xl font-semibold leading-tight tracking-[-0.06em] text-white">Many sectors.<br />One standard of care.</p><div className="mt-5 flex items-center gap-2 text-xs font-semibold text-white/65"><span className="h-2 w-2 rounded-full bg-[#60D2A9]" /> Built for lasting value</div></div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-3 rounded-2xl border border-white bg-white p-4 shadow-[0_18px_35px_rgba(15,43,75,0.14)] sm:right-4"><p className="text-2xl font-bold tracking-[-0.05em] text-[#0B3D91]">360°</p><p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7A8CA0]">Business perspective</p></div>
            </ScrollLinked>
          </Reveal>
          <Reveal delay={1}>
            <SectionHeading eyebrow="About the Group" title="Built to solve real-world business challenges." description="Geevishman Group is a diversified business organization committed to creating long-term value through innovation, quality, and customer-centric solutions. With operations across technology, manufacturing, education, agriculture, trade, logistics, engineering, and infrastructure, we bring together industry expertise and modern thinking to solve real-world business challenges." />
            <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {[{ title: "Our Purpose", text: "To empower businesses and communities through reliable, innovative, and sustainable solutions." }, { title: "Our Approach", text: "We combine deep domain knowledge, modern technology, and practical execution." }, { title: "Our Promise", text: "Quality delivery, transparent communication, and long-term partnership." }].map((item, index) => <div key={item.title} className="rounded-2xl border border-[#E5EBF3] bg-[#FBFCFE] p-4"><span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0E9F6E]">0{index + 1}</span><h3 className="mt-3 text-sm font-bold text-[#102A43]">{item.title}</h3><p className="mt-2 text-xs leading-5 text-[#6C7F93]">{item.text}</p></div>)}
            </div>
          </Reveal>
        </div>
      </section>

      <CinematicGroupStory />

      <section id="sectors" className="section-pad bg-[#F8FAFC]">
        <div className="container-shell">
          <Reveal><SectionHeading eyebrow="Our Business Sectors" title="The right capability for every stage of growth." description="Explore a connected portfolio of sector expertise designed to help organizations move from ambition to measurable progress." align="center" /></Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((sector, index) => <Reveal key={sector.slug} delay={(index % 3) as 0 | 1 | 2}><SectorCard sector={sector} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <Reveal><SectionHeading eyebrow="Why Choose Geevishman" title="A diversified group, aligned around your outcome." description="Different industries need different answers. Our standard stays the same: thoughtful planning, dependable delivery, and a long-term view." /></Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {homeBenefits.map((benefit, index) => { const Icon = benefit.icon; return <Reveal key={benefit.title} delay={(index % 3) as 0 | 1 | 2}><article className="surface-card h-full p-5 sm:p-6"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF4FE] text-[#0B3D91]"><Icon className="h-5 w-5" aria-hidden="true" /></span><h3 className="mt-5 text-lg font-bold tracking-[-0.03em] text-[#102A43]">{benefit.title}</h3><p className="mt-2 text-sm leading-6 text-[#6C7F93]">{benefit.description}</p></article></Reveal>; })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#F8FAFC]">
        <div className="container-shell grid gap-5 lg:grid-cols-2">
          <Reveal><article className="relative overflow-hidden rounded-[28px] bg-[#0B3D91] p-7 text-white sm:p-9"><div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border-[25px] border-white/10" aria-hidden="true" /><div className="relative z-10"><span className="eyebrow border-white/15 bg-white/10 text-[#BEE9D7]">Our Vision</span><h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.05em]">Future-ready businesses with meaningful impact.</h2><p className="mt-5 max-w-[460px] text-sm leading-7 text-white/70">To become a trusted, future-ready business group known for innovation, integrity, and meaningful impact across industries.</p></div></article></Reveal>
          <Reveal delay={1}><article className="rounded-[28px] border border-[#DCE7F3] bg-white p-7 shadow-[0_8px_28px_rgba(15,43,75,0.05)] sm:p-9"><span className="eyebrow eyebrow-green">Our Mission</span><h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.05em] text-[#102A43]">Progress that works for people and business.</h2><p className="mt-5 max-w-[460px] text-sm leading-7 text-[#6C7F93]">To deliver high-quality products, services, and technology solutions that help businesses grow, communities progress, and industries evolve.</p><Link className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#0B3D91]" href="/about">Discover our story <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link></article></Reveal>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <Reveal><SectionHeading eyebrow="How We Work" title="A clear path from opportunity to outcome." description="We keep the process human, practical, and visible—so every partner knows what happens next." align="center" /></Reveal>
          <div className="mt-12"><ProcessScrollStory steps={groupProcess} /></div>
        </div>
      </section>

      <section className="section-pad bg-[#0B3D91]">
        <div className="container-shell">
          <Reveal><div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><span className="eyebrow border-white/15 bg-white/10 text-[#BEE9D7]">Group Impact</span><h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">Momentum you can build on.</h2></div><p className="max-w-[330px] text-sm leading-6 text-white/60">Our numbers are a snapshot of the relationships, learning, and execution behind every engagement.</p></div></Reveal>
          <Reveal delay={1}><ScrollLinked variant="subtle" strength={0.8}><Stats /></ScrollLinked></Reveal>
        </div>
      </section>

      <section className="section-pad bg-[#F8FAFC]">
        <div className="container-shell">
          <Reveal><SectionHeading eyebrow="Client Perspective" title="Partnership should feel this straightforward." description="A few words from people who value clear communication, practical thinking, and delivery that holds up." align="center" /></Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => <Reveal key={testimonial.name} delay={(index % 3) as 0 | 1 | 2}><figure className="surface-card relative h-full p-6 sm:p-7"><Quote className="absolute right-6 top-6 h-9 w-9 text-[#DCE8F8]" aria-hidden="true" /><div className="flex gap-1 text-[#0E9F6E]" aria-label="5 out of 5 stars">{Array.from({ length: 5 }).map((_, star) => <span key={star} className="text-sm">★</span>)}</div><blockquote className="relative mt-6 text-[15px] leading-7 text-[#52677D]">“{testimonial.quote}”</blockquote><figcaption className="mt-7 border-t border-[#E8EEF5] pt-5"><p className="text-sm font-bold text-[#102A43]">{testimonial.name}</p><p className="mt-1 text-xs text-[#7A8CA0]">{testimonial.role}</p></figcaption></figure></Reveal>)}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
