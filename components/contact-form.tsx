"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { sectors } from "@/lib/data";
import { SITE_EMAIL, SITE_PHONES } from "@/lib/site";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const FORM_CONNECTED = Boolean(process.env.NEXT_PUBLIC_WEB3FORMS_KEY);

type FieldName = "fullName" | "email" | "phone" | "company" | "sector" | "budget" | "message";
type FormValues = Record<FieldName, string>;

const initialValues: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  sector: "",
  budget: "",
  message: "",
};

const fieldIds: Record<FieldName, string> = {
  fullName: "full-name",
  email: "email",
  phone: "phone",
  company: "company",
  sector: "sector",
  budget: "budget",
  message: "message",
};

const fieldLabels: Record<FieldName, string> = {
  fullName: "Full Name",
  email: "Email Address",
  phone: "Phone Number",
  company: "Company Name",
  sector: "Service of Interest",
  budget: "Budget Range",
  message: "Message",
};

function validate(values: FormValues): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};
  const name = values.fullName.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const company = values.company.trim();
  const message = values.message.trim();
  const phoneDigits = phone.replace(/\D/g, "");

  if (name.length < 2) errors.fullName = "Enter your full name (at least 2 characters).";
  else if (name.length > 80) errors.fullName = "Full name must be 80 characters or fewer.";

  if (!email) errors.email = "Enter your email address.";
  else if (email.length > 120) errors.email = "Email address must be 120 characters or fewer.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Enter a valid email address.";

  if (!phone) errors.phone = "Enter your phone number.";
  else if (!/^\+?[\d\s()-]+$/.test(phone)) errors.phone = "Use digits only, with optional +, spaces, or hyphens.";
  else if (phoneDigits.length < 10 || phoneDigits.length > 15) errors.phone = "Enter a phone number with 10 to 15 digits.";

  if (company.length > 120) errors.company = "Company name must be 120 characters or fewer.";
  if (!values.sector) errors.sector = "Select a service of interest.";

  if (message.length < 10) errors.message = "Enter a message (at least 10 characters).";
  else if (message.length > 2000) errors.message = "Message must be 2000 characters or fewer.";

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("service") ?? new URLSearchParams(window.location.search).get("sector");
    if (requested && sectors.some((sector) => sector.slug === requested)) {
      setValues((current) => ({ ...current, sector: requested }));
    }
  }, []);

  useEffect(() => {
    if (submitted) successHeadingRef.current?.focus();
  }, [submitted]);

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const name = event.target.name as FieldName;
    setValues((current) => ({ ...current, [name]: event.target.value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstError = Object.keys(nextErrors)[0] as FieldName;
      window.requestAnimationFrame(() => {
        errorSummaryRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        document.getElementById(fieldIds[firstError])?.focus({ preventScroll: true });
      });
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      setSubmitError("The enquiry form is not connected yet. Please call or email us using the details on this page and we will respond directly.");
      return;
    }

    const serviceName = sectors.find((sector) => sector.slug === values.sector)?.name ?? values.sector;
    setSending(true);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Website enquiry: ${serviceName}`,
          from_name: "Geevishman website",
          name: values.fullName.trim(),
          email: values.email.trim(),
          replyto: values.email.trim(),
          phone: values.phone.trim(),
          company: values.company.trim() || "Not provided",
          service: serviceName,
          budget: values.budget || "Not provided",
          message: values.message.trim(),
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) {
        throw new Error(result.message || "The form service did not accept the enquiry.");
      }
      setSubmitted(true);
    } catch {
      setSubmitError("We could not send your enquiry just now. Please try again, or call or email us using the details on this page.");
    } finally {
      setSending(false);
    }
  }

  function fieldClass(name: FieldName) {
    return `input-field ${errors[name] ? "border-[#D64545] focus:border-[#D64545] focus:ring-[#D64545]/10" : ""}`;
  }

  function fieldError(name: FieldName) {
    if (!errors[name]) return null;
    return <p id={`${name}-error`} className="mt-1.5 text-xs font-semibold text-[#C0392B]">{errors[name]}</p>;
  }

  function describedBy(name: FieldName, ...extraIds: string[]) {
    return [errors[name] ? `${name}-error` : undefined, ...extraIds].filter(Boolean).join(" ") || undefined;
  }

  if (submitted) {
    return <div role="status" aria-live="polite" className="flex min-h-[520px] flex-col items-center justify-center rounded-[28px] border border-[#BDEBD7] bg-[#F0FBF6] p-8 text-center"><span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0E9F6E] text-white shadow-[0_12px_25px_rgba(14,159,110,0.2)]"><CheckCircle2 className="h-8 w-8" aria-hidden="true" /></span><h2 ref={successHeadingRef} tabIndex={-1} className="mt-6 text-2xl font-bold tracking-[-0.04em] text-[#102A43] outline-none">Thank you for reaching out.</h2><p className="mt-3 max-w-[420px] text-sm leading-7 text-[#52677D]">Your enquiry has been sent to the Geevishman team. We aim to respond within 1–2 working days.</p><div className="mt-6 w-full max-w-[420px] rounded-2xl border border-[#DDE7F2] bg-white p-5 text-left"><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#08734F]">What happens next</p><ol className="mt-3 space-y-2 text-sm leading-6 text-[#52677D]"><li>1. We review your requirement and the service you selected.</li><li>2. We confirm the scope, owner, and any missing information.</li><li>3. We reply with a practical next step or a short call.</li></ol></div><button className="button-secondary mt-7" type="button" onClick={() => { setValues(initialValues); setErrors({}); setSubmitted(false); }}>Send another enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" /></button></div>;
  }

  return (
    <form aria-busy={sending} className="scroll-mt-32 rounded-[28px] border border-[#DDE7F2] bg-white p-5 shadow-[0_10px_34px_rgba(15,43,75,0.07)] sm:p-7" onSubmit={handleSubmit} noValidate>
      {!FORM_CONNECTED && (
        <div role="note" className="mb-6 rounded-2xl border border-[#F5D9A8] bg-[#FFF9ED] p-4">
          <p className="text-sm font-bold text-[#7A4B00]">Online enquiry is temporarily unavailable.</p>
          <p className="mt-1 text-xs leading-5 text-[#7A4B00]">Please call <a className="font-semibold underline" href={SITE_PHONES[0].href}>{SITE_PHONES[0].label}</a> or email <a className="font-semibold underline" href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>. You can still use this form once the connection is restored.</p>
        </div>
      )}
      {Object.keys(errors).length > 0 && (
        <div ref={errorSummaryRef} role="alert" tabIndex={-1} className="mb-6 scroll-mt-32 rounded-2xl border border-[#F0C7C3] bg-[#FFF5F4] p-4 outline-none">
          <p className="text-sm font-bold text-[#9B2C24]">Please correct the highlighted fields.</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-5 text-[#9B2C24]">
            {(Object.keys(errors) as FieldName[]).map((name) => <li key={name}>{fieldLabels[name]}: {errors[name]}</li>)}
          </ul>
        </div>
      )}

      {submitError && (
        <div role="alert" className="mb-6 rounded-2xl border border-[#F0C7C3] bg-[#FFF5F4] p-4">
          <p className="text-sm font-bold text-[#9B2C24]">Your enquiry was not sent.</p>
          <p className="mt-1 text-xs leading-5 text-[#9B2C24]">{submitError}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div><label className="field-label" htmlFor="full-name">Full Name <span className="text-[#08734F]">*</span></label><input className={fieldClass("fullName")} id="full-name" name="fullName" type="text" value={values.fullName} onChange={handleChange} maxLength={80} autoComplete="name" required placeholder="Your full name" aria-invalid={Boolean(errors.fullName)} aria-describedby={describedBy("fullName")} />{fieldError("fullName")}</div>
        <div><label className="field-label" htmlFor="email">Email Address <span className="text-[#08734F]">*</span></label><input className={fieldClass("email")} id="email" name="email" type="email" value={values.email} onChange={handleChange} maxLength={120} autoComplete="email" required placeholder="you@company.com" aria-invalid={Boolean(errors.email)} aria-describedby={describedBy("email")} />{fieldError("email")}</div>
        <div><label className="field-label" htmlFor="phone">Phone Number <span className="text-[#08734F]">*</span></label><input className={fieldClass("phone")} id="phone" name="phone" type="tel" inputMode="tel" value={values.phone} onChange={handleChange} maxLength={20} autoComplete="tel" required placeholder="e.g. +91 98765 43210" aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy("phone")} />{fieldError("phone")}</div>
        <div><label className="field-label" htmlFor="company">Company Name</label><input className={fieldClass("company")} id="company" name="company" type="text" value={values.company} onChange={handleChange} maxLength={120} autoComplete="organization" placeholder="Your company" aria-invalid={Boolean(errors.company)} aria-describedby={describedBy("company")} />{fieldError("company")}</div>
        <div><label className="field-label" htmlFor="sector">Service of Interest <span className="text-[#08734F]">*</span></label><select className={fieldClass("sector")} id="sector" name="sector" value={values.sector} onChange={handleChange} required aria-invalid={Boolean(errors.sector)} aria-describedby={describedBy("sector")}><option value="" disabled>Select a service</option>{sectors.map((sector) => <option key={sector.slug} value={sector.slug}>{sector.name}</option>)}</select>{fieldError("sector")}</div>
        <div><label className="field-label" htmlFor="budget">Budget Range <span className="font-normal text-[#52677D]">(optional)</span></label><select className="input-field" id="budget" name="budget" value={values.budget} onChange={handleChange}><option value="">Choose a range</option><option value="under-5">Under ₹5 lakh</option><option value="5-15">₹5–15 lakh</option><option value="15-50">₹15–50 lakh</option><option value="50-plus">₹50 lakh+</option><option value="discuss">Prefer to discuss</option></select></div>
        <div className="sm:col-span-2"><label className="field-label" htmlFor="message">Message <span className="text-[#08734F]">*</span></label><textarea className={`${fieldClass("message")} min-h-[145px] resize-y py-3`} id="message" name="message" value={values.message} onChange={handleChange} maxLength={2000} required placeholder="Tell us a little about your requirement, goal, or challenge." aria-invalid={Boolean(errors.message)} aria-describedby={describedBy("message", "message-count")} />{fieldError("message")}<p id="message-count" className="mt-1 text-right text-[11px] text-[#52677D]">{values.message.length}/2000 characters</p></div>
      </div>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><p className="max-w-[330px] text-xs leading-5 text-[#52677D]">By submitting this form, you agree to be contacted about your enquiry. See our <a className="font-semibold text-[#0B3D91] underline" href="/privacy">Privacy Policy</a>.</p><button className="button-primary shrink-0 disabled:cursor-not-allowed disabled:opacity-70" type="submit" disabled={sending}>{sending ? <>Sending <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /></> : <>Send Enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" /></>}</button></div>
    </form>
  );
}
