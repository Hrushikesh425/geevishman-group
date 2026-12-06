import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-[#F7FAFE]">
      <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-shell relative flex min-h-[60vh] flex-col items-start justify-center py-20">
        <span className="eyebrow">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" /> Page not found
        </span>
        <h1 className="heading-display mt-6 max-w-[720px] text-5xl leading-[1.02] sm:text-6xl">
          This page is not where you expected it.
        </h1>
        <p className="body-lead mt-6 max-w-[620px]">
          The link may have changed or the page may no longer exist. Use the options below to continue.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link className="button-primary" href="/">
            Back to home <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link className="button-secondary" href="/services">
            Explore services
          </Link>
          <Link className="button-secondary" href="/contact">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
