import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { CTABanner } from "@/components/cta-banner";
import { Reveal } from "@/components/reveal";
import { SectorCard } from "@/components/sector-card";
import { SectionHeading } from "@/components/section-heading";
import { ScrollLinked } from "@/components/scroll-linked";
import { leadership, sectors, values } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Geevishman Group",
  description: "Learn how Geevishman Group brings together technology, industry, education, trade, and infrastructure capabilities to create long-term value.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#F7FAFE]">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="container-shell relative z-10 grid gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_.9fr] lg:items-center lg:py-16">
          <Reveal><span className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-[#0E9F6E]" /> About Geevishman Group</span><h1 data-cinematic-hero-heading className="heading-display mt-6 max-w-[700px] text-5xl leading-[1.02] sm:text-6xl lg:text-[68px]">A Group Built on <span className="text-[#0B3D91]">Trust, Innovation</span> & Excellence</h1><p className="body-lead mt-6 max-w-[610px]">Geevishman Group is a diversified organization delivering value across technology, industry, education, trade, and infrastructure.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link className="button-primary" href="/#sectors">Explore Our Sectors <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link><Link className="button-secondary" href="/contact">Meet us in conversation <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link></div></Reveal>
          <Reveal delay={1}><ScrollLinked variant="hero" strength={0.8} className="relative overflow-hidden rounded-[32px] border border-[#D7E3F1] bg-white p-3 shadow-[0_20px_55px_rgba(15,43,75,0.1)] sm:p-4"><div className="hero-photo relative min-h-[320px]"><Image src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85" alt="Geevishman Group team collaborating" fill priority sizes="(max-width: 1024px) 100vw, 480px" quality={75} className="object-cover" /><div className="relative z-10 flex min-h-[320px] flex-col justify-between p-5 sm:p-6">
<span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/80"><Sparkles className="h-3.5 w-3.5 text-[#8FE0BF]" /> One group, many perspectives</span><div><p className="max-w-[300px] text-3xl font-semibold leading-tight tracking-[-0.06em] text-white">Progress is a team sport.</p><p className="mt-4 max-w-[300px] text-sm leading-6 text-white/65">We connect people, expertise, and practical execution around the outcomes that matter.</p></div></div></div><div className="absolute bottom-5 right-5 rounded-2xl border border-white bg-white px-4 py-3 shadow-lg"><p className="text-xl font-bold text-[#0B3D91]">09</p><p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.13em] text-[#7A8CA0]">Business divisions</p></div></ScrollLinked></Reveal>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <Reveal><div className="lg:sticky lg:top-28"><span className="eyebrow eyebrow-green">Our Story</span><h2 className="heading-display mt-5 text-4xl sm:text-5xl">Growing with purpose, not just scale.</h2></div></Reveal>
          <Reveal delay={1}><div className="max-w-[680px]"><p className="text-xl leading-8 tracking-[-0.02em] text-[#304A63]">Geevishman Group began with a simple vision: to build businesses that create real value for customers, partners, and society.</p><p className="mt-6 text-base leading-8 text-[#6C7F93]">Over time, the group expanded into multiple sectors, combining traditional business strengths with modern technology and professional management practices. Today, Geevishman Group operates as a multi-industry organization focused on quality, innovation, and sustainable growth.</p><div className="mt-8 grid gap-3 sm:grid-cols-3">{[{ number: "01", title: "Grounded", text: "We stay close to the realities of the people and businesses we serve." }, { number: "02", title: "Curious", text: "We keep learning, improving, and looking for the smarter path." }, { number: "03", title: "Accountable", text: "We make commitments clear and take ownership of the outcome." }].map((item) => <div key={item.number} className="rounded-2xl bg-[#F7FAFE] p-4"><span className="text-xs font-bold text-[#0E9F6E]">{item.number}</span><h3 className="mt-4 text-sm font-bold text-[#102A43]">{item.title}</h3><p className="mt-2 text-xs leading-5 text-[#6C7F93]">{item.text}</p></div>)}</div></div></Reveal>
        </div>
      </section>

      <section className="section-pad bg-[#F8FAFC]">
        <div className="container-shell">
          <Reveal><SectionHeading eyebrow="What Guides Us" title="A clear point of view, carried into every sector." description="Our vision and mission give the group a shared direction while allowing each division to solve problems in its own way." align="center" /></Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <Reveal><article className="rounded-[28px] bg-[#0B3D91] p-7 text-white sm:p-9"><span className="text-xs font-bold uppercase tracking-[0.17em] text-[#A9E5CB]">Vision</span><h3 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.05em]">To be a leading diversified business group recognized for innovation, reliability, and positive impact.</h3><div className="mt-8 h-px bg-white/15" /><p className="mt-5 text-sm leading-7 text-white/65">We want every division to make the future feel more achievable for the customers, communities, and partners it serves.</p></article></Reveal>
            <Reveal delay={1}><article className="rounded-[28px] border border-[#DDE7F2] bg-white p-7 shadow-[0_8px_28px_rgba(15,43,75,0.05)] sm:p-9"><span className="text-xs font-bold uppercase tracking-[0.17em] text-[#0E9F6E]">Mission</span><h3 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.05em] text-[#102A43]">To empower businesses and communities through high-quality solutions, ethical practices, and long-term partnerships.</h3><div className="mt-8 h-px bg-[#E6ECF3]" /><p className="mt-5 text-sm leading-7 text-[#6C7F93]">We bring together people, tools, and operating discipline so good ideas can become dependable outcomes.</p></article></Reveal>
          </div>
          <Reveal><div className="mt-5 rounded-[28px] border border-[#DDE7F2] bg-white p-7 sm:p-9"><div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between"><div><span className="eyebrow eyebrow-green">Core Values</span><h3 className="mt-4 text-2xl font-bold tracking-[-0.04em] text-[#102A43]">How we show up when it matters.</h3></div><div className="flex flex-wrap gap-2 lg:max-w-[650px] lg:justify-end">{values.map((value) => <span key={value} className="inline-flex items-center gap-2 rounded-full border border-[#DCE6F2] bg-[#FBFCFE] px-3.5 py-2 text-xs font-semibold text-[#52677D]"><Check className="h-3.5 w-3.5 text-[#0E9F6E]" aria-hidden="true" />{value}</span>)}</div></div></div></Reveal>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <Reveal><SectionHeading eyebrow="Leadership" title="Experience with the ambition to keep learning." description="A compact leadership team keeps the group accountable, connected, and focused on building capability for the long term." align="center" /></Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((leader, index) => { const Icon = leader.icon; return <Reveal key={leader.role} delay={(index % 3) as 0 | 1 | 2}><article className="surface-card h-full p-5 sm:p-6"><div className="flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF4FE] text-[#0B3D91]"><Icon className="h-5 w-5" aria-hidden="true" /></span><span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8A9CAF]">0{index + 1}</span></div><p className="mt-6 text-[11px] font-bold uppercase tracking-[0.13em] text-[#0E9F6E]">{leader.role}</p><h3 className="mt-2 text-xl font-bold tracking-[-0.04em] text-[#102A43]">{leader.name}</h3><p className="mt-3 text-sm leading-6 text-[#6C7F93]">{leader.description}</p></article></Reveal>; })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#F8FAFC]">
        <div className="container-shell"><Reveal><SectionHeading eyebrow="Group Companies & Divisions" title="Connected capabilities, distinct points of view." description="Every division has a clear role. Together, they give our partners a broader way to solve complex business needs." align="center" /></Reveal><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{sectors.map((sector, index) => <Reveal key={sector.slug} delay={(index % 3) as 0 | 1 | 2}><SectorCard sector={sector} /></Reveal>)}</div></div>
      </section>

      <CTABanner title="Want to know how Geevishman Group can support your business?" description="Tell us where you are going, and we will help you find the right starting point across our group capabilities." buttonLabel="Get in Touch" />
    </>
  );
}
