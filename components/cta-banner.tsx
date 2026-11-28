import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function CTABanner({ title = "Let’s Build Something Exceptional Together", description = "Have a project, business requirement, or partnership opportunity? The Geevishman Group team is ready to help.", buttonLabel = "Contact Us Today", buttonHref = "/contact" }: { title?: string; description?: string; buttonLabel?: string; buttonHref?: string }) {
  return (
    <section className="container-shell section-pad-compact">
      <div className="noise relative overflow-hidden rounded-[30px] bg-[#082F73] px-6 py-10 text-white shadow-[0_22px_55px_rgba(11,61,145,0.2)] sm:px-10 sm:py-12 lg:px-14">
        <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border-[40px] border-white/5" aria-hidden="true" />
        <div className="absolute -bottom-28 left-1/3 h-64 w-64 rounded-full border-[28px] border-[#0E9F6E]/20" aria-hidden="true" />
        <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[680px]">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#8FE0BF]"><Sparkles className="h-4 w-4" aria-hidden="true" /> Future-ready by design</span>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-4xl">{title}</h2>
            <p className="mt-4 max-w-[570px] text-base leading-7 text-white/70">{description}</p>
          </div>
          <Link href={buttonHref} className="button-green shrink-0 self-start md:self-end">{buttonLabel}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
