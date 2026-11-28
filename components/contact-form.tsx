"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { sectors } from "@/lib/data";
import { SITE_PHONES } from "@/lib/site";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return <div className="flex min-h-[520px] flex-col items-center justify-center rounded-[28px] border border-[#BDEBD7] bg-[#F0FBF6] p-8 text-center"><span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0E9F6E] text-white shadow-[0_12px_25px_rgba(14,159,110,0.2)]"><CheckCircle2 className="h-8 w-8" aria-hidden="true" /></span><h2 className="mt-6 text-2xl font-bold tracking-[-0.04em] text-[#102A43]">Thank you for reaching out.</h2><p className="mt-3 max-w-[420px] text-sm leading-7 text-[#52677D]">Thank you for contacting Geevishman. Our team will get back to you within 24–48 hours.</p><button className="button-secondary mt-7" type="button" onClick={() => setSubmitted(false)}>Send another enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" /></button></div>;
  }

  return (
    <form className="rounded-[28px] border border-[#DDE7F2] bg-white p-5 shadow-[0_10px_34px_rgba(15,43,75,0.07)] sm:p-7" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label className="field-label" htmlFor="full-name">Full Name <span className="text-[#0E9F6E]">*</span></label><input className="input-field" id="full-name" name="fullName" required placeholder="Your full name" /></div>
        <div><label className="field-label" htmlFor="email">Email Address <span className="text-[#0E9F6E]">*</span></label><input className="input-field" id="email" name="email" type="email" required placeholder="you@company.com" /></div>
        <div><label className="field-label" htmlFor="phone">Phone Number <span className="text-[#0E9F6E]">*</span></label><input className="input-field" id="phone" name="phone" type="tel" required placeholder={SITE_PHONES[0].label} /></div>
        <div><label className="field-label" htmlFor="company">Company Name</label><input className="input-field" id="company" name="company" placeholder="Your company" /></div>
        <div><label className="field-label" htmlFor="sector">Sector of Interest <span className="text-[#0E9F6E]">*</span></label><select className="input-field" id="sector" name="sector" required defaultValue=""><option value="" disabled>Select a sector</option>{sectors.map((sector) => <option key={sector.slug} value={sector.slug}>{sector.name}</option>)}</select></div>
        <div><label className="field-label" htmlFor="budget">Budget Range <span className="font-normal text-[#90A0B5]">(optional)</span></label><select className="input-field" id="budget" name="budget" defaultValue=""><option value="">Choose a range</option><option value="under-5">Under ₹5 lakh</option><option value="5-15">₹5–15 lakh</option><option value="15-50">₹15–50 lakh</option><option value="50-plus">₹50 lakh+</option><option value="discuss">Prefer to discuss</option></select></div>
        <div className="sm:col-span-2"><label className="field-label" htmlFor="message">Message <span className="text-[#0E9F6E]">*</span></label><textarea className="input-field min-h-[145px] resize-y py-3" id="message" name="message" required placeholder="Tell us a little about your requirement, goal, or challenge." /></div>
      </div>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><p className="max-w-[330px] text-xs leading-5 text-[#7A8CA0]">By submitting this form, you agree to be contacted by the Geevishman team about your enquiry.</p><button className="button-primary shrink-0" type="submit">Send Enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" /></button></div>
    </form>
  );
}
