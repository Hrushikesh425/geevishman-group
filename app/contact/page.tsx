import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { sectors } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Start a conversation with Geevishman Group about technology, printing, logistics, education, agriculture, engineering, infrastructure, or a partnership opportunity.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#F2F7FF]">
        <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-shell relative z-10 py-10 sm:py-14 lg:py-16"><Reveal><span className="eyebrow"><Sparkles className="h-3.5 w-3.5 text-[#0E9F6E]" /> Start a conversation</span><h1 data-cinematic-hero-heading className="heading-display mt-6 max-w-[800px] text-5xl leading-[1.02] sm:text-6xl lg:text-[68px]">Let&apos;s Discuss Your <span className="text-[#0B3D91]">Next Project</span></h1><p className="body-lead mt-6 max-w-[720px]">Whether you need technology, printing, logistics, education, agriculture, engineering, or infrastructure support, Geevishman Group is ready to help.</p></Reveal></div>
      </section>

      <section className="section-pad bg-white"><div className="container-shell grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-start"><Reveal><ContactForm /></Reveal><Reveal delay={1}><div className="lg:sticky lg:top-28"><SectionHeading eyebrow="Contact Information" title="A useful first conversation starts here." description="Share enough context for us to understand where to begin. We will come back with a focused next step, not a generic pitch." /><div className="mt-8 space-y-3"><a className="flex items-start gap-4 rounded-2xl border border-[#E1E8F0] bg-[#FBFCFE] p-4 transition hover:border-[#BCD1ED] hover:bg-white" href="https://maps.google.com/?q=Mumbai,+Maharashtra,+India" target="_blank" rel="noreferrer"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F0FF] text-[#0B3D91]"><MapPin className="h-5 w-5" /></span><span><span className="block text-sm font-bold text-[#102A43]">Head Office</span><span className="mt-1 block text-sm leading-5 text-[#6C7F93]">Geevishman Group, Mumbai, Maharashtra, India</span></span></a><a className="flex items-center gap-4 rounded-2xl border border-[#E1E8F0] bg-[#FBFCFE] p-4 transition hover:border-[#BCD1ED] hover:bg-white" href="tel:+919876543210"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7F8F1] text-[#0E9F6E]"><Phone className="h-5 w-5" /></span><span><span className="block text-sm font-bold text-[#102A43]">Phone</span><span className="mt-1 block text-sm text-[#6C7F93]">+91 98765 43210</span></span></a><a className="flex items-center gap-4 rounded-2xl border border-[#E1E8F0] bg-[#FBFCFE] p-4 transition hover:border-[#BCD1ED] hover:bg-white" href="mailto:info@geevishmangroup.com"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F0FF] text-[#0B3D91]"><Mail className="h-5 w-5" /></span><span><span className="block text-sm font-bold text-[#102A43]">Email</span><span className="mt-1 block text-sm text-[#6C7F93]">info@geevishmangroup.com</span></span></a><div className="flex items-center gap-4 rounded-2xl border border-[#E1E8F0] bg-[#FBFCFE] p-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF5E1] text-[#B57911]"><Clock3 className="h-5 w-5" /></span><span><span className="block text-sm font-bold text-[#102A43]">Working Hours</span><span className="mt-1 block text-sm text-[#6C7F93]">Monday to Saturday, 10:00 AM – 7:00 PM IST</span></span></div></div></div></Reveal></div></section>

      <section className="section-pad bg-[#F8FAFC]"><div className="container-shell"><Reveal><SectionHeading eyebrow="Find Us" title="Mumbai, Maharashtra — connected to everywhere." description="Use the map as a starting point for our head office location. We look forward to meeting you." /></Reveal><Reveal delay={1}><div className="map-frame mt-8"><iframe title="Geevishman Group placeholder map in Mumbai, Maharashtra" src="https://www.google.com/maps?q=Mumbai%2C%20Maharashtra%2C%20India&output=embed" className="h-full min-h-[320px] w-full border-0" loading="lazy" /></div></Reveal></div></section>

      <section className="section-pad bg-white"><div className="container-shell"><Reveal><SectionHeading eyebrow="Quick Sector Links" title="Not sure where to start? Browse by need." description="Take a look at the division closest to your requirement, then come back when you are ready to talk." align="center" /></Reveal><div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{sectors.map((sector, index) => { const Icon = sector.icon; return <Reveal key={sector.slug} delay={(index % 3) as 0 | 1 | 2}><Link href={`/sectors/${sector.slug}`} className="group flex items-center justify-between rounded-2xl border border-[#E1E8F0] bg-[#FBFCFE] p-4 transition hover:-translate-y-0.5 hover:border-[#BCD1ED] hover:bg-white hover:shadow-[0_10px_22px_rgba(15,43,75,0.06)]"><span className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FE] text-[#0B3D91]"><Icon className="h-4 w-4" aria-hidden="true" /></span><span className="text-sm font-bold text-[#102A43]">{sector.name}</span></span><ArrowRight className="h-4 w-4 text-[#8DA0B5] transition group-hover:translate-x-1 group-hover:text-[#0B3D91]" aria-hidden="true" /></Link></Reveal>})}</div></div></section>
    </>
  );
}
